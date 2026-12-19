import { PERSONAL } from "../../lib/constants";

const gmailCompose = new URL("https://mail.google.com/mail/");
gmailCompose.search = new URLSearchParams({
  view: "cm",
  fs: "1",
  to: PERSONAL.email,
  su: "Project inquiry from your portfolio",
  body: "Hi Reyansh,\n\nI found your portfolio and would like to discuss a project.\n\n",
}).toString();

export const introContactLinks = [
  { label: "Open LinkedIn", href: PERSONAL.linkedin },
  { label: "Open GitHub", href: PERSONAL.github },
  { label: "Open WhatsApp", href: PERSONAL.whatsapp },
  { label: "Open Mail", href: gmailCompose.href },
] as const;

export function IntroContactLinks() {
  return (
    <nav className="intro-editorial-actions" aria-label="Contact Reyansh">
      {introContactLinks.map(({ label, href }) => (
        <a key={label} className="intro-editorial-action" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
      ))}
    </nav>
  );
}
