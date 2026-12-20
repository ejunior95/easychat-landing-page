import type { Language } from "@/i18n";

/**
 * Textos da animação do terminal (TerminalDemo): reproduzem a saída real do CLI da lib
 * (`npx @ejunior95/easy-chat@latest init`, textos em `easy-chat/src/cli/messages.ts`).
 * Mudou um texto lá, mude aqui. Como os trechos de código de `snippets.ts`, é conteúdo do
 * produto e não interface do site, por isso fica fora dos dicionários de i18n.
 */
export interface CliDemoTexts {
  intro: string;
  detected: (parts: string[]) => string;
  frameworkQuestion: string;
  /** As cinco opções do menu, na ordem do CLI. */
  options: string[];
  /** Dica fixa de cada opção (aparece só na opção marcada). */
  optionHints: (string | undefined)[];
  detectedHint: (stack: string) => string;
  instructions: string;
  keyQuestion: string;
  keyPlaceholder: string;
  languageQuestion: string;
  languages: [string, string];
  installQuestion: (packageManager: string) => string;
  yes: string;
  no: string;
  /** Sem os pontos: o spinner anima os dele, como o do CLI. */
  installing: string;
  installed: string;
  created: (file: string) => string;
  nextStep: Record<CliDemoStep, (target: string) => string>;
}

export type CliDemoStep = "next" | "nuxt" | "angular";

/** Um projeto de exemplo: cada volta da animação mostra o próximo. */
export interface CliDemoScenario {
  stack: string;
  packageManager: string;
  /** Opção do menu que o CLI marca sozinho (índice em `options`). */
  framework: number;
  file: string;
  step: CliDemoStep;
  target: string;
  /** O trecho que o CLI mostra no fim, para colar. */
  code: string[];
}

export const CLI_DEMO_KEY = "EC-7F3A9C2E8B1D4F6A0C5E9B2D";

export const CLI_DEMO_SCENARIOS: CliDemoScenario[] = [
  {
    stack: "Next.js",
    packageManager: "npm",
    framework: 0,
    file: "src/components/EasyChatWidget.tsx",
    step: "next",
    target: "src/app/layout.tsx",
    code: ["import EasyChatWidget from '../components/EasyChatWidget';", "", "<EasyChatWidget />"],
  },
  {
    stack: "Nuxt",
    packageManager: "pnpm",
    framework: 1,
    file: "app/components/EasyChatWidget.vue",
    step: "nuxt",
    target: "app/app.vue",
    code: ["<EasyChatWidget />"],
  },
  {
    stack: "Angular",
    packageManager: "npm",
    framework: 2,
    file: "src/app/easy-chat-widget/easy-chat-widget.ts",
    step: "angular",
    target: "src/app/app.ts",
    code: [
      "// src/app/app.ts",
      "import { EasyChatWidget } from './easy-chat-widget/easy-chat-widget';",
      "@Component({ imports: [EasyChatWidget], … })",
      "",
      "<!-- src/app/app.html -->",
      "<app-easy-chat-widget />",
    ],
  },
];

export const CLI_DEMO_TEXTS: Record<Language, CliDemoTexts> = {
  pt: {
    intro: "EasyChat · assistente de instalação",
    detected: (parts) => `Projeto detectado: ${parts.join(" · ")}`,
    frameworkQuestion: "Onde você vai usar o EasyChat?",
    options: ["React / Next.js", "Vue / Nuxt", "Angular", "Svelte, Astro, Solid…", "HTML, WordPress e outros"],
    optionHints: [undefined, undefined, undefined, "Web Component", "tag <script>"],
    detectedHint: (stack) => `detectado: ${stack}`,
    instructions: "↑/↓ para navegar • Enter: confirma",
    keyQuestion: "Chave de licença (ou a URL do seu backend)",
    keyPlaceholder: "EC-… (em branco se ainda não tiver)",
    languageQuestion: "Idioma do chat",
    languages: ["Português", "English"],
    installQuestion: (packageManager) => `Instalar @ejunior95/easy-chat com ${packageManager}?`,
    yes: "Sim",
    no: "Não",
    installing: "Instalando @ejunior95/easy-chat",
    installed: "@ejunior95/easy-chat instalado",
    created: (file) => `Criado ${file}`,
    nextStep: {
      next: (target) => `Falta um passo: coloque o componente no ${target}, dentro do <body>`,
      nuxt: (target) => `Falta um passo: coloque a tag no ${target} ou num layout (o Nuxt importa o componente sozinho)`,
      angular: (target) => `Falta um passo: use o componente no ${target}`,
    },
  },
  en: {
    intro: "EasyChat · setup",
    detected: (parts) => `Detected project: ${parts.join(" · ")}`,
    frameworkQuestion: "Where will you use EasyChat?",
    options: ["React / Next.js", "Vue / Nuxt", "Angular", "Svelte, Astro, Solid…", "HTML, WordPress and others"],
    optionHints: [undefined, undefined, undefined, "Web Component", "<script> tag"],
    detectedHint: (stack) => `detected: ${stack}`,
    instructions: "↑/↓ to navigate • Enter: confirm",
    keyQuestion: "License key (or your backend URL)",
    keyPlaceholder: "EC-… (leave blank if you don't have one yet)",
    languageQuestion: "Chat language",
    languages: ["Português", "English"],
    installQuestion: (packageManager) => `Install @ejunior95/easy-chat with ${packageManager}?`,
    yes: "Yes",
    no: "No",
    installing: "Installing @ejunior95/easy-chat",
    installed: "@ejunior95/easy-chat installed",
    created: (file) => `Created ${file}`,
    nextStep: {
      next: (target) => `One step left: add the component to ${target}, inside <body>`,
      nuxt: (target) => `One step left: add the tag to ${target} or a layout (Nuxt imports the component for you)`,
      angular: (target) => `One step left: use the component in ${target}`,
    },
  },
};
