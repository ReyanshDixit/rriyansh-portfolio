"use client";

import { useEffect, useRef, useState } from "react";

export interface SliderRevolutionHeroProps {
  embedKey: string;
  ariaLabel?: string;
  className?: string;
  placeholderClassName?: string;
}

export function SliderRevolutionHero({ embedKey, ariaLabel = "Cymatic particle sculpture", className, placeholderClassName }: SliderRevolutionHeroProps) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    setStatus("loading");
    const script = document.createElement("script");
    script.src = `https://embed.sliderrevolution.com/i/${encodeURIComponent(embedKey)}/embed.js`;
    script.async = true;
    script.onerror = () => setStatus("failed");
    const timeout = window.setTimeout(() => setStatus(s => s === "ready" ? s : "failed"), 12000);
    const observer = new ResizeObserver(() => {
      if (el.offsetHeight > 0) setStatus("ready");
    });
    observer.observe(el);
    el.appendChild(script);
    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      script.onerror = null;
      el.replaceChildren();
      const loaders = (window as Window & { __sraLoaders?: Record<string, unknown> }).__sraLoaders;
      if (loaders) delete loaders["SR7_" + embedKey.replace(/[^A-Za-z0-9]/g, "") + "_1"];
    };
  }, [embedKey]);
  return <section className={className} aria-label={ariaLabel} aria-busy={status === "loading"}>
    {status !== "ready" && <p role="status" className={placeholderClassName}>{status === "loading" ? "Loading sculpture…" : "The hosted sculpture is unavailable. Select a skill to see its logo."}</p>}
    <div ref={host} className="sr-anywhere-embed-host" />
  </section>;
}
export default SliderRevolutionHero;
