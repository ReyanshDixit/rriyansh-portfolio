import { useState, useEffect, useCallback, useRef } from "react";
import { Cookie, Menu, X } from "lucide-react";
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
  const [skillsOpen, setSkillsOpen] = useState(() => isSkillsPath());
  const [skillFocus, setSkillFocus] = useState<string | null>(() => focusFromPath());
  const [bodyLocked, setBodyLocked] = useState(false);
  const [showCookieNotice, setShowCookieNotice] = useState(
    () => !document.cookie.split("; ").some((cookie) => cookie.startsWith("portfolio-cookie-notice=")),
  );

  const scrollY = useRef(0);
  const skillsReturnY = useRef(0);
  const skillsOpenRef = useRef(skillsOpen);
  skillsOpenRef.current = skillsOpen;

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

  const restoreSkillsScroll = () => {
    const y = skillsReturnY.current || Number(sessionStorage.getItem("portfolio-skills-return-y") || 0);
    setSkillsOpen(false);
    setSkillFocus(null);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => window.scrollTo(0, y));
    });
  };

  const openSkills = (name?: string) => {
    const y = window.scrollY;
    skillsReturnY.current = y;
    sessionStorage.setItem("portfolio-skills-return-y", String(y));
    const path = name ? `/skills/${encodeURIComponent(name)}` : "/skills";
    history.pushState({ portfolioSkills: true }, "", path);
    setSkillFocus(name ?? null);
    setSkillsOpen(true);
    window.scrollTo(0, 0);
  };

  const closeSkills = () => {
    const state = history.state as { portfolioSkills?: boolean } | null;
    if (state?.portfolioSkills) {
      history.back();
      return;
    }
    if (isSkillsPath()) {
      history.pushState(null, "", "/");
    }
    restoreSkillsScroll();
  };

  useEffect(() => {
    applyProject(projectFromLocation());

    const onPop = () => {
      applyProject(projectFromLocation());
      if (isSkillsPath()) {
        setSkillFocus(focusFromPath());
        setSkillsOpen(true);
        return;
      }
      if (skillsOpenRef.current) restoreSkillsScroll();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (skillsOpenRef.current) {
          closeSkills();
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
  }, [applyProject]);

  return (
    <div className="relative min-h-screen bg-transparent text-ink-primary rubik">
      <div className="site-atmosphere" aria-hidden="true">
        <span className="site-orb site-orb-one" />
        <span className="site-orb site-orb-two" />
        <span className="site-diamond" />
      </div>
      {skillsOpen ? (
        <main className="skill-detail-view">
          <SkillsCatalog focus={skillFocus} onBack={closeSkills} />
        </main>
      ) : (
        <>
          <SiteNavigation />
          <main>
            <Hero />
            <About />
            <Certificates />
            <Skills onOpenSkills={openSkills} />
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
