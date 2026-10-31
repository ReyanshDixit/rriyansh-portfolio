import { motion } from "framer-motion";
import { Compass, Lightbulb, Rocket } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const infoCards = [
  { icon: Compass, label: "Curiosity", value: "Start with a good question" },
  { icon: Lightbulb, label: "How I learn", value: "Build it, test it, improve it" },
  { icon: Rocket, label: "What I value", value: "Useful ideas, shipped well" },
];

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label="A little about me"
        title="Curious by nature. Builder by choice."
        subtitle="I turn the questions I can't stop thinking about into things people can actually use."
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-[1.05fr_1fr] md:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="about-note"
        >
          <span className="about-note-label">The short version</span>
          <p>
            I’m Reyansh, a developer from {PERSONAL.location}. I enjoy the whole journey:
            spotting a problem, shaping an idea, and polishing the small details until it feels right.
          </p>
          <div className="about-currently">
            <span className="about-status-dot" />
            Currently building with AI, full-stack tools, and a lot of curiosity.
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
                <p className="about-fact-label">{card.label}</p>
                <p className="about-fact-value">{card.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
