export function LegalPage({type}:{type:"privacy"|"terms"}) {
  const privacy = type === "privacy";
  return <main className="legal-sheet"><h1>{privacy ? "Privacy Policy" : "Terms of Service"}</h1>
    {privacy ? <><p>Your browser shares connection information with the hosting provider to load this site and with Google Fonts to display typefaces.</p><p>This site stores your reporting preference in your browser.</p><p>When you contact me, your chosen messaging provider handles the message.</p></> :
    <><p>You can browse projects, follow credential links and contact me about my work.</p><p>Check each repository’s license before using its code. Brand marks belong to their respective owners.</p><p>Linked repositories, credentials and messaging platforms have their own terms.</p></>}
    <a href="mailto:riyanshs@proton.me">riyanshs@proton.me</a></main>;
}