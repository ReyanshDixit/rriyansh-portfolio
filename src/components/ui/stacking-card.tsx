import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { ArrowRight, Check } from "lucide-react";
import { motion, useScroll, useTransform, useMotionValueEvent, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export interface ProjectData {
  title: string;
  description: string;
  link: string;
  color: string;
  id?: string;
  tagline?: string;
  number?: string;
  skills?: { name: string; detail: string }[];
  sourceUrl?: string;
  watched?: boolean;
  onWatch?: () => void;
  onOpen?: () => void;
}

interface CardProps {
  i: number;
  title: string;
  description: string;
  url: string;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  tagline?: string;
  number?: string;
  skills?: { name: string; detail: string }[];
  sourceUrl?: string;
  watched?: boolean;
  onWatch?: () => void;
  onOpen?: () => void;
}

export const Card = ({
  i,
  title,
  description,
  url,
  color,
  progress,
  range,
  targetScale,
  tagline,
  number,
  skills = [],
  sourceUrl,
  watched = false,
  onWatch,
  onOpen,
}: CardProps) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(progress, range, [1, targetScale]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.82) onWatch?.();
  });

  return (
    <div ref={container} className="sticky top-0 flex h-screen items-center justify-center">
      <motion.article
        style={{
          scale,
          top: `calc(-4vh + ${i * 22}px)`,
          borderColor: color,
        }}
        className="relative -top-[8%] flex h-[min(560px,76vh)] w-[min(1080px,92%)] origin-top flex-col overflow-hidden rounded-[1.25rem] border border-line bg-bg-card p-6 text-ink-primary shadow-[0_24px_70px_rgb(0_0_0_/_0.18)] md:p-8"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-ui text-label uppercase tracking-[0.14em] text-ink-muted">
            {number ? `Project ${number}` : "Project"}
          </span>
          <motion.span
            animate={{ opacity: watched ? 1 : 0, y: watched ? 0 : 4 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            aria-hidden={!watched}
            className="pointer-events-none inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
          >
            <Check size={12} strokeWidth={2.5} />
            Watched
          </motion.span>
        </div>
        <div className="flex min-h-0 flex-1 gap-8">
          <div className="relative flex w-[42%] min-w-0 flex-col">
            <h3 className="font-display text-[1.7rem] font-bold leading-tight tracking-[-0.03em]">{title}</h3>
            {tagline ? <p className="mt-2 font-body text-sm font-semibold text-accent-dark">{tagline}</p> : null}
            <p className="mt-3 line-clamp-3 font-body text-sm leading-relaxed text-ink-secondary">{description}</p>
            {skills.length > 0 ? (
              <div className="mt-4 min-h-0">
                <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Skills</p>
                <ul className="mt-2 space-y-1.5">
                  {skills.map((skill) => (
                    <li key={skill.name} className="flex items-start gap-2 text-left">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                      <span className="font-body text-[13px] leading-snug text-ink-secondary">
                        <span className="font-semibold text-ink-primary">{skill.name}</span>
                        {" — "}
                        {skill.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              <button type="button" onClick={onOpen} className="project-card-action !mt-0 !w-auto">
                View case study
                <ArrowRight size={16} />
              </button>
              {sourceUrl ? (
                <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="project-source-link !mt-0 !w-auto">
                  Source code
                </a>
              ) : null}
            </div>
          </div>
          <div className="relative h-full min-h-0 w-[58%] overflow-hidden rounded-xl border border-line bg-bg-elevated">
            <motion.div className="h-full w-full" style={{ scale: imageScale, y: imageY }}>
              {url ? (
                <img
                  src={url}
                  alt={`${title} preview`}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 bg-bg-elevated" />
              )}
            </motion.div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

interface ComponentRootProps {
  projects: ProjectData[];
  className?: string;
}

function Component({ projects, className }: ComponentRootProps) {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <ReactLenis root options={{ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 }}>
      <section ref={container} className={cn("relative bg-bg", className)}>
        {projects.map((project, i) => {
          const targetScale = 1 - (projects.length - i) * 0.035;
          const rangeStart = projects.length <= 1 ? 0 : (i / projects.length) * 0.9;
          return (
            <Card
              key={project.id ?? project.title}
              i={i}
              url={project.link}
              title={project.title}
              color={project.color}
              description={project.description}
              progress={scrollYProgress}
              range={[rangeStart, 1]}
              targetScale={targetScale}
              tagline={project.tagline}
              number={project.number}
              skills={project.skills}
              sourceUrl={project.sourceUrl}
              watched={project.watched}
              onWatch={project.onWatch}
              onOpen={project.onOpen}
            />
          );
        })}
      </section>
    </ReactLenis>
  );
}

export default Component;
