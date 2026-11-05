import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0]?.id ?? "");

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-project-id]");
    let frame = 0;
    const updateActiveProject = () => {
      frame = 0;
      const viewportCenter = window.innerHeight / 2;
      let closestDistance = Number.POSITIVE_INFINITY;
      let closestId = "";

      items.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        const distance = Math.abs(bounds.top + bounds.height / 2 - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = item.dataset.projectId ?? "";
        }
      });

      if (closestId) setActiveProjectId(closestId);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveProject);
    };
    const observer = new IntersectionObserver(
      scheduleUpdate,
      { rootMargin: "-38% 0px -42% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    items.forEach((item) => observer.observe(item));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    scheduleUpdate();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const activeProject = projects.find((project) => project.id === activeProjectId) ?? projects[0];

  return (
    <section id="projects" className="projects-showcase">
      <div className="container-site">
        <div className="project-showcase-header">
          <div>
            <span className="project-eyebrow font-ui text-label">Selected work</span>
            <h2 className="project-showcase-title text-h2">Projects I’ve built.</h2>
            <p className="project-subtitle text-body">
              AI systems and products, designed to solve practical problems.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <a href="#contact">
              Let’s connect <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        <div className="project-showcase-layout">
          <div className="project-preview-column" aria-live="polite">
            <div className="project-preview-sticky">
              {activeProject && (
                <div className="project-preview-panel" key={activeProject.id}>
                  <div className="project-preview-topbar">
                    <span /><span /><span />
                    <span className="project-preview-window-title">Project preview</span>
                  </div>
                  {activeProject.cover ? (
                    <img
                      className="project-preview-image"
                      src={activeProject.cover}
                      alt={`${activeProject.name} project preview`}
                    />
                  ) : (
                    <div className="project-concept-preview">
                      <span className="project-concept-label">PROJECT OVERVIEW</span>
                      <span className="project-concept-name">{activeProject.name}</span>
                      <span className="project-concept-summary">{activeProject.tagline}</span>
                      <div className="project-concept-status">
                        <span className="project-concept-status-dot" />
                        SYSTEM DESIGN
                      </div>
                      <div className="project-concept-metrics" aria-hidden="true">
                        <span /><span /><span /><span /><span /><span /><span /><span /><span />
                        <span /><span /><span /><span /><span /><span /><span /><span /><span />
                      </div>
                      <div className="project-concept-tags">
                        {activeProject.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                    </div>
                  )}
                  <div className="project-preview-caption">
                    <span>PROJECT {activeProject.number}</span>
                    <strong>{activeProject.name}</strong>
                  </div>
                </div>
              )}
              <div className="project-preview-pagination" aria-label="Project number">
                {projects.map((project) => (
                  <span
                    key={project.id}
                    className={project.id === activeProject?.id ? "is-active" : ""}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="project-showcase-list">
            {projects.map((project) => (
              <article
                key={project.id}
                data-project-id={project.id}
                className={`project-scroll-item ${activeProject?.id === project.id ? "is-active" : ""}`}
                aria-current={activeProject?.id === project.id ? "true" : undefined}
              >
                <div className="project-mobile-preview">
                  {project.cover ? (
                    <img src={project.cover} alt={`${project.name} project preview`} loading="lazy" />
                  ) : (
                    <div className="project-mobile-concept" aria-label={`${project.name} interface concept`}>
                      <span className="project-concept-label">PROJECT OVERVIEW</span>
                      <strong>{project.name}</strong>
                      <div className="project-concept-metrics" aria-hidden="true">
                        <span /><span /><span /><span /><span /><span /><span /><span /><span />
                        <span /><span /><span /><span /><span /><span /><span /><span /><span />
                      </div>
                    </div>
                  )}
                </div>
                <span className="project-card-index font-ui text-label">Project {project.number}</span>
                <h3 className="project-scroll-title">{project.name}</h3>
                <p className="project-scroll-tagline">{project.tagline}</p>
                <p className="project-scroll-description">{project.description}</p>
                <div className="project-card-tags" aria-label="Technologies">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                <button
                  type="button"
                  className="project-card-action"
                  onClick={() => onSelectProject(project.id)}
                  aria-label={`View ${project.name} case study`}
                >
                  View case study <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </button>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-source-link font-ui text-xs font-medium"
                  aria-label={`View ${project.name} source code`}
                >
                  Source code <ArrowUpRight aria-hidden="true" className="h-3 w-3 ml-1" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
