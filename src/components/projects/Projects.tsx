import { useEffect, useState } from "react";
import { projects, type Project } from "@/lib/projects";
import { SkeletonProjectCard } from "@/components/ui/SkeletonLoader";
import StackingCards, { type ProjectData } from "@/components/ui/stacking-card";
import { PROJECT_ACCENTS, skillsForTags } from "@/lib/project-skills";
import { PERSONAL } from "@/lib/constants";
import { LinkedInLogo } from "@/components/ui/LinkedInLogo";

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

function ProjectCopy({ project }: { project: Project }) {
  const skills = skillsForTags(project.tags);

  return (
    <>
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
  onSelectProject,
}: {
  project: Project;
  onSelectProject: (id: string) => void;
}) {
  return (
    <article className="project-mobile-card">
      <div className="project-mobile-card-media">
        <ProjectCover project={project} />
      </div>
      <div className="project-mobile-card-body">
        <ProjectCopy project={project} />
        <ProjectActions project={project} onSelectProject={onSelectProject} />
      </div>
    </article>
  );
}

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const isDesktop = useDesktopProjects();

  const stack: ProjectData[] = projects.map((project, index) => ({
    id: project.id,
    title: project.name,
    description: project.description,
    link: project.cover,
    color: PROJECT_ACCENTS[index % PROJECT_ACCENTS.length],
    tagline: project.tagline,
    skills: skillsForTags(project.tags),
    sourceUrl: project.github,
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
          <a
            className="project-linkedin"
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInLogo className="h-6 w-6" />
          </a>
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
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
