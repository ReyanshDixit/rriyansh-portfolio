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
      { name: "HTML", level: "working", description: "I use HTML to structure pages with clear, semantic markup." },
      { name: "CSS", level: "working", description: "I use CSS to lay out interfaces that stay readable on every screen." },
      { name: "JavaScript", level: "working", description: "I use JavaScript to add interaction and dynamic behavior." },
      { name: "TypeScript", level: "working", description: "I use TypeScript to keep larger apps type-safe and easier to change." },
      { name: "Tailwind CSS", level: "working", description: "I use Tailwind to build consistent UI quickly with utility classes." },
      { name: "Motion", level: "working", description: "I use Motion for small, smooth animations that guide attention." },
      { name: "React", level: "working", description: "I use React to build component-based interfaces." },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: "working", description: "I use Node.js to run server-side JavaScript and APIs." },
      { name: "Python", level: "working", description: "I use Python for backend logic, scripts, and data work." },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "Supabase", level: "working", description: "I use Supabase when I need Postgres, auth, and a backend quickly." },
      { name: "Firebase", level: "familiar", description: "I use Firebase for realtime data and app backend services." },
      { name: "MongoDB", level: "familiar", description: "I use MongoDB to store flexible, document-shaped data." },
      { name: "SQL", level: "working", description: "I use SQL to query and shape data in relational databases." },
    ],
  },
  {
    title: "Cloud & Deployment",
    skills: [
      { name: "AWS", level: "familiar", description: "I use AWS for cloud hosting and core infrastructure pieces." },
      { name: "Railway", level: "working", description: "I use Railway to deploy apps without a long setup." },
      { name: "Render", level: "working", description: "I use Render to host and scale web services." },
      { name: "Netlify", level: "working", description: "I use Netlify to ship static sites and frontend apps." },
      { name: "Cloudflare", level: "familiar", description: "I use Cloudflare for DNS, delivery, and edge protection." },
      { name: "Oracle Cloud", level: "familiar", description: "I use Oracle Cloud for hosted compute and storage." },
      { name: "VPS / RDP", level: "familiar", description: "I use a VPS or remote desktop when I need a machine I control." },
    ],
  },
  {
    title: "AI/ML Learning",
    label: "Learning / Exploring",
    skills: [
      { name: "Machine Learning", level: "learning", description: "I use machine learning to find patterns and make predictions from data." },
      { name: "Deep Learning", level: "learning", description: "I use deep learning when a problem needs neural networks." },
      { name: "CNN", level: "learning", description: "I use CNNs to work with images and visual features." },
      { name: "RNN", level: "learning", description: "I use RNNs for sequences such as text and time-based data." },
      { name: "NLP", level: "learning", description: "I use NLP to read, sort, and respond to language." },
      { name: "Computer Vision", level: "learning", description: "I use computer vision so software can interpret images." },
      { name: "Generative AI", level: "learning", description: "I use generative AI to draft, summarize, and create content." },
      { name: "Recommendation Systems", level: "learning", description: "I use recommendation systems to suggest what is relevant next." },
    ],
  },
];
