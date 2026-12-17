import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/prism-light";
import markup from "react-syntax-highlighter/dist/esm/languages/prism/markup";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import vscDarkPlus from "react-syntax-highlighter/dist/esm/styles/prism/vsc-dark-plus";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { useCopy } from "./useCopy";

// Só as linguagens usadas na página: o Prism completo pesa centenas de KB.
// O `markup` (HTML, SFC do Vue) vem antes do `tsx`: ao registrar o JavaScript (dependência do
// `tsx`), o Prism realça o conteúdo de <script> dentro do HTML, mas só se o `markup` já existir.
SyntaxHighlighter.registerLanguage("markup", markup);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("bash", bash);

/** Linguagens registradas acima. */
export type CodeLanguage = "tsx" | "typescript" | "markup" | "bash";

interface CodeWindowProps {
  code: string;
  language: CodeLanguage;
  /** Nome do arquivo na aba (ex.: App.tsx). */
  title?: string;
  className?: string;
}

/** Bloco de código com realce de sintaxe e botão de copiar. */
export const CodeWindow = ({ code, language, title, className }: CodeWindowProps) => {
  const { t } = useLanguage();
  const { copied, copy } = useCopy();

  return (
    <div className={cn("overflow-hidden rounded-xl border bg-background/80", className)}>
      <div className="flex items-center justify-between border-b bg-muted/30 px-4 py-2">
        <span className="font-mono text-xs text-muted-foreground">{title ?? language}</span>
        <button
          type="button"
          onClick={() => copy(code)}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span aria-live="polite">{copied ? t("copy.copied") : t("copy.copy")}</span>
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: "1.25rem",
          background: "transparent",
          fontSize: "0.8125rem",
          lineHeight: 1.7,
        }}
        codeTagProps={{ style: { fontFamily: "var(--font-mono)" } }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};
