import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";
import { SectionWrapper } from "@/components/ui/SectionHeading";

const showcaseProjects = [...projects].sort((a, b) =>
  a.number.localeCompare(b.number, undefined, { numeric: true }),
);

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {

  return (
    <SectionWrapper id="projects" className="projects-showcase overflow-hidden">
      <div className="project-showcase-heading relative mx-auto max-w-4xl pb-8 text-center md:pb-10">
        <div className="project-dash-line absolute left-0 top-5 hidden w-[34%] md:block" aria-hidden="true" />
        <div className="project-diamond absolute right-2 top-0 hidden md:block" aria-hidden="true" />
        <h2 className="mt-3 text-4xl leading-none md:text-[2.5rem]">Selected Projects</h2>
        <p className="project-subtitle mx-auto mt-4 max-w-2xl text-sm leading-relaxed md:text-base">
          Real products. Real code. Built, shipped, and documented.
        </p>
        <svg className="project-scribble absolute -bottom-3 left-1/2 hidden -translate-x-1/2 md:block" viewBox="0 0 180 24" aria-hidden="true">
          <path d="M4 19c23-15 45 9 67-1 21-10 35-10 56 0 22 11 40-12 89-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="grid gap-9 md:grid-cols-2 md:gap-8">
        {showcaseProjects.map((project) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="project-editorial-card group flex min-h-0 flex-col overflow-hidden"
          >
            <img src={project.cover} alt={`${project.name} interface`} className="project-cover" decoding="async" />
            <div className="project-card-copy">
            <img src={project.logo} alt="" width="56" height="56" className="project-logo" decoding="async" />
            <span className="project-number">{project.number}.</span>
            <h3 className="mt-5 max-w-md text-xl leading-tight sm:text-2xl">{project.name}</h3>
            <p className="project-description mt-2 max-w-xl text-sm leading-relaxed line-clamp-2">{project.tagline}</p>
            <p className="project-description mt-2 max-w-xl text-sm leading-relaxed line-clamp-3">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => <span key={tag} className="project-tag">{tag}</span>)}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
              <button type="button" onClick={() => onSelectProject(project.id)} className="project-case-link">
                View case study <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`/?project=${project.id}`}
                className="project-github-link"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  onSelectProject(project.id);
                }}
              >
                Open case study
              </a>
              <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`} className="project-github-link">
                <Github className="h-4 w-4" /> GitHub
              </a>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live demo`} className="project-github-link"><ExternalLink className="h-4 w-4" /> Live demo</a>}
            </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
