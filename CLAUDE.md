# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

This is the marketing landing page for **OctaSpace** (a decentralized GPU cloud / compute platform), built on top of the "Launch UI" Next.js template (see `package.json` name `launch-ui` and `components/logos/launch-ui.tsx`). It is a static site: Next.js App Router with `output: 'export'` in `next.config.mjs`, deployed as static HTML/JS (see `.github/workflows/gh-pages.yml`, which builds and publishes `./out` to GitHub Pages on tag push `v*`).

## Commands

```bash
npm run dev      # next dev --turbopack
npm run build    # next build (static export to ./out); postbuild runs next-sitemap
npm run start    # next start (only useful for local export preview; not used in prod)
npm run lint     # next lint
```

There is no test suite configured in this repo.

Node/GPU imagery/video assets live in `public/img/` (mp4s, screenshots) and are referenced directly with absolute `/img/...` paths — no image optimization is available since `images.unoptimized: true` (required for static export).

## Architecture

### Section components

`components/sections/*` is organized by **section category** (`hero/`, `feature/`, `bento-grid/`, `pricing/`, `navbar/`, `footer/`, `cta/`, `tabs/`, `stats/`, `items/`). The Launch UI template shipped several interchangeable variants per category; only the ones the site uses are kept (the rest were deleted, recover them from git history or the Launch UI template if a new look is wanted). Sections take their content as required props from `components/site/home-page.tsx`; they carry no placeholder defaults. Three sections are this site's own: `host/` (for GPU owners, with live earnings), `agents/` (renting through an AI agent over MCP; facts from docs.octa.space/agents) and `faq/` (native `<details>`, plus the `FAQPage` JSON-LD from the same text).

### Languages

The page exists in English at `/` and in German, Italian, Ukrainian, Russian and Simplified Chinese at `/de`, `/it`, `/uk`, `/ru`, `/zh` (the console's languages). Every text is in `lib/i18n/{en,de,it,uk,ru,zh}.ts`; `en.ts` defines the `Dictionary` type, so a string missing in another language fails the build. `{name}` placeholders are filled by `format` (`lib/i18n`). Two root layouts, so each page's `<html lang>` is its own: `app/(en)/` for `/` and `app/(intl)/[locale]/` (`generateStaticParams`, `dynamicParams = false`) for the rest. Both render `components/site/root-shell.tsx` (html/body, `Navbar`, `Footer`, the cookie banner, `Organization`/`WebSite` JSON-LD) and `components/site/home-page.tsx` (the `<main>`). `lib/i18n/metadata.ts` gives each language its title, description, canonical and `hreflang` alternates (`x-default`: English). Languages are chosen only in the navbar (`components/sections/language-switcher.tsx`, a menu portalled next to the header because the header's `fade-bottom` mask clips anything below it); it shows SVG flags from `components/logos/flags.tsx` (emoji flags do not render on Windows; English uses the UK flag). To add a language: a dictionary in `lib/i18n/`, its entry in `locales`, `localeNames`, `localeTags` and `dictionaries`, a flag, and its path in `LANDINGS` of `components/analytics/attribution.ts` and of cube's `Acquisition::WebsiteOrigin`. Chinese uses the console's terms (cube `docs/LOCALIZATION.md`), `zh-Hans` in `<html lang>` and `hreflang`, and system fonts (`root-shell.tsx`). Facts in the copy (payments, billing, the 15% fee, hosting) come from docs.octa.space: keep them in step with the docs.

### Analytics

Google Analytics is loaded by `components/analytics/consent.tsx` only with consent, by the console's `regional` rule (cube `docs/ACQUISITION.md`): the country comes from Cloudflare's `/cdn-cgi/trace`; outside the EEA, the UK and Switzerland GA loads without asking, elsewhere (and when the country is unknown) only after Accept. Clicks on links to the console send a GA event `console_click` with the nearest `data-placement` (navbar, hero, features, pricing, host, cta, footer). Never put UTM on links from this site to the console: it turns the console's `internal_landing` channel into `referral`. Never put `rel="noreferrer"` on them either: the console knows a visitor from octa.space by the Referer (`linkTarget` in `lib/utils.ts` gives `noopener` only). The visitor's own source is another matter: `components/analytics/source-params.tsx` copies `utm_*`, `ref` and ad click ids from the page's address to the console link being followed, without storing them.

All outbound URLs (console, docs, render, socials) and the API base live in `config/site.ts` (`siteConfig.console.*`, `siteConfig.links.*`, `siteConfig.apiUrl`). The user panel is `https://console.octa.space` (was `cube.octa.computer`); OctaRender links go to `console.octa.space/render` too ("Learn more" in the render section goes to the docs), not to the old `render.octa.space` landing.

`components/ui/*` holds the shared primitives these sections are built from (`Mockup`/`MockupFrame`, `Screenshot`, `Section`, `Navbar`, `PricingColumn`, `Tile`, etc.), plus shadcn/ui-style primitives (`button`, `sheet`, `tabs`). `components.json` configures shadcn (`style: new-york`, base color `zinc`, no class prefix); use `npx shadcn` conventions if adding new primitives.

`components/illustrations/*` and `components/logos/*` are decorative SVG/visual components (illustrations used inside feature/bento sections; logos used in navbar/footer).

### Live network data flow

`lib/octa-network.ts` fetches live stats from the public API (`oas`, `https://api.octa.space`): `GET /network` (GPUs, nodes online, countries, TFLOPS, users, sessions, AI tokens, `render.frames_total`) and `GET /stats/gpu/current` (per GPU model: `available`, `available_price` percentiles in micro-USD per GPU-hour). Both in parallel with a 5s timeout; on any error it falls back to `fallbackOctaNetworkSnapshot`. Pricing cards show `available_price.p10` ("From") for models with GPUs available, RTX 30 generation and newer (`legacyGpu` drops GTX, RTX 20xx, Quadro, Tesla), fastest first by `ai_score`; each card links to its Pulse page (`pulseGpuUrl`). Response shapes are `OasWeb.Schemas.Network` and `OasWeb.Schemas.GpuCurrent` in `../oas/lib/oas_web/schemas/`. `NetworkStatsGridBoxed` shows use, not size: GPUs, sessions ever started (`sessions.total`, the whole history since 2026-12-06) with the last 24 hours, sessions running, AI tokens of all time (`ai.all_time`; `ai.total` is only the last 30 days). `components/site/home-page.tsx` fetches the snapshot server-side once and passes it as `initialSnapshot` into `NetworkSnapshotProvider` (`components/sections/network-snapshot.tsx`), a client component that re-fetches on mount and exposes it via context to `NetworkStatsGridBoxed`, `NetworkStatsStrip`, `NetworkPricing` (top 10 models), `HeroOffer` (the hero's live prices) and `HostEarnings` (a rented GPU's day at the median price renters paid, less the 15% fee). The snapshot holds numbers only (`NetworkStats`, `GpuStat`); these components word them from the dictionary. With `output: 'export'` the server-side fetch happens only at build time; the client re-fetch keeps numbers live after deploy (the API sends `Access-Control-Allow-Origin: *`).

### Theming via CSS custom properties, not Tailwind config

Brand colors are defined as OKLCH custom properties per "brand" (ember, fire, ultraviolet, ice, titanium, emerald, holo, electro, octa) in `styles/theme.css`, with light values under `:root` and dark overrides under `.dark`. The root layout forces dark mode unconditionally (`<html class="dark" style={{ colorScheme: "dark" }}>` in `components/site/root-shell.tsx`); there is no light/dark toggle, and `Screenshot` takes a single `src`.

Pages/sections opt into a brand palette by overriding the semantic variables (`--brand`, `--brand-foreground`, `--background`, `--primary`, `--muted`, `--radius`) inline via `style` with `light-dark()` on the wrapping element: see `octaBrand` in `components/site/root-shell.tsx`, which maps the site to the `octa` brand (`--background-octa`, `--brand-octa`, etc). To reskin to a different brand, change that mapping rather than editing Tailwind classes throughout.

`app/globals.css` is the entry point importing `styles/utils.css`, `styles/pro.css`, `styles/theme.css`, `styles/terminal.css`, and `tw-animate-css`, then defines the Tailwind v4 `@theme inline` block that wires semantic CSS vars (`--color-*`, `--radius-*`, `--spacing-container*`) into Tailwind utilities. There is no `tailwind.config.ts`/`.js` — Tailwind v4 is configured entirely through CSS (`@theme` + `@custom-variant dark`).

### SEO

`config/site.ts` holds shared site metadata (name, url, description, social links) consumed by `lib/i18n/metadata.ts` (per-language `Metadata`) and `components/site/root-shell.tsx` (JSON-LD for `Organization` and `WebSite`). The privacy policy lives in the docs (`siteConfig.links.privacy`), not on this site. `next-sitemap.config.js` generates `sitemap.xml`/`robots.txt` into `./out` as a `postbuild` step; keep its `exclude` list (currently `/llms.txt`, `/api/*`, `/admin/*`) in sync with real routes under `app/`.

`/llms.txt` (llmstxt.org, for AI assistants and agents) is a static route handler, `app/llms.txt/route.ts`, written by `lib/llms.ts` at build time: a summary of the product, billing and hosting facts (from docs.octa.space, like the FAQ), every GPU model with its price and Pulse page from the API, and links to the docs as `.md`. There is no `llms-full.txt` here: the docs publish their own (Mintlify generates `docs.octa.space/llms.txt` and `llms-full.txt`), and `llms.txt` links to it.

### Lint config duplication

Both a legacy `.eslintrc.json` (used by `next lint`) and a flat `eslint.config.js` exist with overlapping rules (`unused-imports`, `simple-import-sort`). Keep both in sync if changing lint rules, or check which one is actually active before assuming a rule change took effect.
