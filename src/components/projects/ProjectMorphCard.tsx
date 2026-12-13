import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./project-morph.css";

// The supplied reading card's critically damped, reversible spring.
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (x: number) => { const t = clamp01(x); return t * t * (3 - 2 * t); };
const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k);
function springStep(x: number, v: number, target: number, omega: number, dt: number) {
  const d = x - target, c = v + omega * d, e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}
type Box = { x: number; y: number; w: number; h: number; size: number };
type Pair = [Box, Box];
const previewLabel = "View Preview";

export function ProjectMorphCard({ title, logo, offset, paused, onPreview }: {
  title: string; logo: string; offset: number; paused: boolean;
  onPreview: (button: HTMLButtonElement) => void;
}) {
  const card = useRef<HTMLElement>(null);
  const ghostA = useRef<HTMLDivElement>(null);
  const ghostB = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const job = useRef<((open: boolean) => void) | undefined>(undefined);
  const [inView, setInView] = useState(false);
  const [automatic, setAutomatic] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const open = hovered || focused || tapped || automatic;

  useLayoutEffect(() => {
    const host = card.current, A = ghostA.current, B = ghostB.current, L = live.current;
    if (!host || !A || !B || !L) return;
    const frame = L.querySelector<HTMLElement>(".pm-frame")!;
    const label = L.querySelector<HTMLElement>(".pm-live-title")!;
    const button = L.querySelector<HTMLButtonElement>(".pm-action")!;
    let pairs: [Pair, Pair, Pair] | undefined;
    let x = 0, v = 0, goal = 0, last = 0, raf = 0;
    const mix = (p: Pair, t: number): Box => ({
      x: lerp(p[0].x,p[1].x,t), y: lerp(p[0].y,p[1].y,t),
      w: lerp(p[0].w,p[1].w,t), h: lerp(p[0].h,p[1].h,t),
      size: lerp(p[0].size,p[1].size,t),
    });
    const place = (el: HTMLElement, b: Box) => {
      el.style.transform = `translate3d(${b.x}px,${b.y}px,0)`;
      el.style.width = `${b.w}px`;
      el.style.height = `${b.h}px`;
      el.style.fontSize = `${b.size}px`;
    };
    const ink = (el: HTMLElement, b: Box, edge: number) => {
      const cut = Math.max(0, Math.min(b.h, edge - b.y));
      el.style.setProperty("--ink-light-cut", `${b.h - cut}px`);
      el.style.setProperty("--ink-dark-cut", `${cut}px`);
    };
    const draw = () => {
      if (!pairs) return;
      const m = seg(x);
      const f = mix(pairs[0], lead(m, 1.5));
      const t = mix(pairs[1], lead(m, 2.4));
      const action = mix(pairs[2], lead(m, 3));
      place(frame, f); place(label, t); place(button, action);
      frame.style.borderRadius = `${lerp(16,10,m)}px`;
      ink(label, t, f.y + f.h); ink(button, action, f.y + f.h);
      host.style.setProperty("--morph-progress", String(m));
    };
    const measure = () => {
      const bounds = host.getBoundingClientRect();
      const box = (parent: Element, selector: string): Box => {
        const el = parent.querySelector<HTMLElement>(selector)!;
        const r = el.getBoundingClientRect();
        return { x:r.left - bounds.left, y:r.top - bounds.top, w:r.width, h:r.height,
          size: parseFloat(getComputedStyle(el).fontSize) };
      };
      const full = { x: 0, y: 0, w: bounds.width, h: bounds.height, size: 0 };
      pairs = [[full, box(B,".pm-measure-frame")],
        [box(A,".pm-measure-title"), box(B,".pm-measure-title")],
        [box(A,".pm-measure-action"), box(B,".pm-measure-action")]];
      draw();
    };
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      [x,v] = springStep(x, v, goal, 6, dt);
      if (Math.abs(x - goal) < .0005 && Math.abs(v) < .005) {
        x = goal; v = 0; raf = 0;
      } else raf = requestAnimationFrame(tick);
      draw();
    };
    job.current = (next) => {
      goal = next ? 1 : 0;
      if (reduced) {
        if (raf) cancelAnimationFrame(raf);
        x = goal; v = 0; raf = 0; draw();
      } else if (!raf && x !== goal) {
        last = 0; raf = requestAnimationFrame(tick);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    for (const el of [A,B]) el.querySelectorAll(".pm-measure-title,.pm-measure-action,.pm-measure-frame").forEach(node => ro.observe(node));
    return () => { ro.disconnect(); cancelAnimationFrame(raf); job.current = undefined; };
  }, [reduced]);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const changed = () => setReduced(media.matches);
    media.addEventListener("change", changed);
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .2 });
    if (card.current) io.observe(card.current);
    return () => { io.disconnect(); media.removeEventListener("change",changed); };
  }, []);

  useEffect(() => {
    if (!inView || reduced || paused || hovered || focused || tapped) {
      setAutomatic(false);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    const advance = (face: boolean) => {
      setAutomatic(face);
      timer = setTimeout(() => advance(!face), face ? 3500 : 2800);
    };
    timer = setTimeout(() => advance(true), 900 + offset * 650);
    return () => clearTimeout(timer);
  }, [inView, reduced, paused, hovered, focused, tapped, offset]);

  useEffect(() => { job.current?.(open); }, [open, reduced]);

  return (
    <article ref={card} className="project-morph" data-open={open}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onPointerUp={(event) => {
        if (event.pointerType !== "mouse" && !(event.target as Element).closest("button")) setTapped(value => !value);
      }}
      onFocus={(event) => { if (event.target.matches(":focus-visible")) setFocused(true); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={(event) => { if (event.key === "Escape") { setFocused(false); setTapped(false); } }}>
      {[ghostA,ghostB].map((ref, i) => (
        <div className={`pm-ghost pm-ghost-${i}`} ref={ref} aria-hidden="true" key={i}>
          {i === 1 && <div className="pm-measure-frame" />}
          <div className="pm-measure-title">{title}</div>
          <span className="pm-measure-action">{previewLabel}</span>
        </div>
      ))}
      <div className="pm-live" ref={live}>
        <div className="pm-frame" aria-hidden="true"><img src={logo} alt="" width="96" height="96" loading="lazy" /></div>
        <h3 className="pm-live-title">
          <span className="pm-ink-light">{title}</span><span className="pm-ink-dark" aria-hidden="true">{title}</span>
        </h3>
        <button className="pm-action" type="button" aria-haspopup="dialog" aria-label={`View Preview: ${title}`}
          onClick={(event) => onPreview(event.currentTarget)}>
          <span className="pm-ink-light">{previewLabel}</span><span className="pm-ink-dark" aria-hidden="true">{previewLabel}</span>
        </button>
      </div>
    </article>
  );
}
