import { useEffect, useState } from "react";
import "./project-demo.css";

export type DemoKind = "junit" | "motion";
const seconds = 12;
const fps = 60;
const lastFrame = seconds * fps - 1;
const progress = (value: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (value - start) / (end - start)));

// These are the changed test identities in examples/{baseline,current}.xml.
// The coupon retry is part of the same test, not a second regression.
const checkout = [
  ["rejects_expired_coupon", "Pass", "Fail + pass", "New failure"],
  ["handles_timeout", "Fail", "Fail", "Known"],
  ["restores_cart", "Fail", "Pass", "Fixed"],
  ["exports_receipt", "Pass", "Absent", "Missing"],
  ["validates_currency", "Absent", "Pass", "Added"],
];

function CheckoutReport({ time }: { time: number }) {
  const complete = time >= 8;
  return <div className="demo-report">
    <div className="demo-toolbar">
      <span>checkout.xml</span>
      <span>{complete ? "CI gate failed · exit 1" : "Comparing reports"}</span>
    </div>
    <div className="demo-report-inner">
      <div className="demo-lead">{complete ? "One new regression" : "Two failures in each run"}</div>
      <div className="demo-line demo-labels">
        <span>Test case</span><span>Base</span><span>Head</span><span>Change</span>
      </div>
      {checkout.map(([name, base, head, result], i) => {
        const reveal = progress(time, 1 + i * 1.34, 1.6 + i * 1.34);
        return <div key={name} className="demo-line" data-match={reveal === 1 ? "ready" : "pending"}>
          <span>{name}</span><span>{base}</span>
          <span style={{ opacity: reveal }}>{head}</span>
          <span style={{ opacity: reveal, transform: `translateY(${(1 - reveal) * 6}px)` }}>{result}</span>
        </div>;
      })}
      <div className="demo-note">{complete ? "The coupon test failed before its passing retry." : "Matching test names across baseline and current XML"}</div>
    </div>
  </div>;
}

function SceneEditor({ time, frame }: { time: number; frame: number }) {
  const draw = progress(time, 2, 5);
  const open = progress(time, 4.6, 5.6);
  const render = progress(time, 8.25, 11.2);
  const phase = time < 2 ? "Compose" : time < 8.25 ? "Preview" : time < 11.2 ? "Export MP4" : "MP4 ready";
  return <div className="demo-editor">
    <div className="demo-toolbar"><span>MCP API Bridge</span><span>1280 × 720 · 60 fps</span></div>
    <div className="demo-canvas">
      <div className="demo-bridge">
        <div className="demo-object" style={{ transform: `translateY(${10 * (1 - progress(time, 0, 1))}px)` }}>
          <span>{"{ }"}</span>OpenAPI
        </div>
        <svg viewBox="0 0 200 82" fill="none" strokeWidth="2">
          {[-1,0,1].map(k => <g key={k}>
            <path d={`M0 ${41 + 31*k} C90 ${41 + 31*k} 110 41 200 41`} stroke="#2c3c51" />
            <path d={`M0 ${41 + 31*k} C90 ${41 + 31*k} 110 41 200 41`} stroke="#d2e7ff" pathLength="1"
              strokeDasharray="1" strokeDashoffset={1 - draw} />
            <circle r="4" fill="#fff" cx={draw * 200} cy={41 + 31*k*(1 - draw*draw*(3-2*draw))} opacity={draw > 0 && draw < 1 ? 1 : 0} />
          </g>)}
        </svg>
        <div className="demo-object" style={{ opacity: .4 + .6*open, transform: `scale(${.9 + .1*open})` }}>
          <span>↗</span>MCP tool
        </div>
      </div>
      <div className="demo-render" style={{ transform: `scaleX(${render})` }} />
    </div>
    <div className="demo-timeline">
      <div className="demo-strip"><span>{phase}</span><span>Frame {String(frame + 1).padStart(3, "0")} / 720</span></div>
      <div className="demo-tracks"><div>Scene</div><div>Connectors</div><div>Labels</div>
        <i style={{ left: `${frame / lastFrame * 100}%` }} />
      </div>
    </div>
  </div>;
}

// A single clock drives the visuals and the scrubber. Only mounted in the open dialog.
export function ProjectDemo({ kind }: { kind: DemoKind }) {
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [frame, setFrame] = useState(() => playing ? 0 : lastFrame);
  const time = frame / fps;
  useEffect(() => {
    if (!playing) return;
    let request = 0;
    let previous = performance.now();
    let fraction = 0;
    function tick(now: number) {
      fraction += Math.min(100, now - previous) * fps / 1000;
      previous = now;
      const count = Math.floor(fraction);
      if (count > 0) {
        fraction -= count;
        setFrame(value => (value + count) % (lastFrame + 1));
      }
      request = requestAnimationFrame(tick);
    }
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [playing]);

  return <div className="project-demo">
    <div role="img" aria-label={kind === "junit"
      ? "Checkout example. One new coupon failure blocks CI despite a passing retry. One failure is known, one is fixed, one test is missing and one was added."
      : "MotionWeb illustration. A timeline animates the OpenAPI to MCP scene before export as a twelve-second MP4."}>
      <div aria-hidden="true">
        {kind === "junit" ? <CheckoutReport time={time} /> : <SceneEditor time={time} frame={frame} />}
      </div>
    </div>
    <div className="demo-controls">
      <button type="button" onClick={() => setPlaying(value => !value)}>{playing ? "Pause" : "Play"}</button>
      <input type="range" aria-label="Preview timeline" min={0} max={lastFrame} value={frame}
        aria-valuetext={`${time.toFixed(1)} seconds of ${seconds}`}
        onChange={event => { setPlaying(false); setFrame(event.currentTarget.valueAsNumber); }} />
      <span aria-hidden="true">{time.toFixed(1)} / {seconds}s</span>
    </div>
  </div>;
}
