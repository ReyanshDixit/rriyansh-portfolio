import { Plus } from "lucide-react";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const questions = [
  {
    question: "What kind of projects do you work on?",
    answer:
      "I build AI/ML systems and full-stack applications, from retrieval and recommendation pipelines to polished user-facing products.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "My current toolkit includes TypeScript, React, Python, modern machine-learning frameworks, and cloud-native tools. I choose technologies based on the problem and its constraints.",
  },
  {
    question: "Can you collaborate on a project?",
    answer:
      "Yes. I’m open to discussing software, AI/ML, and product engineering collaborations. Send a short overview through the contact links below.",
  },
  {
    question: "How can I get in touch?",
    answer:
      "Email is the most direct option. You can also connect with me on LinkedIn or explore my work on GitHub.",
  },
];

export function FAQSection() {
  return (
    <SectionWrapper id="faq" className="faq-section">
      <SectionHeading
        label="FAQ"
        title="A few useful answers."
        subtitle="More about my work, tools, and how to get in touch."
      />
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>
              <span>{question}</span>
              <Plus aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </SectionWrapper>
  );
}
