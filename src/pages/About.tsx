import { Code2, Heart, ShieldCheck, type LucideIcon } from "lucide-react";
import { PageLayout } from "@/components/landing/PageLayout";
import { Reveal } from "@/components/landing/Reveal";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n";

const VALUES: { icon: LucideIcon; title: TranslationKey; desc: TranslationKey }[] = [
  { icon: Heart, title: "about.values.simplicity.title", desc: "about.values.simplicity.desc" },
  { icon: Code2, title: "about.values.dx.title", desc: "about.values.dx.desc" },
  { icon: ShieldCheck, title: "about.values.privacy.title", desc: "about.values.privacy.desc" },
];

const About = () => {
  const { t } = useLanguage();

  return (
    <PageLayout>
      <Section aria-labelledby="about-title" containerClassName="max-w-4xl">
        <SectionHeader
          as="h1"
          titleId="about-title"
          eyebrow={t("about.eyebrow")}
          title={t("about.title")}
          subtitle={t("about.subtitle")}
        />

        <Reveal>
          <article className="rounded-xl border bg-card p-6 sm:p-10">
            <h2 className="text-xl font-semibold tracking-tight">{t("about.story.title")}</h2>
            <div className="mt-4 space-y-4 text-pretty leading-relaxed text-muted-foreground">
              <p>{t("about.story.p1")}</p>
              <p>{t("about.story.p2")}</p>
              <p>{t("about.story.p3")}</p>
            </div>
          </article>
        </Reveal>

        <h2 className="mb-6 mt-16 text-xl font-semibold tracking-tight">{t("about.values.title")}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, desc }, index) => (
            <Reveal key={title} delay={index * 0.06} className="h-full">
              <div className="h-full rounded-xl border bg-card/60 p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border bg-background text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-medium">{t(title)}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{t(desc)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
};

export default About;
