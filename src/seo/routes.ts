import { profile } from "../data/profile";
import { routeDescriptions } from "./route-descriptions";
import { editorialPath } from "./model-paths";
import { insightPages } from "./content";
import { services } from "../data/services";
import { insights } from "../data/insights";
import { projectCaseStudies } from "../data/projectCaseStudies";
import { faqSchema, howToSchema, insightSchema, serviceSchema, speakableSchema } from "./contentSchema";
import { faqMaster } from "../data/faqMaster";

export const SITE_URL = "https://iamreyansh.online";

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  type: "home" | "collection" | "article" | "profile" | "legal" | "tool";
  image?: string;
  modified?: string;
}

const rawRoutes: SeoRoute[] = [
  { path: "/", title: "Reyansh Dixit | AI Engineer in Faridabad", description: "Reyansh Dixit is an AI engineer and full-stack developer in Faridabad, Haryana. Read practical guides, explore technical skills, and get in touch about AI engineering or web development.", type: "home", modified: "2026-12-24" },
  ...projectCaseStudies.map((study): SeoRoute => ({
    path: study.path,
    title: study.seoTitle,
    description: study.seoDescription,
    type: "article",
    modified: study.modified,
  })),
  { path: editorialPath, title: "Editorial Standards and Site Index | Reyansh Dixit", description: "Read how Reyansh Dixit reviews technical sources, verifies project claims and handles corrections. Browse the portfolio’s complete index of pages and guides.", type: "legal", modified: "2026-12-12" },
  { path: "/skills", title: "Technical Skills | Reyansh Dixit", description: "Explore the frontend, backend, cloud, AI, and automation tools Reyansh Dixit uses to build practical software.", type: "collection" },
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
  return [{ language: "en-IN", path: route.path }, { language: "x-default", path: route.path }];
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
  const language = "en-IN";
  const breadcrumbItems = route.path === "/" ? [] : route.path.split("/").filter(Boolean).map((part, index, parts) => ({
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
      sameAs: ["https://github.com/ReyanshDixit", "https://www.linkedin.com/in/rriyansh", "https://leetcode.com/u/rriyansh/"],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Reyansh Dixit", alternateName: "Reyansh Dixit Portfolio", url: `${SITE_URL}/`, publisher: { "@id": `${SITE_URL}/#person` }, inLanguage: "en-IN" },
    { "@type": "ProfessionalService", "@id": `${SITE_URL}/#business`, name: "Reyansh Dixit — AI and Full-Stack Development", url: `${SITE_URL}/`, founder: { "@id": `${SITE_URL}/#person` }, areaServed: [{ "@type": "City", name: "Faridabad" }, { "@type": "AdministrativeArea", name: "Delhi NCR" }, { "@type": "Country", name: "India" }], serviceType: ["AI engineering", "RAG development", "MCP implementation", "Workflow automation", "Full-stack web development"], hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.filter((item) => item.name && item.slug).map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${SITE_URL}/services/${item.slug}#service`, name: item.name } })) } },
  ];
  const pageType = route.type === "article" ? "TechArticle" : route.type === "home" ? "ProfilePage" : route.type === "collection" ? "CollectionPage" : route.type === "tool" ? "WebApplication" : "WebPage";
  graph.push({ "@type": pageType, "@id": `${url}#page`, url, name: route.title, description: route.description, inLanguage: language, isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#person` }, author: { "@id": `${SITE_URL}/#person` }, ...(route.modified ? { dateModified: route.modified } : {}), ...(route.type === "home" ? { mainEntity: { "@id": `${SITE_URL}/#person` } } : {}) });
  if (route.path !== "/") graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Portfolio", item: `${SITE_URL}/` }, ...breadcrumbItems] });
  const service = services.find((item) => route.path === `/services/${item.slug}`);
  const insight = insights.find((item) => route.path === `/insights/${item.pillar}/${item.slug}`);
  const nodes = [service ? serviceSchema(service) : null, service ? faqSchema(faqMaster.filter((item) => item.pageContext.includes(route.path))) : null, insight ? insightSchema(insight) : null, insight ? howToSchema(insight) : null, (service || insight) ? { "@type": "WebPageElement", "@id": `${url}#answer-first`, speakable: speakableSchema(url) } : null];
  for (const node of nodes) if (node) graph.push(node);
  if (route.path === "/tools/rag-chunk-estimator") graph.push({ "@type": "SoftwareApplication", "@id": `${url}#app`, name: "RAG Chunk-Count Estimator", applicationCategory: "DeveloperApplication", operatingSystem: "Web", isAccessibleForFree: true, url, author: { "@id": `${SITE_URL}/#person` } });
  return { "@context": "https://schema.org", "@graph": graph };
}
