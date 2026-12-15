# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page static marketing site for **Jurídico Aduanero AGS**, a Mexican customs-law consultancy. All user-facing copy is in Spanish. Built with Astro 6 (SSG, zero client JS) + Tailwind CSS 4, deployed on Vercel. It was migrated from a React 19 + Vite app; the old code lives in `src_legacy/` for reference only.

## Commands

- `pnpm dev` — dev server (`astro dev`)
- `pnpm build` — static build to `dist/`
- `pnpm preview` — serve the built site
- `pnpm check` — `astro check` (TypeScript / Astro diagnostics; this is the main correctness check)
- `pnpm lint` — `eslint .` with `eslint.config.js` (flat config: `@eslint/js` + `typescript-eslint` + `eslint-plugin-astro` recommended rules; lints `.astro` frontmatter and markup as well as TS/JS; ignores `dist/`, `.astro/`, `src_legacy/`). Lint a single file with `pnpm exec eslint <path>`.

There is no test suite.

The project uses **pnpm only**: `pnpm-lock.yaml` is the lockfile and `package.json` pins `"packageManager": "pnpm@10.28.0"`, the version Vercel builds with (newer pnpm switches to it automatically). Don't add a `package-lock.json` or install with npm. pnpm asks to approve build scripts for `esbuild` and `sharp` and may write a `pnpm-workspace.yaml` stub for this; builds work without approving. Running a build rewrites tracked files in `.astro/`; revert them with `git checkout -- .astro` unless the change is intended.

## Architecture

- `src/pages/index.astro` is the only page. It wraps `Layout` and stacks the section components from `src/views/` in order (Header → Intro → Profile → AllServices → LegalAdvisory → Management → LegalDefense → Consultancy → Outro → Footer). Adding/reordering a page section means editing this file.
- `src/layouts/Layout.astro` holds `<head>` (SEO meta, one combined Google Fonts request for Dancing Script and Open Sans, favicon), the centered `max-w-7xl` container, and the site-wide `WhatsAppFloat` button. `<main>` has `overflow-x-clip`, which the full-bleed bands depend on.
- `src/views/*` are page sections; `src/components/*` are the reusable building blocks they share:
  - `SectionContainer` — standard section wrapper with the page's vertical rhythm (`py-12 md:py-20`); `split` gives a two-column row on md+, `reverse` flips it, `centered` centers content, `band` paints a full-viewport-width `bg-band` stripe behind the section via a `before:` pseudo-element. Bands alternate down the page (Profile, LegalAdvisory, LegalDefense, Outro); keep that alternation when adding or reordering sections.
  - `ArrowContainer` — the arrow-shaped section heading (`<h2>`), using the `clip-arrow` utility with a teal left edge. Its `icon` prop is a bare filename resolved to `/${icon}.webp` in `public/`.
  - `CtaButton` — the WhatsApp call-to-action used in service sections; button text goes in the slot, `href` defaults to `WHATSAPP_URL`.
  - `WhatsAppFloat` — fixed bottom-right WhatsApp button, rendered once from `Layout`. The footer has extra bottom padding on mobile so this button doesn't cover it.
  - `SocialMediaIcon` — uses `astro-icon` with Iconify sets (`fa6-brands:*`, `fa6-solid:*`).
- `src/consts.ts` holds shared values (`WHATSAPP_URL`, `SITE_NAME`); import from there instead of hard-coding the `wa.me` link.
- Images live in two places:
  - `src/assets/` — imported and passed to `<Image>` (e.g. `import fondo from "@/assets/Fondo.png"`). Astro reads their dimensions and outputs optimized, responsive WebP at build time. This needs `sharp`, which is a direct dependency because pnpm doesn't hoist Astro's copy. Prefer this for new images. The hero background (`Fondo.png`) and the white transparent logo (`logo-white.png`, used in the header and footer) are here.
  - `public/` — referenced by absolute path (e.g. `/Consultancy.webp`) and served as-is. Astro doesn't read their dimensions: `width`/`height` must be set by hand to the file's real pixel size (check with `sips -g pixelWidth -g pixelHeight`), or the page shifts while loading. `ArrowContainer` icons and the `Logo*.svg` favicon files are here.
- Content photos share `rounded-xl shadow-lg shadow-black/30`.
- `Header.astro` is an HTML hero: the `Fondo.png` photo with a navy gradient overlay, the logo, the page's `<h1>` (from `SITE_NAME`), and a `CtaButton` (`fullWidth={false}`). The `Intro` section's title is therefore an `<h2>`; keep a single `<h1>` on the page.
- `Logo.svg` / `Logo2.svg` are auto-traced vectors with an opaque pale background; their light shapes are cut-outs, so the background can't be removed by deleting paths. `logo-white.png` was made by rendering `Logo2.svg` and mapping luminance to alpha.

## Styling

- Tailwind 4 is wired in through the `@tailwindcss/vite` plugin in `astro.config.mjs` (no `tailwind.config.js`). Theme tokens and custom utilities live in `src/styles/globals.css` using `@theme` and `@utility`.
- Colours come only from the brand tokens in `@theme`: `page` (background), `band` (alternating sections), `surface` / `surface-raised` (cards, arrows, borders), `accent` / `accent-hover` (buttons, list markers, hover), `on-accent` (text on accent), `fg` / `muted` (text). Use them as `bg-surface`, `text-muted`, `marker:text-accent`, etc.; don't reintroduce raw Tailwind colours (`gray-900`, `blue-500`) or hex values.
- `--font-sans` is Open Sans, so it's the default everywhere; `font-dancing` (Dancing Script, weight 700 only) is used for the name plate in `ProfileTitle`.
- Body text is `text-base md:text-lg`, left-aligned (no `text-justify`). Bulleted lists use `list-disc pl-5 space-y-2 marker:text-accent`.
- `clip-arrow` has a fixed 40px point; it needs a background colour on the element to be visible.
- Interactive elements get `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`.
- Component `<style>` blocks that need Tailwind use `@reference "../styles/globals.css"`.
- Use `class:list` for conditional classes.

## Conventions

- Import via the `@/*` alias (maps to `src/*`, set in `tsconfig.json`, which extends `astro/tsconfigs/strict`).
- `src_legacy/` is excluded from TypeScript and the build — don't modify it or import from it.
