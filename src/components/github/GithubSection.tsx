import { motion } from "framer-motion";
import { Github, ExternalLink, Code2, Brain, Cloud, Sparkles } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { projects } from "@/lib/projects";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { highlights } from "@/lib/journey";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Brain,
  Cloud,
  Github,
};

export function GithubSection() {
  return (
    <SectionWrapper id="github">
      <SectionHeading
        label="Open Source"
        title="Everything is public."
        subtitle="All projects are open on GitHub with documented code, real implementations, and clean structure."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 p-6 md:p-8 rounded-2xl glass border border-line/40 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-5">
          <img
            src={PERSONAL.githubAvatar}
            alt="GitHub avatar"
            className="w-16 h-16 rounded-full border-2 border-line-light"
            loading="lazy"
          />
          <div>
            <h3 className="text-xl font-bold text-white">{PERSONAL.githubUsername}</h3>
            <p className="text-sm text-ink-secondary">Building in public — real code, real projects.</p>
          </div>
        </div>
        <LiquidButton
          href={PERSONAL.github}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
        >
          <Github className="w-4 h-4" />
          Visit GitHub Profile
          <ExternalLink className="w-3.5 h-3.5" />
        </LiquidButton>
      </motion.div>

      <div className="mt-16">
        <h3 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-6 text-center">
          Developer Highlights
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="p-5 rounded-2xl glass border border-line/40 hover:border-accent/20 transition-colors"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 text-accent mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white mb-2">{item.title}</h4>
                <p className="text-xs text-ink-secondary leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-6 text-center">
          Selected Repositories
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group p-5 rounded-2xl glass border border-line/40 hover:border-accent/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <Github className="w-4 h-4 text-ink-muted" />
                <ExternalLink className="w-3.5 h-3.5 text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-accent transition-colors mb-1">
                {project.name}
              </h4>
              <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
                {project.tagline}
              </p>
              {project.languages.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.languages.slice(0, 3).map((lang) => (
                    <span key={lang.name} className="text-[10px] text-ink-muted flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                      {lang.name}
                    </span>
                  ))}
                </div>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
