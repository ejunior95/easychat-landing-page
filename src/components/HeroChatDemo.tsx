import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { BrowserFrame } from "@/components/landing/BrowserFrame";
import { WidgetMock, type WidgetMockMessage } from "@/components/landing/WidgetMock";
import { useLanguage } from "@/contexts/LanguageContext";
import { translate, type Language, type TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

/** Perguntas do visitante e respostas do assistente, na ordem. */
const SCRIPT: { question: TranslationKey; answer: TranslationKey }[] = [
  { question: "demo.user1", answer: "demo.bot1" },
  { question: "demo.user2", answer: "demo.bot2" },
];

/** Tempos do roteiro, em ms (um ciclo leva uns 15 s). */
const TIMING = {
  /** Só a "loja", com o chat fechado. */
  closed: 1000,
  /** Janela aberta com as boas-vindas, antes de começar a digitar. */
  afterOpen: 900,
  /** Por caractere digitado no campo. */
  perChar: 40,
  /** Pergunta pronta no campo, antes de enviar. */
  beforeSend: 300,
  /** Pergunta enviada, antes dos pontinhos. */
  beforeTyping: 350,
  /** Pontinhos de "digitando". */
  typing: 900,
  /** Por palavra da resposta em streaming. */
  perWord: 45,
  /** Leitura depois de cada resposta. */
  afterAnswer: 1600,
  /** Conversa completa na tela, antes de fechar. */
  beforeClose: 2600,
  /** Animação de saída: cobre os 180 ms do desktop e os 220 ms da folha no celular. */
  closing: 260,
} as const;

interface DemoState {
  phase: "closed" | "open" | "closing";
  messages: WidgetMockMessage[];
  streamingId: string | null;
  typing: boolean;
  draft: string;
  busy: boolean;
}

const welcome = (language: Language): WidgetMockMessage => ({
  id: "demo.welcome",
  role: "assistant",
  text: translate(language, "demo.welcome"),
});

/** Chat fechado, pronto para abrir com as boas-vindas. */
const closedState = (language: Language): DemoState => ({
  phase: "closed",
  messages: [welcome(language)],
  streamingId: null,
  typing: false,
  draft: "",
  busy: false,
});

/** Conversa completa e parada (movimento reduzido). */
const finishedState = (language: Language): DemoState => ({
  ...closedState(language),
  phase: "open",
  messages: [
    welcome(language),
    ...SCRIPT.flatMap(({ question, answer }): WidgetMockMessage[] => [
      { id: question, role: "user", text: translate(language, question) },
      { id: answer, role: "assistant", text: translate(language, answer) },
    ]),
  ],
});

/** "Página" do cliente ao fundo: uma loja genérica. */
const StorePage = () => (
  <div className="absolute inset-0 flex flex-col gap-5 p-5 sm:p-6">
    <div className="flex items-center gap-3">
      <div className="h-6 w-6 rounded-md bg-muted" />
      <div className="h-2.5 w-20 rounded bg-muted" />
      <div className="ml-auto flex items-center gap-3">
        <div className="hidden h-2 w-10 rounded bg-muted/60 sm:block" />
        <div className="hidden h-2 w-10 rounded bg-muted/60 sm:block" />
        <div className="h-6 w-6 rounded-full bg-muted/80" />
      </div>
    </div>
    <div className="flex h-28 flex-col justify-center gap-2.5 rounded-xl bg-muted/40 px-5 sm:h-32">
      <div className="h-3.5 w-1/2 rounded bg-muted" />
      <div className="h-2.5 w-1/3 rounded bg-muted/70" />
      <div className="mt-1 h-6 w-20 rounded-md bg-muted" />
    </div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div key={item} className={cn("space-y-2", item === 2 && "hidden sm:block")}>
          <div className="aspect-[4/3] rounded-lg bg-muted/50" />
          <div className="h-2.5 w-4/5 rounded bg-muted/70" />
          <div className="h-2.5 w-1/3 rounded bg-muted" />
        </div>
      ))}
    </div>
  </div>
);

/**
 * Demo do hero: o widget (via `WidgetMock`, com o CSS real da lib) numa loja de exemplo. A
 * janela abre, o visitante digita, o assistente "pensa" e responde em streaming, e o ciclo
 * recomeça. Pausa fora da tela; com movimento reduzido, mostra a conversa pronta.
 */
export const HeroChatDemo = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sceneRef);
  const [state, setState] = useState<DemoState>(() =>
    reduceMotion ? finishedState(language) : closedState(language),
  );

  useEffect(() => {
    if (reduceMotion) {
      setState(finishedState(language));
      return;
    }
    // Fora da tela não anima. Ao voltar, recomeça do chat fechado (a troca acontece com a
    // cena ainda quase toda fora da tela, então não aparece).
    if (!inView) return;

    let cancelled = false;
    const timers: number[] = [];
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });
    const show = (next: Partial<DemoState>) => {
      if (!cancelled) setState((current) => ({ ...current, ...next }));
    };

    const play = async () => {
      while (!cancelled) {
        let messages = [welcome(language)];
        setState(closedState(language));
        await sleep(TIMING.closed);
        show({ phase: "open" });
        await sleep(TIMING.afterOpen);

        for (const { question, answer } of SCRIPT) {
          // O visitante digita no campo e envia
          const questionText = translate(language, question);
          const chars = Array.from(questionText);
          for (let i = 1; i <= chars.length && !cancelled; i++) {
            show({ draft: chars.slice(0, i).join("") });
            await sleep(TIMING.perChar);
          }
          await sleep(TIMING.beforeSend);
          messages = [...messages, { id: question, role: "user", text: questionText }];
          show({ messages, draft: "", busy: true });
          await sleep(TIMING.beforeTyping);
          show({ typing: true });
          await sleep(TIMING.typing);

          // Resposta em streaming. A bolha mantém a mesma `key` do começo ao fim: cresce sem
          // remontar, então não pisca ao terminar. Sem lookbehind na regex (Safari antigo).
          const words = translate(language, answer).match(/\S+\s*/g) ?? [];
          const before = messages;
          for (let w = 1; w <= words.length && !cancelled; w++) {
            messages = [...before, { id: answer, role: "assistant", text: words.slice(0, w).join("") }];
            show({ messages, typing: false, streamingId: answer });
            await sleep(TIMING.perWord);
          }
          show({ streamingId: null, busy: false });
          await sleep(TIMING.afterAnswer);
        }

        await sleep(TIMING.beforeClose);
        show({ phase: "closing" });
        await sleep(TIMING.closing);
      }
    };
    void play();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [language, reduceMotion, inView]);

  return (
    <figure className="relative">
      <figcaption className="sr-only">{t("demo.label")}</figcaption>
      <BrowserFrame url={t("demo.url")}>
        <div
          ref={sceneRef}
          className="pointer-events-none relative h-[460px] select-none overflow-hidden bg-background/40 sm:h-[500px]"
          aria-hidden="true"
        >
          <StorePage />
          {state.phase !== "closed" && (
            // Celular: folha em tela cheia, como o widget faz. Desktop: janela no canto, abaixo do
            // menu da "loja" (como num site de verdade, o chat não cobre a navegação).
            <WidgetMock
              className="absolute inset-0 sm:bottom-5 sm:left-auto sm:right-5 sm:top-16 sm:w-[320px]"
              title={t("demo.botName")}
              subtitle={t("demo.status")}
              placeholder={t("demo.placeholder")}
              poweredBy={t("demo.poweredBy")}
              messages={state.messages}
              streamingId={state.streamingId}
              typing={state.typing}
              draft={state.draft}
              busy={state.busy}
              closing={state.phase === "closing"}
            />
          )}
        </div>
      </BrowserFrame>
    </figure>
  );
};
