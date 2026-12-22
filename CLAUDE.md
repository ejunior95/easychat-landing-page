# easychat-landing-page

Site de marketing e vendas do EasyChat (easychat.ia.br): apresenta a lib, roda o widget como demo ao vivo, vende as **assinaturas** (Starter, Pro e Business, com teste grátis de 7 dias) via Stripe e hospeda o **painel do cliente** (`/dashboard`). Projeto gerado originalmente pelo Lovable (`lovable-tagger` no dev). Visão geral e contratos entre repos: [../CLAUDE.md](../CLAUDE.md).

## Comandos

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # tsc (tsconfig.app.json) + build de produção do Vite
npm run lint       # ESLint
```

- Não há testes. **Verificação após mudanças: `npm run lint` e `npm run build`.** O `build` roda o `tsc` antes do Vite: chave de i18n faltando ou com erro de digitação bloqueia o deploy.
- O TypeScript é **não-strict** (`strict: false`, `strictNullChecks: false`, `noImplicitAny: false`). Não afrouxe mais; código novo deve ser tipado como se fosse strict (sem `any`, sem `@ts-ignore`).
- Deploy na Vercel: **Production** = `main` (https://easychat.ia.br); **Preview** = qualquer outra branch/PR, com URL dinâmica, servindo de ambiente de dev. As variáveis `VITE_*` são definidas por escopo na Vercel: Production → API prod; Preview → API dev do Railway. `vercel.json` reescreve todas as rotas para `index.html` (SPA).

## Variáveis de ambiente

Lidas só em [src/config/env.ts](src/config/env.ts); nomes em [.env.example](.env.example).

| Variável | Para quê |
| :--- | :--- |
| `VITE_BASE_URL` | URL da API (repo `easychat-landing-page-back`): `POST /checkout`, `GET /license` e o painel do cliente (`/auth/*` e `/account/*`, com cookie) |
| `VITE_EASYCHAT_LICENSE` | chave pública do EasyBot (widget de vendas da própria landing) |
| `VITE_STRIPE_PORTAL_URL` | link do portal do cliente do Stripe, no rodapé e no `/success` (no painel, só se a sessão do portal falhar); sem ela, esses links somem |

Tudo com prefixo `VITE_` vai para o bundle público: nunca coloque segredo aqui. O Price do Stripe não sai mais do front: o back resolve por `plan` + `interval` + `currency` (Price ID nas envs do back ou, sem ele, a lookup key).

## Arquitetura

- [src/App.tsx](src/App.tsx) — providers, rotas, `ScrollToHash` e `MainLayout` (EasyBot no canto). Rotas fora da home são `React.lazy`.
  - `/`, `/about` e `/contact` ficam dentro do `MainLayout` (com EasyBot); `/success` (retorno do Stripe), `/dashboard/login` e `/dashboard` (painel do cliente, com casca própria) e `*` ficam fora.
  - `ScrollToHash`: âncoras da home (`/#pricing`) funcionam de qualquer página; sem hash, volta ao topo só quando a página muda.
- **Catálogo em um lugar só:** [src/config/plans.ts](src/config/plans.ts) alimenta o Pricing, o checkout, o `/success` e os system prompts do EasyBot ([src/config/easybot.ts](src/config/easybot.ts)). Cotas e sites espelham `src/licensing/plans.ts` do back; os valores cobrados vivem no Stripe. O JSON-LD do [index.html](index.html) é sincronizado à mão.
- Outras configs em `src/config/`: `env.ts`, `links.ts` (docs, npm, contato, WhatsApp, comando de instalação, `CLI_COMMAND`, `CDN_URL`, a tag `<script>` com versão fixa, e `DASHBOARD_URL`, o endereço completo do painel para os prompts do EasyBot), `cliDemo.ts` (roteiro da animação do CLI; ver "Assistente de instalação" abaixo), `brand.ts` (cor da marca em hex para o widget, que não lê `hsl(var(...))`), `snippets.ts` (código de uso e passos de instalação por framework, compartilhados pelo Playground e pelo `/success`; ver "Widget em qualquer framework" abaixo).
- i18n: dicionários em [src/i18n/en.ts](src/i18n/en.ts) (fonte das chaves) e [src/i18n/pt.ts](src/i18n/pt.ts), expostos por [src/contexts/LanguageContext.tsx](src/contexts/LanguageContext.tsx). Ver `.claude/rules/i18n.md`.
- [src/contexts/ChatContext.tsx](src/contexts/ChatContext.tsx) — `isPlaygroundVisible` esconde o EasyBot quando o playground (`Playground.tsx`) está na tela; fora dela, quem some é o widget do playground. Esconda um widget sempre com `invisible`, nunca só com opacidade: o launcher da lib tem `pointer-events: auto` e continua clicável transparente (no celular, abria uma folha invisível que travava a página).
- Seções da home em `src/components/` (Hero, TechStrip, Features, HowItWorks, CliSection, Playground, UseCases, FAQ, FinalCta, Footer); preços e checkout em `src/components/pricing/`.
- Primitivas visuais em `src/components/landing/`: `Section`, `SectionHeader`, `Reveal` (respeita movimento reduzido), `BrowserFrame`, `CodeWindow` (PrismLight só com `markup`, `tsx`, `typescript` e `bash`, no tipo `CodeLanguage`; o `markup` é registrado primeiro para o Prism realçar o `<script>` do SFC do Vue), `CopyCommand`, `FrameworkPicker` e `InstallSteps` (seletor de framework e passos numerados, no Playground e no `/success`), `CliShortcut` (atalho do CLI antes desses passos), `TerminalFrame` (moldura de terminal), `PageLayout`, `SkipLink`, `WidgetMock`. Em `src/components/brand/`: `Logo.tsx` (logo SVG) e `BrandIcon.tsx` (logo de tecnologia do simple-icons em `currentColor`).
- Hooks em `src/hooks/`: `useFramework` (framework escolhido no seletor, salvo no `localStorage`); `use-mobile` e `use-toast` vieram do shadcn.
- Demo do hero: `HeroChatDemo` anima o `WidgetMock`, uma réplica estática do widget que usa as classes `ec-*` e as variáveis `--ec-*` da lib (ajustes em `.widget-mock*` no `src/index.css`). Ao atualizar `@ejunior95/easy-chat`, confira se a marcação e o visual ainda batem com o widget real.
- Checkout: `CheckoutDialog` coleta os domínios (`DomainChipsInput`, até o `maxDomains` do plano, validação local em `src/lib/domain.ts`, que espelha o `normalizeDomain` do back) e chama `POST ${VITE_BASE_URL}/checkout`. `Success.tsx` faz polling em `GET /license?session_id=` a cada 2 s (até ~1 min).
- Widget: `@ejunior95/easy-chat` vem do **npm** (não do repo local `../easy-chat`), hoje na **1.6.0**. A branch `feat/chave-publica` usa a opção `publicKey` e só compila com a 1.7.0 (ver "Termos da chave"). A landing usa o componente React (sem Shadow DOM), cujo CSS `@ejunior95/easy-chat/dist/style.css` precisa ser importado. EasyBot e Playground **não** recebem `key`: desde a 1.5.0 a mensagem inicial acompanha a config até a primeira mensagem do visitante, e trocar o idioma no meio da conversa não a apaga.
- Flags **internas e não tipadas** da lib, passadas no `config` com cast: `isPlayground: true` (Playground: respostas simuladas, sem rede) e `disableBrandLink: true` (EasyBot: o rodapé do chat não linka para o próprio site). Não são API pública: ao atualizar a lib, confira se continuam existindo (estão no `CLAUDE.md` da lib e na tabela de contratos do workspace).
- Toasts: Sonner (`@/components/ui/sonner`), no topo central para não cobrir o launcher do EasyBot.
- `src/components/ui/` — componentes shadcn/ui gerados (ver regra em `.claude/rules/shadcn-ui.md`).

## Convenções

- Imports com alias `@/` → `src/` (`@/components/ui/button`, `@/lib/utils`).
- Classes condicionais com `cn()` de `@/lib/utils`. Cores via tokens do tema (`bg-primary`, `text-muted-foreground`, `text-violet`, `text-success`…) definidos como HSL em `src/index.css`; nada de hex hardcoded em classes. Gradiente da marca: `bg-gradient-brand` / `.text-gradient`.
- Visual "dev-first escuro": fundo zinc, primária ciano, acento violeta, fontes Geist e Geist Mono (`@fontsource-variable/*`, importadas em `main.tsx`).
- Animações com `framer-motion` via `<Reveal>` (já respeita `prefers-reduced-motion`); ícones com `lucide-react`.
- Mobile first: todo componente precisa funcionar em telas pequenas (`sm:`/`md:`/`lg:`). Itens de grid com conteúdo largo (código) precisam de `min-w-0`.
- Todo `container` leva o próprio `max-w-*` (`container max-w-6xl`). Sem ele, o `.container` fica com a largura do breakpoint (640px no `sm`, 1024px no `lg`). O padding lateral cresce no `sm` e no `lg` ([tailwind.config.ts](tailwind.config.ts)).
- Nova página: criar em `src/pages/` usando `PageLayout`, registrar a rota (lazy) em `App.tsx`, adicionar link em `Navigation.tsx`/`Footer.tsx` e, se pública, no `public/sitemap.xml`.
- SEO: meta tags, Open Graph e JSON-LD ficam em `index.html` (a imagem e os ícones, em "Prévia de links e ícones" abaixo).
- Termos da chave: a `EC-…` é a **chave pública** (EN *public key*). Ela fica no código do site por desenho e só responde nos domínios da licença. A que fica no servidor é a **chave da IA**. Não escreva "sem chaves no navegador" nem trate a chave pública como segredo. No código, a opção é `publicKey` (`data-public-key` na tag `<script>`, `public-key` no `<easy-chat>`), desde a lib 1.7.0: o nome antigo, `licenseKey`, não aparece em snippet, prompt, demo nem no `App.tsx`. O `SnippetOptions` pega o `publicKey` do tipo da lib de propósito, para o build falhar com uma versão sem a opção. Plano da iniciativa: `../docs/plano-seguranca.md`.

## Widget em qualquer framework (Fase 5 do plano)

Desde a 1.5.0 a lib sai também como componente Vue, Web Component `<easy-chat>` (Angular, Svelte, HTML) e tag `<script>` via CDN, e a landing mostra o código de cada um. Plano e estado das fases: `../docs/plano-multi-framework.md` (pasta local do workspace).
- [src/config/snippets.ts](src/config/snippets.ts): `usageSnippet(framework, opções, comentários?)` gera a aba Código do Playground (com as opções escolhidas) e `installSteps(framework, chave)` gera a aba Instalação e o `/success` (com a chave de exemplo ou a comprada), sempre com `publicKey` / `data-public-key`. Seguem os exemplos do README da lib: **mudou atributo, entrada ou opção na lib, atualize aqui**.
- Frameworks: React (`App.tsx` + import do CSS), Vue (`App.vue`, entrada `/vue`, sem CSS), Angular (`chat.ts` com `CUSTOM_ELEMENTS_SCHEMA` + `app.ts`, com os nomes do Angular CLI v20+, como no exemplo da lib) e HTML (`<script>` com `data-*`; o título é `data-chat-title`).
- Strings JS saem entre aspas simples, como no README da lib (a partir do `JSON.stringify`, com `<` → `\u003c` para não fechar o `<script>` do SFC), e valores de atributo HTML saem com escape. Opção vazia não entra no código.
- A tag `<script>` usa `CDN_URL` ([src/config/links.ts](src/config/links.ts)) com a versão **fixa** que a landing instalou: o [vite.config.ts](vite.config.ts) lê `node_modules/@ejunior95/easy-chat/package.json` e define `__EASYCHAT_VERSION__` (declarado em `src/vite-env.d.ts`). Atualizou a lib, a URL acompanha no próximo build.
- O framework escolhido fica no `localStorage` (`easychat-framework`, via `useFramework`): quem escolhe Vue no Playground vê Vue no `/success` ao voltar do Stripe.
- Os prompts do EasyBot ([src/config/easybot.ts](src/config/easybot.ts)) explicam a instalação pelo CLI (`CLI_COMMAND`), por framework e pela tag (com `INSTALL_COMMAND`, `CSS_IMPORT` e `CDN_URL`). Hoje têm ~5.000 caracteres; o back aceita até 8.000 (`maxSystemPromptChars`).

## Assistente de instalação (CLI, Fase 4 do plano)

A lib 1.6.0 traz o comando `npx @ejunior95/easy-chat@latest init` (`CLI_COMMAND` em [src/config/links.ts](src/config/links.ts); o `@latest` é de propósito: sem ele, num projeto com a 1.5.0 instalada, o `npx` roda a cópia local, que não tem o comando). A 1.6.0 saiu no npm em 2026-12-19 e a seção está em produção desde 2026-12-20. Ao mudar algo aqui que dependa de uma versão nova da lib, atualize a dependência **antes** do merge em `main`: o cabeçalho do terminal e a tag `<script>` mostram a versão instalada.
- [src/components/CliSection.tsx](src/components/CliSection.tsx): seção da home logo depois de "Como funciona", com o comando e a animação.
- [src/components/TerminalDemo.tsx](src/components/TerminalDemo.tsx): anima o CLI num terminal (mesmo padrão do `HeroChatDemo`: roteiro com `sleep`, pausa fora da tela, resultado pronto com movimento reduzido, cena `aria-hidden` e legenda `sr-only`). Cada volta mostra um projeto (Next.js, Nuxt, Angular); quando a saída passa da altura, rola como um terminal, com degradê no topo. Escolhemos animação em código, não GIF: fica nítida, leve, traduzida e respeita o movimento reduzido.
- [src/config/cliDemo.ts](src/config/cliDemo.ts): textos e projetos da animação, copiados de `easy-chat/src/cli/messages.ts` e dos caminhos que o CLI gera. **Mudou um texto, opção ou caminho no CLI, atualize aqui.** São conteúdo do produto, por isso ficam fora do i18n (como os snippets). A versão no cabeçalho é `__EASYCHAT_VERSION__`.
- `CliShortcut`: o comando antes dos passos manuais, na aba Instalação do Playground e no `/success` (lá com `--key` e a chave comprada, via `cliCommand()` de `snippets.ts`). Não aparece para HTML, que não tem o que instalar.
- O hero também mostra `CLI_COMMAND` (antes era o `npm i`).

## Painel do cliente (Fase 1 do plano de segurança)

Área logada onde o cliente vê a chave pública, o plano, o uso do mês, as respostas por dia e por origem, troca a chave, edita os sites e ajusta as proteções. A API é a do back (`src/auth/` e `src/account/`); regras de segurança lá, em `.claude/rules/painel-cliente.md`, e aqui em [.claude/rules/painel-cliente.md](.claude/rules/painel-cliente.md). Plano: `../docs/plano-seguranca.md`.
- **Rotas:** `/dashboard/login` ([src/pages/DashboardLogin.tsx](src/pages/DashboardLogin.tsx)): e-mail da compra → código de 6 dígitos (`InputOTP`), sem senha. O link do e-mail traz `#email=…&code=…`: preenche o código, mas não entra sozinho (um antivírus que abre links não gasta o código), e o fragmento sai do histórico na hora. O campo aceita colar o código com espaço ou hífen (`123 456`; o e-mail separa os grupos só no visual, e copiar leva `123456`): o `pasteTransformer` deixa só os dígitos, e o código inteiro colado substitui o que já estava digitado. Depois do `POST /auth/verify`, o login confere a sessão (`GET /auth/session`) antes de abrir o painel: se o navegador recusou o cookie, mostra `dashboard.login.error.cookie` em vez de voltar calado para a tela do e-mail. `/dashboard` ([src/pages/Dashboard.tsx](src/pages/Dashboard.tsx)): sem sessão, vai para o login; com mais de uma licença no e-mail, um seletor escolhe qual ver.
- **API:** [src/lib/api.ts](src/lib/api.ts) (`apiRequest`, sempre com `credentials: "include"`; toda chamada que muda algo vai com corpo JSON, mesmo vazio, porque o back exige `Content-Type: application/json` contra CSRF; `ApiError` com `status` e `code`) e [src/lib/account.ts](src/lib/account.ts) (tipos e chamadas, iguais aos do back em `src/account/account.service.ts`: mudou lá, mude aqui).
- **Sessão:** cookie `__Host-ec_session`, HttpOnly, criado e apagado só pela API (o JavaScript nunca vê o token). Um 401 em qualquer chamada leva ao login com `state.expired` (`useAccountError` em `src/components/dashboard/errors.ts`, que também traduz os `code` do back em chaves de i18n). Em produção, `easychat.ia.br` e `api.easychat.ia.br` são o mesmo site e o cookie vai com `SameSite=Lax`. Nos previews da Vercel, o back dev precisa de `SESSION_COOKIE_SAMESITE=none`, e o Safari bloqueia esse cookie: teste os previews no Chrome ou no Firefox.
- **Componentes** em `src/components/dashboard/`: `DashboardShell` (cabeçalho com e-mail, idioma e sair, sem o EasyBot), `DashboardCard`/`DashboardNotice`, `KeyCard` + `RotateKeyDialog` (troca com 24 h de transição, o padrão, ou na hora), `PlanCard` ("Gerenciar assinatura": sessão do portal do Stripe criada no servidor), `UsageCard` (medidores de sites e localhost), `ActivityCard` (gráfico de 30 dias e a tabela equivalente), `OriginsCard`, `EventsCard`, `SitesCard` (reaproveita o `DomainChipsInput` do checkout) e `ProtectionsCard` (localhost e teto diário por visitante).
- **Gráficos** (`recharts`, via `ChartContainer` do shadcn): barras empilhadas de no máximo 24 px, ponta de cima arredondada e um vão de 2 px entre os segmentos, legenda com totais, tooltip e um botão que troca o gráfico pela tabela. Cores: `--chart-sites` (#0aa5c0) e `--chart-local` (#9367e9), validadas contra o fundo do card (contraste e daltonismo). O ciano da marca é claro demais para preencher barras no fundo escuro. Os medidores avisam a 80% (`--warning`) e no limite (`--destructive`), sempre com ícone e texto, nunca só pela cor.
- **Fora dos buscadores:** o [vercel.json](vercel.json) manda `X-Robots-Tag: noindex, nofollow` em `/dashboard*` (vale para robôs que não rodam JavaScript) e o `DashboardShell` troca a meta `robots` enquanto está na tela. O `robots.txt` não bloqueia de propósito: bloqueado, o Google não leria o `noindex` e poderia listar a URL, que tem link em todas as páginas. Fora do `sitemap.xml`.
- **Links para o painel:** "Minha conta" no cabeçalho, "Painel do cliente" no rodapé, uma seção no `/success`, os e-mails do back (licença, alerta de uso) e os prompts do EasyBot.
- **Conferir localmente:** contra a API dev, o login precisa de `SESSION_COOKIE_SAMESITE=none` no Railway dev e da origem local no `CORS_ORIGINS` de lá (no Chrome ou no Firefox). Para ver as telas sem API, sirva um build com `VITE_BASE_URL=http://localhost:4173/__api` e responda as chamadas com dados de mentira via CDP (`Fetch.fulfillRequest`), como em `../docs/ambiente-local.md`.

## Prévia de links e ícones

O que aparece quando alguém compartilha o site (WhatsApp, LinkedIn, Slack, X, iMessage…). Os robôs não rodam JavaScript: leem o `index.html` como está, igual em todas as rotas e **em inglês**, então a imagem também é em inglês.
- **Imagem:** `public/og-image.png` (1200 × 630) é um print de [brand/og-image.html](brand/og-image.html), página que só existe no `npm run dev` e usa os tokens do site, o CSS real do widget e os logos do simple-icons. Para gerar de novo, com o `npm run dev` aberto (na primeira vez, antes: `npx playwright@latest install chromium`):
  ```bash
  npx playwright@latest screenshot --viewport-size=1200,630 --wait-for-timeout=1000 http://localhost:8080/brand/og-image.html public/og-image.png
  ```
- **Trocou a imagem? Aumente o `?v=`** no `og:image` e no `twitter:image` do `index.html`: as redes guardam a imagem pela URL. Depois do deploy, peça uma leitura nova no [Sharing Debugger](https://developers.facebook.com/tools/debug/) (Facebook, Messenger, Instagram) e no [Post Inspector](https://www.linkedin.com/post-inspector/) (LinkedIn). O WhatsApp lê o link no aparelho de quem envia: para testar na hora, mande o endereço com um parâmetro novo (`/?teste=1`).
- **Regras da arte:** logo, frase e tecnologias dentro do quadrado central de 630 px (vários apps cortam em quadrado); nada importante no canto inferior esquerdo (o X escreve por cima); até 300 KB (a Meta pede menos de 600 KB para o WhatsApp). Mudou o `hero.title` ou a lista de frameworks, refaça a imagem e o `og:image:alt`.
- O endereço antigo, `/og-image.jpg`, redireciona para a nova (`vercel.json`). Sem isso, o rewrite da SPA devolveria HTML no lugar da imagem em links já compartilhados.
- **Ícones:** todos saem do `public/favicon.svg` (a marca do `Logo.tsx`), mas os PNG e o `.ico` não mudam sozinhos: mudou o logo, gere todos de novo. O Slack, o Notion e o Google mostram o `favicon.ico` ou o `apple-touch-icon.png` ao lado do link. O `apple-touch-icon.png` é quadrado e sem transparência: o iOS recorta os cantos e pinta o transparente de preto.

## Documentação

Mudou algo de arquitetura, convenção ou contrato? Atualize no mesmo trabalho:
- este `CLAUDE.md` e as regras em `.claude/rules/`;
- o `.github/copilot-instructions.md`, espelho em inglês para o Copilot e outros agentes (o `AGENTS.md` só aponta para estes arquivos);
- o [README.md](README.md) (visão geral, variáveis, deploy) e o [CHANGELOG.md](CHANGELOG.md) (entrada na versão do `package.json`; peça confirmação antes de mudar a versão);
- a tabela de contratos do [../CLAUDE.md](../CLAUDE.md), se mudou algo que o back ou a lib precisam saber.
