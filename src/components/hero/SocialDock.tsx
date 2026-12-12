import React from "react";
import { BrandLogo } from "../ui/BrandLogo";
import { BrandHome } from "../ui/StackedLogo";
import { PERSONAL } from "../../lib/constants";

type Network = "github" | "linkedin" | "whatsapp" | "gmail";

function SocialLink({ brand, label, href }: { brand: Network; label: string; href: string }) {
  return (
    <a className={`social-dock-link social-dock-${brand}`} href={href} aria-label={label}>
      <BrandLogo brand={brand} className="social-dock-icon" />
    </a>
  );
}

export function SocialDock() {
  return (
    <header className="social-dock">
      <nav className="social-dock-inner" aria-label="Social links">
        <BrandHome />
        <SocialLink brand="github" label="GitHub" href={PERSONAL.github} />
        <SocialLink brand="linkedin" label="LinkedIn" href={PERSONAL.linkedin} />
        <SocialLink brand="whatsapp" label="WhatsApp" href={PERSONAL.whatsapp} />
        <SocialLink brand="gmail" label="Email" href={`mailto:${PERSONAL.email}`} />
      </nav>
    </header>
  );
}
