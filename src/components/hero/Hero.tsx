import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { ShinyBordersButton } from "@/components/ui/shiny-borders-button";
import GlowHorizonFM from "@/components/ui/glow-horizon";
import { TextRotate } from "@/components/ui/text-rotate";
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

const taglineTexts = [
  "Building ideas into real software.",
  "Curious by nature. Builder by choice.",
  "Code that feels human.",
];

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
          className="hero-headline magic-heading"
        >
          <span className="magic-word">
            <span className="magic-character" style={{ "--character-index": 0 } as React.CSSProperties}>B</span>
            <span className="magic-character" style={{ "--character-index": 1 } as React.CSSProperties}>i</span>
            <span className="magic-character" style={{ "--character-index": 2 } as React.CSSProperties}>g</span>
            <span className="magic-character" style={{ "--character-index": 3 } as React.CSSProperties}> </span>
            <span className="magic-character" style={{ "--character-index": 4 } as React.CSSProperties}>i</span>
            <span className="magic-character" style={{ "--character-index": 5 } as React.CSSProperties}>d</span>
            <span className="magic-character" style={{ "--character-index": 6 } as React.CSSProperties}>e</span>
            <span className="magic-character" style={{ "--character-index": 7 } as React.CSSProperties}>a</span>
            <span className="magic-character" style={{ "--character-index": 8 } as React.CSSProperties}>s</span>
            <span className="magic-character" style={{ "--character-index": 9 } as React.CSSProperties}>.</span>
          </span>
          <span className="magic-word">
            <span className="magic-character" style={{ "--character-index": 10 } as React.CSSProperties}> </span>
            <span className="magic-character" style={{ "--character-index": 11 } as React.CSSProperties}>B</span>
            <span className="magic-character" style={{ "--character-index": 12 } as React.CSSProperties}>u</span>
            <span className="magic-character" style={{ "--character-index": 13 } as React.CSSProperties}>i</span>
            <span className="magic-character" style={{ "--character-index": 14 } as React.CSSProperties}>l</span>
            <span className="magic-character" style={{ "--character-index": 15 } as React.CSSProperties}>t</span>
            <span className="magic-character" style={{ "--character-index": 16 } as React.CSSProperties}> </span>
            <span className="magic-character" style={{ "--character-index": 17 } as React.CSSProperties}>f</span>
            <span className="magic-character" style={{ "--character-index": 18 } as React.CSSProperties}>o</span>
            <span className="magic-character" style={{ "--character-index": 19 } as React.CSSProperties}>r</span>
            <span className="magic-character" style={{ "--character-index": 20 } as React.CSSProperties}> </span>
          </span>
          <span className="magic-word hero-headline-accent">
            <span className="magic-character" style={{ "--character-index": 21 } as React.CSSProperties}>r</span>
            <span className="magic-character" style={{ "--character-index": 22 } as React.CSSProperties}>e</span>
            <span className="magic-character" style={{ "--character-index": 23 } as React.CSSProperties}>a</span>
            <span className="magic-character" style={{ "--character-index": 24 } as React.CSSProperties}>l</span>
            <span className="magic-character" style={{ "--character-index": 25 } as React.CSSProperties}> </span>
            <span className="magic-character" style={{ "--character-index": 26 } as React.CSSProperties}>l</span>
            <span className="magic-character" style={{ "--character-index": 27 } as React.CSSProperties}>i</span>
            <span className="magic-character" style={{ "--character-index": 28 } as React.CSSProperties}>f</span>
            <span className="magic-character" style={{ "--character-index": 29 } as React.CSSProperties}>e</span>
            <span className="magic-character" style={{ "--character-index": 30 } as React.CSSProperties}>.</span>
          </span>
        </h1>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3">
          <img
            src="/reyansh-star.jpeg"
            alt="Reyansh Dixit logo"
            className="w-8 h-8 rounded-full border border-line/40 object-cover"
          />
          <TextRotate
            texts={taglineTexts}
            mainClassName="text-sm sm:text-base text-ink-secondary tracking-tight"
            splitLevelClassName="overflow-hidden"
            elementLevelClassName="inline-block"
            staggerDuration={0.03}
            rotationInterval={3000}
            loop={true}
            auto={true}
          />
        </div>

        <motion.div
          variants={item}
          className="mt-10 sm:mt-12 flex items-center"
        >
          <ShinyBordersButton
            className="[&>span]:px-5 [&>span]:py-2.5 [&>span]:text-sm"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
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
