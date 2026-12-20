import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { TerminalFrame } from "@/components/landing/TerminalFrame";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CLI_DEMO_KEY,
  CLI_DEMO_SCENARIOS,
  CLI_DEMO_TEXTS,
  type CliDemoScenario,
  type CliDemoTexts,
} from "@/config/cliDemo";
import { CLI_COMMAND } from "@/config/links";
import { cn } from "@/lib/utils";

/** Em que ponto do assistente a animação está. */
type Phase =
  | { name: "command"; typed: number }
  | { name: "menu"; cursor: number }
  | { name: "key"; typed: number }
  | { name: "language" }
  | { name: "confirm" }
  | { name: "installing"; frame: number }
  | { name: "done" };

interface DemoState {
  scenario: number;
  phase: Phase;
}

/** Tempos do roteiro, em ms (uma volta leva uns 15 s). */
const TIMING = {
  /** Por caractere do comando digitado. */
  perChar: 45,
  /** Comando pronto, antes do Enter. */
  beforeEnter: 350,
  /** O `npx` baixando o pacote, antes de o assistente aparecer. */
  npx: 700,
  /** Menu na tela, antes de mexer o cursor. */
  menu: 1000,
  /** Cada movimento do cursor no menu. */
  cursorStep: 500,
  /** Campo da chave vazio (com o placeholder). */
  keyPlaceholder: 700,
  /** Por caractere da chave. */
  perKeyChar: 30,
  /** Chave pronta, antes do Enter. */
  afterKey: 450,
  /** Cada uma das perguntas de idioma e de instalação. */
  question: 950,
  /** Um quadro do spinner. */
  spinnerFrame: 100,
  /** Quadros do spinner (a instalação). */
  spinnerFrames: 18,
  /** Resultado na tela, antes de recomeçar com o próximo projeto. */
  done: 5000,
} as const;

const SPINNER = ["◒", "◐", "◓", "◑"];

type Tone = "bar" | "active" | "submit" | "info" | "spinner" | "dim" | "text" | "prompt" | "inverse" | "cursor";

const TONES: Record<Tone, string> = {
  bar: "text-muted-foreground/50",
  active: "text-primary",
  submit: "text-success",
  info: "text-violet",
  spinner: "text-violet",
  dim: "text-muted-foreground",
  text: "text-foreground/90",
  prompt: "text-primary",
  inverse: "bg-foreground/80 text-background",
  cursor: "bg-foreground/80",
};

type Segment = readonly [text: string, tone: Tone];

/** Uma linha do terminal: o símbolo do clack (coluna de 1 caractere) e o texto. */
interface Line {
  symbol?: Segment;
  text: Segment[];
}

const CURSOR: Segment = [" ", "cursor"];

/** Destaca `part` dentro de `text` (o caminho em ciano, como o CLI faz). */
const highlight = (text: string, part: string): Segment[] => {
  const index = text.indexOf(part);
  if (index < 0) return [[text, "text"]];
  return [
    [text.slice(0, index), "text"],
    [part, "active"],
    [text.slice(index + part.length), "text"],
  ];
};

/** A tela do terminal em cada fase: o que o CLI já respondeu e a pergunta da vez. */
function buildLines(
  texts: CliDemoTexts,
  scenario: CliDemoScenario,
  phase: Phase,
  languageIndex: number,
): Line[] {
  const typing = phase.name === "command";
  const lines: Line[] = [
    { text: [["$ ", "prompt"], [typing ? CLI_COMMAND.slice(0, phase.typed) : CLI_COMMAND, "text"], ...(typing ? [CURSOR] : [])] },
  ];
  if (typing) return lines;

  const bar = (): Line => ({ symbol: ["│", "bar"], text: [] });
  const answered = (question: string, answer: string) =>
    lines.push({ symbol: ["◇", "submit"], text: [[question, "text"]] }, { symbol: ["│", "bar"], text: [[answer, "dim"]] }, bar());
  const select = (question: string, options: string[], cursor: number, hint?: (index: number) => string | undefined) => {
    lines.push({ symbol: ["◆", "active"], text: [[question, "text"]] });
    options.forEach((label, index) => {
      const active = index === cursor;
      const extra = active ? hint?.(index) : undefined;
      lines.push({
        symbol: ["│", "active"],
        text: [
          [active ? "● " : "○ ", active ? "submit" : "dim"],
          [label, active ? "text" : "dim"],
          ...(extra ? [[` (${extra})`, "dim"] as const] : []),
        ],
      });
    });
    lines.push({ symbol: ["│", "active"], text: [[texts.instructions, "dim"]] }, { symbol: ["└", "active"], text: [] });
  };

  lines.push(
    { symbol: ["┌", "bar"], text: [[texts.intro, "text"], [` v${__EASYCHAT_VERSION__}`, "dim"]] },
    bar(),
    { symbol: ["●", "info"], text: [[texts.detected([scenario.stack, "TypeScript", scenario.packageManager]), "text"]] },
    bar(),
  );

  if (phase.name === "menu") {
    select(texts.frameworkQuestion, texts.options, phase.cursor, (index) =>
      [texts.optionHints[index], index === scenario.framework ? texts.detectedHint(scenario.stack) : undefined]
        .filter(Boolean)
        .join(" · "),
    );
    return lines;
  }
  answered(texts.frameworkQuestion, texts.options[scenario.framework]);

  if (phase.name === "key") {
    lines.push(
      { symbol: ["◆", "active"], text: [[texts.keyQuestion, "text"]] },
      {
        symbol: ["│", "active"],
        text:
          phase.typed === 0
            ? [[texts.keyPlaceholder.slice(0, 1), "inverse"], [texts.keyPlaceholder.slice(1), "dim"]]
            : [[CLI_DEMO_KEY.slice(0, phase.typed), "text"], CURSOR],
      },
      { symbol: ["└", "active"], text: [] },
    );
    return lines;
  }
  answered(texts.keyQuestion, CLI_DEMO_KEY);

  if (phase.name === "language") {
    select(texts.languageQuestion, texts.languages, languageIndex);
    return lines;
  }
  answered(texts.languageQuestion, texts.languages[languageIndex]);

  const installQuestion = texts.installQuestion(scenario.packageManager);
  if (phase.name === "confirm") {
    lines.push(
      { symbol: ["◆", "active"], text: [[installQuestion, "text"]] },
      {
        symbol: ["│", "active"],
        text: [["● ", "submit"], [texts.yes, "text"], [" / ", "dim"], ["○ ", "dim"], [texts.no, "dim"]],
      },
      { symbol: ["└", "active"], text: [] },
    );
    return lines;
  }
  answered(installQuestion, texts.yes);

  if (phase.name === "installing") {
    // Como o spinner do clack: um ponto a mais a cada ~600 ms, até três.
    const dots = Math.floor((phase.frame * TIMING.spinnerFrame) / 600) % 4;
    lines.push({ symbol: [SPINNER[phase.frame % SPINNER.length], "spinner"], text: [[`${texts.installing}${".".repeat(dots)}`, "text"]] });
    return lines;
  }

  lines.push(
    { symbol: ["◇", "submit"], text: [[texts.installed, "text"]] },
    bar(),
    { symbol: ["◆", "submit"], text: highlight(texts.created(scenario.file), scenario.file) },
    bar(),
    { symbol: ["└", "bar"], text: highlight(texts.nextStep[scenario.step](scenario.target), scenario.target) },
    { text: [] },
    ...scenario.code.map((code): Line => ({ text: code ? [[`   ${code}`, "text"]] : [] })),
  );
  return lines;
}

/**
 * Animação do CLI (`npx @ejunior95/easy-chat@latest init`) num terminal: o comando é digitado, o
 * assistente detecta o projeto, a pessoa escolhe o framework, cola a chave, confirma o idioma e a
 * instalação, e o componente é criado. Cada volta mostra outro projeto (Next.js, Nuxt, Angular).
 * Pausa fora da tela; com movimento reduzido, mostra o resultado pronto.
 */
export const TerminalDemo = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const screenRef = useRef<HTMLDivElement>(null);
  const inView = useInView(screenRef);
  /** Próximo projeto da rotação: sobrevive às pausas fora da tela. */
  const nextScenario = useRef(0);
  const [state, setState] = useState<DemoState>(() =>
    reduceMotion ? { scenario: 0, phase: { name: "done" } } : { scenario: 0, phase: { name: "command", typed: 0 } },
  );

  useEffect(() => {
    if (reduceMotion) {
      setState({ scenario: 0, phase: { name: "done" } });
      return;
    }
    if (!inView) return;

    let cancelled = false;
    const timers: number[] = [];
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const play = async () => {
      while (!cancelled) {
        const scenario = nextScenario.current;
        const { framework } = CLI_DEMO_SCENARIOS[scenario];
        const show = (phase: Phase) => {
          if (!cancelled) setState({ scenario, phase });
        };

        for (let typed = 0; typed <= CLI_COMMAND.length && !cancelled; typed++) {
          show({ name: "command", typed });
          await sleep(TIMING.perChar);
        }
        await sleep(TIMING.beforeEnter + TIMING.npx);

        // O menu abre no framework detectado; o cursor desce um e volta, para mostrar que é um menu.
        show({ name: "menu", cursor: framework });
        await sleep(TIMING.menu);
        show({ name: "menu", cursor: framework + 1 });
        await sleep(TIMING.cursorStep);
        show({ name: "menu", cursor: framework });
        await sleep(TIMING.cursorStep);

        show({ name: "key", typed: 0 });
        await sleep(TIMING.keyPlaceholder);
        for (let typed = 1; typed <= CLI_DEMO_KEY.length && !cancelled; typed++) {
          show({ name: "key", typed });
          await sleep(TIMING.perKeyChar);
        }
        await sleep(TIMING.afterKey);

        show({ name: "language" });
        await sleep(TIMING.question);
        show({ name: "confirm" });
        await sleep(TIMING.question);

        for (let frame = 0; frame < TIMING.spinnerFrames && !cancelled; frame++) {
          show({ name: "installing", frame });
          await sleep(TIMING.spinnerFrame);
        }
        show({ name: "done" });
        await sleep(TIMING.done);
        if (!cancelled) nextScenario.current = (scenario + 1) % CLI_DEMO_SCENARIOS.length;
      }
    };
    void play();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [reduceMotion, inView]);

  // Como num terminal de verdade: quando a saída passa da altura, as linhas de cima rolam para fora.
  useLayoutEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;
    screen.scrollTop = screen.scrollHeight;
    // A linha cortada no topo some num degradê (só quando rolou; no celular, a tela final do Angular passa da altura)
    screen.dataset.scrolled = String(screen.scrollTop > 0);
  }, [state, language]);

  const lines = buildLines(
    CLI_DEMO_TEXTS[language],
    CLI_DEMO_SCENARIOS[state.scenario],
    state.phase,
    language === "pt" ? 0 : 1,
  );

  return (
    <figure className="relative">
      <figcaption className="sr-only">{t("cli.demo.label")}</figcaption>
      <TerminalFrame title={t("cli.demo.title")}>
        <div
          ref={screenRef}
          className="pointer-events-none h-[520px] select-none overflow-hidden bg-background/60 p-4 data-[scrolled=true]:[mask-image:linear-gradient(to_bottom,transparent,black_2.5rem)] font-mono text-[11px] leading-normal sm:h-[540px] sm:p-5 sm:text-xs"
          aria-hidden="true"
        >
          {lines.map((line, index) => (
            // Quebra longa continua alinhada depois do símbolo (recuo de 3 caracteres), como no CLI.
            <div key={index} className="whitespace-pre-wrap pl-[3ch] -indent-[3ch] [overflow-wrap:anywhere]">
              {line.symbol && (
                <>
                  <span className={cn("inline-block w-[1ch] indent-0 text-center", TONES[line.symbol[1]])}>
                    {line.symbol[0]}
                  </span>
                  {"  "}
                </>
              )}
              {line.text.length === 0 && !line.symbol
                ? " "
                : line.text.map(([text, tone], part) => (
                    <span key={part} className={TONES[tone]}>
                      {text}
                    </span>
                  ))}
            </div>
          ))}
        </div>
      </TerminalFrame>
    </figure>
  );
};
