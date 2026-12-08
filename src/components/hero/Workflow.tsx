import { useEffect, useRef, useState } from "react";
import { MessagesSquare, Workflow as Flow, CodeXml, ListChecks } from "lucide-react";

const steps = [
  { title: "Understand the task", text: "I start with the question someone needs answered and the information they have available.", icon: MessagesSquare },
  { title: "Map the flow", text: "I trace the path from input to result, including where data is stored and which steps need an API.", icon: Flow },
  { title: "Build the first version", text: "I connect the interface to the backend and test one complete task with sample inputs.", icon: CodeXml },
  { title: "Check the result", text: "I try missing inputs, slow responses and unexpected results, then refine the feedback people see.", icon: ListChecks },
];

export function Workflow() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const update = () => {
      const bounds = section.current?.getBoundingClientRect();
      if (!bounds) return;
      const distance = Math.max(1, bounds.height - (section.current?.firstElementChild?.clientHeight ?? window.innerHeight));
      setActive(Math.max(0, Math.min(steps.length - 1, Math.floor(-bounds.top / distance * steps.length))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <section id="workflow" ref={section}>
      <div className="work-pin">
        <h2>How I Worked</h2>
        <div className="work-slides">
        {steps.map(({title, text, icon: Icon}, index) => (
          <div key={title} className="work-step" data-active={active === index}>
            <div><h3>{title}</h3><p>{text}</p></div>
            <div className="work-art"><Icon aria-hidden="true" strokeWidth={1.3} /></div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
