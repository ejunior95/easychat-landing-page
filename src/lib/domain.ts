// Espelha o `normalizeDomain` do back (src/common/domain.ts): aceita "https://Site.com/", "site.com:8080" etc.
const HOSTNAME_PATTERN =
  /^(localhost|(\d{1,3}\.){3}\d{1,3}|([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62})$/;

/** Hostname em minúsculas, sem protocolo, porta nem caminho; `null` se não for um domínio. */
export function normalizeDomain(input: string): string | null {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return null;
  const withProtocol = /^[a-z][a-z0-9+.-]*:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const host = new URL(withProtocol).hostname;
    return HOSTNAME_PATTERN.test(host) ? host : null;
  } catch {
    return null;
  }
}

export const isValidDomain = (input: string): boolean => normalizeDomain(input) !== null;

/** Entram em toda licença automaticamente, sem ocupar vaga de site. */
export const isLocalHost = (domain: string): boolean =>
  domain === "localhost" || domain === "127.0.0.1";
