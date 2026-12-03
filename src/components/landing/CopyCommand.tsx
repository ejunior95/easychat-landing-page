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
        "group inline-flex items-center gap-3 rounded-lg border bg-card/60 px-4 py-2.5 font-mono text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="select-none text-primary" aria-hidden="true">
        $
      </span>
      <span>{command}</span>
      <span className="ml-1 flex items-center" aria-live="polite">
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
