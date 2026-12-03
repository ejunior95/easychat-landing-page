import { useId } from "react";
import { cn } from "@/lib/utils";

/** Marca do EasyChat: balão de conversa sobre o gradiente ciano → violeta. */
export const LogoMark = ({ className }: { className?: string }) => {
  const gradientId = useId();
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("h-8 w-8", className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "hsl(var(--primary))" }} />
          <stop offset="1" style={{ stopColor: "hsl(var(--violet))" }} />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${gradientId})`} />
      <path
        d="M8.5 11.5A3.5 3.5 0 0 1 12 8h8a3.5 3.5 0 0 1 3.5 3.5v5A3.5 3.5 0 0 1 20 20h-4.5l-3.8 3.2V20A3.5 3.5 0 0 1 8.5 16.5z"
        style={{ fill: "hsl(var(--background))" }}
      />
      <g style={{ fill: "hsl(var(--primary))" }}>
        <circle cx="12.5" cy="14" r="1.2" />
        <circle cx="16" cy="14" r="1.2" />
        <circle cx="19.5" cy="14" r="1.2" />
      </g>
    </svg>
  );
};

export const Logo = ({ className }: { className?: string }) => (
  <span className={cn("inline-flex items-center gap-2", className)}>
    <LogoMark className="h-7 w-7" />
    <span className="text-lg font-semibold tracking-tight">EasyChat</span>
  </span>
);
