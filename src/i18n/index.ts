import { en, type TranslationKey } from "./en";
import { pt } from "./pt";

export type Language = "en" | "pt";
export type { TranslationKey };
export type TranslationVars = Record<string, string | number>;

const dictionaries: Record<Language, Record<TranslationKey, string>> = { en, pt };

/** Texto da chave no idioma, com `{nome}` trocado pelos valores de `vars`. */
export function translate(language: Language, key: TranslationKey, vars?: TranslationVars): string {
  const text = dictionaries[language][key] ?? en[key];
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}
