import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n";
import { rotateKey, type AccountLicense } from "@/lib/account";
import { cn } from "@/lib/utils";
import { useAccountError } from "./errors";

type Mode = "grace" | "now";

const OPTIONS: { mode: Mode; label: TranslationKey; desc: TranslationKey }[] = [
  { mode: "grace", label: "dashboard.rotate.grace.label", desc: "dashboard.rotate.grace.desc" },
  { mode: "now", label: "dashboard.rotate.now.label", desc: "dashboard.rotate.now.desc" },
];

interface RotateKeyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  licenseId: string;
  onRotated: (license: AccountLicense) => void;
}

/** Troca da chave pública: com 24 h de transição (padrão) ou na hora, para quando a chave vazou. */
export const RotateKeyDialog = ({ open, onOpenChange, licenseId, onRotated }: RotateKeyDialogProps) => {
  const { t } = useLanguage();
  const errorText = useAccountError();
  const [mode, setMode] = useState<Mode>("grace");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMode("grace");
      setError(null);
    }
  }, [open]);

  const confirm = async () => {
    setBusy(true);
    setError(null);
    try {
      const updated = await rotateKey(licenseId, mode === "grace");
      onRotated(updated);
      onOpenChange(false);
      toast.success(t("dashboard.rotate.done"));
    } catch (caught) {
      const message = errorText(caught);
      if (message) setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("dashboard.rotate.title")}</DialogTitle>
          <DialogDescription>{t("dashboard.rotate.desc")}</DialogDescription>
        </DialogHeader>
        <RadioGroup value={mode} onValueChange={(value) => setMode(value as Mode)} className="gap-3">
          {OPTIONS.map((option) => (
            <Label
              key={option.mode}
              htmlFor={`rotate-${option.mode}`}
              className={cn(
                "flex cursor-pointer gap-3 rounded-lg border p-4 font-normal transition-colors hover:bg-accent/50",
                mode === option.mode && "border-primary/60 bg-primary/5",
              )}
            >
              <RadioGroupItem id={`rotate-${option.mode}`} value={option.mode} className="mt-0.5" />
              <span className="space-y-1">
                <span className="block text-sm font-medium leading-snug">{t(option.label)}</span>
                <span className="block text-sm leading-relaxed text-muted-foreground">{t(option.desc)}</span>
              </span>
            </Label>
          ))}
        </RadioGroup>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={busy}>
            {t("dashboard.rotate.cancel")}
          </Button>
          <Button onClick={confirm} disabled={busy} variant={mode === "now" ? "destructive" : "default"}>
            {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
            {t("dashboard.rotate.confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
