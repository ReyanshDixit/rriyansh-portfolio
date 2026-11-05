import { motion, useMotionValue, useTransform } from "framer-motion";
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

function TiltSkillCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, (val) => val * -0.08);
  const rotateY = useTransform(x, (val) => val * 0.08);

  return (
    <motion.div
      role="listitem"
      onMouseMove={(e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(((e.clientX - centerX) / rect.width) * 8);
        y.set(((e.clientY - centerY) / rect.height) * 8);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY }}
      className={className}
      whileHover={{ y: -4, transition: { type: "spring", damping: 18, stiffness: 200 } }}
    >
      {children}
    </motion.div>
  );
}

export function Skills() {
  const skills = skillCategories.flatMap((category) => category.skills);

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
  return (
    <TiltSkillCard className="skill-card">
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
      <span className="skill-name font-display font-bold text-lg">{skill.name}</span>
      <span className={`skill-level skill-level-${skill.level} font-ui text-xs font-medium`}>
        {skill.level === "working" ? "Working with" : skill.level === "familiar" ? "Familiar" : "Exploring"}
      </span>
    </TiltSkillCard>
  );
}
