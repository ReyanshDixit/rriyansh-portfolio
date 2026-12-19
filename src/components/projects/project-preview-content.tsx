import { ProjectDemo, type DemoKind } from "./ProjectDemo";
import type { PreviewSlug } from "./preview-index";
import localPreview from "./local-rag-preview.html?raw";
import hybridPreview from "./hybrid-rag-preview.html?raw";
import resoPreview from "./resoagent-preview.html?raw";
import apiToMcpPreview from "./api-to-mcp-preview.html?raw";
import invoiceJsonPreview from "./invoice-json-preview.html?raw";
import costRouterPreview from "./llm-cost-router-preview.html?raw";
import previewFonts from "./preview-fonts.css?raw";

function withPreviewFonts(document: string) {
  // Sandbox keeps preview styles isolated; each frame needs its own font faces.
  return document.replace("</head>", () => "<style>" + previewFonts + "</style></head>");
}

const previewDocuments = {
  costRouter: withPreviewFonts(costRouterPreview),
  reso: withPreviewFonts(resoPreview),
  hybrid: withPreviewFonts(hybridPreview),
  local: withPreviewFonts(localPreview),
  apiToMcp: withPreviewFonts(apiToMcpPreview),
  invoiceJson: withPreviewFonts(invoiceJsonPreview),
};

type PreviewAnimation =
  | { demo: DemoKind }
  | { document: string; title: string; description: string };

export function WorkflowPreview({ animation }: { animation: PreviewAnimation }) {
  if ("demo" in animation) return <ProjectDemo kind={animation.demo} />;
  return (
    <iframe
      aria-label={animation.description}
      srcDoc={animation.document}
      title={animation.title}
      sandbox=""
      tabIndex={-1}
      style={{ display: "block", width: "100%", height: "auto", aspectRatio: "16 / 9", border: 0, pointerEvents: "none" }}
    />
  );
}

export const animations: Record<PreviewSlug, PreviewAnimation> = {
  "junit-triage": { demo: "junit" },
  motionweb: { demo: "motion" },
  resoagent: {
    document: previewDocuments.reso,
    title: "ResoAgent workflow animation",
    description: "Sample prompt, document results, connected apps, and cited answers",
  },
  "mcp-api-bridge": {
    document: previewDocuments.apiToMcp,
    title: "MCP API Bridge concept preview",
    description: "Illustrated OpenAPI schema mapping into an MCP tool with a simulated result",
  },
  "llm-cost-router": {
    document: previewDocuments.costRouter,
    title: "LLM Cost Router workflow animation",
    description: "Illustrative dashboard showing semantic caching, routing policy, and model tier changes",
  },
  "local-rag-pipeline-visualizer": {
    document: previewDocuments.local,
    title: "Local RAG Pipeline workflow animation",
    description: "Files, chunks, embeddings, vector store, retrieval, and a grounded answer",
  },
  "hybrid-rag-with-reranking": {
    document: previewDocuments.hybrid,
    title: "Hybrid RAG workflow animation",
    description: "Semantic and keyword search, reranking, and a cited answer",
  },
  "slm-invoice-json-extractor": {
    document: previewDocuments.invoiceJson,
    title: "SLM Invoice JSON workflow animation",
    description: "Invoice upload, OCR, local model processing, and structured JSON",
  },
};

