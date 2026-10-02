"use client";

import { motion } from "framer-motion";

export interface TextRollProps {
  text: string;
  className?: string;
  /** Extra delay before the first character rolls in (seconds). */
  delay?: number;
  /** Stagger between characters (seconds). */
  stagger?: number;
}

/**
 * Text Roll — characters roll in with a 3D perspective flip,
 * each letter animating independently for a tactile reveal effect.
 * Inspired by the MIT-licensed 21st.dev "text-roll" component.
 */
export function TextRoll({ text, className, delay = 0, stagger = 0.03 }: TextRollProps) {
  const chars = Array.from(text);

  return (
    <span
      className={"inline-block whitespace-pre-wrap " + (className ?? "")}
      style={{ perspective: 800 }}
      aria-label={text}
    >
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          aria-hidden="true"
          className="inline-block will-change-transform"
          style={{ transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, rotateX: -95, y: "0.35em" }}
          animate={{ opacity: 1, rotateX: 0, y: "0em" }}
          transition={{
            delay: delay + i * stagger,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export default TextRoll;
