import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  /** `h1` nas páginas internas; `h2` nas seções da home. */
  as?: "h1" | "h2";
  titleId?: string;
  className?: string;
}

export const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as: Heading = "h2",
  titleId,
  className,
}: SectionHeaderProps) => (
  <Reveal
    className={cn(
      "mb-12 space-y-4 sm:mb-16 lg:space-y-5",
      align === "center" ? "mx-auto max-w-2xl text-center lg:max-w-3xl" : "max-w-2xl lg:max-w-3xl",
      className,
    )}
  >
    {eyebrow && (
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary lg:text-sm">{eyebrow}</p>
    )}
    <Heading
      id={titleId}
      className={cn(
        "text-balance font-semibold tracking-tight",
        Heading === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl lg:text-5xl",
      )}
    >
      {title}
    </Heading>
    {subtitle && <p className="text-pretty text-base text-muted-foreground sm:text-lg lg:text-xl">{subtitle}</p>}
  </Reveal>
);
