import { lazy, Suspense, useEffect, useMemo, useRef } from "react";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { EasyChat, type EasyChatConfig } from "@ejunior95/easy-chat";
import "@ejunior95/easy-chat/dist/style.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ChatCTA } from "@/components/ChatCta";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import { ChatProvider, useChatContext } from "@/contexts/ChatContext";
import { BRAND_PRIMARY_HEX } from "@/config/brand";
import { buildSalesPrompt } from "@/config/easybot";
import { EASYCHAT_LICENSE } from "@/config/env";
import { cn } from "@/lib/utils";
import Index from "./pages/Index";

// Fora da home: carregadas sob demanda (a home é a página de entrada de quase todo mundo)
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Success = lazy(() => import("./pages/Success"));
const DashboardLogin = lazy(() => import("./pages/DashboardLogin"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PageFallback = () => <div className="min-h-screen bg-background" />;

/**
 * Âncoras (`/#pricing`) funcionam de qualquer página: espera a seção existir e rola até
 * ela. Sem hash, volta ao topo só quando a página muda.
 */
const ScrollToHash = () => {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (!hash) {
      if (pathChanged) window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let frame = 0;
    let tries = 0;
    const scrollWhenReady = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
      // A rota pode ainda estar carregando (lazy): tenta por ~2 s
      if (tries++ < 120) frame = requestAnimationFrame(scrollWhenReady);
    };
    scrollWhenReady();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return null;
};

/** Páginas com o EasyBot (widget de vendas) no canto da tela. */
const MainLayout = () => {
  const { t, language } = useLanguage();
  const { isPlaygroundVisible } = useChatContext();

  const config = useMemo<EasyChatConfig>(
    () => ({
      title: "EasyBot",
      subtitle: t("bot.subtitle"),
      position: "bottom-right",
      primaryColor: BRAND_PRIMARY_HEX,
      theme: "dark",
      language,
      systemPrompt: buildSalesPrompt(language),
      initialMessage: t("bot.initialMessage"),
      licenseKey: EASYCHAT_LICENSE,
      disableBrandLink: true,
    }),
    [t, language],
  );

  return (
    <>
      <Suspense fallback={<PageFallback />}>
        <Outlet />
      </Suspense>
      {/* O playground da home tem o próprio widget: o EasyBot sai de cena enquanto ele aparece */}
      <div
        className={cn(
          "transition-[opacity,visibility] duration-300",
          isPlaygroundVisible ? "pointer-events-none invisible opacity-0" : "visible opacity-100",
        )}
      >
        <ChatCTA />
        {/* Sem `key`: desde a 1.5.0 a mensagem inicial segue o idioma até o visitante escrever, e
            trocar o idioma no meio da conversa não a apaga */}
        <EasyChat config={config} />
      </div>
    </>
  );
};

const App = () => (
  <LanguageProvider>
    <TooltipProvider>
      <ChatProvider>
        {/* No topo: embaixo, à direita, o toast cobriria o launcher do EasyBot */}
        <Toaster position="top-center" theme="dark" style={{ fontFamily: "inherit" }} />
        <Analytics />
        <BrowserRouter>
          <ScrollToHash />
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Route>
            <Route
              path="/success"
              element={
                <Suspense fallback={<PageFallback />}>
                  <Success />
                </Suspense>
              }
            />
            {/* Painel do cliente: área logada, sem o EasyBot de vendas */}
            <Route
              path="/dashboard/login"
              element={
                <Suspense fallback={<PageFallback />}>
                  <DashboardLogin />
                </Suspense>
              }
            />
            <Route
              path="/dashboard"
              element={
                <Suspense fallback={<PageFallback />}>
                  <Dashboard />
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Suspense fallback={<PageFallback />}>
                  <NotFound />
                </Suspense>
              }
            />
          </Routes>
        </BrowserRouter>
      </ChatProvider>
    </TooltipProvider>
  </LanguageProvider>
);

export default App;
