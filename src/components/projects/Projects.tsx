import { useEffect, useRef, useState } from "react";
import { ProjectDemo, type DemoKind } from "./ProjectDemo";
import { ProjectSourceLink } from "./ProjectSourceLink";
import { projectNotes, workingProjectsTitle, type ProjectNote } from "@/data/projectNotes";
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
  costRouter: costRouterPreview,
  reso: withPreviewFonts(resoPreview),
  hybrid: withPreviewFonts(hybridPreview),
  local: withPreviewFonts(localPreview),
  apiToMcp: withPreviewFonts(apiToMcpPreview),
  invoiceJson: withPreviewFonts(invoiceJsonPreview),
};

type PreviewAnimation =
  | { demo: DemoKind }
  | { document: string; title: string; description: string };

function WorkflowPreview({ animation }: { animation: PreviewAnimation }) {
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

const animations: Record<string, PreviewAnimation> = {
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

function ProjectPreviewDialog({
  project, animation, onClose,
}: { project: ProjectNote; animation: PreviewAnimation; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);
  return (
    <dialog ref={dialog} className="working-preview" aria-labelledby="preview-title"
      onClose={onClose} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="working-preview-content">
        <div className="working-preview-heading">
          <h2 id="preview-title">{project.name}</h2>
          <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <WorkflowPreview animation={animation} />
        <div className="text-project-actions preview-actions"><a className="project-study-link" href={`/projects/${project.slug}`}>View Case Study</a><ProjectSourceLink project={project} /></div>
      </div>
    </dialog>
  );
}

export function Projects({ title = "Projects" }: { title?: string }) {
  const [active, setActive] = useState<ProjectNote | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  return (
    <section id="projects" className="text-projects" aria-labelledby="text-projects-title">
      <h2 id="text-projects-title">{title}</h2>
      <ul className="text-projects-list">
        {projectNotes.map((project) => (
          <li className="text-project" key={project.slug}>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <div className="text-project-actions">
              {animations[project.slug] && (
                <button type="button" className="text-project-button" aria-haspopup="dialog"
                  aria-label={`View Preview: ${project.name}`}
                  onClick={(event) => { trigger.current = event.currentTarget; setActive(project); }}>
                  View Preview
                </button>
              )}
              <a className="project-study-link" href={`/projects/${project.slug}`}
                aria-label={`View Case Study: ${project.name}`}>View Case Study</a>
              <ProjectSourceLink project={project} />
            </div>
          </li>
        ))}
      </ul>
      {active && <ProjectPreviewDialog project={active} animation={animations[active.slug]} onClose={() => {
        setActive(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </section>
  );
}

export function WorkingProjects() {
  return <Projects title={workingProjectsTitle} />;
}
