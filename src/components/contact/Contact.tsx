import { PERSONAL } from "@/lib/constants";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SectionWrapper } from "@/components/ui/SectionHeading";

const contacts = [
  ["linkedin", "LinkedIn Connect", PERSONAL.linkedin],
  ["github", "GitHub Connect", PERSONAL.github],
  ["gmail", "Email", `mailto:${PERSONAL.email}`],
  ["whatsapp", PERSONAL.phone, PERSONAL.whatsapp],
] as const;

export function Contact({ standalone = false }: { standalone?: boolean }) {
  return (
    <SectionWrapper id="contact">
      <div className="portfolio-copy">
        {standalone ? <h1>Here are the options to connect with me.</h1> :
          <h2><a className="contact-heading-link" href="/contact">Here are the options to connect with me.</a></h2>}
        <ul className="contact-lines">
          {contacts.map(([brand, label, href]) => (
            <li key={brand}>
              <a className="icon-link contact-link" href={href} target={brand === "gmail" ? undefined : "_blank"} rel={brand === "gmail" ? undefined : "noopener noreferrer"} aria-label={brand === "whatsapp" ? `WhatsApp Business ${PERSONAL.phone}` : label}>
                <span className="contact-icon-shell"><BrandLogo brand={brand} className="link-mark" /></span>
                <span className="contact-label">{label}</span>
                <span className="contact-tap" aria-hidden="true">Tap me</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
