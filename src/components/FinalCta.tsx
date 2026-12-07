import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/landing/Reveal";
import { Section } from "@/components/landing/Section";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRIAL_DAYS } from "@/config/plans";

export const FinalCta = () => {
  const { t } = useLanguage();

  return (
    <Section aria-labelledby="final-cta-title" className="pt-0 sm:pt-0 lg:pt-0">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="bg-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl space-y-5 lg:max-w-3xl">
            <h2 id="final-cta-title" className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {t("finalCta.title")}
            </h2>
            <p className="text-pretty text-muted-foreground sm:text-lg lg:text-xl">
              {t("finalCta.subtitle", { days: TRIAL_DAYS })}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/#pricing">
                  {t("finalCta.primary")}
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link to="/contact">{t("finalCta.secondary")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};
