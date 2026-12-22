import type { TranslationKey } from "@/i18n";
import type { AccountLicense } from "@/lib/account";
import { PLAN_NAMES, isPlanId } from "@/config/plans";

export type PlanStatus = "active" | "trialing" | "pastDue" | "inactive";

/** Nome do plano para mostrar ("Pro"; vitalícia pelo texto traduzido). */
export function planNameOf(license: AccountLicense, lifetimeLabel: string): string {
  if (license.billing === "lifetime") return lifetimeLabel;
  return isPlanId(license.plan) ? PLAN_NAMES[license.plan] : license.plan;
}

/** Situação da assinatura; `null` na vitalícia. */
export function planStatusOf(license: AccountLicense): PlanStatus | null {
  if (license.billing === "lifetime") return null;
  switch (license.subscriptionStatus) {
    case "active":
      return "active";
    case "trialing":
      return "trialing";
    case "past_due":
      return "pastDue";
    default:
      return "inactive";
  }
}

export const PLAN_STATUS_LABEL: Record<PlanStatus, TranslationKey> = {
  active: "dashboard.plan.status.active",
  trialing: "dashboard.plan.status.trialing",
  pastDue: "dashboard.plan.status.pastDue",
  inactive: "dashboard.plan.status.inactive",
};
