import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const featuredProjects = projects.filter((project) => project.featured);

export default function BlockPortfolio9({
  onSelectProject,
}: {
  onSelectProject: (id: string) => void;
}) {
  return (
    <section id="projects" className="projects-showcase relative overflow-hidden">
      <div className="container-site">
        <div className="project-showcase-header">
          <div>
            <span className="project-eyebrow font-ui text-label">Selected work</span>
            <h2 className="project-showcase-title text-h2">Projects I’ve built.</h2>
            <p className="project-subtitle text-body">
              A selection of products, experiments, and ideas brought to life.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <a href="#contact">
              Let’s connect <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        <div className="project-showcase-grid">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`project-editorial-card group ${index % 2 === 0 ? "project-card-wide" : ""}`}
            >
              <div className="project-card-copy">
                <span className="project-card-index font-ui text-label">
                  Project {project.number}
                </span>
                <h3 className="project-card-title">{project.name}</h3>
                <p className="project-description">{project.tagline}</p>
                <span className="project-card-tags" aria-label="Technologies">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </span>
                <button
                  type="button"
                  className="project-card-action"
                  onClick={() => onSelectProject(project.id)}
                  aria-label={`View ${project.name} case study`}
                >
                  View case study <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
              <span className="project-image-wrap">
                <img
                  src={project.cover}
                  alt=""
                  className="project-preview"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
