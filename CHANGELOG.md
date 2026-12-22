# Changelog

Versões do `package.json` da landing. Cada versão chega à produção (Vercel) no merge em `main`. Datas no formato AAAA-MM-DD, tiradas do histórico do git. "Widget" é a biblioteca `@ejunior95/easy-chat`, que tem o próprio CHANGELOG.

## 1.4.0 (2026-12-22)

### Novo
- Código e instalação para **React, Vue, Angular e HTML** (tag `<script>`), com o widget 1.5.0 ou mais novo: seletor de framework no Playground (abas Código e Instalação) e no `/success`, que já traz a chave comprada. O framework escolhido fica salvo no navegador e vale nas duas páginas.
- A tag `<script>` aponta para o jsDelivr com a versão fixa que a landing usa, lida do `node_modules` no build (`__EASYCHAT_VERSION__` no `vite.config.ts`).

### Mudou
- Widget 1.6.0 (o CLI de instalação; o widget em si é igual ao da 1.5.0). Desde a 1.5.0, sem o `react-markdown`, que a lib deixou de usar, o bundle principal caiu de 275 para 255 KB (gzip).
- Trocar o idioma não remonta mais o EasyBot nem o widget do Playground (saiu o `key={language}`): a mensagem inicial acompanha o idioma até o visitante escrever, e a conversa não se perde.
- Textos (hero, como funciona, FAQ, preços, rodapé, sobre), faixa de tecnologias (Vue, Nuxt, Angular, Svelte, HTML, WordPress), SEO (`<title>`, meta tags, JSON-LD, manifest) e prompts do EasyBot falam de qualquer site, não só de React.
- O card "Travada no seu domínio" diz o que a licença faz de verdade: responde nos sites cadastrados e no localhost, e é bloqueada em outro site. Antes prometia que uma chave copiada não servia em nenhum outro lugar.
- Ícones em PNG e `favicon.ico` com o logo atual (ainda eram os do logo antigo). O `apple-touch-icon.png` não tem mais transparência, que o iOS pinta de preto.

### Prévia de links
- Imagem nova (`public/og-image.png`), na identidade atual e sem o "para React": a frase do hero, os logos dos frameworks e o widget. A mensagem cabe no quadrado central, então continua legível nos apps que cortam a imagem. A fonte é `brand/og-image.html`.
- Tags com medidas, tipo e texto alternativo da imagem (`og:image:width`, `og:image:height`, `og:image:type`, `og:image:alt`, `twitter:image:alt`): com as medidas, o Facebook mostra a imagem já no primeiro compartilhamento. `max-image-preview:large` libera a imagem grande no Google.
- `/og-image.jpg` redireciona para a imagem nova.

### Corrigido
- O widget do Playground ficava transparente fora da seção dele, mas clicável: no celular, um toque no canto inferior esquerdo da home abria um chat invisível em tela cheia e travava a página.

### Assistente de instalação (widget 1.6.0)
- Seção nova "Assistente de instalação", depois de "Como funciona": o comando `npx @ejunior95/easy-chat@latest init` e uma animação do CLI num terminal (em código, não GIF), que alterna projetos Next.js, Nuxt e Angular. Pausa fora da tela e, com movimento reduzido, mostra o resultado pronto.
- Atalho com o comando antes dos passos de instalação, no Playground e no `/success` (lá já com `--key` e a chave comprada).
- O hero mostra o comando do CLI no lugar do `npm i`; "Como funciona" e os prompts do EasyBot citam o CLI.
- `CopyCommand` quebra o comando em telas estreitas em vez de vazar da tela.

### Chave pública (Fase 0 da iniciativa de segurança)
- A chave `EC-…` passa a se chamar **chave pública** no `/success`, no checkout, no Playground, nos passos de instalação e em "Como funciona". O `/success` explica que ela fica visível no código do site, e tudo bem: só responde nos domínios cadastrados.
- Pergunta nova no FAQ: "A chave aparece no código do meu site. É seguro?" (chave pública, domínios, cota de testes no localhost, limite diário por visitante, alerta de uso e o aviso de não pôr segredos no prompt).
- Corrigidos os textos que se contradiziam: o card "IA incluída" e o valor "Privacidade e segurança" do Sobre diziam que não havia chave no navegador ou que as chaves ficavam no servidor. Agora dizem que quem fica no servidor é a chave da IA.
- O card "Travada no seu domínio", o FAQ de sites e o `/success` citam a cota de testes à parte do localhost; o FAQ da cota cita os alertas por e-mail a 80% e 100%.
- Prompts do EasyBot com a seção "Segurança da chave" (~5.000 caracteres cada; o back aceita 8.000).
- Os textos dependem das proteções do back (cota do localhost, teto diário por IP, alertas): o merge em `main` vem depois do deploy delas em produção.

### Painel do cliente (Fase 1 da iniciativa de segurança)
- **Login sem senha** em `/dashboard/login`: o cliente informa o e-mail da compra e digita o código de 6 dígitos que chega por e-mail. O link do e-mail já preenche o código, mas a entrada espera o clique (um antivírus que abre links não gasta o código). Sem pista de quem é cliente: a tela é a mesma exista ou não licença com o e-mail.
  - O campo aceita colar o código como vem no e-mail (`123 456`, com espaço); antes do primeiro teste no dev, o Ctrl+V não fazia nada.
  - Se o navegador recusar o cookie da sessão, o login avisa e pede para liberar os cookies, em vez de voltar calado para a tela do e-mail.
- **Painel** em `/dashboard`: chave pública (copiar e trocar, na hora ou com 24 h de transição), plano e assinatura ("Gerenciar assinatura" abre o portal do Stripe), uso do mês nos sites e no localhost (aviso a 80% e no limite), respostas por dia nos últimos 30 dias (gráfico empilhado, com a tabela equivalente), de onde vêm as respostas, edição dos sites, liga/desliga do localhost, teto diário por visitante e as últimas alterações. Quem tem mais de uma licença no mesmo e-mail escolhe qual ver.
- Links para o painel: "Minha conta" no cabeçalho (antes abria o portal do Stripe), "Painel do cliente" no rodapé e uma seção no `/success`. FAQ (sites e chave pública) e prompts do EasyBot explicam o painel.
- As rotas do painel ficam fora dos buscadores (`X-Robots-Tag: noindex` no `vercel.json`) e fora do sitemap.
- Cores novas para gráficos e avisos (`--chart-sites`, `--chart-local`, `--warning`), validadas para contraste e daltonismo no fundo escuro.
- Depende das rotas `/auth` e `/account` do back: o merge em `main` vem depois do deploy delas em produção. Nos previews, o login exige `SESSION_COOKIE_SAMESITE=none` no Railway dev e não funciona no Safari.

### `publicKey` no lugar de `licenseKey` (widget 1.7.0)
- Todo código mostrado ao cliente usa o nome novo da opção: Playground (abas Código e Instalação), `/success`, a demo do card de IA em "Recursos" e os prompts do EasyBot (`data-public-key` na tag `<script>`). O EasyBot também passa a usar `publicKey`.
- A animação do CLI e a legenda dela dizem "chave pública", como o CLI desde a 1.6.2.
- Exige o widget 1.7.0: o tipo dos trechos (`SnippetOptions`) sai do `EasyChatConfig` da lib, então com uma versão anterior o build falha. Antes do merge em `main`, `npm install @ejunior95/easy-chat@1.7.0` (o que também move a tag `<script>` para a versão nova).

## 1.3.0 (2026-12-14)

### Mudou
- Widget 1.4.0: no rodapé do chat, "EasyChat" vira link para https://easychat.ia.br, e em português o texto passa a ser "Oferecido por EasyChat".
- O EasyBot não mostra esse link (`disableBrandLink`, flag interna da lib), porque o visitante já está no site.
- A demo do hero acompanha o texto novo: "Oferecido por EasyChat" em português.

## 1.2.2 (2026-12-07)

### Novo
- Playground com os passos de instalação e o código pronto para copiar. Os trechos ficam em `src/config/snippets.ts` e são os mesmos da página `/success`, que mostra o código já com a chave comprada.
- Demo do hero com o `WidgetMock`, uma réplica estática do widget.
- Faixa de tecnologias agrupada, com os logos.

### Mudou
- Tamanhos de texto e espaçamentos responsivos nas seções, nos cards de plano e na tabela de comparação.
- `container` com largura máxima própria em cada seção (configuração do Tailwind).
- Textos revisados.

## 1.2.1 (2026-12-04)

### Mudou
- O EasyBot só fala do EasyChat (produto, instalação, planos, cobrança, suporte): recusa qualquer outro assunto em uma frase e responde em no máximo uns 3 parágrafos curtos. O subtítulo dele em português passou a ser "Online".

### Corrigido
- No mobile, a navbar cobria o botão de fechar do widget do Playground em tela cheia. O widget agora é renderizado num portal no `body`.

## 1.2.0 (2026-12-03)

### Novo
- **Redesign** "dev-first" escuro (Geist, ciano → violeta), com logo em SVG.
- Home nova: hero com demo animada, recursos, como funciona, Playground, casos de uso, preços, FAQ e CTA final.
- **Venda por assinatura:** planos Starter, Pro e Business, mensal ou anual, em BRL ou USD, com 7 dias grátis. O checkout aceita vários domínios e usa o contrato novo do `POST /checkout`. O formulário antigo (FormAI) saiu.
- `/success` com plano, trial ou renovação, domínios e o snippet com a chave.
- Catálogo único em `src/config/plans.ts`, que também gera os prompts do EasyBot.

### Mudou
- Textos em `src/i18n` tipados: chave faltando quebra o build.
- Páginas internas carregadas sob demanda (`React.lazy`), âncoras que funcionam entre páginas, skip link, SEO e JSON-LD com as três ofertas. O build passa a rodar o `tsc`.
- Widget 1.3.0 (avisos de assinatura inativa e de cota esgotada).

## 1.1.1 (2026-12-03)

### Corrigido
- Validação de domínio no formulário de compra.

## 1.1.0 (2026-12-02)

### Mudou
- Os textos deixam de citar ChatGPT/OpenAI: o provedor de IA pode mudar sem mexer no marketing.
- FAQ corrigido: a licença já inclui o proxy oficial, sem chave de IA própria. Proxy próprio via `api.proxyUrl` continua possível.
- O exemplo de código usa `licenseKey` no lugar do `useProxy` (descontinuado).
- Widget 1.2.0 (streaming e redesign do chat).

### Corrigido
- O launcher do EasyBot não fica clicável enquanto o Playground está aberto.

## 1.0.3 (2026-12-02)

### Corrigido
- Erros do checkout tratados e traduzidos.
- A página `/success` desiste de esperar a licença depois de ~1 minuto (antes tentava para sempre) e para de consultar a API quando o visitante sai da página.

## 1.0.0 a 1.0.2 (2025-11-22 a 2025-12-16)

- Primeira versão, a partir de um template Vite + shadcn/ui: navegação com seletor de idioma, FAQ, Sobre, Contato, exemplo de código com configuração ao vivo, Vercel Analytics e SEO.
- Checkout do Stripe com trava de domínio e página `/success` (2025-12-01).
- Rewrites da Vercel para a SPA (2025-12-13) e instruções para agentes de IA (2025-12-16).
