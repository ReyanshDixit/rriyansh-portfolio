import { motion } from "framer-motion";
import { skillCategories } from "@/lib/skills";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const iconNames: Record<string, string> = {
  HTML: "html5", CSS: "css", JavaScript: "javascript", TypeScript: "typescript", "Tailwind CSS": "tailwindcss", Motion: "framer",
  React: "react", "Node.js": "nodedotjs", Python: "python", Supabase: "supabase", Firebase: "firebase", MongoDB: "mongodb", SQL: "postgresql",
  AWS: "amazonaws", Railway: "railway", Render: "render", Netlify: "netlify", Cloudflare: "cloudflare", "Oracle Cloud": "oracle", "VPS / RDP": "linux",
  "Machine Learning": "scikitlearn", "Deep Learning": "pytorch", CNN: "tensorflow", RNN: "keras", NLP: "huggingface", "Computer Vision": "opencv", "Generative AI": "openai", "Recommendation Systems": "python",
};

export function Skills() {
  const skills = skillCategories.flatMap((category) => category.skills);
  return (
    <SectionWrapper id="skills" className="bg-bg-elevated/30">
      <SectionHeading label="Skills" title="Technologies I work with." subtitle="The tools I use to build, ship and learn." />
      <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {skills.map((skill, index) => (
          <motion.div key={skill.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.32, delay: Math.min(index * 0.025, 0.25) }} className="group flex min-h-36 flex-col items-center justify-center gap-4 rounded-2xl border border-[#451111]/12 bg-white/60 p-4 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent hover:bg-[#E6ACAC]/30 hover:shadow-lg">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/80 p-2.5">
              <img src={`https://cdn.simpleicons.org/${iconNames[skill.name] ?? "code"}/451111`} alt={`${skill.name} logo`} className="h-full w-full object-contain" />
            </div>
            <span className="text-sm font-bold text-ink-primary">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
