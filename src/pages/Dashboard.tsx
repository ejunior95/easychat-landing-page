import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, Loader2, Lock, XCircle } from "lucide-react";
import { ActivityCard } from "@/components/dashboard/ActivityCard";
import { DashboardNotice } from "@/components/dashboard/DashboardCard";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { EventsCard } from "@/components/dashboard/EventsCard";
import { KeyCard } from "@/components/dashboard/KeyCard";
import { OriginsCard } from "@/components/dashboard/OriginsCard";
import { PlanCard } from "@/components/dashboard/PlanCard";
import { ProtectionsCard } from "@/components/dashboard/ProtectionsCard";
import { SitesCard } from "@/components/dashboard/SitesCard";
import { UsageCard } from "@/components/dashboard/UsageCard";
import { isUnauthorized, useAccountError } from "@/components/dashboard/errors";
import { planNameOf } from "@/components/dashboard/plan-info";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { getActivity, listLicenses, logout, type AccountLicense, type LicenseActivity } from "@/lib/account";
import { isAbortError } from "@/lib/api";

type PageState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; email: string; licenses: AccountLicense[] };

interface LicensePanelProps {
  license: AccountLicense;
  onChange: (license: AccountLicense) => void;
}

/** Uma licença: chave, plano, uso, gráfico, sites, proteções, origens e histórico. */
const LicensePanel = ({ license, onChange }: LicensePanelProps) => {
  const { t } = useLanguage();
  const errorText = useAccountError();
  const [activity, setActivity] = useState<LicenseActivity | null>(null);
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    getActivity(license.id, controller.signal)
      .then(setActivity)
      .catch((caught: unknown) => {
        if (isAbortError(caught)) return;
        const message = errorText(caught);
        if (message) toast.error(message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [license.id, version, errorText]);

  // Toda alteração entra no histórico: o painel relê a atividade depois de salvar
  const handleChange = useCallback(
    (updated: AccountLicense) => {
      onChange(updated);
      setVersion((current) => current + 1);
    },
    [onChange],
  );

  return (
    <div className="mt-6 space-y-6">
      {license.locked && (
        <DashboardNotice tone="warning" icon={<Lock className="h-4 w-4" />}>
          {t("dashboard.alert.locked")}
        </DashboardNotice>
      )}
      {!license.locked && !license.active && (
        <DashboardNotice tone="critical" icon={<XCircle className="h-4 w-4" />}>
          {t("dashboard.alert.inactive")}
        </DashboardNotice>
      )}
      <div className="grid gap-6 lg:grid-cols-5">
        <KeyCard license={license} onRotated={handleChange} className="lg:col-span-3" />
        <PlanCard license={license} className="lg:col-span-2" />
      </div>
      <UsageCard license={license} />
      <ActivityCard activity={activity} loading={loading} />
      <div className="grid gap-6 lg:grid-cols-2">
        <SitesCard license={license} onSaved={handleChange} />
        <ProtectionsCard license={license} onSaved={handleChange} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <OriginsCard activity={activity} />
        <EventsCard activity={activity} />
      </div>
    </div>
  );
};

interface LicensePickerProps {
  licenses: AccountLicense[];
  value: string;
  onChange: (id: string) => void;
}

/** Quem tem mais de uma licença no mesmo e-mail escolhe qual ver. */
const LicensePicker = ({ licenses, value, onChange }: LicensePickerProps) => {
  const { t } = useLanguage();
  return (
    <div className="w-full space-y-1.5 sm:w-80">
      <Label htmlFor="license-picker" className="text-xs text-muted-foreground">
        {t("dashboard.picker.label")}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id="license-picker">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {licenses.map((license) => (
            <SelectItem key={license.id} value={license.id}>
              {planNameOf(license, t("dashboard.plan.lifetime"))} · {license.sites[0] ?? t("dashboard.picker.noSites")} ·{" "}
              <span className="font-mono">…{license.key.slice(-4)}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

/** Painel do cliente (`/dashboard`): sem sessão, vai para o login. */
const Dashboard = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [state, setState] = useState<PageState>({ status: "loading" });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    listLicenses(controller.signal)
      .then(({ email, licenses }) => setState({ status: "ready", email, licenses }))
      .catch((caught: unknown) => {
        if (isAbortError(caught)) return;
        if (isUnauthorized(caught)) {
          navigate("/dashboard/login", { replace: true });
          return;
        }
        console.error("[dashboard]", caught);
        setState({ status: "error" });
      });
    return () => controller.abort();
  }, [navigate, attempt]);

  const replaceLicense = useCallback((updated: AccountLicense) => {
    setState((current) =>
      current.status === "ready"
        ? { ...current, licenses: current.licenses.map((license) => (license.id === updated.id ? updated : license)) }
        : current,
    );
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (caught) {
      // O cookie é HttpOnly: só o servidor o apaga. Sem resposta, a sessão continua
      if (!isUnauthorized(caught)) {
        toast.error(t("dashboard.error.network"));
        return;
      }
    }
    toast.success(t("dashboard.loggedOut"));
    navigate("/dashboard/login", { replace: true });
  };

  if (state.status === "loading") {
    return (
      <DashboardShell>
        <div role="status" className="flex flex-col items-center py-24 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
          <p className="mt-4 text-muted-foreground">{t("dashboard.loading")}</p>
        </div>
      </DashboardShell>
    );
  }

  if (state.status === "error") {
    return (
      <DashboardShell>
        <div role="alert" className="mx-auto max-w-lg rounded-xl border border-destructive/40 bg-card p-8 text-center">
          <AlertCircle className="mx-auto mb-4 h-10 w-10 text-destructive" aria-hidden="true" />
          <h1 className="text-xl font-semibold">{t("dashboard.loadError")}</h1>
          <Button className="mt-6" onClick={() => setAttempt((current) => current + 1)}>
            {t("dashboard.retry")}
          </Button>
        </div>
      </DashboardShell>
    );
  }

  const { email, licenses } = state;
  const license = licenses.find((item) => item.id === selectedId) ?? licenses[0];

  return (
    <DashboardShell email={email} onLogout={handleLogout}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("dashboard.title")}</h1>
          <p className="mt-1 truncate text-sm text-muted-foreground sm:hidden">{email}</p>
        </div>
        {licenses.length > 1 && license && (
          <LicensePicker licenses={licenses} value={license.id} onChange={setSelectedId} />
        )}
      </div>
      {license ? (
        <LicensePanel key={license.id} license={license} onChange={replaceLicense} />
      ) : (
        <div className="mt-10 rounded-xl border bg-card p-8 text-center">
          <h2 className="text-lg font-semibold">{t("dashboard.empty.title")}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{t("dashboard.empty.desc")}</p>
          <Button asChild className="mt-6">
            <Link to="/#pricing">{t("dashboard.empty.cta")}</Link>
          </Button>
        </div>
      )}
    </DashboardShell>
  );
};

export default Dashboard;
