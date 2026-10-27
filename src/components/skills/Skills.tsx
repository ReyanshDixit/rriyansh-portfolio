import { useEffect, useRef } from "react";
import { skillCategories } from "@/lib/skills";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const iconNames: Record<string, string> = {
  HTML: "html5", CSS: "css", JavaScript: "javascript", TypeScript: "typescript", "Tailwind CSS": "tailwindcss", Motion: "framer",
  React: "react", "Node.js": "nodedotjs", Python: "python", Supabase: "supabase", Firebase: "firebase", MongoDB: "mongodb", SQL: "postgresql",
  Railway: "railway", Render: "render", Netlify: "netlify", Cloudflare: "cloudflare", "VPS / RDP": "linux",
  "Machine Learning": "scikitlearn", "Deep Learning": "pytorch", CNN: "tensorflow", RNN: "keras", NLP: "huggingface", "Computer Vision": "opencv", "Generative AI": "openai", "Recommendation Systems": "python",
};

const iconSources: Record<string, string> = {
  AWS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "Oracle Cloud": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
};

export function Skills() {
  const skills = skillCategories.flatMap((category) => category.skills);
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; scrollLeft: number } | null>(null);
  const marqueeSkills = [...skills, ...skills];

  useEffect(() => {
        const rail = railRef.current;
    if (!rail || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let previousTime = performance.now();
    const move = (time: number) => {
      const elapsed = Math.min(time - previousTime, 48);
      previousTime = time;
      if (!dragRef.current) {
        const loopWidth = rail.scrollWidth / 2;
        if (loopWidth > 0) {
          const card = rail.firstElementChild as HTMLElement | null;
          const gap = Number.parseFloat(getComputedStyle(rail).columnGap || "12") || 12;
          const step = (card?.offsetWidth ?? 164) + gap;
          const pxPerMs = (step * 3.5) / 1000;
          rail.scrollLeft = rail.scrollLeft >= loopWidth
            ? rail.scrollLeft - loopWidth
            : rail.scrollLeft + elapsed * pxPerMs;
=======
            : rail.scrollLeft + elapsed * pxPerMs;
>>>>>>> 24c5b07ee3e797878d9c5e0ea1146f08a2aa740a
        }
      }
      frame = window.requestAnimationFrame(move);
    };
    frame = window.requestAnimationFrame(move);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const beginDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.setPointerCapture(event.pointerId);
    dragRef.current = { x: event.clientX, scrollLeft: rail.scrollLeft };
  };

  const dragRail = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || !railRef.current) return;
    railRef.current.scrollLeft = dragRef.current.scrollLeft - (event.clientX - dragRef.current.x);
  };

  return (
    <SectionWrapper id="skills" className="bg-bg-elevated/30">
      <SectionHeading label="Skills" title="Technologies I work with." subtitle="The tools I use to build, ship and learn." />
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-ink-secondary md:text-base">
        I have proper knowledge of these languages and tools, but I am not at an advanced level.
      </p>
      <div
        ref={railRef}
        className="mt-14 flex touch-pan-y gap-3 overflow-x-hidden pb-4 pr-4 cursor-grab select-none active:cursor-grabbing"
        onPointerDown={beginDrag}
        onPointerMove={dragRail}
        onPointerUp={() => { dragRef.current = null; }}
        onPointerCancel={() => { dragRef.current = null; }}
        onLostPointerCapture={() => { dragRef.current = null; }}
        aria-label="Technology list. Continuously scrolling technology logos."
      >
        {marqueeSkills.map((skill, index) => (
          <div key={`${skill.name}-${index}`} aria-hidden={index >= skills.length} className="group flex min-h-[156px] min-w-[164px] flex-col items-center justify-center gap-4 rounded-2xl border border-line/60 bg-bg-card p-4 text-center shadow-sm transition duration-200 hover:border-ink-primary hover:bg-bg-elevated hover:shadow-md">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-bg-elevated p-2.5">
              <img src={iconSources[skill.name] ?? `https://cdn.simpleicons.org/${iconNames[skill.name] ?? "code"}/000000`} alt={`${skill.name} logo`} loading="lazy" decoding="async" draggable={false} className="skill-icon h-full w-full object-contain" />
            </div>
            <span className="min-h-10 content-center text-sm font-bold leading-tight text-ink-primary">{skill.name}</span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
