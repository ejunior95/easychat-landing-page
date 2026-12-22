import { useEffect, useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { DomainChipsInput } from "@/components/pricing/DomainChipsInput";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { updateDomains, type AccountLicense } from "@/lib/account";
import { useAccountError } from "./errors";
import { DashboardCard, DashboardNotice } from "./DashboardCard";
import { planNameOf } from "./plan-info";

interface SitesCardProps {
  license: AccountLicense;
  onSaved: (license: AccountLicense) => void;
  className?: string;
}

/**
 * Sites da licença, com a mesma validação do checkout (`DomainChipsInput`) e o limite do plano.
 * O localhost não entra aqui: ele é o interruptor do cartão de proteções.
 */
export const SitesCard = ({ license, onSaved, className }: SitesCardProps) => {
  const { t } = useLanguage();
  const errorText = useAccountError();
  const [draft, setDraft] = useState<string[]>(license.sites);
  const [pending, setPending] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Salvou ou trocou de licença: o rascunho acompanha
  const savedSites = license.sites.join(",");
  useEffect(() => {
    setDraft(savedSites ? savedSites.split(",") : []);
    setError(null);
  }, [license.id, savedSites]);

  const dirty = draft.join(",") !== savedSites;
  const over = license.sites.length > license.maxSites;
  const canSave = dirty && draft.length > 0 && !pending.trim() && !busy && !license.locked;

  const save = async () => {
    setBusy(true);
    setError(null);
    try {
      const updated = await updateDomains(license.id, draft);
      onSaved(updated);
      toast.success(t("dashboard.sites.saved"));
    } catch (caught) {
      const message = errorText(caught);
      if (message) setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <DashboardCard
      title={t("dashboard.sites.title")}
      description={t("dashboard.sites.desc")}
      action={
        <span className="text-sm tabular-nums text-muted-foreground">
          {t("dashboard.sites.count", { used: draft.length, max: license.maxSites })}
        </span>
      }
      className={className}
    >
      {over && (
        <DashboardNotice tone="warning" icon={<AlertTriangle className="h-4 w-4" />} className="mb-4">
          {license.maxSites === 1
            ? t("dashboard.sites.overOne")
            : t("dashboard.sites.overMany", { max: license.maxSites })}
        </DashboardNotice>
      )}
      <fieldset disabled={license.locked || busy} className="min-w-0">
        <legend className="sr-only">{t("dashboard.sites.title")}</legend>
        <DomainChipsInput
          id="dashboard-sites"
          domains={draft}
          onChange={setDraft}
          max={license.maxSites}
          planName={planNameOf(license, t("dashboard.plan.lifetime"))}
          onPendingChange={setPending}
        />
      </fieldset>
      {pending.trim() && <p className="mt-2 text-xs text-muted-foreground">{t("dashboard.sites.pending")}</p>}
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
      {dirty && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Button size="sm" onClick={save} disabled={!canSave}>
            {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
            {t("dashboard.sites.save")}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDraft(license.sites)} disabled={busy}>
            {t("dashboard.sites.discard")}
          </Button>
        </div>
      )}
    </DashboardCard>
  );
};
