import { useEffect, useState } from "react";
import { useDeviceType } from "@/hooks/useDeviceType";
import { projects } from "@/lib/projects";
import { motion } from "framer-motion";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0]?.id ?? "");
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const { device } = useDeviceType();
  const isDesktop = device === "desktop";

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
      rootMargin: "-30% 0px -35% 0px",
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

  const goToProject = (index: number) => {
    setSpotlightIndex((prev) => {
      const next = (prev + index + projects.length) % projects.length;
      setActiveProjectId(projects[next].id);
      return next;
    });
  };

  const spotlightProject = projects[spotlightIndex];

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

        {isDesktop && spotlightProject ? (
          <div className="spotlight-desktop">
            <motion.div
              key={spotlightProject.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="spotlight-card relative overflow-hidden rounded-[1.5rem] border border-line shadow-[0_24px_60px_rgb(0_0_0_/_0.12)]"
            >
              <div className="spotlight-inner grid md:grid-cols-2 gap-0">
                <div className="spotlight-media relative h-[500px] md:h-full">
                  {spotlightProject.cover && (
                    <img
                      src={spotlightProject.cover}
                      alt={`${spotlightProject.name} project preview`}
                      className="w-full h-full object-cover object-position-top"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="high"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="spotlight-body p-8 md:p-12 flex flex-col justify-between min-h-[500px] md:min-h-full bg-transparent">
                  <div>
                    <span className="spotlight-number font-ui text-label font-bold tracking-wider uppercase mb-3 block">
                      Project {spotlightProject.number}
                    </span>
                    <h3 className="spotlight-title text-3xl md:text-4xl font-display text-ink-primary mb-4 leading-tight">
                      {spotlightProject.name}
                    </h3>
                    <p className="spotlight-tagline text-lg font-body font-semibold text-accent mb-6">
                      {spotlightProject.tagline}
                    </p>
                    <p className="spotlight-description text-base font-body text-ink-secondary leading-relaxed mb-8">
                      {spotlightProject.description}
                    </p>
                    <div className="spotlight-tags flex flex-wrap gap-3 mb-8">
                      {spotlightProject.tags.slice(0, 5).map((tag) => (
                        <span key={tag} className="spotlight-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 border-t border-line pt-8">
                    <button
                      type="button"
                      onClick={() => onSelectProject(spotlightProject.id)}
                      className="spotlight-action w-full sm:w-auto text-center sm:text-left project-source-link"
                    >
                      View case study
                    </button>
                    <a
                      href={spotlightProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="spotlight-action w-full sm:w-auto text-center sm:text-left project-source-link"
                    >
                      Source code
                    </a>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {projects.map((_idx, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToProject(idx - spotlightIndex)}
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${spotlightIndex === idx ? "bg-ink-primary w-5" : "bg-ink-muted/40 w-2"}`}
                    aria-label={`Go to project ${idx + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="project-card-grid">
            {projects.map((project) => (
              <motion.article
                key={project.id}
                data-project-id={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`project-card relative overflow-hidden rounded-2xl border border-line group transition-all duration-300 ${activeProjectId === project.id ? "ring-0 shadow-[0_20px_40px_rgb(0_0_0_/_0.15)]" : "shadow-[0_8px_24px_rgb(0_0_0_/_0.08)]"}`}
              >
                <div className="project-card-inner grid md:grid-cols-2 gap-0">
                  <div className="project-card-media relative h-[220px] md:h-full">
                    {project.cover && (
                      <img
                        src={project.cover}
                        alt={`${project.name} project preview`}
                        className="w-full h-full object-cover object-position-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                        loading="lazy"
                        decoding="async"
                        fetchPriority="high"
                      />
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
              </motion.article>
            ))}
          </div>
        )}

        {isDesktop && (
          <div className="mt-10 flex justify-center items-center gap-8">
            <button
              onClick={() => goToProject(-1)}
              className="spotlight-nav w-12 h-12 rounded-full border border-line bg-transparent flex items-center justify-center hover:bg-accent hover:text-white transition-all"
              aria-label="Previous project"
            >
              <span className="text-accent font-bold text-lg">&#8249;</span>
            </button>
            <span className="spotlight-counter font-ui text-sm font-medium text-ink-secondary">
              {spotlightIndex + 1} of {projects.length}
            </span>
            <button
              onClick={() => goToProject(1)}
              className="spotlight-nav w-12 h-12 rounded-full border border-line bg-transparent flex items-center justify-center hover:bg-accent hover:text-white transition-all"
              aria-label="Next project"
            >
              <span className="text-accent font-bold text-lg">&#8250;</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
