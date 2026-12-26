<div align="center">

<img src="docs/banner.svg" alt="Animated banner for the Reyansh Dixit engineering portfolio" width="100%" />

# Reyansh Dixit Engineering Portfolio

Source for [iamreyansh.online](https://iamreyansh.online/): a React and TypeScript portfolio that prerenders crawlable routes with Vite and serves them from a Cloudflare Worker.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-4.173.1-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white)](https://developers.cloudflare.com/workers/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[Overview](#overview) · [Architecture](#architecture) · [Local Development](#local-development) · [Deployment](#deployment) · [Structure](#structure)

[Open the live site](https://iamreyansh.online/) · [Assistant Fine-Tune](https://iamreyansh.online/case-studies/assistant-finetune) · [MCP Lens](https://iamreyansh.online/case-studies/mcp-lens)

</div>

## Overview

This repository is the private source for Reyansh Dixit's public portfolio. The homepage introduces the author, lists two published case studies, and describes the working process. Supporting routes cover skills, certificates, contact, insights, a RAG chunk estimator, legal pages, and editorial standards.

Published case studies:

| Case study | Path | Source repository |
| --- | --- | --- |
| Assistant Fine-Tune | [`/case-studies/assistant-finetune`](https://iamreyansh.online/case-studies/assistant-finetune) | [ReyanshDixit/assistant-finetune](https://github.com/ReyanshDixit/assistant-finetune) |
| MCP Lens | [`/case-studies/mcp-lens`](https://iamreyansh.online/case-studies/mcp-lens) | [ReyanshDixit/mcp-lens](https://github.com/ReyanshDixit/mcp-lens) |

Assistant Fine-Tune is documented as a local framework for LoRA and QLoRA adaptation, holdout evaluation, and local inference. MCP Lens is documented as a self-hosted Rust gateway for Model Context Protocol tracing, SQLite cost tracking, and Prometheus metrics. Each featured project owns its own code and deployment instructions.

Older `/projects` and `/work` URLs are retired. The Worker returns HTTP 404 for those paths, and the production build check fails if a published page still links to them.

### Browser preview

[![Stored portfolio preview at desktop and mobile widths](docs/media/portfolio-preview.webp)](https://iamreyansh.online/)

`docs/media/portfolio-preview.webp` is a stored local Chromium capture at 1,440 px and 393 px. The live homepage currently lists Assistant Fine-Tune and MCP Lens; use [iamreyansh.online](https://iamreyansh.online/) for the published page.

## Architecture

The build writes static HTML for every published route. The Worker then serves those assets, applies canonical redirects and security headers, and exposes a small health API.

![Existing portfolio architecture illustration](docs/media/portfolio-architecture.svg)

```mermaid
flowchart TD
  A["Route data in src/seo and src/data"] --> B["Vite build with routePages plugin"]
  B --> C["Prerendered HTML, sitemap.xml, image-sitemap.xml"]
  C --> D["Cloudflare Worker and ASSETS binding"]
  E["Visitor request"] --> D
  D --> F{"Path type"}
  F -->|Canonical host or alias| G["301 or 308 redirect"]
  F -->|GET /api/health| H["JSON status and BUILD_SHA"]
  F -->|POST /api/visit| I["204 empty response"]
  F -->|Published asset or route| J["Static HTML or file from dist"]
  J --> K["React hydrates interactive pages"]
  K --> L["Homepage, case study, insights, or tool"]
```

Build-time behavior lives in `vite.config.ts`. After Vite emits `dist/`, the `routePages` plugin rewrites titles, descriptions, canonical URLs, hreflang tags, and JSON-LD for each entry in `seoRoutes`. It also writes `dist/sitemap.xml` and `dist/image-sitemap.xml`.

Request handling lives in `worker/index.js`:

- Canonical host is `iamreyansh.online`. HTTP and `www` requests on that host redirect to HTTPS.
- `/terms`, `/tos`, and `/privacy` redirect to the published legal paths.
- `/api/health` returns `{ status, buildSha, timestamp }`. `BUILD_SHA` defaults to `unknown`.
- `/api/visit` accepts `POST` and returns `204`. Other methods on the registered APIs return `405`.
- Unknown `/api/*` paths return `404`.
- HTML responses set frame, CSP, and referrer headers. Hashed `/assets/` files receive a long-lived immutable cache header.

`wrangler.jsonc` binds `./dist` as `ASSETS`, runs the Worker first, and uses `404-page` handling so missing URLs keep a real 404 status.

## Local Development

Use Node.js that satisfies Vite 8 (`^20.19.0 || ^22.13.0 || >=23.5.0`). GitHub Actions in this repository runs Node 22. The repository is private, so clone access requires GitHub permission.

```bash
git clone --branch main https://github.com/ReyanshDixit/rriyansh-portfolio.git
cd rriyansh-portfolio
npm ci
npm run dev:worker
```

`npm run dev:worker` builds the site and starts Wrangler on `http://127.0.0.1:8787/`. That process serves the built portfolio and `/api/health`. Local Wrangler mode does not require a Cloudflare login. Use `npm run dev` for Vite hot reload without the Worker. After changing bundled frontend source, rebuild before checking Worker behavior.

<details>
<summary>npm scripts</summary>

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite` | Vite development server with hot reload |
| `dev:worker` | `npm run build && wrangler dev --config wrangler.jsonc --ip 127.0.0.1 --port 8787` | Production-like local serve through the Worker |
| `build` | `BROWSERSLIST_IGNORE_OLD_DATA=true vite build` | Production build and route prerender |
| `preview` | `vite preview` | Serve the Vite build without the Worker |
| `lint` | `eslint .` | ESLint |
| `typecheck` | `tsc --noEmit -p tsconfig.app.json` | TypeScript check for `src/` |
| `verify:build` | `node scripts/verify-build.mjs` | Static HTML, metadata, and retired-route checks |
| `verify:worker` | `node scripts/verify-worker.mjs` | Worker redirects, headers, APIs, and 404 contracts |
| `check:links` | `node scripts/check-links.mjs` | Internal links in built HTML |
| `check:schema` | `node scripts/check-schema.mjs` | One JSON-LD graph per built page |
| `verify` | typecheck, build, verify:build, check:links, check:schema, verify:worker | Full local gate used by CI |
| `deploy` | `npm run build && npx wrangler deploy && node scripts/ping-indexnow.mjs` | Build, publish, then notify IndexNow |

</details>

<details>
<summary>Environment setup</summary>

Local viewing does not require environment variables. Copy values only when you are configuring a real integration, and keep secrets out of version control.

| Name | Where it is read | Role |
| --- | --- | --- |
| `INDEXNOW_KEY` | `scripts/ping-indexnow.mjs` during `npm run deploy` | Optional IndexNow key. The script also has a checked-in fallback that matches `public/d0a1b9da4958af817dc0b83bb25a0294.txt`. |
| `VITE_GA4_ID` | `src/lib/analytics.ts` | Optional GA4 measurement ID for the consent-gated analytics helper |
| `BUILD_SHA` | Worker `/api/health` | Optional build identifier returned by the health endpoint |
| `SENTRY_DSN` | Listed in `.env.example` | Present in the example file. Application source does not currently read this name. |
| `GSC_VERIFICATION_TOKEN` | `vite.config.ts` build plugin | Optional Search Console HTML verification token |
| `PORTFOLIO_GOOGLE_TAG` | `vite.config.ts` build plugin | Optional GA4 `G-` ID or Tag Manager `GTM-` ID |
| `PORTFOLIO_TAG_SERVER_URL` | `vite.config.ts` build plugin | Optional direct GA4 server URL; only `https://metrics.iamreyansh.online` is accepted |
| `PORTFOLIO_EDGE_LOGS` | `worker/index.js` | Set to `1` to enable sampled Worker error logs |

`.env.example` lists `INDEXNOW_KEY`, `VITE_GA4_ID`, `BUILD_SHA`, and `SENTRY_DSN`. Search Console, tagging, and edge-log setup is documented in [`docs/search-analytics-setup.md`](docs/search-analytics-setup.md).

</details>

### Which check should I run?

| Change | Local verification |
| --- | --- |
| Homepage copy, title, or structured data | `npm run build && npm run verify:build && npm run check:schema` |
| Redirect, response header, or health endpoint | `npm run verify:worker` |
| Internal case-study or insight links | `npm run build && npm run check:links` |
| Frontend and Worker together | `npm run verify` |

`npm run verify` is the same gate used by [`.github/workflows/seo.yml`](.github/workflows/seo.yml). None of these commands publish the site.

## Deployment

Production publish is the `deploy` script: Vite build, `wrangler deploy`, then IndexNow ping. Wrangler uses [`wrangler.jsonc`](wrangler.jsonc):

- Worker name: `rriyansh-portfolio`
- Entry: `worker/index.js`
- Compatibility date: `2026-10-28`
- Assets directory: `./dist`
- `run_worker_first`: `true`
- HTML handling: `drop-trailing-slash`

[`vercel.json`](vercel.json) remains in the repository with header and rewrite rules. The checked-in deploy script publishes through Wrangler, not Vercel.

After deploy, [`.github/workflows/seo-watch.yml`](.github/workflows/seo-watch.yml) can check the live homepage, crawl files, `/api/health`, sitemaps, and a missing-page 404. The [Broken links](.github/workflows/links.yml) workflow runs on `main`, weekly, and by manual dispatch.

## Structure

<details>
<summary>Directory layout</summary>

| Path | Responsibility |
| --- | --- |
| `src/main.tsx`, `src/App.tsx` | Client entry, route selection, and page composition |
| `src/components/hero/` | Introduction, contact actions, social dock, and How I Work |
| `src/components/projects/PortfolioProjects.tsx` | Homepage project list from `projectCaseStudies` |
| `src/components/projects/CaseStudyPage.tsx` | Published case-study layout |
| `src/data/projectCaseStudies.ts` | Assistant Fine-Tune and MCP Lens case-study content |
| `src/seo/`, `vite.config.ts` | Route inventory, metadata, JSON-LD, and sitemaps |
| `src/seo/content.ts` | Insight pillar and article copy |
| `worker/index.js`, `wrangler.jsonc` | Edge request handling and Worker configuration |
| `scripts/` | Build, link, schema, Worker, and IndexNow checks |
| `public/` | Static assets, `robots.txt`, `llms.txt`, and `security.txt` |
| `docs/` | SEO, analytics, discovery notes, and README media |
| `.github/workflows/` | Verify, schema, links, Lighthouse, accessibility, CodeQL, and production watch |

</details>

<details>
<summary>Published routes and SEO</summary>

`src/seo/routes.ts` is the published route inventory. Current route families:

- `/` homepage
- `/case-studies/assistant-finetune` and `/case-studies/mcp-lens`
- `/editorial-standards`
- `/skills`, `/certificates`, `/contact`
- `/services` (the services list in `src/data/services.ts` is currently empty)
- `/insights` plus the local-first AI, RAG, MCP, and workflow automation guides in `src/seo/content.ts`
- `/tools/rag-chunk-estimator`
- `/privacy-policy`, `/terms-of-service`, `/accessibility`

Each generated page receives a canonical URL, `en-IN` and `x-default` hreflang tags, and one JSON-LD graph. `public/robots.txt` points crawlers at both sitemaps. `public/llms.txt` is a crawler-oriented site guide.

Locale helpers in `src/seo/model-paths.ts` and `src/seo/project-paths.ts` still describe earlier multilingual project studies. Those `/projects` URLs are not in `seoRoutes` and are treated as retired by the Worker and build checks.

Related documentation:

- [Editorial standards on the live site](https://iamreyansh.online/editorial-standards)
- [SEO implementation ledger](docs/seo-checklist.md)
- [GitHub discovery notes](docs/github-discovery.md)
- [Search Console, analytics, and Cloudflare setup](docs/search-analytics-setup.md)
- [Crawler-oriented site guide](https://iamreyansh.online/llms.txt)

</details>

## Case studies

### Assistant Fine-Tune

[Read the case study](https://iamreyansh.online/case-studies/assistant-finetune) · [Source](https://github.com/ReyanshDixit/assistant-finetune)

The published page describes a local Python framework for multilingual assistant adaptation. It covers licensed data preparation, frozen holdout separation, LoRA and QLoRA training paths, base-versus-tuned evaluation, and loopback inference. The case study records completed CPU experiments for SmolLM2-135M-Instruct and Qwen2.5-Coder-0.5B-Instruct, and it states that Qwen3-4B GPU fine-tuning remains pending.

### MCP Lens

[Read the case study](https://iamreyansh.online/case-studies/mcp-lens) · [Source](https://github.com/ReyanshDixit/mcp-lens)

The published page describes a four-crate Rust workspace that accepts Streamable HTTP MCP sessions, routes them to stdio or HTTP downstreams, and records traces, integer micro-cent costs, and Prometheus metrics. The dashboard is documented as server-rendered HTML with inline SVG charts and no JavaScript.

## Continuous integration

| Workflow | Trigger | What it checks |
| --- | --- | --- |
| [SEO and accessibility gates](.github/workflows/seo.yml) | Pull request and `main` | `npm run verify` on Node 22 |
| [Schema validation](.github/workflows/schema.yml) | Pull request and `main` | Built JSON-LD graphs |
| [Broken links](.github/workflows/links.yml) | `main`, weekly, manual | Built internal links |
| [Lighthouse CI](.github/workflows/lighthouse.yml) | Pull request | LCP and CLS assertions from `lighthouserc.json` |
| [Accessibility CI](.github/workflows/a11y.yml) | Pull request and selected `main` paths | axe on the production preview |
| [CodeQL](.github/workflows/codeql.yml) | Pull request, `main`, weekly | JavaScript and TypeScript analysis when `CODEQL_ENABLED` is `true` |
| [Production watch](.github/workflows/seo-watch.yml) | Daily and manual | Live homepage, crawl files, health endpoint, and a real 404 |

## Security

Report vulnerabilities privately as described in [`SECURITY.md`](SECURITY.md). The published contact is also listed in [`public/.well-known/security.txt`](public/.well-known/security.txt). Do not open public issues for undisclosed vulnerabilities.
