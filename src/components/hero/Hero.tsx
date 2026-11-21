import { GlassReveal21st } from "@/components/ui/liquid-glass-logo-reveal";
import { motion } from "framer-motion";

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
        <h1 className="hero-headline">Building intelligent systems.</h1>
        <p className="hero-role">I build polished web experiences, AI agents, and automation tools that turn ideas into useful products.</p>

        <motion.div
          variants={item}
          className="mt-10 sm:mt-12 flex items-center"
        >
          <button
            type="button"
            className="hero-project-button"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
          </button>
        </motion.div>

      </motion.div>
    </section>
  );
}
