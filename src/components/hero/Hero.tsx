import { useEffect, useRef, useState } from "react";
import "./landing.css";
import "./scroll-intro.css";

export function Hero() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dock = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!dock.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <section id="home" className="sky-hero">
      <header ref={dock} className="sky-dock"
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={event => {
          if (event.key === "Escape") {
            setOpen(false);
            trigger.current?.focus();
          }
        }}>
        <a href="#home" aria-label="Reyansh Dixit home" onClick={() => setOpen(false)}>
          <img src="/reyansh-r.webp" width="36" height="36" alt="" />
        </a>
        <button type="button" ref={trigger} aria-label="Navigation" aria-expanded={open}
          aria-controls="sky-menu" onClick={event => { event.currentTarget.focus(); setOpen(!open); }}>
          <span /><span /><span />
        </button>
        <nav id="sky-menu" hidden={!open} onClick={() => setOpen(false)}>
          <a href="#projects">Projects</a>
          <a href="#workflow">How I Worked</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <h1 className="editorial-hero-title">Practical AI.<br/><span>Full-stack development.</span></h1>
      <p>I’m Reyansh Dixit, an AI engineer and full-stack developer based in Faridabad, Haryana. I build websites, chatbots, automation systems and RAG assistants for teams across India.</p>
    </section>
  );
}
