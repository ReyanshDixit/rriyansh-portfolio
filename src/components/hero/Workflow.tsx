import { useEffect, useRef } from "react";
import { MessagesSquare, Workflow as Flow, CodeXml, ListChecks } from "lucide-react";

const steps = [
  { title: "Understand the task", text: "I start with the question someone needs answered and the information they have available.", icon: MessagesSquare },
  { title: "Map the flow", text: "I trace the path from input to result, including where data is stored and which steps need an API.", icon: Flow },
  { title: "Build the first version", text: "I connect the interface to the backend and test one complete task with sample inputs.", icon: CodeXml },
  { title: "Check the result", text: "I try missing inputs, slow responses and unexpected results, then refine the feedback people see.", icon: ListChecks },
];

export function Workflow() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const slides = root.querySelectorAll<HTMLElement>(".work-step");
    const staticView = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 520px), (max-width: 639px)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const bounds = root.getBoundingClientRect();
      const travel = Math.max(1, bounds.height - (root.firstElementChild?.clientHeight ?? innerHeight));
      const progress = Math.min(1, Math.max(0, -bounds.top / travel));
      slides.forEach((slide, index) => {
        const offset = staticView.matches ? 0 : progress * slides.length - index;
        const t = Math.min(1, Math.max(0, Math.abs(offset - .5) - .22) / .41);
        const edge = (index === 0 && offset < .5) || (index === slides.length - 1 && offset > .5);
        const amount = staticView.matches || edge ? 0 : t * t * (3 - 2 * t);
        slide.style.setProperty("--tilt", String(offset > .5 ? -amount : amount));
        slide.style.setProperty("--fade", String(amount));
        slide.setAttribute("aria-hidden", String(amount >= .999));
      });
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    staticView.addEventListener("change", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      staticView.removeEventListener("change", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <section id="workflow" ref={section}>
      <div className="work-pin">
        <h2>How I Worked</h2>
        <div className="work-slides">
        {steps.map(({title, text, icon: Icon}) => (
          <div key={title} className="work-step">
            <div><h3>{title}</h3><p>{text}</p></div>
            <div className="work-art"><Icon aria-hidden="true" strokeWidth={1.3} /></div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
