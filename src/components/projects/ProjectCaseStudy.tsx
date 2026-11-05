import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Check, X } from "lucide-react";
import { type Project } from "@/lib/projects";
import { PERSONAL } from "@/lib/constants";

const overviewHeadlines: Record<string, string> = {
  udyamai: "Better decisions start with clearer insight.",
  veltogram: "Your conversations. Your controls.",
  "ff-tournament": "Make room for good competition.",
  tenro: "An agent workspace that feels like yours.",
  luma: "A social space that stays in your hands.",
  "epic-agent": "Less overwhelmed. More ready to learn.",
  "secure-doc-ai": "Reliable answers from trusted documents.",
  "llm-forge": "Fine-tune faster. Serve at scale.",
  "agent-flow": "Agents that coordinate and recover.",
  "stream-search": "Find the moment that matters.",
  "ml-sentinel": "Keep production models in check.",
  "scale-rec": "Relevant recommendations, at scale.",
  "domain-tune": "Language models tailored to your domain.",
};

function MagicHeading({
  as: Tag,
  text,
  className,
}: {
  as: "h1" | "h2";
  text: string;
  className: string;
}) {
  let characterIndex = 0;

  return (
    <Tag className={`magic-heading ${className}`} aria-label={text}>
      {text.split(" ").map((word, wordIndex) => (
        <span className="magic-word" key={`${word}-${wordIndex}`} aria-hidden="true">
          {Array.from(word).map((character) => {
            const index = characterIndex++;
            return (
              <span
                className="magic-character"
                key={`${character}-${index}`}
                style={{ "--character-index": index } as React.CSSProperties}
              >
                {character}
              </span>
            );
          })}
          {wordIndex < text.split(" ").length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </Tag>
  );
}

function ProjectDevices({ project }: { project: Project }) {
  const isEpicAgent = project.id === "epic-agent";

  return (
    <motion.div
      className="project-device-stage"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Two iPhone-style project previews"
    >
      <PhoneFrame label={isEpicAgent ? "Agent chat preview" : `${project.name} product preview`}>
        {isEpicAgent ? <AgentChatScreen /> : <ProjectImageScreen project={project} />}
      </PhoneFrame>
      <PhoneFrame label={isEpicAgent ? "Study room concept preview" : `${project.name} mobile preview`}>
        {isEpicAgent ? <StudyRoomScreen /> : <ProjectImageScreen project={project} />}
      </PhoneFrame>
    </motion.div>
  );
}

function PhoneFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="project-phone" aria-label={label}>
      <span className="project-phone-button project-phone-button-top" aria-hidden="true" />
      <span className="project-phone-button project-phone-button-bottom" aria-hidden="true" />
      <div className="project-phone-screen">
        <span className="project-phone-island" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}

function AgentChatScreen() {
  return (
    <div className="agent-screen">
      <header className="agent-screen-header">
        <span className="agent-screen-avatar">E</span>
        <span><strong>Epic Agent</strong><small>Here to help</small></span>
        <span className="agent-online-dot" aria-label="Online" />
      </header>
      <div className="agent-chat-date">TODAY · 9:41 AM</div>
      <div className="agent-chat-bubble agent-chat-user">Can you help me make a plan for today?</div>
      <div className="agent-chat-bubble agent-chat-assistant">
        Absolutely. Let's make it feel manageable.
        <div className="agent-plan-card">
          <strong>A little progress</strong>
          <span><Check /> Review your notes <small>15 min</small></span>
          <span><Check /> Take a short break <small>5 min</small></span>
          <span><Check /> Pick one next step <small>10 min</small></span>
        </div>
      </div>
      <div className="agent-chat-input"><span>Message your agent</span><span>↑</span></div>
    </div>
  );
}

function StudyRoomScreen() {
  return (
    <div className="study-screen">
      <header className="study-screen-header">
        <span className="study-screen-back"><ArrowDownLeft /></span>
        <span>Study room <small>FOCUS MODE</small></span>
        <span className="study-screen-menu">···</span>
      </header>
      <div className="study-session-label">YOUR FOCUS SESSION</div>
      <div className="study-timer">
        <div><strong>25:00</strong><span>FOCUS TIME</span></div>
      </div>
      <div className="study-now-playing"><span className="study-wave">♫</span><span>Quiet focus<small>Soft rain · No distractions</small></span></div>
      <div className="study-tasks-heading"><strong>Today's plan</strong><span>1 of 3</span></div>
      <div className="study-task study-task-done"><span><Check /></span>Set one small goal</div>
      <div className="study-task"><span />Read through your notes</div>
      <div className="study-task"><span />Take a five-minute break</div>
      <div className="study-start-button">Start focusing <ArrowUpRight /></div>
      <span className="study-concept-label">STUDY ROOM CONCEPT</span>
    </div>
  );
}

function ProjectImageScreen({ project }: { project: Project }) {
  if (!project.cover) {
    return (
      <div className="project-concept-screen">
        <span className="project-concept-label">PROJECT PREVIEW</span>
        <strong>{project.name}</strong>
        <span>{project.tagline}</span>
        <div className="project-concept-metrics" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span /><span /><span /><span />
        </div>
      </div>
    );
  }

  return (
    <div className="project-image-screen">
      <img src={project.cover} alt={`${project.name} application preview`} />
    </div>
  );
}

export function ProjectCaseStudy({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const previousTitle = document.title;
    document.title = `${project.name} | ${PERSONAL.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-page-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} project`}
        >
          <motion.main
            className="project-page-shell"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="project-page-nav">
              <button type="button" className="project-brand" onClick={onClose} aria-label="Back to portfolio">
                <span>Reyansh Dixit</span>
              </button>
              <nav aria-label="Project navigation">
                <a href="#project-overview">Work</a>
                <a href={`mailto:${PERSONAL.email}`}>Connect</a>
              </nav>
              <button type="button" className="project-page-close" onClick={onClose} aria-label="Close project">
                <X aria-hidden="true" />
              </button>
            </header>

            <section className="project-page-hero" aria-labelledby="project-title">
              <div className="project-page-title-row">
                <MagicHeading as="h1" text={project.name} className="project-page-title text-h1" />
                <p className="project-page-kicker font-ui text-xs font-medium text-ink-secondary">{project.tagline}</p>
              </div>
              <ProjectDevices project={project} />
            </section>

            <section id="project-overview" className="project-overview">
              <div className="project-overview-divider" />
              <span className="project-overview-label font-ui text-label">The Overview</span>
              <div className="project-overview-grid">
                <MagicHeading
                  as="h2"
                  text={overviewHeadlines[project.id] ?? "Thoughtful ideas, made real."}
                  className="project-overview-title text-h2"
                />
                <div className="project-overview-copy">
                  <p className="text-body">{project.description}</p>
                  <dl className="project-metadata">
                    <div><dt className="font-ui text-xs font-medium">Role</dt><dd className="text-secondary">Product design &amp; engineering</dd></div>
                    <div><dt className="font-ui text-xs font-medium">Scope</dt><dd className="text-secondary">{project.tags.slice(0, 4).join(" · ")}</dd></div>
                    <div><dt className="font-ui text-xs font-medium">Project Type</dt><dd className="text-secondary">{project.featured ? "Featured independent project" : "Independent project"}</dd></div>
                  </dl>
                </div>
              </div>
            </section>

            <footer className="project-page-cta">
              <a href={`mailto:${PERSONAL.email}`} className="project-cta-link text-btn">
                <span>Have something in mind?</span>
                <span className="project-cta-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </a>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-cta-link text-btn">
                  <span>View source code</span>
                  <span className="project-cta-arrow" aria-hidden="true"><ArrowUpRight /></span>
                </a>
              )}
              <a className="project-back-link font-ui text-sm font-medium" href="#home" onClick={(event) => { event.preventDefault(); onClose(); }}>
                Back to portfolio
              </a>
            </footer>
          </motion.main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
