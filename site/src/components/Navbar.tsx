import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
  Slide
} from '@mui/material';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useTheme as useMuiTheme } from '@mui/material/styles';
import { useLocation, useNavigate } from 'react-router-dom';
import { LOCALE, SITE, t } from '../i18n';

interface NavItem {
  label: string;
  href: string;
}

interface HideOnScrollProps {
  children: React.ReactElement;
}

function HideOnScroll({ children }: HideOnScrollProps) {
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

// EN / PT: the current language in bold, the other one links to the same page
// on the other domain.
function LangSwitch() {
  const { pathname } = useLocation();
  const item = (code: 'EN' | 'PT', href?: string) =>
    href ? (
      <Box component="a" href={href} title={SITE.other.title} hrefLang={code === 'EN' ? 'en' : 'pt-BR'}
        sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
        {code}
      </Box>
    ) : (
      <Box component="span" aria-current="true" sx={{ color: 'text.primary', fontWeight: 700 }}>{code}</Box>
    );
  const other = SITE.other.url + pathname;
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mx: 1, fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.02em' }}>
      {LOCALE === 'en' ? item('EN') : item('EN', other)}
      <Box component="span" sx={{ color: 'divider' }} aria-hidden="true">/</Box>
      {LOCALE === 'pt' ? item('PT') : item('PT', other)}
    </Box>
  );
}

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const muiTheme = useMuiTheme();

  const navItems: NavItem[] = [
    { label: t({ en: 'Home', pt: 'Início' }), href: '#home' },
    { label: t({ en: 'Projects', pt: 'Projetos' }), href: '#projects' },
    { label: t({ en: 'Experience', pt: 'Experiência' }), href: '#experience' },
    { label: t({ en: 'Skills', pt: 'Habilidades' }), href: '#skills' },
    { label: t({ en: 'Education', pt: 'Educação' }), href: '#education' },
    { label: t({ en: 'Contact', pt: 'Contato' }), href: '#contact' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Handle scroll events to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll function
  const location = useLocation();
  const navigate = useNavigate();
  const scrollToSection = (href: string) => {
    if (mobileOpen) handleDrawerToggle();
    // On a project page, the sections are on the home page.
    if (location.pathname !== '/') {
      navigate('/' + href);
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const drawer = (
    <Box sx={{ textAlign: 'center' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: 2,
          py: 1.5,
          borderBottom: `1px solid ${muiTheme.palette.divider}`
        }}
      >
        <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
          Samuel Rubens
        </Typography>
        <IconButton
          color="inherit"
          aria-label="close drawer"
          edge="start"
          onClick={handleDrawerToggle}
        >
          <X />
        </IconButton>
      </Box>
      <List sx={{ pt: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              onClick={() => scrollToSection(item.href)}
              sx={{
                textAlign: 'center',
                py: 1.5,
                '&:hover': {
                  backgroundColor: muiTheme.palette.mode === 'dark'
                    ? 'rgba(255, 255, 255, 0.08)'
                    : 'rgba(0, 0, 0, 0.04)',
                }
              }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <React.Fragment>
      <HideOnScroll>
        <AppBar
          position="fixed"
          color="inherit"
          elevation={0}
          sx={{
            backgroundColor: scrolled
              ? muiTheme.palette.mode === 'dark'
                ? 'rgba(30, 41, 59, 0.8)'
                : 'rgba(255, 255, 255, 0.8)'
              : 'transparent',
            backdropFilter: scrolled ? 'blur(8px)' : 'none',
            transition: 'all 0.3s ease',
            boxShadow: scrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none',
          }}
        >
          <Container>
            <Toolbar
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <Typography
                variant="h6"
                component="a"
                href="/"
                onClick={(e: React.MouseEvent) => { e.preventDefault(); navigate('/'); window.scrollTo({ top: 0 }); }}
                sx={{
                  flexGrow: 1,
                  textDecoration: 'none',
                  color: 'text.primary',
                  fontWeight: 700,
                  background: scrolled
                    ? 'none'
                    : muiTheme.palette.mode === 'dark'
                      ? 'linear-gradient(90deg, #3b82f6 0%, #6366f1 100%)'
                      : 'linear-gradient(90deg, #2563eb 0%, #4f46e5 100%)',
                  WebkitBackgroundClip: scrolled ? 'none' : 'text',
                  WebkitTextFillColor: scrolled ? 'inherit' : 'transparent',
                  transition: 'all 0.3s ease'
                }}
              >
                Samuel Rubens
              </Typography>

              {/* Desktop Navigation */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
                {navItems.map((item) => (
                  <Button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    sx={{
                      color: 'text.primary',
                      mx: 1,
                      fontWeight: 500,
                      position: 'relative',
                      '&:after': {
                        content: '""',
                        position: 'absolute',
                        width: 0,
                        height: '2px',
                        bottom: '-2px',
                        left: 0,
                        backgroundColor: 'primary.main',
                        transition: 'width 0.3s ease',
                      },
                      '&:hover:after': {
                        width: '100%',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
                <LangSwitch />
                
                <ThemeToggle />
              </Box>

              {/* Mobile Navigation */}
              <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
                <LangSwitch />
                <ThemeToggle />
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="end"
                  onClick={handleDrawerToggle}
                  sx={{ ml: 1 }}
                >
                  <Menu />
                </IconButton>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: '75%',
            maxWidth: '300px'
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Toolbar placeholder to prevent content from being hidden under the AppBar */}
      <Toolbar />
    </React.Fragment>
  );
};