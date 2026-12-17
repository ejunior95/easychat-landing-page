/// <reference types="vite/client" />

/** Versão de `@ejunior95/easy-chat` instalada (definida no vite.config.ts). */
declare const __EASYCHAT_VERSION__: string;

interface ImportMetaEnv {
  /** URL da API (repo easychat-landing-page-back), sem barra final. */
  readonly VITE_BASE_URL?: string;
  /** Licença do EasyBot (widget de vendas da própria landing). */
  readonly VITE_EASYCHAT_LICENSE?: string;
  /** Link de login do portal do cliente do Stripe ("Minha assinatura"). */
  readonly VITE_STRIPE_PORTAL_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
