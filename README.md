# Dhanush’s portfolio

Dhanush’s portfolio presents his software projects, education, skills, research and certificates through a scroll-driven tour of floating islands.

[Live demo](https://personal-portfolio-website-self-ten.vercel.app/)

## Features

- The homepage and `/projects` share a persistent Three.js canvas. The current island renders first, and a Web Worker prepares nearby islands.
- A day/night toggle saves the visitor’s preference in local storage. The scene supports reduced motion and a Canvas 2D fallback.
- Each published project has a statically generated case study at `/projects/[slug]`. Projects marked `draft` are excluded.
- Education follows About Me. A separate Certifications & Achievements section after Research includes certificate previews and PDF downloads. The research section links to the paper and presentation certificate.
- The hero opens the credentials list and lets visitors request a résumé through the contact form.

## Tech stack

The app uses JavaScript and JSX, Next.js `^14.2.18` (App Router), React and React DOM `^18.3.1`, Three.js `0.187.0`, Lucide React `^0.460.0` and CSS. TypeScript checks JavaScript and JSDoc types without emitting files. Vercel hosts the site.

## Project structure

```text
src/
  app/                  Routes, root layout, metadata and CSS
    api/contact/        Delivery mode and contact submissions
    projects/           Island tour and [slug] case studies
  components/
    layout/             Navbar, Footer and SkyScene
    sections/           Homepage sections, timeline and contact form
    ui/                 Buttons, cards, headings and certificate dialog
  data/                 Portfolio content and JSDoc data types
  scene/                Camera, procedural geometry, workers and renderers
  shaders/              Audio wordmark source
public/
  certificates/         PDFs and WebP/PNG previews
  fonts/                Local fonts and licenses
  images/               Portrait, icons, project screenshots and sky artwork
docs/archive/           Earlier audits and implementation reports
tests/                  Node.js tests
vendor/                 Original wordmark assets
```

## Local development

Use Node.js with npm. The repository includes `package-lock.json`.

```sh
git clone https://github.com/valarxdhn/Personal-Portfolio-Website.git
cd Personal-Portfolio-Website
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment variables are required to browse the site.

Stop the development server before running the checks and previewing the production build.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Deployment and contact settings

Deploy the repository root to Vercel as a Next.js project using `npm run build`. Configure email delivery in Vercel’s environment settings or in `.env.local` for development. See [`.env.example`](.env.example) for sample values.

| Variable | Purpose |
| --- | --- |
| `CONTACT_EMAIL_API_KEY` | Resend API key. Leave empty to open an email draft by default. Replace the example placeholder before testing delivery. |
| `CONTACT_FROM_EMAIL` | Overrides the sender address for Resend. |
| `CONTACT_RECIPIENT_EMAIL` | Overrides the destination inbox. |
| `CONTACT_LOCAL_INBOX` | Set to `1` without an API key to save local submissions in `../portfolio-inbox/`. Disabled on Vercel. |

`GET /api/contact` reports the active delivery mode without sending a message. The example lists `NEXT_PUBLIC_SITE_URL`, but the layout, sitemap and robots metadata use the site URL defined in source.
