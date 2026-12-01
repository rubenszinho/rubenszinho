import React, { useEffect } from 'react';
import { Box, Button, Chip, Container, Typography, useTheme } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Smartphone } from 'lucide-react';
import { Link as RouterLink, Navigate, useParams } from 'react-router-dom';
import { bySlug, projects } from '../data/projects';
import { t } from '../i18n';
import { ProjectLogo } from '../components/ProjectLogo';
import { ProjectPicture } from '../components/Projects';

const copy = t({
  en: { back: 'All projects', role: 'My role', built: 'What it does', stack: 'Built with', site: 'Visit site', code: 'Source on GitHub', store: 'Google Play', prev: 'Previous', next: 'Next', suffix: 'Samuel Rubens' },
  pt: { back: 'Todos os projetos', role: 'Meu papel', built: 'O que faz', stack: 'Feito com', site: 'Abrir o site', code: 'Código no GitHub', store: 'Google Play', prev: 'Anterior', next: 'Próximo', suffix: 'Samuel Rubens' },
});

export const ProjectPage: React.FC = () => {
  const { slug = '' } = useParams();
  const theme = useTheme();
  const reduce = useReducedMotion();
  const project = bySlug(slug);

  useEffect(() => {
    if (!project) return;
    document.title = `${t(project.name)} · ${copy.suffix}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(project.description));
    return () => {
      document.title = 'Samuel Rubens';
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const n = projects.indexOf(project);
  const prev = projects[(n - 1 + projects.length) % projects.length];
  const next = projects[(n + 1) % projects.length];
  const enter = reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } };

  return (
    <Box component="article" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Button component={RouterLink} to="/#projects" startIcon={<ArrowLeft size={18} />} sx={{ mb: 4, ml: -1 }}>
          {copy.back}
        </Button>

        <motion.div {...enter}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <ProjectLogo project={project} size={48} />
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h2" component="h1" sx={{ fontWeight: 700, fontSize: { xs: '2rem', md: '2.75rem' }, lineHeight: 1.1 }}>
                {t(project.name)}
              </Typography>
              {project.organization && (
                <Typography color="text.secondary">{t(project.organization)}</Typography>
              )}
            </Box>
          </Box>
          <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 760, lineHeight: 1.6, mb: 4 }}>
            {t(project.description)}
          </Typography>

          <ProjectPicture project={project} sizes="(min-width: 1200px) 1152px, 100vw" eager />

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: { xs: 4, md: 8 }, mt: 6 }}>
            <Box>
              <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>{copy.built}</Typography>
              <Box component="ul" sx={{ m: 0, pl: 2.5, '& li': { mb: 1.25, lineHeight: 1.7 } }}>
                {t(project.highlights).map((h) => (
                  <li key={h}><Typography component="span">{h}</Typography></li>
                ))}
              </Box>
            </Box>
            <Box component="aside" sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {project.role && (
                <Box>
                  <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>{copy.role}</Typography>
                  <Typography sx={{ fontWeight: 600 }}>{t(project.role)}</Typography>
                </Box>
              )}
              <Box>
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>{copy.stack}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 0.5 }}>
                  {project.stack.map((s) => <Chip key={s} label={s} size="small" variant="outlined" sx={{ borderRadius: 1 }} />)}
                </Box>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}>
                {project.links.website && (
                  <Button href={project.links.website} target="_blank" rel="noopener noreferrer" variant="contained" disableElevation endIcon={<ExternalLink size={16} />}>
                    {copy.site}
                  </Button>
                )}
                {project.links.github && (
                  <Button href={project.links.github} target="_blank" rel="noopener noreferrer" variant="outlined" startIcon={<Github size={16} />}>
                    {copy.code}
                  </Button>
                )}
                {project.links.playStore && (
                  <Button href={project.links.playStore} target="_blank" rel="noopener noreferrer" variant="outlined" startIcon={<Smartphone size={16} />}>
                    {copy.store}
                  </Button>
                )}
              </Box>
            </Box>
          </Box>
        </motion.div>

        <Box component="nav" aria-label={copy.back} sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mt: 10, pt: 4, borderTop: `1px solid ${theme.palette.divider}` }}>
          {[{ p: prev, label: copy.prev, align: 'left' as const }, { p: next, label: copy.next, align: 'right' as const }].map(({ p, label, align }) => (
            <Box key={align} component={RouterLink} to={`/projects/${p.slug}`} sx={{ textAlign: align, color: 'inherit', textDecoration: 'none', '&:hover .name': { color: 'primary.main' } }}>
              <Typography variant="body2" color="text.secondary" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                {align === 'left' && <ArrowLeft size={14} />}{label}{align === 'right' && <ArrowRight size={14} />}
              </Typography>
              <Typography className="name" sx={{ fontWeight: 600, transition: 'color 0.2s ease' }}>{t(p.name)}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};
