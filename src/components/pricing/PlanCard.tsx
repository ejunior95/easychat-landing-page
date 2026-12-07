import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { PLAN_NAMES, TRIAL_DAYS, type BillingInterval, type Currency, type Plan, type PlanId } from "@/config/plans";
import type { TranslationKey } from "@/i18n";
import { formatNumber, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const DESCRIPTIONS: Record<PlanId, TranslationKey> = {
  starter: "pricing.plan.starter.desc",
  pro: "pricing.plan.pro.desc",
  business: "pricing.plan.business.desc",
};

interface PlanCardProps {
  plan: Plan;
  interval: BillingInterval;
  currency: Currency;
  onSelect: (plan: Plan) => void;
}

export const PlanCard = ({ plan, interval, currency, onSelect }: PlanCardProps) => {
  const { t, language } = useLanguage();
  const cents = plan.prices[currency][interval];
  const price = formatPrice(cents, currency, language);
  const monthlyEquivalent = formatPrice(Math.round(cents / 12), currency, language);

  const features = [
    t("pricing.feature.replies", { count: formatNumber(plan.monthlyQuota, language) }),
    plan.maxDomains === 1
      ? t("pricing.feature.sitesOne")
      : t("pricing.feature.sitesMany", { count: plan.maxDomains }),
    t("pricing.feature.ai"),
    t("pricing.feature.widget"),
    t("pricing.feature.support"),
  ];

  return (
    <div
      className={cn(
        "relative h-full rounded-xl",
        plan.highlighted ? "bg-gradient-brand p-px shadow-glow" : "border",
      )}
    >
      {plan.highlighted && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-foreground text-background hover:bg-foreground">
          {t("pricing.popular")}
        </Badge>
      )}
      <article className="flex h-full flex-col rounded-[calc(var(--radius)-1px)] bg-card p-6 md:p-5 lg:p-7">
        <h3 className="text-lg font-semibold lg:text-xl">{PLAN_NAMES[plan.id]}</h3>
        <p className="mt-1 min-h-[2.5rem] text-sm text-muted-foreground lg:min-h-12 lg:text-base">
          {t(DESCRIPTIONS[plan.id])}
        </p>

        <div className="mt-6">
          {/* "R$ 199,90/mês" é o preço mais largo. No md (3 cards estreitos) a fonte e o padding
              diminuem para ele caber; 48px só a partir do xl. O `flex-wrap` evita estouro se um
              preço ou idioma novo não couber: o período desce para a linha de baixo. */}
          <p className="flex flex-wrap items-baseline gap-1">
            <span className="text-4xl font-semibold tracking-tight md:text-3xl lg:text-4xl xl:text-5xl">{price}</span>
            <span className="text-sm text-muted-foreground lg:text-base">
              {interval === "month" ? t("pricing.perMonth") : t("pricing.perYear")}
            </span>
          </p>
          <p className="mt-1 h-5 text-xs text-muted-foreground lg:h-6 lg:text-sm">
            {interval === "year" && t("pricing.yearEquivalent", { price: monthlyEquivalent })}
          </p>
        </div>

        <Button
          className="mt-6 w-full"
          variant={plan.highlighted ? "default" : "outline"}
          onClick={() => onSelect(plan)}
        >
          {t("pricing.cta", { days: TRIAL_DAYS })}
        </Button>

        <ul className="mt-7 space-y-3 border-t pt-6">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm lg:text-base">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary lg:mt-1" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
};
