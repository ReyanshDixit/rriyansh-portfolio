import { motion } from "framer-motion";
import { GraduationCap, School, BookOpen, MapPin, Calendar } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const infoCards = [
  { icon: GraduationCap, label: "Education", value: "B.Tech CSE", shape: "rounded-full" },
  { icon: School, label: "College", value: "Rawal Institutions", shape: "rounded-2xl" },
  { icon: BookOpen, label: "Current", value: "Semester 1", shape: "rounded-lg" },
  { icon: MapPin, label: "Location", value: "Faridabad, India", shape: "rounded-[1.25rem]" },
  { icon: Calendar, label: "Graduation", value: "2030", shape: "rounded-full" },
];

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label="About"
        title="Turning curiosity into working software."
        subtitle="A first-semester CSE student building real projects while learning the foundations of AI and ML."
      />

      <div className="mt-16 grid md:grid-cols-5 gap-8 md:gap-12 items-start">
        <div className="md:col-span-3 space-y-6">
          <Reveal>
            <p className="text-base md:text-lg text-ink-secondary leading-relaxed">
              {PERSONAL.about}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base md:text-lg text-ink-secondary leading-relaxed">
              My approach is simple: learn by building. Every project on this site is real code,
              deployed and documented — not a tutorial copy. I'm early in my B.Tech journey, but I
              believe in shipping software that works.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="pt-2">
              <p className="text-sm text-ink-muted leading-relaxed">
                <span className="text-ink-secondary font-medium">Affiliated to </span>
                {PERSONAL.affiliation}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
          {infoCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4 p-4 rounded-[1.5rem] glass border border-line/40 hover:border-accent/20 transition-colors"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center border border-accent/20 bg-accent/10 text-accent ${card.shape}`}>
                <card.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-muted uppercase tracking-wider">
                  {card.label}
                </p>
                <p className="text-sm font-semibold text-ink-primary truncate">{card.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
