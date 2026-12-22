import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import confetti from "canvas-confetti";
import { AlertCircle, ArrowRight, Check, Copy, ExternalLink, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";
import { FrameworkPicker } from "@/components/landing/FrameworkPicker";
import { InstallSteps } from "@/components/landing/InstallSteps";
import { CliShortcut } from "@/components/landing/CliShortcut";
import { Reveal } from "@/components/landing/Reveal";
import { useCopy } from "@/components/landing/useCopy";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "@/components/ui/sonner";
import { BRAND_PRIMARY_HEX, BRAND_VIOLET_HEX } from "@/config/brand";
import { API_BASE_URL, STRIPE_PORTAL_URL } from "@/config/env";
import { DOCS_URL } from "@/config/links";
import { PLAN_NAMES, isPlanId } from "@/config/plans";
import { cliCommand, installSteps } from "@/config/snippets";
import { useFramework } from "@/hooks/useFramework";
import { isLocalHost } from "@/lib/domain";
import { formatDate, formatNumber } from "@/lib/format";

/** Resposta de `GET /license` (contrato no CLAUDE.md da raiz do workspace). */
interface LicenseResponse {
  key: string;
  domains: string[];
  billing: "lifetime" | "subscription";
  plan: string;
  subscriptionStatus: string | null;
  currentPeriodEnd: string | null;
  trialEnd: string | null;
  cancelAtPeriodEnd: boolean;
  /** null = sem teto. */
  monthlyQuota: number | null;
  trialQuota: number | null;
  maxDomains: number | null;
}

type State = { status: "loading" } | { status: "error" } | { status: "ready"; license: LicenseResponse };

// O webhook do Stripe costuma levar poucos segundos; depois de ~1 min, desiste e mostra o erro
const MAX_ATTEMPTS = 30;
const RETRY_MS = 2000;

function celebrate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const end = Date.now() + 2500;
  const colors = [BRAND_PRIMARY_HEX, BRAND_VIOLET_HEX, "#ffffff"];
  const frame = () => {
    confetti({ particleCount: 3, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors });
    confetti({ particleCount: 3, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

const PageShell = ({ children }: { children: ReactNode }) => (
  <div className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
    <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
    <div className="bg-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" aria-hidden="true" />
    <header className="container flex h-16 max-w-3xl items-center">
      <Link to="/" className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <Logo />
      </Link>
    </header>
    <main id="main" className="container max-w-3xl pb-20 pt-8 sm:pt-12">
      {children}
    </main>
  </div>
);

const Success = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get("session_id");
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    if (!sessionId) {
      navigate("/", { replace: true });
      return;
    }
    if (!API_BASE_URL) {
      console.error("[success] VITE_BASE_URL não definida");
      setState({ status: "error" });
      return;
    }

    const controller = new AbortController();
    let attempts = 0;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    const poll = async () => {
      attempts += 1;
      try {
        const response = await fetch(
          `${API_BASE_URL}/license?session_id=${encodeURIComponent(sessionId)}`,
          { signal: controller.signal },
        );
        if (response.status === 404 && attempts < MAX_ATTEMPTS) {
          retryTimer = setTimeout(poll, RETRY_MS);
          return;
        }
        if (!response.ok) throw new Error(`GET /license respondeu ${response.status}`);
        const license = (await response.json()) as LicenseResponse;
        setState({ status: "ready", license });
        celebrate();
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("[success]", error);
        setState({ status: "error" });
      }
    };

    void poll();
    return () => {
      controller.abort();
      clearTimeout(retryTimer);
    };
  }, [sessionId, navigate]);

  if (state.status === "loading") {
    return (
      <PageShell>
        <LoadingState />
      </PageShell>
    );
  }
  if (state.status === "error") {
    return (
      <PageShell>
        <ErrorState />
      </PageShell>
    );
  }
  return (
    <PageShell>
      <LicenseDetails license={state.license} />
    </PageShell>
  );
};

const LoadingState = () => {
  const { t } = useLanguage();
  return (
    <div role="status" className="flex flex-col items-center py-24 text-center">
      <Loader2 className="mb-6 h-10 w-10 animate-spin text-primary" aria-hidden="true" />
      <h1 className="text-2xl font-semibold tracking-tight">{t("success.loading.title")}</h1>
      <p className="mt-2 max-w-md text-muted-foreground">{t("success.loading.desc")}</p>
    </div>
  );
};

const ErrorState = () => {
  const { t } = useLanguage();
  return (
    <div role="alert" className="mx-auto max-w-lg rounded-xl border border-destructive/40 bg-card p-8 text-center">
      <AlertCircle className="mx-auto mb-4 h-10 w-10 text-destructive" aria-hidden="true" />
      <h1 className="text-xl font-semibold">{t("success.error.title")}</h1>
      <p className="mt-2 text-muted-foreground">{t("success.error.desc")}</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild>
          <Link to="/contact">{t("success.error.cta")}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/">{t("success.home")}</Link>
        </Button>
      </div>
    </div>
  );
};

const LicenseDetails = ({ license }: { license: LicenseResponse }) => {
  const { t, language } = useLanguage();
  const { copied, copy } = useCopy();
  // Mesmo framework escolhido no Playground antes da compra (fica no localStorage)
  const [framework, setFramework] = useFramework();

  const isSubscription = license.billing === "subscription";
  const trialing = license.subscriptionStatus === "trialing";
  const planName = isPlanId(license.plan) ? PLAN_NAMES[license.plan] : license.plan;
  const sites = license.domains.filter((domain) => !isLocalHost(domain));

  const title = !isSubscription
    ? t("success.title.lifetime")
    : trialing
      ? t("success.title.trial")
      : t("success.title.active");

  let periodNote: string | null = null;
  if (trialing && license.trialEnd) {
    periodNote = t("success.trialEnds", {
      date: formatDate(license.trialEnd, language),
      count: formatNumber(license.trialQuota ?? 0, language),
    });
  } else if (license.currentPeriodEnd) {
    const date = formatDate(license.currentPeriodEnd, language);
    periodNote = license.cancelAtPeriodEnd ? t("success.endsOn", { date }) : t("success.renews", { date });
  }

  const handleCopy = async () => {
    if (await copy(license.key)) toast.success(t("success.copied"), { description: t("success.copyToast") });
  };

  const steps = installSteps(framework, license.key);

  return (
    <div className="space-y-10">
      <Reveal className="space-y-3 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-success/15">
          <Check className="h-7 w-7 text-success" aria-hidden="true" />
        </div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="text-muted-foreground sm:text-lg">
          {isSubscription ? t("success.subtitle", { plan: planName }) : t("success.subtitleLifetime")}
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <section aria-labelledby="license-key-label" className="rounded-xl border bg-card p-6 shadow-card">
          <h2 id="license-key-label" className="text-sm font-medium text-muted-foreground">
            {t("success.key.label")}
          </h2>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <code className="flex-1 break-all rounded-lg border bg-background px-4 py-3 font-mono text-base sm:text-lg">
              {license.key}
            </code>
            <Button onClick={handleCopy} variant="outline" className="shrink-0">
              {copied ? (
                <Check className="mr-2 h-4 w-4 text-success" aria-hidden="true" />
              ) : (
                <Copy className="mr-2 h-4 w-4" aria-hidden="true" />
              )}
              {copied ? t("success.copied") : t("success.copy")}
            </Button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {t("success.key.hint")} {t("success.emailNote")}
          </p>

          <dl className="mt-6 grid gap-6 border-t pt-6 sm:grid-cols-2">
            {isSubscription && (
              <div>
                <dt className="text-sm font-medium text-muted-foreground">{t("success.plan.label")}</dt>
                <dd className="mt-1.5 space-y-1">
                  <p className="flex items-center gap-2 font-medium">
                    {planName}
                    {trialing && (
                      <Badge variant="outline" className="border-primary/30 text-primary">
                        {t("success.trialBadge")}
                      </Badge>
                    )}
                  </p>
                  {license.monthlyQuota !== null && (
                    <p className="text-sm text-muted-foreground">
                      {t("success.plan.quota", { count: formatNumber(license.monthlyQuota, language) })}
                    </p>
                  )}
                  {periodNote && <p className="text-sm text-muted-foreground">{periodNote}</p>}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-sm font-medium text-muted-foreground">{t("success.domains.label")}</dt>
              <dd className="mt-1.5">
                <ul className="flex flex-wrap gap-2">
                  {sites.map((domain) => (
                    <li key={domain} className="rounded-md border bg-background px-2.5 py-1 font-mono text-sm">
                      {domain}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-muted-foreground">{t("success.domains.local")}</p>
              </dd>
            </div>
          </dl>
        </section>
      </Reveal>

      <Reveal delay={0.1} className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">{t("success.install.title")}</h2>
        <FrameworkPicker value={framework} onChange={setFramework} />
        {framework !== "html" && <CliShortcut command={cliCommand(license.key)} withKey />}
        <InstallSteps steps={steps} />
      </Reveal>

      <Reveal delay={0.15}>
        <section
          aria-labelledby="success-dashboard-title"
          className="flex flex-col gap-4 rounded-xl border bg-card p-6 shadow-card sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h2 id="success-dashboard-title" className="font-semibold">
              {t("success.dashboard.title")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("success.dashboard.desc")}</p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link to="/dashboard">
              {t("success.dashboard.cta")}
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </Reveal>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button asChild>
          <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">
            {t("success.docs")}
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
        {isSubscription && STRIPE_PORTAL_URL && (
          <Button asChild variant="outline">
            <a href={STRIPE_PORTAL_URL} target="_blank" rel="noopener noreferrer">
              {t("success.manage")}
              <ExternalLink className="ml-1 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        )}
        <Button asChild variant="ghost">
          <Link to="/">{t("success.home")}</Link>
        </Button>
      </div>
    </div>
  );
};

export default Success;
