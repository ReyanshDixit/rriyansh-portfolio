import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

const contacts = [
  { label: "LinkedIn", href: PERSONAL.linkedin, icon: Linkedin },
  { label: "Proton Mail", href: `mailto:${PERSONAL.email}`, icon: Mail },
  { label: "GitHub", href: PERSONAL.github, icon: Github },
];

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <SectionHeading label="Connect" title="Let’s build something useful." subtitle="Find me on these platforms." />
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }} className="mx-auto mt-12 flex max-w-xl items-center justify-center gap-4 sm:gap-6">
        {contacts.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"} aria-label={label} title={label} className="group grid h-20 w-20 place-items-center rounded-2xl border border-[#451111]/15 bg-white/65 text-ink-primary shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent hover:bg-[#E6ACAC]/40 hover:shadow-lg">
            <Icon className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} />
          </a>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
