// One codebase, two domains: rubenszinho.dev builds it in English and
// samuelrubens.com in Portuguese (each app's vite.config.ts sets __LOCALE__).
declare global {
  const __LOCALE__: 'en' | 'pt';
}

export type Locale = 'en' | 'pt';
export type L<T = string> = { en: T; pt: T };

export const LOCALE: Locale = __LOCALE__;

/** Picks this build's language from an { en, pt } pair. */
export const t = <T,>(v: L<T>): T => v[LOCALE];

export const SITE = t({
  en: {
    url: 'https://rubenszinho.dev',
    email: 'contact@rubenszinho.dev',
    other: { url: 'https://samuelrubens.com', label: 'PT', title: 'Versão em português' },
    cv: 'https://github.com/rubenszinho/cv/releases/latest/download/samuel-rubens-resume.pdf',
    whatsapp: 'https://wa.me/5511992562478?text=Hello%20Samuel!%20I%27m%20interested%20in%20discussing%20a%20project%20opportunity.',
  },
  pt: {
    url: 'https://samuelrubens.com',
    email: 'contato@samuelrubens.com',
    other: { url: 'https://rubenszinho.dev', label: 'EN', title: 'English version' },
    cv: 'https://github.com/rubenszinho/cv/releases/latest/download/samuel-rubens-curriculo.pdf',
    whatsapp: 'https://wa.me/5511992562478?text=Ol%C3%A1%20Samuel!%20Tenho%20interesse%20em%20discutir%20uma%20oportunidade%20de%20projeto.',
  },
});

export const MEDIA_BASE = 'https://media.rubenszinho.dev';
