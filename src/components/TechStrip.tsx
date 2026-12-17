import { Languages, Scale, Server, type LucideIcon } from "lucide-react";
import {
  siAngular,
  siHtml5,
  siNextdotjs,
  siNuxt,
  siReact,
  siSvelte,
  siTypescript,
  siVuedotjs,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { useLanguage } from "@/contexts/LanguageContext";

type Item = { label: string } & ({ brand: SimpleIcon } | { Icon: LucideIcon });

/**
 * Nomes próprios de tecnologia: iguais em qualquer idioma. Logos do simple-icons (CC0).
 * Duas linhas de 6 para a quebra ficar equilibrada em qualquer largura: frameworks em cima
 * (Svelte via elemento <easy-chat>); embaixo, sites sem build (tag <script>) e recursos.
 */
const GROUPS: Item[][] = [
  [
    { label: "React", brand: siReact },
    { label: "Next.js", brand: siNextdotjs },
    { label: "Vue", brand: siVuedotjs },
    { label: "Nuxt", brand: siNuxt },
    { label: "Angular", brand: siAngular },
    { label: "Svelte", brand: siSvelte },
  ],
  [
    { label: "HTML", brand: siHtml5 },
    { label: "WordPress", brand: siWordpress },
    { label: "TypeScript", brand: siTypescript },
    { label: "SSR", Icon: Server },
    { label: "MIT", Icon: Scale },
    { label: "PT / EN", Icon: Languages },
  ],
];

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
