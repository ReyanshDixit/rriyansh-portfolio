import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/lib/projects";
import { SkeletonProjectCard } from "@/components/ui/SkeletonLoader";
import StackingCards, { type ProjectData } from "@/components/ui/stacking-card";
import { PROJECT_ACCENTS, skillsForTags } from "@/lib/project-skills";

const WATCH_KEY = "portfolio-watched-projects";

function readWatched() {
  if (typeof window === "undefined") return [] as string[];
  try {
    const raw = sessionStorage.getItem(WATCH_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [] as string[];
  }
}

function useDesktopProjects() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return isDesktop;
}

function useWatchedProjects() {
  const [watched, setWatched] = useState<string[]>(readWatched);

  const markWatched = useCallback((id: string) => {
    setWatched((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      sessionStorage.setItem(WATCH_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { watched, markWatched };
}

function ProjectCover({ project }: { project: Project }) {
  if (!project.cover) {
    return (
      <div className="project-cover-fallback">
        <SkeletonProjectCard />
      </div>
    );
  }

  return <img src={project.cover} alt={`${project.name} project preview`} loading="lazy" decoding="async" />;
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

function ProjectCopy({ project, watched }: { project: Project; watched?: boolean }) {
  const skills = skillsForTags(project.tags);

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="project-card-index font-ui text-label">Project {project.number}</span>
        {watched ? <span className="project-watched-pill">Watched</span> : null}
      </div>
      <h3 className="project-present-name">{project.name}</h3>
      <p className="project-present-tagline">{project.tagline}</p>
      <p className="project-present-description">{project.description}</p>
      <div className="project-skill-list">
        <p className="project-skill-label">Skills</p>
        {skills.map((skill) => (
          <p key={skill.name} className="project-skill-row">
            <strong>{skill.name}</strong>
            <span>{skill.detail}</span>
          </p>
        ))}
      </div>
    </>
  );
}

function MobileProjectCard({
  project,
  watched,
  onWatch,
  onSelectProject,
}: {
  project: Project;
  watched: boolean;
  onWatch: (id: string) => void;
  onSelectProject: (id: string) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) onWatch(project.id);
      },
      { threshold: [0.6] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onWatch, project.id]);

  return (
    <article ref={cardRef} className="project-mobile-card">
      <div className="project-mobile-card-media">
        <ProjectCover project={project} />
      </div>
      <div className="project-mobile-card-body">
        <ProjectCopy project={project} watched={watched} />
        <ProjectActions project={project} onSelectProject={onSelectProject} />
      </div>
    </article>
  );
}

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const isDesktop = useDesktopProjects();
  const { watched, markWatched } = useWatchedProjects();

  const stack: ProjectData[] = projects.map((project, index) => ({
    id: project.id,
    title: project.name,
    description: project.description,
    link: project.cover,
    color: PROJECT_ACCENTS[index % PROJECT_ACCENTS.length],
    tagline: project.tagline,
    number: project.number,
    skills: skillsForTags(project.tags),
    sourceUrl: project.github,
    watched: watched.includes(project.id),
    onWatch: () => markWatched(project.id),
    onOpen: () => onSelectProject(project.id),
  }));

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
      </div>

      {isDesktop ? (
        <StackingCards projects={stack} />
      ) : (
        <div className="container-site">
          <div className="project-mobile-grid">
            {projects.map((project) => (
              <MobileProjectCard
                key={project.id}
                project={project}
                watched={watched.includes(project.id)}
                onWatch={markWatched}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
