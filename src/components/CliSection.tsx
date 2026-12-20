import { CircleCheck } from "lucide-react";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { Reveal } from "@/components/landing/Reveal";
import { CopyCommand } from "@/components/landing/CopyCommand";
import { TerminalDemo } from "@/components/TerminalDemo";
import { useLanguage } from "@/contexts/LanguageContext";
import { CLI_COMMAND } from "@/config/links";
import type { TranslationKey } from "@/i18n";

const POINTS: TranslationKey[] = ["cli.point.detect", "cli.point.files", "cli.point.html"];

/** O assistente de instalação (CLI da lib): o que ele faz, o comando e a animação no terminal. */
export const CliSection = () => {
  const { t } = useLanguage();

  return (
    <Section id="cli" aria-labelledby="cli-title" className="border-t">
      <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="min-w-0">
          <SectionHeader
            titleId="cli-title"
            align="left"
            eyebrow={t("cli.eyebrow")}
            title={t("cli.title")}
            subtitle={t("cli.subtitle")}
            className="mx-auto mb-8 text-center sm:mb-10 lg:mx-0 lg:text-left"
          />
          <Reveal delay={0.05} className="space-y-8">
            <ul className="mx-auto max-w-md space-y-3 lg:mx-0">
              {POINTS.map((key) => (
                <li key={key} className="flex gap-3 text-sm sm:text-base">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:h-5 sm:w-5" aria-hidden="true" />
                  <span className="text-foreground/90">{t(key)}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-center gap-2.5 lg:items-start">
              <CopyCommand command={CLI_COMMAND} />
              <p className="text-xs text-muted-foreground">{t("cli.note")}</p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="min-w-0">
          <TerminalDemo />
        </Reveal>
      </div>
    </Section>
  );
};
