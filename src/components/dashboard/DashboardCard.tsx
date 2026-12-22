import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  description?: ReactNode;
  /** À direita do título (contador, botão). */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Cartão do painel: título (h2), descrição opcional e conteúdo. */
export const DashboardCard = ({ title, description, action, children, className }: DashboardCardProps) => {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={cn("min-w-0 rounded-xl border bg-card p-5 shadow-card sm:p-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0 space-y-1">
          <h2 id={titleId} className="text-base font-semibold tracking-tight">
            {title}
          </h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
};

/** Aviso no topo do painel ou dentro de um cartão: ícone + texto, nunca só a cor. */
export const DashboardNotice = ({
  tone,
  icon,
  children,
  className,
}: {
  tone: "warning" | "critical";
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}) => (
  <div
    role="status"
    className={cn(
      "flex gap-3 rounded-lg border p-3 text-sm",
      tone === "warning" ? "border-warning/30 bg-warning/10" : "border-destructive/40 bg-destructive/10",
      className,
    )}
  >
    <span className={cn("mt-0.5 shrink-0", tone === "warning" ? "text-warning" : "text-destructive")} aria-hidden="true">
      {icon}
    </span>
    <div className="min-w-0">{children}</div>
  </div>
);
