import { profile } from "../data/profile";
import { workPublished, workStudies, workStudyPath } from "../data/workStudies";
import { projectStudyCopy } from "../data/projectStudyCopy";
import { projectLocales, projectStudyForPath, projectStudyPath } from "./project-paths";
import { routeDescriptions } from "./route-descriptions";
import { modelStudy } from "../data/allModelStudies";
import { editorialPath, modelLanguage, modelLocaleForPath, modelStudyPath, studyLocales, type StudyLocale } from "./model-paths";
import { projectNotes } from "../data/projectNotes";
import { insightPages } from "./content";
import { caseStudies } from "../data/caseStudies";
import { services } from "../data/services";
import { insights } from "../data/insights";
import { articleSchema, faqSchema, howToSchema, insightSchema, serviceSchema, speakableSchema } from "./contentSchema";
import { faqMaster } from "../data/faqMaster";

export const SITE_URL = "https://iamreyansh.online";

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  type: "home" | "collection" | "article" | "profile" | "legal" | "tool";
  image?: string;
  locale?: StudyLocale;
  modified?: string;
}

const modelTitles: Record<StudyLocale, string> = {
  en: "Invoice Model Fine-Tuning with LoRA | Reyansh Dixit",
  fr: "Ajuster un modèle de factures avec LoRA | Reyansh Dixit",
  es: "Ajuste fino de un modelo de facturas con LoRA",
  "hi-Latn": "Invoice Model Ko LoRA Se Tune Kaise Karein",
  de: "Rechnungsmodell mit LoRA feinabstimmen",
  pt: "Ajuste fino de um modelo de faturas com LoRA",
  ja: "LoRAで請求書モデルをファインチューニング",
  ar: "الضبط الدقيق لنموذج الفواتير باستخدام LoRA",
  "zh-Hans": "用 LoRA 微调发票提取模型",
  hi: "LoRA से इनवॉइस मॉडल की फ़ाइन-ट्यूनिंग",
};
const rawRoutes: SeoRoute[] = [
  { path: "/work", title: "Engineering Case Studies | Reyansh Dixit", description: "Read engineering case studies on browser video export, cited document answers, and API-to-MCP tooling, with measured results and links to source code.", type: "collection", modified: workPublished },
  ...workStudies.map((study): SeoRoute => ({ path: workStudyPath(study.slug), title: `${study.project} Case Study | Reyansh Dixit`, description: study.description, type: "article", modified: workPublished })),
  { path: "/", title: "Reyansh Dixit | AI Engineer in Faridabad", description: "Reyansh Dixit is an AI engineer and full-stack developer in Faridabad, Haryana. Explore Reso Agent, MCP API Bridge, and open-source AI engineering projects.", type: "home", modified: "2026-12-14" },
  ...studyLocales.map((locale): SeoRoute => ({ path: modelStudyPath(locale), locale, title: modelTitles[locale], description: modelStudy[locale].description, type: "article", modified: "2026-12-12" })),
  { path: editorialPath, title: "Editorial Standards and Site Index | Reyansh Dixit", description: "Read how Reyansh Dixit reviews technical sources, verifies project claims and handles corrections. Browse the portfolio’s complete index of pages and guides.", type: "legal", modified: "2026-12-12" },
  { path: "/skills", title: "Technical Skills | Reyansh Dixit", description: "Explore the frontend, backend, cloud, AI, and automation tools Reyansh Dixit uses to build practical software.", type: "collection" },
  { path: "/projects", title: "AI and Full-Stack Projects | Reyansh Dixit", description: "Explore RAG, MCP, local AI, model routing, and full-stack projects built by Reyansh Dixit.", type: "collection", modified: "2026-12-13" },
  ...projectNotes.flatMap(project => projectLocales.map((locale): SeoRoute => {
    const copy = projectStudyCopy[project.slug][locale];
    return {
      path: projectStudyPath(project.slug, locale), title: `${copy.title} | ${{ en:"Case Study", fr:"Étude de cas", "hi-Latn":"Hinglish case study" }[locale]}`, description: copy.description,
      type: "article", locale, modified: ["motionweb", "junit-triage", "mcp-api-bridge"].includes(project.slug) ? "2026-12-13" : "2026-12-12",
    };
  })),
  ...caseStudies.filter((x) => x.publishPermission && x.slug).map((x): SeoRoute => ({ path: `/projects/${x.slug}`, title: `${(x.client || x.role).slice(0, 42)} | Case Study`, description: (x.problem || "Technical case study with architecture, constraints, measurement method, and evidence status.").slice(0, 155), type: "article" })),
  { path: "/services", title: "AI and Full-Stack Services | Reyansh Dixit", description: "Explore available AI engineering, RAG, automation, MCP and full-stack development services, deliverables, eligibility and pricing status.", type: "collection" },
  ...services.filter((x) => x.slug && x.name).map((x): SeoRoute => ({ path: `/services/${x.slug}`, title: `${x.name.slice(0, 42)} | Reyansh Dixit`, description: x.shortDescription.slice(0, 155), type: "profile" })),
  { path: "/certificates", title: "Certificates | Reyansh Dixit", description: "View published learning certificates in AI, RAG, machine learning operations, and Python programming.", type: "profile" },
  { path: "/contact", title: "Contact Reyansh Dixit | AI and Web Development", description: "Contact Reyansh Dixit about AI engineering, RAG, MCP, automation, and full-stack web development projects.", type: "profile" },
  { path: "/insights", title: "AI Engineering Insights | Reyansh Dixit", description: "Practical guides about local-first AI, RAG pipelines, Model Context Protocol, and workflow automation.", type: "collection" },
  ...(["local-first-ai", "rag-pipelines", "mcp", "workflow-automation"] as const).map((pillar): SeoRoute => ({ path: `/insights/${pillar}`, title: `${pillar.replace(/-/g, " ")} insights | Reyansh Dixit`, description: `Practical ${pillar.replace(/-/g, " ")} articles, implementation notes, architecture guidance and related project references by Reyansh Dixit.`.slice(0, 155), type: "collection" })),
  ...insights.filter((x) => x.slug && x.title && x.summary).map((x): SeoRoute => ({ path: `/insights/${x.pillar}/${x.slug}`, title: `${x.title.slice(0, 42)} | Reyansh Dixit`, description: x.summary.slice(0, 155), type: "article" })),
  ...insightPages.map((page): SeoRoute => ({ path: `/insights/${page.slug}`, title: `${page.title} | Reyansh Dixit`, description: page.description, type: "article" })),
  { path: "/tools/rag-chunk-estimator", title: "RAG Chunk-Count Estimator | Reyansh Dixit", description: "Estimate document chunk counts from text length, chunk size, and overlap before building a RAG index.", type: "tool" },
  { path: "/privacy-policy", title: "Privacy Policy | Reyansh Dixit", description: "How iamreyansh.online handles consent, visit data, cookies, and privacy requests.", type: "legal" },
  { path: "/terms-of-service", title: "Terms of Service | Reyansh Dixit", description: "Terms for using the portfolio and public resources published at iamreyansh.online.", type: "legal" },
  { path: "/accessibility", title: "Accessibility Statement | Reyansh Dixit", description: "Accessibility support, known limitations, and contact information for iamreyansh.online.", type: "legal" },
];

function fitTitle(title: string) {
  if (title.length < 60) return title;
  const topic = title.replace(/\s+\|\s+Reyansh Dixit$/, "");
  if (topic.length < 60) return topic;
  return topic.slice(0, 59).replace(/\s+\S*$/, "").replace(/[,:;.-]$/, "");
}
const canonicalRoutes = new Map(rawRoutes.map(route => [route.path, route]));
export const seoRoutes = [...canonicalRoutes.values()].map(route => ({ ...route, title: fitTitle(route.title), description: routeDescriptions[route.path] ?? route.description.trim() }));
export function routeAlternates(route: SeoRoute) {
  const project = projectStudyForPath(route.path);
  if (project) return [...projectLocales.map(locale => ({ language: modelLanguage(locale), path: projectStudyPath(project.slug, locale) })),
    { language: "x-default", path: projectStudyPath(project.slug) }];
  if (!route.locale) return [{ language: "en-IN", path: route.path }, { language: "x-default", path: route.path }];
  return [...studyLocales.map(locale => ({ language: modelLanguage(locale), path: modelStudyPath(locale) })),
    { language: "x-default", path: modelStudyPath("en") }];
}

export function canonicalUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export function routeByPath(path: string) {
  const clean = path.replace(/\/+$/, "") || "/";
  return seoRoutes.find((route) => route.path === clean);
}

export function schemaForRoute(route: SeoRoute) {
  const url = canonicalUrl(route.path);
  const language = route.locale ? modelLanguage(route.locale) : "en-IN";
  const work = workStudies.find((study) => workStudyPath(study.slug) === route.path);
  const modelLocale = modelLocaleForPath(route.path);
  const projectLocale = projectStudyForPath(route.path);
  const breadcrumbItems = work ? [
    { "@type": "ListItem", position: 2, name: "Selected Work", item: canonicalUrl("/work") },
    { "@type": "ListItem", position: 3, name: work.project, item: url },
  ] : modelLocale || projectLocale ? [
    { "@type": "ListItem", position: 2, name: "Projects", item: canonicalUrl("/projects") },
    { "@type": "ListItem", position: 3, name: route.title, item: url },
  ] : route.path === "/" ? [] : route.path.split("/").filter(Boolean).map((part, index, parts) => ({
    "@type": "ListItem",
    position: index + 2,
    name: part.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
    item: canonicalUrl(`/${parts.slice(0, index + 1).join("/")}`),
  }));
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Reyansh Dixit", alternateName: "Reyansh", url: `${SITE_URL}/`,
      image: `${SITE_URL}${profile.portraitFile}`, jobTitle: "AI Engineer and Full-Stack Developer",
      description: "AI engineer and full-stack developer in Faridabad, Haryana, building local-first AI and web tools.",
      homeLocation: { "@type": "Place", name: "Faridabad, Haryana, India" },
      knowsAbout: ["Local-first AI", "Retrieval-augmented generation", "Model Context Protocol", "Workflow automation", "Python", "React", "Full-stack web development"],
      sameAs: ["https://github.com/rriyansh", "https://www.linkedin.com/in/rriyansh", "https://leetcode.com/u/rriyansh/"],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Reyansh Dixit", alternateName: "Reyansh Dixit Portfolio", url: `${SITE_URL}/`, publisher: { "@id": `${SITE_URL}/#person` }, inLanguage: "en-IN" },
    { "@type": "ProfessionalService", "@id": `${SITE_URL}/#business`, name: "Reyansh Dixit — AI and Full-Stack Development", url: `${SITE_URL}/`, founder: { "@id": `${SITE_URL}/#person` }, areaServed: [{ "@type": "City", name: "Faridabad" }, { "@type": "AdministrativeArea", name: "Delhi NCR" }, { "@type": "Country", name: "India" }], serviceType: ["AI engineering", "RAG development", "MCP implementation", "Workflow automation", "Full-stack web development"], hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.filter((item) => item.name && item.slug).map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${SITE_URL}/services/${item.slug}#service`, name: item.name } })) } },
  ];
  const pageType = modelLocale || projectLocale ? "WebPage" : route.type === "article" ? "TechArticle" : route.type === "home" ? "ProfilePage" : route.type === "collection" ? "CollectionPage" : route.type === "tool" ? "WebApplication" : "WebPage";
  graph.push({ "@type": pageType, "@id": `${url}#page`, url, name: route.title, description: route.description, inLanguage: language, isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#person` }, author: { "@id": `${SITE_URL}/#person` }, ...(route.modified ? { dateModified: route.modified } : {}), ...(modelLocale || projectLocale ? { mainEntity: { "@id": `${url}#article` } } : route.type === "home" ? { mainEntity: { "@id": `${SITE_URL}/#person` } } : {}) });
  if (route.path !== "/") graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Portfolio", item: `${SITE_URL}/` }, ...breadcrumbItems] });
  if (work) graph.push({ "@type": "Article", "@id": `${url}#article`, headline: work.title, description: work.description, datePublished: workPublished, dateModified: workPublished, mainEntityOfPage: { "@id": `${url}#page` }, author: { "@id": `${SITE_URL}/#person` }, citation: work.evidenceUrl, inLanguage: language });
  const project = caseStudies.find((item) => route.path === `/projects/${item.slug}`);
  const service = services.find((item) => route.path === `/services/${item.slug}`);
  const insight = insights.find((item) => route.path === `/insights/${item.pillar}/${item.slug}`);
  const nodes = [project ? articleSchema(project) : null, service ? serviceSchema(service) : null, service ? faqSchema(faqMaster.filter((item) => item.pageContext.includes(route.path))) : null, insight ? insightSchema(insight) : null, insight ? howToSchema(insight) : null, (project || service || insight) ? { "@type": "WebPageElement", "@id": `${url}#answer-first`, speakable: speakableSchema(url) } : null];
  for (const node of nodes) if (node) graph.push(node);
  if (route.path === "/tools/rag-chunk-estimator") graph.push({ "@type": "SoftwareApplication", "@id": `${url}#app`, name: "RAG Chunk-Count Estimator", applicationCategory: "DeveloperApplication", operatingSystem: "Web", isAccessibleForFree: true, url, author: { "@id": `${SITE_URL}/#person` } });
  if (projectLocale) {
    const copy = projectStudyCopy[projectLocale.slug][projectLocale.locale];
    graph.push({
      "@type": ["Article", "TechArticle"], "@id": `${url}#article`, headline: copy.title,
      description: route.description, inLanguage: language, image: `${SITE_URL}/og-preview.jpg`,
      mainEntityOfPage: { "@id": `${url}#page` }, dateModified: route.modified,
      author: { "@id": `${SITE_URL}/#person` }, publisher: { "@id": `${SITE_URL}/#person` },
      citation: copy.sources.filter(link => /^https:\/\//.test(link.href) && !link.href.startsWith("https://github.com/rriyansh/rriyansh-portfolio/")).map(link => link.href),
    });
  }
  if (modelLocale) {
    const copy = modelStudy[modelLocale];
    graph.push({
      "@type": ["Article", "TechArticle"], "@id": `${url}#article`, headline: copy.title, description: route.description,
      inLanguage: language, mainEntityOfPage: { "@id": `${url}#page` },
      image: `${SITE_URL}/og-preview.jpg`, datePublished: "2026-12-12", dateModified: route.modified,
      author: { "@id": `${SITE_URL}/#person` }, publisher: { "@id": `${SITE_URL}/#person` },
      citation: copy.evidence.map(link => link.href),
    }, {
      "@type": "HowTo", "@id": `${url}#workflow`, name: copy.stepsTitle, inLanguage: language,
      step: copy.steps.map(item => ({ "@type": "HowToStep", name: item.title, text: item.summary, url: `${url}#${item.id}` })),
    }, {
      "@type": "FAQPage", "@id": `${url}#questions`, inLanguage: language,
      mainEntity: copy.faq.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
