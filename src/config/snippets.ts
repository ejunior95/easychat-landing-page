import type { EasyChatConfig } from "@ejunior95/easy-chat";
import type { CodeLanguage } from "@/components/landing/CodeWindow";
import type { TranslationKey } from "@/i18n";
import { CDN_URL, CLI_COMMAND, INSTALL_COMMAND } from "./links";

/**
 * Trechos de código mostrados na landing (Playground e página de sucesso), um por framework.
 * Seguem o README da lib (`@ejunior95/easy-chat`): se a API do widget mudar, atualize aqui também.
 */

export type Framework = "react" | "vue" | "angular" | "html";

/** Ordem do seletor de framework. Nomes de tecnologia não se traduzem. */
export const FRAMEWORKS: { id: Framework; label: string }[] = [
  { id: "react", label: "React" },
  { id: "vue", label: "Vue" },
  { id: "angular", label: "Angular" },
  { id: "html", label: "HTML" },
];

export const isFramework = (value: unknown): value is Framework =>
  FRAMEWORKS.some((framework) => framework.id === value);

/** Import do CSS do widget (só no React): vai uma vez na aplicação (main.tsx ou app/layout.tsx). */
export const CSS_IMPORT = "import '@ejunior95/easy-chat/dist/style.css';";

/** Chave pública de exemplo no formato real (`EC-` + 24 caracteres), para os trechos de demonstração. */
export const KEY_PLACEHOLDER = "EC-XXXXXXXXXXXXXXXXXXXXXXXX";

const PROXY_EXAMPLE = "https://your-api.com/chat";

/** Opções visuais que o Playground mostra no código, na ordem em que aparecem. */
const OPTION_KEYS = ["title", "subtitle", "initialMessage", "theme", "language", "position", "primaryColor"] as const;
type OptionKey = (typeof OPTION_KEYS)[number];

/** Na tag <script>, cada opção é um `data-*` (o título é `chat-title`: `title` é atributo do HTML). */
const HTML_ATTRIBUTES: Record<OptionKey, string> = {
  title: "data-chat-title",
  subtitle: "data-subtitle",
  initialMessage: "data-initial-message",
  theme: "data-theme",
  language: "data-language",
  position: "data-position",
  primaryColor: "data-primary-color",
};

/**
 * `publicKey` sempre; as opções visuais só entram no código quando vierem preenchidas. O `publicKey`
 * sai do tipo da lib instalada de propósito: com uma versão anterior à 1.7.0, que não tem a opção, o
 * build falha, em vez de a landing ensinar um nome que o widget (e a tag do CDN, presa à versão
 * instalada) ainda não entende.
 */
export type SnippetOptions = Pick<EasyChatConfig, OptionKey> & Required<Pick<EasyChatConfig, "publicKey">>;

/** Comentários traduzidos do Playground. Sem eles, o código sai enxuto (passos de instalação). */
export interface SnippetComments {
  key: string;
  proxy: string;
}

export interface Snippet {
  code: string;
  language: CodeLanguage;
  /** Nome do arquivo na aba do bloco de código. */
  file: string;
}

export interface InstallStep extends Snippet {
  label: TranslationKey;
}

const JS_ESCAPES: Record<string, string> = { '\\"': '"', "'": "\\'", "<": "\\u003c" };

/**
 * String JS entre aspas simples, como no README da lib. Parte do JSON.stringify (que já escapa barras
 * e caracteres de controle) e só troca as aspas; o `<` vira `\u003c` para não fechar um <script>
 * (SFC do Vue). O `\\.` consome cada escape inteiro, então só casam o `'` e o `<` do próprio texto.
 */
const jsString = (value: string) =>
  `'${JSON.stringify(value)
    .slice(1, -1)
    .replace(/\\.|'|</g, (match) => JS_ESCAPES[match] ?? match)}'`;

/** Valor de atributo HTML entre aspas duplas. */
const htmlAttribute = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const filledOptions = (options: SnippetOptions) =>
  OPTION_KEYS.filter((key) => options[key] !== undefined && options[key] !== "").map(
    (key) => [key, String(options[key])] as const,
  );

const indent = (lines: string[], spaces: number) => lines.map((line) => `${" ".repeat(spaces)}${line}`).join("\n");

/** Corpo do objeto `config` (React, Vue e Angular): chave primeiro, depois a aparência. */
function configLines(options: SnippetOptions, comments?: SnippetComments): string[] {
  const lines: string[] = [];
  if (comments) lines.push(`// ${comments.key}`);
  lines.push(`publicKey: ${jsString(options.publicKey)},`);
  if (comments) lines.push(`// ${comments.proxy}`, `// api: { proxyUrl: '${PROXY_EXAMPLE}' },`);
  for (const [key, value] of filledOptions(options)) lines.push(`${key}: ${jsString(value)},`);
  lines.push("systemPrompt: '...',");
  return lines;
}

const reactCode = (options: SnippetOptions, comments?: SnippetComments, withCss = true) =>
  `import { EasyChat } from '@ejunior95/easy-chat';
${withCss ? `${CSS_IMPORT}\n` : ""}
export function App() {
  return (
    <EasyChat
      config={{
${indent(configLines(options, comments), 8)}
      }}
    />
  );
}`;

const vueCode = (options: SnippetOptions, comments?: SnippetComments) =>
  `<script setup lang="ts">
import { EasyChat, type EasyChatConfig } from '@ejunior95/easy-chat/vue';

const config: EasyChatConfig = {
${indent(configLines(options, comments), 2)}
};
</script>

<template>
  <EasyChat :config="config" />
</template>`;

const angularCode = (options: SnippetOptions, comments?: SnippetComments) =>
  `import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import '@ejunior95/easy-chat/element';
import type { EasyChatConfig } from '@ejunior95/easy-chat/element';

@Component({
  selector: 'app-chat',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`<easy-chat [config]="config"></easy-chat>\`,
})
export class Chat {
  config: EasyChatConfig = {
${indent(configLines(options, comments), 4)}
  };
}`;

/**
 * O componente raiz (standalone) passa a usar o `Chat`. Nomes como os do Angular CLI desde a v20
 * (`app.ts` e classe `App`, sem o sufixo `.component`), iguais aos do exemplo Angular da lib.
 */
const ANGULAR_APP_CODE = `import { Component } from '@angular/core';
import { Chat } from './chat';

@Component({
  selector: 'app-root',
  imports: [Chat],
  template: \`<app-chat />\`,
})
export class App {}`;

function htmlCode(options: SnippetOptions, comments?: SnippetComments): string {
  const attributes = [
    `src="${CDN_URL}"`,
    `data-public-key="${htmlAttribute(options.publicKey)}"`,
    ...filledOptions(options).map(([key, value]) => `${HTML_ATTRIBUTES[key]}="${htmlAttribute(value)}"`),
    `data-system-prompt="..."`,
    "async",
  ];
  const notes = comments
    ? `<!-- ${comments.key} -->\n<!-- ${comments.proxy}\n     data-proxy-url="${PROXY_EXAMPLE}" -->\n`
    : "";
  return `${notes}<script\n${indent(attributes, 2)}\n></script>`;
}

/** Código de uso do widget no framework escolhido. */
export function usageSnippet(framework: Framework, options: SnippetOptions, comments?: SnippetComments): Snippet {
  switch (framework) {
    case "react":
      return { code: reactCode(options, comments), language: "tsx", file: "App.tsx" };
    case "vue":
      return { code: vueCode(options, comments), language: "markup", file: "App.vue" };
    case "angular":
      return { code: angularCode(options, comments), language: "typescript", file: "chat.ts" };
    case "html":
      return { code: htmlCode(options, comments), language: "markup", file: "index.html" };
  }
}

const INSTALL_PACKAGE: InstallStep = {
  label: "install.package",
  code: INSTALL_COMMAND,
  language: "bash",
  file: "terminal",
};

/** O caminho mais curto até o widget no ar, com a chave (de exemplo ou a comprada). */
export function installSteps(framework: Framework, publicKey: string): InstallStep[] {
  const options: SnippetOptions = { publicKey };
  switch (framework) {
    case "react":
      return [
        INSTALL_PACKAGE,
        { label: "install.react.css", code: CSS_IMPORT, language: "tsx", file: "main.tsx" },
        {
          label: "install.react.component",
          code: reactCode(options, undefined, false),
          language: "tsx",
          file: "App.tsx",
        },
      ];
    case "vue":
      return [INSTALL_PACKAGE, { label: "install.vue.component", ...usageSnippet("vue", options) }];
    case "angular":
      return [
        INSTALL_PACKAGE,
        { label: "install.angular.component", ...usageSnippet("angular", options) },
        { label: "install.angular.app", code: ANGULAR_APP_CODE, language: "typescript", file: "app.ts" },
      ];
    case "html":
      return [{ label: "install.html.tag", ...usageSnippet("html", options) }];
  }
}

/**
 * O comando do assistente de instalação (atalho no Playground e no /success). Com a chave comprada,
 * ela já vai no comando (`--key`), e o CLI só pergunta o framework e o idioma.
 */
export function cliCommand(publicKey?: string): string {
  return publicKey ? `${CLI_COMMAND} --key ${publicKey}` : CLI_COMMAND;
}
