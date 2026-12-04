import { ConsentPreferences } from "@/components/consent/ConsentBanner";
export function LegalPage({type}:{type:"privacy"|"terms"}) {
  const privacy = type === "privacy";
  return <main className="legal-sheet"><a href="/">Back to portfolio</a><h1>{privacy ? "Privacy Policy" : "Terms of Service"}</h1>
    {privacy ? <><h2>Site delivery</h2><p>Your browser shares connection information with the hosting provider to load this site and with Google Fonts to display typefaces.</p><h2>Privacy choices</h2><p>This site stores your reporting preference in your browser. You can change your choice below.</p><ConsentPreferences/><h2>Contact</h2><p>When you contact me, your chosen messaging provider handles the message.</p></> :
    <><h2>Using this portfolio</h2><p>You can browse projects, follow credential links and contact me about my work.</p><h2>Project licenses</h2><p>Check each repository’s license before using its code. Brand marks belong to their respective owners.</p><h2>External services</h2><p>Linked repositories, credentials and messaging platforms have their own terms.</p></>}
    <a href="mailto:riyanshs@proton.me">riyanshs@proton.me</a></main>;
}