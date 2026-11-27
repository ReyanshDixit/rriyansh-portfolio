import { insightPages } from "./content";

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
  { path: "/certificates", title: "Certificates | Reyansh Dixit", description: "View published learning certificates in AI, RAG, machine learning operations, and Python programming.", type: "profile" },
  { path: "/contact", title: "Contact Reyansh Dixit | AI and Web Development", description: "Contact Reyansh Dixit about AI engineering, RAG, MCP, automation, and full-stack web development projects.", type: "profile" },
  { path: "/insights", title: "AI Engineering Insights | Reyansh Dixit", description: "Practical guides about local-first AI, RAG pipelines, Model Context Protocol, and workflow automation.", type: "collection" },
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
    { "@type": "ProfessionalService", "@id": `${SITE_URL}/#professional-service`, name: "Reyansh Dixit — AI and Full-Stack Development", url: `${SITE_URL}/`, founder: { "@id": `${SITE_URL}/#person` }, areaServed: [{ "@type": "City", name: "Faridabad" }, { "@type": "AdministrativeArea", name: "Delhi NCR" }, { "@type": "Country", name: "India" }], serviceType: ["AI engineering", "RAG development", "MCP implementation", "Workflow automation", "Full-stack web development"] },
  ];
  const pageType = route.type === "article" ? "TechArticle" : route.type === "profile" ? "ProfilePage" : route.type === "collection" ? "CollectionPage" : route.type === "tool" ? "WebApplication" : "WebPage";
  graph.push({ "@type": pageType, "@id": `${url}#page`, url, name: route.title, description: route.description, inLanguage: "en-IN", isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#person` }, author: { "@id": `${SITE_URL}/#person` }, dateModified: "2026-11-27" });
  if (route.path !== "/") graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Portfolio", item: `${SITE_URL}/` }, ...breadcrumbItems] });
  if (route.path === "/tools/rag-chunk-estimator") graph.push({ "@type": "SoftwareApplication", "@id": `${url}#app`, name: "RAG Chunk-Count Estimator", applicationCategory: "DeveloperApplication", operatingSystem: "Web", isAccessibleForFree: true, url, author: { "@id": `${SITE_URL}/#person` } });
  return { "@context": "https://schema.org", "@graph": graph };
}
