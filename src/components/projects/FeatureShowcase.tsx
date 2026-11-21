export function FeatureShowcase({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  void onSelectProject;
  const flagship = {
    id: "rag-assistant",
    name: "RAG Assistant",
    tagline: "A document-aware AI workspace with chat, agent tools, and connected apps.",
    github: "https://github.com/rriyansh/RAG-Assistant",
    cover: "/projects/rag-assistant.jpg",
    tags: ["Next.js", "Python", "FastAPI", "Chroma"],
    features: [
      "Grounded answers over indexed PDFs and URLs",
      "Chat and Agent modes in one workspace",
      "Connector actions with reviewed GitHub changes",
    ],
  };

  return (
    <section className="flagship-section mx-auto my-6 max-w-6xl overflow-hidden rounded-xl md:my-8 md:rounded-2xl">
      <div className="flagship-layout">
        <div className="flagship-copy">
          <span className="flagship-kicker font-display font-bold text-label uppercase text-accent-dark">
            Flagship Project
          </span>
          <p className="flagship-index font-ui font-semibold text-sm">RAG Assistant</p>
          <h2 className="text-h2">{flagship.name}</h2>
          <p className="flagship-summary text-body text-ink-secondary">{flagship.tagline}</p>
          <ul className="flagship-points">
            {flagship.features.map((feature) => (
              <li key={feature}><span aria-hidden="true">↗</span>{feature}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {flagship.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="flagship-tag font-ui text-xs font-medium">{tag}</span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={flagship.github} target="_blank" rel="noopener noreferrer" className="project-source-link text-btn">
              Read project
            </a>
            <a href={flagship.github} target="_blank" rel="noopener noreferrer" className="project-source-link font-ui text-sm">
              View source code
            </a>
          </div>
        </div>

        <div className="flagship-stage" aria-label={`${flagship.name} product screenshot shown on desktop and mobile`}>
          <div className="flagship-desktop">
            <img src={flagship.cover} alt={`${flagship.name} application screenshot`} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  );
}
