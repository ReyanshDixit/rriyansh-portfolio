import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const showcaseProjects = projects;

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, (val) => val * -0.1);
  const rotateY = useTransform(x, (val) => val * 0.1);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(((e.clientX - centerX) / rect.width) * 10);
    y.set(((e.clientY - centerY) / rect.height) * 10);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onMouseEnter={() => {}}
      style={{ rotateX, rotateY }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-24px" }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      whileHover={{ y: -6, transition: { type: "spring", damping: 18, stiffness: 200 } }}
    >
      {children}
    </motion.div>
  );
}

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {

  return (
    <SectionWrapper id="projects" className="projects-showcase overflow-hidden">
      <SectionHeading
        label="A few things I’ve made"
        title="Selected projects."
        subtitle="Real products, real code, and plenty of details worth exploring."
        className="project-showcase-heading pb-8 md:pb-10"
      />

      <div className="grid gap-9 md:grid-cols-2 md:gap-8">
        {showcaseProjects.map((project) => (
          <TiltCard
            key={project.id}
            className="project-editorial-card group flex min-h-0 flex-col overflow-hidden"
          >
            <img src={project.cover} alt={`${project.name} interface`} className="project-cover" decoding="async" />
            <div className="project-card-copy">
            <img src={project.logo} alt="" width="56" height="56" className="project-logo" decoding="async" />
            <h3 className="mt-5 max-w-md text-card-title">{project.name}</h3>
            <p className="project-description mt-2 max-w-xl text-body line-clamp-2">{project.tagline}</p>
            <p className="project-description mt-2 max-w-xl text-body line-clamp-3">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => <span key={tag} className="project-tag font-ui text-xs font-medium">{tag}</span>)}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
              <button type="button" onClick={() => onSelectProject(project.id)} className="project-case-link group text-btn">
                View case study <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href={`/?project=${project.id}`}
                className="project-github-link text-btn"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  onSelectProject(project.id);
                }}
              >
                Open case study
              </a>
                <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`} className="project-github-link text-btn">
                <Github className="h-4 w-4" /> GitHub
              </a>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live demo`} className="project-github-link text-btn"><ExternalLink className="h-4 w-4" /> Live demo</a>}
            </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
