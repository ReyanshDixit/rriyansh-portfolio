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
      rootMargin: "-35% 0px -40% 0px",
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

  return (
    <section id="projects" className="projects-showcase">
      <div className="container-site">
        <header className="project-showcase-header mb-12">
          <span className="project-eyebrow font-ui text-label">Selected work</span>
          <h2 className="project-showcase-title text-h2 font-display text-ink-primary">
            Projects I’ve built.
          </h2>
          <p className="project-subtitle text-body text-ink-secondary">
            AI systems and products, designed to solve practical problems.
          </p>
        </header>

        <div className="project-card-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              data-project-id={project.id}
              className={`project-card relative overflow-hidden rounded-2xl border border-line group ${activeProjectId === project.id ? "ring-2 ring-accent/60 shadow-[0_20px_40px_rgb(22_46_73_/_0.12)]" : "shadow-[0_10px_25px_rgb(22_46_73_/_0.08)]"}`}
            >
              <div className="project-card-inner grid md:grid-cols-2 gap-0">
                <div className="project-card-media relative h-[200px] md:h-full">
                  {project.cover && (
                    <img
                      src={project.cover}
                      alt={`${project.name} project preview`}
                      className="w-full h-full object-cover object-position-top group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <div className="project-card-body p-3 md:p-5 flex flex-col justify-between min-h-[200px] md:min-h-full bg-transparent">
                  <div>
                    <h3 className="project-scroll-title text-lg md:text-xl font-display text-ink-primary mb-2">
                      {project.name}
                    </h3>
                    <p className="project-scroll-tagline text-sm md:text-base font-body font-semibold text-accent mb-3">
                      {project.tagline}
                    </p>
                    <p className="project-scroll-description text-sm md:text-base font-body text-ink-secondary leading-relaxed mb-5">
                      {project.description}
                    </p>
                    <div className="project-card-tags flex flex-wrap gap-2 mb-5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span key={tag} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 border-t border-line pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="project-card-action w-full sm:w-auto text-center sm:text-left project-source-link"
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
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="project-preview-pagination mt-10 flex gap-1 justify-center">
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
