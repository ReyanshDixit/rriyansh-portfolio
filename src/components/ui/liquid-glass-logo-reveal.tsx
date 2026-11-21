"use client";

import { useEffect, useRef, useState } from "react";

const mark = "/reyansh-r.webp";

export function GlassReveal21st({ logo = mark, label = "Reyansh Dixit R monogram" }) {
  const host = useRef<HTMLButtonElement>(null);
  const [play, setPlay] = useState(0);

  useEffect(() => {
    const el = host.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    let disposed = false;
    let visible = false;
    let frame = 0;
    let elapsed = 0;
    let previous = 0;
    let renderer: ReturnType<typeof import("./glass-engine").createRenderer> = null;
    let draw: FrameRequestCallback | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible && draw) frame = requestAnimationFrame(draw);
    });
    observer.observe(el);
    async function start() {
      const engine = await import("./glass-engine");
      if (disposed) return;
      renderer = engine.createRenderer(canvas);
      if (!renderer) return;
      const texture = await engine.loadLogo(logo);
      if (disposed) return;
      renderer.setLogo(texture);
      el!.appendChild(canvas);
      const settings = { ...engine.BASE, background: "#FFFFFF", present: 2.4, originalColors: true, finalScale: 1 };
      draw = (now) => {
        if (!visible || disposed || !renderer) return;
        elapsed += previous ? Math.min(0.1, (now - previous) / 1000) : 0;
        previous = now;
        const size = Math.max(1, Math.round(el!.clientWidth * Math.min(devicePixelRatio, 1.5)));
        if (canvas.width !== size) canvas.width = canvas.height = size;
        renderer.render(engine.frameAt(elapsed, settings), size, size, size * 0.78);
        if (elapsed < settings.present + 1) frame = requestAnimationFrame(draw!);
        else { draw = undefined; canvas.remove(); }
      };
      if (visible) frame = requestAnimationFrame(draw);
    }
    void start().catch(() => canvas.remove());
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      renderer?.dispose();
      canvas.remove();
    };
  }, [logo, play]);

  return <button ref={host} type="button" className="glass-monogram" aria-label={`Replay the glass reveal for ${label}`} onClick={() => setPlay(n => n + 1)}>
    <img src={logo} alt={label} fetchPriority="high" width="560" height="409" />
  </button>;
}

export default GlassReveal21st;
