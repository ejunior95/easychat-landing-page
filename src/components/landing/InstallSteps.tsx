import { useLanguage } from "@/contexts/LanguageContext";
import type { InstallStep } from "@/config/snippets";
import { CodeWindow } from "./CodeWindow";

/** Passos numerados de instalação, cada um com o seu bloco de código (Playground e página de sucesso). */
export const InstallSteps = ({ steps }: { steps: InstallStep[] }) => {
  const { t } = useLanguage();

  return (
    <ol>
      {steps.map((step, index) => (
        <li key={step.label} className="relative flex gap-4 pb-6 last:pb-0">
          {/* Linha ligando um passo ao próximo */}
          {index < steps.length - 1 && (
            <span className="absolute bottom-2 left-3.5 top-9 w-px -translate-x-1/2 bg-border" aria-hidden="true" />
          )}
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-mono text-sm font-medium text-primary"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <div className="min-w-0 flex-1 space-y-2.5">
            <p className="pt-0.5 text-sm font-medium lg:text-base">{t(step.label)}</p>
            <CodeWindow code={step.code} language={step.language} title={step.file} />
          </div>
        </li>
      ))}
    </ol>
  );
};
