import { motion } from "framer-motion";
import { BriefcaseBusiness, Code2, MapPin } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const infoCards = [
  { icon: BriefcaseBusiness, label: "Focus", value: "AI/ML and full-stack product development" },
  { icon: Code2, label: "Current stack", value: "React, TypeScript, Python, and modern AI tools" },
  { icon: MapPin, label: "Based in", value: "Faridabad, India" },
];

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label=""
        title="Building software with purpose."
        subtitle=""
        align="left"
        className="mb-8"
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
          <div className="about-currently font-ui text-xs font-medium text-ink-secondary flex items-center gap-1.5 mt-4">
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
                <p className="about-fact-label font-ui text-label font-semibold">{card.label}</p>
                <p className="about-fact-value text-body font-semibold">{card.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
