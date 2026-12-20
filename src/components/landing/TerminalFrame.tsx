import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TerminalFrameProps {
  /** Texto da barra (ex.: a pasta do projeto). */
  title: string;
  children: ReactNode;
  className?: string;
}

/** Moldura de terminal (barra com os três pontos e o título) para demonstrações, no estilo do BrowserFrame. */
export const TerminalFrame = ({ title, children, className }: TerminalFrameProps) => (
  <div className={cn("overflow-hidden rounded-xl border bg-card shadow-card", className)}>
    <div className="flex items-center gap-3 border-b bg-muted/40 px-4 py-2.5">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
      </div>
      <span className="mx-auto min-w-0 truncate font-mono text-[11px] text-muted-foreground">{title}</span>
      <div className="w-[42px]" aria-hidden="true" />
    </div>
    {children}
  </div>
);
