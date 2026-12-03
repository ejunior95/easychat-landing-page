/** Valores públicos (vão para o bundle): nunca coloque segredo em `VITE_*`. */
const trimmed = (value: string | undefined) => value?.trim() || undefined;

export const API_BASE_URL = trimmed(import.meta.env.VITE_BASE_URL)?.replace(/\/$/, "");
export const EASYCHAT_LICENSE = trimmed(import.meta.env.VITE_EASYCHAT_LICENSE);
/** Sem a variável, os links "Minha assinatura" não aparecem. */
export const STRIPE_PORTAL_URL = trimmed(import.meta.env.VITE_STRIPE_PORTAL_URL);
