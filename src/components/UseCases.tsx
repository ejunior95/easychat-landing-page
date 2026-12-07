import { CalendarClock, LifeBuoy, ShoppingBag } from "lucide-react";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { Reveal } from "@/components/landing/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n";

interface UseCase {
  icon: typeof ShoppingBag;
  title: TranslationKey;
  desc: TranslationKey;
  user: TranslationKey;
  bot: TranslationKey;
  prompt: TranslationKey;
}

const CASES: UseCase[] = [
  {
    icon: ShoppingBag,
    title: "usecases.store.title",
    desc: "usecases.store.desc",
    user: "usecases.store.user",
    bot: "usecases.store.bot",
    prompt: "usecases.store.prompt",
  },
  {
    icon: LifeBuoy,
    title: "usecases.saas.title",
    desc: "usecases.saas.desc",
    user: "usecases.saas.user",
    bot: "usecases.saas.bot",
    prompt: "usecases.saas.prompt",
  },
  {
    icon: CalendarClock,
    title: "usecases.services.title",
    desc: "usecases.services.desc",
    user: "usecases.services.user",
    bot: "usecases.services.bot",
    prompt: "usecases.services.prompt",
  },
];

export const UseCases = () => {
  const { t } = useLanguage();

  return (
    <Section id="use-cases" aria-labelledby="usecases-title" className="border-t">
      <SectionHeader
        titleId="usecases-title"
        eyebrow={t("usecases.eyebrow")}
        title={t("usecases.title")}
        subtitle={t("usecases.subtitle")}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {CASES.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <article className="flex h-full flex-col rounded-xl border bg-card/60 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border bg-background text-primary">
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-semibold lg:text-lg">{t(item.title)}</h3>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground lg:text-base">{t(item.desc)}</p>

              <div className="mb-5 space-y-2 rounded-lg border bg-background/60 p-4">
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground lg:text-xs">
                  {t("usecases.example")}
                </p>
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3 py-1.5 text-xs text-primary-foreground lg:text-sm">
                  {t(item.user)}
                </p>
                <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-muted px-3 py-1.5 text-xs leading-relaxed lg:text-sm">
                  {t(item.bot)}
                </p>
              </div>

              <div className="mt-auto">
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground lg:text-xs">
                  {t("usecases.prompt")}
                </p>
                <p className="rounded-md border border-dashed bg-muted/30 p-3 font-mono text-xs leading-relaxed text-foreground/80 lg:text-sm">
                  {t(item.prompt)}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};
