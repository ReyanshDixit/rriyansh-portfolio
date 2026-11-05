import { FileDown } from "lucide-react";
import { PERSONAL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-line/40 bg-bg-elevated/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 items-start">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-ink-primary">{PERSONAL.name}</h3>
            <p className="text-sm text-ink-secondary">{PERSONAL.role}</p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-ui text-label mb-1">
              Connect
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Github"
                className="flex items-center justify-center w-10 h-10 rounded-lg font-ui glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all"
              >
                <img src="https://cdn.simpleicons.org/github/334155" alt="Github" className="w-4 h-4" loading="lazy" decoding="async" />
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linkedin"
                className="flex items-center justify-center w-10 h-10 rounded-lg font-ui glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all"
              >
                <img src="https://cdn.simpleicons.org/linkedin/334155" alt="Linkedin" className="w-4 h-4" loading="lazy" decoding="async" />
              </a>
              <a
                href={PERSONAL.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Leetcode"
                className="flex items-center justify-center w-10 h-10 rounded-lg glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-colors"
              >
                <img src="https://cdn.simpleicons.org/leetcode/334155" alt="Leetcode" className="w-4 h-4" loading="lazy" decoding="async" />
              </a>
              <a
                href={`mailto:${PERSONAL.email}`}
                aria-label="Email"
                className="flex items-center justify-center w-10 h-10 rounded-lg font-ui glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all"
              >
                <img src="https://cdn.simpleicons.org/protonmail/334155" alt="Email" className="w-4 h-4" loading="lazy" decoding="async" />
              </a>
              <a
                href={PERSONAL.resumeUrl}
                download="Reyansh-Dixit-Resume.pdf"
                aria-label="Download Resume"
                className="flex items-center justify-center w-10 h-10 rounded-lg font-ui glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all"
              >
                <FileDown className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-line/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-muted text-center sm:text-left">
            © 2026 {PERSONAL.name}. All rights reserved.
          </p>
            <div className="footer-legal-links">
              <a href="/terms-of-service" className="font-ui text-nav">Terms of Service</a>
              <a href="/privacy-policy" className="font-ui text-nav">Privacy Policy</a>
            </div>
        </div>
      </div>
    </footer>
  );
}
