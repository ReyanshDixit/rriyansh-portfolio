# SEO, AI discovery and measurement ledger

Reviewed 12 December 2026. This ledger records every supplied requirement. A code change, a hosted configuration, and a measured search outcome are different things. The repository does not contain private account credentials, analytics IDs, invented testimonials, or production model results.

Use `npm run verify` to validate the build. For external work, obtain authorized access to the relevant dashboards before connecting accounts or collecting visitor data. Google does not require llms.txt for AI search, and no schema type guarantees a rich result.

| # | Requirement | Status and next action |
| ---: | --- | --- |
| 1 | **Primary Keyword in Title Tag** | Implemented: keyword-led route titles and a title-length cap. |
| 2 | **High-CTR Meta Descriptions** | Implemented: unique route-specific descriptions in the 150–160 character editorial range. |
| 3 | **Single Descriptive H1 Tag** | Verified by the static-page check; UI uses one case-study H1. |
| 4 | **Semantic H2–H6 Heading Hierarchy** | Implemented for the new case study and editorial page; sitewide heading checks apply to static pages. |
| 5 | **Search Intent Matching** | Implemented for the model page as a sourced case study with steps and comparison; no SERP position claim. |
| 6 | **Clean, Keyword-Focused URL Slugs** | Implemented for new canonical model and language URLs. |
| 7 | **First-100-Words Topic Placement** | Implemented in the model-study leads. |
| 8 | **Semantic & LSI Keyword Coverage** | Implemented with natural technical wording; no keyword-density or ‘LSI’ gimmick. |
| 9 | **Information Gain Optimization** | Implemented: original engineering decisions and source-backed limits, not invented results. |
| 10 | **Content Freshness & Modified Dates** | Implemented for new and materially updated pages; configure Search Console data for decay reviews. |
| 11 | **Thin Content Consolidation** | Review with traffic data before merging other pages; new case study expands the original brief. |
| 12 | **Keyword Cannibalization Resolution** | Distinguished the project overview from the new long-form training workflow; use query data to detect other overlap. |
| 13 | **Topic Cluster & Pillar Architecture** | Existing Insights pillars; new model case linked from home and editorial index. |
| 14 | **Descriptive Image Alt Attributes** | Decorative assets use empty alt text; brand/logo assets use names or adjacent labels. Full media inventory is not certified. |
| 15 | **Descriptive Image File Names** | New model page adds no photo assets; existing meaningful filenames retained. |
| 16 | **Contextual Internal Anchor Text** | Implemented descriptive case-study and evidence links. |
| 17 | **Strategic Internal Link Equity Flow** | Home links to the case study; authoritative traffic data is unavailable. |
| 18 | **Orphan Page Elimination** | Editorial site index links all canonical URLs; HTML crawl verifies reachability. |
| 19 | **Breadcrumb Navigation Trails** | Existing templates keep breadcrumbs. New case study uses a linked contents menu, not a Portfolio breadcrumb, per the design request. |
| 20 | **Anchor-Linked Table of Contents** | Implemented linked step and section contents. |
| 21 | **Clean XML Sitemap (`sitemap.xml`)** | Generated, deduplicated three overlapping Insights canonicals, and checked; submission needs access to a verified webmaster property. |
| 22 | **`robots.txt` Crawl Directives** | Handled through the repository robots file. |
| 23 | **Self-Referencing Canonical Tags** | Self-canonicals generated and checked. |
| 24 | **URL Parameter Canonicalization** | Canonical metadata excludes tracking queries; no faceted result pages are generated. |
| 25 | **Full-Site HTTPS / SSL Enforcement** | Worker canonical redirects and security headers; site served over Cloudflare HTTPS. |
| 26 | **Preferred Domain Protocol Redirects** | Redirect conventions in the Worker. Cloudflare aliases also depend on connected host configuration. |
| 27 | **Redirect Chain & Loop Flattening** | Worker normalizes supported aliases in one redirect; no guarantee for redirects imposed outside the Worker. |
| 28 | **Broken Link (`404` / `410`) Cleanup** | Built internal links checked; third-party links and historic outbound failures require their own monitoring. |
| 29 | **Crawl Budget Optimization** | Canonical route inventory and true missing-page handling; no infinite generated filters. |
| 30 | **Three-Click Site Depth Architecture** | Editorial site index reachable from home links every canonical page. |
| 31 | **Mobile-First Content Parity** | Model content shared across viewport sizes; same static route data and links. |
| 32 | **Responsive Viewport Meta Tag** | Responsive viewport inherited on every generated route. |
| 33 | **Server-Side Rendering (SSR) or Static Generation (SSG)** | Generated HTML for canonical routes; interactive locale switching enhances it. |
| 34 | **IndexNow Instant Indexing** | Repository IndexNow script retained; real submissions require configured production key and authorized deploy path. |
| 35 | **Meta Robots `noindex` Governance** | Utility and error indexing rules, where applicable. No cart/login pages. |
| 36 | **`X-Robots-Tag` HTTP Headers** | Worker applies noindex headers to relevant downloadable assets. |
| 37 | **Semantic HTML5 Landmarks** | Implemented for the case study, editorial page and current site sections. |
| 38 | **Faceted Navigation Crawl Control** | Not applicable to the current portfolio: no faceted search pages. |
| 39 | **Trailing Slash Standardization** | Canonical slash-free routes and normalization, except root slash. |
| 40 | **Server Log File Monitoring** | Needs Cloudflare access-log export or analytics permissions; repository is not evidence of collection. |
| 41 | **HTTP Status Code Accuracy** | Worker tests cover status contracts including 301, 404 and known removals as applicable. |
| 42 | **Subdirectory Content Hosting** | Guides are under /insights; translated content uses subdirectories. |
| 43 | **Largest Contentful Paint (LCP) Optimization** | Text-led case-study hero and deferred JS; field LCP is not measured here. |
| 44 | **Interaction to Next Paint (INP) Optimization** | Reduced JavaScript for the model route; the 200 ms field INP target needs real traffic data. |
| 45 | **Cumulative Layout Shift (CLS) Prevention** | Static content precedes JS; responsive dimensions and content checked. Field CLS requires traffic data. |
| 46 | **Next-Gen Image Compression (WebP & AVIF)** | Existing WebP assets; no new large image introduced. |
| 47 | **Explicit Media Dimensions** | Existing preview uses dimensions/aspect ratio; no broad image-inventory certification. |
| 48 | **Below-the-Fold Lazy Loading** | Existing below-fold workflow assets lazy-load; new hero is text. |
| 49 | **LCP Hero Image `fetchpriority="high"**` | Not applicable to the text-only new hero. |
| 50 | **Critical Above-the-Fold CSS Inlining** | Existing initial styles and font preload retained; no asynchronous switch that risks an unstyled first paint. |
| 51 | **Non-Blocking JavaScript (`defer` / `async`)** | Vite modules are deferred by default. |
| 52 | **JavaScript Code Splitting & Tree Shaking** | Separate normal portfolio and model article entry chunks. |
| 53 | **HTML, CSS, and JS Minification** | Vite minifies bundled CSS and JS; generated HTML stays readable and compressible. |
| 54 | **Brotli & Gzip Server Compression** | Cloudflare negotiates compression; no origin compression feature claimed without observed headers. |
| 55 | **Content Delivery Network (CDN) Caching** | Cloudflare Workers + static assets provide edge delivery. |
| 56 | **Immutable Browser Cache Headers** | Worker handles immutable caching for content-hashed asset paths. |
| 57 | **Time to First Byte (TTFB) Optimization** | Static edge serving; no claim of an 800 ms field result. |
| 58 | **WOFF2 Font Preloading & `font-display: swap**` | Retained WOFF2 preload and font-display swap; model routes use the same font stack. |
| 59 | **Third-Party Script Auditing** | No new third-party runtime scripts; existing consent is retained. |
| 60 | **Responsive `srcset` & `sizes` Images** | New page has no content images; existing media inventory not re-encoded. |
| 61 | **Direct-Answer Lead Paragraphs** | Implemented concise answer-first case-study leads. |
| 62 | **Entity-First Writing Style** | Llama 3.2, Ollama, Pydantic, GGUF and LoRA named explicitly. |
| 63 | **`/llms.txt` Markdown Directory File** | Updated both llms.txt directories; not a Google ranking requirement. |
| 64 | **AI Search Crawler Permissions** | Search crawler rules in robots.txt; permission does not guarantee crawling or citations. |
| 65 | **Structured HTML Comparison Tables** | Semantic model comparison table. |
| 66 | **Natural-Language Question Subheadings** | Visible natural-language FAQ headings. |
| 67 | **Quotable Original Data & Metrics** | Source configuration details documented; measured metrics withheld until a benchmark exists. |
| 68 | **Semantic Co-Occurrence Optimization** | Brand and specific engineering topics described in article and JSON-LD. |
| 69 | **Self-Contained Fact-Dense Bullet Points** | Standalone workflow checks and production gates. |
| 70 | **Verifiable Author & Creator Attribution** | Named author and attributed source revision. |
| 71 | **Evidence-Backed Factual Claims** | Pinned links and verification limits displayed. |
| 72 | **Cross-Platform Brand Entity Consistency** | Verified profile links reused; no edits submitted to external profiles. |
| 73 | **Multi-Turn Follow-Up Query Coverage** | FAQ, alternatives, failure modes, and next steps included. |
| 74 | **Canonical Glossary & Concept Definitions** | Glossary on the case-study page. |
| 75 | **Knowledge Graph `sameAs` Entity Linking** | Existing verified GitHub, LinkedIn and coding profile sameAs links. |
| 76 | **Zero-Fluff Opening Sentences** | Direct answer-first content. |
| 77 | **Explicit Year & Version Labeling** | Source revision, base version and publication date documented. |
| 78 | **Plain-HTML Content Extractability** | All core content available in prerendered semantic HTML. |
| 79 | **JSON-LD Structured Data Implementation** | Connected JSON-LD generated and checked. |
| 80 | **Organization & Person Schema** | Existing Person and service identity retained; no separate organization invented. |
| 81 | **Article & BlogPosting Schema** | Article metadata for the case study; BlogPosting not misapplied. |
| 82 | **BreadcrumbList Schema** | Generated BreadcrumbList matches reachable site categories. |
| 83 | **FAQPage Structured Data** | Visible FAQ has FAQPage metadata; the site is not eligible for Google FAQ rich results by default. |
| 84 | **HowTo Step-by-Step Schema** | HowTo metadata for documented procedure; Google no longer shows HowTo rich results. |
| 85 | **Product, Offer & AggregateRating Schema** | Not applicable: no purchasable product, stock or verified ratings for this case. |
| 86 | **SoftwareApplication Schema** | Existing estimator marked SoftwareApplication; no unverified prices or products. |
| 87 | **VideoObject Schema** | No uploaded real video on the new case page. Animated HTML previews are not video uploads. |
| 88 | **WebSite & SearchAction Schema** | WebSite entity retained; no fake SearchAction on a site without internal search. |
| 89 | **ProfilePage Schema** | Creator home marked ProfilePage. |
| 90 | **Connected `@id` Schema Graphs** | Connected Person, WebSite, WebPage and Article IDs checked. |
| 91 | **Editorial Backlink Acquisition** | External backlinks require outreach or voluntary mentions; none fabricated. |
| 92 | **Data-Driven Digital PR Assets** | Existing calculator plus published engineering case study; no guarantees of coverage. |
| 93 | **Unlinked Brand Mention Reclamation** | Needs a monitoring source and permission before any outreach. |
| 94 | **Broken Link Building Outreach** | No outreach performed. Links must be relevant and individually approved. |
| 95 | **Complete E-E-A-T Trust Pages** | Editorial standards, About, Contact and policy links present. |
| 96 | **First-Hand Experience Documentation** | Pinned original implementation and source checks; no fabricated production evidence. |
| 97 | **Deep Niche Topical Authority** | Existing Insights clusters plus detailed specialist case study. |
| 98 | **LocalBusiness Schema & NAP Consistency** | No invented street address or local listing; existing service area and contact retained. |
| 99 | **Multilingual & Geo-Targeted `hreflang` Architecture** | Ten self-canonical, reciprocal language variants. |
| 100 | **Verified User Reviews & Case Studies** | No verified reviews or production outcome supplied; no ratings published. |
| 101 | **GA4 + Consent Mode v2 Implementation** | Consent-gated GA4/GTM integration is wired but off by default: needs the verified property, configuration and consent test. |
| 102 | **Google Tag Manager (GTM) with Server-Side Tagging** | Client data-layer wiring is ready. Server-side GTM hosting, tag publishing and routing need account-owner approval. |
| 103 | **Conversion & Event Tracking Setup** | Define a future conversion as case-study open, source click or contact intent; Becomes measurable after tag activation; key event configuration is still account-side. |
| 104 | **Google Search Console Verification & API Connection** | Supports opt-in HTML verification; sitemap submission, API authorization and reporting need a verified property. |
| 105 | **Rank Tracking & Share-of-Voice Dashboard** | Blocked: requires a query set, benchmark geography and a reporting source. |
| 106 | **Backlink & Brand Mention Monitoring** | Blocked: requires a monitoring source and alert destination. |
| 107 | **Log File Analysis for Bot Behaviour** | Optional aggregate error telemetry is wired; Workers Logs and verified crawler access data need Cloudflare dashboard setup. |
| 108 | **Uptime & Error Monitoring** | Existing health endpoint plus a daily GitHub uptime spot check; continuous alerting needs an authorized monitor and destination. |
| 109 | **Content-Security-Policy (CSP) Header** | Security headers handled in the Worker; enforcement depends on testing real external providers, if later added. |
| 110 | **HSTS (HTTP Strict Transport Security)** | Worker HSTS for HTTPS responses. |
| 111 | **Clickjacking Protection (**`X-Frame-Options`**&#x20;/&#x20;**`frame-ancestors`**)** | Clickjacking headers on site HTML; intended local sandboxed previews preserved. |
| 112 | **Secure Cookie Flags** | No auth/session cookies are issued by this portfolio; consent preference is not authentication. |
| 113 | **Cookie Consent Management Platform (CMP)** | Consent UI already present. Not a GDPR/CCPA compliance certification. |
| 114 | **Web Application Firewall (WAF) & DDoS Protection** | Cloudflare is the host; account-level WAF rule configuration needs dashboard permissions. |
| 115 | **Regular Vulnerability Scanning & Patch Management** | Daily repository dependency audit. Patched high and critical findings in the current lockfile; the latest audit still reports nine moderate and two low findings. No 48-hour SLA is asserted. |
| 116 | **Full Keyboard Navigation Support** | New native selector and links support keyboard focus and activation. |
| 117 | **Color Contrast Compliance** | New case-study contrast designed for dark surfaces; not a sitewide WCAG certification. |
| 118 | **ARIA Landmarks & Semantic Roles** | Native semantic landmarks instead of redundant ARIA roles. |
| 119 | **Screen-Reader Testing** | Keyboard tested separately; physical VoiceOver/NVDA journeys require a real-device session. |
| 120 | **Accessible Form Error Handling** | No submitted form on the new case study. Native selector has a visible associated label. |
| 121 | `x-default`**&#x20;Hreflang Fallback** | English x-default for language variants. |
| 122 | **Self-Referencing Hreflang on Every Page** | Each language variant references its own canonical in hreflang. |
| 123 | **Reciprocal (Bidirectional) Hreflang Links** | All language variants reference one another; checked at build. |
| 124 | **Absolute URLs in Hreflang Tags** | Absolute https hreflang links. |
| 125 | **Localized Currency, Units & Formats** | No pricing data on this case; preserve technical versions and translate explanatory text. Other geo-specific formatting needs real regional offers. |
| 126 | **Above-the-Fold Value Proposition & Primary CTA** | Case study has a clear lead and a prominent source CTA; existing pages not redesigned wholesale. |
| 127 | **Trust Signal Placement Near Conversion Points** | Source evidence by the case-study CTA; no invented testimonials. |
| 128 | **Form Friction Audit** | No signup or checkout form on the model page; no new friction introduced. |
| 129 | **A/B Testing Programme** | Needs traffic volume, baseline instrumentation and experiment authorization. |
| 130 | **Heatmaps & Session Recording Review** | Not installed: session recording would require approved vendor, consent/privacy review and access. |
| 131 | **Content Decay Audit & Refresh Queue** | Needs 6–12 months of Search Console data and a content review owner. |
| 132 | **Content Pruning (Delete or Redirect Zero-Value Pages)** | No content removed without evidence; true 404s prevent empty route indexing. |
| 133 | **Editorial Brief & SME Review Workflow** | Editorial review checklist documented; no independent reviewer sign-off claimed. |
| 134 | **Video & Podcast SEO Optimization** | No podcast or uploaded video for the case; HTML animations do not qualify as video objects. |
| 135 | **Content Atomization for AI Extraction** | Semantic steps, Q&A and definitions in visible HTML. |
| 136 | **Off-Site Brand Mention & Citation Building** | External editorial mentions not purchased or fabricated; outreach not undertaken. |
| 137 | **Citation-First Content Formatting** | Answer first, source evidence and explicit verification boundaries. |
| 138 | **AI Overviews & “Share of Synthesis” Tracking** | Needs monitoring access, sampling plan and historical baseline; no promised AI citation share. |
| 139 | **Brand Entity Consistency Across the Web** | Canonical public site and verified profile links; third-party profiles not altered. |
| 140 | **Conversational Query Page Mapping** | Natural-language FAQ and topic sections tied to the fine-tuning workflow. |

References: [Google AI Search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [localized URLs and hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions), [Search documentation changes](https://developers.google.com/search/updates).
