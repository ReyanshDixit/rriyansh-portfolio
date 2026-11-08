import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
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
    href: "https://www.coursera.org/verify/specialization/7CF7SZTK11U6",
    title: "MLOps and Machine Learning",
    detail: "Duke University specialization in machine learning operations.",
  },
  {
    src: "/certificates/openai-foundations.jpg",
    alt: "OpenAI Academy AI Foundations credential",
    title: "OpenAI AI Foundations",
    detail: "OpenAI Academy credential in AI foundations.",
  },
  {
    src: "/certificates/anthropic-api.jpg",
    alt: "Claude with the Anthropic API certificate",
    href: "https://verify.skilljar.com/c/xjxkbjrsz7c6",
    title: "Claude with the Anthropic API",
    detail: "Certificate for building with the Anthropic API.",
  },
];

export function Certificates() {
  return (
    <section id="certificates" className="site-section relative w-full">
      <div className="max-w-site mx-auto">
        <SectionHeading
          label="Certificates"
          title="Credentials behind the work."
          subtitle="Tap a certificate to open it. The note under each name says what it covers."
        />
      </div>
      <TiltedGridHero
        images={certificates}
        speed={4.5}
        tileHeight={46}
        aspectRatio={1.35}
        gap={8}
        curve={68}
        fade={8}
        axis={58}
        className="mt-8 h-[340px] w-full sm:h-[460px] lg:h-[540px]"
      />
      <ul className="max-w-site mx-auto mt-6 grid gap-3 px-4 sm:grid-cols-2">
        {certificates.map((item) => {
          const body = (
            <>
              <strong className="block font-display text-lg text-slate-900">{item.title}</strong>
              <span className="mt-1 block font-body text-base text-slate-600">{item.detail}</span>
            </>
          );
          return (
            <li key={item.title} className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3">
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="block">
                  {body}
                </a>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
