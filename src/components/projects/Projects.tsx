import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/lib/projects";
import { SkeletonProjectCard } from "@/components/ui/SkeletonLoader";

function useDesktopProjects() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return isDesktop;
}

function ProjectCover({ project }: { project: Project }) {
  if (!project.cover) {
    return (
      <div className="project-cover-fallback">
        <SkeletonProjectCard />
      </div>
    );
  }

  return (
    <img
      src={project.cover}
      alt={`${project.name} project preview`}
      loading="lazy"
      decoding="async"
    />
  );
}

function ProjectActions({
  project,
  onSelectProject,
}: {
  project: Project;
  onSelectProject: (id: string) => void;
}) {
  return (
    <div className="project-action-row">
      <button type="button" onClick={() => onSelectProject(project.id)} className="project-card-action">
        View case study
      </button>
      <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-source-link">
        Source code
      </a>
    </div>
  );
}

function ProjectCopy({ project }: { project: Project }) {
  return (
    <>
      <span className="project-card-index font-ui text-label">Project {project.number}</span>
      <h3 className="project-present-name">{project.name}</h3>
      <p className="project-present-tagline">{project.tagline}</p>
      <p className="project-present-description">{project.description}</p>
      <div className="project-card-tags">
        {project.tags.slice(0, 5).map((tag) => (
          <span key={tag} className="project-tag">
            {tag}
          </span>
        ))}
      </div>
    </>
  );
}

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const isDesktop = useDesktopProjects();
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0]?.id ?? "");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isDesktop) return;

    const updateActive = () => {
      const height = el.clientHeight || 1;
      const index = Math.min(Math.max(Math.round(el.scrollTop / height), 0), projects.length - 1);
      const id = projects[index]?.id;
      if (id) setActiveProjectId(id);
    };

    el.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
    return () => el.removeEventListener("scroll", updateActive);
  }, [isDesktop]);

  const goToProject = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: index * el.clientHeight, behavior: "smooth" });
  };

  return (
    <section id="projects" className="projects-showcase">
      <div className="container-site">
        <header className="project-showcase-header">
          <div>
            <h2 className="project-showcase-title text-h2 font-display text-ink-primary">Recent Project</h2>
            <p className="project-subtitle text-body text-ink-secondary">
              AI systems and products, designed to solve practical problems.
            </p>
          </div>
        </header>

        {isDesktop ? (
          <>
            <div ref={scrollRef} className="project-desktop-track">
              {projects.map((project) => (
                <article key={project.id} data-project-id={project.id} className="project-spotlight">
                  <div className="project-spotlight-media">
                    <ProjectCover project={project} />
                  </div>
                  <div className="project-spotlight-body">
                    <ProjectCopy project={project} />
                    <ProjectActions project={project} onSelectProject={onSelectProject} />
                  </div>
                </article>
              ))}
            </div>
            <div className="project-spotlight-dots" role="tablist" aria-label="Projects">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={activeProjectId === project.id}
                  aria-label={`Show ${project.name}`}
                  className={activeProjectId === project.id ? "is-active" : undefined}
                  onClick={() => goToProject(index)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="project-mobile-grid">
            {projects.map((project) => (
              <article key={project.id} className="project-mobile-card">
                <div className="project-mobile-card-media">
                  <ProjectCover project={project} />
                </div>
                <div className="project-mobile-card-body">
                  <ProjectCopy project={project} />
                  <ProjectActions project={project} onSelectProject={onSelectProject} />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
