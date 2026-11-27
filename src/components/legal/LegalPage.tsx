import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { ConsentPreferences } from "@/components/consent/ConsentBanner";

type LegalPageType = "terms" | "privacy";

const EFFECTIVE = "7 November 2026";

const pageContent = {
  terms: {
    title: "Terms of Service",
    kicker: "Terms",
    intro:
      "These Terms of Service explain the rules for using the personal portfolio of Reyansh Dixit at iamreyansh.online. By visiting the site, you agree to these terms.",
    sections: [
      {
        id: "acceptance",
        title: "Acceptance of these terms",
        text: "If you browse, scroll, or follow a link on this website, you agree to these Terms of Service. If you do not agree, please leave the site. These terms apply to the portfolio itself, not to third-party websites that open from it.",
      },
      {
        id: "who",
        title: "Who operates this site",
        text: `This portfolio is operated by ${PERSONAL.name}, a computer science student and independent developer based in India. The site is a personal showcase of projects, skills, and contact details. It is not a company storefront and it does not sell products.`,
      },
      {
        id: "use",
        title: "Permitted use",
        text: "You may read the pages, view project case studies, and use the links to email, GitHub, LinkedIn, and LeetCode. You may not copy the work and present it as your own, probe or disrupt the site, or use any automated means to overload it.",
      },
      {
        id: "projects",
        title: "Projects and case studies",
        text: "Descriptions, screenshots, and case studies are for demonstration. They describe work as built at the time of writing. Features, repositories, and third-party tools can change. The linked source repository is the current reference for each project.",
      },
      {
        id: "ip",
        title: "Intellectual property",
        text: "The writing, layout, and original project materials on this site belong to Reyansh Dixit unless a credit says otherwise. Brand names and logos of GitHub, LinkedIn, Google, LeetCode, and others belong to their owners and are used only to identify those services.",
      },
      {
        id: "links",
        title: "Links to other sites",
        text: "GitHub, LinkedIn, LeetCode, and email links leave this website. Those services have their own terms and privacy policies. Opening them is your choice.",
      },
      {
        id: "warranty",
        title: "No warranty",
        text: "The site is provided as available. There is no promise that it will always be online, error-free, or fit for a particular purpose. Project screenshots may differ from the latest code.",
      },
      {
        id: "liability",
        title: "Limitation of liability",
        text: "To the fullest extent allowed by Indian law, the site owner is not liable for indirect, incidental, or consequential loss that comes from using, or being unable to use, this website or the external links on it.",
      },
      {
        id: "law",
        title: "Governing law",
        text: "These terms are governed by the laws of India. Courts in India have jurisdiction over disputes that relate to this website.",
      },
      {
        id: "changes",
        title: "Changes",
        text: `These terms may be updated by publishing a new version on this page. The effective date above will change when that happens. Continued use of the site after an update means you accept the revised terms.`,
      },
      {
        id: "contact",
        title: "Contact",
        text: `Questions about these terms can be sent to ${PERSONAL.email}.`,
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    kicker: "Privacy",
    intro:
      "This policy explains what this personal portfolio does with information. A visit can send your IP address, approximate location, and connection type to the site owner on Telegram. It is not sold and it is not used for advertising.",
    sections: [
      {
        id: "controller",
        title: "Who is responsible",
        text: `${PERSONAL.name} is responsible for this website, published at https://iamreyansh.online. For privacy questions, email ${PERSONAL.email}.`,
      },
      {
        id: "collect",
        title: "What this site stores",
        text: "A cookie named rd_vid identifies the browser for up to one year. The notice cookie only remembers that you closed this message. Neither cookie is used for advertising.",
      },
      {
        id: "no-account",
        title: "No accounts or forms",
        text: "On a visit, the site reads the IP address, approximate place, network provider, and whether the connection looks like mobile data, Wi-Fi, or a wired office network. That note is sent only to the site owner's Telegram chat. Link-preview bots are ignored.",
      },
      {
        id: "third",
        title: "Third parties",
        text: "Pages may request fonts from Google Fonts and public images such as a GitHub avatar. When your browser makes those requests, the provider can see standard connection data, including your IP address. Their own privacy policies apply.",
      },
      {
        id: "cookies",
        title: "Cookies",
        text: "The visit cookie lasts up to one year. Every visit from any device sends one note. You can delete the cookie in your browser settings. The rest of the site still works.",
      },
      {
        id: "retention",
        title: "How long data is kept",
        text: "Visit notes are delivered to Telegram and are not stored in a portfolio database. The cookies stay on your device until they expire or you delete them.",
      },
      {
        id: "rights",
        title: "Your choices",
        text: "You may email the address above to ask what a visit sends (IP address, approximate place, and connection type) or to ask for this notice to be clarified.",
      },
      {
        id: "changes",
        title: "Updates to this policy",
        text: "If this policy changes, the new version will be posted on this page with a new effective date.",
      },
      {
        id: "contact",
        title: "Contact",
        text: `Privacy questions: ${PERSONAL.email}.`,
      },
    ],
  },
} satisfies Record<
  LegalPageType,
  { title: string; kicker: string; intro: string; sections: { id: string; title: string; text: string }[] }
>;

export function LegalPage({ type }: { type: LegalPageType }) {
  const content = pageContent[type];

  useEffect(() => {
    document.title = `${content.title} | ${PERSONAL.name}`;
    window.scrollTo(0, 0);
  }, [content.title]);

  return (
    <div className={`legal-doc legal-doc-${type}`}>
      <header className="legal-doc-bar">
        <a href="/" className="legal-doc-brand" aria-label={`${PERSONAL.name}, home`}>
          <img src="/reyansh-star.jpeg" alt="" width="720" height="720" />
          <span>{PERSONAL.name}</span>
        </a>
        <a href="/" className="legal-doc-back">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </a>
      </header>

      <div className="legal-doc-layout">
        <aside className="legal-doc-toc">
          <p>On this page</p>
          <ol>
            {content.sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="legal-doc-article">
          <h1>{content.title}</h1>
          <p className="legal-doc-meta">Effective {EFFECTIVE}</p>
          <p className="legal-doc-intro">{content.intro}</p>
          {content.sections.map((section, index) => (
            <section key={section.id} id={section.id}>
              <h2>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </h2>
              <p>{section.text}</p>
            </section>
          ))}
        </article>
      </div>

      {type === "privacy" && <div className="legal-doc-consent"><ConsentPreferences /></div>}

      <footer className="legal-doc-foot">
        <span>© 2026 {PERSONAL.name}</span>
        <a href={type === "terms" ? "/privacy-policy" : "/terms-of-service"}>
          {type === "terms" ? "Read the Privacy Policy" : "Read the Terms of Service"}
        </a>
      </footer>
    </div>
  );
}
