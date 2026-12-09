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
}

export const seoRoutes: SeoRoute[] = [
  { path: "/", title: "Reyansh Dixit — AI Engineer & Full-Stack Developer in Faridabad", description: "Portfolio of Reyansh Dixit, a Faridabad-based AI engineer and full-stack developer building RAG assistants, MCP tools, websites, and workflow automation.", type: "home" },
  { path: "/skills", title: "Technical Skills | Reyansh Dixit", description: "Explore the frontend, backend, cloud, AI, and automation tools Reyansh Dixit uses to build practical software.", type: "collection" },
  { path: "/projects", title: "AI and Full-Stack Projects | Reyansh Dixit", description: "Explore RAG, MCP, local AI, model routing, and full-stack projects built by Reyansh Dixit.", type: "collection" },
  ...projectNotes.map((project): SeoRoute => ({ path: `/projects/${project.slug}`, title: `${project.name} | Reyansh Dixit`, description: project.summary, type: "article" })),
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

export function canonicalUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export function routeByPath(path: string) {
  const clean = path.replace(/\/+$/, "") || "/";
  return seoRoutes.find((route) => route.path === clean);
}

export function schemaForRoute(route: SeoRoute) {
  const url = canonicalUrl(route.path);
  const breadcrumbItems = route.path === "/" ? [] : route.path.split("/").filter(Boolean).map((part, index, parts) => ({
    "@type": "ListItem",
    position: index + 2,
    name: part.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
    item: canonicalUrl(`/${parts.slice(0, index + 1).join("/")}`),
  }));
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Reyansh Dixit", alternateName: "Reyansh", url: `${SITE_URL}/`,
      image: `${SITE_URL}/og-preview.jpg`, jobTitle: "AI Engineer and Full-Stack Developer",
      homeLocation: { "@type": "Place", name: "Faridabad, Haryana, India" },
      knowsAbout: ["Local-first AI", "Retrieval-augmented generation", "Model Context Protocol", "Workflow automation", "Python", "React", "Full-stack web development"],
      sameAs: ["https://github.com/rriyansh", "https://www.linkedin.com/in/rriyansh", "https://leetcode.com/u/rriyansh/"],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Reyansh Dixit Portfolio", url: `${SITE_URL}/`, publisher: { "@id": `${SITE_URL}/#person` }, inLanguage: "en-IN" },
    { "@type": "ProfessionalService", "@id": `${SITE_URL}/#business`, name: "Reyansh Dixit — AI and Full-Stack Development", url: `${SITE_URL}/`, founder: { "@id": `${SITE_URL}/#person` }, areaServed: [{ "@type": "City", name: "Faridabad" }, { "@type": "AdministrativeArea", name: "Delhi NCR" }, { "@type": "Country", name: "India" }], serviceType: ["AI engineering", "RAG development", "MCP implementation", "Workflow automation", "Full-stack web development"], hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.filter((item) => item.name && item.slug).map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${SITE_URL}/services/${item.slug}#service`, name: item.name } })) } },
  ];
  const pageType = route.type === "article" ? "TechArticle" : route.type === "profile" ? "ProfilePage" : route.type === "collection" ? "CollectionPage" : route.type === "tool" ? "WebApplication" : "WebPage";
  graph.push({ "@type": pageType, "@id": `${url}#page`, url, name: route.title, description: route.description, inLanguage: "en-IN", isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#person` }, author: { "@id": `${SITE_URL}/#person` }, dateModified: "2026-11-27" });
  if (route.path !== "/") graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Portfolio", item: `${SITE_URL}/` }, ...breadcrumbItems] });
  const project = caseStudies.find((item) => route.path === `/projects/${item.slug}`);
  const service = services.find((item) => route.path === `/services/${item.slug}`);
  const insight = insights.find((item) => route.path === `/insights/${item.pillar}/${item.slug}`);
  const nodes = [project ? articleSchema(project) : null, service ? serviceSchema(service) : null, service ? faqSchema(faqMaster.filter((item) => item.pageContext.includes(route.path))) : null, insight ? insightSchema(insight) : null, insight ? howToSchema(insight) : null, (project || service || insight) ? { "@type": "WebPageElement", "@id": `${url}#answer-first`, speakable: speakableSchema(url) } : null];
  for (const node of nodes) if (node) graph.push(node);
  if (route.path === "/tools/rag-chunk-estimator") graph.push({ "@type": "SoftwareApplication", "@id": `${url}#app`, name: "RAG Chunk-Count Estimator", applicationCategory: "DeveloperApplication", operatingSystem: "Web", isAccessibleForFree: true, url, author: { "@id": `${SITE_URL}/#person` } });
  return { "@context": "https://schema.org", "@graph": graph };
}
