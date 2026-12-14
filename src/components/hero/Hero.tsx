import { useEffect, useState, type KeyboardEvent } from "react";
import { landingIntro } from "@/data/profile";
import { PERSONAL } from "@/lib/constants";
import { PortfolioNavigation, PortfolioPortrait } from "./PortfolioNavigation";
import "./landing.css";
import "./scroll-intro.css";

function closeOnEscape(event: KeyboardEvent<HTMLDetailsElement>) {
  if (event.key !== "Escape" || !event.currentTarget.open) return;
  event.currentTarget.open = false;
  event.currentTarget.querySelector("summary")?.focus();
}

const profileActions = [
  { label: "Copy GitHub", url: PERSONAL.github, kind: "copy" },
  { label: "Copy LinkedIn", url: PERSONAL.linkedin, kind: "copy" },
  { label: "Open LinkedIn", url: PERSONAL.linkedin, kind: "open" },
  { label: "Open GitHub", url: PERSONAL.github, kind: "open" },
] as const;

export function Hero() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const current = profileActions[active];

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const id = window.setInterval(() => {
      if (!preference.matches && !document.hidden && !hovered && !focused && !menuOpen) {
        setActive(previous => (previous + 1) % profileActions.length);
      }
    }, 3000);
    return () => window.clearInterval(id);
  }, [hovered, focused, menuOpen]);
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState("");
  async function copy(value: string, success: string) {
    setFallback("");
    try {
      await navigator.clipboard.writeText(value);
      setMessage(success);
    } catch {
      setFallback(value);
      setMessage("Select and copy the text below.");
    }
  }

  return (
    <section id="home" className="intro-editorial" aria-labelledby="intro-title">
      <div id="about" className="intro-editorial-column">
        <PortfolioPortrait />
        <h1 id="intro-title">Reyansh Dixit</h1>
        <p className="intro-editorial-lead">{landingIntro.lead}</p>
        <div className="intro-editorial-actions">
          <div className="intro-copy-control intro-profile-control"
            onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
            {current.kind === "copy" ? (
              <button type="button" className="intro-editorial-action intro-profile-primary"
                onClick={() => void copy(current.url, `${current.label.slice(5)} link copied`)}>
                <span key={current.label} className="intro-profile-label">{current.label}</span>
              </button>
            ) : (
              <a className="intro-editorial-action intro-profile-primary" href={current.url} target="_blank" rel="noopener noreferrer">
                <span key={current.label} className="intro-profile-label">{current.label}</span>
              </a>
            )}
            <details className="intro-doc-menu" onKeyDown={closeOnEscape}
              onToggle={(event) => setMenuOpen(event.currentTarget.open)}
              onClick={(event) => {
                if ((event.target as Element).closest("a,button")) event.currentTarget.open = false;
              }}>
              <summary className="intro-copy-more" aria-label="More profile actions">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="intro-doc-popover">
                {profileActions.map((action) => action.kind === "copy" ? (
                  <button key={action.label} type="button" onClick={() =>
                    void copy(action.url, `${action.label.slice(5)} link copied`)}>{action.label}</button>
                ) : (
                  <a key={action.label} href={action.url} target="_blank" rel="noopener noreferrer">{action.label}</a>
                ))}
              </div>
            </details>
          </div>
          <span role="status">{message}</span>
        </div>
        {fallback && <textarea className="intro-copy-fallback" aria-label="Text to copy" readOnly value={fallback} onFocus={event => event.currentTarget.select()} />}
        <div className="intro-editorial-body"><p>{landingIntro.bio}</p></div>
        <PortfolioNavigation />
      </div>
    </section>
  );
}
