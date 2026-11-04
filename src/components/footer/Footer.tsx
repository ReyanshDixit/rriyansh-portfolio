import { Github, Linkedin, Mail, FileDown } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { LeetcodeIcon } from "@/components/ui/LeetcodeIcon";

export function Footer() {
  return (
    <footer className="relative border-t border-line/40 bg-bg-elevated/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 items-start">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-ink-primary">{PERSONAL.name}</h3>
            <p className="text-sm text-ink-secondary">{PERSONAL.role}</p>
            <p className="text-sm text-ink-muted">{PERSONAL.location}</p>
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
                href={PERSONAL.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex items-center justify-center w-10 h-10 rounded-lg glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-colors"
              >
                <LeetcodeIcon className="w-4 h-4" />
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
                download="Reyansh-Dixit-Resume.pdf"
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
            @ 2026 {PERSONAL.name}. All right reversed
          </p>
            <div className="footer-legal-links">
              <a href="/terms-of-service" className="font-ui text-nav">Terms of Service</a>
              <a href="/privacy-policy" className="font-ui text-nav">Privacy Policy</a>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="font-ui font-semibold text-base inline-flex items-center gap-2 text-ink-secondary hover:text-ink-primary transition-colors"
              >
                Back to top
              </button>
            </div>
        </div>
      </div>
    </footer>
  );
}
