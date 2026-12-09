import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";

const letter = {
  hidden: { opacity: 0, filter: "blur(12px)", y: 10 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.6 } },
};

export function BlurReveal({ children, delay = 0 }: { children: string; delay?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;
  return (
    <motion.span className="blur-reveal" initial="hidden" animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.02, delayChildren: delay } } }}>
      <span className="sr-only">{children}</span>
      {children.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="blur-word" aria-hidden="true">
            {Array.from(word).map((character, j) => (
              <motion.span key={j} className="blur-letter" variants={letter}>{character}</motion.span>
            ))}
          </span>
        </Fragment>
      ))}
    </motion.span>
  );
}
