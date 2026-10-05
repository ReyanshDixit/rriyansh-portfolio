import { ArrowUpRight, TrendingUp } from "lucide-react";
import { projects } from "@/lib/projects";
import { PERSONAL } from "@/lib/constants";

export function FeatureShowcase() {
  const flagship = projects.find((project) => project.id === "tenro");
  if (!flagship) return null;

  return (
    <section className="flagship-section mx-auto my-16 max-w-7xl overflow-hidden rounded-[2rem] md:my-24 md:rounded-[2.5rem]">
      <div className="flagship-layout">
        <div className="flagship-copy">
          <span className="flagship-kicker"><TrendingUp className="h-4 w-4" /> Flagship project</span>
          <p className="flagship-index">{flagship.number} / FEATURED</p>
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
            <aside><strong>T</strong><span>Chats</span><span>Projects</span><span>Files</span><span>Settings</span></aside>
            <main>
              <div className="flagship-dashboard-heading"><div><p>Good evening</p><h3>Agent workspace</h3></div><span>Live</span></div>
              <div className="flagship-stats"><Metric label="Chats" value="Private" /><Metric label="Files" value="Saved" /><Metric label="Session" value="On" /></div>
              <div className="flagship-chart"><div className="flagship-chart-label"><span>Reply stream</span><span>Live</span></div><svg viewBox="0 0 420 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 88C36 88 48 40 84 40s40 48 78 48 36-62 74-62 42 34 80 34 40-48 104-70" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></div>
              <div className="flagship-insight"><span>Agent</span><p>This chat, its files, and settings stay on your account.</p></div>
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
