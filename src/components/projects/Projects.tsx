export function Projects() {
  return (
    <section id="projects" className="site-section">
      <div className="portfolio-copy">
        <h2>Projects</h2>
        <p>Here are some projects I’ve built—feel free to explore and use them.</p>
        <article>
          <h3><a href="https://github.com/rriyansh/RAG-Assistant">ResoAgent</a></h3>
          <p>A RAG assistant that answers questions based on 20–50 private PDFs, providing citations at the page level. Built using FastAPI, Chroma, and LangChain; documents remain local, and only the retrieved, relevant context is sent to the LLM.</p>
          <p>Designed to add re-ranking and web search without core rewrites.</p>
        </article>
      </div>
    </section>
  );
}
