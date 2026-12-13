# Service page release verification

Private review branch only; not deployed.

Direct GETs to the production home and case-study routes from the build environment returned HTTP 403 via Envoy, with `x-openai-site-blocked: true`, with default and Chrome User-Agent strings. An independent web fetch could read the homepage and MotionWeb case study. This is evidence of a build-environment access restriction, not evidence that Cloudflare Firewall or the origin rejected these requests. No WAF or origin configuration was changed.

The locked dependency install, TypeScript, Vite build, HTML checks, sitemap, internal links, JSON-LD graph, and Worker contract checks passed. The local review build used hash-checked source and assets transferred from the private repo; the GitHub connector could not transfer the unreferenced 9.6 MB `public/media/intro-4k.mp4`. It was not removed from Git or modified. GitHub production CI was not run. Wrangler local failed before binding with `uv_interface_addresses returned Unknown system error 1`; application checks used the new Vite `npm run start` clean-route preview. This preview does not substitute for a production edge check.

| Route | Local HTTP | Rendered words | Sitemap | Service, FAQPage, BreadcrumbList | Lighthouse mobile | LCP | CLS | TBT |
|---|---:|---:|---|---|---:|---:|---:|---:|
| /services/ai-automation | 200 | 933 | Pass | Pass | 95 | 2.865 s | 0.006 | 0 ms |
| /services/rag-pipelines | 200 | 949 | Pass | Pass | 95 | 2.931 s | 0.005 | 0 ms |
| /services/full-stack | 200 | 951 | Pass | Pass | 96 | 2.721 s | 0.031 | 8 ms |

Lighthouse 13.8.0 simulated mobile, one navigation per route, local preview. This run did not produce INP; TBT is reported separately. All routes miss the 2.5-second lab LCP target; all are below 0.1 for CLS. Audit fonts and the LCP element before release, and verify the real Cloudflare response from a normal client. Do not change security based solely on the build-environment proxy response.
