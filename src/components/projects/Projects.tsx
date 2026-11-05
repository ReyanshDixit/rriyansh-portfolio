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
        <header className="project-showcase-header mb-10">
          <span className="project-eyebrow font-ui text-label">Selected work</span>
          <h2 className="project-showcase-title text-h2 font-display">Projects I’ve built.</h2>
          <p className="project-subtitle text-body">
            AI systems and products, designed to solve practical problems.
          </p>
        </header>

        {/* Desktop: preview side-by-side with info */}
        <div className="project-desktop-grid hidden md:grid md:grid-cols-2 md:gap-10 items-start mb-12">
          <div className="project-preview-col">
            {activeProject.cover && (
              <img
                src={activeProject.cover}
                alt={`${activeProject.name} project preview`}
                className="w-full h-[400px] object-cover object-position-top rounded-xl shadow-lg"
                loading="lazy"
                decoding="async"
              />
            )}
          </div>
          <div className="project-info-col flex flex-col justify-center min-h-[400px]">
            <span className="project-card-index font-ui text-label font-medium block mb-2">
              Project {activeProject.number}
            </span>
            <h2 className="project-scroll-title text-2xl font-display text-ink-primary mb-3">
              {activeProject.name}
            </h2>
            <p className="project-scroll-tagline text-base font-body text-ink-secondary mb-4">
              {activeProject.tagline}
            </p>
            <p className="project-scroll-description text-base font-body text-ink-primary leading-relaxed mb-6">
              {activeProject.description}
            </p>
            <div className="project-card-tags mt-4 mb-6">
              {activeProject.tags.slice(0, 5).map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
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
        </div>

        {/* Mobile: preview first, then information below */}
        <div className="project-mobile-stack md:hidden">
          {activeProject.cover && (
            <div className="mb-6">
              <img
                src={activeProject.cover}
                alt={`${activeProject.name} project preview`}
                className="w-full h-[300px] object-cover object-position-top rounded-xl shadow-lg"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <div className="space-y-4">
            <span className="project-card-index font-ui text-label font-medium block">
              Project {activeProject.number}
            </span>
            <h2 className="project-scroll-title text-xl font-display text-ink-primary">
              {activeProject.name}
            </h2>
            <p className="project-scroll-tagline text-base font-body text-ink-secondary">
              {activeProject.tagline}
            </p>
            <p className="project-scroll-description text-base font-body text-ink-primary leading-relaxed">
              {activeProject.description}
            </p>
            <div className="project-card-tags mt-3">
              {activeProject.tags.slice(0, 5).map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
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
        </div>

        <div className="project-preview-pagination mt-8 flex gap-1 justify-center">
          {projects.map((project) => (
            <span
              key={project.id}
              className={`h-1 w-1.5 rounded-full transition-all duration-200 ${project.id === activeProjectId ? "bg-ink-primary w-4" : "bg-ink-muted/40 w-1.5"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
