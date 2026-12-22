import { useEffect, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Loader2, Mail } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { isUnauthorized, loginErrorKey } from "@/components/dashboard/errors";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { getSession, requestLoginCode, verifyLoginCode } from "@/lib/account";

type Step = "email" | "code";

/** Espera para pedir outro código (o back aceita 5 por hora por e-mail). */
const RESEND_SECONDS = 60;
const CODE_LENGTH = 6;

/** Só os dígitos: o e-mail mostra o código como "123 456", e quem copia leva o espaço. */
const onlyDigits = (text: string) => text.replace(/\D/g, "");

/** Login do painel: e-mail da compra → código de 6 dígitos (sem senha). */
const DashboardLogin = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const expired = (location.state as { expired?: boolean } | null)?.expired === true;
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  // Link do e-mail (#email=…&code=…): preenche, mas não entra sozinho. Assim um leitor de
  // links (antivírus do e-mail) não gasta o código, e o código sai do histórico na hora.
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const linkEmail = params.get("email");
    if (!linkEmail) return;
    setEmail(linkEmail);
    const linkCode = params.get("code") ?? "";
    if (new RegExp(`^\\d{${CODE_LENGTH}}$`).test(linkCode)) {
      setCode(linkCode);
      setStep("code");
    }
    window.history.replaceState(window.history.state, "", window.location.pathname);
  }, []);

  // Já tem sessão: direto para o painel
  useEffect(() => {
    const controller = new AbortController();
    getSession(controller.signal)
      .then(() => navigate("/dashboard", { replace: true }))
      .catch(() => undefined);
    return () => controller.abort();
  }, [navigate]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const sendCode = async (resend = false) => {
    setBusy(true);
    setError(null);
    try {
      await requestLoginCode(email.trim(), language);
      setStep("code");
      setCode("");
      setCooldown(RESEND_SECONDS);
      if (resend) toast.success(t("dashboard.login.resent"));
    } catch (caught) {
      setError(t(loginErrorKey(caught)));
    } finally {
      setBusy(false);
    }
  };

  const verify = async () => {
    setBusy(true);
    setError(null);
    try {
      await verifyLoginCode(email.trim(), code);
    } catch (caught) {
      setError(t(loginErrorKey(caught)));
      setCode("");
      setBusy(false);
      return;
    }
    // Confere se o navegador guardou o cookie antes de abrir o painel. Recusado (cookies
    // bloqueados, ou a API sem SameSite=None quando a página é de outro site, como o
    // localhost e os previews da Vercel contra a API dev), o painel voltaria calado para cá.
    try {
      await getSession();
      navigate("/dashboard", { replace: true });
    } catch (caught) {
      setError(t(isUnauthorized(caught) ? "dashboard.login.error.cookie" : loginErrorKey(caught)));
      setCode("");
      setBusy(false);
    }
  };

  const onEmailSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (email.trim()) void sendCode();
  };

  const onCodeSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (code.length === CODE_LENGTH) void verify();
  };

  return (
    <DashboardShell narrow>
      <div className="rounded-xl border bg-card p-6 shadow-card sm:p-8">
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
          <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {step === "email" ? t("dashboard.login.title") : t("dashboard.login.codeTitle")}
        </h1>

        {expired && step === "email" && (
          <p role="status" className="mt-3 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm">
            {t("dashboard.login.expired")}
          </p>
        )}

        {step === "email" ? (
          <form onSubmit={onEmailSubmit} className="mt-3 space-y-5" noValidate>
            <p className="text-sm text-muted-foreground">{t("dashboard.login.desc")}</p>
            <div className="space-y-2">
              <Label htmlFor="login-email">{t("dashboard.login.email")}</Label>
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                autoFocus
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "login-error" : undefined}
              />
            </div>
            {error && (
              <p id="login-error" role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={busy || !email.trim()}>
              {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
              {t("dashboard.login.sendCode")}
            </Button>
          </form>
        ) : (
          <form onSubmit={onCodeSubmit} className="mt-3 space-y-5">
            <p className="text-sm text-muted-foreground">{t("dashboard.login.codeSent", { email: email.trim() })}</p>
            <div className="space-y-2">
              <Label htmlFor="login-code">{t("dashboard.login.code")}</Label>
              <InputOTP
                id="login-code"
                maxLength={CODE_LENGTH}
                pattern={REGEXP_ONLY_DIGITS}
                pasteTransformer={onlyDigits}
                onPaste={(event) => {
                  // Código inteiro colado: substitui o que já estava no campo (a lib, que
                  // trata o colar antes deste handler, inseriria no cursor)
                  const pasted = onlyDigits(event.clipboardData.getData("text"));
                  if (pasted.length === CODE_LENGTH) setCode(pasted);
                }}
                value={code}
                onChange={(value) => {
                  setCode(value);
                  if (error) setError(null);
                }}
                autoFocus
                inputMode="numeric"
                autoComplete="one-time-code"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "login-error" : undefined}
                containerClassName="justify-center sm:justify-start"
              >
                <InputOTPGroup>
                  {[0, 1, 2].map((index) => (
                    <InputOTPSlot key={index} index={index} className="h-12 w-11 font-mono text-lg" />
                  ))}
                </InputOTPGroup>
                <InputOTPSeparator className="text-muted-foreground" />
                <InputOTPGroup>
                  {[3, 4, 5].map((index) => (
                    <InputOTPSlot key={index} index={index} className="h-12 w-11 font-mono text-lg" />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>
            {error && (
              <p id="login-error" role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={busy || code.length !== CODE_LENGTH}>
              {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
              {t("dashboard.login.submit")}
            </Button>
            <p className="text-center text-xs text-muted-foreground sm:text-left">{t("dashboard.login.spam")}</p>
            <div className="flex flex-wrap justify-between gap-2 border-t pt-4 text-sm">
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 text-muted-foreground"
                onClick={() => {
                  setStep("email");
                  setError(null);
                  setCode("");
                }}
              >
                {t("dashboard.login.changeEmail")}
              </Button>
              <Button
                type="button"
                variant="link"
                className="h-auto p-0"
                disabled={busy || cooldown > 0}
                onClick={() => void sendCode(true)}
              >
                {cooldown > 0 ? t("dashboard.login.resendIn", { seconds: cooldown }) : t("dashboard.login.resend")}
              </Button>
            </div>
          </form>
        )}
      </div>
    </DashboardShell>
  );
};

export default DashboardLogin;
