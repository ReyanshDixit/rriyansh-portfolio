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

        {/* Desktop & Mobile: Single project at a time (spotlight/slider) */}
        <div
          ref={scrollRef}
          className="project-scroll-track overflow-y-auto snap-y snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex flex-col min-h-[100dvh]">
            {projects.map((project) => (
              <article
                key={project.id}
                data-project-id={project.id}
                className="project-scroll-item snap-start h-screen min-h-[100dvh] flex items-center justify-center px-4"
              >
                <article className="w-full max-w-6xl">
                  <div className="relative overflow-hidden rounded-[1.5rem] border border-line shadow-[0_24px_60px_rgb(0_0_0_/_0.12)] group">
                    {project.cover ? (
                      <img
                        src={project.cover}
                        alt={`${project.name} project preview`}
                        className="w-full h-[500px] md:h-[560px] object-cover object-position-top group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                        loading="lazy"
                        decoding="async"
                        fetchPriority="high"
                      />
                    ) : (
                      <div className="aspect-[16/9] md:aspect-[3/2] bg-bg-elevated flex items-center justify-center">
                        <SkeletonProjectCard />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-between min-h-[500px] md:h-[560px] bg-transparent">
                    <div>
                      <span className="project-card-index font-ui text-label font-bold tracking-wider uppercase mb-3 block">
                        Project {project.number}
                      </span>
                      <h3 className="project-scroll-title text-3xl md:text-4xl font-display text-ink-primary mb-4 leading-tight">
                        {project.name}
                      </h3>
                      <p className="project-scroll-tagline text-lg font-body font-semibold text-accent mb-6">
                        {project.tagline}
                      </p>
                      <p className="project-scroll-description text-base font-body text-ink-secondary leading-relaxed mb-8">
                        {project.description}
                      </p>
                      <div className="project-card-tags flex flex-wrap gap-3 mb-8">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span key={tag} className="project-tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 border-t border-line pt-8">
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
                </article>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex gap-2.5 justify-center">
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
