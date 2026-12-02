---
paths:
  - "src/components/ui/**"
---

# Componentes shadcn/ui

Arquivos em `src/components/ui/` são gerados pelo shadcn/ui (config em `components.json`: style default, baseColor slate, CSS variables).

- Não edite esses arquivos para resolver necessidades de uma tela. Componha por fora (wrapper em `src/components/`) ou use `className` + `cn()` e as variantes (`cva`) existentes.
- Componente novo: `npx shadcn@latest add <nome>`, não escreva à mão. Confirme antes de rodar, pois pode sobrescrever arquivos.
- Se uma edição aqui for realmente necessária (bug ou variante nova de uso geral), mantenha a API e o estilo do arquivo e avise o usuário que o arquivo diverge do upstream.
- Cores só por tokens (`primary`, `muted`, `destructive`…) definidos em `src/index.css` e `tailwind.config.ts`.
