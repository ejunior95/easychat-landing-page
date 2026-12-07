/**
 * Trechos de código mostrados na landing: playground (aba Código e passos da instalação) e
 * página de sucesso. Pacote e caminho do CSS seguem o README da lib.
 */

/** Import do CSS do widget: vai uma vez na aplicação (main.tsx ou app/layout.tsx). */
export const CSS_IMPORT = "import '@ejunior95/easy-chat/dist/style.css';";

/** Chave de exemplo no formato real (`EC-` + 24 caracteres), para os trechos de demonstração. */
export const LICENSE_PLACEHOLDER = "EC-XXXXXXXXXXXXXXXXXXXXXXXX";

/**
 * Uso mínimo do componente com a chave de licença. `withCss: false` quando o import do CSS
 * já aparece em outro passo.
 */
export const quickStartSnippet = (licenseKey: string, { withCss = true }: { withCss?: boolean } = {}) =>
  `import { EasyChat } from '@ejunior95/easy-chat';
${withCss ? `${CSS_IMPORT}\n` : ""}
export function App() {
  return (
    <EasyChat
      config={{
        licenseKey: "${licenseKey}",
        systemPrompt: "...",
      }}
    />
  );
}`;
