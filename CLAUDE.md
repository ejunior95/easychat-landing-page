# easychat-landing-page

Site de marketing e vendas do EasyChat (easychat.ia.br): apresenta a lib, roda o widget como demo ao vivo e vende as **assinaturas** (Starter, Pro e Business, com teste grátis de 7 dias) via Stripe. Projeto gerado originalmente pelo Lovable (`lovable-tagger` no dev). Visão geral e contratos entre repos: [../CLAUDE.md](../CLAUDE.md).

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
| `VITE_BASE_URL` | URL da API (repo `easychat-landing-page-back`): `POST /checkout` e `GET /license` |
| `VITE_EASYCHAT_LICENSE` | licença do EasyBot (widget de vendas da própria landing) |
| `VITE_STRIPE_PORTAL_URL` | link do portal do cliente do Stripe; sem ela, os links "Minha assinatura" somem |

Tudo com prefixo `VITE_` vai para o bundle público: nunca coloque segredo aqui. O Price do Stripe não sai mais do front: o back resolve por `plan` + `interval` + `currency` (Price ID nas envs do back ou, sem ele, a lookup key).

## Arquitetura

- [src/App.tsx](src/App.tsx) — providers, rotas, `ScrollToHash` e `MainLayout` (EasyBot no canto). Rotas fora da home são `React.lazy`.
  - `/`, `/about` e `/contact` ficam dentro do `MainLayout` (com EasyBot); `/success` (retorno do Stripe) e `*` ficam fora.
  - `ScrollToHash`: âncoras da home (`/#pricing`) funcionam de qualquer página; sem hash, volta ao topo só quando a página muda.
- **Catálogo em um lugar só:** [src/config/plans.ts](src/config/plans.ts) alimenta o Pricing, o checkout, o `/success` e os system prompts do EasyBot ([src/config/easybot.ts](src/config/easybot.ts)). Cotas e sites espelham `src/licensing/plans.ts` do back; os valores cobrados vivem no Stripe. O JSON-LD do [index.html](index.html) é sincronizado à mão.
- Outras configs em `src/config/`: `env.ts`, `links.ts` (docs, npm, contato, WhatsApp), `brand.ts` (cor da marca em hex para o widget, que não lê `hsl(var(...))`), `snippets.ts` (import do CSS, chave de exemplo e o snippet mínimo de uso, compartilhados pelo Playground e pelo `/success`).
- i18n: dicionários em [src/i18n/en.ts](src/i18n/en.ts) (fonte das chaves) e [src/i18n/pt.ts](src/i18n/pt.ts), expostos por [src/contexts/LanguageContext.tsx](src/contexts/LanguageContext.tsx). Ver `.claude/rules/i18n.md`.
- [src/contexts/ChatContext.tsx](src/contexts/ChatContext.tsx) — `isPlaygroundVisible` esconde o EasyBot quando o playground (`Playground.tsx`) está na tela.
- Seções da home em `src/components/` (Hero, TechStrip, Features, HowItWorks, Playground, UseCases, FAQ, FinalCta, Footer); preços e checkout em `src/components/pricing/`.
- Primitivas visuais em `src/components/landing/`: `Section`, `SectionHeader`, `Reveal` (respeita movimento reduzido), `BrowserFrame`, `CodeWindow` (PrismLight só com `tsx` e `bash`), `CopyCommand`, `PageLayout`, `SkipLink`, `WidgetMock`. Logo SVG em `src/components/brand/Logo.tsx`.
- Demo do hero: `HeroChatDemo` anima o `WidgetMock`, uma réplica estática do widget que usa as classes `ec-*` e as variáveis `--ec-*` da lib (ajustes em `.widget-mock*` no `src/index.css`). Ao atualizar `@ejunior95/easy-chat`, confira se a marcação e o visual ainda batem com o widget real.
- Checkout: `CheckoutDialog` coleta os domínios (`DomainChipsInput`, até o `maxDomains` do plano, validação local em `src/lib/domain.ts`, que espelha o `normalizeDomain` do back) e chama `POST ${VITE_BASE_URL}/checkout`. `Success.tsx` faz polling em `GET /license?session_id=` a cada 2 s (até ~1 min).
- Widget: `@ejunior95/easy-chat` vem do **npm** (não do repo local `../easy-chat`), hoje na **1.4.0** (componente React, sem Shadow DOM), e recebe `key={language}` para remontar ao trocar idioma. O CSS `@ejunior95/easy-chat/dist/style.css` precisa ser importado.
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
- SEO: meta tags, Open Graph e JSON-LD ficam em `index.html`.

## Widget em qualquer framework (Fase 5 do plano, ainda não começou)

A lib passa a sair também como componente Vue, Web Component `<easy-chat>` (Angular, Svelte, HTML) e tag `<script>` via CDN, a partir da 1.5.0 (publicada no npm em 2026-12-17; a landing ainda usa a 1.4.0). Plano completo e estado das fases: `../docs/plano-multi-framework.md` (pasta local do workspace). O que muda aqui, quando a fase começar:
- Depois do publish: atualizar `@ejunior95/easy-chat` no `package.json` e conferir Playground, EasyBot e a demo do hero. O `WidgetMock` não muda (o componente React continua sem Shadow DOM).
- Na 1.5.0 a mensagem inicial acompanha a config até a primeira mensagem do visitante: o `key={language}` pode deixar de ser necessário. Avaliar se, ao trocar de idioma, a conversa deve continuar (sem `key`) ou recomeçar (com `key`).
- `src/config/snippets.ts` e `links.ts`: snippet e comando de instalação por framework (React, Vue, Angular, HTML/`<script>`). A tag `<script>` usa a URL do CDN com versão fixa. Atributos, URL do CDN e entradas estão na tabela de contratos do `../CLAUDE.md`.
- Seletor de framework no Playground (abas Código e Instalação) e no `/success` (com a chave comprada já preenchida).
- `CodeWindow` só registra `tsx` e `bash` no PrismLight: Vue, Angular e HTML pedem também `markup` e `typescript`.
- Textos que hoje dizem só "React": `hero.title`, a resposta do FAQ sobre frameworks, `footer.tagline` e `about.subtitle` (nos dois dicionários), os logos do `TechStrip.tsx` e o `<title>`, as meta tags e o JSON-LD do `index.html`.

## Documentação

Mudou algo de arquitetura, convenção ou contrato? Atualize no mesmo trabalho:
- este `CLAUDE.md` e as regras em `.claude/rules/`;
- o `.github/copilot-instructions.md`, espelho em inglês para o Copilot e outros agentes (o `AGENTS.md` só aponta para estes arquivos);
- o [README.md](README.md) (visão geral, variáveis, deploy) e o [CHANGELOG.md](CHANGELOG.md) (entrada na versão do `package.json`; peça confirmação antes de mudar a versão);
- a tabela de contratos do [../CLAUDE.md](../CLAUDE.md), se mudou algo que o back ou a lib precisam saber.
