import React, { useEffect } from 'react';
import { CssBaseline, Box } from '@mui/material';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { ProjectPage } from './pages/ProjectPage';

/** On every navigation: go to the #section if the URL has one, else to the top. */
function ScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait for the home page to render its sections.
      const id = window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ block: 'start' }), 50);
      return () => window.clearTimeout(id);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

const Home: React.FC = () => (
  <>
    <section id="home"><Hero /></section>
    <section id="projects-section"><Projects /></section>
    <section id="experience"><Experience /></section>
    <section id="skills"><Skills /></section>
    <section id="education"><Education /></section>
    <section id="contact"><Contact /></section>
  </>
);

function App() {
  return (
    <ThemeProvider>
      <CssBaseline />
      <BrowserRouter>
        <ScrollOnNavigate />
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectPage />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
