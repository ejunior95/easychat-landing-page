import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { useCopy } from "./useCopy";

/** Comando de terminal clicável que copia a si mesmo. */
export const CopyCommand = ({ command, className }: { command: string; className?: string }) => {
  const { t } = useLanguage();
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => copy(command)}
      aria-label={t("copy.installLabel")}
      className={cn(
        "group inline-flex max-w-full items-center gap-2 rounded-lg border bg-card/60 px-3 py-2.5 text-left font-mono text-xs text-muted-foreground sm:gap-3 sm:px-4 sm:text-sm transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="select-none text-primary" aria-hidden="true">
        $
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">{command}</span>
      <span className="ml-1 flex shrink-0 items-center" aria-live="polite">
        {copied ? (
          <>
            <Check className="h-4 w-4 text-success" aria-hidden="true" />
            <span className="sr-only">{t("copy.copied")}</span>
          </>
        ) : (
          <Copy className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
        )}
      </span>
    </button>
  );
};
