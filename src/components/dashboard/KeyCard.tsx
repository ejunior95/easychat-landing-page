import { useState } from "react";
import { Check, Clock, Copy, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { useCopy } from "@/components/landing/useCopy";
import { useLanguage } from "@/contexts/LanguageContext";
import type { AccountLicense } from "@/lib/account";
import { formatDateTime } from "@/lib/format";
import { DashboardCard, DashboardNotice } from "./DashboardCard";
import { RotateKeyDialog } from "./RotateKeyDialog";

interface KeyCardProps {
  license: AccountLicense;
  onRotated: (license: AccountLicense) => void;
  className?: string;
}

/** A chave pública, o botão de copiar e a troca da chave. */
export const KeyCard = ({ license, onRotated, className }: KeyCardProps) => {
  const { t, language } = useLanguage();
  const { copied, copy } = useCopy();
  const [rotating, setRotating] = useState(false);

  const handleCopy = async () => {
    if (await copy(license.key)) toast.success(t("success.copyToast"));
  };

  return (
    <DashboardCard title={t("dashboard.key.title")} description={t("dashboard.key.hint")} className={className}>
      <code className="block break-all rounded-lg border bg-background px-4 py-3 font-mono text-sm sm:text-base">
        {license.key}
      </code>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={handleCopy}>
          {copied ? (
            <Check className="mr-2 h-4 w-4 text-success" aria-hidden="true" />
          ) : (
            <Copy className="mr-2 h-4 w-4" aria-hidden="true" />
          )}
          {copied ? t("success.copied") : t("success.copy")}
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRotating(true)} disabled={license.locked}>
          <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
          {t("dashboard.key.rotate")}
        </Button>
      </div>
      {license.previousKey && (
        <DashboardNotice tone="warning" icon={<Clock className="h-4 w-4" />} className="mt-4">
          {t("dashboard.key.previous", {
            suffix: license.previousKey.suffix,
            date: formatDateTime(license.previousKey.expiresAt, language),
          })}
        </DashboardNotice>
      )}
      <RotateKeyDialog open={rotating} onOpenChange={setRotating} licenseId={license.id} onRotated={onRotated} />
    </DashboardCard>
  );
};
