import { projects } from "@/lib/projects";
import StackingCards, { type ProjectData } from "@/components/ui/stacking-card";
import { PROJECT_ACCENTS, skillsForTags } from "@/lib/project-skills";
import { PERSONAL } from "@/lib/constants";
import { LinkedInLogo } from "@/components/ui/LinkedInLogo";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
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

      <StackingCards projects={stack} />
    </section>
  );
}
