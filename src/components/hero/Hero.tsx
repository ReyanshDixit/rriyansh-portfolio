import { GlassReveal21st } from "@/components/ui/liquid-glass-logo-reveal";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { ShinyBordersButton } from "@/components/ui/shiny-borders-button";
import { BrandLogo } from "@/components/ui/BrandLogo";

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
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-hero mx-auto flex flex-col items-center text-center"
      >
        <GlassReveal21st />
        <motion.h1 variants={headingContainer} className="hero-name rubik-fade-title">
          <motion.span variants={wordVariants}>Building </motion.span>
          <motion.span variants={wordVariants} className="hero-name-highlight">intelligent systems.</motion.span>
        </motion.h1>
        <p className="hero-role">Full-stack interfaces, AI agents, and thoughtful automation.</p>

        <motion.div
          variants={item}
          className="mt-10 sm:mt-12 flex items-center"
        >
          <ShinyBordersButton
            className="[&>span]:px-5 group"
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
          <SocialLink href={PERSONAL.github} brand="github" label="GitHub" />
          <SocialLink href={PERSONAL.linkedin} brand="linkedin" label="LinkedIn" />
          <SocialLink href={PERSONAL.leetcode} brand="leetcode" label="LeetCode" />
          <SocialLink href={`mailto:${PERSONAL.email}`} brand="gmail" label="Email" />
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 sm:mt-12 inline-flex items-center gap-2 text-sm text-ink-muted"
        >
        </motion.div>
      </motion.div>
    </section>
  );
}

function SocialLink({
  href,
  brand,
  label,
}: {
  href: string;
  brand: "github" | "linkedin" | "leetcode" | "gmail";
  label: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      aria-label={label}
      className="flex items-center justify-center w-11 h-11 rounded-xl glass border border-line/50 font-ui text-ink-secondary hover:text-accent hover:border-accent/30 transition-all duration-200 hover:scale-105"
    >
      <BrandLogo brand={brand} className="h-5 w-5" />
    </a>
  );
}
