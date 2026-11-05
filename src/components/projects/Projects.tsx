import { useEffect, useRef, useState, useCallback } from "react";
import { projects } from "@/lib/projects";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0]?.id ?? "");
  const scrollRef = useRef<HTMLDivElement>(null);

  const updateActiveProject = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const viewport = window.innerHeight;
    const index = Math.min(Math.floor(el.scrollTop / viewport), projects.length - 1);
    setActiveProjectId(projects[index]?.id ?? "");
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateActiveProject, { passive: true });
    updateActiveProject();
    return () => el.removeEventListener("scroll", updateActiveProject);
  }, [updateActiveProject]);

  const activeProject = projects.find((project) => project.id === activeProjectId) ?? projects[0];

  return (
    <section id="projects" className="projects-showcase sticky top-0 z-20" style={{ height: "100vh" }}>
      <div className="container-site">
        <header className="project-showcase-header mb-8">
          <span className="project-eyebrow font-ui text-label">Selected work</span>
          <h2 className="project-showcase-title text-h2">Projects I’ve built.</h2>
          <p className="project-subtitle text-body">AI systems and products, designed to solve practical problems.</p>
        </header>

        <div ref={scrollRef} className="project-scroll-track overflow-y-auto h-full">
          <div className="flex" style={{ minHeight: `${projects.length * 100}vh` }}>
            <aside className="project-preview-column sticky top-0 z-10 w-[34%] px-8 py-12 shrink-0">
              <div className="project-preview-panel">
                <div className="project-preview-topbar mb-6">
                  <span className="project-preview-window-title font-ui text-xs font-medium text-ink-secondary uppercase tracking-wider">Project preview</span>
                </div>
                {activeProject.cover ? (
                  <img className="project-preview-image w-full h-64 md:h-80 object-cover object-position-top rounded-xl mb-6" src={activeProject.cover} alt={`${activeProject.name} project preview`} />
                ) : null}
                <div className="project-preview-caption mb-4">
                  <span className="project-card-index font-ui text-label">Project {activeProject.number}</span>
                  <strong className="project-scroll-title text-xl md:text-2xl font-display text-ink-primary block">{activeProject.name}</strong>
                </div>
                <p className="project-scroll-tagline text-sm md:text-base text-ink-secondary mb-6">{activeProject.tagline}</p>
                <p className="text-sm md:text-base text-ink-primary leading-relaxed mb-8">{activeProject.description}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button type="button" onClick={() => onSelectProject(activeProject.id)} className="project-card-action w-full sm:w-auto">
                    View case study
                  </button>
                  <a href={activeProject.github} target="_blank" rel="noopener noreferrer" className="project-source-link w-full sm:w-auto text-center sm:text-left">
                    Source code
                  </a>
                </div>
              </div>
            </aside>

            <main className="project-showcase-list w-[66%] px-8 py-12 shrink-0">
              {projects.map((project) => (
                <div key={project.id} className="project-scroll-item h-screen flex items-center justify-center px-4">
                  <article className="w-full max-w-2xl">
                    <div className="project-mobile-preview mb-6">
                      {project.cover ? (
                        <img src={project.cover} alt={`${project.name} project preview`} className="w-full rounded-xl object-cover" loading="lazy" />
                      ) : null}
                    </div>
                    <span className="project-card-index font-ui text-label">Project {project.number}</span>
                    <h3 className="project-scroll-title">{project.name}</h3>
                    <p className="project-scroll-tagline">{project.tagline}</p>
                    <p className="project-scroll-description">{project.description}</p>
                    <div className="project-card-tags mt-4">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span key={tag} className="project-tag">{tag}</span>
                      ))}
                    </div>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                      <button type="button" onClick={() => onSelectProject(project.id)} className="project-card-action w-full sm:w-auto">
                        View case study
                      </button>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-source-link w-full sm:w-auto text-center sm:text-left">
                        Source code
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}
