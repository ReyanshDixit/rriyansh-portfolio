# Batch closeouts

## Batch 2 — 2026-11-27

### Files changed

Route and content sources, static generation, Cloudflare Worker routing, consent UI and visit reporting, navigation, accessibility page, metadata, sitemaps, crawler files, CI verification, and SEO handoff documents were added or updated. The exact paths are recorded in the Git commit and `CHANGELOG.md`.

### Verification

`npm run verify` passed TypeScript, production build, 26-route HTML and metadata validation, JSON-LD parsing, sitemap coverage, image-sitemap generation, and Worker consent tests.

### Skipped and why

- Real service-detail and city pages: approved services, pricing, availability, and unique local evidence are not supplied.
- Case studies and measurable outcomes: project measurements and publication evidence are not supplied.
- Testimonials, reviews, ratings, and review schema: quotes, sources, and permission are not supplied.
- FAQPage on service and local pages: the underlying pages and approved business answers are pending Batch 3.
- VideoObject, audio, transcripts, and chapters: no publishable media was supplied.
- Refund and engagement policies: approved commercial terms are pending Batch 3.
- GA4, Search Console, Bing, GBP, IndexNow publication hooks, DNS, monitoring, rank tracking, citation tests, and outreach: external user action is required in Batch 4.
- Live Rich Results, Lighthouse, axe, HTTP-header, crawler, visual-regression, and Core Web Vitals evidence: deployment is required before these checks can be completed.
- Unique social artwork per route: only the existing approved portfolio preview is available. Every route has correct social metadata using that image.
- ISR and CMS revalidation: the current Vite site has no CMS. All published routes use build-time static generation and can be rebuilt by a future authenticated webhook.
