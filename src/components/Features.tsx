import type { ReactNode } from "react";
import { Bot, Check, Code2, Languages, Palette, ShieldCheck, Smartphone, X, Zap } from "lucide-react";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { Reveal } from "@/components/landing/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

interface TileProps {
  icon: typeof Bot;
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
  delay?: number;
}

const Tile = ({ icon: Icon, title, description, className, children, delay }: TileProps) => (
  <Reveal delay={delay} className={cn("group min-w-0", className)}>
    <article className="flex h-full flex-col gap-5 rounded-xl border bg-card/60 p-6 transition-colors hover:border-primary/30">
      <div className="space-y-2">
        <div className="flex h-9 w-9 md:h-12 md:w-12 lg:h-16 lg:w-16 items-center justify-center rounded-lg border bg-background text-primary">
          <Icon className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 " aria-hidden="true" />
        </div>
        <h3 className="pt-2 font-semibold lg:text-lg">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">{description}</p>
      </div>
      {children && <div className="mt-auto min-w-0">{children}</div>}
    </article>
  </Reveal>
);

const AI_SNIPPET = [
  { text: "<EasyChat", tone: "text-primary" },
  { text: "  config={{", tone: "text-foreground/80" },
  { text: '    title: "Acme Support",', tone: "text-foreground/80" },
  { text: '    systemPrompt: "You help Acme customers...",', tone: "text-foreground/80" },
  { text: '    licenseKey: "EC-7F3A…"', tone: "text-success" },
  { text: "  }}", tone: "text-foreground/80" },
  { text: "/>", tone: "text-primary" },
];

const AI_POINTS: TranslationKey[] = ["features.ai.point1", "features.ai.point2", "features.ai.point3"];

/** Paleta ilustrativa do tile "sua marca" (cores que um cliente escolheria, não tokens do site). */
const SWATCH_CLASSES = ["bg-primary", "bg-violet", "bg-success", "bg-foreground", "bg-destructive"];

export const Features = () => {
  const { t } = useLanguage();

  return (
    <Section id="features" aria-labelledby="features-title">
      <SectionHeader
        titleId="features-title"
        eyebrow={t("features.eyebrow")}
        title={t("features.title")}
        subtitle={t("features.subtitle")}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <Tile
          icon={Bot}
          title={t("features.ai.title")}
          description={t("features.ai.desc")}
          className="md:col-span-2 lg:col-span-8 lg:row-span-2"
        >
          <ul className="mb-5 flex flex-wrap gap-2">
            {AI_POINTS.map((key) => (
              <li key={key} className="inline-flex items-center gap-1.5 rounded-full border bg-background/60 px-3 py-1 text-xs lg:text-sm">
                <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {t(key)}
              </li>
            ))}
          </ul>
          <pre
            className="overflow-x-auto rounded-lg border bg-background/80 p-4 font-mono text-[12.5px] leading-6 lg:text-[13.5px]"
            aria-hidden="true"
          >
            {AI_SNIPPET.map((line) => (
              <div key={line.text} className={line.tone}>
                {line.text}
              </div>
            ))}
          </pre>
        </Tile>

        <Tile
          icon={Zap}
          title={t("features.streaming.title")}
          description={t("features.streaming.desc")}
          className="lg:col-span-4"
          delay={0.05}
        >
          <p className="rounded-lg rounded-bl-sm bg-muted px-3 py-2 text-xs leading-relaxed lg:text-sm" aria-hidden="true">
            {t("features.streaming.sample")}
            <span className="ml-0.5 inline-block h-3 w-[2px] translate-y-0.5 animate-caret bg-foreground/70 lg:h-3.5" />
          </p>
        </Tile>

        <Tile
          icon={ShieldCheck}
          title={t("features.domain.title")}
          description={t("features.domain.desc")}
          className="lg:col-span-4"
          delay={0.1}
        >
          <ul className="space-y-1.5 font-mono text-xs lg:text-sm" aria-hidden="true">
            <li className="flex items-center justify-between rounded-md border bg-background/60 px-3 py-1.5">
              <span>yourstore.com</span>
              <span className="flex items-center gap-1 text-success">
                <Check className="h-3 w-3" /> {t("features.domain.allowed")}
              </span>
            </li>
            <li className="flex items-center justify-between rounded-md border bg-background/60 px-3 py-1.5">
              <span className="text-muted-foreground">copycat.site</span>
              <span className="flex items-center gap-1 text-destructive">
                <X className="h-3 w-3" /> {t("features.domain.blocked")}
              </span>
            </li>
          </ul>
        </Tile>

        <Tile icon={Palette} title={t("features.brand.title")} description={t("features.brand.desc")} className="lg:col-span-3">
          <div className="flex gap-2" aria-hidden="true">
            {SWATCH_CLASSES.map((swatch) => (
              <span key={swatch} className={cn("h-6 w-6 rounded-full ring-2 ring-background", swatch)} />
            ))}
          </div>
        </Tile>
        <Tile
          icon={Languages}
          title={t("features.i18n.title")}
          description={t("features.i18n.desc")}
          className="lg:col-span-3"
          delay={0.05}
        />
        <Tile
          icon={Code2}
          title={t("features.markdown.title")}
          description={t("features.markdown.desc")}
          className="lg:col-span-3"
          delay={0.1}
        />
        <Tile
          icon={Smartphone}
          title={t("features.mobile.title")}
          description={t("features.mobile.desc")}
          className="lg:col-span-3"
          delay={0.15}
        />
      </div>
    </Section>
  );
};
