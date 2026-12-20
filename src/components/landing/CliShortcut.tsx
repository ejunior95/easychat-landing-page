import { Terminal } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CopyCommand } from "./CopyCommand";

interface CliShortcutProps {
  command: string;
  /** O comando já leva a chave comprada (`--key`), no /success. */
  withKey?: boolean;
}

/** Atalho para o assistente de instalação (CLI), antes dos passos manuais do Playground e do /success. */
export const CliShortcut = ({ command, withKey = false }: CliShortcutProps) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-3 rounded-xl border border-primary/25 bg-primary/5 p-4 sm:p-5">
      <p className="flex items-center gap-2 text-sm font-medium lg:text-base">
        <Terminal className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        {t("install.cli.title")}
      </p>
      <CopyCommand command={command} />
      <p className="text-xs text-muted-foreground sm:text-sm">{t(withKey ? "install.cli.hintKey" : "install.cli.hint")}</p>
    </div>
  );
};
