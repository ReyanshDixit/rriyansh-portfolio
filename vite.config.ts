import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PortfolioNavigation } from './src/components/hero/PortfolioNavigation';
import { WorkPage } from './src/components/content/WorkPage';
import { ProjectStudy } from './src/components/projects/ProjectStudy';
import { ProjectSourceLink } from './src/components/projects/ProjectSourceLink';
import { ProjectCaseStudyIcon } from './src/components/projects/ProjectActionIcons';
import { projectStudyForPath } from './src/seo/project-paths';
import { ModelStudyArticle } from './src/components/projects/ModelStudyArticle';
import { BrandHome } from './src/components/ui/StackedLogo';
import { SocialDock } from './src/components/hero/SocialDock';
import { Footer } from './src/components/footer/Footer';
import { ModelStudyTeaser } from './src/components/projects/ModelStudyTeaser';
import { EditorialStandards } from './src/components/projects/EditorialStandards';
import { editorialPath, modelLanguage, modelLocaleForPath, modelOgLocale, modelStudyHome } from './src/seo/model-paths';
import { workCopy } from './src/data/workflow';
import { legalCopy, policyUpdated } from './src/data/legalCopy';
import { PERSONAL } from './src/lib/constants';
import { landingIntro, profile } from './src/data/profile';
import { projectNotes, workingProjectsTitle } from "./src/data/projectNotes";
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import { skillCategories } from './src/lib/skills';
import { insightBySlug, pillarPages, relatedInsights } from './src/seo/content';
import { canonicalUrl, routeAlternates, schemaForRoute, seoRoutes, SITE_URL } from './src/seo/routes';
import { services } from './src/data/services';
import { caseStudies } from './src/data/caseStudies';
import { insights } from './src/data/insights';

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
const escapeXml = (value: string) => escapeHtml(value);

function staticBody(path: string) {
  if (path === '/work' || path.startsWith('/work/')) return renderToStaticMarkup(createElement(WorkPage, { path }));
  const locale = modelLocaleForPath(path);
  if (locale) return renderToStaticMarkup(createElement(ModelStudyArticle, { locale }));
  if (path === editorialPath) return renderToStaticMarkup(createElement(EditorialStandards));
  const homeLink = '<nav aria-label="Breadcrumb"><a href="/">Portfolio</a></nav>';
  const projectStudy = projectStudyForPath(path);
  if (projectStudy) return renderToStaticMarkup(createElement(ProjectStudy, projectStudy));
  const projectList = projectNotes.map(item => `<li class="text-project"><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.summary)}</p><div class="text-project-actions"><a class="project-study-link" href="/projects/${item.slug}">${renderToStaticMarkup(createElement(ProjectCaseStudyIcon))}View Case Study</a>${renderToStaticMarkup(createElement(ProjectSourceLink, { project: item }))}</div></li>`).join("");
  const caseStudy = caseStudies.find((item) => path === `/projects/${item.slug}` && item.publishPermission);
  if (caseStudy) return `<main>${homeLink}<article><h1>${escapeHtml(caseStudy.client || caseStudy.role)}</h1><section class="answer-first"><p>${escapeHtml([caseStudy.problem, caseStudy.architecture, caseStudy.outcome].filter(Boolean).join(' ').split(/\s+/).slice(0,60).join(' '))}</p></section><h2>Problem</h2><p>${escapeHtml(caseStudy.problem)}</p><h2>Architecture</h2><p>${escapeHtml(caseStudy.architecture)}</p><h2>Measurable Outcome</h2><p>${caseStudy.outcome && caseStudy.evidenceUrl ? escapeHtml(caseStudy.outcome) : 'Awaiting evidence'}</p></article></main>`;
  if (path === '/services') return `<main>${homeLink}<h1>Services</h1>${services.length ? `<ul>${services.map((item)=>`<li><a href="/services/${item.slug}">${escapeHtml(item.name)}</a></li>`).join('')}</ul>` : '<p>Service details are awaiting approved content.</p>'}</main>`;
  const service = services.find((item)=>path===`/services/${item.slug}`);
  if (service) return `<main>${homeLink}<article><h1>${escapeHtml(service.name)}</h1><section class="answer-first"><p>${escapeHtml(service.shortDescription)}</p></section><p>${service.priceFrom === null ? 'Contact for quote' : `From ${service.priceFrom}`}</p><h2>Deliverables</h2><ul>${service.deliverables.map((item)=>`<li>${escapeHtml(item)}</li>`).join('')}</ul></article></main>`;
  const dataInsight = insights.find((item)=>path===`/insights/${item.pillar}/${item.slug}`);
  if (dataInsight) return `<main>${homeLink}<article><h1>${escapeHtml(dataInsight.title)}</h1><p>By ${escapeHtml(dataInsight.author)} · Published ${escapeHtml(dataInsight.publishedAt)} · Updated ${escapeHtml(dataInsight.updatedAt)}</p><section class="answer-first"><p>${escapeHtml(dataInsight.summary)}</p></section><p>${escapeHtml(dataInsight.body)}</p></article><p><a href="/insights/${dataInsight.pillar}">Parent pillar</a></p></main>`;
  const workflow = `<section id="how-i-work" aria-labelledby="work-process-title"><h2 id="work-process-title">How I Work</h2><article><h3>${escapeHtml(workCopy.architecture.title)}</h3><p>${escapeHtml(workCopy.architecture.heading)}: ${escapeHtml(workCopy.architecture.detail)}</p></article><article><h3>${escapeHtml(workCopy.build.title)}</h3><p>${workCopy.build.steps.map(({ title, detail }) => `${escapeHtml(title)}: ${escapeHtml(detail)}`).join(" ")}</p></article><article><h3>${escapeHtml(workCopy.resilience.title)}</h3><dl>${workCopy.resilience.modes.map(({title, detail}) => `<dt>${escapeHtml(title)}</dt><dd>${escapeHtml(detail)}</dd>`).join('')}</dl></article></section>`;
  if (path === '/') return `${renderToStaticMarkup(createElement(SocialDock))}<main><section id="home" class="intro-editorial" aria-labelledby="intro-title"><div id="about" class="intro-editorial-column"><h1 id="intro-title">Introduction</h1><p class="intro-editorial-lead">${escapeHtml(landingIntro.lead)}</p><div class="intro-editorial-actions"><a class="intro-editorial-action" href="${escapeHtml(PERSONAL.github)}">Open GitHub</a></div><div class="intro-editorial-body"><p>${escapeHtml(landingIntro.bio)}</p></div>${renderToStaticMarkup(createElement(PortfolioNavigation))}</div></section><nav class="prerender-home-links" aria-label="Main navigation"><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms-of-service">Terms of Service</a></nav><section id="projects" class="text-projects" aria-labelledby="text-projects-title"><h2 id="text-projects-title">${escapeHtml(workingProjectsTitle)}</h2><ul class="text-projects-list">${projectList}</ul></section>${workflow}${renderToStaticMarkup(createElement(ModelStudyTeaser))}</main>${renderToStaticMarkup(createElement(Footer))}`;
  if (path === '/skills') return `<main>${homeLink}<h1>Technical skills</h1><p>Tools used to build websites, AI agents, retrieval systems, and automation.</p>${skillCategories.map((group) => `<section><h2>${escapeHtml(group.title)}</h2><ul>${group.skills.map((skill) => `<li><strong>${escapeHtml(skill.name)}</strong> — ${escapeHtml(skill.description)}</li>`).join('')}</ul></section>`).join('')}</main>`;
  if (path === '/projects') return `<main>${homeLink}<h1>Projects</h1><section class="text-projects" aria-labelledby="text-projects-title"><h2 id="text-projects-title">Project directory</h2><ul class="text-projects-list">${projectList}</ul></section></main>`;
  if (path === '/certificates') return `<main>${homeLink}<h1>Certificates</h1><ul><li>Introduction of LLMs — Google</li><li>RAG and Agentic AI — IBM</li><li>Machine Learning Operations — Duke University</li><li>Python Programming — Udemy</li><li>Claude with the Anthropic API — Anthropic</li></ul></main>`;
  if (path === '/contact') return `<main>${homeLink}<h1>Contact Reyansh Dixit</h1><p>Discuss AI engineering, RAG, MCP, automation, or full-stack development.</p><ul><li><a href="mailto:riyanshs@proton.me">Email Reyansh</a></li><li><a href="https://wa.me/14472623207?text=Hi%20Reyansh%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.">WhatsApp Business: +1 (447) 262-3207</a></li><li><a href="https://github.com/rriyansh">GitHub</a></li><li><a href="https://www.linkedin.com/in/rriyansh">LinkedIn</a></li></ul></main>`;
  if (path === '/insights') return `<main>${homeLink}<h1>AI engineering and automation guides</h1><p>Practical guides about local-first AI, RAG pipelines, Model Context Protocol, and workflow automation.</p>${pillarPages.map((page) => `<article><h2><a href="/insights/${page.slug}">${escapeHtml(page.title)}</a></h2><p>${escapeHtml(page.description)}</p></article>`).join('')}</main>`;
  if (path.startsWith('/insights/')) {
    const page = insightBySlug.get(path.slice('/insights/'.length));
    if (page) return `<main>${homeLink}<article><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.answer)}</p>${page.sections.map((section) => `<section><h2>${escapeHtml(section.heading)}</h2>${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}${section.items ? `<ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}</section>`).join('')}<section><h2>Sources and further reading</h2><ul>${page.sources.map((source) => `<li><a href="${source.url}">${escapeHtml(source.label)}</a></li>`).join('')}</ul></section></article><aside><h2>Related guides</h2><ul>${relatedInsights(page).map((item) => `<li><a href="/insights/${item.slug}">${escapeHtml(item.title)}</a></li>`).join('')}</ul></aside></main>`;
  }
  if (path === '/tools/rag-chunk-estimator') return `<main>${homeLink}<h1>RAG chunk-count estimator</h1><p>Estimate chunk counts from text length, chunk size, and overlap. The interactive calculator loads with the application.</p><p>Formula: ceil((characters − overlap) ÷ (chunk size − overlap)).</p><p><a href="/insights/rag-pipelines/chunking-strategies">Read the chunking strategy guide</a>.</p></main>`;
  if (path === '/privacy-policy' || path === '/terms-of-service') {
    const privacy = path === '/privacy-policy';
    const policy = legalCopy[privacy ? 'privacy' : 'terms'];
    const sections = policy.sections.map(([heading, paragraphs]) =>
      `<section><h2>${escapeHtml(heading)}</h2>${paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}</section>`
    ).join('');
    return `<main>${homeLink}<header><h1>${escapeHtml(policy.title)}</h1><p>Last updated: ${escapeHtml(policyUpdated)}</p><p>${escapeHtml(policy.intro)}</p></header><article>${sections}<p><a href="mailto:${escapeHtml(PERSONAL.email)}">${escapeHtml(PERSONAL.email)}</a></p></article><nav aria-label="Legal pages"><a href="${privacy ? '/terms-of-service' : '/privacy-policy'}">${privacy ? 'Terms of Service' : 'Privacy Policy'}</a>${privacy ? '<a href="/editorial-standards">Editorial standards and site index</a>' : ''}</nav></main>`;
  }
  if (path === '/accessibility') return `<main>${homeLink}<h1>Accessibility statement</h1><p>iamreyansh.online supports keyboard navigation, responsive reflow, visible focus, reduced motion, and accessible alternatives for meaningful content.</p><p>Report an issue at <a href="mailto:riyanshs@proton.me">riyanshs@proton.me</a>.</p></main>`;
  return '<main><h1>Page not found</h1><p><a href="/">Return to the portfolio</a>.</p></main>';
}

function routePages(env: Record<string, string | undefined>): Plugin {
  return {
    name: 'portfolio-route-pages',
    apply: 'build',
    closeBundle() {
      const variables = [
        ["google-site-verification", env.GSC_VERIFICATION_TOKEN, /^[A-Za-z0-9_-]{16,255}$/],
        ["portfolio-google-tag", env.PORTFOLIO_GOOGLE_TAG, /^(G|GTM)-[A-Z0-9]{4,20}$/],
        ["portfolio-tag-server", env.PORTFOLIO_TAG_SERVER_URL, /^https:\/\/metrics\.iamreyansh\.online$/],
      ] as const;
      if (env.PORTFOLIO_TAG_SERVER_URL && !env.PORTFOLIO_GOOGLE_TAG?.startsWith("G-")) {
        throw new Error("PORTFOLIO_TAG_SERVER_URL requires GA4 direct mode; configure routing in GTM for a GTM container.");
      }
      const tags = variables.map(([name, value, format]) => {
        if (!value) return "";
        if (!format.test(value)) throw new Error(`Invalid portfolio setting for ${name}`);
        return `<meta name="${name}" content="${escapeHtml(value)}" />`;
      }).join("\n    ");
      const innerBrandHead = `<header class="site-inner-brand">${renderToStaticMarkup(createElement(BrandHome, { compact: true }))}</header>`;
      const innerBrandFoot = `<footer class="site-inner-brand">${renderToStaticMarkup(createElement(BrandHome))}</footer>`;
      const home = readFileSync('dist/index.html', 'utf8').replace('</head>', () => tags + '\n  </head>');
      for (const route of seoRoutes) {
        const { path, title: name, description } = route;
        const url = canonicalUrl(path);
        const jsonLd = JSON.stringify(schemaForRoute(route)).replace(/</g, '\\u003c');
        const language = route.locale ? modelLanguage(route.locale) : 'en-IN';
        const alternates = routeAlternates(route).map(item =>
          `<link rel="alternate" hreflang="${item.language}" href="${canonicalUrl(item.path)}" />`
        ).join('\n    ');
        const localeTag = route.locale ? modelOgLocale[route.locale] : 'en_IN';
        const source = path === '/' || path === '/privacy-policy' || path === '/terms-of-service' || route.locale || path === editorialPath ? home : home
          .replace('name="theme-color" content="#100e12"', 'name="theme-color" content="#191919"')
          .replace('background-color: #100e12;', 'background-color: #191919;')
          .replace('/fonts/inter-latin.woff2', '/fonts/google-sans-latin.woff2');
        const html = source
          .replace('<html lang="en-IN">', `<html lang="${language}"${route.locale === "ar" ? ' dir="rtl"' : ""}>`)
          .replace(/(<meta property="og:locale" content=")[^"]*/g, (_, prefix) => prefix + localeTag)
          .replace(/(<meta property="og:type" content=")[^"]*/g, (_, prefix) => prefix + (route.type === 'article' ? 'article' : 'website'))
          .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(name)}</title>`)
          .replace(/((?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_, prefix) => prefix + escapeHtml(name))
          .replace(/((?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, prefix) => prefix + escapeHtml(description))
          .replace(/(rel="canonical" href="|property="og:url" content=")[^"]+/g, '$1' + url)
          .replace(/<link rel="alternate" hreflang="en-IN"[^>]*>\s*<link rel="alternate" hreflang="x-default"[^>]*>/, () => alternates)
          .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${jsonLd}</script>`)
          .replace(/<div id="root">[\s\S]*?<\/main><\/div>/, () => `<div id="root">${path === '/' ? '' : innerBrandHead}${path === '/' || route.locale || path === editorialPath ? staticBody(path) : staticBody(path).replace('<main>', path === '/privacy-policy' || path === '/terms-of-service' ? '<main class="content-page portfolio-policy">' : '<main class="prerender-grid">')}${path === '/' ? '' : innerBrandFoot}</div>`);
        if (path === '/') writeFileSync('dist/index.html', html);
        else {
          mkdirSync(`dist${path}`, { recursive: true });
          writeFileSync(`dist${path}/index.html`, html);
        }
      }
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${seoRoutes.map((route) => `  <url><loc>${escapeXml(canonicalUrl(route.path))}</loc>${route.modified ? `<lastmod>${route.modified}</lastmod>` : ""}${route.locale ? routeAlternates(route).map(item => `<xhtml:link rel="alternate" hreflang="${item.language}" href="${canonicalUrl(item.path)}"/>`).join("") : ""}</url>`).join('\n')}\n</urlset>\n`;
      const imageEntries = [
        { loc: canonicalUrl('/'), image: `${SITE_URL}${profile.portraitFile}`, caption: 'Portrait of Reyansh Dixit' },
        { loc: `${canonicalUrl('/')}#home`, image: `${SITE_URL}/assets/portfolio-share-editorial.png`, caption: 'Reyansh Dixit AI engineering and full-stack development portfolio' },
        { loc: canonicalUrl('/projects'), image: `${SITE_URL}/logos/reso.svg`, caption: 'ResoAgent project identity' },
        { loc: canonicalUrl('/projects'), image: `${SITE_URL}/logos/api-to-mcp.svg`, caption: 'MCP API Bridge project identity' },
        { loc: canonicalUrl('/projects'), image: `${SITE_URL}/logos/llm-router.svg`, caption: 'LLM Cost Router project identity' },
        { loc: canonicalUrl('/projects'), image: `${SITE_URL}/logos/rag-visualizer.svg`, caption: 'Local RAG Pipeline Visualizer project identity' },
      ];
      const imageSitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${imageEntries.map((entry) => `  <url><loc>${escapeXml(entry.loc.replace('#home', ''))}</loc><image:image><image:loc>${escapeXml(entry.image)}</image:loc><image:caption>${escapeXml(entry.caption)}</image:caption></image:image></url>`).join('\n')}\n</urlset>\n`;
      writeFileSync('dist/sitemap.xml', sitemap);
      writeFileSync('dist/image-sitemap.xml', imageSitemap);
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), routePages({ ...loadEnv(mode, process.cwd(), ''), ...process.env })],
  build: { rolldownOptions: { input: { portfolio: 'index.html', cymatic: 'cymatic.html' } } },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  optimizeDeps: { exclude: ['lucide-react'] },
}));
