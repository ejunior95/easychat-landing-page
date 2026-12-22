import { useState, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, Loader2, Sparkles, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { STRIPE_PORTAL_URL } from "@/config/env";
import { openPortal, type AccountLicense } from "@/lib/account";
import { formatDate, formatNumber } from "@/lib/format";
import { useAccountError } from "./errors";
import { DashboardCard } from "./DashboardCard";
import { PLAN_STATUS_LABEL, planNameOf, planStatusOf, type PlanStatus } from "./plan-info";

const STATUS_ICON: Record<PlanStatus, ReactNode> = {
  active: <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />,
  trialing: <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />,
  pastDue: <AlertTriangle className="h-4 w-4 text-warning" aria-hidden="true" />,
  inactive: <XCircle className="h-4 w-4 text-destructive" aria-hidden="true" />,
};

/** Plano, situação da assinatura e o portal do Stripe (sessão criada no servidor). */
export const PlanCard = ({ license, className }: { license: AccountLicense; className?: string }) => {
  const { t, language } = useLanguage();
  const errorText = useAccountError();
  const [busy, setBusy] = useState(false);
  const status = planStatusOf(license);
  const planQuota = license.limits.planMonthlyQuota;

  let period: string;
  if (license.billing === "lifetime") period = t("dashboard.plan.lifetimeDesc");
  else if (license.trialing && license.trialEnd)
    period = t("dashboard.plan.trialEnds", { date: formatDate(license.trialEnd, language) });
  else if (license.currentPeriodEnd) {
    const date = formatDate(license.currentPeriodEnd, language);
    period = license.cancelAtPeriodEnd ? t("dashboard.plan.ends", { date }) : t("dashboard.plan.renews", { date });
  } else period = "";

  const manage = async () => {
    setBusy(true);
    try {
      const { url } = await openPortal(license.id);
      window.location.assign(url);
    } catch (caught) {
      const message = errorText(caught);
      if (message === null) return;
      // Sem sessão do portal pela API: o link fixo do portal (login por e-mail no Stripe)
      if (STRIPE_PORTAL_URL) window.location.assign(STRIPE_PORTAL_URL);
      else toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <DashboardCard title={t("dashboard.plan.title")} className={className}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-2xl font-semibold tracking-tight">{planNameOf(license, t("dashboard.plan.lifetime"))}</p>
        {status && (
          <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium">
            {STATUS_ICON[status]}
            {t(PLAN_STATUS_LABEL[status])}
          </span>
        )}
      </div>
      <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
        {period && <li>{period}</li>}
        <li>
          {planQuota === null
            ? t("dashboard.plan.noQuota")
            : t("dashboard.plan.quota", { count: formatNumber(planQuota, language) })}
        </li>
        <li>
          {license.maxSites === 1
            ? t("dashboard.plan.sitesOne")
            : t("dashboard.plan.sitesMany", { count: license.maxSites })}
        </li>
      </ul>
      {license.canManageSubscription && (
        <Button variant="outline" size="sm" className="mt-5" onClick={manage} disabled={busy}>
          {busy ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
          )}
          {t("dashboard.plan.manage")}
        </Button>
      )}
    </DashboardCard>
  );
};
