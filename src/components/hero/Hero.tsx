import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { ShinyBordersButton } from "@/components/ui/shiny-borders-button";
import GlowHorizonFM from "@/components/ui/glow-horizon";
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

const wordVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const headingContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.2 },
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
        <motion.h1
          variants={headingContainer}
          initial="hidden"
          animate="visible"
          aria-label="Big ideas. Built for real life."
          className="hero-headline font-display-heading text-center"
        >
          <motion.span variants={wordVariants} className="inline-block mr-[0.24em]">
            Big
          </motion.span>
          <motion.span variants={wordVariants} className="inline-block mr-[0.24em]">
            ideas.
          </motion.span>
          <motion.span variants={wordVariants} className="inline-block mr-[0.24em]">
            Built
          </motion.span>
          <motion.span variants={wordVariants} className="inline-block mr-[0.24em]">
            for
          </motion.span>
          <motion.span variants={wordVariants} className="inline-block hero-headline-accent">
            real life.
          </motion.span>
        </motion.h1>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3">
          <img
            src="/reyansh-star.jpeg"
            alt="Reyansh Dixit logo"
            className="w-8 h-8 rounded-full border border-line/40 object-cover"
          />
          <Tagline />
        </div>

        <motion.div
          variants={item}
          className="mt-10 sm:mt-12 flex items-center"
        >
          <ShinyBordersButton
            className="[&>span]:px-5 [&>span]:py-2.5 [&>span]:text-sm group"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </ShinyBordersButton>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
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
          className="mt-10 sm:mt-12 inline-flex items-center gap-2 text-sm text-ink-muted"
        >
          <MapPin className="w-4 h-4 text-accent" />
          {PERSONAL.location}
        </motion.div>
      </motion.div>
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

const taglinePhrases = [
  { words: ["Building", "ideas", "into", "real", "software."], highlight: "real" },
  { words: ["Curious", "by", "nature.", "Builder", "by", "choice."], highlight: "Builder" },
  { words: ["Code", "that", "feels", "human."], highlight: "human." },
];

const taglineWordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const taglineContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

function Tagline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i: number) => (i + 1) % taglinePhrases.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const phrase = taglinePhrases[index];

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-2 text-sm sm:text-base text-ink-secondary tracking-tight font-ui"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          variants={taglineContainerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex items-center gap-1 whitespace-nowrap"
        >
          {phrase.words.map((word, wordIndex) => {
            const isHighlight = word === phrase.highlight;
            return (
              <motion.span
                key={wordIndex}
                variants={taglineWordVariants}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ delay: wordIndex * 0.07 }}
                className={`inline-block ${isHighlight ? "text-accent font-semibold" : "font-medium"}`}
              >
                {word}
                {wordIndex < phrase.words.length - 1 ? " " : ""}
              </motion.span>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
