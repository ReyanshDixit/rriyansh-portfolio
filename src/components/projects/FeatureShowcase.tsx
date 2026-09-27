import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { ContainerScroll } from "@/components/ui/ContainerScroll";
import { getFeaturedProjects } from "@/lib/projects";
import { PERSONAL } from "@/lib/constants";

export function FeatureShowcase() {
  const featured = getFeaturedProjects();
  const flagship = featured[0];

  if (!flagship) return null;

  return (
    <section className="relative w-full py-10 md:py-20">
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center gap-4 px-4">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-accent/20 text-xs font-semibold text-accent tracking-wide"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              Flagship Project
            </motion.span>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-ink-primary text-balance">
              {flagship.name}: From business idea to{" "}
              <span className="text-accent-gradient">actionable insights.</span>
            </h2>
            <p className="text-base md:text-lg text-ink-secondary max-w-2xl text-balance">
              {flagship.tagline}
            </p>
          </div>
        }
      >
        <FlagshipShowcase projectName={flagship.name} tags={flagship.tags} />
      </ContainerScroll>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={flagship.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-ink-primary font-semibold text-sm hover:bg-accent-dark transition-all active:scale-95 shadow-lg shadow-accent/20"
        >
          Explore {flagship.name} on GitHub
        </a>
        <a
          href={`mailto:${PERSONAL.email}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-line-light text-ink-primary font-semibold text-sm hover:border-accent/40 hover:bg-white/50 transition-all active:scale-95"
        >
          Discuss this project
        </a>
      </div>
    </section>
  );
}

function FlagshipShowcase({ projectName, tags }: { projectName: string; tags: string[] }) {
  return (
    <div className="h-full w-full rounded-2xl bg-gradient-to-br from-[#E6ACAC] via-[#fff8f7] to-[#99C2FF] p-6 md:p-10 flex flex-col justify-between overflow-hidden relative shadow-[0_24px_70px_rgba(69,17,17,0.18)]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px] opacity-25 bg-accent pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex items-center gap-2">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/55 border border-[#451111]/10 text-ink-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-display text-2xl md:text-4xl font-bold text-ink-primary tracking-tight">
          {projectName}
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <ShowcaseStat label="Pages" value="13" />
          <ShowcaseStat label="Languages" value="5" />
          <ShowcaseStat label="AI Features" value="Yes" />
          <ShowcaseStat label="Full-Stack" value="Yes" />
        </div>
      </div>

      <div className="relative z-10 mt-6 space-y-2">
        <ShowcasePage name="Landing Page" active />
        <ShowcasePage name="Dashboard" />
        <ShowcasePage name="Market Intelligence" />
        <ShowcasePage name="Financial Planning" />
        <ShowcasePage name="AI Assistant" />
      </div>
    </div>
  );
}

function ShowcaseStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 md:p-4 rounded-xl bg-white/55 border border-[#451111]/10 backdrop-blur-sm">
      <p className="text-xs text-ink-muted uppercase tracking-wider">{label}</p>
      <p className="text-lg md:text-xl font-bold text-ink-primary mt-1">{value}</p>
    </div>
  );
}

function ShowcasePage({ name, active }: { name: string; active?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg border transition-colors ${
        active
          ? "bg-accent/10 border-accent/30"
          : "bg-white/55 border-[#451111]/10"
      }`}
    >
      <div className={`w-2 h-2 rounded-full ${active ? "bg-accent" : "bg-ink-muted"}`} />
      <span className={`text-sm font-medium ${active ? "text-accent" : "text-ink-secondary"}`}>
        {name}
      </span>
    </div>
  );
}
