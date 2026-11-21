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

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col items-center overflow-hidden px-4 pb-12 pt-4 sm:px-6 sm:pb-16 sm:pt-6"
    >
      <img
        src="/hero-banner.jpg"
        alt="Metallic R monogram with a violet glow"
        width={1536}
        height={512}
        fetchPriority="high"
        className="mb-4 block aspect-[1.85/1] h-auto w-full max-w-[1440px] rounded-2xl object-cover shadow-[0_14px_40px_rgba(11,11,11,0.18)] sm:mb-6 sm:aspect-[3/1] sm:rounded-3xl"
      />
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-hero mx-auto flex flex-col items-center text-center"
      >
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
