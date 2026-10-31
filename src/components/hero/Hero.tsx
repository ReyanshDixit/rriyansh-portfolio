import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { ShinyBordersButton } from "@/components/ui/shiny-borders-button";
import GlowHorizonFM from "@/components/ui/glow-horizon";
import { TextRoll } from "@/components/ui/text-roll";
import { LeetcodeIcon } from "@/components/ui/LeetcodeIcon";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 md:px-6 pt-24 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[52%] overflow-hidden mix-blend-screen"
      >
        <GlowHorizonFM className="mix-blend-screen" variant="top" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center"
      >
        <h1
          aria-label="Big ideas. Built for real life."
          className="hero-headline"
        >
          <span className="hero-tagline-first-line">
            <TextRoll text="Big ideas." className="!block sm:!inline-block" delay={0.15} />
            <motion.span variants={item} className="hero-tagline-logo" aria-hidden="true">
              <img src="/reyansh-star.jpeg" alt="" />
            </motion.span>
          </span>
          {" "}
          <TextRoll text="Built for" className="!block sm:!inline-block" delay={0.42} />
          {" "}
          <TextRoll text="real life." className="hero-headline-accent !block sm:!inline-block" delay={0.66} />
        </h1>

        <motion.div
          variants={item}
          className="mt-8 sm:mt-10 flex items-center"
        >
          <ShinyBordersButton
            className="[&>span]:px-4 [&>span]:py-2 [&>span]:text-xs"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </ShinyBordersButton>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <SocialLink href={PERSONAL.github} icon={<Github className="w-5 h-5" />} label="GitHub" />
          <SocialLink
            href={PERSONAL.linkedin}
            icon={<Linkedin className="w-5 h-5" />}
            label="LinkedIn"
          />
          <SocialLink
            href={PERSONAL.leetcode}
            icon={<LeetcodeIcon className="h-5 w-5" />}
            label="LeetCode"
          />
          <SocialLink
            href={`mailto:${PERSONAL.email}`}
            icon={<Mail className="w-5 h-5" />}
            label="Email"
          />
        </motion.div>

        <motion.div
          variants={item}
          className="mt-8 sm:mt-10 inline-flex items-center gap-2 text-sm text-ink-muted"
        >
          <MapPin className="w-4 h-4 text-accent" />
          {PERSONAL.location}
        </motion.div>
      </motion.div>
      <a className="hero-scroll-hint" href="#about" aria-label="Scroll down to learn about me">
        <span>Scroll to explore</span>
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center w-11 h-11 rounded-xl glass border border-line/50 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all duration-200 hover:scale-105"
    >
      {icon}
    </a>
  );
}
