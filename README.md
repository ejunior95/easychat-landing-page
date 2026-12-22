# EasyChat — landing page

Site de marketing e vendas do EasyChat: **https://easychat.ia.br**.

- Apresenta o widget [`@ejunior95/easy-chat`](https://www.npmjs.com/package/@ejunior95/easy-chat) e roda ele de verdade: o **EasyBot** (assistente de vendas no canto da tela) e o **Playground** da home, onde o visitante muda cor, tema e idioma e vê o código.
- Vende as assinaturas (Starter, Pro e Business, mensal ou anual, em BRL ou USD, com 7 dias grátis) pelo Stripe, e mostra a licença comprada na página `/success`.
- Hospeda o **painel do cliente** (`/dashboard`): login sem senha, com um código enviado ao e-mail da compra; lá o cliente vê a chave pública, o plano e o uso, troca a chave, edita os sites e ajusta as proteções.

A documentação do widget (instalação em React, Vue, Angular ou tag `<script>`, opções, temas, contrato do backend) fica na [página do pacote no npm](https://www.npmjs.com/package/@ejunior95/easy-chat), não aqui.

## Stack

React 18 + TypeScript + Vite, Tailwind CSS + shadcn/ui, framer-motion, `lucide-react` e `simple-icons`. Deploy na Vercel. O projeto nasceu num template do Lovable (`lovable-tagger` no dev).

## Rodando

```bash
npm install
cp .env.example .env   # e preencha (veja abaixo)
npm run dev            # http://localhost:8080
npm run lint
npm run build          # roda o tsc antes do Vite: chave de i18n faltando quebra o build
npm run preview        # serve o build de produção
```

Não há testes automatizados: depois de uma mudança, rode `npm run lint` e `npm run build`.

## Variáveis de ambiente

Lidas só em [src/config/env.ts](src/config/env.ts). Tudo com `VITE_` vai para o bundle público: **nunca coloque segredo aqui**.

| Variável | Para quê |
| :--- | :--- |
| `VITE_BASE_URL` | URL da API ([easychat-landing-page-back](https://github.com/ejunior95/easychat-landing-page-back)): `POST /checkout`, `GET /license` e o painel do cliente (`/auth/*` e `/account/*`). Produção: `https://api.easychat.ia.br`; Preview/dev: `https://api.desenv.easychat.ia.br` |
| `VITE_EASYCHAT_LICENSE` | Chave pública do EasyBot (licença de demo, com teto diário por IP na API) |
| `VITE_STRIPE_PORTAL_URL` | Link do portal do cliente do Stripe, no rodapé e no `/success`. Vazio = esses links somem (o painel cria a sessão do portal pela API) |

## Deploy (Vercel)

| Ambiente | Branch | URL | API |
| :--- | :--- | :--- | :--- |
| Production | `main` | https://easychat.ia.br | `https://api.easychat.ia.br` (Stripe live) |
| Preview | qualquer outra branch ou PR | URL dinâmica da Vercel | `https://api.desenv.easychat.ia.br` (Stripe test) |

As variáveis são definidas por escopo no painel da Vercel. O [vercel.json](vercel.json) reescreve todas as rotas para o `index.html` (SPA). Merge em `main` = deploy em produção: trabalhe em `develop` ou `feat/*` e abra PR.

## Como funciona

- **Widget:** vem do npm (a versão do `package.json`), não do código local da biblioteca. Uma mudança na lib só aparece aqui depois de publicada e atualizada com `npm install @ejunior95/easy-chat@latest`.
- **Checkout:** o `CheckoutDialog` coleta os domínios do cliente (até o limite do plano) e chama `POST /checkout`, que devolve a URL do Stripe. O Stripe volta para `/success?session_id=…`, que consulta `GET /license` a cada 2 s até a licença aparecer.
- **Painel do cliente:** `/dashboard/login` pede o e-mail da compra e o código de 6 dígitos que a API envia; a sessão é um cookie HttpOnly da API (`__Host-ec_session`). `/dashboard` mostra a chave pública, o plano, o uso do mês, as respostas por dia (gráfico e tabela) e por origem, e permite trocar a chave (na hora ou com 24 h de transição), editar os sites e ligar ou desligar o localhost. Nos previews da Vercel, o login só funciona no Chrome ou no Firefox (o Safari bloqueia o cookie entre sites). Detalhes no [CLAUDE.md](CLAUDE.md), em "Painel do cliente".
- **Catálogo:** planos, cotas e limites de sites ficam em [src/config/plans.ts](src/config/plans.ts) e espelham o back (`src/licensing/plans.ts`). Os valores cobrados vivem no Stripe.
- **Textos:** português e inglês, em [src/i18n/](src/i18n/) (o `en.ts` define as chaves).
- **Demo do hero:** `WidgetMock` é uma réplica estática do widget, com as mesmas classes `ec-*`. Ao atualizar a lib, confira se continua igual ao widget real.
- **Animação do CLI:** a seção "Assistente de instalação" (`CliSection` + `TerminalDemo`) reproduz o `npx @ejunior95/easy-chat@latest init` num terminal, com os textos de [src/config/cliDemo.ts](src/config/cliDemo.ts). Mudou a saída do CLI na lib, atualize esse arquivo.
- **Prévia de links:** a imagem que as redes mostram (`public/og-image.png`) é um print de [brand/og-image.html](brand/og-image.html). O comando para gerar de novo está no topo do arquivo, e as regras, no [CLAUDE.md](CLAUDE.md), em "Prévia de links e ícones".

## Estrutura

```
brand/                 # fonte da imagem das prévias de link (fora do build)
src/
├── App.tsx            # rotas, layout com o EasyBot, rolagem por âncora
├── pages/             # Index (home), About, Contact, Success, Dashboard e DashboardLogin, NotFound
├── components/        # seções da home (Hero, Features, Playground, FAQ…)
│   ├── dashboard/     # cards e diálogos do painel do cliente
│   ├── pricing/       # planos, comparação e checkout
│   ├── landing/       # primitivas: Section, Reveal, CodeWindow, WidgetMock…
│   └── ui/            # componentes gerados pelo shadcn/ui
├── config/            # env, planos, prompts do EasyBot, links, snippets por framework, cor da marca
├── hooks/             # useFramework (framework escolhido nos snippets) e hooks do shadcn
├── i18n/              # dicionários en/pt
├── contexts/          # idioma e visibilidade do playground
└── lib/               # chamadas à API (painel), domínios, formatação, utilitários
```

## Contribuindo

As convenções completas (i18n, shadcn/ui, layout, SEO) estão no [CLAUDE.md](CLAUDE.md) e em [.claude/rules/](.claude/rules/), com uma versão em inglês em [.github/copilot-instructions.md](.github/copilot-instructions.md). O histórico de versões está no [CHANGELOG.md](CHANGELOG.md).

Commits seguem o Conventional Commits (`feat:`, `fix:`, `chore:`…).
