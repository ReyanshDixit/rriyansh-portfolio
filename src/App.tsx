import { useEffect } from "react";
import { Hero } from "@/components/hero/Hero";
import { Certificates } from "@/components/certificates/Certificates";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";
import { LegalPage } from "@/components/legal/LegalPage";
import { SkillsCatalog } from "@/components/skills/SkillsCatalog";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { InsightsPage } from "@/components/insights/InsightsPage";
import { RagChunkEstimator } from "@/components/tools/RagChunkEstimator";
import { AccessibilityPage } from "@/components/legal/AccessibilityPage";
import { ContentRoutes } from "@/components/content/ContentRoutes";

const INK_SKIP = ".portfolio-copy, .glass, .glass-strong, .particle-panel, .credential-grid, .faq-item, .project-stack-card, .skills-catalog, .legal-doc, .flagship-section, button, .hero-project-button";

function useGradientInk() {
  useEffect(() => {
    const root = document.documentElement;
    const bright = "#f7fbff";
    const deep = "#07111c";
    let frame = 0;

    const paint = () => {
      frame = 0;
      const overlay = document.querySelector<HTMLElement>(".project-page-overlay");
      const scrollingOverlay = overlay && overlay.scrollHeight > overlay.clientHeight + 8;
      const max = scrollingOverlay
        ? overlay.scrollHeight - overlay.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;
      const current = scrollingOverlay ? overlay.scrollTop : window.scrollY;
      const progress = max > 0 ? Math.min(1, Math.max(0, current / max)) : 0;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        root.style.setProperty("--scroll", progress.toFixed(4));
      }

      const height = window.innerHeight || 1;
      document.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6, p, li, .type-subhead, .hero-role, .text-label").forEach((el) => {
        if (el.closest(INK_SKIP)) {
          el.style.removeProperty("color");
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -40 || rect.top > height + 40) return;
        const y = (rect.top + Math.min(rect.height, 28) * 0.5) / height;
        const next = y < 0.53 ? bright : deep;
        if (el.style.color !== next) el.style.color = next;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    document.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      document.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const contentRoute = path === "/services" || path.startsWith("/services/") || path.startsWith("/projects/") || /^\/insights\/(local-first-ai|rag-pipelines|mcp|workflow-automation)(\/|$)/.test(path);
  if (contentRoute) return <ContentRoutes path={path} />;
  if (path === "/terms" || path === "/terms-of-service" || path === "/tos") {
    return <LegalPage type="terms" />;
  }
  if (path === "/privacy" || path === "/privacy-policy") {
    return <LegalPage type="privacy" />;
  }
  if (path === "/accessibility") return <AccessibilityPage />;
  if (path === "/tools/rag-chunk-estimator") return <RagChunkEstimator />;
  if (path === "/insights") return <InsightsPage />;
  if (path.startsWith("/insights/")) return <InsightsPage slug={path.slice("/insights/".length)} />;
  return <Portfolio />;
}
function isSkillsPath(path = window.location.pathname) {
  const clean = path.replace(/\/+$/, "") || "/";
  return clean === "/skills" || clean.startsWith("/skills/");
}

function focusFromPath(path = window.location.pathname) {
  const match = path.replace(/\/+$/, "").match(/^\/skills\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function Portfolio() {
  const skillsOpen = isSkillsPath();
  const skillFocus = focusFromPath() ?? new URLSearchParams(window.location.search).get("focus");
  useGradientInk();

  useEffect(() => {
    if (!skillsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") window.location.assign("/#skills");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skillsOpen]);

  const path = window.location.pathname.replace(/\/+$/, "");
  return (
    <div className="relative isolate min-h-screen bg-transparent text-ink-primary rubik">
      <div className="site-atmosphere" aria-hidden="true" />
      {skillsOpen ? (
        <main className="skill-detail-view">
          <SkillsCatalog focus={skillFocus} />
        </main>
      ) : path === "/certificates" ? (
        <main><Certificates standalone /><a className="block p-4 underline" href="/#certificates">Back to portfolio</a></main>
      ) : path === "/contact" ? (
        <main><Contact standalone /><a className="block p-4 underline" href="/#contact">Back to portfolio</a></main>
      ) : path === "/projects" ? (
        <main><Projects /><a className="block p-4 underline" href="/">Back to portfolio</a></main>
      ) : (
        <>
          <main>
            <Hero />
            <Skills />
            <Projects />
            <Certificates />
            <Contact />
          </main>

          <Footer />
        </>
      )}
      <ConsentBanner />
    </div>
  );
}
