import type { LucideIcon } from "lucide-react";
import { Globe, KeyRound, LogIn, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey, TranslationVars } from "@/i18n";
import type { AccountEvent, AccountEventType, LicenseActivity } from "@/lib/account";
import { formatDateTime } from "@/lib/format";
import { DashboardCard } from "./DashboardCard";

const ICONS: Record<AccountEventType, LucideIcon> = {
  login: LogIn,
  domains_changed: Globe,
  key_rotated: KeyRound,
  settings_changed: SlidersHorizontal,
};

type Translate = (key: TranslationKey, vars?: TranslationVars) => string;

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
const text = (value: unknown): string => (typeof value === "string" ? value : "");

/** Uma linha por evento, a partir dos `details` que o back grava (a chave só pelo final). */
function describeEvent(event: AccountEvent, t: Translate): string {
  const details = event.details ?? {};
  switch (event.type) {
    case "login":
      return t("dashboard.events.login");
    case "domains_changed": {
      const changes = [
        ...strings(details.added).map((domain) => `+${domain}`),
        ...strings(details.removed).map((domain) => `−${domain}`),
      ];
      return changes.length > 0
        ? t("dashboard.events.domains", { changes: changes.join(", ") })
        : t("dashboard.events.domainsReordered");
    }
    case "key_rotated": {
      const vars = { from: text(details.previous_suffix), to: text(details.new_suffix) };
      const hours = typeof details.grace_hours === "number" ? details.grace_hours : 0;
      return hours > 0 ? t("dashboard.events.keyGrace", { ...vars, hours }) : t("dashboard.events.keyNow", vars);
    }
    case "settings_changed": {
      const parts: string[] = [];
      if (typeof details.localhost_enabled === "boolean") {
        parts.push(t(details.localhost_enabled ? "dashboard.events.localhostOn" : "dashboard.events.localhostOff"));
      }
      if ("daily_limit_per_ip" in details) {
        parts.push(
          typeof details.daily_limit_per_ip === "number"
            ? t("dashboard.events.daily", { count: details.daily_limit_per_ip })
            : t("dashboard.events.dailyDefault"),
        );
      }
      return parts.join(" · ");
    }
    default:
      return String(event.type);
  }
}

/** Últimas entradas e alterações da licença, com data, hora e IP. */
export const EventsCard = ({ activity, className }: { activity: LicenseActivity | null; className?: string }) => {
  const { t, language } = useLanguage();
  const events = activity?.events ?? [];

  return (
    <DashboardCard title={t("dashboard.events.title")} className={className}>
      {activity && events.length === 0 && <p className="text-sm text-muted-foreground">{t("dashboard.events.empty")}</p>}
      {events.length > 0 && (
        <ol className="space-y-4">
          {events.map((event, index) => {
            const Icon = ICONS[event.type] ?? SlidersHorizontal;
            return (
              <li key={`${event.at}-${index}`} className="flex gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="break-words text-sm">{describeEvent(event, t)}</p>
                  <p className="text-xs text-muted-foreground">
                    <time dateTime={event.at}>{formatDateTime(event.at, language)}</time>
                    {event.ip && <span className="font-mono"> · {event.ip}</span>}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </DashboardCard>
  );
};
