import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";
import { SectionWrapper } from "@/components/ui/SectionHeading";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  return (
    <SectionWrapper id="projects" className="projects-showcase overflow-hidden">
      <div className="project-showcase-heading relative mx-auto max-w-5xl pb-14 text-center md:pb-20">
        <div className="project-dash-line absolute left-0 top-5 hidden w-[34%] md:block" aria-hidden="true" />
        <div className="project-diamond absolute right-2 top-0 hidden md:block" aria-hidden="true" />
        <p className="project-eyebrow">Selected projects</p>
        <h2 className="mt-4 text-4xl leading-[0.95] sm:text-5xl md:text-7xl">Actual things I built.</h2>
        <p className="project-subtitle mx-auto mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
          Real products. Real code. Built, shipped, and documented.
        </p>
        <svg className="project-scribble absolute -bottom-2 left-1/2 hidden -translate-x-1/2 md:block" viewBox="0 0 220 32" aria-hidden="true">
          <path d="M4 19c23-15 45 9 67-1 21-10 35-10 56 0 22 11 40-12 89-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-10">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
            className="project-editorial-card group relative flex min-h-[320px] flex-col overflow-hidden rounded-[2rem] p-7 sm:p-9 lg:even:mt-14"
          >
            <span className="project-number">{project.number}.</span>
            {index === 1 && (
              <svg className="project-wave absolute right-7 top-8" viewBox="0 0 120 28" aria-hidden="true">
                <path d="M4 14c12-19 24 19 36 0s24 19 36 0 24 19 40 0" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            )}
            <h3 className="mt-8 max-w-md text-2xl leading-tight sm:text-3xl">{project.name}</h3>
            <p className="project-description mt-4 max-w-xl text-base leading-relaxed sm:text-lg">{project.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.slice(0, 4).map((tag) => <span key={tag} className="project-tag">{tag}</span>)}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
              <button type="button" onClick={() => onSelectProject(project.id)} className="project-case-link">
                View case study <ArrowUpRight className="h-4 w-4" />
              </button>
              <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`} className="project-github-link">
                <Github className="h-4 w-4" /> GitHub
              </a>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live demo`} className="project-github-link"><ExternalLink className="h-4 w-4" /> Live demo</a>}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
