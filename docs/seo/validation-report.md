# Batch 2 validation report

## Batch 3 and Batch 4 scope

Typed data, conditional schema omission, evidence fallbacks, route generation, IndexNow plumbing, consent gating, health response, security headers and CI configurations are validated by the repository verification command. Search Console, Bing, GBP, GA4 property delivery and live IndexNow receipt remain user action required.

Status values are passed, failed, blocked, or untested.

| Check | Status | Evidence |
|---|---|---|
| TypeScript | passed | `npm run typecheck` |
| Production build | passed | `npm run build` |
| Initial HTML on indexable routes | passed | 26 generated `index.html` files |
| Unique title, canonical, and description | passed | `scripts/verify-build.mjs` |
| One H1 per generated route | passed | `scripts/verify-build.mjs` |
| JSON-LD parses | passed | `scripts/verify-build.mjs` |
| Sitemap contains generated canonicals | passed | `scripts/verify-build.mjs` |
| Image sitemap generated | passed | `scripts/verify-build.mjs` |
| Rejected consent suppresses notification | passed | `scripts/verify-worker.mjs` |
| Accepted consent permits one notification | passed | `scripts/verify-worker.mjs` with mocked outbound request |
| Rich Results eligibility | untested | Requires deployed public URLs and Google Rich Results Test |
| Search crawler rendered HTML | untested | Requires deployment and live HTTP checks |
| Live security headers | untested | Requires deployment response inspection |
| Lighthouse and axe | untested | Requires deployed browser run |
| Field LCP, INP, and CLS | blocked | Requires public field data after deployment and sufficient traffic |
| Search Console and Bing indexing | blocked | User action required in Batch 4 |

## Post-deploy checks

1. Open `/sitemap.xml`, `/image-sitemap.xml`, `/robots.txt`, `/llms.txt`, and `/llms-full.txt`.
2. View source on `/insights/rag-pipelines` and confirm the answer, canonical, and JSON-LD are present before JavaScript.
3. Open an unknown route and confirm HTTP 404 in the Network panel.
4. Test `/privacy` and confirm one 301 hop to `/privacy-policy`.
5. In a fresh browser profile, reject reporting and confirm no `/api/visit` request. Accept in another fresh profile and confirm one request. Withdraw on `/privacy-policy` and confirm later visits remain silent.
6. Test home, projects, insights, certificates, contact, and policies with keyboard, 200% zoom, reduced motion, and a 375-pixel viewport.
7. Run representative URLs through Schema Markup Validator, Rich Results Test, PageSpeed Insights, and an axe browser audit.
