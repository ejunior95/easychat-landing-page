# easychat-landing-page

Site de marketing e vendas do EasyChat (easychat.ia.br): apresenta a lib, roda o widget como demo ao vivo e vende a licença vitalícia via Stripe. Projeto gerado originalmente pelo Lovable (`lovable-tagger` no dev). Visão geral e contratos entre repos: [../CLAUDE.md](../CLAUDE.md).

## Comandos

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # build de produção (Vite; NÃO roda tsc)
npm run lint       # ESLint
```

- Não há testes. **Verificação após mudanças: `npm run lint` e `npm run build`.** Para checar tipos explicitamente: `npx tsc -p tsconfig.app.json --noEmit`.
- O TypeScript é **não-strict** (`strict: false`, `strictNullChecks: false`, `noImplicitAny: false`); o build passa com erros de tipo que o editor não acusa. Não afrouxe mais; código novo deve ser tipado como se fosse strict.
- Deploy na Vercel: **Production** = `main` (https://easychat.ia.br); **Preview** = qualquer outra branch/PR, com URL dinâmica, servindo de ambiente de dev. As variáveis `VITE_*` são definidas por escopo na Vercel: Production → API prod + Stripe live; Preview → API dev do Railway + Price IDs de test. `vercel.json` reescreve todas as rotas para `index.html` (SPA).

## Variáveis de ambiente (`import.meta.env`)

Não existe `.env.example` neste repo. Variáveis usadas:

| Variável | Onde | Para quê |
| :--- | :--- | :--- |
| `VITE_EASYCHAT_LICENSE` | `src/App.tsx` | licença do widget de demo |
| `VITE_BASE_URL` | `Pricing.tsx`, `Success.tsx` | URL da API (repo `easychat-landing-page-back`) |
| `VITE_PRICE_ID_BRL` / `VITE_PRICE_ID_USD` | `Pricing.tsx` | Price IDs do Stripe, escolhidos pelo idioma |

Tudo com prefixo `VITE_` vai para o bundle público: nunca coloque segredo aqui.

## Arquitetura

- [src/App.tsx](src/App.tsx) — providers (React Query, Tooltip, `ChatProvider`, `LanguageProvider`), rotas e `MainLayout`. Contém os **system prompts de vendas do EasyBot (PT e EN)**, que trazem preços e benefícios; ao mudar preço/plano, atualize os dois prompts e `Pricing.tsx`/textos de i18n juntos.
- Rotas: `/`, `/about` e `/contact` ficam dentro do `MainLayout` (com widget); `/success` (retorno do Stripe) e `*` ficam fora.
- [src/contexts/LanguageContext.tsx](src/contexts/LanguageContext.tsx) — i18n caseiro: dicionário `translations` com chaves `secao.item` em `en` e `pt`; idioma detectado do navegador e salvo em `localStorage` (`easychat-language`). `t()` devolve a própria chave se faltar tradução.
- [src/contexts/ChatContext.tsx](src/contexts/ChatContext.tsx) — `isPlaygroundVisible` esconde o widget global quando o playground (`CodeExample.tsx`) está aberto.
- Widget: `@ejunior95/easy-chat` vem do **npm** (não do repo local `../easy-chat`) e recebe `key={language}` para remontar ao trocar idioma. O CSS `@ejunior95/easy-chat/dist/style.css` precisa ser importado.
- `Pricing.tsx` usa `@ejunior95/formai-react` (validação de input por IA) para o domínio e chama `POST ${VITE_BASE_URL}/checkout`; `Success.tsx` faz polling em `GET /license?session_id=` a cada 2s.
- `src/components/ui/` — componentes shadcn/ui gerados (ver regra em `.claude/rules/shadcn-ui.md`).

## Convenções

- Imports com alias `@/` → `src/` (`@/components/ui/button`, `@/lib/utils`).
- Classes condicionais com `cn()` de `@/lib/utils`. Cores via tokens do tema (`bg-primary`, `text-muted-foreground`…) definidos como HSL em `src/index.css`; nada de hex hardcoded.
- Animações com `framer-motion` (padrão `initial={{ opacity: 0, y: 20 }}` → `animate`/`whileInView`); ícones com `lucide-react`.
- Mobile first: todo componente precisa funcionar em telas pequenas (`sm:`/`md:`/`lg:`).
- Nova página: criar em `src/pages/`, registrar a rota em `App.tsx`, adicionar link em `Navigation.tsx` e, se pública, no `public/sitemap.xml`.
- SEO: meta tags, Open Graph e JSON-LD ficam em `index.html`.

`.github/copilot-instructions.md` contém instruções equivalentes para o Copilot; se mudar uma convenção aqui, avise que ele pode ficar desatualizado.
