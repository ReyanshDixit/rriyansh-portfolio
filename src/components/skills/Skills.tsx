import { skillCategories } from "@/lib/skills";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const iconNames: Record<string, string> = {
  HTML: "html5", CSS: "css", JavaScript: "javascript", TypeScript: "typescript", "Tailwind CSS": "tailwindcss", Motion: "framer",
  React: "react", "Node.js": "nodedotjs", Python: "python", Supabase: "supabase", Firebase: "firebase", MongoDB: "mongodb", SQL: "postgresql",
  Railway: "railway", Render: "render", Netlify: "netlify", Cloudflare: "cloudflare", "VPS / RDP": "linux",
  "Machine Learning": "scikitlearn", "Deep Learning": "pytorch", CNN: "tensorflow", RNN: "keras", NLP: "huggingface", "Computer Vision": "opencv", "Recommendation Systems": "python",
};

const textIcons: Record<string, string> = {
  AWS: "AWS",
  "Oracle Cloud": "OCI",
  "Generative AI": "AI",
};

export function Skills() {
  const skills = skillCategories
    .flatMap((category) => category.skills)
    .sort((a, b) => {
      const levelOrder = { working: 0, familiar: 1, learning: 2 };
      return levelOrder[a.level] - levelOrder[b.level];
    });

  return (
    <SectionWrapper id="skills" className="bg-bg-elevated/30">
      <SectionHeading label="Skills" title="Tools I reach for." subtitle="Every skill in one place. I’m always learning, testing, and adding to the toolkit." />
      <div className="skills-grid" role="region" aria-label="Technical skills">
        <div className="skills-track">
          <div className="skills-track-group" role="list">
            {skills.map((skill) => <SkillCard key={skill.name} skill={skill} />)}
          </div>
          <div className="skills-track-group" aria-hidden="true">
            {skills.map((skill) => <SkillCard key={skill.name} skill={skill} />)}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function SkillCard({ skill }: { skill: (typeof skillCategories)[number]["skills"][number] }) {
  const isPrimary = skill.level === "working";

  return (
    <div className={`skill-card border-b border-line ${isPrimary ? "skill-card-primary" : "skill-card-subtle"}`}>
      <div className="skill-icon-wrap">
        {textIcons[skill.name] ? (
          <span className="skill-text-icon" aria-hidden="true">{textIcons[skill.name]}</span>
        ) : (
          <img
            src={`https://cdn.simpleicons.org/${iconNames[skill.name] ?? "code"}/334155`}
            alt=""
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
