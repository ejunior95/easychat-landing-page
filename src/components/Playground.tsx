import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useInView } from "framer-motion";
import { EasyChat, type EasyChatConfig } from "@ejunior95/easy-chat";
import { Info, RotateCcw, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeWindow } from "@/components/landing/CodeWindow";
import { FrameworkPicker } from "@/components/landing/FrameworkPicker";
import { InstallSteps } from "@/components/landing/InstallSteps";
import { CliShortcut } from "@/components/landing/CliShortcut";
import { Reveal } from "@/components/landing/Reveal";
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { useChatContext } from "@/contexts/ChatContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { BRAND_PRIMARY_HEX } from "@/config/brand";
import { LICENSE_PLACEHOLDER, cliCommand, installSteps, usageSnippet } from "@/config/snippets";
import { useFramework } from "@/hooks/useFramework";
import { translate, type Language, type TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

type Theme = NonNullable<EasyChatConfig["theme"]>;
type Position = NonNullable<EasyChatConfig["position"]>;

interface Settings {
  title: string;
  subtitle: string;
  initialMessage: string;
  theme: Theme;
  language: Language;
  position: Position;
  primaryColor: string;
}

/** `isPlayground` é flag interna (não tipada) da lib: respostas simuladas, sem rede. */
type PlaygroundConfig = EasyChatConfig & { isPlayground: true };

const THEMES: { value: Theme; label: TranslationKey }[] = [
  { value: "system", label: "playground.theme.system" },
  { value: "dark", label: "playground.theme.dark" },
  { value: "light", label: "playground.theme.light" },
];

const POSITIONS: { value: Position; label: TranslationKey }[] = [
  { value: "bottom-left", label: "playground.position.bottomLeft" },
  { value: "bottom-right", label: "playground.position.bottomRight" },
  { value: "top-left", label: "playground.position.topLeft" },
  { value: "top-right", label: "playground.position.topRight" },
];

/** Cores que o cliente poderia escolher para o widget dele (dados de exemplo, não tokens do site). */
const COLOR_PRESETS = [BRAND_PRIMARY_HEX, "#6366F1", "#10B981", "#F59E0B", "#EC4899", "#111827"];
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

const defaultsFor = (language: Language): Settings => ({
  title: translate(language, "playground.default.title"),
  subtitle: translate(language, "playground.default.subtitle"),
  initialMessage: translate(language, "playground.default.initialMessage"),
  theme: "system",
  language,
  position: "bottom-left",
  primaryColor: BRAND_PRIMARY_HEX,
});

export const Playground = () => {
  const { t, language } = useLanguage();
  const [settings, setSettings] = useState<Settings>(() => defaultsFor(language));
  const [colorText, setColorText] = useState(settings.primaryColor);
  const [framework, setFramework] = useFramework();

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const { setPlaygroundVisible } = useChatContext();

  // Enquanto o playground está na tela, o EasyBot some para não ter dois chats
  useEffect(() => {
    setPlaygroundVisible(isInView);
    return () => setPlaygroundVisible(false);
  }, [isInView, setPlaygroundVisible]);

  // Trocar o idioma do site recomeça com os textos padrão do novo idioma
  useEffect(() => {
    const next = defaultsFor(language);
    setSettings(next);
    setColorText(next.primaryColor);
  }, [language]);

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setSettings((current) => ({ ...current, [key]: value }));

  const setColor = (value: string) => {
    setColorText(value);
    if (HEX_COLOR.test(value)) update("primaryColor", value.toUpperCase());
  };

  const reset = () => {
    const next = defaultsFor(language);
    setSettings(next);
    setColorText(next.primaryColor);
  };

  const widgetConfig: PlaygroundConfig = {
    ...settings,
    systemPrompt: "You are a playground bot. Keep answers short.",
    isPlayground: true,
  };

  // Aba Código: as opções acima no framework escolhido. Aba Instalação: o caminho mais curto até o ar.
  const usage = useMemo(
    () =>
      usageSnippet(
        framework,
        { ...settings, licenseKey: LICENSE_PLACEHOLDER },
        { license: t("playground.code.licenseComment"), proxy: t("playground.code.proxyComment") },
      ),
    [framework, settings, t],
  );
  const steps = useMemo(() => installSteps(framework, LICENSE_PLACEHOLDER), [framework]);

  return (
    <Section id="playground" ref={sectionRef} aria-labelledby="playground-title" className="border-t">
      {/* Portal no body: dentro da <section class="isolate"> o widget ficaria preso ao contexto de
          empilhamento dela e a navbar (z-50) cobriria o botão de fechar da folha em tela cheia (mobile) */}
      {createPortal(
        <div
          className={cn(
            "transition-[opacity,visibility] duration-500",
            // `invisible`, e não só opacidade: o launcher da lib tem `pointer-events: auto` e, transparente,
            // continuaria clicável (no celular, abriria uma folha invisível que trava a página)
            isInView ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
          )}
        >
          {/* Sem `key`: desde a 1.5.0 a mensagem inicial acompanha a config, então trocar o idioma
              não precisa remontar (e não apaga a conversa) */}
          <EasyChat config={widgetConfig} />
        </div>,
        document.body,
      )}

      <SectionHeader
        titleId="playground-title"
        eyebrow={t("playground.eyebrow")}
        title={t("playground.title")}
        subtitle={t("playground.subtitle")}
      />

      <div className="grid gap-4 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-xl border bg-card/60 p-6">
            <div className="mb-6 flex items-center justify-between border-b pb-4">
              <h3 className="flex items-center gap-2 font-semibold lg:text-lg">
                <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
                {t("playground.settings")}
              </h3>
              <button
                type="button"
                onClick={reset}
                className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {t("playground.reset")}
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pg-title">{t("playground.field.title")}</Label>
                <Input id="pg-title" value={settings.title} maxLength={60} onChange={(e) => update("title", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pg-subtitle">{t("playground.field.subtitle")}</Label>
                <Input id="pg-subtitle" value={settings.subtitle} maxLength={60} onChange={(e) => update("subtitle", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pg-initial">{t("playground.field.initialMessage")}</Label>
                <Input
                  id="pg-initial"
                  value={settings.initialMessage}
                  maxLength={140}
                  onChange={(e) => update("initialMessage", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pg-theme">{t("playground.field.theme")}</Label>
                  <Select value={settings.theme} onValueChange={(value) => update("theme", value as Theme)}>
                    <SelectTrigger id="pg-theme">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {THEMES.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {t(option.label)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pg-language">{t("playground.field.language")}</Label>
                  <Select value={settings.language} onValueChange={(value) => update("language", value as Language)}>
                    <SelectTrigger id="pg-language">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pt">{t("playground.language.pt")}</SelectItem>
                      <SelectItem value="en">{t("playground.language.en")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pg-position">{t("playground.field.position")}</Label>
                <Select value={settings.position} onValueChange={(value) => update("position", value as Position)}>
                  <SelectTrigger id="pg-position">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {POSITIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {t(option.label)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium leading-none">{t("playground.field.color")}</legend>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {COLOR_PRESETS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setColor(color)}
                      aria-label={t("playground.color.preset", { color })}
                      aria-pressed={settings.primaryColor === color}
                      className={cn(
                        "h-7 w-7 rounded-full border border-foreground/25 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        settings.primaryColor === color && "ring-2 ring-foreground ring-offset-2 ring-offset-background",
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                  <label className="relative h-7 w-7 cursor-pointer overflow-hidden rounded-full border border-foreground/25">
                    <span className="sr-only">{t("playground.color.custom")}</span>
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => setColor(e.target.value)}
                      className="absolute -inset-2 h-11 w-11 cursor-pointer"
                    />
                  </label>
                  <Input
                    value={colorText}
                    onChange={(e) => setColor(e.target.value)}
                    aria-label={t("playground.color.custom")}
                    maxLength={7}
                    className="h-8 w-24 font-mono text-xs"
                  />
                </div>
              </fieldset>

              <p className="flex items-start gap-2 pt-2 text-xs text-muted-foreground lg:text-sm">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {t("playground.hint")}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0 lg:col-span-3">
          <Tabs defaultValue="code" className="flex h-full flex-col rounded-xl border bg-card/60 p-4 sm:p-6">
            <FrameworkPicker value={framework} onChange={setFramework} className="mb-3" />
            <TabsList className="mb-4 grid w-full grid-cols-2">
              <TabsTrigger value="code">{t("playground.tab.code")}</TabsTrigger>
              <TabsTrigger value="install">{t("playground.tab.install")}</TabsTrigger>
            </TabsList>
            <TabsContent value="code" className="mt-0 min-w-0">
              <CodeWindow code={usage.code} language={usage.language} title={usage.file} />
            </TabsContent>
            <TabsContent value="install" className="mt-0 min-w-0 space-y-6">
              {/* Na tag <script> não há o que instalar: o atalho só aparece nos frameworks */}
              {framework !== "html" && <CliShortcut command={cliCommand()} />}
              <InstallSteps steps={steps} />
            </TabsContent>
          </Tabs>
        </Reveal>
      </div>
    </Section>
  );
};
