import type { Language } from "@/i18n";
import { apiRequest } from "@/lib/api";

/**
 * Painel do cliente: login por código no e-mail (`/auth/*`) e área do cliente
 * (`/account/*`). Tipos iguais aos de `src/account/account.service.ts` do back
 * (contrato na tabela do CLAUDE.md do workspace).
 */
export interface AccountLicense {
  id: string;
  key: string;
  /** Chave anterior ainda aceita pelo /chat (troca com transição): só o final dela. */
  previousKey: { suffix: string; expiresAt: string } | null;
  /** Travada pelo suporte: o painel só mostra. */
  locked: boolean;
  /** O chat responde agora (licença liberada e assinatura em dia). */
  active: boolean;
  billing: "lifetime" | "subscription";
  plan: string;
  subscriptionStatus: string | null;
  trialing: boolean;
  currentPeriodEnd: string | null;
  trialEnd: string | null;
  cancelAtPeriodEnd: boolean;
  /** Na ordem que vale: o plano libera os primeiros `maxSites`. */
  sites: string[];
  maxSites: number;
  localhostEnabled: boolean;
  limits: {
    /** Cota que vale agora (no trial, a do trial). null = sem teto. */
    monthlyQuota: number | null;
    planMonthlyQuota: number | null;
    devMonthlyQuota: number;
    /** Respostas por dia por visitante (IP) nos sites. 0 = sem teto. */
    dailyLimitPerIp: number;
    dailyLimitPerIpDefault: number;
    dailyLimitPerIpCustom: boolean;
  };
  usage: {
    period: string;
    production: number;
    development: number;
    /** Dia 1º do mês seguinte, 0h UTC. */
    resetsAt: string;
  };
  canManageSubscription: boolean;
  createdAt: string | null;
}

export interface DailyUsage {
  /** "YYYY-MM-DD" em UTC. */
  date: string;
  production: number;
  development: number;
}

export interface OriginUsage {
  origin: string;
  local: boolean;
  count: number;
}

export type AccountEventType = "login" | "domains_changed" | "key_rotated" | "settings_changed";

export interface AccountEvent {
  type: AccountEventType;
  at: string;
  ip: string | null;
  details: Record<string, unknown> | null;
}

export interface LicenseActivity {
  days: number;
  daily: DailyUsage[];
  origins: OriginUsage[];
  events: AccountEvent[];
}

export interface AccountSettingsInput {
  localhostEnabled?: boolean;
  /** null = volta ao padrão. */
  dailyLimitPerIp?: number | null;
}

/** Sempre 202, exista ou não licença com o e-mail (o back não revela quem é cliente). */
export const requestLoginCode = (email: string, language: Language) =>
  apiRequest<{ ok: true }>("/auth/code", { method: "POST", body: { email, language } });

export const verifyLoginCode = (email: string, code: string) =>
  apiRequest<{ email: string }>("/auth/verify", { method: "POST", body: { email, code } });

export const getSession = (signal?: AbortSignal) => apiRequest<{ email: string }>("/auth/session", { signal });

export const logout = () => apiRequest<void>("/auth/logout", { method: "POST" });

export const listLicenses = (signal?: AbortSignal) =>
  apiRequest<{ email: string; licenses: AccountLicense[] }>("/account/licenses", { signal });

const licensePath = (id: string) => `/account/licenses/${encodeURIComponent(id)}`;

export const getActivity = (id: string, signal?: AbortSignal) =>
  apiRequest<LicenseActivity>(`${licensePath(id)}/activity`, { signal });

export const updateDomains = (id: string, domains: string[]) =>
  apiRequest<AccountLicense>(`${licensePath(id)}/domains`, { method: "PUT", body: { domains } });

export const updateSettings = (id: string, input: AccountSettingsInput) =>
  apiRequest<AccountLicense>(`${licensePath(id)}/settings`, { method: "PATCH", body: input });

export const rotateKey = (id: string, grace: boolean) =>
  apiRequest<AccountLicense>(`${licensePath(id)}/rotate-key`, { method: "POST", body: { grace } });

export const openPortal = (id: string) =>
  apiRequest<{ url: string }>(`${licensePath(id)}/portal`, { method: "POST" });
