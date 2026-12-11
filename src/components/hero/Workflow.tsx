import { useEffect, useId, useRef } from "react";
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
const builds = [
  { name: "ResoAgent", detail: "Document Q&A with citations", logo: "reso" },
  { name: "API to MCP Generator", detail: "OpenAPI operations as tools", logo: "api-to-mcp" },
  { name: "LLM Cost Router", detail: "Semantic cache and model routing", logo: "llm-router" },
];

function Photo({ name }: { name: string }) {
  return <img className="work-process-photo" src={`/media/process/${name}.webp`} alt="" loading="lazy" decoding="async" />;
}

export function Workflow() {
  const section = useRef<HTMLElement>(null);
  const review = useRef<HTMLElement>(null);
  const gradient = useId();

  useEffect(() => {
    const root = section.current;
    const last = review.current;
    if (!root || !last) return;
    if (!("IntersectionObserver" in window)) {
      root.classList.add("work-process-running");
      last.classList.add("work-process-revealed");
      return;
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === root) root.classList.toggle("work-process-running", entry.isIntersecting);
        if (entry.target === last && entry.isIntersecting) {
          last.classList.add("work-process-revealed");
          observer.unobserve(last);
        }
      }
    }, { threshold: 0.15 });
    observer.observe(root);
    observer.observe(last);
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
                  <li key={logo}><img src={`/logos/${logo}.svg`} alt={name} width="26" height="26" loading="lazy" /></li>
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
            <div className="work-process-build">
              <ul className="work-process-build-list">
                {builds.map(({ name, detail, logo }) => (
                  <li key={logo}>
                    <img src={`/logos/${logo}.svg`} alt="" width="22" height="22" loading="lazy" />
                    <div><strong>{name}</strong><p>{detail}</p></div>
                  </li>
                ))}
              </ul>
              <div className="work-process-ship">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
                <div><strong>{workCopy.build.heading}</strong><p>{workCopy.build.detail}</p></div>
              </div>
            </div>
          </div>
        </article>
        <article className="work-process-card" ref={review}>
          <Photo name="verify" />
          <div className="work-process-content">
            <h3>{workCopy.review.title}</h3>
            <dl className="work-process-checks">
              {workCopy.review.checks.map(([label, description]) => (
                <div key={label}><dt>{label}</dt><dd>{description}</dd></div>
              ))}
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
