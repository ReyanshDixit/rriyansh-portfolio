export function Projects() {
  const projects = [
    {
      name: "ResoAgent",
      logo: "/logos/reso.svg",
      description: "Ask questions about private PDFs and see page-level citations.",
      github: "https://github.com/rriyansh/RAG-Assistant",
      live: "https://resoagent-five.vercel.app",
    },
    {
      name: "API to MCP Generator",
      logo: "/logos/api-to-mcp.svg",
      description: "Turn REST API endpoints into tools for an MCP server.",
      github: "https://github.com/rriyansh/api-to-mcp-generator",
    },
    {
      name: "LLM Cost Router",
      logo: "/logos/llm-router.svg",
      description: "Route each request by model capability and cost.",
      github: "https://github.com/rriyansh/llm-cost-router",
    },
    {
      name: "Local RAG Pipeline Visualizer",
      logo: "/logos/rag-visualizer.svg",
      description: "Explore how documents become searchable chunks and grounded answers.",
      github: "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer",
    },
  ];

  return <section id="projects" className="sketch"><h2>Projects</h2>{projects.map(project =>
    <a className="project-pair" key={project.name} href={project.github}>
      <span className="project-tile"><strong>{project.name}</strong><img src={project.logo} alt="" width="52" height="52" /></span>
      <span>{project.description}</span>
    </a>)}</section>;
}