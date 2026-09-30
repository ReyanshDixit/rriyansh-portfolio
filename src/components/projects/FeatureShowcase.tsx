import { TrendingUp } from "lucide-react";
import { getFeaturedProjects } from "@/lib/projects";
import { PERSONAL } from "@/lib/constants";

export function FeatureShowcase() {
  const featured = getFeaturedProjects();
  const flagship = featured[0];

  if (!flagship) return null;

  return (
    <section className="relative mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-[2rem] border border-line bg-bg-card px-6 py-8 text-center md:px-10 md:py-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-3 py-1.5 text-xs font-semibold tracking-wide text-ink-primary">
          <TrendingUp className="w-3.5 h-3.5" /> Flagship project
        </span>
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary md:text-5xl">
          {flagship.name}: <span className="text-accent-gradient">from idea to useful insight.</span>
        </h2>
        <p className="max-w-2xl text-base text-ink-secondary md:text-lg">{flagship.tagline}</p>
      </div>
      <div className="mt-10">
        <FlagshipShowcase projectName={flagship.name} tags={flagship.tags} />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={flagship.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent-dark transition-all active:scale-95 shadow-lg shadow-black/10"
        >
          Explore {flagship.name} on GitHub
        </a>
        <a
          href={`mailto:${PERSONAL.email}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-line-light text-ink-primary font-semibold text-sm hover:border-ink-primary hover:bg-bg-elevated transition-all active:scale-95"
        >
          Discuss this project
        </a>
      </div>
    </section>
  );
}

function FlagshipShowcase({ projectName, tags }: { projectName: string; tags: string[] }) {
  return (
    <div className="h-full w-full rounded-[2rem] border border-line bg-bg-elevated p-6 md:p-10 flex flex-col justify-between overflow-hidden relative shadow-[0_24px_70px_rgb(0_0_0_/_0.10)]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px] opacity-25 bg-accent pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex items-center gap-2">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-2.5 py-1 rounded-md bg-bg-card border border-line text-ink-secondary"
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
    <div className="p-3 md:p-4 rounded-xl bg-bg-card border border-line backdrop-blur-sm">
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
          ? "bg-accent text-accent-foreground border-accent"
          : "bg-bg-card border-line"
      }`}
    >
      <div className={`w-2 h-2 rounded-full ${active ? "bg-accent-foreground" : "bg-ink-muted"}`} />
      <span className={`text-sm font-medium ${active ? "text-accent-foreground" : "text-ink-secondary"}`}>
        {name}
      </span>
    </div>
  );
}
