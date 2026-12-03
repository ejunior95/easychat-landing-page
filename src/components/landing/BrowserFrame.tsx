import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  url: string;
  children: ReactNode;
  className?: string;
}

/** Moldura de navegador (barra com os três pontos e a URL) para demonstrações. */
export const BrowserFrame = ({ url, children, className }: BrowserFrameProps) => (
  <div className={cn("overflow-hidden rounded-xl border bg-card shadow-card", className)}>
    <div className="flex items-center gap-3 border-b bg-muted/40 px-4 py-2.5">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
      </div>
      <div className="mx-auto flex min-w-0 max-w-xs flex-1 items-center justify-center gap-1.5 rounded-md bg-background/60 px-3 py-1 font-mono text-[11px] text-muted-foreground">
        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span className="truncate">{url}</span>
      </div>
      <div className="w-[42px]" aria-hidden="true" />
    </div>
    {children}
  </div>
);
