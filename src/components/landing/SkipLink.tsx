import { useLanguage } from "@/contexts/LanguageContext";

/** Primeiro item focável da página: pula a navegação direto para o `<main id="main">`. */
export const SkipLink = () => {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
    >
      {t("a11y.skip")}
    </a>
  );
};
