export interface SkillCategory {
  title: string;
  label?: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: "working" | "familiar" | "learning";
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: "working" },
      { name: "CSS", level: "working" },
      { name: "JavaScript", level: "working" },
      { name: "TypeScript", level: "working" },
      { name: "Tailwind CSS", level: "working" },
      { name: "Motion", level: "working" },
      { name: "React", level: "working" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: "working" },
      { name: "Python", level: "working" },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "Supabase", level: "working" },
      { name: "Firebase", level: "familiar" },
      { name: "MongoDB", level: "familiar" },
      { name: "SQL", level: "working" },
    ],
  },
  {
    title: "Cloud & Deployment",
    skills: [
      { name: "AWS", level: "familiar" },
      { name: "Railway", level: "working" },
      { name: "Render", level: "working" },
      { name: "Netlify", level: "working" },
      { name: "Cloudflare", level: "familiar" },
      { name: "Oracle Cloud", level: "familiar" },
      { name: "VPS / RDP", level: "familiar" },
    ],
  },
  {
    title: "AI/ML Learning",
    label: "Learning / Exploring",
    skills: [
      { name: "Machine Learning", level: "learning" },
      { name: "Deep Learning", level: "learning" },
      { name: "CNN", level: "learning" },
      { name: "RNN", level: "learning" },
      { name: "NLP", level: "learning" },
      { name: "Computer Vision", level: "learning" },
      { name: "Generative AI", level: "learning" },
      { name: "Recommendation Systems", level: "learning" },
    ],
  },
];
