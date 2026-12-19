import { useEffect, useState } from "react";
import { PERSONAL } from "../../lib/constants";

const gmailCompose = new URL("https://mail.google.com/mail/");
gmailCompose.search = new URLSearchParams({
  view: "cm",
  fs: "1",
  to: PERSONAL.email,
  su: "Project inquiry from your portfolio",
  body: "Hi Reyansh,\n\nI found your portfolio and would like to discuss a project.\n\n",
}).toString();

export const contactActions = {
  github: { label: "Open GitHub", href: PERSONAL.github },
  linkedin: { label: "Open LinkedIn", href: PERSONAL.linkedin },
  whatsapp: { label: "Open WhatsApp", href: PERSONAL.whatsapp },
  gmail: { label: "Open Mail", href: gmailCompose.href },
} as const;

const rotatingActions = Object.values(contactActions);

export function IntroContactLinks() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (hovered || focused) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!document.hidden && !reducedMotion.matches) {
        setIndex(previous => (previous + 1) % rotatingActions.length);
      }
    }, 3000);
    return () => window.clearInterval(timer);
  }, [hovered, focused]);

  const action = rotatingActions[index];
  return (
    <div className="intro-editorial-actions">
      <a className="intro-editorial-action intro-rotating-contact"
        href={action.href} target="_blank" rel="noopener noreferrer"
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
        <span key={action.label} className="intro-rotating-label">{action.label}</span>
      </a>
    </div>
  );
}
