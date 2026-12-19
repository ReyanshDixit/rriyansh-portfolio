import { landingIntro } from "@/data/profile";
import { IntroContactLinks } from "./IntroContactLinks";
import "./landing.css";
import "./scroll-intro.css";

export function Hero() {
  return (
    <section id="home" className="intro-editorial" aria-labelledby="intro-title">
      <div id="about" className="intro-editorial-column">
        <h1 id="intro-title">Introduction</h1>
        <p className="intro-editorial-lead">{landingIntro.lead}</p>
        <IntroContactLinks />
        <div className="intro-editorial-body"><p>{landingIntro.bio}</p></div>
      </div>
    </section>
  );
}
