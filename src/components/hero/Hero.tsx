import { BlurReveal } from "./BlurReveal";
import "./landing.css";
import "./scroll-intro.css";

export function Hero() {
  return (
    <section id="home" className="paper-intro">
      <h1><BlurReveal>Welcome to my portfolio</BlurReveal></h1>
      <p><BlurReveal delay={0.24}>Explore the projects I’ve built. Get to know me and get in touch.</BlurReveal></p>
    </section>
  );
}
