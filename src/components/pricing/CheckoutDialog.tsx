import { useEffect, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { Loader2, Lock } from "lucide-react";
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
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "@/components/ui/sonner";
import { API_BASE_URL } from "@/config/env";
import { PLAN_NAMES, TRIAL_DAYS, type BillingInterval, type Currency, type Plan } from "@/config/plans";
import { formatPrice } from "@/lib/format";
import { DomainChipsInput } from "./DomainChipsInput";

interface CheckoutDialogProps {
  plan: Plan | null;
  interval: BillingInterval;
  currency: Currency;
  onOpenChange: (open: boolean) => void;
}

/** Pede os domínios do plano e chama `POST /checkout`; o Stripe cuida do resto. */
export const CheckoutDialog = ({ plan, interval, currency, onOpenChange }: CheckoutDialogProps) => {
  const { t, language } = useLanguage();
  const [domains, setDomains] = useState<string[]>([]);
  const [pending, setPending] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Trocar de plano começa uma lista nova (o limite de sites muda)
  useEffect(() => {
    setDomains([]);
    setPending("");
    setSubmitting(false);
  }, [plan?.id]);

  if (!plan) return null;

  const planName = PLAN_NAMES[plan.id];
  const price = formatPrice(plan.prices[currency][interval], currency, language);
  const period = interval === "month" ? t("pricing.perMonth") : t("pricing.perYear");
  const canSubmit = domains.length > 0 && !pending.trim() && !submitting;

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    track("checkout_start", { plan: plan.id, interval, currency, sites: domains.length });

    try {
      if (!API_BASE_URL) throw new Error("VITE_BASE_URL não definida");
      const response = await fetch(`${API_BASE_URL}/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domains, plan: plan.id, interval, currency }),
      });
      const data = (await response.json().catch(() => ({}))) as { url?: unknown };
      if (!response.ok || typeof data.url !== "string") {
        throw new Error(`checkout failed: HTTP ${response.status}`);
      }
      window.location.href = data.url;
    } catch (error) {
      console.error("Erro ao iniciar checkout", error);
      toast.error(t("checkout.errorTitle"), { description: t("checkout.errorDesc") });
      setSubmitting(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !submitting && onOpenChange(open)}>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={onSubmit} className="space-y-6">
          <DialogHeader>
            <DialogTitle>{t("checkout.title", { plan: planName })}</DialogTitle>
            <DialogDescription>{t("checkout.description")}</DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Label htmlFor="checkout-domains">{t("checkout.domains.label")}</Label>
            <DomainChipsInput
              id="checkout-domains"
              domains={domains}
              onChange={setDomains}
              onPendingChange={setPending}
              max={plan.maxDomains}
              planName={planName}
              describedBy="checkout-domains-hint"
            />
            <p id="checkout-domains-hint" className="text-xs text-muted-foreground">
              {t("checkout.domains.hint", { used: domains.length, max: plan.maxDomains })}
            </p>
          </div>

          <div className="space-y-3 rounded-lg border bg-muted/30 p-4 text-sm">
            <p className="font-medium">{t("checkout.summary.title")}</p>
            <dl className="space-y-1.5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{t("checkout.summary.plan")}</dt>
                <dd>
                  {planName} · {interval === "month" ? t("pricing.billing.month") : t("pricing.billing.year")}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{t("checkout.summary.price")}</dt>
                <dd className="font-medium">
                  {price}
                  <span className="text-muted-foreground">{period}</span>
                </dd>
              </div>
            </dl>
            <p className="text-xs text-muted-foreground">{t("checkout.summary.note", { days: TRIAL_DAYS })}</p>
          </div>

          <p className="text-xs text-muted-foreground">{t("checkout.extraSites")}</p>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} disabled={submitting}>
              {t("checkout.cancel")}
            </Button>
            <Button type="submit" disabled={!canSubmit}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  {t("checkout.processing")}
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" aria-hidden="true" />
                  {t("checkout.submit")}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
