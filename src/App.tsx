import { useState, useEffect, useCallback, useRef } from "react";
import { Cookie, Menu, X } from "lucide-react";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { FeatureShowcase } from "@/components/projects/FeatureShowcase";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";
import { FAQSection } from "@/components/faq/FAQSection";
import { LegalPage } from "@/components/legal/LegalPage";
import { getProjectById, type Project } from "@/lib/projects";
import { SkillDetail } from "@/components/skills/SkillDetail";
import { skillCategories } from "@/lib/skills";

export default function App() {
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

function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [bodyLocked, setBodyLocked] = useState(false);
  const [showCookieNotice, setShowCookieNotice] = useState(
    () => !document.cookie.split("; ").some((cookie) => cookie.startsWith("portfolio-cookie-notice=")),
  );

  const scrollY = useRef(0);

  useEffect(() => {
    if (!bodyLocked) return;
    scrollY.current = window.scrollY;
    const body = document.body;
    body.style.position = "fixed";
    body.style.top = `-${scrollY.current}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    return () => {
      const y = scrollY.current;
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      window.scrollTo(0, y);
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
        if (selectedSkill) {
          setSelectedSkill(null);
          history.pushState(null, "", "/");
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
  }, [applyProject, selectedSkill]);

  return (
    <div className="relative min-h-screen bg-transparent text-ink-primary rubik">
      <div className="site-atmosphere" aria-hidden="true">
        <span className="site-orb site-orb-one" />
        <span className="site-orb site-orb-two" />
        <span className="site-diamond" />
      </div>
      {selectedSkill ? (
        <main className="skill-detail-view">
          <SkillDetailPage />
        </main>
      ) : (
        <>
          <SiteNavigation />
          <main>
            <Hero />
            <About />
            <Skills onSelectSkill={setSelectedSkill} />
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
            This site uses a preference cookie to remember this notice. No analytics cookies are used.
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

function SiteNavigation() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="site-nav">
      <button
        type="button"
        className="site-nav-toggle site-nav-toggle-left"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-controls="main-navigation"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <a className="site-nav-brand dock-logo" href="#home" aria-label="Reyansh Dixit, home">
        <span className="site-nav-brand-mark"><img src="/reyansh-star.jpeg" alt="" /></span>
      </a>
      <nav id="main-navigation" className={open ? "site-nav-links is-open" : "site-nav-links"} aria-label="Main navigation">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
        ))}
      </nav>
    </header>
  );
}

function SkillDetailPage() {
  const path = window.location.pathname;
  const match = path.match(/^\/skills\/([^/]+)$/);
  const skillName = match ? decodeURIComponent(match[1]) : null;
  const allSkills = skillCategories.flatMap((cat) => cat.skills);
  const skill = skillName ? allSkills.find((s) => s.name === skillName) : null;

  if (!skill) {
    return (
      <div className="container-site mx-auto py-20 text-center">
        <h1 className="font-display text-h2">Skill not found</h1>
        <button
          onClick={() => {
            window.history.pushState(null, "", "/");
            window.location.reload();
          }}
          className="font-ui text-accent-dark hover:text-accent"
        >
          Go back to home
        </button>
      </div>
    );
  }

  return <SkillDetail skill={skill} onBack={() => { window.history.pushState(null, "", "/"); window.location.reload(); }} />;
}
