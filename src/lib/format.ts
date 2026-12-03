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
