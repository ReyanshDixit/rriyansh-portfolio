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
      const growth = clamp(progress / .44);
      const stage = el.firstElementChild as HTMLElement;
      const startWidth = Math.min(stage.clientWidth * .58, 440, stage.clientHeight * .65 * 704 / 384);
      const startHeight = startWidth * 384 / 704;
      el.style.setProperty("--film-width", (startWidth + (stage.clientWidth - startWidth) * growth) + "px");
      el.style.setProperty("--film-height", (startHeight + (stage.clientHeight - startHeight) * growth) + "px");
      el.style.setProperty("--grow", String(growth));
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
    <div className="intro-film"><video autoPlay muted playsInline loop preload="metadata" poster="/media/poster.jpg" aria-hidden="true"><source media="(min-width: 900px), (min-resolution: 2dppx)" src="/media/intro-4k.mp4" type="video/mp4" /><source src="/media/intro.mp4" type="video/mp4" /></video></div>
    <h1>Welcome to Riyansh Portfolio</h1><div className="intro-copy"><p>I’m Reyansh, an AI engineer and full-stack developer based in Faridabad, Haryana. I work on practical AI technology and build systems for Faridabad, Delhi NCR, and remote teams across India.</p>
<p>I can develop tools like AI chatbots, automation systems, websites, and RAG assistants—all of which are ready for real-world use, even when handling large datasets.</p></div>
  </div></section>;
}