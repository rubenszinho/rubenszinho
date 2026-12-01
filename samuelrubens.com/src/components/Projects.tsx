import React, { useRef } from 'react';
import { Box, Container, Typography, Card, CardContent, useTheme, Chip, IconButton, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import * as lucideReact from 'lucide-react';

interface Project {
  id: number;
  name: string;
  organization?: string;
  organizationUrl?: string;
  logoSrc?: string;
  isWhiteLogo?: boolean;
  description: string;
  highlights: string[];
  links?: {
    github?: string;
    website?: string;
    playStore?: string;
  };
  type: 'founded' | 'work' | 'open-source';
}

export const Projects: React.FC = () => {
  const theme = useTheme();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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
      type: 'founded'
    },
    {
      id: 2,
      name: "MonDesa",
      logoSrc: `${MEDIA_BASE}/partners/mondesa.png`,
      description: "Plataforma IoT de Monitoramento de Deslizamentos com sensores e backend.",
      highlights: [
        "Sensores ESP32 + LoRa/Wi-Fi/4G com backend Go/Mosquitto.",
        "Parceria técnica com CEMADEN para integração municipal."
      ],
      links: {
        github: "https://github.com/MonDesa/mondesa-web-client",
        website: "https://mondesa.org"
      },
      type: 'founded'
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
      type: 'work'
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
      type: 'open-source'
    },
    {
      id: 5,
      name: "EdgeLetter",
      organization: "Rubrion",
      logoSrc: "https://edgeletter.blog/favicon.svg",
      description: "Plataforma self-service de newsletter e blog: qualquer pessoa ganha blog e newsletter no próprio endereço.",
      highlights: [
        "Um Worker com Astro SSR, D1, R2, Queues e Resend.",
        "Planos pelo Stripe e domínio próprio via Cloudflare for SaaS."
      ],
      links: {
        github: "https://github.com/rubrion/edgeletter",
        website: "https://edgeletter.blog"
      },
      type: 'open-source'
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
      type: 'open-source'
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
      type: 'work'
    },
    {
      id: 8,
      name: "Colmeia (agentes de IA para o agronegócio)",
      organization: "MT2 Data",
      logoSrc: `${MEDIA_BASE}/partners/mt2data.png`,
      description: "Plataforma multi-tenant de agentes de IA que respondem decisões da fazenda pelo WhatsApp para grandes grupos do agronegócio.",
      highlights: [
        "11 Cloudflare Workers e serviços de agentes, atrás de Tunnel e Access.",
        "Integrada ao John Deere Operations Center, Syngenta Cropwise, Solinftec e ERP Protheus."
      ],
      type: 'work'
    },
    {
      id: 9,
      name: "Planejador de Produção Dexco",
      organization: "MT2 Data",
      logoSrc: `${MEDIA_BASE}/partners/dexco.svg`,
      description: "Plataforma de planejamento de produção que agenda pedidos respeitando capacidade da fábrica, cotas de vendedores e limites de clientes.",
      highlights: [
        "Otimizador de programação linear (PuLP/CBC) com FastAPI, Celery e PostgreSQL.",
        "Planejador em React com arrastar e soltar e acesso por perfil."
      ],
      type: 'work'
    },
    {
      id: 10,
      name: "Vizionari: previsão para Mercedes-Benz e Gerdau",
      organization: "MT2 Data",
      logoSrc: `${MEDIA_BASE}/partners/mt2data.png`,
      description: "Produto white-label de previsão: previsões de demanda e de mercado migradas do Shiny para React e Cloudflare Workers.",
      highlights: [
        "Motores de previsão em R (82 modelos em 15 setores para a Gerdau).",
        "Serviço assíncrono em R para simular cenários de choque."
      ],
      links: {
        website: "https://vizionari.ai"
      },
      type: 'work'
    },
    {
      id: 11,
      name: "MT2 Datalake API",
      organization: "MT2 Data",
      logoSrc: `${MEDIA_BASE}/partners/mt2data.png`,
      description: "Gateway de API com OAuth2 que entrega a clientes corporativos um data lake de 2.487 séries econômicas, por assinatura.",
      highlights: [
        "Cloudflare Workers, R2 e KV, sincronizados de hora em hora pelo Airflow.",
        "Painel admin atrás de Zero Trust e assistente de dados somente leitura."
      ],
      type: 'work'
    },
    {
      id: 12,
      name: "GEO Brand Monitor",
      logoSrc: "https://geobrandmonitor.com/favicon.ico",
      description: "Monitora como as marcas aparecem nas respostas de buscas e chats com IA, com relatórios agendados.",
      highlights: [
        "FastAPI, SQLModel e PostgreSQL com pgvector; frontend em Next.js 16.",
        "Roda no Google Cloud Run com Cloud SQL e Pub/Sub."
      ],
      links: {
        website: "https://geobrandmonitor.com"
      },
      type: 'work'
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
        github: "https://github.com/rubrion/bioexame-web-client",
        website: "https://bioexame.org"
      },
      type: 'work'
    },
    {
      id: 14,
      name: "MVM WARROOM",
      organization: "Rubrion",
      logoSrc: `${MEDIA_BASE}/partners/mvm.png`,
      description: "Plataforma de monitoramento e analytics em tempo real para TikTok Shop.",
      highlights: [
        "Dashboard com GMV, pedidos, compliance e métricas de saúde da loja.",
        "Integração OAuth 2.0 para TikTok Shop BR/US com Rocket.Chat."
      ],
      type: 'work'
    },
    // MonDesa Projects,
    {
      id: 15,
      name: "Fire Risk Predictor",
      organization: "MonDesa",
      logoSrc: `${MEDIA_BASE}/partners/mondesa.png`,
      description: "Predição de risco de incêndio com ML usando dados ambientais do SISAM.",
      highlights: [
        "Backend FastAPI com frontend React para predições interativas.",
        "Comparação multi-modelo com otimização de threshold e gráficos F1."
      ],
      links: {
        github: "https://github.com/MonDesa/fire-risk-predictor",
        website: "https://frp.mondesa.org"
      },
      type: 'work'
    },
    // Work Projects,
    {
      id: 16,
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
      type: 'work'
    },
    {
      id: 17,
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
      type: 'work'
    },
    {
      id: 18,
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
      type: 'work'
    },
    {
      id: 19,
      name: "Zenith Probe Tracker",
      organization: "Zenith Aerospace",
      logoSrc: `${MEDIA_BASE}/partners/zenith.png`,
      description: "App mobile open source para Rastreamento de Sondas Atmosféricas.",
      highlights: [
        "App mobile para rastreamento de sondas atmosféricas.",
        "Desenvolvido para o Zenith Aerospace Group."
      ],
      links: {
        github: "https://github.com/zfrancisco-oss/probe-tracker"
      },
      type: 'open-source'
    }
  ];

  const getLogoStyle = (isDarkTheme: boolean, isWhiteLogo?: boolean) => ({
    filter: isWhiteLogo
      ? (isDarkTheme ? 'none' : 'brightness(0) opacity(0.85)')
      : (isDarkTheme ? 'brightness(0) invert(1) opacity(0.9)' : 'brightness(0) opacity(0.85)'),
    transition: 'filter 0.3s ease',
    maxHeight: '40px',
    maxWidth: '120px',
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

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft = direction === 'left'
        ? scrollContainerRef.current.scrollLeft - scrollAmount
        : scrollContainerRef.current.scrollLeft + scrollAmount;
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  // Split projects into two rows
  const row1 = projects.filter((_, index) => index % 2 === 0);
  const row2 = projects.filter((_, index) => index % 2 === 1);

  const renderProjectCard = (project: Project, index: number) => (
    <Box
      key={project.id}
      sx={{
        minWidth: { xs: 260, sm: 300, md: 340 },
        maxWidth: { xs: 260, sm: 300, md: 340 },
        flexShrink: 0,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        style={{ height: '100%' }}
      >
        <Card
          elevation={0}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: theme.palette.background.paper,
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }
          }}
        >
          <CardContent sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {project.logoSrc ? (
                  <img
                    src={project.logoSrc}
                    alt={`${project.name} logo`}
                    style={getLogoStyle(theme.palette.mode === 'dark', project.isWhiteLogo)}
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
                <Box>
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 600, fontSize: '1rem' }}>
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
                sx={{ borderRadius: '4px', fontSize: '0.7rem' }}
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
      </motion.div>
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
            Uma coleção de projetos que fundei, construí e contribuí ao longo da minha carreira.
            De cooperativas de engenharia de plataforma a soluções empresariais.
          </Typography>

          {/* Carousel with Navigation Controls */}
          <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            {/* Left Navigation Arrow */}
            <IconButton
              onClick={() => scroll('left')}
              sx={{
                position: 'absolute',
                left: { xs: -8, md: -24 },
                zIndex: 2,
                border: `1px solid ${theme.palette.divider}`,
                backgroundColor: theme.palette.background.paper,
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                '&:hover': {
                  backgroundColor: theme.palette.action.hover,
                }
              }}
              aria-label="Rolar para esquerda"
            >
              <lucideReact.ChevronLeft size={20} />
            </IconButton>

            {/* Scrollable Carousel Container */}
            <Box
              ref={scrollContainerRef}
              sx={{
                overflowX: 'auto',
                overflowY: 'hidden',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                '&::-webkit-scrollbar': {
                  display: 'none',
                },
                pb: 2,
                mx: { xs: 4, md: 5 },
              }}
            >
            <Stack spacing={2}>
              {/* Row 1 */}
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  minWidth: 'max-content',
                }}
              >
                {row1.map((project, index) => renderProjectCard(project, index * 2))}
              </Stack>

              {/* Row 2 */}
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  minWidth: 'max-content',
                }}
              >
                {row2.map((project, index) => renderProjectCard(project, index * 2 + 1))}
              </Stack>
            </Stack>
            </Box>

            {/* Right Navigation Arrow */}
            <IconButton
              onClick={() => scroll('right')}
              sx={{
                position: 'absolute',
                right: { xs: -8, md: -24 },
                zIndex: 2,
                border: `1px solid ${theme.palette.divider}`,
                backgroundColor: theme.palette.background.paper,
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                '&:hover': {
                  backgroundColor: theme.palette.action.hover,
                }
              }}
              aria-label="Rolar para direita"
            >
              <lucideReact.ChevronRight size={20} />
            </IconButton>
          </Box>

          {/* Scroll hint for mobile */}
          <Typography
            variant="caption"
            sx={{
              display: { xs: 'block', md: 'none' },
              textAlign: 'center',
              color: 'text.secondary',
              mt: 2,
            }}
          >
            Deslize para ver mais projetos →
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
};
