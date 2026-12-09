import { useLayoutEffect, useRef } from "react";
import "./landing.css";
import "./scroll-intro.css";

export function Hero() {
  const heading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const node = heading.current;
    const text = node?.firstElementChild as HTMLElement | undefined;
    if (!node || !text) return;
    let active = true;
    const fit = () => {
      if (active) node.style.setProperty("--fit", String(Math.min(1, node.clientWidth / Math.max(1, text.offsetWidth))));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(node);
    observer.observe(text);
    document.fonts.ready.then(fit);
    return () => { active = false; observer.disconnect(); };
  }, []);
  return (
    <section id="home" className="paper-intro">
      <h1 ref={heading}><span>Welcome to my portfolio</span></h1>
      <p>Here you can know a bit about me, and use the projects I have built and connect with me.</p>
    </section>
  );
}
