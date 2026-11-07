import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { skillCategories, type Skill } from "@/lib/skills";

const iconNames: Record<string, string> = {
  HTML: "html5",
  CSS: "css",
  JavaScript: "javascript",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  Motion: "framer",
  React: "react",
  "Node.js": "nodedotjs",
  Python: "python",
  Supabase: "supabase",
  Firebase: "firebase",
  MongoDB: "mongodb",
  SQL: "postgresql",
  Railway: "railway",
  Render: "render",
  Netlify: "netlify",
  Cloudflare: "cloudflare",
  "VPS / RDP": "linux",
  "Machine Learning": "scikitlearn",
  "Deep Learning": "pytorch",
  CNN: "tensorflow",
  RNN: "keras",
  NLP: "huggingface",
  "Computer Vision": "opencv",
  "Recommendation Systems": "python",
};

const localLogos: Record<string, string> = {
  CSS: "/logos/css.svg",
  AWS: "/logos/aws.svg",
  "Oracle Cloud": "/logos/oracle.svg",
  "Generative AI": "/logos/generative-ai.svg",
};

function skillId(name: string) {
  return `skill-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function SkillRow({ skill, active }: { skill: Skill; active: boolean }) {
  const icon = localLogos[skill.name] ?? `https://cdn.simpleicons.org/${iconNames[skill.name] ?? "code"}/0f172a`;

  return (
    <article id={skillId(skill.name)} className={active ? "skill-use-row is-active" : "skill-use-row"}>
      <img
        className="skill-use-logo"
        src={icon}
        alt=""
        width={36}
        height={36}
        loading="lazy"
        decoding="async"
      />
      <p>{skill.description}</p>
    </article>
  );
}

export function SkillsCatalog({ onBack, focus }: { onBack: () => void; focus?: string | null }) {
  useEffect(() => {
    if (!focus) return;
    const row = document.getElementById(skillId(focus));
    row?.scrollIntoView({ block: "center" });
  }, [focus]);

  return (
    <div className="skills-catalog">
      <header className="skills-catalog-bar">
        <button type="button" className="skills-back-button" onClick={onBack}>
          <ArrowLeft aria-hidden="true" size={18} />
          Back
        </button>
      </header>
      <div className="skills-catalog-body">
        <h1>Languages and tools</h1>
        <p className="skills-catalog-lead">A short note on how I use each one.</p>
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
      </div>
    </div>
  );
}
