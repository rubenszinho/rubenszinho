import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  useTheme,
  Alert,
  Snackbar,
  CircularProgress
} from '@mui/material';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import { MEDIA_BASE, SITE, t } from '../i18n';

const WORKER_URL = import.meta.env.VITE_SUPPORT_WORKER_URL;
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

export const Contact: React.FC = () => {
  const theme = useTheme();
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const captchaRequired = Boolean(TURNSTILE_SITE_KEY);

  const renderTurnstile = useCallback(() => {
    if (!captchaRequired) return;
    if (!turnstileContainerRef.current) return;
    if (!window.turnstile) return;
    if (turnstileWidgetIdRef.current) return;

    turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: TURNSTILE_SITE_KEY!,
      theme: theme.palette.mode === 'dark' ? 'dark' : 'light',
      callback: (token: string) => setTurnstileToken(token),
      'expired-callback': () => setTurnstileToken(null),
      'error-callback': () => setTurnstileToken(null),
    });
  }, [captchaRequired, theme.palette.mode]);

  useEffect(() => {
    if (!captchaRequired) return;
    renderTurnstile();
    if (turnstileWidgetIdRef.current) return;

    const interval = window.setInterval(() => {
      if (window.turnstile) {
        renderTurnstile();
        if (turnstileWidgetIdRef.current) {
          window.clearInterval(interval);
        }
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [captchaRequired, renderTurnstile]);

  useEffect(() => {
    return () => {
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const resetCaptcha = () => {
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
    setTurnstileToken(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!WORKER_URL) {
      setError(true);
      setErrorMessage(t({ en: `Form endpoint is not configured. Please write to ${SITE.email}.`, pt: `Endpoint do formulário não configurado. Escreva para ${SITE.email}.` }));
      return;
    }

    if (captchaRequired && !turnstileToken) {
      setError(true);
      setErrorMessage(t({ en: 'Please complete the human check.', pt: 'Complete a verificação humana.' }));
      return;
    }

    setLoading(true);

    const payload = {
      name: formValues.name,
      email: formValues.email,
      subject: formValues.subject,
      message: formValues.message,
      turnstileToken: turnstileToken ?? '',
      honeypot,
    };

    try {
      const response = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSuccess(true);
        setFormValues({ name: '', email: '', subject: '', message: '' });
        setHoneypot('');
        resetCaptcha();
      } else {
        let message = t({ en: 'Failed to send message. Please try again.', pt: 'Falha ao enviar mensagem. Tente novamente.' });
        try {
          const data = await response.json();
          if (data?.error) message = data.error;
        } catch {
          /* keep default */
        }
        setError(true);
        setErrorMessage(message);
        resetCaptcha();
      }
    } catch (err) {
      setError(true);
      setErrorMessage(err instanceof Error ? err.message : t({ en: 'Network error. Please try again.', pt: 'Erro de rede. Tente novamente.' }));
      resetCaptcha();
    } finally {
      setLoading(false);
    }
  };

  const handleCloseAlert = (type: 'success' | 'error') => {
    if (type === 'success') setSuccess(false);
    else setError(false);
  };

  const submitDisabled = loading || (captchaRequired && !turnstileToken);

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: theme.palette.background.default,
        position: 'relative',
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '30%',
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(180deg, rgba(15, 23, 42, 0) 0%, rgba(30, 41, 59, 0.4) 100%)'
            : 'linear-gradient(180deg, rgba(248, 250, 252, 0) 0%, rgba(241, 245, 249, 0.4) 100%)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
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
            {t({ en: 'Get in touch', pt: 'Entre em contato' })}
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
              en: 'Want to talk about a platform, a data system or an AI agent for your company? Send a message below. Projects for companies go through Rubrion, the studio I founded.',
              pt: 'Quer conversar sobre uma plataforma, um sistema de dados ou um agente de IA para a sua empresa? Mande uma mensagem abaixo. Projetos para empresas passam pela Rubrion, o estúdio que fundei.',
            })}
          </Typography>

          <Grid container spacing={4}>
            <Grid item xs={12} md={5}>
              <Box sx={{ mb: { xs: 4, md: 0 } }}>
                <Typography variant="h5" sx={{ mb: 4, fontWeight: 600 }}>
                  {t({ en: 'Contact information', pt: 'Informações de contato' })}
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {/* Email */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        mr: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        color: 'primary.contrastText',
                      }}
                    >
                      <Mail size={18} />
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                        Email
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {SITE.email}
                      </Typography>
                    </Box>
                  </Box>

                  {/* WhatsApp Business */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        mr: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        backgroundColor: '#25D366',
                        color: 'white',
                      }}
                    >
                      <img
                        src={`${MEDIA_BASE}/misc/whatsapp.png`}
                        alt="WhatsApp"
                        style={{
                          width: '18px',
                          height: '18px'
                        }}
                      />
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                        WhatsApp Business
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 500,
                          '& a': {
                            color: 'inherit',
                            textDecoration: 'none',
                            '&:hover': {
                              color: 'primary.main',
                              textDecoration: 'underline'
                            }
                          }
                        }}
                      >
                        <a
                          href={SITE.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t({ en: 'Chat on WhatsApp', pt: 'Conversar no WhatsApp' })}
                        >
                          +55 (11) 99256-2478
                        </a>
                      </Typography>
                    </Box>
                  </Box>

                  {/* Address */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        mr: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        color: 'primary.contrastText',
                      }}
                    >
                      <MapPin size={18} />
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                        {t({ en: 'Location', pt: 'Localização' })}
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {t({ en: 'São Carlos, São Paulo, Brazil', pt: 'São Carlos, São Paulo, Brasil' })}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={7}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 2,
                  backgroundColor: theme.palette.background.paper,
                }}
              >
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  {t({ en: 'Send a message', pt: 'Enviar mensagem' })}
                </Typography>

                <form onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label={t({ en: 'Name', pt: 'Nome' })}
                        name="name"
                        variant="outlined"
                        required
                        disabled={loading}
                        value={formValues.name}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        variant="outlined"
                        required
                        disabled={loading}
                        value={formValues.email}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label={t({ en: 'Subject', pt: 'Assunto' })}
                        name="subject"
                        variant="outlined"
                        required
                        disabled={loading}
                        value={formValues.subject}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label={t({ en: 'Message', pt: 'Mensagem' })}
                        name="message"
                        multiline
                        rows={4}
                        variant="outlined"
                        required
                        disabled={loading}
                        value={formValues.message}
                        onChange={handleChange}
                      />
                    </Grid>

                    {/* Honeypot — hidden from real users; bots fill it and the worker rejects silently */}
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: 'absolute',
                        left: '-10000px',
                        width: '1px',
                        height: '1px',
                        overflow: 'hidden',
                      }}
                    >
                      <label htmlFor="contact-website">Website</label>
                      <input
                        type="text"
                        id="contact-website"
                        name="honeypot"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </Box>

                    {captchaRequired && (
                      <Grid item xs={12}>
                        <Box ref={turnstileContainerRef} sx={{ display: 'flex', justifyContent: 'center', mt: 1 }} />
                      </Grid>
                    )}

                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        color="primary"
                        disabled={submitDisabled}
                        endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Send size={18} />}
                        sx={{
                          mt: 1,
                          py: 1.5,
                          px: 4,
                          fontWeight: 600,
                          transition: 'all 0.2s',
                          '&:hover': {
                            transform: 'translateY(-3px)',
                            boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                          }
                        }}
                      >
                        {loading
                          ? t({ en: 'Sending…', pt: 'Enviando…' })
                          : captchaRequired && !turnstileToken
                            ? t({ en: 'Verifying…', pt: 'Verificando…' })
                            : t({ en: 'Send message', pt: 'Enviar mensagem' })}
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </Paper>
            </Grid>
          </Grid>
        </motion.div>
      </Container>

      {/* Success notification */}
      <Snackbar
        open={success}
        autoHideDuration={6000}
        onClose={() => handleCloseAlert('success')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => handleCloseAlert('success')} severity="success" variant="filled">
          {t({ en: 'Thank you! Your message has been sent.', pt: 'Obrigado! Sua mensagem foi enviada.' })}
        </Alert>
      </Snackbar>

      {/* Error notification */}
      <Snackbar
        open={error}
        autoHideDuration={6000}
        onClose={() => handleCloseAlert('error')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => handleCloseAlert('error')} severity="error" variant="filled">
          {errorMessage || t({ en: 'Failed to send message. Please try again.', pt: 'Falha ao enviar mensagem. Tente novamente.' })}
        </Alert>
      </Snackbar>
    </Box>
  );
};
