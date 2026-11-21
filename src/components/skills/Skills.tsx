import { ArrowUpRight } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { SkillParticles } from "./SkillParticles";

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading label="Skills" title="Tools in motion." subtitle="The particle field cycles through the tools I use to build websites, AI systems, and automation." />
      <div className="skills-grid" role="region" aria-label="Technical skills">
        <SkillParticles />
        <div className="mt-8 flex justify-center">
          <a className="skill-watch-button" href="/skills">
            Explore all skills
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
