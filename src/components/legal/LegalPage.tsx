import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { PERSONAL } from "@/lib/constants";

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
      "This policy explains what this personal portfolio does with information. The site is built to collect as little as possible. It does not run analytics and it does not sell data.",
    sections: [
      {
        id: "controller",
        title: "Who is responsible",
        text: `${PERSONAL.name} is responsible for this website, published at https://iamreyansh.online. For privacy questions, email ${PERSONAL.email}.`,
      },
      {
        id: "collect",
        title: "What this site stores",
        text: "The only data stored in your browser by this site is a preference cookie named portfolio-cookie-notice. It remembers that you dismissed the cookie notice. It does not identify you, and it is not used for advertising.",
      },
      {
        id: "no-account",
        title: "No accounts or forms",
        text: "There is no account system and no contact form on this website. Nothing you type is sent to a portfolio server. The email, GitHub, LinkedIn, and LeetCode buttons only open those services.",
      },
      {
        id: "third",
        title: "Third parties",
        text: "Pages may request fonts from Google Fonts and public images such as a GitHub avatar. When your browser makes those requests, the provider can see standard connection data, including your IP address. Their own privacy policies apply.",
      },
      {
        id: "cookies",
        title: "Cookies",
        text: "The preference cookie lasts up to one year. You can refuse it by leaving the notice in place, or delete it in your browser settings. The rest of the site still works.",
      },
      {
        id: "retention",
        title: "How long data is kept",
        text: "This website does not keep a database of visitors. The preference cookie stays on your device until it expires or you delete it.",
      },
      {
        id: "rights",
        title: "Your choices",
        text: "You may request an explanation of this policy, ask what data this site holds about you (none, beyond the cookie on your own device), or ask for the cookie notice text to be clarified. Email the address above.",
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
    <div className="legal-doc">
      <header className="legal-doc-bar">
        <a href="/" className="legal-doc-brand" aria-label={`${PERSONAL.name}, home`}>
          <img src="/reyansh-star.jpeg" alt="" />
          <span>{PERSONAL.name}</span>
        </a>
        <nav className="legal-doc-switch" aria-label="Legal pages">
          <a href="/terms-of-service" className={type === "terms" ? "is-current" : undefined} aria-current={type === "terms" ? "page" : undefined}>
            Terms of Service
          </a>
          <a href="/privacy-policy" className={type === "privacy" ? "is-current" : undefined} aria-current={type === "privacy" ? "page" : undefined}>
            Privacy Policy
          </a>
        </nav>
        <a href="/" className="legal-doc-back">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Portfolio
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
          <p className="legal-doc-kicker">{content.kicker}</p>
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

      <footer className="legal-doc-foot">
        <span>© 2026 {PERSONAL.name}</span>
        <a href={type === "terms" ? "/privacy-policy" : "/terms-of-service"}>
          {type === "terms" ? "Read the Privacy Policy" : "Read the Terms of Service"}
        </a>
      </footer>
    </div>
  );
}
