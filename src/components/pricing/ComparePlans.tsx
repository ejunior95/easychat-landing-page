import { useState, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useLanguage } from "@/contexts/LanguageContext";
import { PLANS, PLAN_NAMES, TRIAL_DAYS, type Plan } from "@/config/plans";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Tabela comparativa, recolhida por padrão (no celular ocupa muito espaço). */
export const ComparePlans = () => {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);

  const included = (
    <>
      <Check className="mx-auto h-4 w-4 text-primary" aria-hidden="true" />
      <span className="sr-only">{t("pricing.compare.included")}</span>
    </>
  );

  const rows: { label: string; value: (plan: Plan) => ReactNode }[] = [
    { label: t("pricing.compare.replies"), value: (plan) => formatNumber(plan.monthlyQuota, language) },
    { label: t("pricing.compare.sites"), value: (plan) => plan.maxDomains },
    { label: t("pricing.compare.ai"), value: () => included },
    { label: t("pricing.compare.widget"), value: () => included },
    { label: t("pricing.compare.trial", { days: TRIAL_DAYS }), value: () => included },
    { label: t("pricing.compare.support"), value: () => included },
  ];

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mt-10">
      <CollapsibleTrigger className="mx-auto flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {t("pricing.compare.toggle")}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-4 overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[520px] text-sm lg:text-base">
            <thead className="bg-muted/40">
              <tr>
                <th scope="col" className="px-4 py-3 text-left font-medium">
                  {t("pricing.compare.feature")}
                </th>
                {PLANS.map((plan) => (
                  <th key={plan.id} scope="col" className="px-4 py-3 text-center font-medium">
                    {PLAN_NAMES[plan.id]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t">
                  <th scope="row" className="px-4 py-3 text-left font-normal text-muted-foreground">
                    {row.label}
                  </th>
                  {PLANS.map((plan) => (
                    <td key={plan.id} className="px-4 py-3 text-center">
                      {row.value(plan)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
