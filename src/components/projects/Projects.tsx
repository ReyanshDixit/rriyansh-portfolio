import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ProjectMorphCard } from "./ProjectMorphCard";
import { projectNotes } from "@/data/projectNotes";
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

type PreviewAnimation = { document: string; title: string; description: string };

function WorkflowPreview({ animation }: { animation: PreviewAnimation }) {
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

function ProjectPreview({ animation, logo }: { animation?: PreviewAnimation; logo: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const element = frame.current;
    if (!animation || !element || typeof IntersectionObserver === "undefined") return;

    // Mounting starts the loop from frame zero. Unmounting stops offscreen work.
    const threshold = 0.25;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting && entry.intersectionRatio >= threshold);
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [animation]);

  return (
    <div className="demo-frame" ref={frame}>
      {animation && inView ? <WorkflowPreview animation={animation} /> : (
        <img src={logo} alt="" width="96" height="96" loading="lazy" />
      )}
    </div>
  );
}

const projects = [
  {
    name: "ResoAgent",
    logo: "/logos/reso.svg",
    animation: {
      document: previewDocuments.reso,
      title: "ResoAgent workflow animation",
      description: "Reso Agent product animation: a sample prompt, document and code results, connected apps, and cited answers",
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
    animation: {
      document: previewDocuments.costRouter,
      title: "LLM Cost Router workflow animation",
      description: "Illustrative dashboard showing semantic caching, routing policy, and model tier changes with sample data",
    },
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

const ordinals = ["One", "Two", "Three", "Four", "Five", "Six"];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };

export function Projects() {
  const track = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = track.current;
    if (!section) return;
    const pin = section.querySelector<HTMLElement>(".paper-pin")!;
    const slides = Array.from(section.querySelectorAll<HTMLElement>(".paper-slide"));
    const staticMode = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 540px)");
    let frame = 0;
    let lastIndex = -1;
    let enteredAt = -Infinity;
    function draw(now: number) {
      frame = 0;
      if (!section) return;
      const linear = staticMode.matches || window.location.pathname.replace(/\/+$/, "") === "/projects";
      section.dataset.pinned = String(!linear);
      if (linear) {
        slides.forEach(slide => {
          slide.hidden = false;
          slide.removeAttribute("inert");
          slide.removeAttribute("aria-hidden");
        });
        return;
      }
      const box = section.getBoundingClientRect();
      const travel = Math.max(1, box.height - pin.offsetHeight);
      const progress = clamp(-box.top / travel) * (slides.length - .13);
      const index = Math.min(slides.length - 1, Math.floor(progress));
      const previous = lastIndex;
      if (index !== previous) {
        enteredAt = previous < 0 || index < previous ? -Infinity : now;
        lastIndex = index;
      }
      const mix = smooth((progress - index - .83) / .17);
      slides.forEach((slide, i) => {
        const current = i === index;
        slide.hidden = !current && !(i === index + 1 && mix > 0);
        if (slide.hidden) return;
        const opacity = current ? (index === slides.length - 1 ? 1 : 1 - mix) : mix;
        const front = current ? opacity >= .5 : opacity > .5;
        slide.toggleAttribute("inert", !front);
        slide.setAttribute("aria-hidden", String(!front));
        const leadIn = index === 0 && location.pathname === "/" ? clamp(window.scrollY / 100) : 0;
        const reveal = current ? Math.max(leadIn, smooth((progress - index - .08) / .14)) : 0;
        const hold = clamp((now - enteredAt - 1000) / 220);
        const name = current ? reveal * smooth(hold) : 0;
        slide.style.setProperty("--slide-opacity", String(opacity));
        slide.style.setProperty("--name-opacity", String(name));
        slide.style.setProperty("--title-scale", String(1 - .12 * name));
      });
      if (now - enteredAt < 1220) frame = requestAnimationFrame(draw);
    }
    const update = () => { if (!frame) frame = requestAnimationFrame(draw); };
    // CSS supplies the complete linear list until the sticky layout is enabled.
    section.dataset.pinned = String(!staticMode.matches);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    staticMode.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      staticMode.removeEventListener("change", update);
    };
  }, []);

  return (
    <section id="projects" className="paper-projects" style={{ "--story-travel": `${projects.length * 100}svh` } as CSSProperties} ref={track} aria-label="Projects">
      <div className="paper-pin">
        {projects.map((project, i) => {
          const note = projectNotes.find(item => item.name === project.name)!;
          return (
            <article className="paper-slide" key={note.slug}>
              <div className="paper-swap" aria-hidden="true">
                <span>Project {ordinals[i]}</span><span>{project.name}</span>
              </div>
              <div className="project-showcase">
                <div className="paper-caption">
                  <h2>{project.name}</h2>
                  <p>{note.summary}</p>
                  <a href={`/projects/${note.slug}`} aria-label={`Read more about ${project.name}`}>Read More <span aria-hidden="true">→</span></a>
                </div>
                <ProjectPreview animation={project.animation} logo={project.logo} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ProjectPreviewDialog({
  project, onClose,
}: { project: typeof projects[number]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!element.open) element.showModal();
  }, []);
  const note = projectNotes.find(item => item.name === project.name)!;
  return (
    <dialog ref={dialog} className="working-preview" aria-label={project.name}
      onClose={onClose} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="working-preview-content">
        <div className="working-preview-heading">
          <h2>{project.name}</h2>
          <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <WorkflowPreview animation={project.animation} />
        <a href={`/projects/${note.slug}`}>View Case Study</a>
      </div>
    </dialog>
  );
}

export function WorkingProjects() {
  const [active, setActive] = useState<typeof projects[number] | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  return (
    <section id="projects" className="working-projects" aria-labelledby="working-projects-title">
      <h2 id="working-projects-title">Working On This Project</h2>
      <div className="working-project-grid">
        {projects.map((project, index) => (
          <ProjectMorphCard key={project.name} title={project.name} logo={project.logo}
            offset={index % 2} paused={active !== null}
            onPreview={(button) => { trigger.current = button; setActive(project); }} />
        ))}
      </div>
      {active && <ProjectPreviewDialog project={active} onClose={() => {
        setActive(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </section>
  );
}
