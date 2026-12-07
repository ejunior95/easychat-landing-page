import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Gift, Lock, RefreshCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Reveal } from "@/components/landing/Reveal";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "@/components/ui/sonner";
import { NPM_URL } from "@/config/links";
import { PLANS, TRIAL_DAYS, type BillingInterval, type Currency, type Plan } from "@/config/plans";
import { CheckoutDialog } from "./CheckoutDialog";
import { ComparePlans } from "./ComparePlans";
import { PlanCard } from "./PlanCard";

const toggleItemClass =
  "h-8 rounded-md px-3 text-sm text-muted-foreground data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm";

export const Pricing = () => {
  const { t, language } = useLanguage();
  const [billing, setBilling] = useState<BillingInterval>("month");
  const [currency, setCurrency] = useState<Currency>(language === "pt" ? "brl" : "usd");
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [searchParams] = useSearchParams();
  const canceledHandled = useRef(false);

  // Moeda padrão acompanha o idioma; o visitante ainda pode trocar
  useEffect(() => {
    setCurrency(language === "pt" ? "brl" : "usd");
  }, [language]);

  // Voltou do Stripe sem pagar (`/?canceled=true#pricing`)
  useEffect(() => {
    if (canceledHandled.current || searchParams.get("canceled") !== "true") return;
    canceledHandled.current = true;
    toast(t("pricing.canceled.title"), { description: t("pricing.canceled.desc") });
    // Limpa a URL sem passar pelo router (não dispara rolagem nem nova navegação)
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.hash}`);
  }, [searchParams, t]);

  return (
    <Section id="pricing" aria-labelledby="pricing-title" className="border-t">
      <div className="bg-glow pointer-events-none absolute inset-x-0 top-24 -z-10 h-[480px] opacity-60" aria-hidden="true" />
      <SectionHeader
        titleId="pricing-title"
        eyebrow={t("pricing.eyebrow")}
        title={t("pricing.title")}
        subtitle={t("pricing.subtitle", { days: TRIAL_DAYS })}
        className="mb-10 sm:mb-12"
      />

      <div className="mb-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <ToggleGroup
          type="single"
          value={billing}
          onValueChange={(value) => value && setBilling(value as BillingInterval)}
          aria-label={t("pricing.billing.label")}
          className="rounded-lg border bg-muted/40 p-1"
        >
          <ToggleGroupItem value="month" className={toggleItemClass}>
            {t("pricing.billing.month")}
          </ToggleGroupItem>
          <ToggleGroupItem value="year" className={toggleItemClass}>
            {t("pricing.billing.year")}
            <Badge variant="outline" className="ml-2 border-primary/30 px-1.5 py-0 text-[10px] font-medium text-primary lg:text-xs">
              {t("pricing.billing.yearBadge")}
            </Badge>
          </ToggleGroupItem>
        </ToggleGroup>

        <ToggleGroup
          type="single"
          value={currency}
          onValueChange={(value) => value && setCurrency(value as Currency)}
          aria-label={t("pricing.currency.label")}
          className="rounded-lg border bg-muted/40 p-1"
        >
          <ToggleGroupItem value="brl" className={toggleItemClass}>
            BRL
          </ToggleGroupItem>
          <ToggleGroupItem value="usd" className={toggleItemClass}>
            USD
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="grid gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
        {PLANS.map((plan, index) => (
          <Reveal key={plan.id} delay={index * 0.06} className="h-full">
            <PlanCard plan={plan} interval={billing} currency={currency} onSelect={setSelectedPlan} />
          </Reveal>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground lg:text-sm">{t("pricing.ctaNote")}</p>

      <Reveal className="mt-8">
        <div className="flex flex-col gap-4 rounded-xl border bg-card/40 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h3 className="flex items-baseline gap-3 font-semibold lg:text-lg">
              {t("pricing.free.title")}
              <span className="text-sm font-normal text-muted-foreground lg:text-base">{t("pricing.free.price")}</span>
            </h3>
            <p className="max-w-2xl text-sm text-muted-foreground lg:text-base">{t("pricing.free.desc")}</p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <a href={NPM_URL} target="_blank" rel="noopener noreferrer">
              {t("pricing.free.cta")}
            </a>
          </Button>
        </div>
      </Reveal>

      <ComparePlans />

      <ul className="mt-10 flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground sm:flex-row sm:gap-8 lg:text-base">
        <li className="flex items-center gap-2">
          <Lock className="h-4 w-4" aria-hidden="true" />
          {t("pricing.trust.stripe")}
        </li>
        <li className="flex items-center gap-2">
          <RefreshCcw className="h-4 w-4" aria-hidden="true" />
          {t("pricing.trust.cancel")}
        </li>
        <li className="flex items-center gap-2">
          <Gift className="h-4 w-4" aria-hidden="true" />
          {t("pricing.trust.trial", { days: TRIAL_DAYS })}
        </li>
      </ul>
      <p className="mt-4 text-center text-xs text-muted-foreground lg:text-sm">{t("pricing.lifetimeNote")}</p>

      {selectedPlan && (
        <CheckoutDialog
          plan={selectedPlan}
          interval={billing}
          currency={currency}
          onOpenChange={(open) => !open && setSelectedPlan(null)}
        />
      )}
    </Section>
  );
};
