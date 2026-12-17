# AGENTS.md

Instructions for AI coding agents (Codex, Copilot, Cursor, Gemini and others) working in this repository. They are kept in other files, so there is a single source of truth:

1. [CLAUDE.md](CLAUDE.md): project guide, in Portuguese, and the source of truth: commands, environment variables, deploy, architecture and conventions.
2. [.claude/rules/](.claude/rules/): mandatory rules by area: [i18n.md](.claude/rules/i18n.md) (every user-facing text, en/pt dictionaries) and [shadcn-ui.md](.claude/rules/shadcn-ui.md) (`src/components/ui/**`).
3. [.github/copilot-instructions.md](.github/copilot-instructions.md): the same content in English.

Essentials: never read or print `.env`; after a change run `npm run lint` and `npm run build`; never commit to `main` (a merge there deploys to production); talk to the user in Portuguese (pt-BR).
