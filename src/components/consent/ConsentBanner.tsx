import { useState } from "react";
import { reportVisit } from "@/lib/visit";

const CONSENT_KEY = "portfolio-consent";
export type ConsentChoice = "accepted" | "rejected";

export function readConsent(): ConsentChoice | "unset" {
  const value = window.localStorage.getItem(CONSENT_KEY);
  return value === "accepted" || value === "rejected" ? value : "unset";
}

function saveConsent(choice: ConsentChoice) {
  window.localStorage.setItem(CONSENT_KEY, choice);
  document.cookie = `${CONSENT_KEY}=${choice}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`;
  window.dispatchEvent(new CustomEvent("portfolio-consent-change", { detail: choice }));
  if (choice === "accepted") reportVisit();
}

export function ConsentBanner() {
  const [choice, setChoice] = useState<ConsentChoice | "unset">(() => readConsent());
  const [preferences, setPreferences] = useState(false);
  if (choice !== "unset") return null;
  const choose = (next: ConsentChoice) => { saveConsent(next); setChoice(next); };
  return <aside className="consent-banner" aria-labelledby="consent-title"><div><h2 id="consent-title">Privacy choices</h2><p>Essential storage keeps your privacy choice. If you accept optional visit reporting, your browser sends a technical visit request to this site. See the Privacy Policy for details.</p>{preferences && <div className="consent-preferences"><p><strong>Essential storage</strong> Always active for this preference.</p><p><strong>Visit reporting</strong> Optional. Choose Accept to enable it or Reject to keep it off.</p></div>}<div className="consent-actions"><button type="button" onClick={() => choose("accepted")}>Accept</button><button type="button" onClick={() => choose("rejected")}>Reject</button><button type="button" onClick={() => setPreferences((open) => !open)} aria-expanded={preferences}>Preferences</button><a href="/privacy-policy">Privacy policy</a></div></div></aside>;
}

export function ConsentPreferences() {
  const [choice, setChoice] = useState<ConsentChoice | "unset">(() => readConsent());
  const choose = (next: ConsentChoice) => { saveConsent(next); setChoice(next); };
  return <section className="consent-manager" aria-labelledby="consent-manager-title"><h2 id="consent-manager-title">Manage privacy choices</h2><p>Current choice: <strong>{choice === "unset" ? "not selected" : choice}</strong>.</p><div className="consent-actions"><button type="button" onClick={() => choose("accepted")}>Allow visit reporting</button><button type="button" onClick={() => choose("rejected")}>Turn off visit reporting</button></div></section>;
}
