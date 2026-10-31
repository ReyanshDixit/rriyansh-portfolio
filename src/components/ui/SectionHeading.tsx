import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  const titleWords = title.split(/\s+/);
  const subtitleWords = subtitle?.split(/\s+/) ?? [];
  const titleVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.045 } },
  };
  const wordVariants = {
    hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center mx-auto max-w-3xl" : "items-start text-left"
      } ${className ?? ""}`}
    >
      {label && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-[0.2em] uppercase text-accent"
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        initial="hidden"
        whileInView="visible"
        variants={titleVariants}
        viewport={{ once: true, margin: "-60px" }}
        aria-label={title}
        className="text-3xl md:text-4xl font-bold tracking-tight text-balance leading-[1.1]"
      >
        {titleWords.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            aria-hidden="true"
            variants={wordVariants}
            className="mr-[0.24em] inline-block"
          >
            {word}
          </motion.span>
        ))}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial="hidden"
          whileInView="visible"
          variants={titleVariants}
          viewport={{ once: true, margin: "-60px" }}
          aria-label={subtitle}
          className="text-base md:text-lg text-ink-secondary leading-relaxed max-w-2xl"
        >
          {subtitleWords.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              aria-hidden="true"
              variants={wordVariants}
              className="mr-[0.28em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
      )}
    </div>
  );
}

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function SectionWrapper({ id, children, className }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`relative w-full py-14 md:py-20 px-4 md:px-6 ${className ?? ""}`}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
