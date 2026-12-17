# EasyChat Landing Page - AI Coding Agent Instructions

Same rules as `CLAUDE.md` and `.claude/rules/` at the repository root (the source of truth, in Portuguese). When a convention changes there, update this file too.

## Project Overview

Marketing and sales site for EasyChat (https://easychat.ia.br). It presents the `@ejunior95/easy-chat` chat widget (a React component today; from library 1.5.0 also a Vue component, the `<easy-chat>` Web Component and a CDN `<script>` tag), runs it as a live demo (the "EasyBot" in the corner) and sells the subscriptions (Starter, Pro and Business, with a 7-day free trial) through Stripe. Stack: **React 18 + TypeScript + Vite**, **shadcn/ui** + Tailwind CSS, framer-motion. The API it calls (`POST /checkout`, `GET /license`) lives in another repository (`easychat-landing-page-back`).

## Commands

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # tsc (tsconfig.app.json) + Vite production build
npm run lint       # ESLint
npm run preview    # serves the production build
```

- There are no tests. After a change, run `npm run lint` and `npm run build`. `build` runs `tsc` first, so a missing or misspelled i18n key breaks it (and the deploy).
- TypeScript is **not strict** (`strict: false`). Don't loosen it further; type new code as if it were strict (no `any`, no `@ts-ignore`).
- Vercel deploys `main` to production (https://easychat.ia.br); every other branch or PR gets a preview URL.

## Environment Variables

Read only in [src/config/env.ts](../src/config/env.ts); the names are in [.env.example](../.env.example). Everything prefixed with `VITE_` goes into the public bundle: never put a secret there.

| Variable | Purpose |
| :--- | :--- |
| `VITE_BASE_URL` | API URL: `POST /checkout` and `GET /license` |
| `VITE_EASYCHAT_LICENSE` | License key of the EasyBot (the site's own sales widget) |
| `VITE_STRIPE_PORTAL_URL` | Stripe customer portal link; without it, the "My subscription" links are hidden |

## Architecture

- [src/App.tsx](../src/App.tsx): providers, routes, `ScrollToHash` and `MainLayout` (EasyBot in the corner). `/`, `/about` and `/contact` render inside `MainLayout`; `/success` (Stripe return) and `*` don't. Pages other than the home are `React.lazy`.
- Home sections live in `src/components/` (Hero, TechStrip, Features, HowItWorks, Playground, UseCases, FAQ, FinalCta, Footer) and are composed in [src/pages/Index.tsx](../src/pages/Index.tsx); pricing and checkout live in `src/components/pricing/`.
- **Single catalog:** [src/config/plans.ts](../src/config/plans.ts) feeds the pricing section, the checkout, `/success` and the EasyBot system prompts ([src/config/easybot.ts](../src/config/easybot.ts)). Quotas and site limits mirror the backend; the amounts charged live in Stripe. The JSON-LD in `index.html` is kept in sync by hand.
- Other configs in `src/config/`: `env.ts`, `links.ts` (docs, npm, contact, WhatsApp), `brand.ts` (brand color in hex for the widget, which can't read `hsl(var(...))`), `snippets.ts` (CSS import, sample license key and the minimal usage snippet shared by the Playground and `/success`).
- Shared building blocks in `src/components/landing/`: `Section`, `SectionHeader`, `Reveal` (respects reduced motion), `BrowserFrame`, `CodeWindow` (PrismLight with `tsx` and `bash` only), `CopyCommand`, `PageLayout`, `SkipLink`, `WidgetMock`. Logo SVG in `src/components/brand/Logo.tsx`.
- [src/contexts/ChatContext.tsx](../src/contexts/ChatContext.tsx): `isPlaygroundVisible` hides the EasyBot while the Playground is on screen.
- The widget comes from **npm** (not from a local checkout of the library), currently **1.4.0** (React component, no Shadow DOM), and gets `key={language}` so it remounts when the language changes. Its CSS (`@ejunior95/easy-chat/dist/style.css`) must be imported. To change the EasyBot, edit its prompts in `src/config/easybot.ts` and its config in `MainLayout`.
- **Internal, untyped** library flags passed in `config` with a cast: `isPlayground: true` (Playground: simulated replies, no network) and `disableBrandLink: true` (EasyBot: the chat footer doesn't link to this same site). They are not public API: when upgrading the library, check that they still exist.
- Hero demo: `HeroChatDemo` animates `WidgetMock`, a static replica of the widget that reuses the library's `ec-*` classes and `--ec-*` variables (adjustments under `.widget-mock*` in `src/index.css`). When upgrading `@ejunior95/easy-chat`, check that the demo still matches the real widget.
- Checkout: `CheckoutDialog` collects the domains (`DomainChipsInput`, up to the plan's `maxDomains`, validated by `src/lib/domain.ts`) and calls `POST ${VITE_BASE_URL}/checkout`. `src/pages/Success.tsx` polls `GET /license?session_id=` every 2 s (for about a minute).
- Toasts: Sonner (`@/components/ui/sonner`), at the top center so they don't cover the EasyBot launcher.
- `src/components/ui/`: generated shadcn/ui components (see below).

## Widget in Any Framework (Phase 5 of the plan, not started)

From library 1.5.0 (published to npm; this site still uses 1.4.0) the widget also ships as a Vue component, the `<easy-chat>` Web Component (Angular, Svelte, HTML) and a CDN `<script>` tag. What changes here when the phase starts:
- After the publish: upgrade `@ejunior95/easy-chat` and check the Playground, the EasyBot and the hero demo. `WidgetMock` stays the same (the React component still has no Shadow DOM).
- In 1.5.0 the initial message follows the config until the visitor's first message, so `key={language}` may no longer be needed. Decide whether switching languages should keep the conversation (no `key`) or restart it (with `key`).
- `src/config/snippets.ts` and `links.ts`: a snippet and an install command per framework (React, Vue, Angular, HTML `<script>`). The `<script>` tag uses the CDN URL with a pinned version.
- A framework picker in the Playground (Code and Installation tabs) and on `/success` (with the purchased key filled in).
- `CodeWindow` only registers `tsx` and `bash` in PrismLight: Vue, Angular and HTML also need `markup` and `typescript`.
- Texts that only say "React" today: `hero.title`, the FAQ answer about frameworks, `footer.tagline` and `about.subtitle` (both dictionaries), the `TechStrip.tsx` logos, and the `<title>`, meta tags and JSON-LD in `index.html`.

## Internationalization (en / pt)

- No user-facing text hardcoded in JSX: `const { t } = useLanguage()` and `t("section.key")`.
- Dictionaries in `src/i18n/`: [en.ts](../src/i18n/en.ts) is the source of the keys (`TranslationKey`) and [pt.ts](../src/i18n/pt.ts) is typed as `Record<TranslationKey, string>`. Every new key goes into **both** files, in the matching section, with the same name.
- Naming: `section.subsection.item` in camelCase (`hero.cta.primary`, `pricing.billing.year`).
- Never build keys dynamically (`` `faq.q${i}` ``): use explicit lists typed as `TranslationKey[]`.
- Interpolation: `t("pricing.cta", { days: TRIAL_DAYS })` replaces `{days}`. Numbers, prices and dates go through `src/lib/format.ts` (`formatNumber`, `formatPrice`, `formatDate`) first.
- `src/components/ui/` doesn't call `t()`: pass translated text through props.
- Language-dependent values other than text (EasyBot system prompts, the default currency in Pricing) are picked with `language === "pt"`; keep both variants in sync.
- Prices and quotas never go into the dictionaries: they come from `src/config/plans.ts`.

## shadcn/ui

- Files in `src/components/ui/` are generated by shadcn/ui ([components.json](../components.json)). Don't edit them to solve one screen's needs: compose outside (a wrapper in `src/components/`) or use `className` + `cn()` and the existing variants.
- New component: `npx shadcn@latest add <name>` (it may overwrite files), never by hand.

## Conventions

- Imports use the `@/` alias for `src/` (`@/components/ui/button`, `@/lib/utils`).
- Conditional classes with `cn()` from `@/lib/utils`. Colors come from the theme tokens (`bg-primary`, `text-muted-foreground`, `text-violet`, `text-success`…) defined as HSL in `src/index.css`; no hard-coded hex colors in classes. Brand gradient: `bg-gradient-brand` / `.text-gradient`.
- Dark-only "dev-first" look: zinc background, cyan primary, violet accent, Geist and Geist Mono fonts (`@fontsource-variable/*`, imported in `main.tsx`).
- Animations with `framer-motion` through `<Reveal>` (already respects `prefers-reduced-motion`); icons from `lucide-react` (brand logos from `simple-icons`).
- Mobile first: every component must work on small screens (`sm:`/`md:`/`lg:`). Grid items with wide content (code) need `min-w-0`.
- Every `container` sets its own max width (`container max-w-6xl`). Without it, `.container` takes the breakpoint width (640px at `sm`, 1024px at `lg`). The side padding grows at `sm` and `lg` ([tailwind.config.ts](../tailwind.config.ts)).
- New page: create it in `src/pages/` with `PageLayout`, register the lazy route in `App.tsx`, link it in `Navigation.tsx`/`Footer.tsx` and, if public, add it to `public/sitemap.xml`.
- SEO: meta tags, Open Graph and JSON-LD live in `index.html`.
- Commits follow Conventional Commits. Work on `develop` or `feat/*`/`fix/*` and open a PR to `main` (merge = production deploy).

## Documentation

When architecture, conventions or contracts change, update in the same change: `CLAUDE.md` and `.claude/rules/`, this file, the [README](../README.md) and the [CHANGELOG](../CHANGELOG.md) (entry under the `package.json` version; ask before changing the version).

## New Home Section

```tsx
import { Section } from "@/components/landing/Section";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { Reveal } from "@/components/landing/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";

export const MyFeature = () => {
  const { t } = useLanguage();

  return (
    <Section id="my-feature" aria-labelledby="my-feature-title" className="border-t">
      <SectionHeader
        titleId="my-feature-title"
        eyebrow={t("myFeature.eyebrow")}
        title={t("myFeature.title")}
        subtitle={t("myFeature.subtitle")}
      />
      <Reveal>{/* content */}</Reveal>
    </Section>
  );
};
```

Add the `myFeature.*` keys to `src/i18n/en.ts` and `src/i18n/pt.ts`, then render the section in `src/pages/Index.tsx`.
