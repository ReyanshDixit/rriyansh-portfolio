import { useEffect, useState } from "react";
import { projects } from "@/lib/projects";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0]?.id ?? "");

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-project-id]");
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const center = window.innerHeight / 2;
      let bestId = "";
      let bestDistance = Number.POSITIVE_INFINITY;
      items.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        const distance = Math.abs(bounds.top + bounds.height / 2 - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = item.dataset.projectId ?? "";
        }
      });
      if (bestId) setActiveProjectId(bestId);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updateActive);
    };
    const observer = new IntersectionObserver(schedule, {
      rootMargin: "-40% 0px -45% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });
    items.forEach((item) => observer.observe(item));
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const activeProject = projects.find((project) => project.id === activeProjectId) ?? projects[0];

  return (
    <section id="projects" className="projects-showcase">
      <div className="container-site">
        <header className="project-showcase-header mb-8">
          <span className="project-eyebrow font-ui text-label">Selected work</span>
          <h2 className="project-showcase-title text-h2">Projects I’ve built.</h2>
          <p className="project-subtitle text-body">
            AI systems and products, designed to solve practical problems.
          </p>
        </header>

        <div className="project-showcase-layout">
          <aside className="project-preview-column">
            <div className="project-preview-sticky">
              <div className="project-preview-panel">
                <span className="project-preview-window-title font-ui text-xs font-medium text-ink-secondary uppercase tracking-wider mb-3 block">
                  Project preview
                </span>
                {activeProject.cover && (
                  <img
                    className="project-preview-image w-full h-56 md:h-72 object-cover object-position-top rounded-xl mb-4"
                    src={activeProject.cover}
                    alt={`${activeProject.name} project preview`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <span className="project-card-index font-ui text-label block mb-1">
                  Project {activeProject.number}
                </span>
                <strong className="project-scroll-title text-xl md:text-2xl font-display text-ink-primary block mb-2">
                  {activeProject.name}
                </strong>
                <p className="project-scroll-tagline text-sm md:text-base text-ink-secondary mb-4">
                  {activeProject.tagline}
                </p>
                <p className="text-sm md:text-base text-ink-primary leading-relaxed mb-6">
                  {activeProject.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button type="button" onClick={() => onSelectProject(activeProject.id)} className="project-card-action w-full sm:w-auto">
                    View case study
                  </button>
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-source-link w-full sm:w-auto text-center sm:text-left"
                  >
                    Source code
                  </a>
                </div>
              </div>
              <div className="project-preview-pagination mt-4 flex gap-1 justify-center">
                {projects.map((project) => (
                  <span
                    key={project.id}
                    className={`h-1 w-1.5 rounded-full transition-all duration-200 ${project.id === activeProjectId ? "bg-ink-primary w-4" : "bg-ink-muted/40 w-1.5"}`}
                  />
                ))}
              </div>
            </div>
          </aside>

          <main className="project-showcase-list">
            {projects.map((project) => (
              <div
                key={project.id}
                data-project-id={project.id}
                className="project-scroll-item h-screen flex items-center justify-center px-4"
              >
                <article className="w-full max-w-2xl">
                  <div className="project-mobile-preview mb-6">
                    {project.cover && (
                      <img
                        src={project.cover}
                        alt={`${project.name} project preview`}
                        className="w-full rounded-xl object-cover object-position-top"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                  <span className="project-card-index font-ui text-label block mb-1">
                    Project {project.number}
                  </span>
                  <h3 className="project-scroll-title text-2xl md:text-3xl font-display text-ink-primary mb-2">
                    {project.name}
                  </h3>
                  <p className="project-scroll-tagline text-sm md:text-base text-ink-secondary mb-4">
                    {project.tagline}
                  </p>
                  <p className="project-scroll-description text-sm md:text-base text-ink-primary leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="project-card-tags mt-4 mb-6">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="project-card-action w-full sm:w-auto"
                    >
                      View case study
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-source-link w-full sm:w-auto text-center sm:text-left"
                    >
                      Source code
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </main>
        </div>
      </div>
    </section>
  );
}
