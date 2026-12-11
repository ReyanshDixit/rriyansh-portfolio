export interface Profile { publicName:string; alternateName:string; preferredRole:string; bio:string; founderOf:string; education:string; publicProfileUrls:string[]; portraitFile:string; approvedByline:boolean }
export const profile: Profile = { publicName:'Reyansh Dixit', alternateName:'Reyansh', preferredRole:'', bio:'', founderOf:'', education:'', publicProfileUrls:[], portraitFile:'/media/reyansh-portrait.webp', approvedByline:false };

export const landingIntro = {
  eyebrow: "Get started",
  lead: "I’m Reyansh Dixit, an AI engineer and full-stack developer in Faridabad, Haryana.",
  bio: "I build websites, automation tools, and AI assistants for documents.",
};
