import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar/Navbar";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { FeatureShowcase } from "@/components/projects/FeatureShowcase";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { Journey } from "@/components/journey/Journey";
import { GithubSection } from "@/components/github/GithubSection";
import { ResumeCTA } from "@/components/resume/ResumeCTA";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { getProjectById, type Project } from "@/lib/projects";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [bodyLocked, setBodyLocked] = useState(false);

  useEffect(() => {
    document.body.style.overflow = bodyLocked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bodyLocked]);

  const handleSelectProject = (id: string) => {
    const project = getProjectById(id);
    if (project) {
      setSelectedProject(project);
      setBodyLocked(true);
    }
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
    setBodyLocked(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseCaseStudy();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-ink-primary rubik">
      <AnimatedBackground />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={handleSelectProject} />
        <FeatureShowcase />
        <Journey />
        <GithubSection />
        <ResumeCTA />
        <Contact />
      </main>

      <Footer />

      <ProjectCaseStudy project={selectedProject} onClose={handleCloseCaseStudy} />
    </div>
  );
}
