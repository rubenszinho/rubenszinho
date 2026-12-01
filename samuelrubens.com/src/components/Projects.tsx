import React from 'react';
import { Box, Container, Typography, Card, CardContent, useTheme, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import * as lucideReact from 'lucide-react';

interface Project {
  id: number;
  name: string;
  organization?: string;
  organizationUrl?: string;
  logoSrc?: string;
  isWhiteLogo?: boolean;
  /** Brand colours kept (no monochrome filter). */
  colorLogo?: boolean;
  /** A version of the logo for the dark theme. */
  darkLogoSrc?: string;
  description: string;
  highlights: string[];
  links?: {
    github?: string;
    website?: string;
    playStore?: string;
  };
  type: 'founded' | 'work' | 'open-source';
  group: 'founded' | 'rubrion' | 'mt2' | 'other';
}

export const Projects: React.FC = () => {
  const theme = useTheme();

  const MEDIA_BASE = import.meta.env.VITE_MEDIA_BASE_URL || 'https://media.samuelrubens.com';

  const projects: Project[] = [
    {
      id: 1,
      name: "Rubrion",
      logoSrc: "/logo-rubrion.svg",
      description: "Estúdio de software: software e agentes de IA sob medida na infraestrutura do cliente, além de SaaS próprios e bibliotecas open source.",
      highlights: [
        "Plataforma de agentes Rubry, EdgeLetter, CurriClean e Gestus, todos na Cloudflare.",
        "Bibliotecas open source de agentes publicadas no npm."
      ],
      links: {
        github: "https://github.com/rubrion",
        website: "https://rubrion.ai"
      },
      type: 'founded',
      group: 'founded'
    },
    {
      id: 2,
      name: "MonDesa",
      logoSrc: `${MEDIA_BASE}/partners/mondesa.png`,
      description: "Plataforma IoT de Monitoramento de Deslizamentos com sensores e backend, além de um preditor de risco de incêndio com machine learning (frp.mondesa.org) sobre dados ambientais do SISAM.",
      highlights: [
        "Sensores ESP32 + LoRa/Wi-Fi/4G com backend Go/Mosquitto.",
        "Parceria técnica com CEMADEN para integração municipal."
      ],
      links: {
        github: "https://github.com/MonDesa/mondesa-web-client",
        website: "https://mondesa.org"
      },
      type: 'founded',
      group: 'founded'
    },
    {
      id: 3,
      name: "Rubry",
      organization: "Rubrion",
      logoSrc: "https://rubrion.ai/logos/rubry.svg",
      description: "Seu próprio agente de IA, na sua infraestrutura: plataforma para criar, testar e compartilhar agentes, com Hub de agentes e apps Android/iOS.",
      highlights: [
        "Cloudflare Workers, Mastra e Workers AI, com crédito pré-pago e Stripe.",
        "Template open source para publicar seus próprios agentes."
      ],
      links: {
        github: "https://github.com/rubrion/rubry",
        website: "https://rubry.ai"
      },
      type: 'work',
      group: 'rubrion'
    },
    {
      id: 4,
      name: "Bibliotecas de agentes: mastra-cloudflare e Beholder",
      organization: "Rubrion",
      logoSrc: "/logo-rubrion.svg",
      description: "Pacotes open source no npm para rodar agentes de IA na Cloudflare e colocar um assistente em qualquer app.",
      highlights: [
        "Agentes Mastra atrás de um servidor compatível com a OpenAI, com memória no D1 e ferramentas.",
        "Beholder: Worker de agentes, gateway com orçamento e chat em React."
      ],
      links: {
        github: "https://github.com/rubrion/mastra-cloudflare",
        website: "https://www.npmjs.com/org/rubrion"
      },
      type: 'open-source',
      group: 'rubrion'
    },
    {
      id: 5,
      name: "EdgeLetter",
      organization: "Rubrion",
      logoSrc: "/logos/edgeletter.svg",
      description: "Plataforma self-service de newsletter e blog: qualquer pessoa ganha blog e newsletter no próprio endereço.",
      highlights: [
        "Um Worker com Astro SSR, D1, R2, Queues e Resend.",
        "Planos pelo Stripe e domínio próprio via Cloudflare for SaaS."
      ],
      links: {
        github: "https://github.com/rubrion/edgeletter",
        website: "https://edgeletter.blog"
      },
      type: 'open-source',
      group: 'rubrion'
    },
    {
      id: 6,
      name: "CurriClean",
      organization: "Rubrion",
      logoSrc: "https://curriclean.com/brand/curriclean-mark-tight.png",
      description: "Assistente de busca de emprego com IA: nota de aderência, lacunas, currículo adaptado e perguntas de entrevista, com quadro de candidaturas.",
      highlights: [
        "API em Hono com D1, KV e Workers AI; Next.js 16 no Workers.",
        "O currículo nunca é guardado; crédito grátis diário e pacotes pelo Stripe."
      ],
      links: {
        github: "https://github.com/rubrion/curriclean",
        website: "https://curriclean.com"
      },
      type: 'open-source',
      group: 'rubrion'
    },
    {
      id: 7,
      name: "Gestus",
      organization: "Rubrion",
      logoSrc: "https://gestus.app.br/vendor/marca/gestus-simbolo.svg",
      description: "A IA do arquiteto: lembra prazos, confere pranchas contra o regulamento e o briefing, organiza fases e horas.",
      highlights: [
        "Cinco Workers: API em Hono com D1, assistente Mastra, app em Astro + React, admin e site.",
        "App Android e testes ponta a ponta com Playwright e acessibilidade."
      ],
      links: {
        website: "https://gestus.app.br"
      },
      type: 'work',
      group: 'rubrion'
    },
    {
      id: 8,
      name: "ColmeIA",
      organization: "MT2 Data",
      logoSrc: "/logos/colmeia.png",
      colorLogo: true,
      description: "IA para operações agrícolas: agentes que levam os dados de cada fazenda para as conversas de WhatsApp que a equipe já tem.",
      highlights: [
        "11 Cloudflare Workers e serviços de agentes, atrás de Tunnel e Access.",
        "Integrada ao John Deere Operations Center, Syngenta Cropwise, Solinftec e ERP Protheus."
      ],
      links: {
        website: "https://colmeia.agr.br"
      },
      type: 'work',
      group: 'mt2'
    },
    {
      id: 9,
      name: "Dexplan (Dexco)",
      organization: "MT2 Data",
      logoSrc: "/logos/dexplan.svg",
      description: "Plataforma de planejamento de produção que agenda pedidos respeitando capacidade da fábrica, cotas de vendedores e limites de clientes.",
      highlights: [
        "Otimizador de programação linear (PuLP/CBC) com FastAPI, Celery e PostgreSQL.",
        "Planejador em React com arrastar e soltar e acesso por perfil."
      ],
      links: {
        website: "https://dexplan.app"
      },
      type: 'work',
      group: 'mt2'
    },
    {
      id: 10,
      name: "Vizionari",
      organization: "MT2 Data",
      logoSrc: "/logos/vizionari.svg",
      darkLogoSrc: "/logos/vizionari-dark.svg",
      colorLogo: true,
      description: "Previsão e simulação de cenários com um agente de IA, feito como produto white-label para Mercedes-Benz e Gerdau; migrado do Shiny para React e Cloudflare Workers.",
      highlights: [
        "Motores de previsão em R (82 modelos em 15 setores para a Gerdau).",
        "Serviço assíncrono em R para simular cenários de choque."
      ],
      links: {
        website: "https://mt2data.com/products/vizionari/"
      },
      type: 'work',
      group: 'mt2'
    },
    {
      id: 11,
      name: "MT2 Datalake",
      organization: "MT2 Data",
      logoSrc: "/logos/datalake.svg",
      colorLogo: true,
      description: "Gateway de API com OAuth2 que entrega a clientes corporativos um data lake de 2.487 séries econômicas, por assinatura.",
      highlights: [
        "Cloudflare Workers, R2 e KV, sincronizados de hora em hora pelo Airflow.",
        "Painel admin atrás de Zero Trust e assistente de dados somente leitura."
      ],
      links: {
        website: "https://mt2data.com/products/datalake/"
      },
      type: 'work',
      group: 'mt2'
    },
    {
      id: 12,
      name: "GEO Brand Monitor",
      logoSrc: "/logos/geobrandmonitor.png",
      darkLogoSrc: "/logos/geobrandmonitor-dark.png",
      colorLogo: true,
      description: "Monitora como as marcas aparecem nas respostas de buscas e chats com IA, com relatórios agendados.",
      highlights: [
        "FastAPI, SQLModel e PostgreSQL com pgvector; frontend em Next.js 16.",
        "Roda no Google Cloud Run com Cloud SQL e Pub/Sub."
      ],
      links: {
        website: "https://geobrandmonitor.com"
      },
      type: 'work',
      group: 'other'
    },
    {
      id: 13,
      name: "Bioexame Website & Portal",
      organization: "Rubrion",
      logoSrc: `${MEDIA_BASE}/partners/bioexame.png`,
      description: "Site oficial e portal do paciente para acesso a serviços laboratoriais.",
      highlights: [
        "Experiência fluida para serviços e resultados de laboratório.",
        "Portal digital seguro com UX moderna."
      ],
      links: {
        website: "https://bioexame.org"
      },
      type: 'work',
      group: 'rubrion'
    },
    {
      id: 14,
      name: "MVM War Room",
      organization: "Rubrion",
      logoSrc: `${MEDIA_BASE}/partners/mvm.png`,
      description: "Plataforma de monitoramento e analytics em tempo real para TikTok Shop.",
      highlights: [
        "Dashboard com GMV, pedidos, compliance e métricas de saúde da loja.",
        "Integração OAuth 2.0 para TikTok Shop BR/US com Rocket.Chat."
      ],
      links: {
        website: "https://mvmwarroom.io"
      },
      type: 'work',
      group: 'rubrion'
    },
    // MonDesa Projects,
    // Work Projects,
    {
      id: 15,
      name: "Rogues Ecosystem",
      organization: "Magical (antiga Prisma Tech)",
      logoSrc: `${MEDIA_BASE}/partners/rogues.png`,
      description: "Marketplace NFT com autenticação híbrida e staking on-chain.",
      highlights: [
        "Auth híbrido WalletConnect/OAuth com staking on-chain.",
        "Galeria NFT de alta performance com integração Shopify."
      ],
      links: {
        website: "https://roguesnft.com"
      },
      type: 'work',
      group: 'other'
    },
    {
      id: 16,
      name: "FinanSafe",
      organization: "Magical (antiga Prisma Tech)",
      logoSrc: `${MEDIA_BASE}/partners/finansafe.png`,
      description: "Plataforma full-stack de planejamento financeiro com pagamentos recorrentes.",
      highlights: [
        "Sistemas de pagamento recorrente com planejamento financeiro via IA.",
        "Arquitetura de microsserviços com abordagem serverless."
      ],
      links: {
        website: "https://grupofinansafe.com.br"
      },
      type: 'work',
      group: 'other'
    },
    {
      id: 17,
      name: "BTG TRADER",
      organization: "BTG Pactual",
      logoSrc: `${MEDIA_BASE}/partners/btg.png`,
      description: "App mobile de trading para um dos maiores bancos de investimento do Brasil.",
      highlights: [
        "Funcionalidades críticas para o app mobile BTG TRADER.",
        "Infraestrutura CI/CD e automação de releases no Azure DevOps."
      ],
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.btg.pactual.homebroker.mobile"
      },
      type: 'work',
      group: 'other'
    },
    {
      id: 18,
      name: "Zenith Probe Tracker",
      organization: "Zenith Aerospace",
      logoSrc: `${MEDIA_BASE}/partners/zenith.png`,
      description: "App mobile open source para Rastreamento de Sondas Atmosféricas.",
      highlights: [
        "App mobile para rastreamento de sondas atmosféricas.",
        "Desenvolvido para o Zenith Aerospace Group."
      ],
      links: {
        github: "https://github.com/zenitheesc/Zenith-Monitor"
      },
      type: 'open-source',
      group: 'other'
    }
  ];

  const getLogoStyle = (isDarkTheme: boolean, isWhiteLogo?: boolean, colorLogo?: boolean) => ({
    filter: colorLogo ? 'none' : isWhiteLogo
      ? (isDarkTheme ? 'none' : 'brightness(0) opacity(0.85)')
      : (isDarkTheme ? 'brightness(0) invert(1) opacity(0.9)' : 'brightness(0) opacity(0.85)'),
    transition: 'filter 0.3s ease',
    maxHeight: '36px',
    maxWidth: '72px',
    flexShrink: 0,
    objectFit: 'contain' as const
  });

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'founded': return 'Fundado';
      case 'work': return 'Projeto de Trabalho';
      case 'open-source': return 'Open Source';
      default: return type;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'founded': return 'success';
      case 'work': return 'primary';
      case 'open-source': return 'secondary';
      default: return 'default';
    }
  };

  // Groups, in order: all cards are shown, nothing hides behind a carousel.
  const groups: { key: Project['group']; title: string }[] = [
    { key: 'founded', title: 'Fundados: Rubrion e MonDesa' },
    { key: 'rubrion', title: 'Rubrion: produtos e projetos para clientes' },
    { key: 'mt2', title: 'MT2 Data: sistemas corporativos' },
    { key: 'other', title: 'Outros trabalhos' },
  ];

  const renderProjectCard = (project: Project) => (
    <Box key={project.id} sx={{ height: '100%' }}>
        <Card
          elevation={0}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: theme.palette.background.paper,
            transition: 'border-color 0.2s ease',
            '&:hover': { borderColor: theme.palette.primary.main }
          }}
        >
          <CardContent sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1.5, mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0, flex: 1 }}>
                {project.logoSrc ? (
                  <img
                    src={theme.palette.mode === 'dark' && project.darkLogoSrc ? project.darkLogoSrc : project.logoSrc}
                    alt={`${project.name} logo`}
                    style={getLogoStyle(theme.palette.mode === 'dark', project.isWhiteLogo, project.colorLogo)}
                  />
                ) : (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: '8px',
                      backgroundColor: 'primary.main',
                      color: 'primary.contrastText',
                    }}
                  >
                    <lucideReact.FolderGit2 size={20} />
                  </Box>
                )}
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 600, fontSize: '1rem', lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                    {project.name}
                  </Typography>
                  {project.organization && (
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                      {project.organization}
                    </Typography>
                  )}
                </Box>
              </Box>
              <Chip
                label={getTypeLabel(project.type)}
                size="small"
                color={getTypeColor(project.type) as any}
                sx={{ borderRadius: '4px', fontSize: '0.7rem', flexShrink: 0 }}
              />
            </Box>

            {/* Description */}
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '0.85rem' }}>
              {project.description}
            </Typography>

            {/* Highlights */}
            <Box sx={{ mb: 2, flexGrow: 1 }}>
              <ul style={{ paddingLeft: '16px', margin: '0' }}>
                {project.highlights.slice(0, 2).map((highlight, i) => (
                  <li key={i}>
                    <Typography variant="body2" sx={{ mb: 0.5, fontSize: '0.8rem' }}>
                      {highlight.length > 100 ? `${highlight.slice(0, 100)}...` : highlight}
                    </Typography>
                  </li>
                ))}
              </ul>
            </Box>

            {/* Links */}
            {project.links && (
              <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                {project.links.github && (
                  <Box
                    component="a"
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      color: 'text.secondary',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      '&:hover': { color: 'primary.main' }
                    }}
                  >
                    <lucideReact.Github size={14} />
                    GitHub
                  </Box>
                )}
                {project.links.website && (
                  <Box
                    component="a"
                    href={project.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      color: 'text.secondary',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      '&:hover': { color: 'primary.main' }
                    }}
                  >
                    <lucideReact.ExternalLink size={14} />
                    Website
                  </Box>
                )}
                {project.links.playStore && (
                  <Box
                    component="a"
                    href={project.links.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      color: 'text.secondary',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      '&:hover': { color: 'primary.main' }
                    }}
                  >
                    <lucideReact.Smartphone size={14} />
                    Play Store
                  </Box>
                )}
              </Box>
            )}
          </CardContent>
        </Card>
    </Box>
  );

  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: theme.palette.mode === 'dark'
          ? 'rgba(15, 23, 42, 0.6)'
          : 'rgba(248, 250, 252, 0.8)',
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h2"
            component="h2"
            gutterBottom
            sx={{
              fontWeight: 700,
              mb: 1,
              textAlign: 'center'
            }}
          >
            Projetos
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              mb: 4,
              maxWidth: 700,
              mx: 'auto',
              textAlign: 'center'
            }}
          >
            Tudo o que fundei, construí e ajudei a construir, agrupado por onde foi feito.
          </Typography>

          {groups.map(({ key, title }) => {
            const items = projects.filter((p) => p.group === key);
            if (!items.length) return null;
            return (
              <Box key={key} component="section" aria-labelledby={`projects-${key}`} sx={{ mt: 6 }}>
                <Typography id={`projects-${key}`} variant="h5" component="h3" sx={{ fontWeight: 600, mb: 2 }}>
                  {title}
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gap: 2,
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                  }}
                >
                  {items.map(renderProjectCard)}
                </Box>
              </Box>
            );
          })}
        </motion.div>
      </Container>
    </Box>
  );
};
