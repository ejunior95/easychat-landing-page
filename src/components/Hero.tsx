import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyCommand } from "@/components/landing/CopyCommand";
import { Reveal } from "@/components/landing/Reveal";
import { HeroChatDemo } from "@/components/HeroChatDemo";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRIAL_DAYS } from "@/config/plans";
import { DOCS_URL, INSTALL_COMMAND } from "@/config/links";

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="bg-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]" aria-hidden="true" />

      <div className="container grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <Reveal className="space-y-8 text-center lg:text-left">
          <Link
            to="/#pricing"
            className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/15"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t("hero.badge", { days: TRIAL_DAYS })}
          </Link>

          <div className="space-y-5">
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {t("hero.title")} <span className="text-gradient">{t("hero.titleHighlight")}</span>
            </h1>
            <p className="mx-auto max-w-xl text-pretty text-lg text-muted-foreground lg:mx-0">
              {t("hero.subtitle")}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button asChild size="lg" className="h-11 w-full px-6 sm:w-auto">
              <Link to="/#pricing">
                {t("hero.cta.primary")}
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 w-full px-6 sm:w-auto">
              <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">
                {t("hero.cta.secondary")}
              </a>
            </Button>
          </div>

          <div className="flex flex-col items-center gap-4 lg:items-start">
            <CopyCommand command={INSTALL_COMMAND} />
            <p className="text-sm text-muted-foreground">{t("hero.trust", { days: TRIAL_DAYS })}</p>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <HeroChatDemo />
        </Reveal>
      </div>
    </section>
  );
};
