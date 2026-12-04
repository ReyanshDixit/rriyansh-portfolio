import { useEffect, useRef } from "react";
import "./landing.css";
import "./scroll-intro.css";

export function Hero() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let frame = 0;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    function paint() {
      frame = 0;
      if (!el) return;
      const progress = clamp(-el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight));
      el.style.setProperty("--grow", String(clamp(progress / .44)));
      el.style.setProperty("--title", String(clamp((progress-.42)/.12) * (1-clamp((progress-.66)/.12))));
      el.style.setProperty("--copy", String(clamp((progress-.72)/.16)));
      el.style.setProperty("--veil", String(.83 * clamp((progress-.36)/.18)));
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll",schedule); window.removeEventListener("resize",schedule); };
  }, []);
  return <section id="home" className="scroll-intro" ref={section}><div className="intro-stage">
    <div className="intro-film"><video autoPlay muted playsInline loop preload="metadata" poster="/media/poster.jpg" src="/media/intro.mp4" aria-hidden="true" /></div>
    <h1>Welcome to Riyansh Portfolio</h1><div className="intro-copy"><p>I’m Reyansh, an AI engineer and full-stack developer based in Faridabad, Haryana. I work on practical AI technology and build systems for Faridabad, Delhi NCR, and remote teams across India.</p>
<p>I can develop tools like AI chatbots, automation systems, websites, and RAG assistants—all of which are ready for real-world use, even when handling large datasets.</p></div>
  </div></section>;
}