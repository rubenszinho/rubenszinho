import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { MEDIA_BASE, t } from '../i18n';

interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  logoSrc?: string;
  period: string;
  description: string;
}

export const Education: React.FC = () => {
  const theme = useTheme();

  const education: EducationItem[] = [
    {
      id: 1,
      degree: t({ en: "Bachelor of Computer Science", pt: "Bacharelado em Ciência da Computação" }),
      institution: t({ en: "University of São Paulo - USP", pt: "Universidade de São Paulo - USP" }),
      logoSrc: `${MEDIA_BASE}/misc/usp.png`,
      period: "2021 - 2026",
      description: t({ en: "Transferred from Computer Engineering (2021–2023) to Computer Science after the core engineering cycle, which covered electrical circuits, computer architecture and digital systems. Focused on distributed systems, algorithms and data structures.", pt: "Transferido de Engenharia de Computação (2021–2023) para Ciência da Computação após o ciclo básico, que cobriu circuitos elétricos, arquitetura de computadores e sistemas digitais. Foco em sistemas distribuídos, algoritmos e estruturas de dados." })
    },
    {
      id: 2,
      degree: "Cambridge Advanced Exam (CAE)",
      institution: "Cambridge English Assessment",
      logoSrc: `${MEDIA_BASE}/partners/cambridge.png`,
      period: "2019",
      description: t({ en: "Achieved C1 CEFR level certification in English proficiency, demonstrating advanced language skills in reading, writing, speaking and listening.", pt: "Alcancei certificação nível C1 CEFR em proficiência em inglês, demonstrando habilidades avançadas em leitura, escrita, fala e escuta." })
    }
  ];

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: theme.palette.mode === 'dark'
          ? 'rgba(15, 23, 42, 0.3)'
          : 'rgba(248, 250, 252, 0.5)',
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
            {t({ en: 'Education & certifications', pt: 'Educação e certificações' })}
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
            {t({ en: 'Degree and language certification.', pt: 'Graduação e certificação de idioma.' })}
          </Typography>

          <Grid container spacing={4} justifyContent="center">
            {education.map((item, index) => (
              <Grid item xs={12} md={6} key={item.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      p: 1,
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: theme.palette.background.paper,
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                      }
                    }}
                  >
                    <CardContent sx={{ p: 3, flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Box
                          sx={{
                            mr: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 45,
                            height: 45,
                            borderRadius: '50%',
                            backgroundColor: 'primary.main',
                            color: 'primary.contrastText',
                          }}
                        >
                          <GraduationCap size={22} />
                        </Box>
                        <Box>
                          <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                            {item.degree}
                          </Typography>
                          <Typography variant="body2" color="primary" sx={{ mt: 0.5 }}>
                            {item.institution.includes("USP") ? (
                              <a
                                href="https://www.usp.br/"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  color: theme.palette.primary.main,
                                  textDecoration: 'none'
                                }}
                              >
                                {item.institution}
                              </a>
                            ) : item.institution.includes("Cambridge") ? (
                              <a
                                href="https://www.cambridgeenglish.org/exams-and-tests/advanced/"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  color: theme.palette.primary.main,
                                  textDecoration: 'none'
                                }}
                              >
                                {item.institution}
                              </a>
                            ) : item.institution}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Calendar size={16} style={{ marginRight: '6px', opacity: 0.8 }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {item.period}
                        </Typography>
                      </Box>

                      <Typography variant="body1" paragraph>
                        {item.description}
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