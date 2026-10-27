"use client";

import { AnimatePresence, motion, type TargetAndTransition, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Preset = "blur" | "fade" | "slide";

type TextEffectProps = {
  children: string;
  per?: "word" | "char" | "line";
  as?: "p" | "span" | "h1" | "h2" | "h3";
  className?: string;
  preset?: Preset;
  delay?: number;
};

const presets: Record<Preset, { container: Variants; item: Variants }> = {
  blur: { container: { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.035 } } }, item: { hidden: { opacity: 0, filter: "blur(12px)" }, visible: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.45 } } } },
  fade: { container: { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.035 } } }, item: { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.35 } } } },
  slide: { container: { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.04 } } }, item: { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } } },
};

export function TextEffect({ children, per = "word", as = "p", className, preset = "blur", delay = 0 }: TextEffectProps) {
  const segments = per === "line" ? children.split("\n") : per === "word" ? children.split(/(\s+)/) : children.split("");
  const MotionTag = motion[as] as typeof motion.p;
  const selected = presets[preset];
  const visible = selected.container.visible as TargetAndTransition;

  return (
    <AnimatePresence mode="popLayout">
      <MotionTag initial="hidden" animate="visible" variants={{ hidden: selected.container.hidden, visible: { ...visible, transition: { ...visible.transition, delayChildren: delay } } }} aria-label={per === "line" ? undefined : children} className={cn("whitespace-pre-wrap", className)}>
        {segments.map((segment, index) => <motion.span key={`${segment}-${index}`} aria-hidden="true" variants={selected.item} className={per === "line" ? "block" : "inline-block whitespace-pre"}>{segment}</motion.span>)}
      </MotionTag>
    </AnimatePresence>
  );
}
