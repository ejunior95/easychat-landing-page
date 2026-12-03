import type { ReactNode } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SkipLink } from "./SkipLink";

/** Casca das páginas internas (Sobre, Contato): navegação, `<main>` e rodapé. */
export const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="relative isolate flex min-h-screen flex-col bg-background text-foreground">
    <SkipLink />
    <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" aria-hidden="true" />
    <div className="bg-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] opacity-70" aria-hidden="true" />
    <Navigation />
    <main id="main" tabIndex={-1} className="flex-1 pt-16 focus:outline-none">
      {children}
    </main>
    <Footer />
  </div>
);
