/**
 * Dicionário base. As chaves daqui definem `TranslationKey`: o `pt.ts` precisa ter
 * exatamente as mesmas (chave faltando ou sobrando quebra o `tsc`, e o build roda o tsc).
 * Interpolação: `{nome}` é trocado pelo valor passado em `t(chave, { nome })`.
 */
export const en = {
  // Acessibilidade
  "a11y.skip": "Skip to content",

  // Navegação
  "nav.home": "EasyChat home",
  "nav.features": "Features",
  "nav.playground": "Playground",
  "nav.pricing": "Pricing",
  "nav.faq": "FAQ",
  "nav.docs": "Docs",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.account": "My subscription",
  "nav.cta": "Start free trial",
  "nav.openMenu": "Open menu",
  "nav.language": "Change language",

  // Hero
  "hero.badge": "New: monthly plans with a {days}-day free trial",
  "hero.title": "An AI assistant on your site",
  "hero.titleHighlight": "in 2 minutes",
  "hero.subtitle":
    "React, Vue, Angular or one script tag on any site. One key and the AI is included: no backend to build, no API key to manage.",
  "hero.cta.primary": "Start free trial",
  "hero.cta.secondary": "Read the docs",
  "hero.trust.trial": "{days} days free",
  "hero.trust.cancel": "Cancel anytime",
  "hero.trust.mit": "Open source (MIT)",

  // Copiar
  "copy.copy": "Copy",
  "copy.copied": "Copied!",
  "copy.installLabel": "Copy the install command",

  // Conversa de demonstração do hero
  "demo.label": "Example conversation with the EasyChat widget",
  "demo.url": "yourstore.com",
  "demo.botName": "Store assistant",
  "demo.status": "Online",
  "demo.welcome": "Hi! I can help with shipping, returns and orders.",
  "demo.user1": "Do you ship to Rio de Janeiro?",
  "demo.bot1":
    "Yes! Delivery to Rio takes 3 to 5 business days, and shipping is free on orders over $50.",
  "demo.user2": "And can I return it if it doesn't fit?",
  "demo.bot2": "Of course. You have 30 days to exchange or return it, and the first exchange is on us.",
  "demo.placeholder": "Type your message…",
  "demo.poweredBy": "Powered by EasyChat",

  // Faixa de tecnologias
  "tech.label": "Works with your stack",

  // Recursos
  "features.eyebrow": "Features",
  "features.title": "Everything a support chat needs. Nothing you have to build.",
  "features.subtitle":
    "The widget, the AI and the security layer come ready. You only write the prompt.",
  "features.ai.title": "AI included",
  "features.ai.desc":
    "Your public key unlocks the hosted AI. No OpenAI account and no backend: the AI key stays on our servers and never reaches the browser.",
  "features.ai.point1": "No backend to maintain",
  "features.ai.point2": "AI key only on the server",
  "features.ai.point3": "Monthly replies included in your plan",
  "features.streaming.title": "Real-time streaming",
  "features.streaming.desc":
    "Answers appear word by word, with a stop button, like the chat apps your visitors already use.",
  "features.streaming.sample": "Sure! The Pro plan includes 5,000 replies a month and up to 3 sites.",
  "features.domain.title": "Locked to your domain",
  "features.domain.desc":
    "Each key only answers on the sites you register, plus localhost, which has its own test quota. Copied to another site, the key is blocked.",
  "features.domain.allowed": "authorized",
  "features.domain.blocked": "blocked",
  "features.brand.title": "Your brand",
  "features.brand.desc": "Colors, title, avatar, position and light, dark or system theme.",
  "features.i18n.title": "Portuguese and English",
  "features.i18n.desc": "Interface texts in both languages, switchable at runtime.",
  "features.markdown.title": "Markdown and code",
  "features.markdown.desc": "Lists, tables, links and code blocks render properly.",
  "features.mobile.title": "Full screen on mobile",
  "features.mobile.desc": "Floating window on desktop, full-screen sheet on phones.",

  // Como funciona
  "how.eyebrow": "How it works",
  "how.title": "Live in three steps",
  "how.subtitle": "From the checkout to the first answer on your site in a few minutes.",
  "how.step1.title": "Subscribe and get your key",
  "how.step1.desc":
    "Pick a plan, add your site's domain and start the free trial. Your public key shows up on screen and in your email.",
  "how.step2.title": "Install and configure",
  "how.step2.desc":
    "Run one command (or add the component or the script tag by hand), paste the key and describe your business in the system prompt.",
  "how.step3.title": "Publish",
  "how.step3.desc":
    "Deploy as usual. The assistant answers your visitors around the clock, in your brand's colors.",

  // Assistente de instalação (CLI)
  "cli.eyebrow": "Setup assistant",
  "cli.title": "One command and it's in your project",
  "cli.subtitle": "Run it at the root of your project: the assistant asks a few questions and writes the code for you.",
  "cli.point.detect": "Detects React, Next.js, Vue, Nuxt, Angular, Svelte and Astro, plus your package manager",
  "cli.point.files": "Installs the package and creates the component with your key, without touching your existing files",
  "cli.point.html": "On WordPress or plain HTML, it hands you the script tag ready to paste",
  "cli.note": "Requires Node.js 20.12 or later.",
  "cli.demo.title": "~/my-store",
  "cli.demo.label":
    "Animation: in a terminal, the setup assistant detects the project (Next.js, Nuxt or Angular), asks for the framework, the license key and the chat language, installs the package and creates the EasyChatWidget component.",

  // Playground
  "playground.eyebrow": "Playground",
  "playground.title": "Try it with your settings",
  "playground.subtitle":
    "Change the options and the demo chat in the corner updates live. The code is ready to copy in React, Vue, Angular or HTML.",
  "playground.settings": "Settings",
  "playground.reset": "Reset",
  "playground.field.title": "Title",
  "playground.field.subtitle": "Subtitle",
  "playground.field.initialMessage": "Welcome message",
  "playground.field.theme": "Theme",
  "playground.field.language": "Widget language",
  "playground.field.position": "Position",
  "playground.field.color": "Primary color",
  "playground.theme.dark": "Dark",
  "playground.theme.light": "Light",
  "playground.theme.system": "System",
  "playground.language.pt": "Portuguese",
  "playground.language.en": "English",
  "playground.position.bottomRight": "Bottom right",
  "playground.position.bottomLeft": "Bottom left",
  "playground.position.topRight": "Top right",
  "playground.position.topLeft": "Top left",
  "playground.color.preset": "Use color {color}",
  "playground.color.custom": "Custom color",
  "playground.hint": "The demo chat is in the corner of the screen. Its replies are simulated.",
  "playground.tab.code": "Code",
  "playground.tab.install": "Installation",
  "playground.default.title": "My Assistant",
  "playground.default.subtitle": "Usually replies instantly",
  "playground.default.initialMessage": "Hi! Change the settings and watch me update ✨",
  "playground.code.licenseComment": "Your EasyChat public key (AI included, no backend)",
  "playground.code.proxyComment": "...or your own backend:",

  // Seletor de framework e passos de instalação (Playground e /success)
  "framework.label": "Choose your framework",
  "install.package": "Install the package",
  "install.react.css": "Import the CSS once (e.g. in main.tsx or app/layout.tsx)",
  "install.react.component": "Add the component with your public key",
  "install.vue.component": "Add the component with your public key (no CSS to import)",
  "install.angular.component": "Create a component with the <easy-chat> element",
  "install.angular.app": "Import it in your app and place it in the template",
  "install.html.tag": "Paste it before </body>: no install, no build step",
  "install.cli.title": "Shortcut: let the assistant do it",
  "install.cli.hint": "Run it at the root of your project: it installs the package and creates the component. Prefer doing it by hand? Follow the steps below.",
  "install.cli.hintKey": "Your key is already in the command. Run it at the root of your project: it installs the package and creates the component. Or follow the steps below.",

  // Casos de uso
  "usecases.eyebrow": "Use cases",
  "usecases.title": "One widget, many jobs",
  "usecases.subtitle": "Examples of what the assistant does with a good system prompt.",
  "usecases.example": "Example",
  "usecases.prompt": "Suggested prompt",
  "usecases.store.title": "Online store",
  "usecases.store.desc": "Answers about shipping, sizes and returns, and points to the right product.",
  "usecases.store.user": "Is the black sneaker true to size?",
  "usecases.store.bot": "It runs a little small: most customers go one size up. Want the size chart?",
  "usecases.store.prompt":
    "You are the assistant of Acme Store. Answer about shipping (free over $50, 3 to 5 days), returns (30 days) and sizes. Be brief and friendly.",
  "usecases.saas.title": "SaaS support",
  "usecases.saas.desc": "Explains features and plans, and walks users through common tasks.",
  "usecases.saas.user": "How do I invite my team?",
  "usecases.saas.bot": "Go to Settings → Team → Invite and enter their emails. Invites expire in 7 days.",
  "usecases.saas.prompt":
    "You are the support assistant of TaskFlow, a project management app. Answer only about the product, step by step. If you don't know, suggest emailing support@taskflow.com.",
  "usecases.services.title": "Services and appointments",
  "usecases.services.desc":
    "Answers questions about services and prices, and sends visitors to your booking page.",
  "usecases.services.user": "Do you have openings on Saturday?",
  "usecases.services.bot":
    "We're open on Saturdays from 9am to 1pm. Book your slot on our scheduling page and get a confirmation by email.",
  "usecases.services.prompt":
    "You are the assistant of Smile Dental Clinic. Share opening hours (Mon to Fri 8am–6pm, Sat 9am–1pm), services and prices, and always invite the visitor to book at smileclinic.com/book.",

  // Preços
  "pricing.eyebrow": "Pricing",
  "pricing.title": "Simple plans that grow with you",
  "pricing.subtitle": "AI included in every plan. Start with {days} days free and cancel anytime.",
  "pricing.billing.label": "Billing period",
  "pricing.billing.month": "Monthly",
  "pricing.billing.year": "Yearly",
  "pricing.billing.yearBadge": "2 months free",
  "pricing.currency.label": "Currency",
  "pricing.perMonth": "/month",
  "pricing.perYear": "/year",
  "pricing.yearEquivalent": "Equivalent to {price}/month",
  "pricing.popular": "Most popular",
  "pricing.plan.starter.desc": "For a personal site or a small business.",
  "pricing.plan.pro.desc": "For growing businesses and agencies with a few sites.",
  "pricing.plan.business.desc": "For high-traffic sites and agencies with many clients.",
  "pricing.feature.replies": "{count} AI replies per month",
  "pricing.feature.sitesOne": "1 site (domain and subdomains)",
  "pricing.feature.sitesMany": "Up to {count} sites",
  "pricing.feature.ai": "AI included, no API key",
  "pricing.feature.widget": "Streaming, themes and Markdown",
  "pricing.feature.support": "Email support",
  "pricing.cta": "Start {days}-day free trial",
  "pricing.ctaNote": "Card required. Cancel before the trial ends and pay nothing.",
  "pricing.free.title": "Open Source",
  "pricing.free.price": "Free",
  "pricing.free.desc":
    "Use the widget with your own backend and AI provider. MIT license, no key or subscription.",
  "pricing.free.cta": "View on npm",
  "pricing.compare.toggle": "Compare plans",
  "pricing.compare.feature": "Feature",
  "pricing.compare.replies": "AI replies per month",
  "pricing.compare.sites": "Sites",
  "pricing.compare.ai": "AI included",
  "pricing.compare.widget": "Streaming, themes and Markdown",
  "pricing.compare.trial": "{days}-day free trial",
  "pricing.compare.support": "Email support",
  "pricing.compare.included": "Included",
  "pricing.trust.stripe": "Secure payment by Stripe",
  "pricing.trust.cancel": "Cancel anytime, in a few clicks",
  "pricing.trust.trial": "{days} days free to try it",
  "pricing.lifetimeNote": "Already have a lifetime license? It keeps working, no action needed.",
  "pricing.canceled.title": "Checkout canceled",
  "pricing.canceled.desc": "No charge was made. You can pick a plan again whenever you want.",

  // Checkout
  "checkout.title": "Set up your {plan} plan",
  "checkout.description":
    "Which sites will use EasyChat? Your key will only answer on these domains and their subdomains, plus localhost for testing.",
  "checkout.domains.label": "Site domains",
  "checkout.domains.hint": "{used} of {max} sites. Press Enter or comma to add.",
  "checkout.domains.placeholder": "example.com",
  "checkout.domains.add": "Add",
  "checkout.domains.remove": "Remove {domain}",
  "checkout.error.invalid": "Enter a valid domain, like example.com.",
  "checkout.error.local": "localhost and 127.0.0.1 are already included.",
  "checkout.error.duplicate": "This domain is already on the list.",
  "checkout.error.limit": "The {plan} plan allows up to {max} site(s). Choose a bigger plan for more.",
  "checkout.summary.title": "Summary",
  "checkout.summary.plan": "Plan",
  "checkout.summary.price": "Price",
  "checkout.summary.note":
    "New sites get {days} days free. Stripe shows the final amount before you pay.",
  "checkout.extraSites": "Need more sites later? Just reply to your license email.",
  "checkout.submit": "Continue to payment",
  "checkout.processing": "Redirecting…",
  "checkout.cancel": "Cancel",
  "checkout.errorTitle": "Could not start checkout",
  "checkout.errorDesc": "Please check the domains and try again. If the problem persists, contact us.",

  // FAQ
  "faq.eyebrow": "FAQ",
  "faq.title": "Frequently asked questions",
  "faq.subtitle": "Didn't find your answer? Ask EasyBot in the corner of the screen or contact us.",
  "faq.billing.q": "How do billing and the free trial work?",
  "faq.billing.a":
    "Plans are charged monthly or yearly by card, through Stripe. Sites that never had a license get {days} days free: you only pay if you don't cancel before the trial ends. The trial includes up to {replies} AI replies.",
  "faq.reply.q": "What counts as a reply?",
  "faq.reply.a":
    "Each answer the AI sends to a visitor counts as one reply. Answers that fail before any text appears don't count, and neither do the messages your visitors type.",
  "faq.quota.q": "What happens when I reach my monthly limit?",
  "faq.quota.a":
    "The chat pauses and visitors see a neutral \"assistant unavailable\" notice, with no extra charges. The limit resets on the 1st of each month, or right away if you upgrade your plan. You get an email when usage reaches 80% and 100% of the quota.",
  "faq.change.q": "Can I change plans or cancel?",
  "faq.change.a":
    "Yes, anytime, in the subscription portal (the link is in your license email). When you cancel, the chat keeps working until the end of the period you've already paid for.",
  "faq.sites.q": "How do I add or change sites?",
  "faq.sites.a":
    "Each site is a domain with its subdomains, and localhost always works, with a separate test quota. You choose the domains at checkout. To add or swap sites later, reply to your license email or contact us.",
  "faq.lifetime.q": "I bought a lifetime license. What changes?",
  "faq.lifetime.a":
    "Nothing: your key, your site and your chat keep working. Lifetime licenses only get a generous fair-use limit, announced in advance by email.",
  "faq.ownBackend.q": "Can I use my own backend and AI provider?",
  "faq.ownBackend.a":
    "Yes. The widget is free and MIT-licensed: point it to your server (api.proxyUrl, or data-proxy-url in the script tag) and use any provider, with no license. The plans are for those who want the AI hosted for them.",
  "faq.frameworks.q": "Which frameworks does it work with?",
  "faq.frameworks.a":
    "React 18 and 19 (Next.js, Vite, Remix, Astro), Vue 3.3+ and Nuxt, Angular, and Svelte or Solid through the <easy-chat> element. On WordPress, Shopify, Webflow or plain HTML, one script tag is enough: no install, no build step. SSR works out of the box.",
  "faq.data.q": "What happens to my visitors' conversations?",
  "faq.data.a":
    "We don't store message content. For each reply we only keep technical metadata (time, token count, origin domain, IP and browser) for billing and abuse prevention.",
  "faq.publicKey.q": "The key shows up in my site's code. Is that safe?",
  "faq.publicKey.a":
    "Yes. It's a public key, like a Google Maps key: every chat embedded on a site needs a visible identifier. It only answers on your domains and gives no access to your subscription or your data. Requests from localhost use a separate test quota, each visitor has a daily limit, and you get an email when usage reaches 80% of your quota (if you don't recognize the volume, we'll replace the key). Just don't put secrets in the system prompt: it's visible on the page too.",

  // CTA final
  "finalCta.title": "Put an AI assistant on your site today",
  "finalCta.subtitle": "{days} days free, set up in minutes, cancel anytime.",
  "finalCta.primary": "Start free trial",
  "finalCta.secondary": "Talk to us",

  // Rodapé
  "footer.tagline": "The AI chat widget for any website, with the AI included.",
  "footer.product": "Product",
  "footer.developers": "Developers",
  "footer.docs": "Documentation",
  "footer.npm": "npm package",
  "footer.company": "Company",
  "footer.about": "About",
  "footer.contact": "Contact",
  "footer.account": "Account",
  "footer.manage": "Manage subscription",
  "footer.support": "Support by email",
  "footer.rights": "All rights reserved.",

  // Chamada para o EasyBot
  "chatCta.label": "Ask the AI here",

  // EasyBot (widget de vendas da landing)
  "bot.subtitle": "Online",
  "bot.initialMessage": "Hi! Want to know how EasyChat works or which plan fits you?",

  // Página de sucesso
  "success.loading.title": "Finishing your order…",
  "success.loading.desc": "We're generating your key. This takes a few seconds.",
  "success.error.title": "We couldn't load your license",
  "success.error.desc":
    "Your payment is safe. The license key is also sent to your email; if it doesn't arrive in a few minutes, contact us.",
  "success.error.cta": "Contact support",
  "success.title.trial": "Your free trial has started!",
  "success.title.active": "Your subscription is active!",
  "success.title.lifetime": "Payment confirmed!",
  "success.subtitle": "Welcome to EasyChat {plan}.",
  "success.subtitleLifetime": "Welcome to EasyChat.",
  "success.key.label": "Your public key",
  "success.key.hint": "It will be visible in your site's code, and that's fine: it only answers on your domains.",
  "success.copy": "Copy",
  "success.copied": "Copied!",
  "success.copyToast": "Key copied.",
  "success.emailNote": "We also sent this key to your email.",
  "success.trialBadge": "Free trial",
  "success.plan.label": "Plan",
  "success.plan.quota": "{count} AI replies per month",
  "success.trialEnds": "Free until {date}, with up to {count} replies.",
  "success.renews": "Renews on {date}.",
  "success.endsOn": "Ends on {date}.",
  "success.domains.label": "Authorized sites",
  "success.domains.local": "Plus localhost and 127.0.0.1 for development, with a separate test quota.",
  "success.install.title": "Add it to your site",
  "success.docs": "Read the documentation",
  "success.manage": "Manage subscription",
  "success.home": "Back to home",

  // Sobre
  "about.eyebrow": "About",
  "about.title": "About EasyChat",
  "about.subtitle": "Making AI support simple for developers, whatever the stack.",
  "about.story.title": "Our story",
  "about.story.p1":
    "EasyChat was born from a real need. As developers, we were tired of complex integrations just to put a simple AI chat on our clients' websites.",
  "about.story.p2":
    "We wanted something plug-and-play, secure by default and fully customizable, without fighting against the library.",
  "about.story.p3":
    "Today the widget is open source and runs on React, Vue, Angular or any site with a script tag, and the hosted AI is offered as a subscription so that it keeps running and improving.",
  "about.values.title": "Our values",
  "about.values.simplicity.title": "Simplicity first",
  "about.values.simplicity.desc": "One component (or one tag) and one key. No setup marathons.",
  "about.values.dx.title": "Developer experience",
  "about.values.dx.desc": "Typed, documented and predictable, with sensible defaults.",
  "about.values.privacy.title": "Privacy and security",
  "about.values.privacy.desc": "The AI key stays on the server and message content isn't stored.",

  // Contato
  "contact.eyebrow": "Contact",
  "contact.title": "Talk to us",
  "contact.desc": "Questions about plans, adding sites or technical support? Send us a message.",
  "contact.whatsapp": "Chat on WhatsApp",
  "contact.email": "Send an email",

  // 404
  "notFound.title": "Page not found",
  "notFound.desc":
    "Looks like this conversation ended here. The page you're looking for doesn't exist or has moved.",
  "notFound.cta": "Back to home",
} satisfies Record<string, string>;

export type TranslationKey = keyof typeof en;
