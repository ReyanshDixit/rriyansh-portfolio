interface SkillDetailProps {
  skill: { name: string; level: string; description: string };
  onBack: () => void;
}

export function SkillDetail({ skill, onBack }: SkillDetailProps) {
  const iconNames: Record<string, string> = {
    HTML: "html5", CSS: "css3", JavaScript: "javascript", TypeScript: "typescript", "Tailwind CSS": "tailwindcss", Motion: "framer",
    React: "react", "Node.js": "nodedotjs", Python: "python", Supabase: "supabase", Firebase: "firebase", MongoDB: "mongodb", SQL: "postgresql",
    Railway: "railway", Render: "render", Netlify: "netlify", Cloudflare: "cloudflare", "VPS / RDP": "linux",
    "Machine Learning": "scikitlearn", "Deep Learning": "pytorch", CNN: "tensorflow", RNN: "keras", NLP: "huggingface", "Computer Vision": "opencv", "Recommendation Systems": "python",
  };

  const textIcons: Record<string, string> = {
    AWS: "AmazonWebServices",
    "Oracle Cloud": "oraclecloud",
    "Generative AI": "openai",
  };

  const iconName = textIcons[skill.name] ?? iconNames[skill.name] ?? "code";

  return (
    <div className="skill-detail-container max-w-2xl mx-auto">
      <div className="skill-detail-header flex flex-col items-center text-center mb-8">
        <div className="skill-detail-icon-wrap w-24 h-24 rounded-2xl bg-bg-elevated border border-line flex items-center justify-center mb-4">
          <img
            src={`https://cdn.simpleicons.org/${iconName}/334155`}
            alt={`${skill.name} logo`}
            className="w-12 h-12"
            loading="lazy"
            decoding="async"
          />
        </div>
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
