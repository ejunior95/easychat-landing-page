import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { BrowserFrame } from "@/components/landing/BrowserFrame";
import { useLanguage } from "@/contexts/LanguageContext";
import { translate, type TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

interface Step {
  role: "user" | "bot";
  text: TranslationKey;
}

const SCRIPT: Step[] = [
  { role: "user", text: "demo.user1" },
  { role: "bot", text: "demo.bot1" },
  { role: "user", text: "demo.user2" },
  { role: "bot", text: "demo.bot2" },
];

const Bubble = ({ role, children }: { role: Step["role"]; children: ReactNode }) => (
  <div
    className={cn(
      "max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed animate-in fade-in slide-in-from-bottom-1 duration-300",
      role === "user"
        ? "ml-auto rounded-br-md bg-primary text-primary-foreground"
        : "rounded-bl-md bg-muted text-foreground",
    )}
  >
    {children}
  </div>
);

/**
 * Conversa roteirizada que se repete: a pergunta aparece, o assistente "digita" e a resposta
 * chega palavra por palavra, como no widget real. Com movimento reduzido, mostra a conversa pronta.
 */
export const HeroChatDemo = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(SCRIPT.length);
  const [typing, setTyping] = useState(false);
  const [partial, setPartial] = useState<string | null>(null);

  useEffect(() => {
    if (reduceMotion) {
      setShown(SCRIPT.length);
      setTyping(false);
      setPartial(null);
      return;
    }

    let cancelled = false;
    const timers: number[] = [];
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const play = async () => {
      while (!cancelled) {
        setShown(0);
        setPartial(null);
        setTyping(false);
        await sleep(700);
        for (let i = 0; i < SCRIPT.length; i++) {
          if (cancelled) return;
          const step = SCRIPT[i];
          if (step.role === "user") {
            setShown(i + 1);
            await sleep(600);
            continue;
          }
          setTyping(true);
          await sleep(1100);
          if (cancelled) return;
          setTyping(false);
          const words = translate(language, step.text).split(/(?<=\s)/);
          for (let w = 1; w <= words.length; w++) {
            if (cancelled) return;
            setPartial(words.slice(0, w).join(""));
            await sleep(60);
          }
          setPartial(null);
          setShown(i + 1);
          await sleep(1200);
        }
        await sleep(3500);
      }
    };
    void play();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [language, reduceMotion]);

  return (
    <figure className="relative">
      <figcaption className="sr-only">{t("demo.label")}</figcaption>
      <BrowserFrame url={language === "pt" ? "sualoja.com.br" : "yourstore.com"}>
        <div className="relative flex h-[420px] bg-background/40 sm:h-[460px]" aria-hidden="true">
          {/* "Página" do cliente ao fundo */}
          <div className="hidden flex-1 flex-col gap-4 p-6 sm:flex">
            <div className="h-5 w-2/3 rounded bg-muted" />
            <div className="h-3 w-full rounded bg-muted/60" />
            <div className="h-3 w-5/6 rounded bg-muted/60" />
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div className="aspect-[4/3] rounded-lg bg-muted/50" />
              <div className="aspect-[4/3] rounded-lg bg-muted/50" />
            </div>
            <div className="h-3 w-1/2 rounded bg-muted/60" />
          </div>

          {/* Widget */}
          <div className="flex w-full flex-col border-l bg-card sm:m-4 sm:w-[300px] sm:rounded-xl sm:border sm:shadow-glow">
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <LogoMark className="h-8 w-8" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{t("demo.botName")}</p>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  {t("demo.status")}
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden p-4">
              {SCRIPT.slice(0, shown).map((step) => (
                <Bubble key={step.text} role={step.role}>
                  {t(step.text)}
                </Bubble>
              ))}
              {partial !== null && (
                <Bubble role="bot">
                  {partial}
                  <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-caret bg-foreground/70" />
                </Bubble>
              )}
              {typing && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-muted px-3.5 py-3">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-muted-foreground"
                      style={{ animationDelay: `${dot * 0.15}s` }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="m-3 flex items-center gap-2 rounded-full border bg-background/60 py-1.5 pl-4 pr-1.5">
              <span className="flex-1 truncate text-xs text-muted-foreground">{t("demo.placeholder")}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </figure>
  );
};
