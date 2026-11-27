import { ArrowUpRight } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="portfolio-copy">
        <h2>Languages ​​I work with.</h2>
        <p>I don't necessarily claim to be an expert in every language listed here; rather, I use these languages ​​and various tools—in which I am proficient—to build my projects.</p>
      </div>
      <div className="mt-8 flex justify-center">
        <a className="skill-watch-button" href="/skills">
          Explore all skills
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
    </SectionWrapper>
  );
}
