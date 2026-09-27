import { Github, Linkedin, Mail, FileDown, ArrowUp } from "lucide-react";
import { PERSONAL, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-line/40 bg-bg-elevated/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-3 items-start">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-ink-primary">{PERSONAL.name}</h3>
            <p className="text-sm text-ink-secondary">{PERSONAL.role}</p>
            <p className="text-sm text-ink-muted">{PERSONAL.location}</p>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-1">
              Navigation
            </h4>
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-ink-secondary hover:text-ink-primary transition-colors text-left"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-1">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center justify-center w-10 h-10 rounded-lg glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center justify-center w-10 h-10 rounded-lg glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL.email}`}
                aria-label="Email"
                className="flex items-center justify-center w-10 h-10 rounded-lg glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL.resumeUrl}
                download
                aria-label="Download Resume"
                className="flex items-center justify-center w-10 h-10 rounded-lg glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all"
              >
                <FileDown className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-line/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-muted text-center sm:text-left">
            &copy; 2030 {PERSONAL.name}. Built with curiosity and code.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary hover:text-ink-primary transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
