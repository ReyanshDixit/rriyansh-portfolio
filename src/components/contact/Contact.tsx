import { motion } from "framer-motion";
import { PERSONAL } from "@/lib/constants";
import { SectionWrapper } from "@/components/ui/SectionHeading";

const contacts = [
  { label: "LinkedIn", href: PERSONAL.linkedin },
  { label: "Email", href: `mailto:${PERSONAL.email}` },
  { label: "GitHub", href: PERSONAL.github },
  { label: "LeetCode", href: PERSONAL.leetcode },
];

export function Contact({ standalone = false }: { standalone?: boolean }) {
  return (
    <SectionWrapper id="contact">
      <div className="portfolio-copy">
        {standalone ? <h1>Here are the options to connect with me.</h1> :
          <h2><a href="/contact">Here are the options to connect with me.</a></h2>}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-12 flex max-w-xl flex-wrap items-center justify-center gap-4 sm:gap-6"
      >
        {contacts.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            aria-label={label}
            className="social-action-button"
          >
            <span className="text">{label}</span>
          </a>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
