import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import * as lucideReact from 'lucide-react';
import { MEDIA_BASE, t } from '../i18n';

// Define the Experience type
interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  logoSrc?: string;
  period: string;
  duration: string;
  location: string;
  description: string;
}

export const Experience: React.FC = () => {
  const theme = useTheme();

  const experiences: ExperienceItem[] = [
    {
      id: 1,
      role: t({ en: "Senior Software Engineer", pt: "Engenheiro de Software Sênior" }),
      company: "MT2 Data",
      logoSrc: `${MEDIA_BASE}/partners/mt2data.png`,
      period: t({ en: "Aug 2025 - Present", pt: "Ago 2025 - Presente" }),
      duration: "",
      location: t({ en: "Remote", pt: "Remoto" }),
      description: t({ en: "Building data and AI products end to end for Mercedes-Benz, Gerdau, Dexco and large agribusiness groups: optimization, forecasting, data platforms and AI agents.", pt: "Construo produtos de dados e IA de ponta a ponta para Mercedes-Benz, Gerdau, Dexco e grandes grupos do agronegócio: otimização, previsão, plataformas de dados e agentes de IA." })
    },
    {
      id: 6,
      role: t({ en: "Founder & Software Engineer", pt: "Fundador e Engenheiro de Software" }),
      company: "Rubrion",
      logoSrc: "https://rubrion.ai/brand/rubrion-logo-ink.png",
      period: t({ en: "Oct 2024 - Present", pt: "Out 2024 - Presente" }),
      duration: "",
      location: "São Paulo",
      description: t({ en: "Rubry (AI agent platform and apps), open-source agent libraries on npm, and SaaS products: EdgeLetter, CurriClean, Gestus, Barbearia Plus, Tattoo Plus. Consultancy for GEO Brand Monitor.", pt: "Rubry (plataforma de agentes de IA e apps), bibliotecas open source de agentes no npm e produtos SaaS: EdgeLetter, CurriClean, Gestus, Barbearia Plus, Tattoo Plus. Consultoria para o GEO Brand Monitor." })
    },
    {
      id: 2,
      role: t({ en: "Software Engineer II", pt: "Engenheiro de Software Pleno" }),
      company: t({ en: "Magical (formerly Prisma Tech)", pt: "Magical (antiga Prisma Tech)" }),
      logoSrc: "/logos/magical.svg",
      period: t({ en: "Jun 2024 - Aug 2025", pt: "Jun 2024 - Ago 2025" }),
      duration: t({ en: "1 year, 3 months", pt: "1 ano e 3 meses" }),
      location: t({ en: "Remote", pt: "Remoto" }),
      description: t({ en: "Led the gamification and integrations of the Rogues platform (on-chain staking, Matrica/OAuth sign-in, Shopify); full-stack architecture for recurring payments and AI financial planning (FinanSafe).", pt: "Liderei a gamificação e as integrações da plataforma Rogues (staking on-chain, login Matrica/OAuth, Shopify); arquitetura full-stack de pagamentos recorrentes e planejamento financeiro com IA (FinanSafe)." })
    },
    {
      id: 3,
      role: t({ en: "Software Engineering Intern", pt: "Estagiário de Engenharia de Software" }),
      company: "BTG Pactual",
      logoSrc: `${MEDIA_BASE}/partners/btg.png`,
      period: "Jul 2022 - Mar 2024",
      duration: t({ en: "1 year, 9 months", pt: "1 ano e 9 meses" }),
      location: t({ en: "Remote", pt: "Remoto" }),
      description: t({ en: "Developed critical features for BTG TRADER and maintained CI/CD infrastructure.", pt: "Desenvolvi funcionalidades críticas para o BTG TRADER e mantive infraestrutura de CI/CD." })
    },
    {
      id: 4,
      role: t({ en: "Software Engineering Intern", pt: "Estagiário de Engenharia de Software" }),
      company: "U-Get",
      logoSrc: `${MEDIA_BASE}/partners/uget.png`,
      period: t({ en: "Nov 2021 - May 2022", pt: "Nov 2021 - Mai 2022" }),
      duration: t({ en: "7 months", pt: "7 meses" }),
      location: t({ en: "Remote", pt: "Remoto" }),
      description: t({ en: "Developed Flutter mobile apps and assisted in structuring DevOps tools.", pt: "Desenvolvi apps mobile em Flutter e auxiliei na estruturação de ferramentas DevOps." })
    },
    {
      id: 5,
      role: t({ en: "Software Developer (USP student team)", pt: "Desenvolvedor de Software (grupo da USP)" }),
      company: "Zenith Aerospace",
      logoSrc: `${MEDIA_BASE}/partners/zenith.png`,
      period: t({ en: "Feb 2021 - Nov 2021", pt: "Fev 2021 - Nov 2021" }),
      duration: t({ en: "10 months", pt: "10 meses" }),
      location: t({ en: "Remote", pt: "Remoto" }),
      description: t({ en: "Developed open source mobile app for Atmospheric Probe Tracking.", pt: "Desenvolvi app mobile open source para Rastreamento de Sondas Atmosféricas." })
    }
  ];

  const getLogoStyle = (isDarkTheme: boolean) => ({
    filter: isDarkTheme
      ? 'brightness(0) invert(1) opacity(0.9)'
      : 'brightness(0) opacity(0.85)',
    transition: 'filter 0.3s ease',
    maxHeight: '45px',
    maxWidth: '140px',
    objectFit: 'contain' as const
  });

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: theme.palette.background.default,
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
            {t({ en: 'Work experience', pt: 'Experiência profissional' })}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              mb: 6,
              maxWidth: 700,
              mx: 'auto',
              textAlign: 'center'
            }}
          >
            {t({ en: 'Where I have worked, most recent first.', pt: 'Onde trabalhei, do mais recente ao mais antigo.' })}
          </Typography>

          <Grid container spacing={3}>
            {experiences.map((exp, index) => (
              <Grid item xs={12} md={6} key={exp.id}>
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
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: theme.palette.background.paper,
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                      }
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                        <Box
                          sx={{
                            mr: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minWidth: '50px',
                            height: '50px',
                          }}
                        >
                          {exp.logoSrc ? (
                            <img
                              src={exp.logoSrc}
                              alt={`${exp.company} logo`}
                              style={getLogoStyle(theme.palette.mode === 'dark')}
                            />
                          ) : (
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 50,
                                height: 50,
                                borderRadius: '50%',
                                backgroundColor: 'primary.main',
                                color: 'primary.contrastText',
                              }}
                            >
                              <lucideReact.Briefcase size={24} />
                            </Box>
                          )}
                        </Box>

                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h6" component="h3" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                            {exp.role}
                          </Typography>
                          <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 500 }}>
                            {exp.company}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2, color: 'text.secondary' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <lucideReact.Calendar size={14} style={{ marginRight: '6px' }} />
                          <Typography variant="body2">{exp.period}</Typography>
                        </Box>
                        {exp.duration && (
                          <Typography variant="body2" color="text.secondary">
                            ({exp.duration})
                          </Typography>
                        )}
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <lucideReact.MapPin size={14} style={{ marginRight: '6px' }} />
                          <Typography variant="body2">{exp.location}</Typography>
                        </Box>
                      </Box>

                      <Typography variant="body2" color="text.secondary">
                        {exp.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};