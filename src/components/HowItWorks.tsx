import { CreditCard, Rocket, Wrench } from "lucide-react";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { Reveal } from "@/components/landing/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n";

const STEPS: { icon: typeof Rocket; title: TranslationKey; desc: TranslationKey }[] = [
  { icon: CreditCard, title: "how.step1.title", desc: "how.step1.desc" },
  { icon: Wrench, title: "how.step2.title", desc: "how.step2.desc" },
  { icon: Rocket, title: "how.step3.title", desc: "how.step3.desc" },
];

export const HowItWorks = () => {
  const { t } = useLanguage();

  return (
    <Section id="how-it-works" aria-labelledby="how-title" className="border-t">
      <SectionHeader titleId="how-title" eyebrow={t("how.eyebrow")} title={t("how.title")} subtitle={t("how.subtitle")} />
      <ol className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 0.08} className="relative h-full rounded-xl border bg-card/60 p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-sm text-primary lg:text-base">0{index + 1}</span>
              <step.icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
            </div>
            <h3 className="mb-2 font-semibold lg:text-lg">{t(step.title)}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">{t(step.desc)}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
};
