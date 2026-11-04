import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { LeetcodeIcon } from "@/components/ui/LeetcodeIcon";

const contacts = [
  { label: "LinkedIn", href: PERSONAL.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${PERSONAL.email}`, icon: Mail },
  { label: "GitHub", href: PERSONAL.github, icon: Github },
  { label: "LeetCode", href: PERSONAL.leetcode, icon: LeetcodeIcon },
];

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <SectionHeading label="Connect" title="Have an idea? Say hello." subtitle="The fastest way to reach me is right here." />
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-12 flex max-w-xl flex-wrap items-center justify-center gap-4 sm:gap-6">
        {contacts.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"} className="contact-card">
            <Icon className="contact-icon" aria-hidden="true" />
            <span className="font-ui text-label">{label}</span>
          </a>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
