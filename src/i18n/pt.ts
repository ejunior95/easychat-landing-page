import type { TranslationKey } from "./en";

/** Mesmas chaves do `en.ts` (o tipo obriga): chave nova entra nos dois arquivos. */
export const pt: Record<TranslationKey, string> = {
  // Acessibilidade
  "a11y.skip": "Pular para o conteúdo",

  // Navegação
  "nav.home": "Início do EasyChat",
  "nav.features": "Recursos",
  "nav.playground": "Playground",
  "nav.pricing": "Preços",
  "nav.faq": "FAQ",
  "nav.docs": "Docs",
  "nav.about": "Sobre",
  "nav.contact": "Contato",
  "nav.account": "Minha assinatura",
  "nav.cta": "Teste grátis",
  "nav.openMenu": "Abrir menu",
  "nav.language": "Mudar idioma",

  // Hero
  "hero.badge": "Novo: planos mensais com {days} dias grátis",
  "hero.title": "Um assistente de IA no seu site",
  "hero.titleHighlight": "em 2 minutos",
  "hero.subtitle":
    "React, Vue, Angular ou uma tag script em qualquer site. Uma chave e a IA já vem incluída: sem backend e sem chave de API para gerenciar.",
  "hero.cta.primary": "Começar teste grátis",
  "hero.cta.secondary": "Ver documentação",
  "hero.trust.trial": "{days} dias grátis",
  "hero.trust.cancel": "Cancele quando quiser",
  "hero.trust.mit": "Código aberto (MIT)",

  // Copiar
  "copy.copy": "Copiar",
  "copy.copied": "Copiado!",
  "copy.installLabel": "Copiar o comando de instalação",

  // Conversa de demonstração do hero
  "demo.label": "Exemplo de conversa com o widget do EasyChat",
  "demo.url": "sualoja.com.br",
  "demo.botName": "Assistente da loja",
  "demo.status": "Online",
  "demo.welcome": "Olá! Posso ajudar com entregas, trocas e pedidos.",
  "demo.user1": "Vocês entregam no Rio de Janeiro?",
  "demo.bot1":
    "Sim! A entrega para o Rio leva de 3 a 5 dias úteis, e o frete é grátis em compras acima de R$ 199.",
  "demo.user2": "E se não servir, posso trocar?",
  "demo.bot2": "Claro. Você tem 30 dias para trocar ou devolver, e a primeira troca é por nossa conta.",
  "demo.placeholder": "Digite sua mensagem…",
  "demo.poweredBy": "Oferecido por EasyChat",

  // Faixa de tecnologias
  "tech.label": "Funciona com a sua stack",

  // Recursos
  "features.eyebrow": "Recursos",
  "features.title": "Tudo que um chat de atendimento precisa. Nada para você construir.",
  "features.subtitle":
    "O widget, a IA e a camada de segurança já vêm prontos. Você só escreve o prompt.",
  "features.ai.title": "IA incluída",
  "features.ai.desc":
    "Sua chave pública libera a IA hospedada. Sem conta na OpenAI e sem backend: a chave da IA fica nos nossos servidores e nunca chega ao navegador. A infraestrutura, as atualizações e a proteção das credenciais ficam por nossa conta, para você focar no atendimento.",
  "features.ai.point1": "Sem backend para manter",
  "features.ai.point2": "Chave da IA só no servidor",
  "features.ai.point3": "Respostas mensais incluídas no plano",
  "features.streaming.title": "Respostas em tempo real",
  "features.streaming.desc":
    "As respostas aparecem palavra por palavra, com botão de parar, como nos apps de chat que seus visitantes já usam.",
  "features.streaming.sample": "Claro! O plano Pro inclui 5.000 respostas por mês e até 3 sites.",
  "features.domain.title": "Travada no seu domínio",
  "features.domain.desc":
    "Cada chave só responde nos sites que você cadastrou, além do localhost, que tem uma cota de testes à parte. Copiada para outro site, a chave é bloqueada.",
  "features.domain.allowed": "autorizado",
  "features.domain.blocked": "bloqueado",
  "features.brand.title": "A sua marca",
  "features.brand.desc": "Cores, título, avatar, posição e tema claro, escuro ou do sistema.",
  "features.i18n.title": "Português e inglês",
  "features.i18n.desc": "Textos da interface nos dois idiomas, trocáveis em tempo real.",
  "features.markdown.title": "Markdown e código",
  "features.markdown.desc": "Listas, tabelas, links e blocos de código aparecem formatados.",
  "features.mobile.title": "Tela cheia no celular",
  "features.mobile.desc": "Janela flutuante no desktop, tela cheia no celular.",

  // Como funciona
  "how.eyebrow": "Como funciona",
  "how.title": "No ar em três passos",
  "how.subtitle": "Do checkout à primeira resposta no seu site em poucos minutos.",
  "how.step1.title": "Assine e receba sua chave",
  "how.step1.desc":
    "Escolha um plano, informe o domínio do seu site e comece o teste grátis. A sua chave pública aparece na tela e chega por e-mail.",
  "how.step2.title": "Instale e configure",
  "how.step2.desc":
    "Rode um comando (ou adicione à mão o componente ou a tag script), cole a chave e descreva o seu negócio no prompt do sistema.",
  "how.step3.title": "Publique",
  "how.step3.desc":
    "Faça o deploy como sempre. O assistente atende seus visitantes 24 horas por dia, com as cores da sua marca.",

  // Assistente de instalação (CLI)
  "cli.eyebrow": "Assistente de instalação",
  "cli.title": "Um comando e está no seu projeto",
  "cli.subtitle": "Rode na raiz do projeto: o assistente faz poucas perguntas e escreve o código por você.",
  "cli.point.detect": "Reconhece React, Next.js, Vue, Nuxt, Angular, Svelte e Astro, e o seu gerenciador de pacotes",
  "cli.point.files": "Instala o pacote e cria o componente com a sua chave, sem mexer nos arquivos que você já tem",
  "cli.point.html": "Em WordPress ou HTML puro, entrega a tag script pronta para colar",
  "cli.note": "Requer Node.js 20.12 ou mais recente.",
  "cli.demo.title": "~/minha-loja",
  "cli.demo.label":
    "Animação: num terminal, o assistente de instalação detecta o projeto (Next.js, Nuxt ou Angular), pergunta o framework, a chave de licença e o idioma do chat, instala o pacote e cria o componente EasyChatWidget.",

  // Playground
  "playground.eyebrow": "Playground",
  "playground.title": "Teste com as suas configurações",
  "playground.subtitle":
    "Mude as opções e o chat de demonstração no canto da tela muda na hora. O código fica pronto para copiar em React, Vue, Angular ou HTML.",
  "playground.settings": "Configurações",
  "playground.reset": "Restaurar",
  "playground.field.title": "Título",
  "playground.field.subtitle": "Subtítulo",
  "playground.field.initialMessage": "Mensagem inicial",
  "playground.field.theme": "Tema",
  "playground.field.language": "Idioma do widget",
  "playground.field.position": "Posição",
  "playground.field.color": "Cor primária",
  "playground.theme.dark": "Escuro",
  "playground.theme.light": "Claro",
  "playground.theme.system": "Sistema",
  "playground.language.pt": "Português",
  "playground.language.en": "Inglês",
  "playground.position.bottomRight": "Inferior direita",
  "playground.position.bottomLeft": "Inferior esquerda",
  "playground.position.topRight": "Superior direita",
  "playground.position.topLeft": "Superior esquerda",
  "playground.color.preset": "Usar a cor {color}",
  "playground.color.custom": "Cor personalizada",
  "playground.hint": "O chat de demonstração está no canto da tela. As respostas dele são simuladas.",
  "playground.tab.code": "Código",
  "playground.tab.install": "Instalação",
  "playground.default.title": "Meu Assistente",
  "playground.default.subtitle": "Responde na hora",
  "playground.default.initialMessage": "Olá! Mude as configurações e veja a mágica ✨",
  "playground.code.licenseComment": "Sua chave pública EasyChat (IA incluída, sem backend)",
  "playground.code.proxyComment": "...ou o seu próprio backend:",

  // Seletor de framework e passos de instalação (Playground e /success)
  "framework.label": "Escolha o seu framework",
  "install.package": "Instale o pacote",
  "install.react.css": "Importe o CSS uma vez (ex.: no main.tsx ou no app/layout.tsx)",
  "install.react.component": "Adicione o componente com a sua chave pública",
  "install.vue.component": "Adicione o componente com a sua chave pública (sem CSS para importar)",
  "install.angular.component": "Crie um componente com o elemento <easy-chat>",
  "install.angular.app": "Importe-o no seu app e coloque no template",
  "install.html.tag": "Cole antes do </body>: sem instalar nada e sem build",
  "install.cli.title": "Atalho: deixe o assistente fazer",
  "install.cli.hint": "Rode na raiz do projeto: ele instala o pacote e cria o componente. Prefere fazer à mão? Siga os passos abaixo.",
  "install.cli.hintKey": "A sua chave já está no comando. Rode na raiz do projeto: ele instala o pacote e cria o componente. Ou siga os passos abaixo.",

  // Casos de uso
  "usecases.eyebrow": "Casos de uso",
  "usecases.title": "Um widget, vários atendimentos",
  "usecases.subtitle": "Exemplos do que o assistente faz com um bom prompt do sistema.",
  "usecases.example": "Exemplo",
  "usecases.prompt": "Prompt sugerido",
  "usecases.store.title": "Loja virtual",
  "usecases.store.desc": "Responde sobre frete, tamanhos e trocas, e indica o produto certo.",
  "usecases.store.user": "O tênis preto veste normal?",
  "usecases.store.bot":
    "Ele é um pouco justo: a maioria dos clientes compra um número acima. Quer a tabela de medidas?",
  "usecases.store.prompt":
    "Você é o assistente da Loja Acme. Responda sobre frete (grátis acima de R$ 199, de 3 a 5 dias), trocas (30 dias) e tamanhos. Seja breve e simpático.",
  "usecases.saas.title": "Suporte de SaaS",
  "usecases.saas.desc": "Explica recursos e planos e guia o usuário nas tarefas mais comuns.",
  "usecases.saas.user": "Como convido minha equipe?",
  "usecases.saas.bot":
    "Vá em Configurações → Equipe → Convidar e informe os e-mails. Os convites valem por 7 dias.",
  "usecases.saas.prompt":
    "Você é o assistente de suporte do TaskFlow, um app de gestão de projetos. Responda só sobre o produto, passo a passo. Se não souber, sugira o e-mail suporte@taskflow.com.",
  "usecases.services.title": "Serviços com agendamento",
  "usecases.services.desc":
    "Tira dúvidas sobre serviços e preços e leva o visitante para a página de agendamento.",
  "usecases.services.user": "Tem horário no sábado?",
  "usecases.services.bot":
    "Atendemos aos sábados, das 9h às 13h. Reserve seu horário na nossa página de agendamento e receba a confirmação por e-mail.",
  "usecases.services.prompt":
    "Você é o assistente da Clínica Sorriso. Informe os horários (seg. a sex., das 8h às 18h; sáb., das 9h às 13h), serviços e valores, e sempre convide o visitante a agendar em clinicasorriso.com.br/agendar.",

  // Preços
  "pricing.eyebrow": "Preços",
  "pricing.title": "Planos simples, que crescem com você",
  "pricing.subtitle": "IA incluída em todos os planos. Comece com {days} dias grátis e cancele quando quiser.",
  "pricing.billing.label": "Período de cobrança",
  "pricing.billing.month": "Mensal",
  "pricing.billing.year": "Anual",
  "pricing.billing.yearBadge": "2 meses grátis",
  "pricing.currency.label": "Moeda",
  "pricing.perMonth": "/mês",
  "pricing.perYear": "/ano",
  "pricing.yearEquivalent": "Equivale a {price}/mês",
  "pricing.popular": "Mais escolhido",
  "pricing.plan.starter.desc": "Para um site pessoal ou um pequeno negócio.",
  "pricing.plan.pro.desc": "Para negócios em crescimento e agências com alguns sites.",
  "pricing.plan.business.desc": "Para sites com muito tráfego e agências com muitos clientes.",
  "pricing.feature.replies": "{count} respostas de IA por mês",
  "pricing.feature.sitesOne": "1 site (domínio e subdomínios)",
  "pricing.feature.sitesMany": "Até {count} sites",
  "pricing.feature.ai": "IA incluída, sem chave de API",
  "pricing.feature.widget": "Streaming, temas e Markdown",
  "pricing.feature.support": "Suporte por e-mail",
  "pricing.cta": "Começar {days} dias grátis",
  "pricing.ctaNote": "Cartão necessário. Cancele antes do fim do teste e não pague nada.",
  "pricing.free.title": "Open Source",
  "pricing.free.price": "Grátis",
  "pricing.free.desc":
    "Use o widget com o seu próprio backend e provedor de IA. Licença MIT, sem chave nem assinatura.",
  "pricing.free.cta": "Ver no npm",
  "pricing.compare.toggle": "Comparar planos",
  "pricing.compare.feature": "Recurso",
  "pricing.compare.replies": "Respostas de IA por mês",
  "pricing.compare.sites": "Sites",
  "pricing.compare.ai": "IA incluída",
  "pricing.compare.widget": "Streaming, temas e Markdown",
  "pricing.compare.trial": "{days} dias grátis",
  "pricing.compare.support": "Suporte por e-mail",
  "pricing.compare.included": "Incluído",
  "pricing.trust.stripe": "Pagamento seguro pelo Stripe",
  "pricing.trust.cancel": "Cancele quando quiser, em poucos cliques",
  "pricing.trust.trial": "{days} dias grátis para testar",
  "pricing.lifetimeNote": "Já tem licença vitalícia? Ela continua valendo, sem você precisar fazer nada.",
  "pricing.canceled.title": "Pagamento cancelado",
  "pricing.canceled.desc": "Nenhuma cobrança foi feita. Você pode escolher um plano de novo quando quiser.",

  // Checkout
  "checkout.title": "Configure o plano {plan}",
  "checkout.description":
    "Em quais sites você vai usar o EasyChat? A sua chave só vai responder nesses domínios e nos subdomínios, além do localhost para testes.",
  "checkout.domains.label": "Domínios dos sites",
  "checkout.domains.hint": "{used} de {max} sites. Pressione Enter ou vírgula para adicionar.",
  "checkout.domains.placeholder": "exemplo.com.br",
  "checkout.domains.add": "Adicionar",
  "checkout.domains.remove": "Remover {domain}",
  "checkout.error.invalid": "Informe um domínio válido, como exemplo.com.br.",
  "checkout.error.local": "localhost e 127.0.0.1 já estão incluídos.",
  "checkout.error.duplicate": "Esse domínio já está na lista.",
  "checkout.error.limit": "O plano {plan} permite até {max} site(s). Escolha um plano maior para mais.",
  "checkout.summary.title": "Resumo",
  "checkout.summary.plan": "Plano",
  "checkout.summary.price": "Valor",
  "checkout.summary.note":
    "Sites novos ganham {days} dias grátis. O Stripe mostra o valor final antes do pagamento.",
  "checkout.extraSites": "Precisa de mais sites depois? É só responder o e-mail da licença.",
  "checkout.submit": "Ir para o pagamento",
  "checkout.processing": "Redirecionando…",
  "checkout.cancel": "Cancelar",
  "checkout.errorTitle": "Não foi possível iniciar o pagamento",
  "checkout.errorDesc": "Confira os domínios e tente novamente. Se o problema continuar, fale com a gente.",

  // FAQ
  "faq.eyebrow": "FAQ",
  "faq.title": "Perguntas frequentes",
  "faq.subtitle": "Não achou sua resposta? Pergunte ao EasyBot no canto da tela ou fale com a gente.",
  "faq.billing.q": "Como funcionam a cobrança e o teste grátis?",
  "faq.billing.a":
    "Os planos são cobrados por mês ou por ano no cartão, pelo Stripe. Sites que nunca tiveram licença ganham {days} dias grátis: você só paga se não cancelar antes do fim do teste. O teste inclui até {replies} respostas de IA.",
  "faq.reply.q": "O que conta como uma resposta?",
  "faq.reply.a":
    "Cada resposta que a IA envia a um visitante conta como uma. Respostas que falham antes de aparecer qualquer texto não contam, nem as mensagens que os visitantes digitam.",
  "faq.quota.q": "O que acontece quando a cota do mês acaba?",
  "faq.quota.a":
    "O chat pausa e os visitantes veem um aviso neutro de \"assistente indisponível\", sem cobrança extra. A cota renova todo dia 1º, ou na hora se você mudar para um plano maior. Você recebe um e-mail quando o uso chega a 80% e a 100% da cota.",
  "faq.change.q": "Posso trocar de plano ou cancelar?",
  "faq.change.a":
    "Sim, quando quiser, no portal da assinatura (o link está no e-mail da licença). Ao cancelar, o chat continua funcionando até o fim do período já pago.",
  "faq.sites.q": "Como adiciono ou troco sites?",
  "faq.sites.a":
    "Cada site é um domínio com os subdomínios, e localhost sempre funciona, com uma cota de testes à parte. Você escolhe os domínios no checkout. Para adicionar ou trocar sites depois, responda o e-mail da licença ou fale com a gente.",
  "faq.lifetime.q": "Comprei a licença vitalícia. O que muda?",
  "faq.lifetime.a":
    "Nada: sua chave, seu site e seu chat continuam funcionando. As licenças vitalícias só passam a ter um limite de uso justo e generoso, avisado antes por e-mail.",
  "faq.ownBackend.q": "Posso usar meu próprio backend e provedor de IA?",
  "faq.ownBackend.a":
    "Sim. O widget é grátis e tem licença MIT: aponte para o seu servidor (api.proxyUrl, ou data-proxy-url na tag script) e use qualquer provedor, sem licença. Os planos são para quem quer a IA hospedada.",
  "faq.frameworks.q": "Com quais frameworks funciona?",
  "faq.frameworks.a":
    "React 18 e 19 (Next.js, Vite, Remix, Astro), Vue 3.3+ e Nuxt, Angular, e Svelte ou Solid pelo elemento <easy-chat>. No WordPress, Shopify, Webflow ou HTML puro, basta uma tag script: sem instalar nada e sem build. Funciona com SSR sem configuração.",
  "faq.data.q": "O que acontece com as conversas dos visitantes?",
  "faq.data.a":
    "Não guardamos o conteúdo das mensagens. De cada resposta, só registramos metadados técnicos (horário, quantidade de tokens, domínio de origem, IP e navegador) para cobrança e prevenção de abuso.",
  "faq.publicKey.q": "A chave aparece no código do meu site. É seguro?",
  "faq.publicKey.a":
    "Sim. É uma chave pública, como a do Google Maps: todo chat instalado num site precisa de um identificador visível. Ela só responde nos seus domínios e não dá acesso à sua assinatura nem aos seus dados. O localhost tem uma cota de testes à parte, cada visitante tem um limite diário e você recebe um e-mail quando o uso chega a 80% da cota (se não reconhecer o volume, trocamos a chave). Só não coloque segredos no prompt do sistema: ele também fica visível na página.",

  // CTA final
  "finalCta.title": "Coloque um assistente de IA no seu site hoje",
  "finalCta.subtitle": "{days} dias grátis, instalação em minutos, cancele quando quiser.",
  "finalCta.primary": "Começar teste grátis",
  "finalCta.secondary": "Fale com a gente",

  // Rodapé
  "footer.tagline": "O widget de chat com IA para qualquer site, com a IA incluída.",
  "footer.product": "Produto",
  "footer.developers": "Desenvolvedores",
  "footer.docs": "Documentação",
  "footer.npm": "Pacote npm",
  "footer.company": "Empresa",
  "footer.about": "Sobre",
  "footer.contact": "Contato",
  "footer.account": "Conta",
  "footer.manage": "Gerenciar assinatura",
  "footer.support": "Suporte por e-mail",
  "footer.rights": "Todos os direitos reservados.",

  // Chamada para o EasyBot
  "chatCta.label": "Tire dúvidas com a IA aqui",

  // EasyBot (widget de vendas da landing)
  "bot.subtitle": "Online",
  "bot.initialMessage": "Olá! Quer saber como o EasyChat funciona ou qual plano combina com você?",

  // Página de sucesso
  "success.loading.title": "Finalizando seu pedido…",
  "success.loading.desc": "Estamos gerando a sua chave. Leva poucos segundos.",
  "success.error.title": "Não conseguimos carregar sua licença",
  "success.error.desc":
    "Seu pagamento está seguro. A chave também é enviada para o seu e-mail; se ela não chegar em alguns minutos, fale com a gente.",
  "success.error.cta": "Falar com o suporte",
  "success.title.trial": "Seu teste grátis começou!",
  "success.title.active": "Sua assinatura está ativa!",
  "success.title.lifetime": "Pagamento confirmado!",
  "success.subtitle": "Boas-vindas ao EasyChat {plan}.",
  "success.subtitleLifetime": "Boas-vindas ao EasyChat.",
  "success.key.label": "Sua chave pública",
  "success.key.hint": "Ela fica visível no código do seu site, e tudo bem: só responde nos seus domínios.",
  "success.copy": "Copiar",
  "success.copied": "Copiado!",
  "success.copyToast": "Chave copiada.",
  "success.emailNote": "Também enviamos esta chave para o seu e-mail.",
  "success.trialBadge": "Teste grátis",
  "success.plan.label": "Plano",
  "success.plan.quota": "{count} respostas de IA por mês",
  "success.trialEnds": "Grátis até {date}, com até {count} respostas.",
  "success.renews": "Renova em {date}.",
  "success.endsOn": "Termina em {date}.",
  "success.domains.label": "Sites autorizados",
  "success.domains.local": "Além de localhost e 127.0.0.1 para desenvolvimento, com uma cota de testes à parte.",
  "success.install.title": "Adicione ao seu site",
  "success.docs": "Ler a documentação",
  "success.manage": "Gerenciar assinatura",
  "success.home": "Voltar ao início",

  // Sobre
  "about.eyebrow": "Sobre",
  "about.title": "Sobre o EasyChat",
  "about.subtitle": "Simplificando o atendimento com IA para desenvolvedores, seja qual for a stack.",
  "about.story.title": "Nossa história",
  "about.story.p1":
    "O EasyChat nasceu de uma necessidade real. Como desenvolvedores, estávamos cansados de integrações complexas só para colocar um chat de IA simples nos sites dos nossos clientes.",
  "about.story.p2":
    "Queríamos algo plug-and-play, seguro por padrão e totalmente personalizável, sem precisar lutar contra a biblioteca.",
  "about.story.p3":
    "Hoje o widget é open source e roda em React, Vue, Angular ou em qualquer site com uma tag script, e a IA hospedada é oferecida por assinatura para continuar no ar e evoluindo.",
  "about.values.title": "Nossos valores",
  "about.values.simplicity.title": "Simplicidade primeiro",
  "about.values.simplicity.desc": "Um componente (ou uma tag) e uma chave. Sem maratona de configuração.",
  "about.values.dx.title": "Experiência do desenvolvedor",
  "about.values.dx.desc": "Tipado, documentado e previsível, com padrões sensatos.",
  "about.values.privacy.title": "Privacidade e segurança",
  "about.values.privacy.desc": "A chave da IA fica no servidor e o conteúdo das mensagens não é guardado.",

  // Contato
  "contact.eyebrow": "Contato",
  "contact.title": "Fale com a gente",
  "contact.desc": "Dúvidas sobre planos, inclusão de sites ou suporte técnico? Mande uma mensagem.",
  "contact.whatsapp": "Conversar no WhatsApp",
  "contact.email": "Enviar um e-mail",

  // 404
  "notFound.title": "Página não encontrada",
  "notFound.desc":
    "Parece que a conversa parou por aqui. A página que você procura não existe ou mudou de lugar.",
  "notFound.cta": "Voltar ao início",
};
