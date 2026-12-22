import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LanguageSelector } from "@/components/Navigation";
import { SkipLink } from "@/components/landing/SkipLink";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

/**
 * Área logada fora dos buscadores. O `vercel.json` manda `X-Robots-Tag: noindex` nessas rotas
 * (vale para robôs que não rodam JavaScript); o robots.txt não bloqueia de propósito, senão o
 * Google não leria o noindex e poderia listar a URL, que tem link em todas as páginas.
 */
function useNoIndex() {
  useEffect(() => {
    // Altera a meta do index.html (duas metas robots confundem os robôs) e devolve ao sair
    const existing = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const meta = existing ?? Object.assign(document.createElement("meta"), { name: "robots" });
    if (!existing) document.head.appendChild(meta);
    const previous = meta.content;
    meta.content = "noindex, nofollow";
    return () => {
      if (existing) meta.content = previous;
      else meta.remove();
    };
  }, []);
}

interface DashboardShellProps {
  children: ReactNode;
  /** E-mail da sessão, no cabeçalho. */
  email?: string;
  onLogout?: () => void;
  /** Coluna estreita (login). */
  narrow?: boolean;
}

/** Casca do painel do cliente: cabeçalho próprio (sem o EasyBot de vendas) e `<main>`. */
export const DashboardShell = ({ children, email, onLogout, narrow }: DashboardShellProps) => {
  const { t } = useLanguage();
  useNoIndex();

  return (
    <div className="relative isolate min-h-screen bg-background text-foreground">
      <SkipLink />
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px]" aria-hidden="true" />
      <div className="bg-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] opacity-60" aria-hidden="true" />
      <header className="border-b border-border/60">
        <div className="container flex h-16 max-w-5xl items-center justify-between gap-3">
          <Link
            to="/"
            aria-label={t("nav.home")}
            className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo />
          </Link>
          <div className="flex min-w-0 items-center gap-1 sm:gap-2">
            {email && (
              <span className="hidden min-w-0 max-w-[16rem] truncate text-sm text-muted-foreground sm:block" title={email}>
                {email}
              </span>
            )}
            <LanguageSelector />
            {onLogout && (
              <Button variant="ghost" size="sm" onClick={onLogout} className="gap-1.5 text-muted-foreground">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {t("dashboard.logout")}
              </Button>
            )}
          </div>
        </div>
      </header>
      <main
        id="main"
        tabIndex={-1}
        className={cn("container pb-20 pt-8 focus:outline-none sm:pt-10", narrow ? "max-w-md" : "max-w-5xl")}
      >
        {children}
      </main>
    </div>
  );
};
