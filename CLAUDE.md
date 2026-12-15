# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page static marketing site for **Jurídico Aduanero AGS**, a Mexican customs-law consultancy. All user-facing copy is in Spanish. Built with Astro 6 (SSG, zero client JS) + Tailwind CSS 4, deployed on Vercel. It was migrated from a React 19 + Vite app; the old code lives in `src_legacy/` for reference only.

## Commands

- `npm run dev` — dev server (`astro dev`)
- `npm run build` — static build to `dist/`
- `npm run preview` — serve the built site
- `npm run check` — `astro check` (TypeScript / Astro diagnostics; this is the main correctness check)
- `npm run lint` — `eslint .` (note: there is currently no `eslint.config.*` in the repo, so this will not work until one is added)

There is no test suite. Both `package-lock.json` and `pnpm-lock.yaml` are committed.

## Architecture

- `src/pages/index.astro` is the only page. It wraps `Layout` and stacks the section components from `src/views/` in order (Header → Intro → Profile → AllServices → LegalAdvisory → Management → LegalDefense → Consultancy → Outro). Adding/reordering a page section means editing this file.
- `src/layouts/Layout.astro` holds `<head>` (SEO meta, Google Fonts for Dancing Script and Open Sans, favicon) and the centered `max-w-7xl` container.
- `src/views/*` are page sections; `src/components/*` are the reusable building blocks they share:
  - `SectionContainer` — standard section wrapper; `split` gives a two-column row on md+, `reverse` flips it, `centered` centers content.
  - `ArrowContainer` — the arrow-shaped service heading, built with a CSS `clip-path`. Its `icon` prop is a bare filename resolved to `/${icon}.webp` in `public/`.
  - `SocialMediaIcon` — uses `astro-icon` with Iconify sets (`fa6-brands:*`, `fa6-solid:*`).
- Images are static files in `public/` referenced by absolute path (e.g. `/Consultancy.webp`), sometimes via `astro:assets` `<Image>`.
- Contact CTAs link to WhatsApp (`wa.me`) URLs.

## Styling

- Tailwind 4 is wired in through the `@tailwindcss/vite` plugin in `astro.config.mjs` (no `tailwind.config.js`). Theme tokens and custom utilities live in `src/styles/globals.css` using `@theme` (e.g. `--font-dancing`) and `@utility` (e.g. `clip-arrow`).
- Component `<style>` blocks that need Tailwind use `@reference "../styles/globals.css"`.
- Use `class:list` for conditional classes.

## Conventions

- Import via the `@/*` alias (maps to `src/*`, set in `tsconfig.json`, which extends `astro/tsconfigs/strict`).
- `src_legacy/` is excluded from TypeScript and the build — don't modify it or import from it.
