import { motion } from "framer-motion";
import { Code2, Server, Database, Cloud, Brain, Sparkles } from "lucide-react";
import { skillCategories, type Skill } from "@/lib/skills";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  "Cloud & Deployment": Cloud,
  "AI/ML Learning": Brain,
};

const levelStyles: Record<Skill["level"], string> = {
  working: "text-accent border-accent/30 bg-accent/5",
  familiar: "text-accent/70 border-accent/20 bg-accent/3",
  learning: "text-accent/50 border-accent/15 bg-accent/2",
};

const levelLabel: Record<Skill["level"], string> = {
  working: "Working",
  familiar: "Familiar",
  learning: "Learning",
};

export function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-bg-elevated/30">
      <SectionHeading
        label="Skills"
        title="Technologies I work with."
        subtitle="Organized by what I actively build with, what I'm familiar with, and what I'm currently learning."
      />

      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, ci) => {
          const Icon = categoryIcons[category.title] ?? Sparkles;
          const isLearning = category.label === "Learning / Exploring";

          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: ci * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative p-6 rounded-2xl glass border border-line/40 hover:border-line-light/50 transition-all duration-300",
                isLearning && "border-accent/20 bg-accent/[0.02]"
              )}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-xl border",
                    isLearning
                      ? "bg-accent/10 border-accent/20 text-accent"
                      : "bg-white/5 border-line/50 text-ink-secondary"
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">{category.title}</h3>
                  {category.label && (
                    <span className="text-xs font-medium text-accent tracking-wide">
                      {category.label}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border",
                      levelStyles[skill.level]
                    )}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>

              {!isLearning && (
                <div className="mt-5 pt-4 border-t border-line/30 flex gap-4 text-xs text-ink-muted">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent" /> Working
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent/70" /> Familiar
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
