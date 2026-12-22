import { useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n";
import { ApiError } from "@/lib/api";

export const isUnauthorized = (error: unknown): boolean => error instanceof ApiError && error.status === 401;

/** Texto de erro de uma ação do painel, pelo `code` que o back devolve. */
export function accountErrorKey(error: unknown): TranslationKey {
  if (!(error instanceof ApiError)) return "dashboard.error.generic";
  switch (error.code) {
    case "LICENSE_LOCKED":
      return "dashboard.error.locked";
    case "DOMAIN_INVALID":
      return "dashboard.error.domainInvalid";
    case "NO_SITES":
      return "dashboard.error.noSites";
    case "TOO_MANY_SITES":
      return "dashboard.error.tooManySites";
    case "TOO_MANY_CHANGES":
      return "dashboard.error.tooManyChanges";
    case "KEY_CHANGED":
      return "dashboard.error.keyChanged";
    case "NO_SUBSCRIPTION":
    case "PORTAL_UNAVAILABLE":
      return "dashboard.error.portal";
    case "LICENSE_NOT_FOUND":
      return "dashboard.error.notFound";
  }
  if (error.status === 429) return "dashboard.error.rateLimit";
  if (error.status === 0) return "dashboard.error.network";
  return "dashboard.error.generic";
}

/** Texto de erro do login (pedido e conferência do código). */
export function loginErrorKey(error: unknown): TranslationKey {
  if (error instanceof ApiError) {
    if (error.code === "CODE_INVALID") return "dashboard.login.error.code";
    if (error.code === "TOO_MANY_REQUESTS") return "dashboard.login.error.tooManyCodes";
    if (error.code === "TOO_MANY_ATTEMPTS") return "dashboard.login.error.tooManyAttempts";
    if (error.status === 429) return "dashboard.error.rateLimit";
    if (error.status === 0) return "dashboard.error.network";
  }
  return "dashboard.error.generic";
}

/**
 * Trata o erro de uma ação do painel: sessão expirada (401) leva ao login e devolve `null`;
 * qualquer outro devolve o texto para mostrar. A função não muda com o idioma, para não
 * disparar efeitos que dependem dela.
 */
export function useAccountError() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const translate = useRef(t);
  translate.current = t;

  return useCallback(
    (error: unknown): string | null => {
      if (isUnauthorized(error)) {
        navigate("/dashboard/login", { replace: true, state: { expired: true } });
        return null;
      }
      return translate.current(accountErrorKey(error));
    },
    [navigate],
  );
}
