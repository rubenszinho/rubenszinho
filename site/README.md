# Personal site

The code behind rubenszinho.dev (English) and samuelrubens.com (Portuguese).

Both sites run the same code, in `site/` (`@rubenszinho/site`):

- `site/src/data/projects.ts`: every project in English and Portuguese, which ones the home carousel features, and their screenshots (`site/src/assets/projects/`).
- `site/src/i18n.ts`: `t({ en, pt })` picks the build's language; per-domain contact details.
- Routes: `/` (home) and `/projects/<slug>` (a page per project).

`rubenszinho.dev/` (English) and `samuelrubens.com/` (Portuguese) only keep their `index.html`, `public/` and `vite.config.ts`, which sets the language. Build and deploy each one:

```sh
pnpm install
cd rubenszinho.dev && pnpm build && npx wrangler pages deploy dist --project-name rubenszinho --branch main
cd samuelrubens.com && pnpm build && npx wrangler pages deploy dist --project-name samuelrubens --branch main
```
