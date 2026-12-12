import { useEffect } from "react";
import { EditorialStandards } from "@/components/projects/EditorialStandards";
import { editorialPath } from "@/seo/model-paths";
import { ModelStudyTeaser } from "@/components/projects/ModelStudyTeaser";
import { Workflow } from "@/components/hero/Workflow";
import { Hero } from "@/components/hero/Hero";
import { SocialDock } from "@/components/hero/SocialDock";
import { Certificates } from "@/components/certificates/Certificates";
import { projectNotes } from "@/data/projectNotes";
import { ProjectStudy } from "@/components/projects/ProjectStudy";
import { Projects, WorkingProjects } from "@/components/projects/Projects";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";
import { LegalPage } from "@/components/legal/LegalPage";
import { SkillsCatalog } from "@/components/skills/SkillsCatalog";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { InsightsPage } from "@/components/insights/InsightsPage";
import { RagChunkEstimator } from "@/components/tools/RagChunkEstimator";
import { AccessibilityPage } from "@/components/legal/AccessibilityPage";
import { ContentRoutes } from "@/components/content/ContentRoutes";
import { insights } from "@/data/insights";
import { insightBySlug } from "@/seo/content";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === editorialPath) return <EditorialStandards />;
  const contentRoute = path === "/services" || path.startsWith("/services/") || path.startsWith("/projects/") || /^\/insights\/(local-first-ai|rag-pipelines|mcp|workflow-automation)(\/|$)/.test(path);
  // Published guides without a CMS entry still render their built-in content.
  const insightSlug = path.startsWith("/insights/") ? path.slice("/insights/".length) : "";
  if (insightBySlug.has(insightSlug) && !insights.some(item => `${item.pillar}/${item.slug}` === insightSlug)) {
    return <InsightsPage slug={insightSlug} />;
  }
  const project = projectNotes.find(item => path === `/projects/${item.slug}`);
  if (project) return <ProjectStudy project={project} />;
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


  useEffect(() => {
    if (!skillsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") window.location.assign("/");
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
        <main><Certificates standalone /><a className="portfolio-back block underline" href="/">Back to portfolio</a></main>
      ) : path === "/contact" ? (
        <main><Contact standalone /><a className="portfolio-back block underline" href="/">Back to portfolio</a></main>
      ) : path === "/projects" ? (
        <main><h1 className="sr-only">Projects</h1><Projects /><a className="portfolio-back block underline" href="/">Back to portfolio</a></main>
      ) : (
        <>
          <SocialDock />
          <main>
            <Hero />
            <WorkingProjects />
            <Workflow />
            <ModelStudyTeaser />
          </main>

          <Footer />
        </>
      )}
      <ConsentBanner />
    </div>
  );
}
