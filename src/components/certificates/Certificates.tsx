import { SectionHeading } from "@/components/ui/SectionHeading";

const certificates = [
  {
    src: "/certificates/ibm-rag.jpg",
    alt: "IBM RAG and Agentic AI professional certificate",
    href: "https://www.coursera.org/verify/professional-cert/E545OP12XALY",
    title: "IBM RAG and Agentic AI",
    detail: "RAG, agentic workflows, and multimodal AI.",
  },
  {
    src: "/certificates/mlops.jpg",
    alt: "Duke University MLOps and machine learning operations specialization",
    href: "https://www.coursera.org/verify/specialization/ZCF7SZTK1U6H",
    title: "MLOps and Machine Learning",
    detail: "Duke University specialization in machine learning operations.",
  },
  {
    src: "/certificates/google-llm.jpg",
    alt: "Google Cloud introduction to large language models certificate",
    href: "https://www.coursera.org/verify/77LHLSOTF1FK",
    title: "Introduction to Large Language Models",
    detail: "Google Cloud course on large language models.",
  },
  {
    src: "/certificates/anthropic-api.jpg",
    alt: "Claude with the Anthropic API certificate",
    href: "https://verify.skilljar.com/c/xjxkbjrsz7c6",
    title: "Claude with the Anthropic API",
    detail: "Certificate for building with the Anthropic API.",
  },
  {
    src: "/certificates/python.jpg",
    alt: "Complete 2026 Python Bootcamp certificate",
    href: "https://www.udemy.com/certificate/UC-8c6c715e-7771-46ae-94f5-382b061b446b/",
    title: "Python programming",
    detail: "Complete 2026 Python Bootcamp, from scratch.",
  },
];

export function Certificates() {
  return (
    <section id="certificates" className="site-section">
      <div className="max-w-site mx-auto">
        <SectionHeading label="Certificates" title="Credentials behind the work." />
        <ul className="credential-grid">
          {certificates.map(item => (
            <li key={item.href}><a href={item.href} target="_blank" rel="noopener noreferrer">
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              <div><h3>{item.title}</h3><p>{item.detail}</p><span>Verify credential ↗</span></div>
            </a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
