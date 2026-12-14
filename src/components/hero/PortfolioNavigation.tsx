import { profile } from "../../data/profile";

const links = [
  { label: "Projects", href: "/projects" },
  { label: "Case Studies", href: "/work" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
] as const;

export function PortfolioNavigation() {
  return <nav className="intro-page-links" aria-label="Portfolio pages">
    {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
  </nav>;
}

export function PortfolioPortrait() {
  return <img className="intro-portrait" src={profile.portraitFile} alt="Reyansh Dixit" width="72" height="72" decoding="async" />;
}
