<div align="center">

<img src="https://media.rubrion.ai/images/loading_rubrion.svg" alt="Rubrion Logo" width="120" height="120">

# Samuel Rubens

### Senior Software Engineer | FullStack & SRE

### Founder @ [Rubrion](https://rubrion.ai) & [MonDesa](https://mondesa.org)

<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=18&duration=3000&pause=1000&color=FF0040&center=true&vCenter=true&width=500&lines=Site+Reliability+Engineering+(SRE);DevOps+%26+Cloud+Architecture;Serverless+%3E+Initial+Overscaling;Bridging+App+Logic+%26+Infra;Simplicity+by+Design" alt="Typing SVG" />

<br/>

[![Portfolio](https://img.shields.io/badge/Portfolio-rubenszinho.dev-FF0040?style=for-the-badge&logo=google-chrome&logoColor=white)](https://rubenszinho.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-samuelrubens-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/samuelrubens)
[![WhatsApp](https://img.shields.io/badge/WhatsApp_Business-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/5511992562478?text=Hello%20Samuel!%20I%27m%20interested%20in%20discussing%20a%20project%20opportunity.)
[![Email](https://img.shields.io/badge/Email-Contact-FF0040?style=for-the-badge&logo=gmail&logoColor=white)](mailto:contact@rubenszinho.dev)
[![Lattes](https://img.shields.io/badge/Currículo_Lattes-FF6B35?style=for-the-badge&logo=academia&logoColor=white)](http://lattes.cnpq.br/1985187824292077)

<br/>

> I am a **Senior Software Engineer** and **Technical Lead** specializing in App Full-Stack Development, **Site Reliability Engineering (SRE)**, and **DevOps**. My career focuses on bridging the gap between complex application logic and robust cloud infrastructure. 
>
> I am an open source addict walking the path of simplifying projects with a **serverless approach**, avoiding initial overscaling and boilerplate to deliver impact faster.

</div>

<div align="center">

### **Technical Arsenal & Stack**

<table>
<tr>
<td align="center">
<strong>Cloud Infrastructure & DevOps (SRE)</strong><br/>
<br/>
<img src="https://img.shields.io/badge/Azure-0078D4?style=flat-square&logo=microsoftazure&logoColor=white" />
<img src="https://img.shields.io/badge/Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white" />
<img src="https://img.shields.io/badge/Terraform-623CE4?style=flat-square&logo=terraform&logoColor=white" />
<img src="https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white" />
<img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />
<img src="https://img.shields.io/badge/Railway-131415?style=flat-square&logo=railway&logoColor=white" />
<img src="https://img.shields.io/badge/Bun-000000?style=flat-square&logo=bun&logoColor=white" />
</td>
</tr>
<tr>
<td align="center">
<strong>Backend & Data Engineering</strong><br/>
<br/>
<img src="https://img.shields.io/badge/Go-00ADD8?style=flat-square&logo=go&logoColor=white" />
<img src="https://img.shields.io/badge/FastAPI-005571?style=flat-square&logo=fastapi&logoColor=white" />
<img src="https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white" />
<img src="https://img.shields.io/badge/Hono-E36002?style=flat-square&logo=hono&logoColor=white" />
<img src="https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white" />
<img src="https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white" />
</td>
</tr>
<tr>
<td align="center">
<strong>App Full-Stack & Frontend</strong><br/>
<br/>
<img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" />
</td>
</tr>
</table>

</div>

## Code layout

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
