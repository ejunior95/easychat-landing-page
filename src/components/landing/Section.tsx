import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  /** Classes do container interno (largura máxima, alinhamento). */
  containerClassName?: string;
}

/** Bloco da página com espaçamento vertical e container padrão. */
export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, containerClassName, children, ...props }, ref) => (
    <section ref={ref} className={cn("relative isolate py-20 sm:py-28 lg:py-32", className)} {...props}>
      <div className={cn("container relative max-w-6xl", containerClassName)}>{children}</div>
    </section>
  ),
);
Section.displayName = "Section";
