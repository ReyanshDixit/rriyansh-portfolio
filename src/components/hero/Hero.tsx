import { useState } from "react";
import { landingIntro, profile } from "@/data/profile";
import { PERSONAL } from "@/lib/constants";
import "./landing.css";
import "./scroll-intro.css";

export function Hero() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "fallback">("idle");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("fallback");
    }
  }

  return (
    <section id="home" className="intro-editorial" aria-labelledby="intro-title">
      <div id="about" className="intro-editorial-column">
        <div className="intro-editorial-identity">
          {profile.portraitFile && (
            <img className="intro-editorial-portrait" src={profile.portraitFile} alt={profile.publicName}
              width="76" height="76" fetchPriority="high" />
          )}
          <div className="intro-editorial-heading">
            <p className="intro-editorial-eyebrow">{landingIntro.eyebrow}</p>
            <h1 id="intro-title">{profile.publicName}</h1>
          </div>
        </div>
        <p className="intro-editorial-lead">{landingIntro.lead}</p>
        <div className="intro-editorial-actions">
          <button type="button" className="intro-editorial-action" onClick={copyEmail}>Copy Email</button>
          <span role="status">
            {copyStatus === "copied" && "Email copied"}
            {copyStatus === "fallback" && <a href={`mailto:${PERSONAL.email}`}>{PERSONAL.email}</a>}
          </span>
        </div>
        <div className="intro-editorial-body"><p>{landingIntro.bio}</p></div>
      </div>
    </section>
  );
}
