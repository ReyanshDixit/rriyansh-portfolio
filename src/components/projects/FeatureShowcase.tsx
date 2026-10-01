import { ArrowUpRight, TrendingUp } from "lucide-react";
import { getFeaturedProjects } from "@/lib/projects";
import { PERSONAL } from "@/lib/constants";

export function FeatureShowcase() {
  const flagship = getFeaturedProjects()[0];
  if (!flagship) return null;

  return (
    <section className="flagship-section mx-auto my-16 max-w-7xl overflow-hidden rounded-[2rem] md:my-24 md:rounded-[2.5rem]">
      <div className="flagship-layout">
        <div className="flagship-copy">
          <span className="flagship-kicker"><TrendingUp className="h-4 w-4" /> Flagship project</span>
          <p className="flagship-index">01 / FEATURED</p>
          <h2>{flagship.name}</h2>
          <p className="flagship-summary">{flagship.tagline}</p>
          <div className="flex flex-wrap gap-2">
            {flagship.tags.slice(0, 4).map((tag) => <span key={tag} className="flagship-tag">{tag}</span>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={flagship.github} target="_blank" rel="noopener noreferrer" className="flagship-primary-link">
              Explore project <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={`mailto:${PERSONAL.email}`} className="flagship-secondary-link">Discuss this project</a>
          </div>
        </div>

        <div className="flagship-preview" aria-label={`${flagship.name} product preview`}>
          <div className="flagship-browser-bar"><span /><span /><span /><div /></div>
          <div className="flagship-dashboard">
            <aside><strong>U</strong><span>Overview</span><span>Markets</span><span>Plans</span><span>Insights</span></aside>
            <main>
              <div className="flagship-dashboard-heading"><div><p>Good morning</p><h3>Business overview</h3></div><span>Live</span></div>
              <div className="flagship-stats"><Metric label="Readiness" value="86%" /><Metric label="Signals" value="24" /><Metric label="Plan" value="Active" /></div>
              <div className="flagship-chart"><div className="flagship-chart-label"><span>Market momentum</span><span>+18.4%</span></div><svg viewBox="0 0 420 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100C40 76 56 92 90 69s45 14 82-19 56 15 86-17 45 6 72-27 50 4 90-34" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></div>
              <div className="flagship-insight"><span>AI insight</span><p>Your selected market shows consistent demand growth.</p></div>
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div><p>{label}</p><strong>{value}</strong></div>;
}
