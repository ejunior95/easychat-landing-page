export const DOCS_URL = "https://www.npmjs.com/package/@ejunior95/easy-chat";
export const NPM_URL = DOCS_URL;
export const CONTACT_EMAIL = "contato@easychat.ia.br";
export const WHATSAPP_URL = "https://wa.me/5515988309658";
export const WHATSAPP_LABEL = "+55 (15) 98830-9658";
export const INSTALL_COMMAND = "npm i @ejunior95/easy-chat";

/**
 * Tag <script> do widget (jsDelivr) com versão fixa: a mesma que a landing usa e testou, lida do
 * node_modules no build (vite.config.ts). Uma versão nova só chega ao site do cliente quando ele
 * trocar a URL, como recomenda o README da lib.
 */
export const CDN_URL = `https://cdn.jsdelivr.net/npm/@ejunior95/easy-chat@${__EASYCHAT_VERSION__}`;
