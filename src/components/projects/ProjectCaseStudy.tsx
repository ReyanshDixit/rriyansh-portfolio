import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { type Project } from "@/lib/projects";
import { PERSONAL } from "@/lib/constants";

const overviewHeadlines: Record<string, string> = {
  "epic-agent": "Less overwhelmed. More ready to learn.",
  "secure-doc-ai": "Reliable answers from trusted documents.",
  "llm-forge": "Fine-tune faster. Serve at scale.",
  "agent-flow": "Agents that coordinate and recover.",
  "stream-search": "Find the moment that matters.",
  "ml-sentinel": "Keep production models in check.",
  "scale-rec": "Relevant recommendations, at scale.",
};

export function ProjectCaseStudy({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const previousTitle = document.title;
    document.title = `${project.name} | ${PERSONAL.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-page-overlay"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} project`}
        >
          <motion.main
            className="project-page-shell"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="project-page-nav">
              <button type="button" className="project-brand" onClick={onClose} aria-label="Back to portfolio">
                <span>Reyansh Dixit</span>
              </button>
              <nav aria-label="Project navigation">
                <a href={`mailto:${PERSONAL.email}`} className="project-page-nav-link">Connect</a>
              </nav>
              <button type="button" className="project-page-close" onClick={onClose} aria-label="Close project">
                <X aria-hidden="true" />
              </button>
            </header>

            <section className="project-page-hero" aria-labelledby="project-title">
              <div className="project-page-title-row">
                <div>
                  <h1 className="project-page-title text-h1">{project.name}</h1>
                  <p className="project-page-kicker font-ui text-xs font-medium text-ink-secondary">{project.tagline}</p>
                </div>
                {project.cover && (
                  <img className="project-hero-image" src={project.cover} alt={`${project.name} application screenshot`} />
                )}
              </div>
            </section>

            <section id="project-overview" className="project-overview">
              <div className="project-overview-divider" />
              <span className="project-overview-label font-ui text-label">The Overview</span>
              <div className="project-overview-grid">
                <motion.h2
                  className="project-overview-title text-h2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {overviewHeadlines[project.id] ?? "Thoughtful ideas, made real."}
                </motion.h2>
                <div className="project-overview-copy">
                  <p className="text-body">{project.description}</p>
                  <dl className="project-metadata">
                    <div>
                      <dt className="font-ui text-xs font-medium">Role</dt>
                      <dd className="text-secondary">Product design &amp; engineering</dd>
                    </div>
                    <div>
                      <dt className="font-ui text-xs font-medium">Scope</dt>
                      <dd className="text-secondary">{project.tags.slice(0, 4).join(" · ")}</dd>
                    </div>
                    <div>
                      <dt className="font-ui text-xs font-medium">Project Type</dt>
                      <dd className="text-secondary">{project.featured ? "Featured independent project" : "Independent project"}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

            {project.caseStudy.body && (
              <section className="project-case-body">
                <div className="case-study-content" dangerouslySetInnerHTML={{ __html: project.caseStudy.body }} />
              </section>
            )}

            <footer className="project-page-cta">
              <a href={`mailto:${PERSONAL.email}`} className="project-cta-link text-btn">
                <span>Have something in mind?</span>
              </a>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-cta-link text-btn">
                  <span>View source code</span>
                </a>
              )}
              <a className="project-back-link font-ui text-sm font-medium" href="#home" onClick={(event) => { event.preventDefault(); onClose(); }}>
                Back to portfolio
              </a>
            </footer>
          </motion.main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
