import { useLanguage } from "@/contexts/LanguageContext";

/** Nomes próprios de tecnologia: iguais em qualquer idioma. */
const ITEMS = ["React 18 & 19", "Next.js", "Vite", "Remix", "TypeScript", "SSR", "MIT", "PT / EN"];

export const TechStrip = () => {
  const { t } = useLanguage();
  return (
    <section aria-label={t("tech.label")} className="border-y bg-card/30">
      <div className="container flex max-w-6xl flex-col items-center gap-4 py-6 sm:flex-row sm:gap-8">
        <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {t("tech.label")}
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-start">
          {ITEMS.map((item) => (
            <li key={item} className="font-mono text-sm text-foreground/80">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
