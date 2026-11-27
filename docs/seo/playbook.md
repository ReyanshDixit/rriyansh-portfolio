# SEO, GEO, and accessibility playbook

## Source of truth

`src/seo/routes.ts` owns indexable routes, metadata, canonical URLs, and connected schema graphs. `src/seo/content.ts` owns published technical guides. The Vite build writes route-specific HTML and both sitemaps. New indexable content must be added to these sources rather than hand-added to a sitemap.

## Rendering

The site uses build-time static generation because the current application is Vite and React without a CMS. Every indexable route contains its primary heading, answer, links, metadata, and JSON-LD in the initial HTML. React adds interactivity after load. A future CMS can trigger the same build through a signed deployment webhook.

## Entity and location

The canonical person ID is `https://iamreyansh.online/#person`. The website and professional-service nodes reference that ID. Public location is limited to Faridabad, Haryana, India and the visible service coverage of Faridabad, Delhi NCR, and remote teams across India. Do not add a street address, phone number, prices, reviews, or performance metrics without approved evidence.

## Content architecture

Four pillars cover local-first AI, RAG pipelines, Model Context Protocol, and workflow automation. Each pillar links to three supporting guides and every supporting guide links back to the pillar and its siblings. Technical claims cite primary documentation. Project case studies remain pending until the owner supplies measurable evidence.

## Metadata and schema

Each route has one title, description, canonical, language alternates, Open Graph URL, and connected schema graph. Content types are conservative. Technical guides use `TechArticle`, collections use `CollectionPage`, the calculator uses `WebApplication` plus `SoftwareApplication`, and non-home pages include `BreadcrumbList`.

## Consent and measurement

Visit reporting is optional. The browser sends `/api/visit` only after acceptance. The Worker independently requires the accepted request value and consent cookie before notifying the site owner. Reject and withdrawal keep reporting off. Any future analytics adapter must read the same preference before loading or sending an event.

## Release gates

Run `npm run verify`. This type-checks, builds, validates route metadata and JSON-LD, checks sitemap coverage, and tests Worker consent enforcement. After deployment, complete the checks in `validation-report.md` and record the deployed commit in `CHANGELOG.md`.
