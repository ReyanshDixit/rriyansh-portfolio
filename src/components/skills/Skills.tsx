import { useEffect, useRef, useState } from "react";
import { skillCategories } from "@/lib/skills";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const iconNames: Record<string, string> = {
  HTML: "html5", CSS: "css", JavaScript: "javascript", TypeScript: "typescript", "Tailwind CSS": "tailwindcss", Motion: "framer",
  React: "react", "Node.js": "nodedotjs", Python: "python", Supabase: "supabase", Firebase: "firebase", MongoDB: "mongodb", SQL: "postgresql",
  AWS: "amazonaws", Railway: "railway", Render: "render", Netlify: "netlify", Cloudflare: "cloudflare", "Oracle Cloud": "oracle", "VPS / RDP": "linux",
  "Machine Learning": "scikitlearn", "Deep Learning": "pytorch", CNN: "tensorflow", RNN: "keras", NLP: "huggingface", "Computer Vision": "opencv", "Generative AI": "openai", "Recommendation Systems": "python",
};

export function Skills() {
  const skills = skillCategories.flatMap((category) => category.skills);
  const railRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<{ x: number; scrollLeft: number } | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      const next = rail.scrollLeft + 177;
      rail.scrollTo({ left: next >= maxScroll - 8 ? 0 : next, behavior: "smooth" });
    }, 2600);

    return () => window.clearInterval(interval);
  }, [paused]);

  const beginDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.setPointerCapture(event.pointerId);
    setPaused(true);
    setDrag({ x: event.clientX, scrollLeft: rail.scrollLeft });
  };

  const dragRail = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag || !railRef.current) return;
    railRef.current.scrollLeft = drag.scrollLeft - (event.clientX - drag.x);
  };

  return (
    <SectionWrapper id="skills" className="bg-bg-elevated/30">
      <SectionHeading label="Skills" title="Technologies I work with." subtitle="The tools I use to build, ship and learn." />
      <div
        ref={railRef}
        className="mt-14 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 pr-4 cursor-grab select-none active:cursor-grabbing"
        onPointerDown={beginDrag}
        onPointerMove={dragRail}
        onPointerUp={() => { setDrag(null); setPaused(false); }}
        onPointerCancel={() => { setDrag(null); setPaused(false); }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-label="Technology list. Drag or swipe to explore."
      >
        {skills.map((skill) => (
          <div key={skill.name} className="group flex min-h-[156px] min-w-[164px] snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-line/60 bg-bg-card p-4 text-center shadow-sm transition duration-200 hover:border-ink-primary hover:bg-bg-elevated hover:shadow-md">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-bg-elevated p-2.5">
              <img src={`https://cdn.simpleicons.org/${iconNames[skill.name] ?? "code"}/000000`} alt={`${skill.name} logo`} loading="lazy" decoding="async" draggable={false} className="skill-icon h-full w-full object-contain" />
            </div>
            <span className="min-h-10 content-center text-sm font-bold leading-tight text-ink-primary">{skill.name}</span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
