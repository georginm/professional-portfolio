# Professional Portfolio

Bilingual professional portfolio of Georginis Matheus Nascimento, Full Stack Software Engineer. It presents professional experience, engineering case studies, technical skills, personal projects, and resume downloads.

## Technology

- Next.js App Router with static export, React, and TypeScript.
- Tailwind CSS, semantic design tokens, responsive layout, and light/dark themes.
- Typed Portuguese and English dictionaries.
- Vitest unit and integration tests, ESLint, Prettier, and GitHub Actions.
- Cloudflare Pages with a root-only Pages Function for locale selection.

## Getting started

Use Node.js 24 (see `.nvmrc`) and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The local root uses Portuguese as a static fallback; `/pt` and `/en` select the language explicitly. The deployed root uses a saved locale preference, then Cloudflare country information (Brazil: Portuguese; elsewhere: English).

## Quality checks

```bash
npm run validate
```

This checks formatting, lint, TypeScript, automated tests, and the production build. Use `npm run format` to format files and `npm run test:watch` during test development. GitHub Actions repeats the checks on pull requests and pushes to `main`.

## Project structure

```text
src/app/         Routes, layout, metadata and global styles
src/components/  Layout and portfolio sections
src/config/      Profile, site configuration and content metadata
src/i18n/        Locale resolution and typed translations
src/lib/         Shared utilities
functions/       Cloudflare Pages Functions
public/          Static assets and public resumes
tests/           Unit and integration tests
```

## Deployment

Create a Cloudflare Pages project connected to this repository. Use `main` as the production branch, `npm run build` as the build command, `out` as the output directory, and Node.js 24. The root `functions/` directory must be included in the Pages deployment. The exported `_routes.json` limits function execution to `/`.

Set `SITE_URL` to the final public HTTPS origin (no locale suffix) and `SITE_INDEXABLE=true` for the production environment once the site is ready for indexing. For preview environments set `SITE_INDEXABLE=false`; use the preview origin for `SITE_URL` when needed. Local defaults are defined in `.env.example`.

Before publishing, provide the reviewed public resume PDFs at `public/resume/curriculo-full-stack-pt.pdf` and `public/resume/resume-full-stack-en.pdf`. Verify language selection, both themes, resume downloads, metadata, and mobile layout in the deployed site. Do not include private employer code, credentials, or confidential data.

## Contact

- [LinkedIn](https://www.linkedin.com/in/georginis-nascimento/)
- [GitHub](https://github.com/georginm)
