import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Globe, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/brand/Logo";
import { useLanguage } from "@/contexts/LanguageContext";
import { STRIPE_PORTAL_URL } from "@/config/env";
import { DOCS_URL } from "@/config/links";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

/** Âncoras da home: funcionam de qualquer página (`/#pricing`), o `ScrollToHash` rola até elas. */
const SECTION_LINKS: { to: string; label: TranslationKey }[] = [
  { to: "/#features", label: "nav.features" },
  { to: "/#playground", label: "nav.playground" },
  { to: "/#pricing", label: "nav.pricing" },
  { to: "/#faq", label: "nav.faq" },
];

const LanguageSelector = () => {
  const { language, setLanguage, t } = useLanguage();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" aria-label={t("nav.language")}>
          <Globe className="h-4 w-4" aria-hidden="true" />
          <span className="font-mono text-xs uppercase">{language === "pt" ? "PT" : "EN"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {(["pt", "en"] as const).map((option) => (
          <DropdownMenuItem key={option} onClick={() => setLanguage(option)} className="gap-2">
            <Check className={cn("h-4 w-4", language === option ? "opacity-100" : "opacity-0")} aria-hidden="true" />
            {option === "pt" ? "Português (BR)" : "English"}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const Navigation = () => {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // A barra ganha fundo e borda só depois de rolar um pouco
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-border/60 bg-background/80 backdrop-blur-md" : "border-transparent",
      )}
    >
      <nav className="container flex h-16 max-w-6xl items-center justify-between gap-6">
        <Link to="/" aria-label={t("nav.home")} className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Logo />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {SECTION_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass}>
              {t(link.label)}
            </Link>
          ))}
          <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {t("nav.docs")}
          </a>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSelector />
          {STRIPE_PORTAL_URL && (
            <Button asChild variant="ghost" size="sm" className="hidden text-muted-foreground md:inline-flex">
              <a href={STRIPE_PORTAL_URL} target="_blank" rel="noopener noreferrer">
                {t("nav.account")}
              </a>
            </Button>
          )}
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/#pricing">{t("nav.cta")}</Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("nav.openMenu")}>
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-1" onClick={() => setMenuOpen(false)}>
                {SECTION_LINKS.map((link) => (
                  <Link key={link.to} to={link.to} className="rounded-md px-2 py-2.5 text-base hover:bg-accent">
                    {t(link.label)}
                  </Link>
                ))}
                <Link to="/about" className="rounded-md px-2 py-2.5 text-base hover:bg-accent">
                  {t("nav.about")}
                </Link>
                <Link to="/contact" className="rounded-md px-2 py-2.5 text-base hover:bg-accent">
                  {t("nav.contact")}
                </Link>
                <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="rounded-md px-2 py-2.5 text-base hover:bg-accent">
                  {t("nav.docs")}
                </a>
                {STRIPE_PORTAL_URL && (
                  <a href={STRIPE_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="rounded-md px-2 py-2.5 text-base hover:bg-accent">
                    {t("nav.account")}
                  </a>
                )}
                <Button asChild className="mt-4">
                  <Link to="/#pricing">{t("nav.cta")}</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};
