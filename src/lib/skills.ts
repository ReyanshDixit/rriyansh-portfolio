export interface SkillCategory {
  title: string;
  label?: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: "working" | "familiar" | "learning";
  description: string;
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: "working", description: "Structure web pages with semantic markup." },
      { name: "CSS", level: "working", description: "Style and layout modern user interfaces." },
      { name: "JavaScript", level: "working", description: "Add interactivity and dynamic behavior to websites." },
      { name: "TypeScript", level: "working", description: "Write type-safe JavaScript for scalable applications." },
      { name: "Tailwind CSS", level: "working", description: "Rapidly build UI with utility-first CSS classes." },
      { name: "Motion", level: "working", description: "Create smooth animations with Framer Motion." },
      { name: "React", level: "working", description: "Build component-based user interfaces." },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: "working", description: "Run JavaScript on the server side." },
      { name: "Python", level: "working", description: "Build backend logic and automation scripts." },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "Supabase", level: "working", description: "Backend-as-a-service with PostgreSQL database." },
      { name: "Firebase", level: "familiar", description: "Google's platform for app development and real-time data." },
      { name: "MongoDB", level: "familiar", description: "Document-oriented NoSQL database." },
      { name: "SQL", level: "working", description: "Query and manage relational databases." },
    ],
  },
  {
    title: "Cloud & Deployment",
    skills: [
      { name: "AWS", level: "familiar", description: "Amazon Web Services cloud infrastructure." },
      { name: "Railway", level: "working", description: "Deploy applications on Railway cloud platform." },
      { name: "Render", level: "working", description: "Host and scale web applications on Render." },
      { name: "Netlify", level: "working", description: "Deploy static sites and web apps on Netlify." },
      { name: "Cloudflare", level: "familiar", description: "Content delivery network and edge security." },
      { name: "Oracle Cloud", level: "familiar", description: "Oracle's enterprise cloud infrastructure." },
      { name: "VPS / RDP", level: "familiar", description: "Manage virtual private servers and remote desktops." },
    ],
  },
  {
    title: "AI/ML Learning",
    label: "Learning / Exploring",
    skills: [
      { name: "Machine Learning", level: "learning", description: "Build models that learn from data patterns." },
      { name: "Deep Learning", level: "learning", description: "Neural networks for complex pattern recognition." },
      { name: "CNN", level: "learning", description: "Convolutional neural networks for image processing." },
      { name: "RNN", level: "learning", description: "Recurrent neural networks for sequential data." },
      { name: "NLP", level: "learning", description: "Natural language processing for text understanding." },
      { name: "Computer Vision", level: "learning", description: "Enable machines to interpret visual information." },
      { name: "Generative AI", level: "learning", description: "Create content using generative AI models." },
      { name: "Recommendation Systems", level: "learning", description: "Build systems that suggest relevant content." },
    ],
  },
];
