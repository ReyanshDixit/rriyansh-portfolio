import { useRef, useState } from "react";
import localPreview from "./local-rag-preview.html?raw";
import hybridPreview from "./hybrid-rag-preview.html?raw";
import resoPreview from "./resoagent-preview.html?raw";
import apiToMcpPreview from "./api-to-mcp-preview.html?raw";
import invoiceJsonPreview from "./invoice-json-preview.html?raw";
import previewFonts from "./preview-fonts.css?raw";

function withPreviewFonts(document: string) {
  // Sandbox keeps preview styles isolated; each frame needs its own font faces.
  return document.replace("</head>", () => "<style>" + previewFonts + "</style></head>");
}

const previewDocuments = {
  reso: withPreviewFonts(resoPreview),
  hybrid: withPreviewFonts(hybridPreview),
  local: withPreviewFonts(localPreview),
  apiToMcp: withPreviewFonts(apiToMcpPreview),
  invoiceJson: withPreviewFonts(invoiceJsonPreview),
};

function WorkflowPreview({ animation }: { animation: { document: string; title: string; description: string } }) {
  return (
    <iframe
      aria-label={animation.description}
      srcDoc={animation.document}
      title={animation.title}
      sandbox=""
      loading="lazy"
      tabIndex={-1}
      style={{ display: "block", width: "100%", height: "auto", aspectRatio: "16 / 9", border: 0, pointerEvents: "none" }}
    />
  );
}

export function Projects() {
  const projects = [
    {
      name: "ResoAgent",
      logo: "/logos/reso.svg",
      animation: {
        document: previewDocuments.reso,
        title: "ResoAgent workflow animation",
        description: "ResoAgent workflow animation: PDF upload, chunking, vector search, and a cited answer",
      },
      description: "Ask questions about private PDFs and see page-level citations.",
      stages: ["PDF","Passages","Answer"],
      github: "https://github.com/rriyansh/RAG-Assistant",
      live: "https://resoagent-five.vercel.app",
    },
    {
      name: "API to MCP Generator",
      animation: {
        document: previewDocuments.apiToMcp,
        title: "API to MCP workflow animation",
        description: "API to MCP workflow animation: read an API schema, extract parameters, generate an MCP tool, validate it, and show a structured result",
      },
      logo: "/logos/api-to-mcp.svg",
      description: "Turn REST API endpoints into tools for an MCP server.",
      stages: ["REST endpoint","Inputs","MCP tool"],
      github: "https://github.com/rriyansh/api-to-mcp-generator",
    },
    {
      name: "LLM Cost Router",
      logo: "/logos/llm-router.svg",
      description: "Route each request by model capability and cost.",
      stages: ["Request","Budget","Model"],
      github: "https://github.com/rriyansh/llm-cost-router",
    },
    {
      name: "Local RAG Pipeline Visualizer",
      animation: {
        document: previewDocuments.local,
        title: "Local RAG Pipeline workflow animation",
        description: "Local RAG Pipeline animation: files, chunks, embeddings, vector store, retrieval, and a grounded answer",
      },
      logo: "/logos/rag-visualizer.svg",
      description: "Explore how documents become searchable chunks and grounded answers.",
      stages: ["Chunks","Embeddings","Retrieval"],
      github: "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer",
    },
    {
      name: "Hybrid RAG with Reranking",
      animation: {
        document: previewDocuments.hybrid,
        title: "Hybrid RAG workflow animation",
        description: "Hybrid RAG workflow animation: chunks, semantic and keyword search, merge, rerank, and a cited answer",
      },
      logo: "/logos/rag-visualizer.svg",
      description: "Search PDFs by meaning and keyword, rerank matching passages and trace answers to the original file and page.",
      stages: ["PDF question", "Semantic + keyword search", "Reranked passages", "Cited answer"],
      github: "https://github.com/rriyansh/hybrid-rag-with-reranking",
    },
    {
      name: "SLM Invoice JSON Extractor",
      animation: {
        document: previewDocuments.invoiceJson,
        title: "SLM Invoice JSON workflow animation",
        description: "SLM Invoice JSON workflow animation: invoice upload, OCR, local model processing, and validated structured JSON",
      },
      logo: "/logos/generative-ai.svg",
      description: "A project concept for turning invoice details into structured JSON using a small language model and LoRA.",
      stages: ["Invoice", "LoRA-adapted model", "JSON fields"],
      github: "https://github.com/rriyansh/slm-invoice-json-extractor-lora",
    },
  ];

  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState(projects[0]);
  return (
    <section id="projects" className="sky-projects">
      <h2>Projects</h2>
      {projects.map(project => (
        <article key={project.name}>
          <div className="demo-frame">
            {project.animation ? (
              <WorkflowPreview animation={project.animation} />
            ) : (
              <img src={project.logo} alt="" width="96" height="96" loading="lazy" />
            )}
          </div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="demo-actions">
            {project.live ? <a href={project.live}>Visit Live</a> :
              <button type="button" onClick={() => {
                setPreview(project);
                dialog.current?.showModal();
              }}>Live Preview</button>}
            <a href={project.github}>Source Code</a>
          </div>
        </article>
      ))}
      <dialog ref={dialog} aria-labelledby="preview-title" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <h3 id="preview-title">{preview.name}</h3>
        {preview.animation && (
          <div className="demo-frame"><WorkflowPreview animation={preview.animation} /></div>
        )}
        <ol key={preview.name}>{preview.stages.map(stage => <li key={stage}>{stage}</li>)}</ol>
        <form method="dialog"><button>Close</button></form>
      </dialog>
    </section>
  );
}
