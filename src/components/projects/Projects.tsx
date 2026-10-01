import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";
import { SectionWrapper } from "@/components/ui/SectionHeading";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const showcaseProjects = projects.filter((project) => ["udyamai", "veltogram", "facedetection-pro", "movie-recommendation"].includes(project.id));

  return (
    <SectionWrapper id="projects" className="projects-showcase overflow-hidden">
      <div className="project-showcase-heading relative mx-auto max-w-4xl pb-8 text-center md:pb-10">
        <div className="project-dash-line absolute left-0 top-5 hidden w-[34%] md:block" aria-hidden="true" />
        <div className="project-diamond absolute right-2 top-0 hidden md:block" aria-hidden="true" />
        <p className="project-eyebrow">Selected projects</p>
        <h2 className="mt-3 text-4xl leading-none md:text-[2.5rem]">Selected Projects</h2>
        <p className="project-subtitle mx-auto mt-4 max-w-2xl text-sm leading-relaxed md:text-base">
          Real products. Real code. Built, shipped, and documented.
        </p>
        <svg className="project-scribble absolute -bottom-3 left-1/2 hidden -translate-x-1/2 md:block" viewBox="0 0 180 24" aria-hidden="true">
          <path d="M4 19c23-15 45 9 67-1 21-10 35-10 56 0 22 11 40-12 89-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="grid gap-9 md:grid-cols-2 md:gap-8">
        {showcaseProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
            className="project-editorial-card group relative flex min-h-[235px] flex-col overflow-hidden"
          >
            <span className="project-number">{project.number}.</span>
            {index === 1 && (
              <svg className="project-wave absolute right-7 top-8" viewBox="0 0 120 28" aria-hidden="true">
                <path d="M4 14c12-19 24 19 36 0s24 19 36 0 24 19 40 0" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            )}
            <h3 className="mt-5 max-w-md text-xl leading-tight sm:text-2xl">{project.name}</h3>
            <p className="project-description mt-2 max-w-xl text-sm leading-relaxed line-clamp-2">{project.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => <span key={tag} className="project-tag">{tag}</span>)}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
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
      <button
        type="button"
        className="project-back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp className="h-7 w-7" />
      </button>
    </SectionWrapper>
  );
}
