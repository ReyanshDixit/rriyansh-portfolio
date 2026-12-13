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

const releaseSteps = workCopy.build.steps;
const releaseStepMs = 2400;

function useCardLoop(count: number, interval: number) {
  const card = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [keyboardActive, setKeyboardActive] = useState(false);
  const playing = visible && pageVisible && !keyboardActive && !reduced;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(motion.matches);
    const updatePage = () => setPageVisible(!document.hidden);
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updatePage);
    const node = card.current;
    let observer: IntersectionObserver | undefined;
    if (node && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.35), { threshold: 0.35 });
      observer.observe(node);
    } else {
      setVisible(true);
    }
    return () => {
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updatePage);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const transition = window.setTimeout(() => setStage((stage + 1) % count), interval);
    return () => window.clearTimeout(transition);
  }, [playing, stage, count, interval]);

  return {
    stage, setStage, playing,
    handlers: {
      ref: card,
      onFocus: (event: React.FocusEvent<HTMLElement>) => setKeyboardActive(event.target.matches(":focus-visible")),
      onBlur: (event: React.FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardActive(false);
      },
    },
  };
}

function ReleaseTimeline() {
  const { stage, setStage, playing, handlers } = useCardLoop(releaseSteps.length, releaseStepMs);

  return (
    <article className="work-process-card work-release" {...handlers} data-playing={playing}>
      <div className="work-process-content">
        <h3>{workCopy.build.title}</h3>
        <div className="work-release-demo">
          <ol className="work-release-line" aria-label="Release workflow">
            {releaseSteps.map(({ label }, index) => (
              <li key={label} data-step={stage === index ? "active" : stage > index ? "complete" : "waiting"}>
                <button type="button" onClick={() => setStage(index)} aria-pressed={stage === index}>
                  <span className="work-release-mark" aria-hidden="true">
                    {index <= stage ? (
                      <svg className="work-release-check" viewBox="0 0 16 16" fill="none">
                        <path d="m3.5 8 3 3 6-6" pathLength="1" />
                      </svg>
                    ) : <span />}
                  </span>
                  {label}
                </button>
              </li>
            ))}
          </ol>
          <div className="work-release-detail" aria-live={playing ? "off" : "polite"}>
            {releaseSteps.map(({ label, title, detail }, index) => (
              <div key={label} aria-hidden={stage !== index} data-active={stage === index}>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function FailureDemo() {
  const modes = workCopy.resilience.modes;
  const { stage: route, setStage: setRoute, playing, handlers } = useCardLoop(modes.length, 3200);
  return (
    <article className="work-process-card work-failure" {...handlers} data-playing={playing}>
      <Photo name="verify" />
      <div className="work-process-content">
        <h3>{workCopy.resilience.title}</h3>
        <div className="work-process-demo">
          <ProcessMode options={modes} selected={route} select={setRoute} label="Simulated request outcome" />
          <MotionTrace paths={routePaths} selected={route} />
          <div className="work-process-state" role="status" aria-live={playing ? "off" : "polite"}>
            <strong>{modes[route].title}</strong>
            <p>{modes[route].detail}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Workflow() {
  const section = useRef<HTMLElement>(null);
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
        <ReleaseTimeline />
        <FailureDemo />
      </div>
    </section>
  );
}
