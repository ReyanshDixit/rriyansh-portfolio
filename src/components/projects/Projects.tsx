import { EditorialHeading } from "@/components/ui/EditorialTypography";

export function Projects() {
  const projects = [
    {
      name: "ResoAgent",
      logo: "/logos/reso.svg",
      description: "Ask questions about private PDFs and see page-level citations.",
      working: "FastAPI receives the question. Chroma retrieves relevant passages so the answer can cite the original pages.",
      github: "https://github.com/rriyansh/RAG-Assistant",
      live: "https://resoagent-five.vercel.app",
    },
    {
      name: "API to MCP Generator",
      logo: "/logos/api-to-mcp.svg",
      description: "Turn REST API endpoints into tools for an MCP server.",
      working: "An endpoint configuration supplies the inputs for a callable MCP tool.",
      github: "https://github.com/rriyansh/api-to-mcp-generator",
    },
    {
      name: "LLM Cost Router",
      logo: "/logos/llm-router.svg",
      description: "Route each request by model capability and cost.",
      working: "The router compares request requirements with model tiers to balance latency and API spend.",
      github: "https://github.com/rriyansh/llm-cost-router",
    },
    {
      name: "Local RAG Pipeline Visualizer",
      logo: "/logos/rag-visualizer.svg",
      description: "Explore how documents become searchable chunks and grounded answers.",
      working: "Follow a document from ingestion and chunking through retrieval to the final answer.",
      github: "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer",
    },
  ];

  return (
    <section id="projects" className="sketch">
      <EditorialHeading label="Selected work" title="Projects" accent="I’ve built" />
      {projects.map((project, index) => (
        <article className="project-entry" key={project.name}>
          <a className="project-pair" href={project.github}>
            <span className="project-tile"><img src={project.logo} alt="" width="52" height="52" /></span>
            <div className="project-summary">
              <span className="editorial-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="editorial-feature-title">{project.name}</h3>
              <p className="editorial-feature-copy">{project.description}<small>{project.working}</small></p>
            </div>
          </a>
        </article>
      ))}
    </section>
  );
}
