import { landingIntro, profile } from "@/data/profile";
import { BlurReveal } from "./BlurReveal";
import "./landing.css";
import "./scroll-intro.css";

export function Hero() {
  return (
    <section id="home" className="paper-intro" aria-labelledby="intro-title">
      <div id="about" className="paper-intro-layout">
        {profile.portraitFile && (
          <img
            className="paper-intro-portrait"
            src={profile.portraitFile}
            alt={profile.publicName}
            width="280"
            height="280"
            fetchPriority="high"
          />
        )}
        <div className="paper-intro-copy">
          <h1 id="intro-title"><BlurReveal>{landingIntro.title}</BlurReveal></h1>
          <p>{landingIntro.bio}</p>
        </div>
      </div>
    </section>
  );
}
