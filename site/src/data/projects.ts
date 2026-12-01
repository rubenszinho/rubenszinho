// Every project on the site, in English and Portuguese. The home page shows
// the `featured` ones in its carousel (in this order) and lists all of them;
// each has its own page at /projects/<slug>. Pictures are screenshots of the
// live sites (assets/projects/<image>-{1600,900}.webp); projects without a
// public site show a cover with their logo instead.
import type { L } from '../i18n';

export type Group = 'founded' | 'rubrion' | 'mt2' | 'other';

export interface Project {
  slug: string;
  name: L;
  organization?: L;
  logoSrc: string;
  /** A version of the logo for the dark theme. */
  darkLogoSrc?: string;
  /** Brand colours kept (no monochrome filter). */
  colorLogo?: boolean;
  isWhiteLogo?: boolean;
  description: L;
  highlights: L<string[]>;
  role?: L;
  stack: string[];
  links: { github?: string; website?: string; playStore?: string };
  type: 'founded' | 'work' | 'open-source';
  group: Group;
  image?: string;
}

const MEDIA = 'https://media.rubenszinho.dev';

export const featured = ["rubry", "colmeia", "dexplan", "vizionari", "edgeletter", "curriclean", "gestus", "barbearia-plus", "tattoo-plus", "geo-brand-monitor"];

export const projects: Project[] = [
  {
    slug: "rubrion",
    name: { en: "Rubrion", pt: "Rubrion" },
    logoSrc: "/logo-rubrion.svg",
    description: {
      en: "Software studio: custom software and AI agents on the client's own infrastructure, plus our own SaaS and open-source libraries.",
      pt: "Estúdio de software: software e agentes de IA sob medida na infraestrutura do cliente, além de SaaS próprios e bibliotecas open source.",
    },
    highlights: {
      en: ["Products: the Rubry agent platform, EdgeLetter, CurriClean, Gestus, Barbearia Plus and Tattoo Plus.", "Open-source agent libraries published on npm."],
      pt: ["Produtos: a plataforma de agentes Rubry, EdgeLetter, CurriClean, Gestus, Barbearia Plus e Tattoo Plus.", "Bibliotecas open source de agentes publicadas no npm."],
    },
    role: {en: "Founder", pt: "Fundador"},
    stack: ["Cloudflare Workers", "Astro", "TypeScript"],
    links: { github: "https://github.com/rubrion", website: "https://rubrion.ai" },
    type: 'founded',
    group: 'founded',
    image: "rubrion",
  },
  {
    slug: "mondesa",
    name: { en: "MonDesa", pt: "MonDesa" },
    logoSrc: `${MEDIA}/partners/mondesa.png`,
    description: {
      en: "Landslide-monitoring IoT platform with sensors and backend infrastructure, plus a machine-learning wildfire-risk predictor (frp.mondesa.org) on SISAM environmental data.",
      pt: "Plataforma IoT de Monitoramento de Deslizamentos com sensores e backend, além de um preditor de risco de incêndio com machine learning (frp.mondesa.org) sobre dados ambientais do SISAM.",
    },
    highlights: {
      en: ["ESP32 + LoRa/Wi-Fi/4G sensors with Go/Mosquitto backend.", "Technical partnership with CEMADEN for municipal integration."],
      pt: ["Sensores ESP32 + LoRa/Wi-Fi/4G com backend Go/Mosquitto.", "Parceria técnica com CEMADEN para integração municipal."],
    },
    role: {en: "Founder", pt: "Fundador"},
    stack: ["ESP32", "LoRa", "Go", "Mosquitto", "FastAPI", "React"],
    links: { github: "https://github.com/MonDesa/mondesa-web-client", website: "https://mondesa.org" },
    type: 'founded',
    group: 'founded',
    image: "mondesa",
  },
  {
    slug: "rubry",
    name: { en: "Rubry", pt: "Rubry" },
    organization: { en: "Rubrion", pt: "Rubrion" },
    logoSrc: "https://rubrion.ai/logos/rubry.svg",
    description: {
      en: "Your own AI agent, on your infrastructure: a platform to build, test and share agents, with an Agent Hub and Android/iOS apps.",
      pt: "Seu próprio agente de IA, na sua infraestrutura: plataforma para criar, testar e compartilhar agentes, com Hub de agentes e apps Android/iOS.",
    },
    highlights: {
      en: ["Cloudflare Workers, Mastra and Workers AI, with prepaid credit and Stripe.", "Open-source template to deploy your own agents."],
      pt: ["Cloudflare Workers, Mastra e Workers AI, com crédito pré-pago e Stripe.", "Template open source para publicar seus próprios agentes."],
    },
    role: {en: "Founder, built it end to end", pt: "Fundador, construí de ponta a ponta"},
    stack: ["Cloudflare Workers", "Mastra", "Workers AI", "D1", "Astro", "React", "Capacitor", "Stripe"],
    links: { github: "https://github.com/rubrion/rubry", website: "https://rubry.ai" },
    type: 'work',
    group: 'rubrion',
    image: "rubry",
  },
  {
    slug: "agent-libraries",
    name: { en: "Agent libraries: mastra-cloudflare & Beholder", pt: "Bibliotecas de agentes: mastra-cloudflare e Beholder" },
    organization: { en: "Rubrion", pt: "Rubrion" },
    logoSrc: "/logo-rubrion.svg",
    description: {
      en: "Open-source npm packages for running AI agents on Cloudflare and putting an assistant inside any app.",
      pt: "Pacotes open source no npm para rodar agentes de IA na Cloudflare e colocar um assistente em qualquer app.",
    },
    highlights: {
      en: ["Mastra agents behind an OpenAI-compatible server, with D1 memory and tools.", "Beholder: agent Worker, gateway with budgets, and a React chat."],
      pt: ["Agentes Mastra atrás de um servidor compatível com a OpenAI, com memória no D1 e ferramentas.", "Beholder: Worker de agentes, gateway com orçamento e chat em React."],
    },
    role: {en: "Author and maintainer", pt: "Autor e mantenedor"},
    stack: ["Mastra", "Cloudflare Workers", "Workers AI", "D1", "Hono", "React", "TypeScript"],
    links: { github: "https://github.com/rubrion/mastra-cloudflare", website: "https://www.npmjs.com/org/rubrion" },
    type: 'open-source',
    group: 'rubrion',
    image: "agent-libraries",
  },
  {
    slug: "edgeletter",
    name: { en: "EdgeLetter", pt: "EdgeLetter" },
    organization: { en: "Rubrion", pt: "Rubrion" },
    logoSrc: "/logos/edgeletter.svg",
    description: {
      en: "Self-serve newsletter and blog platform: anyone gets a blog and a newsletter on their own address.",
      pt: "Plataforma self-service de newsletter e blog: qualquer pessoa ganha blog e newsletter no próprio endereço.",
    },
    highlights: {
      en: ["One Worker with Astro SSR, D1, R2, Queues and Resend.", "Stripe plans and custom domains through Cloudflare for SaaS."],
      pt: ["Um Worker com Astro SSR, D1, R2, Queues e Resend.", "Planos pelo Stripe e domínio próprio via Cloudflare for SaaS."],
    },
    role: {en: "Built it end to end", pt: "Construí de ponta a ponta"},
    stack: ["Astro", "Cloudflare Workers", "D1", "R2", "Queues", "Resend", "Stripe"],
    links: { github: "https://github.com/rubrion/edgeletter", website: "https://edgeletter.blog" },
    type: 'open-source',
    group: 'rubrion',
    image: "edgeletter",
  },
  {
    slug: "curriclean",
    name: { en: "CurriClean", pt: "CurriClean" },
    organization: { en: "Rubrion", pt: "Rubrion" },
    logoSrc: "https://curriclean.com/brand/curriclean-mark-tight.png",
    description: {
      en: "AI job-search assistant: CV fit score, gaps, tailored CV and interview questions, plus an application board.",
      pt: "Assistente de busca de emprego com IA: nota de aderência, lacunas, currículo adaptado e perguntas de entrevista, com quadro de candidaturas.",
    },
    highlights: {
      en: ["Hono API with D1, KV and Workers AI; Next.js 16 on Workers.", "The CV is never stored; free daily credit and Stripe packs."],
      pt: ["API em Hono com D1, KV e Workers AI; Next.js 16 no Workers.", "O currículo nunca é guardado; crédito grátis diário e pacotes pelo Stripe."],
    },
    role: {en: "Built it end to end", pt: "Construí de ponta a ponta"},
    stack: ["Hono", "D1", "KV", "Workers AI", "Next.js", "Stripe"],
    links: { github: "https://github.com/rubrion/curriclean", website: "https://curriclean.com" },
    type: 'open-source',
    group: 'rubrion',
    image: "curriclean",
  },
  {
    slug: "gestus",
    name: { en: "Gestus", pt: "Gestus" },
    organization: { en: "Rubrion", pt: "Rubrion" },
    logoSrc: "https://gestus.app.br/vendor/marca/gestus-simbolo.svg",
    description: {
      en: "The architect's AI: remembers deadlines, checks drawings against rules and the brief, organises phases and hours.",
      pt: "A IA do arquiteto: lembra prazos, confere pranchas contra o regulamento e o briefing, organiza fases e horas.",
    },
    highlights: {
      en: ["Five Workers: Hono API on D1, Mastra assistant, Astro + React app, admin, site.", "Android app and Playwright end-to-end tests with accessibility checks."],
      pt: ["Cinco Workers: API em Hono com D1, assistente Mastra, app em Astro + React, admin e site.", "App Android e testes ponta a ponta com Playwright e acessibilidade."],
    },
    role: {en: "Built it end to end", pt: "Construí de ponta a ponta"},
    stack: ["Hono", "D1", "Mastra", "Workers AI", "Astro", "React", "Capacitor", "Playwright"],
    links: { website: "https://gestus.app.br" },
    type: 'work',
    group: 'rubrion',
    image: "gestus",
  },
  {
    slug: "barbearia-plus",
    name: { en: "Barbearia Plus", pt: "Barbearia Plus" },
    organization: { en: "Rubrion Plus", pt: "Rubrion Plus" },
    logoSrc: "/logos/barbearia-plus.svg",
    colorLogo: true,
    description: {
      en: "Online booking, walk-in queue and finances for barbershops, with no commission per cut. One Worker serves every niche of the Rubrion Plus family.",
      pt: "Agenda online, fila por ordem de chegada e finanças para barbearias, sem comissão por corte. Um só Worker atende todos os nichos da família Rubrion Plus.",
    },
    highlights: {
      en: ["Booking page at the shop's own link, a WhatsApp attendant that books times, Google Calendar sync and a walk-in queue checked by location.", "Payments, tips, commissions and chair rent per professional, finance reports and CSV; Pro plan through Asaas."],
      pt: ["Página de agendamento no link da própria loja, atendente no WhatsApp que marca horários, sincronia com Google Agenda e fila por ordem de chegada conferida pela localização.", "Recebimentos, gorjetas, comissões e aluguel de cadeira por profissional, relatórios financeiros e CSV; plano Pro pelo Asaas."],
    },
    role: { en: "Built it end to end", pt: "Construí de ponta a ponta" },
    stack: ["Astro", "React", "Cloudflare Workers", "D1", "Durable Objects", "Drizzle", "Asaas", "Capacitor"],
    links: { website: "https://barbearia.plus" },
    type: 'work',
    group: 'rubrion',
    image: "barbearia-plus",
  },
  {
    slug: "tattoo-plus",
    name: { en: "Tattoo Plus", pt: "Tattoo Plus" },
    organization: { en: "Rubrion Plus", pt: "Rubrion Plus" },
    logoSrc: "/logos/tattoo-plus.svg",
    colorLogo: true,
    description: {
      en: "Booking and finances for tattoo studios, with Pix deposits that go straight to the studio: the session is held until the deposit arrives.",
      pt: "Agenda e finanças para estúdios de tatuagem, com sinal via Pix direto para o estúdio: a sessão fica reservada até o sinal chegar.",
    },
    highlights: {
      en: ["Pix deposit (BR Code with the exact amount, no payment provider or fee); unpaid holds expire and free the time.", "Booking page at the shop's own link, a WhatsApp attendant that books times, Google Calendar sync and a walk-in queue checked by location."],
      pt: ["Sinal via Pix (BR Code com o valor exato, sem intermediário nem taxa); reservas não pagas expiram e liberam o horário.", "Página de agendamento no link da própria loja, atendente no WhatsApp que marca horários, sincronia com Google Agenda e fila por ordem de chegada conferida pela localização."],
    },
    role: { en: "Built it end to end", pt: "Construí de ponta a ponta" },
    stack: ["Astro", "React", "Cloudflare Workers", "D1", "Durable Objects", "Drizzle", "Asaas", "Capacitor"],
    links: { website: "https://tattoo.plus" },
    type: 'work',
    group: 'rubrion',
    image: "tattoo-plus",
  },
  {
    slug: "colmeia",
    name: { en: "ColmeIA", pt: "ColmeIA" },
    organization: { en: "MT2 Data", pt: "MT2 Data" },
    logoSrc: "/logos/colmeia.png",
    colorLogo: true,
    description: {
      en: "AI for farm operations: agents that bring each farm's data into the WhatsApp conversations the team already has.",
      pt: "IA para operações agrícolas: agentes que levam os dados de cada fazenda para as conversas de WhatsApp que a equipe já tem.",
    },
    highlights: {
      en: ["11 Cloudflare Workers plus agent services, behind Tunnel and Access.", "Integrated with John Deere Operations Center, Syngenta Cropwise, Solinftec and Protheus ERP."],
      pt: ["11 Cloudflare Workers e serviços de agentes, atrás de Tunnel e Access.", "Integrada ao John Deere Operations Center, Syngenta Cropwise, Solinftec e ERP Protheus."],
    },
    role: {en: "Created and lead the platform", pt: "Criei e lidero a plataforma"},
    stack: ["Cloudflare Workers", "FastAPI", "OpenAI tool calling", "WhatsApp", "Cloudflare Tunnel", "Grafana"],
    links: { website: "https://colmeia.agr.br" },
    type: 'work',
    group: 'mt2',
    image: "colmeia",
  },
  {
    slug: "dexplan",
    name: { en: "Dexplan (Dexco)", pt: "Dexplan (Dexco)" },
    organization: { en: "MT2 Data", pt: "MT2 Data" },
    logoSrc: "/logos/dexplan.svg",
    description: {
      en: "Production-planning platform that schedules orders against plant capacity, seller quotas and client limits.",
      pt: "Plataforma de planejamento de produção que agenda pedidos respeitando capacidade da fábrica, cotas de vendedores e limites de clientes.",
    },
    highlights: {
      en: ["Linear-programming optimizer (PuLP/CBC) with FastAPI, Celery and PostgreSQL.", "Drag-and-drop React planner with role-based access."],
      pt: ["Otimizador de programação linear (PuLP/CBC) com FastAPI, Celery e PostgreSQL.", "Planejador em React com arrastar e soltar e acesso por perfil."],
    },
    role: {en: "Created the platform", pt: "Criei a plataforma"},
    stack: ["FastAPI", "PuLP (CBC)", "Celery", "Redis", "PostgreSQL", "React"],
    links: { website: "https://dexplan.app" },
    type: 'work',
    group: 'mt2',
    image: "dexplan",
  },
  {
    slug: "vizionari",
    name: { en: "Vizionari", pt: "Vizionari" },
    organization: { en: "MT2 Data", pt: "MT2 Data" },
    logoSrc: "/logos/vizionari.svg",
    darkLogoSrc: "/logos/vizionari-dark.svg",
    colorLogo: true,
    description: {
      en: "Forecasting and scenario planning with an AI agent, built as a white-label product for Mercedes-Benz and Gerdau; moved off Shiny onto React and Cloudflare Workers.",
      pt: "Previsão e simulação de cenários com um agente de IA, feito como produto white-label para Mercedes-Benz e Gerdau; migrado do Shiny para React e Cloudflare Workers.",
    },
    highlights: {
      en: ["R forecast engines (82 models across 15 sectors for Gerdau).", "Asynchronous R scenario-simulation service for what-if shocks."],
      pt: ["Motores de previsão em R (82 modelos em 15 setores para a Gerdau).", "Serviço assíncrono em R para simular cenários de choque."],
    },
    role: {en: "Built the white-label product and the R simulation service", pt: "Construí o produto white-label e o serviço de simulação em R"},
    stack: ["React", "Cloudflare Workers", "R", "Docker", "Mastra"],
    links: { website: "https://mt2data.com/products/vizionari/" },
    type: 'work',
    group: 'mt2',
    image: "vizionari",
  },
  {
    slug: "datalake",
    name: { en: "MT2 Datalake", pt: "MT2 Datalake" },
    organization: { en: "MT2 Data", pt: "MT2 Data" },
    logoSrc: "/logos/datalake.svg",
    colorLogo: true,
    description: {
      en: "OAuth2 API gateway serving a 2,487-series economic data lake to enterprise clients, by subscription.",
      pt: "Gateway de API com OAuth2 que entrega a clientes corporativos um data lake de 2.487 séries econômicas, por assinatura.",
    },
    highlights: {
      en: ["Cloudflare Workers, R2 and KV, synced hourly by Airflow.", "Admin dashboard behind Zero Trust and a read-only data assistant."],
      pt: ["Cloudflare Workers, R2 e KV, sincronizados de hora em hora pelo Airflow.", "Painel admin atrás de Zero Trust e assistente de dados somente leitura."],
    },
    role: {en: "Sole author of the API gateway", pt: "Autor único do gateway de API"},
    stack: ["Cloudflare Workers", "R2", "KV", "OAuth2", "Airflow", "Astro"],
    links: { website: "https://mt2data.com/products/datalake/" },
    type: 'work',
    group: 'mt2',
    image: "datalake",
  },
  {
    slug: "geo-brand-monitor",
    name: { en: "GEO Brand Monitor", pt: "GEO Brand Monitor" },
    organization: { en: "Rubrion (consultancy)", pt: "Rubrion (consultoria)" },
    logoSrc: "/logos/geobrandmonitor.png",
    darkLogoSrc: "/logos/geobrandmonitor-dark.png",
    colorLogo: true,
    description: {
      en: "Tracks how brands appear in AI search and chat answers, with scheduled reports.",
      pt: "Monitora como as marcas aparecem nas respostas de buscas e chats com IA, com relatórios agendados.",
    },
    highlights: {
      en: ["FastAPI, SQLModel and PostgreSQL with pgvector; Next.js 16 frontend.", "Runs on Google Cloud Run with Cloud SQL and Pub/Sub."],
      pt: ["FastAPI, SQLModel e PostgreSQL com pgvector; frontend em Next.js 16.", "Roda no Google Cloud Run com Cloud SQL e Pub/Sub."],
    },
    role: { en: "Consultancy through Rubrion, Aug 2025 to Dec 2026: engineering, delivery and AI search (GEO) strategy", pt: "Consultoria pela Rubrion, ago 2025 a dez 2026: engenharia, entrega e estratégia de busca com IA (GEO)" },
    stack: ["FastAPI", "SQLModel", "PostgreSQL", "pgvector", "Next.js", "Cloud Run", "Pub/Sub"],
    links: { website: "https://geobrandmonitor.com" },
    type: 'work',
    group: 'rubrion',
    image: "geobrandmonitor",
  },
  {
    slug: "bioexame",
    name: { en: "Bioexame Website & Portal", pt: "Bioexame Website & Portal" },
    organization: { en: "Rubrion", pt: "Rubrion" },
    logoSrc: `${MEDIA}/partners/bioexame.png`,
    description: {
      en: "Official website and patient portal for laboratory services access.",
      pt: "Site oficial e portal do paciente para acesso a serviços laboratoriais.",
    },
    highlights: {
      en: ["Seamless patient experience for lab services and results.", "Secure digital portal with modern UX."],
      pt: ["Experiência fluida para serviços e resultados de laboratório.", "Portal digital seguro com UX moderna."],
    },
    stack: ["React", "Cloudflare"],
    links: { website: "https://bioexame.org" },
    type: 'work',
    group: 'rubrion',
    image: "bioexame",
  },
  {
    slug: "mvm-war-room",
    name: { en: "MVM War Room", pt: "MVM War Room" },
    organization: { en: "Rubrion", pt: "Rubrion" },
    logoSrc: `${MEDIA}/partners/mvm.png`,
    description: {
      en: "Real-time TikTok Shop monitoring and analytics platform.",
      pt: "Plataforma de monitoramento e analytics em tempo real para TikTok Shop.",
    },
    highlights: {
      en: ["Dashboard with GMV, orders, compliance, and store health metrics.", "OAuth 2.0 integration for TikTok Shop BR/US with Rocket.Chat."],
      pt: ["Dashboard com GMV, pedidos, compliance e métricas de saúde da loja.", "Integração OAuth 2.0 para TikTok Shop BR/US com Rocket.Chat."],
    },
    stack: ["FastAPI", "Celery", "Supabase", "React", "TikTok Shop API"],
    links: { website: "https://mvmwarroom.io" },
    type: 'work',
    group: 'rubrion',
    image: "mvm-war-room",
  },
  {
    slug: "rogues",
    name: { en: "Rogues Ecosystem", pt: "Rogues Ecosystem" },
    organization: { en: "Magical (formerly Prisma Tech)", pt: "Magical (antiga Prisma Tech)" },
    logoSrc: `${MEDIA}/partners/rogues.png`,
    description: {
      en: "Gamification and integrations for an existing NFT community and gallery.",
      pt: "Gamificação e integrações para uma comunidade e galeria de NFTs que já existiam.",
    },
    highlights: {
      en: ["Gamification of the platform, including on-chain staking.", "Integrations: hybrid WalletConnect/OAuth sign-in and the Shopify store."],
      pt: ["Gamificação da plataforma, incluindo staking on-chain.", "Integrações: login híbrido WalletConnect/OAuth e a loja Shopify."],
    },
    role: {en: "Led the gamification and integrations", pt: "Liderei a gamificação e as integrações"},
    stack: ["React", "WalletConnect", "OAuth", "Shopify"],
    links: { website: "https://roguesnft.com" },
    type: 'work',
    group: 'other',
    image: "rogues",
  },
  {
    slug: "finansafe",
    name: { en: "FinanSafe", pt: "FinanSafe" },
    organization: { en: "Magical (formerly Prisma Tech)", pt: "Magical (antiga Prisma Tech)" },
    logoSrc: `${MEDIA}/partners/finansafe.png`,
    description: {
      en: "Full-stack financial planning platform with recurring payments.",
      pt: "Plataforma full-stack de planejamento financeiro com pagamentos recorrentes.",
    },
    highlights: {
      en: ["Recurring payment systems with AI-driven financial planning.", "Microservices architecture with automated CI/CD."],
      pt: ["Sistemas de pagamento recorrente com planejamento financeiro via IA.", "Arquitetura de microsserviços com CI/CD automatizado."],
    },
    role: {en: "Designed the full-stack architecture", pt: "Projetei a arquitetura full-stack"},
    stack: ["Microservices", "CI/CD"],
    links: { website: "https://grupofinansafe.com.br" },
    type: 'work',
    group: 'other',
    image: "finansafe",
  },
  {
    slug: "btg-trader",
    name: { en: "BTG TRADER", pt: "BTG TRADER" },
    organization: { en: "BTG Pactual", pt: "BTG Pactual" },
    logoSrc: `${MEDIA}/partners/btg.png`,
    description: {
      en: "Mobile trading app for one of Brazil's largest investment banks.",
      pt: "App mobile de trading para um dos maiores bancos de investimento do Brasil.",
    },
    highlights: {
      en: ["Critical features for BTG TRADER mobile app.", "CI/CD infrastructure and release automation in Azure DevOps."],
      pt: ["Funcionalidades críticas para o app mobile BTG TRADER.", "Infraestrutura CI/CD e automação de releases no Azure DevOps."],
    },
    role: {en: "Software engineering intern", pt: "Estagiário de engenharia de software"},
    stack: ["Mobile", "Azure DevOps"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.btg.pactual.homebroker.mobile" },
    type: 'work',
    group: 'other',
  },
  {
    slug: "zenith",
    name: { en: "Zenith Probe Tracker", pt: "Zenith Probe Tracker" },
    organization: { en: "Zenith Aerospace", pt: "Zenith Aerospace" },
    logoSrc: `${MEDIA}/partners/zenith.png`,
    description: {
      en: "Open source mobile app for Atmospheric Probe Tracking.",
      pt: "App mobile open source para Rastreamento de Sondas Atmosféricas.",
    },
    highlights: {
      en: ["Mobile app for atmospheric probe tracking.", "Developed for Zenith Aerospace Group."],
      pt: ["App mobile para rastreamento de sondas atmosféricas.", "Desenvolvido para o Zenith Aerospace Group."],
    },
    role: {en: "Developer, USP student team", pt: "Desenvolvedor, grupo da USP"},
    stack: ["Flutter"],
    links: { github: "https://github.com/zenitheesc/Zenith-Monitor" },
    type: 'open-source',
    group: 'other',
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
