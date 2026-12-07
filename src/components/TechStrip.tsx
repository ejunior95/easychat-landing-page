import { Languages, Scale, Server, type LucideIcon } from "lucide-react";
import { siNextdotjs, siReact, siRemix, siTypescript, siVite, type SimpleIcon } from "simple-icons";
import { useLanguage } from "@/contexts/LanguageContext";

type Item = { label: string } & ({ brand: SimpleIcon } | { Icon: LucideIcon });

/**
 * Nomes próprios de tecnologia: iguais em qualquer idioma. Logos do simple-icons (CC0).
 * Duas linhas (stack e recursos) para a quebra ficar equilibrada em qualquer largura.
 */
const GROUPS: Item[][] = [
  [
    { label: "React 18 & 19", brand: siReact },
    { label: "Next.js", brand: siNextdotjs },
    { label: "Vite", brand: siVite },
    { label: "Remix", brand: siRemix },
    { label: "TypeScript", brand: siTypescript },
  ],
  [
    { label: "SSR", Icon: Server },
    { label: "MIT", Icon: Scale },
    { label: "PT / EN", Icon: Languages },
  ],
];

/** Logo de marca em uma cor só (`currentColor`), no tom do resto da faixa. */
const BrandIcon = ({ icon, className }: { icon: SimpleIcon; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d={icon.path} />
  </svg>
);

const iconClass = "h-4 w-4 shrink-0 lg:h-5 lg:w-5";

export const TechStrip = () => {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="tech-title" className="border-y bg-card/30">
      <div className="container max-w-6xl py-10 sm:py-12">
        <p
          id="tech-title"
          className="flex items-center justify-center gap-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary sm:text-sm"
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-primary/60 sm:w-16" aria-hidden="true" />
          {t("tech.label")}
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-primary/60 sm:w-16" aria-hidden="true" />
        </p>
        <div className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
          {GROUPS.map((items) => (
            <ul key={items[0].label} className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {items.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3.5 py-1.5 font-mono text-sm text-foreground/90 sm:px-4 sm:py-2 lg:gap-2.5 lg:text-base"
                >
                  {"brand" in item ? (
                    <BrandIcon icon={item.brand} className={iconClass} />
                  ) : (
                    <item.Icon className={iconClass} aria-hidden="true" />
                  )}
                  {item.label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};
