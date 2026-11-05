import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { PERSONAL } from "@/lib/constants";

type LegalPageType = "terms" | "privacy";

const pageContent = {
  terms: {
    title: "Terms of Service",
    intro: "A few clear ground rules for using this personal portfolio.",
    sections: [
      {
        title: "Using this website",
        text: "You may browse this site and follow links to projects, profiles, and other resources. Please do not misuse the site, interfere with its operation, or present my work as your own.",
      },
      {
        title: "Project information",
        text: "Project descriptions and screenshots are provided for portfolio and demonstration purposes. Features, availability, and third-party services may change. Check each project's own page or repository for current details.",
      },
      {
        title: "External services",
        text: "Links to GitHub, LinkedIn, LeetCode, and other services lead to sites operated by their respective owners. Their terms and privacy practices apply when you visit them.",
      },
      {
        title: "No warranties",
        text: "This personal website is provided as available, without guarantees that it will always be uninterrupted, error-free, or suitable for a particular purpose.",
      },
      {
        title: "Contact",
        text: `Questions about these terms? Email ${PERSONAL.email}.`,
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "Your privacy matters. This portfolio collects very little information.",
    sections: [
      {
        title: "Information this site stores",
        text: "A small preference cookie remembers whether you dismissed the cookie notice. It does not identify you, and this site does not use analytics or advertising cookies.",
      },
      {
        title: "Messages and contact links",
        text: "Contact links open your email application or an external profile. This website does not operate a contact form or collect messages directly.",
      },
      {
        title: "Third-party content",
        text: "Some skill and social icons load from Simple Icons, the profile image loads from GitHub, and fonts load from Google Fonts. Those providers may receive standard connection data such as your IP address when your browser requests those assets.",
      },
      {
        title: "Your choices",
        text: "You can block or clear cookies in your browser. The site remains usable if you do. External links are optional.",
      },
      {
        title: "Contact",
        text: `For privacy questions, email ${PERSONAL.email}.`,
      },
    ],
  },
} satisfies Record<LegalPageType, { title: string; intro: string; sections: { title: string; text: string }[] }>;

export function LegalPage({ type }: { type: LegalPageType }) {
  const content = pageContent[type];

  useEffect(() => {
    document.title = `${content.title} | ${PERSONAL.name}`;
  }, [content.title]);

  return (
    <main className="legal-page">
      <header className="legal-header">
        <a href="/" className="site-nav-brand" aria-label={`${PERSONAL.name}, home`}>
          <span className="site-nav-brand-mark"><img src="/reyansh-star.jpeg" alt="" /></span>
        </a>
        <a href="/" className="legal-back-link"><ArrowLeft className="h-4 w-4" /> Back to portfolio</a>
      </header>
      <article className="legal-content">
        <span className="legal-eyebrow font-ui text-label">REYANSH DIXIT · UPDATED NOVEMBER 1, 2026</span>
        <h1 className="text-h1">{content.title}</h1>
        <p className="legal-intro">{content.intro}</p>
        <div className="legal-sections">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-h2">{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
      </article>
      <footer className="legal-footer">
        <span>© 2026 {PERSONAL.name}. All rights reserved.</span>
        <a href={type === "terms" ? "/privacy-policy" : "/terms-of-service"}>
          {type === "terms" ? "Privacy Policy" : "Terms of Service"}
        </a>
      </footer>
    </main>
  );
}
