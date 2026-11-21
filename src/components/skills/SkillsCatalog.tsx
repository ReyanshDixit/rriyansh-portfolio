import { SkillParticles } from "./SkillParticles";
import { useEffect } from "react";
import { skillCategories, type Skill } from "@/lib/skills";

function skillId(name: string) {
  return `skill-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function SkillRow({ skill, active }: { skill: Skill; active: boolean }) {
  return (
    <article id={skillId(skill.name)} className={active ? "skill-use-row is-active" : "skill-use-row"}>
      <div><h3>{skill.name}</h3><p>{skill.description}</p></div>
    </article>
  );
}

export function SkillsCatalog({ focus }: { focus?: string | null }) {
  useEffect(() => {
    if (!focus) return;
    const row = document.getElementById(skillId(focus));
    row?.scrollIntoView({ block: "center" });
  }, [focus]);

  return (
    <div className="skills-catalog">
      <header className="skills-catalog-bar">
        <a className="skills-back-button" href="/#skills">
          Back
        </a>
      </header>
      <div className="skills-catalog-body">
        <h1>Languages and tools</h1>
        <p className="skills-catalog-lead">The tools I use to build websites, AI agents, and automation.</p>
        <a href="#skill-particles" className="skill-explorer-link">Explore skill logos ↓</a>
        {skillCategories.map((category) => (
          <section key={category.title} className="skills-catalog-group" aria-labelledby={skillId(category.title)}>
            <h2 id={skillId(category.title)}>{category.title}</h2>
            <div className="skills-catalog-list">
              {category.skills.map((skill) => (
                <SkillRow key={skill.name} skill={skill} active={focus === skill.name} />
              ))}
            </div>
          </section>
        ))}
        <div id="skill-particles"><SkillParticles /></div>
      </div>
    </div>
  );
}
