# Painel do cliente (`/dashboard`)

Telas em `src/pages/DashboardLogin.tsx`, `src/pages/Dashboard.tsx` e `src/components/dashboard/`. A segurança mora no back (`src/auth/`, `src/account/` e `.claude/rules/painel-cliente.md` de lá); aqui o front só não pode atrapalhar.

- Toda chamada passa por `apiRequest` (`src/lib/api.ts`): `credentials: "include"` e, em quem muda algo, corpo JSON (mesmo `{}`). Sem o `Content-Type: application/json`, o back responde 415: é o que força o preflight do CORS e protege contra CSRF.
- A sessão é só o cookie HttpOnly `__Host-ec_session`, que a API cria e apaga. Nada de token, e-mail ou chave em `localStorage`, `sessionStorage`, URL ou `console`.
- Tipos e chamadas em `src/lib/account.ts` espelham o back (`src/account/account.service.ts`). Mudou um lado, mude o outro e a tabela de contratos do `../CLAUDE.md`.
- Erros: o `code` do back vira chave de i18n em `src/components/dashboard/errors.ts`. Um 401 leva ao login (`useAccountError`); os outros viram toast ou aviso no card. Não mostre o `message` cru do back (é em português e serve ao suporte).
- O link do e-mail (`/dashboard/login#email=…&code=…`) só preenche o código: o login exige o clique do cliente, e o fragmento sai do histórico com `history.replaceState`.
- Não abra o `/dashboard` só com o 200 do `verify`: o login confere antes o `GET /auth/session`. Com o cookie recusado (cookies bloqueados, ou a API sem `SameSite=None` quando a página é de outro site), o painel voltaria para o login sem explicação.
- A chave anterior (troca com transição) aparece só pelo final (`previousKey.suffix`); a API nunca devolve a chave antiga inteira.
- Origens e domínios vindos da API entram como texto no JSX, nunca como HTML nem como `href`.
- Números, datas e dias passam por `src/lib/format.ts`. Os dias do gráfico e o `resetsAt` estão em UTC (`formatDay`, `formatUtcDate`); horários de eventos, no fuso do navegador (`formatDateTime`).
- Cores de gráfico e de estado vêm dos tokens (`chart-sites`, `chart-local`, `warning`, `destructive`). Estado nunca só pela cor: sempre ícone e texto. Todo gráfico tem legenda, tooltip e a tabela equivalente.
- As rotas do painel ficam fora dos buscadores (`X-Robots-Tag` no `vercel.json` e `useNoIndex` no `DashboardShell`) e fora do `sitemap.xml`. Não bloqueie `/dashboard` no `robots.txt`: o Google deixaria de ler o `noindex`.
