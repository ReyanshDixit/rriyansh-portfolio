import { PERSONAL } from "@/lib/constants";
import { BrandLogo } from "@/components/ui/BrandLogo";

const contacts = [
  ["linkedin", "LinkedIn Connect", PERSONAL.linkedin],
  ["github", "GitHub Connect", PERSONAL.github],
  ["gmail", "Email", `mailto:${PERSONAL.email}`],
  ["whatsapp", PERSONAL.phone, PERSONAL.whatsapp],
] as const;

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <section id="contact" className="sketch"><Heading>Connect <span>with me</span></Heading><div className="social-strip">{contacts.map(([brand,label,href]) =>
    <a key={brand} href={href} aria-label={brand === "whatsapp" ? "WhatsApp Business "+label : label}><BrandLogo brand={brand} className="brand-mark"/></a>
  )}</div></section>;
}