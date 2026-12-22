import { useMemo, useState, type ReactElement } from "react";
import { BarChart3, Table2 } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis, type TooltipProps } from "recharts";
import { Button } from "@/components/ui/button";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/i18n";
import type { DailyUsage, LicenseActivity } from "@/lib/account";
import { formatAxisNumber, formatDay, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DashboardCard } from "./DashboardCard";

const SERIES = ["production", "development"] as const;
type Series = (typeof SERIES)[number];

const SWATCH: Record<Series, string> = { production: "bg-chart-sites", development: "bg-chart-local" };

/** Ponta arredondada da coluna e o vão (cor do card) entre os segmentos empilhados. */
const RADIUS = 4;
const GAP = 2;

interface SegmentProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  fill?: string;
  payload?: DailyUsage;
}

/**
 * Segmento empilhado: só a ponta de cima da coluna é arredondada (4 px), a base fica reta, e
 * entre os dois segmentos sobra um vão de 2 px da cor do card, em vez de uma borda desenhada.
 */
function segmentShape(series: Series) {
  return function Segment({ x = 0, y = 0, width = 0, height = 0, fill, payload }: SegmentProps): ReactElement {
    if (!payload || width <= 0 || height <= 0) return <g />;
    const isTop = series === "development" || payload.development === 0;
    const gap = series === "production" && payload.development > 0 ? Math.min(GAP, height) : 0;
    const top = y + gap;
    const segmentHeight = height - gap;
    if (segmentHeight <= 0) return <g />;
    const bottom = top + segmentHeight;
    const r = isTop ? Math.min(RADIUS, width / 2, segmentHeight) : 0;
    const d =
      r > 0
        ? `M${x},${bottom}V${top + r}A${r},${r} 0 0 1 ${x + r},${top}H${x + width - r}A${r},${r} 0 0 1 ${x + width},${top + r}V${bottom}Z`
        : `M${x},${bottom}V${top}H${x + width}V${bottom}Z`;
    return <path d={d} fill={fill} />;
  };
}

const productionShape = segmentShape("production");
const developmentShape = segmentShape("development");

interface ActivityTooltipProps extends TooltipProps<number, string> {
  labels: Record<Series, string>;
  language: Language;
}

/** As duas séries do dia, com o número na frente e um traço da cor da série. */
const ActivityTooltip = ({ active, payload, labels, language }: ActivityTooltipProps) => {
  const day = payload?.[0]?.payload as DailyUsage | undefined;
  if (!active || !day) return null;
  return (
    <div className="min-w-[9rem] rounded-lg border border-border/60 bg-background px-3 py-2 text-xs shadow-xl">
      <p className="mb-1.5 text-muted-foreground">{formatDay(day.date, language, "medium")}</p>
      <ul className="space-y-1">
        {SERIES.map((series) => (
          <li key={series} className="flex items-center gap-2">
            <span
              className="h-3 w-0.5 shrink-0 rounded-full"
              style={{ backgroundColor: `var(--color-${series})` }}
              aria-hidden="true"
            />
            <span className="font-semibold tabular-nums text-foreground">{formatNumber(day[series], language)}</span>
            <span className="text-muted-foreground">{labels[series]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

interface ActivityTableProps {
  daily: DailyUsage[];
  labels: Record<Series, string>;
  caption: string;
}

/** O gráfico em tabela, do dia mais recente para o mais antigo. */
const ActivityTable = ({ daily, labels, caption }: ActivityTableProps) => {
  const { t, language } = useLanguage();
  const rows = [...daily].reverse();
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="max-h-[22rem] overflow-y-auto rounded-lg border">
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="sticky top-0 bg-card">
          <tr className="text-muted-foreground">
            <th scope="col" className="px-3 py-2 text-left font-medium">
              {t("dashboard.activity.date")}
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              {labels.production}
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              {labels.development}
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              {t("dashboard.activity.total")}
            </th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {rows.map((day) => (
            <tr key={day.date} className="border-t">
              <th scope="row" className="px-3 py-1.5 text-left font-normal">
                {formatDay(day.date, language, "medium")}
              </th>
              <td className="px-3 py-1.5 text-right">{formatNumber(day.production, language)}</td>
              <td className="px-3 py-1.5 text-right">{formatNumber(day.development, language)}</td>
              <td className="px-3 py-1.5 text-right font-medium">
                {formatNumber(day.production + day.development, language)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

interface ActivityCardProps {
  activity: LicenseActivity | null;
  /** Recarregando: mantém o desenho anterior, mais apagado (sem pulo de layout). */
  loading: boolean;
}

/** Respostas por dia nos últimos 30 dias, empilhando sites e localhost, com a tabela equivalente. */
export const ActivityCard = ({ activity, loading }: ActivityCardProps) => {
  const { t, language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState<"chart" | "table">("chart");

  const days = activity?.days ?? 30;
  const sitesLabel = t("dashboard.activity.sites");
  const localLabel = t("dashboard.activity.local");
  const labels = useMemo<Record<Series, string>>(
    () => ({ production: sitesLabel, development: localLabel }),
    [sitesLabel, localLabel],
  );
  const config = useMemo(
    () =>
      ({
        production: { label: sitesLabel, color: "hsl(var(--chart-sites))" },
        development: { label: localLabel, color: "hsl(var(--chart-local))" },
      }) satisfies ChartConfig,
    [sitesLabel, localLabel],
  );
  const totals = useMemo(() => {
    const sum: Record<Series, number> = { production: 0, development: 0 };
    for (const day of activity?.daily ?? []) {
      sum.production += day.production;
      sum.development += day.development;
    }
    return sum;
  }, [activity]);

  const empty = totals.production + totals.development === 0;
  const title = t("dashboard.activity.title", { days });
  const chartLabel = t("dashboard.activity.chartLabel", {
    days,
    sites: formatNumber(totals.production, language),
    local: formatNumber(totals.development, language),
  });

  const toggle =
    activity && !empty ? (
      <Button
        variant="ghost"
        size="sm"
        aria-pressed={view === "table"}
        onClick={() => setView((current) => (current === "chart" ? "table" : "chart"))}
        className="gap-1.5 text-muted-foreground"
      >
        {view === "chart" ? (
          <Table2 className="h-4 w-4" aria-hidden="true" />
        ) : (
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
        )}
        {view === "chart" ? t("dashboard.activity.showTable") : t("dashboard.activity.showChart")}
      </Button>
    ) : null;

  return (
    <DashboardCard title={title} description={t("dashboard.activity.desc")} action={toggle}>
      <div
        className={cn("transition-opacity", loading && activity && "opacity-60")}
        aria-busy={loading || undefined}
      >
        {!activity ? (
          <div className="h-[272px]" />
        ) : empty ? (
          <p className="flex min-h-[160px] items-center justify-center rounded-lg border border-dashed px-6 text-center text-sm text-muted-foreground">
            {t("dashboard.activity.empty", { days })}
          </p>
        ) : (
          <>
            <ul className="mb-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {SERIES.map((series) => (
                <li key={series} className="flex items-center gap-2">
                  <span className={cn("h-2.5 w-2.5 rounded-[3px]", SWATCH[series])} aria-hidden="true" />
                  <span className="text-muted-foreground">{labels[series]}</span>
                  <span className="font-medium tabular-nums">{formatNumber(totals[series], language)}</span>
                </li>
              ))}
            </ul>
            {view === "chart" ? (
              <figure>
                <figcaption className="sr-only">{chartLabel}</figcaption>
                <ChartContainer
                  config={config}
                  className="aspect-auto h-[240px] w-full [&_.recharts-cartesian-axis-tick_text]:tabular-nums"
                >
                  {/* Margem direita para o rótulo do último dia, centrado na última coluna, não ser cortado */}
                  <BarChart data={activity.daily} accessibilityLayer margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
                    <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="date"
                      tickLine={false}
                      axisLine={{ stroke: "hsl(var(--input))" }}
                      tickMargin={8}
                      minTickGap={20}
                      tickFormatter={(value: string) => formatDay(value, language, "short")}
                    />
                    <YAxis
                      allowDecimals={false}
                      tickLine={false}
                      axisLine={false}
                      width={40}
                      tickMargin={4}
                      tickFormatter={(value: number) => formatAxisNumber(value, language)}
                    />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--muted))", opacity: 0.7 }}
                      isAnimationActive={false}
                      content={<ActivityTooltip labels={labels} language={language} />}
                    />
                    <Bar
                      dataKey="production"
                      stackId="usage"
                      fill="var(--color-production)"
                      maxBarSize={24}
                      shape={productionShape}
                      isAnimationActive={!reduceMotion}
                    />
                    <Bar
                      dataKey="development"
                      stackId="usage"
                      fill="var(--color-development)"
                      maxBarSize={24}
                      shape={developmentShape}
                      isAnimationActive={!reduceMotion}
                    />
                  </BarChart>
                </ChartContainer>
              </figure>
            ) : (
              <ActivityTable daily={activity.daily} labels={labels} caption={title} />
            )}
          </>
        )}
      </div>
    </DashboardCard>
  );
};
