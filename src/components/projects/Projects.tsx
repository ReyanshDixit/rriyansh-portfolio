import { ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Projects() {
  return (
    <section id="projects" className="site-section">
      <div className="portfolio-copy">
        <h2>Projects</h2>
        <p>Here are some projects I’ve built—feel free to explore and use them.</p>
        <article className="reso-project">
          <h3><img src="/logos/reso.svg" alt="" width="48" height="48" />ResoAgent</h3>
          <p>A RAG assistant that answers questions based on 20–50 private PDFs, providing citations at the page level. Built using FastAPI, Chroma, and LangChain; documents remain local, and only the retrieved, relevant context is sent to the LLM.</p>
          <p>Designed to add re-ranking and web search without core rewrites.</p>
          <div className="project-destinations">
            <a className="icon-link" href="https://github.com/rriyansh/RAG-Assistant"><BrandLogo brand="github" className="link-mark" />Source Code</a>
            <a className="icon-link" href="https://resoagent-five.vercel.app"><ExternalLink size={18} aria-hidden="true" />Visit</a>
          </div>
        </article>
      </div>
    </section>
  );
}
