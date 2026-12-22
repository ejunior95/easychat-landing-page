import { AlertTriangle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { AccountLicense } from "@/lib/account";
import { formatNumber, formatUtcDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DashboardCard } from "./DashboardCard";

type Series = "sites" | "local";
type Level = "ok" | "warning" | "full";

const SERIES_FILL: Record<Series, string> = { sites: "bg-chart-sites", local: "bg-chart-local" };
const SERIES_TRACK: Record<Series, string> = { sites: "bg-chart-sites/20", local: "bg-chart-local/20" };

interface UsageMeterProps {
  label: string;
  used: number;
  /** null = sem teto. */
  limit: number | null;
  series: Series;
  /** Aviso quando a cota acaba. */
  fullText: string;
  note?: string;
}

/**
 * Uso contra a cota. A barra leva a cor da série (a mesma do gráfico); acima de 80% vira
 * "atenção" e, esgotada, "crítico", sempre com ícone e texto. O trilho é a mesma cor, apagada.
 */
const UsageMeter = ({ label, used, limit, series, fullText, note }: UsageMeterProps) => {
  const { t, language } = useLanguage();
  const ratio = limit ? used / limit : 0;
  const level: Level = limit === null ? "ok" : limit === 0 || ratio >= 1 ? "full" : ratio >= 0.8 ? "warning" : "ok";
  const percent = Math.min(100, ratio * 100);
  // Um pouco de barra para qualquer uso, para 3 de 5.000 não parecer zero
  const width = used > 0 ? Math.max(percent, 1.5) : 0;
  const fill = level === "full" ? "bg-destructive" : level === "warning" ? "bg-warning" : SERIES_FILL[series];
  const track = level === "full" ? "bg-destructive/20" : level === "warning" ? "bg-warning/20" : SERIES_TRACK[series];
  const usedText = formatNumber(used, language);

  return (
    <div className="min-w-0">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-semibold tracking-tight">{usedText}</span>
        <span className="text-sm text-muted-foreground">
          {limit === null
            ? t("dashboard.usage.noLimit")
            : t("dashboard.usage.of", { limit: formatNumber(limit, language) })}
        </span>
      </p>
      {limit !== null && limit > 0 && (
        <div
          role="meter"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={limit}
          aria-valuenow={Math.min(used, limit)}
          aria-valuetext={t("dashboard.usage.meterText", {
            used: usedText,
            limit: formatNumber(limit, language),
          })}
          className={cn("mt-3 h-2 overflow-hidden rounded-full", track)}
        >
          <div
            className={cn("h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none", fill)}
            style={{ width: `${width}%` }}
          />
        </div>
      )}
      {level !== "ok" && (
        <p className="mt-2 flex items-start gap-1.5 text-sm">
          <AlertTriangle
            className={cn("mt-0.5 h-4 w-4 shrink-0", level === "full" ? "text-destructive" : "text-warning")}
            aria-hidden="true"
          />
          <span>{level === "full" ? fullText : t("dashboard.usage.warning")}</span>
        </p>
      )}
      {note && <p className="mt-2 text-sm text-muted-foreground">{note}</p>}
    </div>
  );
};

/** Uso do mês: produção (cota do plano) e localhost (cota de testes), separados. */
export const UsageCard = ({ license }: { license: AccountLicense }) => {
  const { t, language } = useLanguage();
  const resets = formatUtcDate(license.usage.resetsAt, language);
  const { monthlyQuota, planMonthlyQuota, devMonthlyQuota } = license.limits;

  return (
    <DashboardCard title={t("dashboard.usage.title")} description={t("dashboard.usage.resets", { date: resets })}>
      <div className="grid gap-8 sm:grid-cols-2">
        <UsageMeter
          label={t("dashboard.usage.sites")}
          used={license.usage.production}
          limit={monthlyQuota}
          series="sites"
          fullText={t("dashboard.usage.full", { date: resets })}
        />
        <UsageMeter
          label={t("dashboard.usage.local")}
          used={license.usage.development}
          limit={devMonthlyQuota}
          series="local"
          fullText={t("dashboard.usage.localFull", { date: resets })}
          note={license.localhostEnabled ? undefined : t("dashboard.usage.localOff")}
        />
      </div>
      {license.trialing && monthlyQuota !== null && planMonthlyQuota !== null && (
        <p className="mt-6 text-sm text-muted-foreground">
          {t("dashboard.usage.trialNote", {
            trial: formatNumber(monthlyQuota, language),
            plan: formatNumber(planMonthlyQuota, language),
          })}
        </p>
      )}
    </DashboardCard>
  );
};
