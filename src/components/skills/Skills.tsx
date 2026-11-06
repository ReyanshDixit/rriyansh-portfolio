import { skillCategories } from "@/lib/skills";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const iconNames: Record<string, string> = {
  HTML: "html5", CSS: "css3", JavaScript: "javascript", TypeScript: "typescript", "Tailwind CSS": "tailwindcss", Motion: "framer",
  React: "react", "Node.js": "nodedotjs", Python: "python", Supabase: "supabase", Firebase: "firebase", MongoDB: "mongodb", SQL: "postgresql",
  Railway: "railway", Render: "render", Netlify: "netlify", Cloudflare: "cloudflare", "VPS / RDP": "linux",
  "Machine Learning": "scikitlearn", "Deep Learning": "pytorch", CNN: "tensorflow", RNN: "keras", NLP: "huggingface", "Computer Vision": "opencv", "Recommendation Systems": "python",
};

const textIcons: Record<string, string> = {
  AWS: "AmazonWebServices",
  "Oracle Cloud": "oraclecloud",
  "Generative AI": "openai",
};

export function Skills({ onSelectSkill }: { onSelectSkill: (id: string) => void }) {
  const skills = skillCategories
    .flatMap((category) => category.skills)
    .sort((a, b) => {
      const levelOrder = { working: 0, familiar: 1, learning: 2 };
      return levelOrder[a.level] - levelOrder[b.level];
    });

  return (
    <SectionWrapper id="skills">
      <SectionHeading label="Skills" title="Tools I reach for." subtitle="Every skill in one place. I’m always learning, testing, and adding to the toolkit." />
      <div className="skills-grid" role="region" aria-label="Technical skills">
        <div className="skills-track">
          <div className="skills-track-group" role="list">
            {skills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} onClick={() => onSelectSkill(skill.name)} />
            ))}
          </div>
          <div className="skills-track-group" aria-hidden="true">
            {skills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} onClick={() => onSelectSkill(skill.name)} />
            ))}
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <button
            className="skill-watch-button px-6 py-3 rounded-full font-ui font-bold text-sm uppercase tracking-wider text-ink-primary border border-line hover:bg-accent hover:text-white transition-all"
            onClick={() => {
              const firstSkill = skills[0];
              if (firstSkill) onSelectSkill(firstSkill.name);
            }}
          >
            Watch karke
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}

function SkillCard({ skill, onClick }: { skill: (typeof skillCategories)[number]["skills"][number]; onClick: (id: string) => void }) {
  const isPrimary = skill.level === "working";

  return (
    <div
      onClick={() => onClick(skill.name)}
      className={`skill-card cursor-pointer border-b border-line ${isPrimary ? "skill-card-primary" : "skill-card-subtle"} hover:border-accent/50 transition-all`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") onClick(skill.name); }}
    >
      <div className="skill-icon-wrap">
        {textIcons[skill.name] ? (
          <img
            src={`https://cdn.simpleicons.org/${textIcons[skill.name]}/334155`}
            alt={`${skill.name} logo`}
            loading="lazy"
            decoding="async"
            className="skill-icon"
          />
        ) : (
          <img
            src={`https://cdn.simpleicons.org/${iconNames[skill.name] ?? "code"}/334155`}
            alt={`${skill.name} logo`}
            loading="lazy"
            decoding="async"
            className="skill-icon"
          />
        )}
      </div>
      <span className={`skill-name ${isPrimary ? "skill-name-primary" : "skill-name-subtle"}`}>
        {skill.name}
      </span>
      <span className={`skill-level font-ui text-xs font-medium`}>
        {skill.level === "working" ? "Working with" : skill.level === "familiar" ? "Familiar" : "Exploring"}
      </span>
    </div>
  );
}
