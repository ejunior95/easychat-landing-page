import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/landing/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    console.warn("[404]", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-background text-foreground">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="bg-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" aria-hidden="true" />
      <header className="container flex h-16 max-w-6xl items-center">
        <Link to="/" className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Logo />
        </Link>
      </header>
      <main id="main" className="container flex max-w-6xl flex-1 items-center justify-center pb-24">
        <Reveal className="max-w-md space-y-5 text-center">
          <p className="text-gradient font-mono text-7xl font-semibold tracking-tight">404</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("notFound.title")}</h1>
          <p className="text-pretty text-muted-foreground">{t("notFound.desc")}</p>
          <Button asChild size="lg" className="mt-3">
            <Link to="/">
              <ArrowLeft className="mr-1 h-4 w-4" aria-hidden="true" />
              {t("notFound.cta")}
            </Link>
          </Button>
        </Reveal>
      </main>
    </div>
  );
};

export default NotFound;
