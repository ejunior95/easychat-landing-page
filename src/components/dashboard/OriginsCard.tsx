import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import type { LicenseActivity } from "@/lib/account";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DashboardCard } from "./DashboardCard";

/** "https://loja.com" vira "loja.com"; o `http://` fica à mostra (é um sinal útil). */
const displayOrigin = (origin: string) => origin.replace(/^https:\/\//, "");

/**
 * Páginas que mais chamaram o chat. Barras finas, todas na mesma escala, com a cor da série do
 * gráfico (sites × localhost) e o selo "localhost" escrito: a cor nunca fala sozinha.
 */
export const OriginsCard = ({ activity, className }: { activity: LicenseActivity | null; className?: string }) => {
  const { t, language } = useLanguage();
  const origins = activity?.origins ?? [];
  const max = Math.max(1, ...origins.map((origin) => origin.count));

  return (
    <DashboardCard
      title={t("dashboard.origins.title")}
      description={t("dashboard.origins.desc", { days: activity?.days ?? 30 })}
      className={className}
    >
      {activity && origins.length === 0 && <p className="text-sm text-muted-foreground">{t("dashboard.origins.empty")}</p>}
      {origins.length > 0 && (
        <ul className="space-y-4">
          {origins.map((origin) => (
            <li key={origin.origin} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="truncate font-mono" title={origin.origin || undefined}>
                    {origin.origin ? displayOrigin(origin.origin) : t("dashboard.origins.unknown")}
                  </span>
                  {origin.local && (
                    <Badge variant="outline" className="shrink-0 px-1.5 py-0 text-[11px] font-normal text-muted-foreground">
                      {t("dashboard.origins.localBadge")}
                    </Badge>
                  )}
                </span>
                <span className="shrink-0 tabular-nums text-muted-foreground">{formatNumber(origin.count, language)}</span>
              </div>
              <div className="h-2" aria-hidden="true">
                <div
                  className={cn("h-full rounded-r-[4px]", origin.local ? "bg-chart-local" : "bg-chart-sites")}
                  style={{ width: `${Math.max((origin.count / max) * 100, 1)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
};
