export const projectLocales = ["en", "fr", "hi-Latn"] as const;
export type ProjectLocale = typeof projectLocales[number];
export const projectSlugs = [
  "junit-triage", "motionweb", "resoagent", "mcp-api-bridge", "llm-cost-router", "local-rag-pipeline-visualizer",
  "hybrid-rag-with-reranking", "slm-invoice-json-extractor",
] as const;

export function projectStudyPath(slug: string, locale: ProjectLocale = "en") {
  return `${locale === "en" ? "" : "/" + locale.toLowerCase()}/projects/${slug}`;
}

export function projectStudyForPath(pathname: string) {
  const match = pathname.replace(/\/+$/, "").match(/^\/(?:(fr|hi-latn)\/)?projects\/([a-z0-9-]+)$/);
  if (!match) return undefined;
  const slug = projectSlugs.find(value => value === match[2]);
  if (!slug) return undefined;
  const locale: ProjectLocale = match[1] === "fr" ? "fr" : match[1] === "hi-latn" ? "hi-Latn" : "en";
  return { slug, locale };
}
