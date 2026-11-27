import { PERSONAL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-line/40 bg-bg-elevated/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div>
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-ink-primary">{PERSONAL.name}</h3>
            <p className="text-sm text-ink-secondary">{PERSONAL.role}</p>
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
