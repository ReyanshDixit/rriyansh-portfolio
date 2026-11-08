import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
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
  total: number;
  tagline?: string;
  number?: string;
  skills?: { name: string; detail: string }[];
  sourceUrl?: string;
  onOpen?: () => void;
}

function useWideStack() {
  const [wide, setWide] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 900px)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const apply = () => setWide(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return wide;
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
  total,
  tagline,
  skills = [],
  sourceUrl,
  onOpen,
}: CardProps) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const scale = useTransform(progress, range, [1, targetScale]);
  const fadeAt = total <= 1 ? 1 : Math.min((i + 1) / total, 0.99);
  const fadeDone = total <= 1 ? 1 : Math.min((i + 1.85) / total, 0.998);
  const opacity = useTransform(progress, [0, fadeAt, fadeDone], [1, 1, i === total - 1 ? 1 : 0]);

  return (
    <div ref={container} className="project-stack-pin">
      <motion.article
        style={{
          scale,
          opacity,
          top: `calc(var(--stack-nudge) + ${i} * var(--stack-step))`,
        }}
        className="project-stack-card"
      >
        <div className="project-stack-copy">
          <h3 className="project-stack-title">{title}</h3>
          {tagline ? <p className="project-stack-tagline">{tagline}</p> : null}
          <p className="project-stack-desc">{description}</p>
          {skills.length > 0 ? (
            <div className="project-stack-skills">
              <p>Skills</p>
              <ul>
                {skills.map((skill) => (
                  <li key={skill.name}>
                    <span className="project-stack-dot" />
                    <span>
                      <strong>{skill.name}</strong>
                      {" — "}
                      {skill.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="project-stack-actions">
            <button type="button" onClick={onOpen} className="project-card-action">
              View case study
              <ArrowRight size={16} />
            </button>
            {sourceUrl ? (
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="project-source-link">
                Source code
              </a>
            ) : null}
          </div>
        </div>
        <div className="project-stack-media">
          <motion.div className="project-stack-media-motion" style={{ scale: imageScale, y: imageY }}>
            {url ? (
              <img src={url} alt={`${title} preview`} />
            ) : (
              <div className="project-stack-media-empty" />
            )}
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
};

interface ComponentRootProps {
  projects: ProjectData[];
  className?: string;
}

function StackSection({
  projects,
  className,
}: {
  projects: ProjectData[];
  className?: string;
}) {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={container} className={cn("project-stack-scene", className)}>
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
            total={projects.length}
            tagline={project.tagline}
            skills={project.skills}
            sourceUrl={project.sourceUrl}
            onOpen={project.onOpen}
          />
        );
      })}
    </section>
  );
}

function Component({ projects, className }: ComponentRootProps) {
  const wide = useWideStack();
  const scene = <StackSection projects={projects} className={className} />;

  if (!wide) return scene;

  return (
    <ReactLenis root options={{ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 }}>
      {scene}
    </ReactLenis>
  );
}

export default Component;
