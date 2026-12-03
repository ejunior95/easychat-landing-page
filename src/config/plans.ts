/**
 * Catálogo exibido na landing (Pricing, checkout, Success e prompts do EasyBot).
 * Cotas e sites espelham `src/licensing/plans.ts` do back; os valores cobrados vivem no
 * Stripe (`scripts/stripe-setup-prices.mjs` do back). Mudou aqui, mude lá, e o JSON-LD
 * do `index.html`.
 */
export const PLAN_IDS = ["starter", "pro", "business"] as const;
export type PlanId = (typeof PLAN_IDS)[number];

export type BillingInterval = "month" | "year";
export type Currency = "brl" | "usd";

export interface Plan {
  id: PlanId;
  /** Respostas da IA por mês civil (UTC). */
  monthlyQuota: number;
  /** Sites (domínio + subdomínios); localhost e 127.0.0.1 não contam. */
  maxDomains: number;
  /** Valores em centavos. Anual = 10 meses. */
  prices: Record<Currency, Record<BillingInterval, number>>;
  highlighted?: boolean;
}

export const PLANS: readonly Plan[] = [
  {
    id: "starter",
    monthlyQuota: 1_000,
    maxDomains: 1,
    prices: { brl: { month: 2990, year: 29900 }, usd: { month: 900, year: 9000 } },
  },
  {
    id: "pro",
    monthlyQuota: 5_000,
    maxDomains: 3,
    prices: { brl: { month: 7990, year: 79900 }, usd: { month: 1900, year: 19000 } },
    highlighted: true,
  },
  {
    id: "business",
    monthlyQuota: 15_000,
    maxDomains: 10,
    prices: { brl: { month: 19990, year: 199900 }, usd: { month: 4900, year: 49000 } },
  },
];

export const TRIAL_DAYS = 7;
/** Teto de respostas durante o teste grátis (`TRIAL_MONTHLY_QUOTA` do back). */
export const TRIAL_REPLIES = 300;

export const PLAN_NAMES: Record<PlanId, string> = {
  starter: "Starter",
  pro: "Pro",
  business: "Business",
};

export function isPlanId(value: unknown): value is PlanId {
  return typeof value === "string" && (PLAN_IDS as readonly string[]).includes(value);
}

export function getPlan(id: PlanId): Plan {
  return PLANS.find((plan) => plan.id === id) ?? PLANS[0];
}
