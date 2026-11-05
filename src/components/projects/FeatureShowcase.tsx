import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

export function FeatureShowcase({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const flagship = projects.find((project) => project.id === "llm-forge");
  if (!flagship) return null;

  return (
    <section className="flagship-section mx-auto my-8 max-w-7xl overflow-hidden rounded-[2rem] md:my-12 md:rounded-[2.5rem]">
      <div className="flagship-layout">
        <div className="flagship-copy">
          <span className="flagship-kicker font-display text-label">Featured project</span>
          <p className="flagship-index font-ui font-semibold text-sm">LLM-Forge</p>
          <h2 className="text-h2">{flagship.name}</h2>
          <p className="flagship-summary text-body text-ink-secondary">{flagship.tagline}</p>
          <ul className="flagship-points">
            {flagship.caseStudy.features.slice(0, 3).map((feature) => (
              <li key={feature}><span aria-hidden="true">↗</span>{feature}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {flagship.tags.slice(0, 4).map((tag) => <span key={tag} className="flagship-tag font-ui text-xs font-medium">{tag}</span>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => onSelectProject(flagship.id)} className="flagship-primary-link text-btn">
              View case study <ArrowUpRight className="h-4 w-4" />
            </button>
            <a href={flagship.github} target="_blank" rel="noopener noreferrer" className="flagship-secondary-link font-ui text-sm">View source code</a>
          </div>
        </div>

        <div className="flagship-stage" aria-label={`${flagship.name} product screenshot shown on desktop and mobile`}>
          <div className="flagship-desktop">
            <img src={flagship.cover} alt={`${flagship.name} application screenshot`} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  );
}
