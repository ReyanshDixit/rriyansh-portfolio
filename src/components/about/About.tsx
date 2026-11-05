import { motion, useMotionValue, useTransform } from "framer-motion";
import { BriefcaseBusiness, Code2, MapPin } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

function LogoMonogram() {
  const x = useMotionValue(0);
  const rotate = useTransform(x, (val) => val * 0.5);

  return (
    <motion.div
      onMouseMove={(e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - rect.left - rect.width / 2) / rect.width) * 20);
      }}
      onMouseLeave={() => x.set(0)}
      style={{ rotate }}
      className="inline-block transform-style preserve-3d"
      whileHover={{ rotate: 5, transition: { type: "spring", damping: 18, stiffness: 200 } }}
    >
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-accent/30 bg-accent/5 text-accent font-display font-bold text-xl tracking-tighter shadow-sm">
        RD
      </div>
    </motion.div>
  );
}

const infoCards = [
  { icon: BriefcaseBusiness, label: "Focus", value: "AI/ML and full-stack product development" },
  { icon: Code2, label: "Current stack", value: "React, TypeScript, Python, and modern AI tools" },
  { icon: MapPin, label: "Based in", value: "Faridabad, India" },
];

export function About() {
  return (
    <SectionWrapper id="about">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 flex justify-center"
      >
        <LogoMonogram />
      </motion.div>
      <SectionHeading
        label="A little about me"
        title="Building software with purpose."
        subtitle="I develop thoughtful AI and full-stack products that solve practical problems."
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-[1.05fr_1fr] md:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="about-note"
        >
          <span className="about-note-label font-ui text-label">The honest version</span>
          <p>
            I&apos;m Reyansh. I grew up in Faridabad, studied Computer Science, and
            fell in love with building things people can actually use. I spend most of my
            time figuring out how to make AI and full-stack tools work together in ways
            that feel simple, not complicated.
          </p>
          <p>
            I believe good software should feel invisible — it just works, without making
            you think about it. That&apos;s what I&apos;m chasing with every project I
            ship.
          </p>
          <div className="about-currently font-ui text-xs font-medium text-ink-secondary flex items-center gap-1.5">
            <span className="about-status-dot" />
            Currently building with React, TypeScript, Supabase, and a lot of curiosity.
          </div>
        </motion.div>

        <div className="grid gap-3">
          {infoCards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="about-fact"
            >
              <div className="about-fact-icon">
                <card.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="about-fact-label font-ui text-label">{card.label}</p>
                <p className="about-fact-value text-body">{card.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
