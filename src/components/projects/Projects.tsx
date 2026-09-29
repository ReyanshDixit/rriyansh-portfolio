import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { ShinyBordersButton } from "@/components/ui/shiny-borders-button";
import { cn } from "@/lib/utils";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = projects[activeIndex];
  const showProject = (index: number) => setActiveIndex((index + projects.length) % projects.length);

  return (
    <SectionWrapper id="projects">
      <SectionHeading
        label="Projects"
        title="Real code, deployed and documented."
        subtitle="Every project here is public on GitHub with actual implementations — not placeholders or tutorial copies."
      />

      <div className="mt-12 overflow-hidden cursor-grab active:cursor-grabbing" aria-label="Projects. Drag or swipe to browse.">
        <motion.div key={current.id} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.08} onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 48) showProject(activeIndex + (info.offset.x < 0 ? 1 : -1)); }} initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>
          <ProjectCard project={current} onSelect={() => onSelectProject(current.id)} />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: () => void;
}) {
  return (
    <motion.article
      initial={false}
      className={cn(
        "group relative p-6 md:p-7 rounded-2xl glass border border-line/40",
        "hover:border-accent/30 transition-all duration-300",
        "flex min-h-[360px] flex-col md:min-h-[390px]"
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
          className="flex items-center justify-center w-9 h-9 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-bg-elevated transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
              className="flex items-center justify-center w-9 h-9 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-bg-elevated transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-ink-primary mb-2 group-hover:text-ink-primary transition-colors">
        {project.name}
      </h3>
      <p className="text-sm md:text-base text-ink-secondary leading-relaxed mb-4">
        {project.tagline}
      </p>

      <div className="flex flex-wrap gap-2 mb-5 mt-auto">
        {project.tags.slice(0, 6).map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium px-2.5 py-1 rounded-md bg-bg-elevated border border-line/40 text-ink-secondary"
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
              style={{ width: `${lang.pct}%`, backgroundColor: "rgb(var(--text-primary))" }}
              title={`${lang.name} ${lang.pct}%`}
            />
          ))}
        </div>
      )}

      <ShinyBordersButton onClick={onSelect} className="self-start text-xs">
        View Case Study
        <ArrowUpRight className="w-4 h-4" />
      </ShinyBordersButton>
    </motion.article>
  );
}
