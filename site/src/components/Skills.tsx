import React from 'react';
import { Box, Container, Typography, Grid, Paper, useTheme } from '@mui/material';
import { motion } from 'framer-motion';

import {
  SiAmazon,
  SiAstro,
  SiCapacitor,
  SiCelery,
  SiCloudflare,
  SiDocker,
  SiFastapi,
  SiFlutter,
  SiGithubactions,
  SiGo,
  SiGooglecloud,
  SiHono,
  SiKubernetes,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiR,
  SiRailway,
  SiReact,
  SiTailwindcss,
  SiTerraform,
  SiTypescript
} from "react-icons/si";

import { CloudQueue, SmartToy } from '@mui/icons-material';
import { t } from '../i18n';

interface SkillCategory {
  title: string;
  skills: Skill[];
}

interface Skill {
  name: string;
  icon: React.ReactNode;
}

export const Skills: React.FC = () => {
  const theme = useTheme();
  const iconSize = 24;
  const iconColor = theme.palette.primary.main;

  // Updated skill categories
  const skillCategories: SkillCategory[] = [
    {
      title: t({ en: "Languages", pt: "Linguagens" }),
      skills: [
        { name: 'TypeScript', icon: <SiTypescript size={iconSize} color={iconColor} /> },
        { name: 'Go', icon: <SiGo size={iconSize} color={iconColor} /> },
        { name: 'Python', icon: <SiPython size={iconSize} color={iconColor} /> },
        { name: 'R', icon: <SiR size={iconSize} color={iconColor} /> },
        { name: 'SQL', icon: <SiPostgresql size={iconSize} color={iconColor} /> },
      ]
    },
    {
      title: t({ en: "Backend & AI", pt: "Backend e IA" }),
      skills: [
        { name: 'Hono', icon: <SiHono size={iconSize} color={iconColor} /> },
        { name: 'FastAPI', icon: <SiFastapi size={iconSize} color={iconColor} /> },
        { name: 'NestJS', icon: <SiNestjs size={iconSize} color={iconColor} /> },
        { name: 'Celery', icon: <SiCelery size={iconSize} color={iconColor} /> },
        { name: 'Mastra', icon: <SmartToy sx={{ fontSize: iconSize, color: iconColor }} /> },
        { name: 'Workers AI', icon: <SiCloudflare size={iconSize} color={iconColor} /> },
      ]
    },
    {
      title: t({ en: "Frontend & mobile", pt: "Frontend e mobile" }),
      skills: [
        { name: 'React', icon: <SiReact size={iconSize} color={iconColor} /> },
        { name: 'Next.js', icon: <SiNextdotjs size={iconSize} color={iconColor} /> },
        { name: 'Astro', icon: <SiAstro size={iconSize} color={iconColor} /> },
        { name: 'Tailwind CSS', icon: <SiTailwindcss size={iconSize} color={iconColor} /> },
        { name: 'Flutter', icon: <SiFlutter size={iconSize} color={iconColor} /> },
        { name: 'Capacitor', icon: <SiCapacitor size={iconSize} color={iconColor} /> },
      ]
    },
    {
      title: t({ en: "Platform & DevOps", pt: "Plataforma e DevOps" }),
      skills: [
        { name: 'Cloudflare Workers', icon: <SiCloudflare size={iconSize} color={iconColor} /> },
        { name: 'Docker', icon: <SiDocker size={iconSize} color={iconColor} /> },
        { name: 'Kubernetes', icon: <SiKubernetes size={iconSize} color={iconColor} /> },
        { name: 'Terraform', icon: <SiTerraform size={iconSize} color={iconColor} /> },
        { name: 'GitHub Actions', icon: <SiGithubactions size={iconSize} color={iconColor} /> },
      ]
    },
    {
      title: t({ en: "Cloud", pt: "Nuvem" }),
      skills: [
        { name: 'Railway', icon: <SiRailway size={iconSize} color={iconColor} /> },
        { name: 'Google Cloud', icon: <SiGooglecloud size={iconSize} color={iconColor} /> },
        { name: 'Azure', icon: <CloudQueue sx={{ fontSize: iconSize, color: iconColor }} /> },
        { name: 'AWS', icon: <SiAmazon size={iconSize} color={iconColor} /> },
      ]
    }
  ];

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
            {t({ en: 'Technical skills', pt: 'Habilidades técnicas' })}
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
            {t({
              en: 'What I build with: full-stack web and mobile, data and AI systems, and the platforms they run on.',
              pt: 'Com o que eu construo: web e mobile full-stack, sistemas de dados e IA, e as plataformas onde eles rodam.',
            })}
          </Typography>

          <Grid container spacing={4} sx={{ alignItems: 'stretch' }}>
            {skillCategories.map((category, catIndex) => (
              <Grid item xs={12} md={4} key={category.title} sx={{ display: 'flex' }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                  style={{ width: '100%', display: 'flex' }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: '100%',
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: theme.palette.background.paper,
                      borderRadius: 2,
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                      }
                    }}
                  >
                    <Typography
                      variant="h5"
                      component="h3"
                      gutterBottom
                      sx={{
                        mb: 3,
                        fontWeight: 600,
                        pb: 2,
                        borderBottom: `1px solid ${theme.palette.divider}`
                      }}
                    >
                      {category.title}
                    </Typography>

                    {category.skills.map((skill) => (
                      <Box
                        key={skill.name}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mb: 2,
                          p: 1,
                          borderRadius: 1,
                          '&:hover': {
                            backgroundColor: theme.palette.mode === 'dark'
                              ? 'rgba(255, 255, 255, 0.05)'
                              : 'rgba(0, 0, 0, 0.02)'
                          }
                        }}
                      >
                        <Box
                          sx={{
                            mr: 2,
                            minWidth: 24,
                            width: 24,
                            height: 24,
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {skill.icon}
                        </Box>
                        <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
                          <Typography
                            variant="body1"
                            sx={{
                              lineHeight: 1.5,
                              fontWeight: 500,
                              whiteSpace: 'normal',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {skill.name}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};