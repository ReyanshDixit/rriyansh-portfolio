import { ConsentPreferences } from "../consent/ConsentBanner";
import { PERSONAL } from "@/lib/constants";

export function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const privacy = type === "privacy";
  return (
    <main className="legal-sheet">
      <h1>{privacy ? "Privacy Policy" : "Terms of Service"}</h1>
      {privacy ? <>
        <h2>Visiting the portfolio</h2>
        <p>Your browser connects to the hosting provider to load this site and to Google Fonts to display its typefaces. Opening a linked repository or live demo takes you to the provider that operates it.</p>
        <h2>Privacy preferences</h2>
        <p>This site saves your reporting choice in a first-party cookie and browser storage. Optional visit reporting requires your consent. You can change your choice below.</p>
        <ConsentPreferences />
        <h2>Getting in touch</h2>
        <p>If you contact me by email or a linked messaging service, that provider processes the message. I use the details you share to respond to your enquiry.</p>
      </> : <>
        <h2>Using the portfolio</h2>
        <p>You can explore the published projects, read their case studies and use the contact links to discuss my work. Project previews illustrate example workflows.</p>
        <h2>Source code and demos</h2>
        <p>Each repository sets its own licensing conditions. Check its license and setup instructions before copying or deploying code. Third-party services and live demos may have separate terms.</p>
        <h2>Questions</h2>
        <p>For questions about a project or permission to reuse portfolio material, contact Reyansh Dixit by email.</p>
      </>}
      <a href={`mailto:${PERSONAL.email}`}>{PERSONAL.email}</a>
    </main>
  );
}
