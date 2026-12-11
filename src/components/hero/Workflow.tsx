import { useEffect, useId, useRef, useState } from "react";
import { workCopy } from "@/data/workflow";
import "./how-i-work.css";

const stack = [
  ["Python", "python"], ["FastAPI", "fastapi"], ["OpenAI", "openai"], ["React", "react"],
];
const paths = [
  "M 30 2 C 30 39, 120 27, 120 74",
  "M 90 2 C 90 35, 120 31, 120 74",
  "M 150 2 C 150 35, 120 31, 120 74",
  "M 210 2 C 210 39, 120 27, 120 74",
];
const pipelinePaths = [
  "M 16 29 H 61 L 80 13 H 144",
  "M 16 29 H 144",
  "M 16 29 H 61 L 80 45 H 144",
];
const routePaths = ["M 16 29 H 44 L 65 12 H 105 L 126 29 H 153", "M 16 29 H 44 L 65 46 H 105 L 126 29 H 153"];

function MotionTrace({ paths: tracks, selected }: { paths: string[]; selected: number }) {
  return (
    <svg className="work-process-trace" viewBox="0 0 170 58" aria-hidden="true">
      {tracks.map(d => <path className="work-process-track" key={d} d={d} />)}
      <path className="work-process-trace-active" key={selected} pathLength="100" d={tracks[selected]} />
      <path className="work-process-trace-signal" pathLength="100" d={tracks[selected]} />
    </svg>
  );
}

function ProcessMode({ options, selected, select, label }: {
  options: readonly { label: string }[];
  selected: number;
  select: (index: number) => void;
  label: string;
}) {
  return (
    <div className="work-process-options" role="group" aria-label={label}>
      {options.map(({ label: text }, index) => (
        <button type="button" aria-pressed={selected === index} key={text} onClick={() => select(index)}>{text}</button>
      ))}
    </div>
  );
}

function Photo({ name }: { name: string }) {
  return <img className="work-process-photo" src={`/media/process/${name}.webp`} alt="" loading="lazy" decoding="async" />;
}

export function Workflow() {
  const section = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [route, setRoute] = useState(0);
  const step = workCopy.build.steps[stage];
  const mode = workCopy.resilience.modes[route];
  const gradient = useId();

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    if (!("IntersectionObserver" in window)) {
      root.classList.add("work-process-running");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      root.classList.toggle("work-process-running", entry.isIntersecting);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="work-process" id="how-i-work" aria-labelledby="work-process-title" ref={section}>
      <h2 id="work-process-title">How I Work</h2>
      <div className="work-process-grid">
        <article className="work-process-card">
          <Photo name="architecture" />
          <div className="work-process-content">
            <h3>{workCopy.architecture.title}</h3>
            <div className="work-process-architecture">
              <ul className="work-process-logos" aria-label="Architecture tools">
                {stack.map(([name, logo]) => (
                  <li key={logo}>
                    <span className={`work-process-brand work-process-brand-${logo}`} aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
              <svg className="work-process-conduit" viewBox="0 0 240 76" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
                    <stop stopColor="#b6aabd" stopOpacity=".25" />
                    <stop offset="1" stopColor="#f0e6f3" />
                  </linearGradient>
                </defs>
                {paths.map(d => <path key={d} d={d} className="work-process-track" vectorEffect="non-scaling-stroke" />)}
                {paths.map((d, i) => (
                  <path key={d} d={d} className="work-process-pulse" pathLength="100" stroke={`url(#${gradient})`}
                    style={{ animationDelay: `${i * -0.42}s` }} vectorEffect="non-scaling-stroke" />
                ))}
              </svg>
              <div className="work-process-hub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m12 3-9 4.5 9 4.5 9-4.5-9-4.5ZM3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" />
                </svg>
                <strong>{workCopy.architecture.heading}</strong>
                <p>{workCopy.architecture.detail}</p>
              </div>
            </div>
          </div>
        </article>
        <article className="work-process-card">
          <Photo name="build" />
          <div className="work-process-content">
            <h3>{workCopy.build.title}</h3>
            <div className="work-process-demo">
              <ProcessMode options={workCopy.build.steps} selected={stage} select={setStage} label="Release workflow" />
              <MotionTrace paths={pipelinePaths} selected={stage} />
              <div className="work-process-state" role="status">
                <strong>{step.title}</strong>
                <p>{step.detail}</p>
              </div>
            </div>
          </div>
        </article>
        <article className="work-process-card">
          <Photo name="verify" />
          <div className="work-process-content">
            <h3>{workCopy.resilience.title}</h3>
            <div className="work-process-demo">
              <ProcessMode options={workCopy.resilience.modes} selected={route} select={setRoute} label="Simulated request outcome" />
              <MotionTrace paths={routePaths} selected={route} />
              <div className="work-process-state" role="status">
                <strong>{mode.title}</strong>
                <p>{mode.detail}</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
