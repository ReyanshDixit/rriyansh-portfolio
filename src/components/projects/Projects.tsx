import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { SkeletonProjectCard } from "@/components/ui/SkeletonLoader";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0]?.id ?? "");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const updateActive = () => {
      const viewport = window.innerHeight;
      const index = Math.min(Math.floor(el.scrollTop / viewport), projects.length - 1);
      const id = projects[index]?.id;
      if (id && id !== activeProjectId) {
        setActiveProjectId(id);
      }
    };
    el.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
    return () => el.removeEventListener("scroll", updateActive);
  }, [activeProjectId]);

  return (
    <section id="projects" className="projects-showcase">
      <div className="container-site">
        <header className="project-showcase-header mb-10">
          <span className="project-eyebrow font-ui text-label">Selected work</span>
          <h2 className="project-showcase-title text-h2 font-display text-ink-primary">
            Projects I\u2019ve built.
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
              className={`project-card relative overflow-hidden rounded-2xl border border-line group transition-all duration-300 ${activeProjectId === project.id ? "ring-0 shadow-[0_20px_40px_rgb(0_0_0_/_0.15)]" : "shadow-[0_8px_24px_rgb(0_0_0_/_0.08)]"}`}
            >
              <div className="project-card-inner grid md:grid-cols-2 gap-0">
                <div className="project-card-media relative h-[220px] md:h-full">
                  {project.cover ? (
                    <img
                      src={project.cover}
                      alt={`${project.name} project preview`}
                      className="w-full h-full object-cover object-position-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <SkeletonProjectCard />
                  )}
                </div>
                <div className="project-card-body p-5 md:p-7 flex flex-col justify-between min-h-[220px] md:min-h-full bg-transparent">
                  <div>
                    <h3 className="project-scroll-title text-xl md:text-2xl font-display text-ink-primary mb-2">
                      {project.name}
                    </h3>
                    <p className="project-scroll-tagline text-base font-body font-semibold text-accent mb-4">
                      {project.tagline}
                    </p>
                    <p className="project-scroll-description text-base font-body text-ink-secondary leading-relaxed mb-5">
                      {project.description}
                    </p>
                    <div className="project-card-tags flex flex-wrap gap-2.5 mb-6">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span key={tag} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 border-t border-line pt-6">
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

        <div className="mt-6 flex gap-2 justify-center">
          {projects.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${activeProjectId === projects[idx].id ? "bg-ink-primary w-5" : "bg-ink-muted/40 w-2"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
