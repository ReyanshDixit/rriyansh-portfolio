import { useState, useEffect, useCallback, useRef } from "react";
import { Cookie } from "lucide-react";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Certificates } from "@/components/certificates/Certificates";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { FeatureShowcase } from "@/components/projects/FeatureShowcase";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";
import { FAQSection } from "@/components/faq/FAQSection";
import { LegalPage } from "@/components/legal/LegalPage";
import { getProjectById, type Project } from "@/lib/projects";
import { reportVisit } from "@/lib/visit";
import { SkillsCatalog } from "@/components/skills/SkillsCatalog";

const INK_SKIP = ".glass, .glass-strong, .particle-panel, .credential-grid, .faq-item, .project-stack-card, .skills-catalog, .legal-doc, .flagship-section, button, .hero-project-button";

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
  useEffect(() => {
    reportVisit();
  }, []);
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/terms" || path === "/terms-of-service" || path === "/tos") {
    return <LegalPage type="terms" />;
  }
  if (path === "/privacy" || path === "/privacy-policy") {
    return <LegalPage type="privacy" />;
  }
  return <Portfolio />;
}
function projectFromLocation() {
  const id = new URLSearchParams(window.location.search).get("project");
  return id ? getProjectById(id) ?? null : null;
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
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const skillsOpen = isSkillsPath();
  const skillFocus = focusFromPath() ?? new URLSearchParams(window.location.search).get("focus");
  const [bodyLocked, setBodyLocked] = useState(false);
  useGradientInk();
  const [showCookieNotice, setShowCookieNotice] = useState(
    () => !document.cookie.split("; ").some((cookie) => cookie.startsWith("portfolio-cookie-notice=")),
  );

  const scrollY = useRef(0);

  useEffect(() => {
    if (!bodyLocked) return;
    scrollY.current = window.scrollY;
    const html = document.documentElement;
    const previousHtml = html.style.overflow;
    const previousBody = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = previousHtml;
      document.body.style.overflow = previousBody;
      window.scrollTo(0, scrollY.current);
    };
  }, [bodyLocked]);

  const applyProject = useCallback((project: Project | null) => {
    setSelectedProject(project);
    setBodyLocked(Boolean(project));
  }, []);

  const handleSelectProject = (id: string) => {
    const project = getProjectById(id);
    if (!project) return;
    const url = new URL(window.location.href);
    url.searchParams.set("project", id);
    history.pushState({ portfolioProject: id }, "", `${url.pathname}${url.search}${url.hash}`);
    applyProject(project);
  };

  const handleCloseCaseStudy = () => {
    const state = history.state as { portfolioProject?: string } | null;
    if (state?.portfolioProject) {
      history.back();
      return;
    }
    const url = new URL(window.location.href);
    if (url.searchParams.has("project")) {
      url.searchParams.delete("project");
      history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    }
    applyProject(null);
  };

  const closeRef = useRef(handleCloseCaseStudy);
  closeRef.current = handleCloseCaseStudy;

  useEffect(() => {
    applyProject(projectFromLocation());

    const onPop = () => {
      applyProject(projectFromLocation());

    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (skillsOpen) {
          window.location.assign("/#skills");
        } else {
          closeRef.current();
        }
      }
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
    };
  }, [applyProject, skillsOpen]);

  return (
    <div className="relative isolate min-h-screen bg-transparent text-ink-primary rubik">
      <div className="site-atmosphere" aria-hidden="true" />
      {skillsOpen ? (
        <main className="skill-detail-view">
          <SkillsCatalog focus={skillFocus} />
        </main>
      ) : (
        <>
          <main>
            <Hero />
            <About />
            <Certificates />
            <Skills />
            <Projects onSelectProject={handleSelectProject} />
            <FeatureShowcase onSelectProject={handleSelectProject} />
            <FAQSection />
            <Contact />
          </main>

          <Footer />
        </>
      )}

      <ProjectCaseStudy project={selectedProject} onClose={handleCloseCaseStudy} />

      {showCookieNotice && (
        <aside
          aria-label="Cookie notice"
          className="glass-strong fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[100] mx-auto flex max-w-xl items-center gap-3 rounded-lg p-3 shadow-lg sm:inset-x-auto sm:bottom-5 sm:p-4"
        >
          <Cookie className="h-5 w-5 shrink-0 text-ink-secondary" aria-hidden="true" />
          <p className="min-w-0 flex-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
            This site stores a visit cookie in your browser and sends the visit, including IP address and connection type, to the site owner. It is not used for advertising.{" "}
            <a href="/privacy-policy">Privacy</a>
            {" · "}
            <a href="/terms-of-service">Terms</a>
          </p>
          <button
            type="button"
            className="shrink-0 rounded-md bg-ink-primary px-3 py-2 text-xs text-bg transition-opacity hover:opacity-80 sm:text-sm"
            onClick={() => {
              document.cookie = "portfolio-cookie-notice=dismissed; Max-Age=31536000; Path=/; SameSite=Lax";
              setShowCookieNotice(false);
            }}
          >
            Got it
          </button>
        </aside>
      )}
    </div>
  );
}

