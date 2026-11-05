import { ArrowUpRight, TrendingUp } from "lucide-react";
import { projects } from "@/lib/projects";
import { PERSONAL } from "@/lib/constants";

export function FeatureShowcase({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const flagship = projects.find((project) => project.id === "epic-agent");
  if (!flagship) return null;

  return (
    <section className="flagship-section mx-auto my-8 max-w-7xl overflow-hidden rounded-[2rem] md:my-12 md:rounded-[2.5rem]">
      <div className="flagship-layout">
        <div className="flagship-copy">
          <span className="flagship-kicker font-ui text-label"><TrendingUp className="h-4 w-4" /> Project spotlight</span>
          <p className="flagship-index font-ui font-semibold text-sm">Featured project</p>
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
            <a href={`mailto:${PERSONAL.email}`} className="flagship-secondary-link font-ui text-sm">Discuss this project</a>
          </div>
        </div>

        <div className="flagship-stage" aria-label={`${flagship.name} real product screenshot shown on desktop and iPhone`}>
          <div className="flagship-desktop">
            <div className="flagship-browser-bar"><span /><span /><span /><div /></div>
            <img src={flagship.cover} alt={`${flagship.name} application screenshot`} loading="lazy" decoding="async" />
          </div>
          <div className="flagship-phone" aria-label="iPhone preview">
            <span className="flagship-phone-camera" aria-hidden="true" />
            <img src={flagship.cover} alt={`${flagship.name} product screenshot in an iPhone frame`} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  );
}
