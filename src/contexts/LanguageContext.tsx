import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { translate, type Language, type TranslationKey, type TranslationVars } from "@/i18n";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Só aceita chaves que existem em `src/i18n/en.ts` (erro de digitação quebra o tsc). */
  t: (key: TranslationKey, vars?: TranslationVars) => string;
}

const STORAGE_KEY = "easychat-language";

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/** Escolha salva → idioma do navegador (pt-*) → inglês. */
function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // localStorage bloqueado (modo privado de alguns navegadores): segue a detecção
  }
  const browser = typeof navigator !== "undefined" ? navigator.language.toLowerCase() : "en";
  return browser.startsWith("pt") ? "pt" : "en";
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // sem persistência: a escolha vale só nesta visita
    }
  }, []);

  // Leitores de tela e tradutores automáticos usam o `lang` do documento
  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      setLanguage,
      t: (key, vars) => translate(language, key, vars),
    }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
