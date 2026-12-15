// A small shared index keeps button availability independent of the payload.
const previewSlugs = [
  "junit-triage", "motionweb", "resoagent", "mcp-api-bridge", "llm-cost-router",
  "local-rag-pipeline-visualizer", "hybrid-rag-with-reranking", "slm-invoice-json-extractor",
] as const;
export type PreviewSlug = (typeof previewSlugs)[number];
const previewSet: ReadonlySet<string> = new Set(previewSlugs);
export function hasProjectPreview(slug: string): slug is PreviewSlug {
  return previewSet.has(slug);
}
