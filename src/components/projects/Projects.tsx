import { ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Projects() {
  const projects = [
    {
      name: "ResoAgent",
      logo: "/logos/reso.svg",
      description: "A RAG assistant that answers questions based on 20–50 private PDFs, providing citations at the page level. Built using FastAPI, Chroma, and LangChain; documents remain local, and only the retrieved, relevant context is sent to the LLM.",
      github: "https://github.com/rriyansh/RAG-Assistant",
      live: "https://resoagent-five.vercel.app",
    },
    {
      name: "API to MCP Generator",
      logo: "/logos/api-to-mcp.svg",
      description: "A developer utility for turning REST API endpoint configurations into ready-to-run Model Context Protocol server tools, with safer environment-based credential handling.",
      github: "https://github.com/rriyansh/api-to-mcp-generator",
    },
    {
      name: "LLM Cost Router",
      logo: "/logos/llm-router.svg",
      description: "A cost-aware LLM routing starter that sends each request to a suitable model tier, helping balance response quality, latency, and API spend.",
      github: "https://github.com/rriyansh/llm-cost-router",
    },
    {
      name: "Local RAG Pipeline Visualizer",
      logo: "/logos/rag-visualizer.svg",
      description: "A local-first visual workspace concept for making every step of a RAG pipeline easier to understand: ingestion, chunking, embeddings, retrieval, and grounded answers.",
      github: "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer",
    },
  ];

  return (
    <section id="projects" className="site-section">
      <div className="portfolio-copy">
        <h2>Projects</h2>
        <p>Here are some projects I’ve built—feel free to explore and use them.</p>
        <div className="project-list">
          {projects.map((project) => (
            <article className="reso-project" key={project.name}>
              <div className="project-card-copy">
                <h3><img src={project.logo} alt="" width="48" height="48" />{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-destinations">
                  <a className="icon-link" href={project.github} target="_blank" rel="noreferrer"><BrandLogo brand="github" className="link-mark" />Source Code</a>
                  {project.live && <a className="icon-link" href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={18} aria-hidden="true" />Visit</a>}
                </div>
              </div>
              <div className="project-visual" aria-hidden="true"><img src={project.logo} alt="" width="112" height="112" loading="lazy" decoding="async" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
