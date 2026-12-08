import { EditorialHeading } from "@/components/ui/EditorialTypography";

const credentials = [
  { title: "Introduction of LLMs", issuer: "Google", logo: "google.svg", certificate: "google-llm.jpg", width: 1470, height: 1132, href: "https://www.coursera.org/verify/77LHLSOTF1FK", description: "Foundations of large language models, their capabilities, and practical use cases." },
  { title: "RAG and Agentic AI", issuer: "IBM", logo: "ibm.svg", certificate: "ibm-rag.jpg", width: 1284, height: 1140, href: "https://www.coursera.org/verify/professional-cert/E545OP12XALY", description: "Grounded retrieval workflows and agentic patterns for useful AI applications." },
  { title: "Machine Learning Operations", issuer: "Duke University", logo: "duke.png", certificate: "mlops.jpg", width: 1304, height: 1154, href: "https://www.coursera.org/verify/specialization/ZCF7SZTK1U6H", description: "Reliable ML delivery, evaluation, deployment, and operational workflows." },
  { title: "Python Programming", issuer: "Udemy", logo: "udemy.svg", certificate: "python.jpg", width: 1484, height: 1112, href: "https://www.udemy.com/certificate/UC-8c6c715e-7771-46ae-94f5-382b061b446b/", description: "Python programming fundamentals for building practical applications." },
  { title: "AI Foundations", issuer: "OpenAI", logo: "openai.svg", certificate: "ai-foundations.svg", width: 1440, height: 900, href: "", description: "An introduction to core AI concepts." },
  { title: "Claude with the Anthropic API", issuer: "Anthropic", logo: "anthropic.svg", certificate: "anthropic-api.jpg", width: 1424, height: 1080, href: "", description: "Working with Claude through the Anthropic API." },
];

export function Certificates({ standalone = false }: { standalone?: boolean }) {
  return <section id="certificates" className="sketch"><EditorialHeading as={standalone ? "h1" : "h2"} label="Learning" title="Certificates" accent="and credentials" />{credentials.map(c =>
    <div className="cert-row" key={c.title}><img src={'/logos/'+c.logo} alt={c.issuer} width="36" height="36"/><div><h3 className="editorial-feature-title">{c.title}</h3><p className="editorial-feature-copy">{c.description}</p></div><a href={c.href || '/certificates/'+c.certificate} aria-label={'Watch '+c.title}>Watch</a></div>
  )}</section>;
}