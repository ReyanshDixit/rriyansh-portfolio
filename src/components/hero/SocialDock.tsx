import React from "react";
import { BrandLogo } from "../ui/BrandLogo";
import { contactActions } from "./IntroContactLinks";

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
        <SocialLink brand="github" label="GitHub" href={contactActions.github.href} />
        <SocialLink brand="linkedin" label="LinkedIn" href={contactActions.linkedin.href} />
        <SocialLink brand="whatsapp" label="WhatsApp" href={contactActions.whatsapp.href} />
        <SocialLink brand="gmail" label="Email" href={contactActions.gmail.href} />
      </nav>
    </header>
  );
}
