# EasyChat Landing Page - AI Coding Agent Instructions

Same rules as `CLAUDE.md` and `.claude/rules/` at the repository root (the source of truth, in Portuguese). When a convention changes there, update this file too.

## Project Overview

Marketing and sales site for EasyChat (https://easychat.ia.br). It presents the `@ejunior95/easy-chat` chat widget (a React component, a Vue component, the `<easy-chat>` Web Component and a CDN `<script>` tag, all since library 1.5.0), runs it as a live demo (the "EasyBot" in the corner), sells the subscriptions (Starter, Pro and Business, with a 7-day free trial) through Stripe and hosts the **customer dashboard** (`/dashboard`). Stack: **React 18 + TypeScript + Vite**, **shadcn/ui** + Tailwind CSS, framer-motion. The API it calls (`POST /checkout`, `GET /license`, `/auth/*`, `/account/*`) lives in another repository (`easychat-landing-page-back`).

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
| `VITE_BASE_URL` | API URL: `POST /checkout`, `GET /license` and the customer dashboard (`/auth/*` and `/account/*`, with a cookie) |
| `VITE_EASYCHAT_LICENSE` | Public key of the EasyBot (the site's own sales widget) |
| `VITE_STRIPE_PORTAL_URL` | Stripe customer portal link, in the footer and on `/success` (in the dashboard, only if creating the portal session fails); without it, those links are hidden |

## Architecture

- [src/App.tsx](../src/App.tsx): providers, routes, `ScrollToHash` and `MainLayout` (EasyBot in the corner). `/`, `/about` and `/contact` render inside `MainLayout`; `/success` (Stripe return), `/dashboard/login` and `/dashboard` (customer dashboard, with its own shell) and `*` don't. Pages other than the home are `React.lazy`.
- Home sections live in `src/components/` (Hero, TechStrip, Features, HowItWorks, CliSection, Playground, UseCases, FAQ, FinalCta, Footer) and are composed in [src/pages/Index.tsx](../src/pages/Index.tsx); pricing and checkout live in `src/components/pricing/`.
- **Single catalog:** [src/config/plans.ts](../src/config/plans.ts) feeds the pricing section, the checkout, `/success` and the EasyBot system prompts ([src/config/easybot.ts](../src/config/easybot.ts)). Quotas and site limits mirror the backend; the amounts charged live in Stripe. The JSON-LD in `index.html` is kept in sync by hand.
- Other configs in `src/config/`: `env.ts`, `links.ts` (docs, npm, contact, WhatsApp, the install command, `CLI_COMMAND`, `CDN_URL`, the `<script>` tag with a pinned version, and `DASHBOARD_URL`, the dashboard's full address for the EasyBot prompts), `cliDemo.ts` (script of the CLI animation; see "Setup Assistant" below), `brand.ts` (brand color in hex for the widget, which can't read `hsl(var(...))`), `snippets.ts` (usage code and install steps per framework, shared by the Playground and `/success`; see "Widget in Any Framework" below).
- Shared building blocks in `src/components/landing/`: `Section`, `SectionHeader`, `Reveal` (respects reduced motion), `BrowserFrame`, `CodeWindow` (PrismLight with only `markup`, `tsx`, `typescript` and `bash`, typed as `CodeLanguage`; `markup` is registered first so Prism highlights the `<script>` block of a Vue SFC), `CopyCommand`, `FrameworkPicker` and `InstallSteps` (framework picker and numbered steps, on the Playground and `/success`), `CliShortcut` (the CLI shortcut shown before those steps), `TerminalFrame` (terminal chrome), `PageLayout`, `SkipLink`, `WidgetMock`. In `src/components/brand/`: `Logo.tsx` (logo SVG) and `BrandIcon.tsx` (a `simple-icons` technology logo in `currentColor`).
- Hooks in `src/hooks/`: `useFramework` (the framework chosen in the picker, saved in `localStorage`); `use-mobile` and `use-toast` came from shadcn.
- [src/contexts/ChatContext.tsx](../src/contexts/ChatContext.tsx): `isPlaygroundVisible` hides the EasyBot while the Playground is on screen; off screen, the Playground's own widget is hidden instead. Always hide a widget with `invisible`, never with opacity alone: the library's launcher has `pointer-events: auto` and stays clickable while transparent (on phones it opened an invisible full-screen sheet that froze the page).
- The widget comes from **npm** (not from a local checkout of the library), currently **1.6.0**. The `feat/chave-publica` branch uses the `publicKey` option and only compiles with 1.7.0. The site uses the React component (no Shadow DOM), whose CSS (`@ejunior95/easy-chat/dist/style.css`) must be imported. The EasyBot and the Playground get **no** `key`: since 1.5.0 the initial message follows the config until the visitor's first message, and switching languages mid-conversation doesn't erase it. To change the EasyBot, edit its prompts in `src/config/easybot.ts` and its config in `MainLayout`.
- **Internal, untyped** library flags passed in `config` with a cast: `isPlayground: true` (Playground: simulated replies, no network) and `disableBrandLink: true` (EasyBot: the chat footer doesn't link to this same site). They are not public API: when upgrading the library, check that they still exist.
- Hero demo: `HeroChatDemo` animates `WidgetMock`, a static replica of the widget that reuses the library's `ec-*` classes and `--ec-*` variables (adjustments under `.widget-mock*` in `src/index.css`). When upgrading `@ejunior95/easy-chat`, check that the demo still matches the real widget.
- Checkout: `CheckoutDialog` collects the domains (`DomainChipsInput`, up to the plan's `maxDomains`, validated by `src/lib/domain.ts`) and calls `POST ${VITE_BASE_URL}/checkout`. `src/pages/Success.tsx` polls `GET /license?session_id=` every 2 s (for about a minute).
- Toasts: Sonner (`@/components/ui/sonner`), at the top center so they don't cover the EasyBot launcher.
- `src/components/ui/`: generated shadcn/ui components (see below).

## Widget in Any Framework (Phase 5 of the plan)

Since library 1.5.0 the widget also ships as a Vue component, the `<easy-chat>` Web Component (Angular, Svelte, HTML) and a CDN `<script>` tag, and the site shows the code for each one.
- [src/config/snippets.ts](../src/config/snippets.ts): `usageSnippet(framework, options, comments?)` builds the Playground's Code tab (with the chosen options) and `installSteps(framework, key)` builds the Installation tab and `/success` (with the sample key or the purchased one), always with `publicKey` / `data-public-key`. They follow the library README's examples: **if an attribute, entry point or option changes in the library, update them here**.
- Frameworks: React (`App.tsx` + the CSS import), Vue (`App.vue`, the `/vue` entry, no CSS), Angular (`chat.ts` with `CUSTOM_ELEMENTS_SCHEMA` + `app.ts`, named like the Angular CLI v20+ and the library's example) and HTML (`<script>` with `data-*` attributes; the title is `data-chat-title`).
- JS strings use single quotes, like the library README (built from `JSON.stringify`, with `<` turned into `\u003c` so it can't close the SFC's `<script>`), and HTML attribute values are escaped. Empty options are left out of the code.
- The `<script>` tag uses `CDN_URL` ([src/config/links.ts](../src/config/links.ts)) with the **pinned** version the site installed: [vite.config.ts](../vite.config.ts) reads `node_modules/@ejunior95/easy-chat/package.json` and defines `__EASYCHAT_VERSION__` (declared in `src/vite-env.d.ts`). Upgrade the library and the URL follows on the next build.
- The chosen framework is saved in `localStorage` (`easychat-framework`, through `useFramework`): pick Vue on the Playground and `/success` shows Vue after the Stripe checkout.
- The EasyBot prompts ([src/config/easybot.ts](../src/config/easybot.ts)) explain installation with the CLI (`CLI_COMMAND`), per framework and with the tag (using `INSTALL_COMMAND`, `CSS_IMPORT` and `CDN_URL`). They are about 5,000 characters today; the backend accepts up to 8,000 (`maxSystemPromptChars`).

## Setup Assistant (CLI, Phase 4 of the plan)

Library 1.6.0 adds the `npx @ejunior95/easy-chat@latest init` command (`CLI_COMMAND` in [src/config/links.ts](../src/config/links.ts); the `@latest` is deliberate: without it, in a project with 1.5.0 installed, `npx` runs the local copy, which has no command). 1.6.0 was published on npm on 2026-12-19 and the section has been in production since 2026-12-20. When something here depends on a new library version, upgrade the dependency **before** merging into `main`: the terminal header and the `<script>` tag show the installed version.
- [src/components/CliSection.tsx](../src/components/CliSection.tsx): home section right after "How it works", with the command and the animation.
- [src/components/TerminalDemo.tsx](../src/components/TerminalDemo.tsx): animates the CLI in a terminal (same pattern as `HeroChatDemo`: a script with `sleep`, paused off screen, the finished result with reduced motion, an `aria-hidden` scene and an `sr-only` caption). Each loop shows another project (Next.js, Nuxt, Angular); when the output outgrows the height it scrolls like a terminal, with a fade at the top. We chose a coded animation over a GIF: it stays sharp and light, is translated and respects reduced motion.
- [src/config/cliDemo.ts](../src/config/cliDemo.ts): texts and projects of the animation, copied from `easy-chat/src/cli/messages.ts` and the paths the CLI generates. **If a CLI text, option or path changes, update it here.** They are product content, so they stay out of i18n (like the snippets). The version in the header is `__EASYCHAT_VERSION__`.
- `CliShortcut`: the command before the manual steps, on the Playground's Installation tab and on `/success` (there with `--key` and the purchased key, via `cliCommand()` in `snippets.ts`). It is hidden for HTML, which has nothing to install.
- The hero also shows `CLI_COMMAND` (it used to show `npm i`).

## Customer Dashboard (Phase 1 of the security plan)

Logged-in area where customers see their public key, plan, monthly usage, replies per day and per origin, replace the key, edit their sites and adjust the protections. The API is the back end's (`src/auth/` and `src/account/`); security rules live there, in `.claude/rules/painel-cliente.md`, and here in [.claude/rules/painel-cliente.md](../.claude/rules/painel-cliente.md). Plan: `../docs/plano-seguranca.md`.
- **Routes:** `/dashboard/login` ([src/pages/DashboardLogin.tsx](../src/pages/DashboardLogin.tsx)): purchase email → 6-digit code (`InputOTP`), no password. The email link carries `#email=…&code=…`: it fills in the code but doesn't log in by itself (an antivirus that opens links won't burn the code), and the fragment is removed from history right away. The field accepts pasting the code with a space or hyphen (`123 456`; the email splits the groups only visually, and copying gives `123456`): `pasteTransformer` keeps only the digits, and a full pasted code replaces whatever was already typed. After `POST /auth/verify`, the login checks the session (`GET /auth/session`) before opening the dashboard: if the browser refused the cookie, it shows `dashboard.login.error.cookie` instead of silently going back to the email step. `/dashboard` ([src/pages/Dashboard.tsx](../src/pages/Dashboard.tsx)): without a session, goes to the login; with more than one license on the email, a picker chooses which one to show.
- **API:** [src/lib/api.ts](../src/lib/api.ts) (`apiRequest`, always with `credentials: "include"`; every call that changes something sends a JSON body, even an empty one, because the back end requires `Content-Type: application/json` against CSRF; `ApiError` carries `status` and `code`) and [src/lib/account.ts](../src/lib/account.ts) (types and calls, matching the back end's `src/account/account.service.ts`: change one, change the other).
- **Session:** the `__Host-ec_session` cookie, HttpOnly, created and cleared only by the API (JavaScript never sees the token). A 401 on any call goes to the login with `state.expired` (`useAccountError` in `src/components/dashboard/errors.ts`, which also maps the back end's `code` to i18n keys). In production, `easychat.ia.br` and `api.easychat.ia.br` are the same site and the cookie uses `SameSite=Lax`. On Vercel previews, the dev back end needs `SESSION_COOKIE_SAMESITE=none`, and Safari blocks that cookie: test previews in Chrome or Firefox.
- **Components** in `src/components/dashboard/`: `DashboardShell` (header with email, language and log out, without the EasyBot), `DashboardCard`/`DashboardNotice`, `KeyCard` + `RotateKeyDialog` (replace with a 24-hour transition, the default, or right away), `PlanCard` ("Manage subscription": Stripe portal session created on the server), `UsageCard` (site and localhost meters), `ActivityCard` (30-day chart and the matching table), `OriginsCard`, `EventsCard`, `SitesCard` (reuses the checkout's `DomainChipsInput`) and `ProtectionsCard` (localhost and the daily cap per visitor).
- **Charts** (`recharts`, through shadcn's `ChartContainer`): stacked bars at most 24 px wide, rounded top, a 2 px gap between segments, a legend with totals, a tooltip and a button that swaps the chart for the table. Colors: `--chart-sites` (#0aa5c0) and `--chart-local` (#9367e9), validated against the card background (contrast and color blindness). The brand cyan is too light to fill bars on the dark background. Meters warn at 80% (`--warning`) and at the limit (`--destructive`), always with an icon and text, never by color alone.
- **Kept out of search engines:** [vercel.json](../vercel.json) sends `X-Robots-Tag: noindex, nofollow` on `/dashboard*` (works for crawlers that don't run JavaScript) and `DashboardShell` swaps the `robots` meta while it's on screen. `robots.txt` doesn't block it on purpose: blocked, Google couldn't read the `noindex` and might list the URL, which is linked from every page. Not in `sitemap.xml`.
- **Links to the dashboard:** "My account" in the header, "Customer dashboard" in the footer, a section on `/success`, the back end's emails (license, usage alert) and the EasyBot prompts.
- **Checking locally:** against the dev API, logging in needs `SESSION_COOKIE_SAMESITE=none` on Railway dev and the local origin in its `CORS_ORIGINS` (in Chrome or Firefox). To see the screens without an API, serve a build with `VITE_BASE_URL=http://localhost:4173/__api` and answer the calls with fake data over CDP (`Fetch.fulfillRequest`), as in `../docs/ambiente-local.md`.

### Dashboard Rules (mirror of `.claude/rules/painel-cliente.md`)
- Every call goes through `apiRequest` (`src/lib/api.ts`): `credentials: "include"` and, for calls that change something, a JSON body (even `{}`). Without `Content-Type: application/json`, the back end answers 415: that's what forces the CORS preflight and protects against CSRF.
- The session is only the HttpOnly `__Host-ec_session` cookie, which the API creates and clears. No token, email or key in `localStorage`, `sessionStorage`, the URL or the `console`.
- Types and calls in `src/lib/account.ts` mirror the back end (`src/account/account.service.ts`). Change one side, change the other and the contracts table in `../CLAUDE.md`.
- Errors: the back end's `code` becomes an i18n key in `src/components/dashboard/errors.ts`. A 401 goes to the login (`useAccountError`); the rest become a toast or a notice on the card. Never show the back end's raw `message` (it's in Portuguese and meant for support).
- The email link (`/dashboard/login#email=…&code=…`) only fills in the code: logging in takes the customer's click, and the fragment leaves history through `history.replaceState`.
- Don't open `/dashboard` on the `verify` 200 alone: the login checks `GET /auth/session` first. With the cookie refused (blocked cookies, or the API without `SameSite=None` when the page is on another site), the dashboard would bounce back to the login with no explanation.
- The previous key (replacement with a transition) shows only by its ending (`previousKey.suffix`); the API never returns the whole old key.
- Origins and domains from the API go into JSX as text, never as HTML or an `href`.
- Numbers, dates and days go through `src/lib/format.ts`. Chart days and `resetsAt` are in UTC (`formatDay`, `formatUtcDate`); event times, in the browser's time zone (`formatDateTime`).
- Chart and state colors come from the tokens (`chart-sites`, `chart-local`, `warning`, `destructive`). State never by color alone: always an icon and text. Every chart has a legend, a tooltip and the matching table.
- Dashboard routes stay out of search engines (`X-Robots-Tag` in `vercel.json` and `useNoIndex` in `DashboardShell`) and out of `sitemap.xml`. Don't block `/dashboard` in `robots.txt`: Google would stop reading the `noindex`.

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
- SEO: meta tags, Open Graph and JSON-LD live in `index.html` (for the image and the icons, see "Link Previews and Icons" below).
- Key wording: the `EC-…` key is the **public key** (pt *chave pública*). It lives in the site's code by design and only answers on the license's domains. The key that stays on the server is the **AI key**. Don't write "no keys in the browser" and don't treat the public key as a secret. In code the option is `publicKey` (`data-public-key` on the `<script>` tag, `public-key` on `<easy-chat>`), since library 1.7.0: the old name, `licenseKey`, must not appear in snippets, prompts, demos or `App.tsx`. `SnippetOptions` takes `publicKey` from the library's type on purpose, so the build fails with a version that lacks the option.
- Commits follow Conventional Commits. Work on `develop` or `feat/*`/`fix/*` and open a PR to `main` (merge = production deploy).

## Link Previews and Icons

What shows up when someone shares the site (WhatsApp, LinkedIn, Slack, X, iMessage…). Crawlers don't run JavaScript: they read `index.html` as is, the same for every route and **in English**, so the image is in English too.
- **Image:** `public/og-image.png` (1200 × 630) is a screenshot of [brand/og-image.html](../brand/og-image.html), a page that only exists under `npm run dev` and uses the site's tokens, the widget's real CSS and the simple-icons logos. To regenerate it, with `npm run dev` running (first time only, run `npx playwright@latest install chromium` before):
  ```bash
  npx playwright@latest screenshot --viewport-size=1200,630 --wait-for-timeout=1000 http://localhost:8080/brand/og-image.html public/og-image.png
  ```
- **Changed the image? Bump the `?v=`** in `og:image` and `twitter:image` in `index.html`: networks cache the image by URL. After the deploy, request a new scrape in the [Sharing Debugger](https://developers.facebook.com/tools/debug/) (Facebook, Messenger, Instagram) and the [Post Inspector](https://www.linkedin.com/post-inspector/) (LinkedIn). WhatsApp reads the link on the sender's device: to test right away, send the address with a new parameter (`/?test=1`).
- **Artwork rules:** logo, headline and technologies inside the central 630 px square (several apps crop to a square); nothing important in the bottom left corner (X writes over it); up to 300 KB (Meta asks for less than 600 KB for WhatsApp). If `hero.title` or the list of frameworks changes, redo the image and `og:image:alt`.
- The old address, `/og-image.jpg`, redirects to the new one (`vercel.json`). Without it, the SPA rewrite would answer HTML instead of the image for links that were already shared.
- **Icons:** they all come from `public/favicon.svg` (the mark in `Logo.tsx`), but the PNGs and the `.ico` don't update by themselves: if the logo changes, regenerate them all. Slack, Notion and Google show `favicon.ico` or `apple-touch-icon.png` next to the link. `apple-touch-icon.png` is square and opaque: iOS rounds the corners itself and paints transparency black.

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
