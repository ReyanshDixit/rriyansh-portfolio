import { EditorialHeading } from "@/components/ui/EditorialTypography";
import { useEffect } from "react";
import { skillCategories, type Skill } from "@/lib/skills";

function skillId(name: string) {
  return `skill-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

const skillLogos: Record<string, string> = {
  HTML: "html5.svg", CSS: "css.svg", JavaScript: "javascript.svg", TypeScript: "typescript.svg",
  "Tailwind CSS": "tailwindcss.svg", Motion: "framer.svg", React: "react.svg", "Node.js": "nodedotjs.svg",
  Python: "python.svg", Supabase: "supabase.svg", Firebase: "firebase.svg", MongoDB: "mongodb.svg",
  SQL: "postgresql.svg", AWS: "aws.svg", Railway: "railway.svg", Render: "render.svg",
  Netlify: "netlify.svg", Cloudflare: "cloudflare.svg", "Oracle Cloud": "oracle.svg", "VPS / RDP": "linux.svg",
  "Machine Learning": "scikitlearn.svg", "Deep Learning": "tensorflow.svg", CNN: "keras.svg", RNN: "tensorflow.svg",
  NLP: "huggingface.svg", "Computer Vision": "opencv.svg", "Generative AI": "generative-ai.svg",
  "Recommendation Systems": "pytorch.svg",
};

function SkillRow({ skill, active }: { skill: Skill; active: boolean }) {
  return (
    <article id={skillId(skill.name)} className={active ? "skill-use-row is-active" : "skill-use-row"}>
      <img className="skill-use-logo" src={`/logos/${skillLogos[skill.name]}`} alt="" aria-hidden="true" />
      <div><h3 className="editorial-feature-title">{skill.name}</h3><p className="editorial-feature-copy">{skill.description}</p></div>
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
      <div className="skills-catalog-body">
        <EditorialHeading as="h1" label="Skills" title="Languages and tools" />
        <p className="skills-catalog-lead">The tools I use to build websites, AI agents, and automation.</p>
        {skillCategories.map((category) => (
          <section key={category.title} className="skills-catalog-group" aria-labelledby={skillId(category.title)}>
            <h2 className="editorial-section-title" id={skillId(category.title)}>{category.title}</h2>
            <div className="skills-catalog-list">
              {category.skills.map((skill) => (
                <SkillRow key={skill.name} skill={skill} active={focus === skill.name} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
