/** Valores públicos (vão para o bundle): nunca coloque segredo em `VITE_*`. */
const trimmed = (value: string | undefined) => value?.trim() || undefined;

/** API do back: checkout, licença e o painel do cliente (`/auth/*`, `/account/*`). */
export const API_BASE_URL = trimmed(import.meta.env.VITE_BASE_URL)?.replace(/\/$/, "");
export const EASYCHAT_LICENSE = trimmed(import.meta.env.VITE_EASYCHAT_LICENSE);
/**
 * Portal do Stripe no rodapé e no `/success` (sem a variável, esses links somem). O painel cria a
 * sessão do portal pela API e só usa este link se ela falhar.
 */
export const STRIPE_PORTAL_URL = trimmed(import.meta.env.VITE_STRIPE_PORTAL_URL);
