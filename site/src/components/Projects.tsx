import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Button, Chip, Container, IconButton, Typography, useTheme } from '@mui/material';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { featured, projects, type Group, type Project } from '../data/projects';
import { shot } from '../lib/images';
import { t } from '../i18n';
import { ProjectLogo } from './ProjectLogo';

const SLIDE_MS = 7000;

const groups: { key: Group; title: string }[] = [
  { key: 'founded', title: t({ en: 'Founded: Rubrion and MonDesa', pt: 'Fundados: Rubrion e MonDesa' }) },
  { key: 'rubrion', title: t({ en: 'Rubrion: products and client work', pt: 'Rubrion: produtos e projetos para clientes' }) },
  { key: 'mt2', title: t({ en: 'MT2 Data: enterprise systems', pt: 'MT2 Data: sistemas corporativos' }) },
  { key: 'other', title: t({ en: 'Other work', pt: 'Outros trabalhos' }) },
];

const copy = t({
  en: { title: 'Projects', lead: 'A few highlights first, then everything I have built, with a page for each.', view: 'See the project', site: 'Visit site', all: 'All projects', prev: 'Previous project', next: 'Next project', pause: 'Pause', play: 'Play', of: 'of' },
  pt: { title: 'Projetos', lead: 'Alguns destaques primeiro e, depois, tudo o que construí, com uma página para cada um.', view: 'Ver o projeto', site: 'Abrir o site', all: 'Todos os projetos', prev: 'Projeto anterior', next: 'Próximo projeto', pause: 'Pausar', play: 'Continuar', of: 'de' },
});

/** The picture for a project: its live site, or a cover with its logo when it has none. */
export const ProjectPicture: React.FC<{ project: Project; sizes: string; eager?: boolean }> = ({ project, sizes, eager }) => {
  const theme = useTheme();
  const img = shot(project.image);
  return (
    <Box
      sx={{
        position: 'relative',
        aspectRatio: '16 / 9',
        overflow: 'hidden',
        borderRadius: 2,
        border: `1px solid ${theme.palette.divider}`,
        bgcolor: theme.palette.mode === 'dark' ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.04)',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {img ? (
        <img
          src={img.src}
          srcSet={img.srcSet}
          sizes={sizes}
          alt={t({ en: `${t(project.name)} website`, pt: `Site do ${t(project.name)}` })}
          loading={eager ? 'eager' : 'lazy'}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
        />
      ) : (
        <ProjectLogo project={project} size={72} />
      )}
    </Box>
  );
};

const Slide: React.FC<{ project: Project }> = ({ project }) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', md: '7fr 5fr' },
      gap: { xs: 3, md: 5 },
      alignItems: 'center',
    }}
  >
    <RouterLink to={`/projects/${project.slug}`} aria-label={`${copy.view}: ${t(project.name)}`}>
      <ProjectPicture project={project} sizes="(min-width: 900px) 640px, 100vw" eager />
    </RouterLink>
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
        <ProjectLogo project={project} size={40} />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h4" component="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', md: '2rem' }, lineHeight: 1.15 }}>
            {t(project.name)}
          </Typography>
          {project.organization && (
            <Typography variant="body2" color="text.secondary">{t(project.organization)}</Typography>
          )}
        </Box>
      </Box>
      {project.role && (
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main', mb: 1 }}>{t(project.role)}</Typography>
      )}
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
        {t(project.description)}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 3 }}>
        {project.stack.slice(0, 6).map((s) => (
          <Chip key={s} label={s} size="small" variant="outlined" sx={{ borderRadius: 1 }} />
        ))}
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
        <Button component={RouterLink} to={`/projects/${project.slug}`} variant="contained" disableElevation endIcon={<ArrowRight size={18} />}>
          {copy.view}
        </Button>
        {project.links.website && (
          <Button href={project.links.website} target="_blank" rel="noopener noreferrer" variant="outlined" endIcon={<ExternalLink size={16} />}>
            {copy.site}
          </Button>
        )}
      </Box>
    </Box>
  </Box>
);

/** Home: the featured projects turn by themselves (paused on hover, focus, off-screen or with reduced motion). */
const FeaturedCarousel: React.FC = () => {
  const theme = useTheme();
  const reduce = useReducedMotion();
  const items = featured.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  const go = useCallback((n: number, d = 1) => {
    setDir(d);
    setI((n + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !reduce && !paused && !hold && visible;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => go(i + 1), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [running, i, go]);

  const p = items[i];
  return (
    <Box
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={t({ en: 'Featured projects', pt: 'Projetos em destaque' })}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(i + 1, 1);
        if (e.key === 'ArrowLeft') go(i - 1, -1);
      }}
      sx={{
        p: { xs: 2.5, md: 4 },
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        bgcolor: 'background.paper',
      }}
    >
      <Box aria-live={running ? 'off' : 'polite'} sx={{ position: 'relative', overflow: 'hidden' }}>
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={p.slug}
            custom={dir}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -48 }}
            transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} ${copy.of} ${items.length}: ${t(p.name)}`}
          >
            <Slide project={p} />
          </motion.div>
        </AnimatePresence>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 3, flexWrap: 'wrap' }}>
        <IconButton onClick={() => go(i - 1, -1)} aria-label={copy.prev} size="small" sx={{ border: `1px solid ${theme.palette.divider}` }}>
          <ChevronLeft size={18} />
        </IconButton>
        <IconButton onClick={() => go(i + 1, 1)} aria-label={copy.next} size="small" sx={{ border: `1px solid ${theme.palette.divider}` }}>
          <ChevronRight size={18} />
        </IconButton>
        {!reduce && (
          <IconButton onClick={() => setPaused((v) => !v)} aria-label={paused ? copy.play : copy.pause} size="small" sx={{ border: `1px solid ${theme.palette.divider}` }}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </IconButton>
        )}
        <Box role="tablist" aria-label={copy.all} sx={{ display: 'flex', gap: 0.75, flex: 1, ml: { xs: 0, sm: 2 }, minWidth: 200 }}>
          {items.map((q, n) => (
            <Box
              key={q.slug}
              component="button"
              role="tab"
              aria-selected={n === i}
              aria-label={t(q.name)}
              title={t(q.name)}
              onClick={() => go(n, n >= i ? 1 : -1)}
              sx={{
                flex: 1,
                height: 6,
                p: 0,
                border: 0,
                borderRadius: 3,
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(148,163,184,0.25)' : 'rgba(15,23,42,0.12)',
                '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
              }}
            >
              <Box
                key={n === i ? `${i}-${running}` : 'idle'}
                component="span"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  bgcolor: 'primary.main',
                  transformOrigin: 'left',
                  transform: n < i ? 'scaleX(1)' : n === i && !running ? 'scaleX(1)' : 'scaleX(0)',
                  animation: n === i && running ? `fill ${SLIDE_MS}ms linear forwards` : 'none',
                  '@keyframes fill': { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
                }}
              />
            </Box>
          ))}
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ ml: 1, fontVariantNumeric: 'tabular-nums' }}>
          {i + 1}/{items.length}
        </Typography>
      </Box>
    </Box>
  );
};

/** Every project, grouped, each linking to its page. Nothing hides behind a click. */
const AllProjects: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{ mt: 8 }}>
      <Typography variant="h4" component="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', md: '1.75rem' } }}>
        {copy.all}
      </Typography>
      {groups.map(({ key, title }) => {
        const items = projects.filter((p) => p.group === key);
        if (!items.length) return null;
        return (
          <Box key={key} component="section" aria-labelledby={`projects-${key}`} sx={{ mt: 4 }}>
            <Typography id={`projects-${key}`} variant="overline" component="h4" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: '0.08em' }}>
              {title}
            </Typography>
            <Box sx={{ display: 'grid', gap: 1.5, mt: 1, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
              {items.map((p) => (
                <Box
                  key={p.slug}
                  component={RouterLink}
                  to={`/projects/${p.slug}`}
                  sx={{
                    display: 'flex',
                    gap: 1.5,
                    alignItems: 'flex-start',
                    p: 2,
                    borderRadius: 2,
                    border: `1px solid ${theme.palette.divider}`,
                    bgcolor: 'background.paper',
                    color: 'inherit',
                    textDecoration: 'none',
                    transition: 'border-color 0.2s ease, transform 0.2s ease',
                    '&:hover': { borderColor: 'primary.main', transform: 'translateY(-2px)' },
                    '&:hover .arrow': { transform: 'translateX(3px)', color: 'primary.main' },
                    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
                    '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
                  }}
                >
                  <Box sx={{ width: 40, display: 'grid', placeItems: 'center', flexShrink: 0, pt: 0.25 }}>
                    <ProjectLogo project={p} size={32} />
                  </Box>
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography sx={{ fontWeight: 600, lineHeight: 1.3 }}>{t(p.name)}</Typography>
                    {p.organization && (
                      <Typography variant="caption" color="text.secondary">{t(p.organization)}</Typography>
                    )}
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {t(p.description)}
                    </Typography>
                  </Box>
                  <Box className="arrow" sx={{ color: 'text.secondary', transition: 'transform 0.2s ease', pt: 0.25 }}>
                    <ArrowRight size={16} />
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export const Projects: React.FC = () => {
  const theme = useTheme();
  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(15, 23, 42, 0.6)' : 'rgba(248, 250, 252, 0.8)',
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="h2" component="h2" sx={{ fontWeight: 700, mb: 1, textAlign: 'center' }}>
          {copy.title}
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5, maxWidth: 640, mx: 'auto', textAlign: 'center' }}>
          {copy.lead}
        </Typography>
        <FeaturedCarousel />
        <AllProjects />
      </Container>
    </Box>
  );
};
