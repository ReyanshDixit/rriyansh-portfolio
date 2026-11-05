import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { PERSONAL } from "@/lib/constants";

type LegalPageType = "terms" | "privacy";

const pageContent = {
  terms: {
    title: "Terms of Service",
    intro: "These terms govern your use of this personal portfolio website. Please read them carefully.",
    sections: [
      {
        title: "Acceptance of terms",
        text: "By accessing or using this website, you agree to be bound by these Terms of Service. If you do not agree, you may not use this site.",
      },
      {
        title: "Use of the site",
        text: "You may browse this site and follow links to projects, profiles, and other resources. You may not misuse the site, interfere with its operation, or present any work displayed here as your own.",
      },
      {
        title: "Project information",
        text: "Project descriptions, screenshots, and case studies are provided for portfolio and demonstration purposes only. Features, availability, and third-party services referenced may change. Refer to each project's own repository for current details.",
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
        title: "Limitation of liability",
        text: "To the fullest extent permitted by law, the site owner is not liable for any indirect, incidental, or consequential damages arising out of your use of or inability to use this site.",
      },
      {
        title: "Governing law",
        text: "These terms are governed by and construed in accordance with the laws applicable in India, without regard to conflict-of-law principles.",
      },
      {
        title: "Contact",
        text: `Questions about these terms? Email ${PERSONAL.email}.`,
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "Your privacy matters. This portfolio collects very little information about you.",
    sections: [
      {
        title: "Information this site stores",
        text: "A small preference cookie remembers whether you dismissed the cookie notice. It does not identify you, and this site does not use analytics or advertising cookies.",
      },
      {
        title: "Messages and contact links",
        text: "Contact links open your email application or an external profile. This website does not operate a contact form and does not collect messages directly.",
      },
      {
        title: "Third-party content",
        text: "Some social icons and assets load from third-party providers such as GitHub and Google Fonts. Those providers may receive standard connection data such as your IP address when your browser requests those assets.",
      },
      {
        title: "Your choices",
        text: "You can block or clear cookies in your browser. The site remains usable if you do. External links are optional.",
      },
      {
        title: "Data retention",
        text: "No personal data is stored by this website beyond the preference cookie described above.",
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
        <span className="legal-eyebrow font-ui text-label">REYANSH DIXIT · PORTFOLIO</span>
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
