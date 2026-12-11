import { useState, type KeyboardEvent } from "react";
import { landingIntro } from "@/data/profile";
import { PERSONAL } from "@/lib/constants";
import "./landing.css";
import "./scroll-intro.css";

function closeOnEscape(event: KeyboardEvent<HTMLDetailsElement>) {
  if (event.key !== "Escape" || !event.currentTarget.open) return;
  event.currentTarget.open = false;
  event.currentTarget.querySelector("summary")?.focus();
}

export function Hero() {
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
      <nav className="intro-doc-trail" aria-label="Breadcrumb">
        <div className="intro-doc-trail-inner">
          <details className="intro-doc-menu" onKeyDown={closeOnEscape} onClick={(event) => {
            if ((event.target as Element).closest("a")) event.currentTarget.open = false;
          }}>
            <summary aria-label="Browse portfolio sections">
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="intro-doc-popover">
              <a href="#about">Introduction</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
          </details>
          <span>Get started</span>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m6 3.5 4.5 4.5L6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span aria-current="page">Introduction</span>
        </div>
      </nav>
      <div id="about" className="intro-editorial-column">
        <p className="intro-editorial-eyebrow">{landingIntro.eyebrow}</p>
        <h1 id="intro-title">Introduction</h1>
        <p className="intro-editorial-lead">{landingIntro.lead}</p>
        <div className="intro-editorial-actions">
          <div className="intro-copy-control">
            <button type="button" className="intro-editorial-action" onClick={() =>
              void copy(`Introduction\n\n${landingIntro.lead}\n\n${landingIntro.bio}`, "Page copied")}>
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M7 4H5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-2M8 3h4v3H8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
              Copy page
            </button>
            <details className="intro-doc-menu" onKeyDown={closeOnEscape} onClick={(event) => {
              if ((event.target as Element).closest("button")) event.currentTarget.open = false;
            }}>
              <summary className="intro-copy-more" aria-label="More copy options">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="intro-doc-popover">
                <button type="button" onClick={() => void copy(window.location.origin + "/", "Page link copied")}>Copy page link</button>
                <button type="button" onClick={() => void copy(PERSONAL.email, "Email copied")}>Copy email</button>
              </div>
            </details>
          </div>
          <span role="status">{message}</span>
        </div>
        {fallback && <textarea className="intro-copy-fallback" aria-label="Text to copy" readOnly value={fallback} onFocus={event => event.currentTarget.select()} />}
        <div className="intro-editorial-body"><p>{landingIntro.bio}</p></div>
      </div>
    </section>
  );
}
