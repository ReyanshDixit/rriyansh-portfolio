import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { cn } from "@/lib/utils";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        label="Projects"
        title="Real code, deployed and documented."
        subtitle="Every project here is public on GitHub with actual implementations — not placeholders or tutorial copies."
      />

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onSelect={() => onSelectProject(project.id)}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: () => void;
}) {
  const isLarge = project.featured && index < 2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative p-6 md:p-7 rounded-2xl glass border border-line/40",
        "hover:border-accent/30 transition-all duration-300",
        "flex flex-col",
        isLarge && "md:col-span-2"
      )}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-semibold text-ink-muted tracking-wider">
            {project.number}
          </span>
          {project.featured && (
            <span className="text-xs font-medium text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full">
              Featured
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} on GitHub`}
            className="flex items-center justify-center w-9 h-9 rounded-lg text-ink-muted hover:text-white hover:bg-white/5 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
              className="flex items-center justify-center w-9 h-9 rounded-lg text-ink-muted hover:text-white hover:bg-white/5 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
        {project.name}
      </h3>
      <p className="text-sm md:text-base text-ink-secondary leading-relaxed mb-4">
        {project.tagline}
      </p>

      <div className="flex flex-wrap gap-2 mb-5 mt-auto">
        {project.tags.slice(0, isLarge ? 6 : 4).map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 border border-line/40 text-ink-secondary"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.languages.length > 0 && (
        <div className="flex h-1.5 rounded-full overflow-hidden mb-5 bg-line/30">
          {project.languages.map((lang) => (
            <div
              key={lang.name}
              className="h-full transition-all duration-500"
              style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
              title={`${lang.name} ${lang.pct}%`}
            />
          ))}
        </div>
      )}

      <LiquidButton onClick={onSelect} size="sm" className="self-start">
        View Case Study
        <ArrowUpRight className="w-4 h-4" />
      </LiquidButton>
    </motion.article>
  );
}
