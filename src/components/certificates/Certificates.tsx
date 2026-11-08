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
  const loop = [...certificates, ...certificates];

  return (
    <section id="certificates" className="site-section relative w-full">
      <div className="max-w-site mx-auto">
        <SectionHeading
          label="Certificates"
          title="Credentials behind the work."
          subtitle="Each certificate moves through on its own. Tap one to open it."
        />
      </div>
      <div className="cert-reel mt-8">
        <div className="cert-reel-track">
          {loop.map((item, index) => (
            <a
              key={`${item.title}-${index}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card"
              aria-label={item.alt}
            >
              <img src={item.src} alt="" draggable={false} />
            </a>
          ))}
        </div>
      </div>
      <ul className="max-w-site mx-auto mt-6 grid gap-3 px-4 sm:grid-cols-2">
        {certificates.map((item) => (
          <li key={item.title} className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3">
            <a href={item.href} target="_blank" rel="noopener noreferrer" className="block">
              <strong className="block font-display text-lg text-slate-900">{item.title}</strong>
              <span className="mt-1 block font-body text-base text-slate-600">{item.detail}</span>
            </a>
          </li>
        ))}
      </ul>
      <style>{`
        .cert-reel { overflow: hidden; width: 100%; }
        .cert-reel-track {
          display: flex;
          width: max-content;
          gap: 1.25rem;
          padding-inline: 1.25rem;
          animation: cert-reel 36s linear infinite;
        }
        .cert-reel:hover .cert-reel-track { animation-play-state: paused; }
        .cert-card {
          flex: 0 0 auto;
          width: min(78vw, 280px);
          border-radius: 0.9rem;
          background: #fff;
          box-shadow: 0 10px 28px rgb(15 23 42 / 0.08);
          overflow: hidden;
        }
        .cert-card img {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 4 / 3;
          object-fit: contain;
          background: #f8fafc;
        }
        @media (min-width: 760px) {
          .cert-card { width: 420px; }
          .cert-reel-track { gap: 1.75rem; }
        }
        @keyframes cert-reel {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .cert-reel-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
