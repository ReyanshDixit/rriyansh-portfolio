import { motion } from "framer-motion";
import { Coffee, Music, Globe } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const infoCards = [
  { icon: Coffee, label: "Fuel", value: "Too much chai, not enough sleep" },
  { icon: Music, label: "Background noise", value: "Lo-fi beats or 90s Bollywood" },
  { icon: Globe, label: "When not coding", value: "Exploring streets of Faridabad" },
];

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label="A little about me"
        title="Just a human who builds things."
        subtitle="I write code, drink chai, and try to make things that actually matter."
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-[1.05fr_1fr] md:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="about-note"
        >
          <span className="about-note-label">The honest version</span>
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
          <div className="about-currently">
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
