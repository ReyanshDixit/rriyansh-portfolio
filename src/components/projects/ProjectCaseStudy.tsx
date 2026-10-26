import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, CheckCircle2, Lightbulb, Wrench, Layers, AlertCircle, TrendingUp, ArrowLeft } from "lucide-react";
import { type Project } from "@/lib/projects";
import { PERSONAL } from "@/lib/constants";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const sections = [
  { key: "problem", icon: AlertCircle, title: "Problem" },
  { key: "solution", icon: Lightbulb, title: "Solution" },
  { key: "features", icon: CheckCircle2, title: "Key Features" },
  { key: "tech", icon: Wrench, title: "Technology" },
  { key: "architecture", icon: Layers, title: "Architecture" },
  { key: "development", icon: Code2Icon, title: "Development" },
  { key: "challenges", icon: AlertCircle, title: "Challenges" },
  { key: "result", icon: TrendingUp, title: "Result" },
] as const;

function Code2Icon({ className }: { className?: string }) {
  return <span className={className}>{"</>"}</span>;
}

export function ProjectCaseStudy({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] overflow-y-auto"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-screen flex items-start justify-center p-4 md:p-8"
          >
            <div className="relative w-full max-w-4xl glass-strong rounded-3xl border border-line/50 overflow-hidden my-8">
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-8 py-5 glass-strong border-b border-line/40">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-ink-secondary hover:text-ink-primary hover:bg-bg-elevated transition-colors shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <img src={project.logo} alt="" className="project-logo project-logo-case" />
                  <span className="text-xs font-mono font-semibold text-ink-muted tracking-wider shrink-0">
                    {project.number}
                  </span>
                  <h2 className="text-lg md:text-xl font-bold text-ink-primary truncate">
                    {project.name}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close case study"
                  className="flex items-center justify-center w-10 h-10 rounded-lg text-ink-secondary hover:text-ink-primary hover:bg-bg-elevated transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <img src={project.cover} alt={`${project.name} starting interface`} className="project-cover project-cover-case" />

              <div className="px-6 md:px-8 py-8 space-y-8">
                <div>
                  <p className="text-base md:text-lg text-ink-secondary leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.languages.length > 0 && (
                  <div>
                    <div className="flex h-2 rounded-full overflow-hidden bg-line/30">
                      {project.languages.map((lang) => (
                        <div
                          key={lang.name}
                          className="h-full"
                          style={{ width: `${lang.pct}%`, backgroundColor: "rgb(var(--text-primary))" }}
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-4 mt-3">
                      {project.languages.map((lang) => (
                        <span key={lang.name} className="text-xs text-ink-muted flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-ink-primary" />
                          {lang.name} {lang.pct}%
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {sections.map((section) => {
                  const content = project.caseStudy[section.key as keyof typeof project.caseStudy];
                  if (!content) return null;

                  const isList = Array.isArray(content);

                  return (
                    <CaseStudySection key={section.key} icon={section.icon} title={section.title}>
                      {isList ? (
                        <ul className="space-y-2">
                          {(content as string[]).map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm md:text-base text-ink-secondary leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent/60 mt-2 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
                          {content as string}
                        </p>
                      )}
                    </CaseStudySection>
                  );
                })}

                <div className="flex flex-wrap gap-3 pt-6 border-t border-line/40">
                  <LiquidButton
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="lg"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </LiquidButton>
                  {project.liveUrl && (
                    <LiquidButton
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="lg"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </LiquidButton>
                  )}
                  <LiquidButton
                    href={`mailto:${PERSONAL.email}`}
                    size="lg"
                  >
                    Ask about this project
                  </LiquidButton>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CaseStudySection({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-2.5 mb-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 text-accent text-xs font-bold">
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="text-base font-semibold text-ink-primary">{title}</h3>
      </div>
      <div className="pl-11">{children}</div>
    </motion.div>
  );
}
