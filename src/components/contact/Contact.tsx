import { motion } from "framer-motion";
import { PERSONAL } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { BrandLogo } from "@/components/ui/BrandLogo";

const contacts = [
  { label: "LinkedIn", href: PERSONAL.linkedin, brand: "linkedin" as const },
  { label: "Email", href: `mailto:${PERSONAL.email}`, brand: "gmail" as const },
  { label: "GitHub", href: PERSONAL.github, brand: "github" as const },
  { label: "LeetCode", href: PERSONAL.leetcode, brand: "leetcode" as const },
];

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <SectionHeading label="Connect" title="Have an idea? Say hello." subtitle="The fastest way to reach me is right here." />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-12 flex max-w-xl flex-wrap items-center justify-center gap-4 sm:gap-6"
      >
        {contacts.map(({ label, href, brand }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            aria-label={label}
            className="contact-card flex items-center justify-center w-11 h-11 rounded-xl glass border border-line/50 font-ui text-ink-secondary hover:text-accent hover:border-accent/30 transition-all duration-200 hover:scale-105"
          >
            <BrandLogo brand={brand} className="h-5 w-5" />
          </a>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
