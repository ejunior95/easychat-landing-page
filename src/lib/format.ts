import type { Currency } from "@/config/plans";
import type { Language } from "@/i18n";

const locales: Record<Language, string> = { pt: "pt-BR", en: "en-US" };

export const localeOf = (language: Language) => locales[language];

/** Centavos → "R$ 29,90" / "$9". Sem casas decimais quando o valor é inteiro. */
export function formatPrice(cents: number, currency: Currency, language: Language): string {
  const whole = cents % 100 === 0;
  return new Intl.NumberFormat(locales[language], {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export function formatNumber(value: number, language: Language): string {
  return new Intl.NumberFormat(locales[language]).format(value);
}

export function formatDate(iso: string, language: Language): string {
  return new Intl.DateTimeFormat(locales[language], { dateStyle: "long" }).format(new Date(iso));
}

/** Data e hora curtas, no fuso do navegador ("21/12/2026, 14:03"). */
export function formatDateTime(iso: string, language: Language): string {
  return new Intl.DateTimeFormat(locales[language], { dateStyle: "short", timeStyle: "short" }).format(
    new Date(iso),
  );
}

/**
 * Datas que o back fecha em UTC (a virada do mês da cota). No fuso do navegador, 1º de janeiro
 * 0h UTC viraria 31 de dezembro no Brasil.
 */
export function formatUtcDate(iso: string, language: Language): string {
  return new Intl.DateTimeFormat(locales[language], { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
}

/** Dia "AAAA-MM-DD" (UTC): curto ("21/12") para eixos ou médio ("21 de dez. de 2026"). */
export function formatDay(day: string, language: Language, style: "short" | "medium"): string {
  const options: Intl.DateTimeFormatOptions =
    style === "short"
      ? { day: "2-digit", month: "2-digit", timeZone: "UTC" }
      : { dateStyle: "medium", timeZone: "UTC" };
  return new Intl.DateTimeFormat(locales[language], options).format(new Date(`${day}T00:00:00Z`));
}

/** Eixos de gráfico: número inteiro até 9.999 e compacto a partir de 10 mil ("12 mil", "12K"). */
export function formatAxisNumber(value: number, language: Language): string {
  const options: Intl.NumberFormatOptions = value >= 10_000 ? { notation: "compact", maximumFractionDigits: 1 } : {};
  return new Intl.NumberFormat(locales[language], options).format(value);
}
