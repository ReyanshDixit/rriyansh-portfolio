import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { LeetcodeIcon } from "@/components/ui/LeetcodeIcon";

const contacts = [
  { label: "LinkedIn", href: PERSONAL.linkedin, icon: Linkedin },
  { label: "Proton Mail", href: `mailto:${PERSONAL.email}`, icon: Mail },
  { label: "GitHub", href: PERSONAL.github, icon: Github },
  { label: "LeetCode", href: PERSONAL.leetcode, icon: LeetcodeIcon },
];

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <SectionHeading label="Connect" title="Let’s build something useful." subtitle="Find me on these platforms." />
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-12 flex max-w-xl flex-wrap items-center justify-center gap-4 sm:gap-6">
        {contacts.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"} aria-label={label} title={label} className="group grid h-20 w-20 place-items-center rounded-2xl border border-line bg-bg-card text-ink-primary shadow-sm transition duration-300 hover:-translate-y-1 hover:border-ink-primary hover:bg-bg-elevated hover:shadow-lg">
            <Icon className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} />
          </a>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
