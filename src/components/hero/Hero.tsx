import { motion } from "framer-motion";
import { ArrowRight, FileDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { ShinyBordersButton } from "@/components/ui/shiny-borders-button";
import GlowHorizonFM from "@/components/ui/glow-horizon";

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
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center"
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-line/50 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs md:text-sm font-medium text-ink-secondary tracking-wide">
            {PERSONAL.subtitle}
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-balance max-w-4xl"
        >
          Turning ideas into{" "}
          <span className="inline-block text-accent-gradient text-[0.94em]">real software.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 text-base md:text-lg text-ink-secondary leading-relaxed max-w-2xl text-balance"
        >
          Reyansh's here! Also you can call me Rey, CSE Student and Problem solver.
          Happyily Committed. Build system with proper workflow.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <ShinyBordersButton onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}>
            View Projects
            <ArrowRight className="w-4 h-4" />
          </ShinyBordersButton>
          <ShinyBordersButton onClick={() => window.open(PERSONAL.resumeUrl, "_blank")}>
            <FileDown className="w-4 h-4" />
            Download Resume
          </ShinyBordersButton>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex items-center gap-6"
        >
          <SocialLink href={PERSONAL.github} icon={<Github className="w-5 h-5" />} label="GitHub" />
          <SocialLink
            href={PERSONAL.linkedin}
            icon={<Linkedin className="w-5 h-5" />}
            label="LinkedIn"
          />
          <SocialLink
            href={`mailto:${PERSONAL.email}`}
            icon={<Mail className="w-5 h-5" />}
            label="Email"
          />
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 inline-flex items-center gap-2 text-sm text-ink-muted"
        >
          <MapPin className="w-4 h-4 text-accent" />
          {PERSONAL.location}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-line-light flex items-start justify-center p-1.5"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-1 h-2 rounded-full bg-accent" />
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
