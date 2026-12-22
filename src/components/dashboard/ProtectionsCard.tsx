import { useEffect, useId, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { updateSettings, type AccountLicense, type AccountSettingsInput } from "@/lib/account";
import { formatNumber } from "@/lib/format";
import { useAccountError } from "./errors";
import { DashboardCard } from "./DashboardCard";

/** Faixa aceita pelo back (`UpdateSettingsDto`). */
const DAILY_MIN = 1;
const DAILY_MAX = 1000;

interface ProtectionsCardProps {
  license: AccountLicense;
  onSaved: (license: AccountLicense) => void;
  className?: string;
}

/** Liga/desliga do localhost e o teto diário de respostas por visitante. */
export const ProtectionsCard = ({ license, onSaved, className }: ProtectionsCardProps) => {
  const { t, language } = useLanguage();
  const errorText = useAccountError();
  const ids = useId();
  const [busy, setBusy] = useState<"localhost" | "daily" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { dailyLimitPerIp, dailyLimitPerIpDefault, dailyLimitPerIpCustom, devMonthlyQuota } = license.limits;
  // 0 = sem teto (só por ajuste do suporte): o campo começa vazio
  const [daily, setDaily] = useState(dailyLimitPerIp > 0 ? String(dailyLimitPerIp) : "");

  useEffect(() => {
    setDaily(dailyLimitPerIp > 0 ? String(dailyLimitPerIp) : "");
  }, [license.id, dailyLimitPerIp]);

  const noSites = license.sites.length === 0;
  const parsed = Number(daily);
  const dailyValid = daily.trim() !== "" && Number.isInteger(parsed) && parsed >= DAILY_MIN && parsed <= DAILY_MAX;
  const showInvalid = daily.trim() !== "" && !dailyValid;
  const dailyDirty = dailyValid && parsed !== dailyLimitPerIp;

  const save = async (input: AccountSettingsInput, which: "localhost" | "daily", success: string) => {
    setBusy(which);
    setError(null);
    try {
      const updated = await updateSettings(license.id, input);
      onSaved(updated);
      toast.success(success);
    } catch (caught) {
      const message = errorText(caught);
      if (message) setError(message);
    } finally {
      setBusy(null);
    }
  };

  const submitDaily = (event: FormEvent) => {
    event.preventDefault();
    if (dailyDirty) void save({ dailyLimitPerIp: parsed }, "daily", t("dashboard.protect.daily.saved"));
  };

  const switchId = `${ids}-localhost`;
  const dailyId = `${ids}-daily`;
  const disabled = license.locked || busy !== null;

  return (
    <DashboardCard title={t("dashboard.protect.title")} className={className}>
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <Label htmlFor={switchId} className="text-sm font-medium">
              {t("dashboard.protect.localhost.label")}
            </Label>
            <p id={`${switchId}-desc`} className="text-sm text-muted-foreground">
              {t("dashboard.protect.localhost.desc", { count: formatNumber(devMonthlyQuota, language) })}
            </p>
            {noSites && <p className="text-sm text-muted-foreground">{t("dashboard.protect.localhost.needSites")}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2 pt-0.5">
            {busy === "localhost" && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" aria-hidden="true" />}
            <Switch
              id={switchId}
              checked={license.localhostEnabled}
              disabled={disabled || noSites}
              aria-describedby={`${switchId}-desc`}
              onCheckedChange={(checked) =>
                save(
                  { localhostEnabled: checked },
                  "localhost",
                  t(checked ? "dashboard.protect.localhost.on" : "dashboard.protect.localhost.off"),
                )
              }
            />
          </div>
        </div>

        <form onSubmit={submitDaily} className="space-y-2 border-t pt-6">
          <Label htmlFor={dailyId} className="text-sm font-medium">
            {t("dashboard.protect.daily.label")}
          </Label>
          <p id={`${dailyId}-desc`} className="text-sm text-muted-foreground">
            {t("dashboard.protect.daily.desc", { count: formatNumber(dailyLimitPerIpDefault, language) })}
          </p>
          {dailyLimitPerIp === 0 && <p className="text-sm">{t("dashboard.protect.daily.none")}</p>}
          <div className="flex flex-wrap gap-2 pt-1">
            <Input
              id={dailyId}
              type="number"
              inputMode="numeric"
              min={DAILY_MIN}
              max={DAILY_MAX}
              step={1}
              value={daily}
              onChange={(event) => setDaily(event.target.value)}
              aria-describedby={`${dailyId}-desc${showInvalid ? ` ${dailyId}-error` : ""}`}
              aria-invalid={showInvalid || undefined}
              disabled={disabled}
              className="w-28 tabular-nums"
            />
            <Button type="submit" variant="outline" disabled={!dailyDirty || disabled}>
              {busy === "daily" && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
              {t("dashboard.protect.daily.save")}
            </Button>
            {dailyLimitPerIpCustom && (
              <Button
                type="button"
                variant="ghost"
                disabled={disabled}
                onClick={() => save({ dailyLimitPerIp: null }, "daily", t("dashboard.protect.daily.saved"))}
              >
                {t("dashboard.protect.daily.reset")}
              </Button>
            )}
          </div>
          {showInvalid && (
            <p id={`${dailyId}-error`} role="alert" className="text-sm text-destructive">
              {t("dashboard.protect.daily.invalid")}
            </p>
          )}
        </form>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    </DashboardCard>
  );
};
