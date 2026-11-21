interface SkillDetailProps {
  skill: { name: string; level: string; description: string };
  onBack: () => void;
}

export function SkillDetail({ skill, onBack }: SkillDetailProps) {
  return (
    <div className="skill-detail-container max-w-2xl mx-auto">
      <div className="skill-detail-header flex flex-col items-center text-center mb-8">
        <h1 className="skill-detail-name text-2xl md:text-3xl font-display font-bold text-ink-primary mb-2">
          {skill.name}
        </h1>
        <span className="skill-detail-level font-ui text-sm font-medium text-accent-dark uppercase tracking-wider">
          {skill.level === "working" ? "Working with" : skill.level === "familiar" ? "Familiar" : "Exploring"}
        </span>
      </div>

      <div className="skill-detail-description bg-bg-elevated/50 border border-line/50 rounded-xl p-6 md:p-8">
        <p className="text-base font-body text-ink-secondary leading-relaxed">
          {skill.description}
        </p>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={onBack}
          className="skill-detail-back-button px-8 py-3 rounded-full font-ui font-bold text-sm uppercase tracking-wider text-ink-primary border border-line hover:bg-accent hover:text-white transition-all"
        >
          Back to skills
        </button>
      </div>
    </div>
  );
}
