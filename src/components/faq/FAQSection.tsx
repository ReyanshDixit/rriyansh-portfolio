import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const questions = [
  { question: "Who is Reyansh Dixit?", answer: "I’m a full-stack web developer and AI agent builder. This portfolio brings together my web design, machine learning, and automation work." },
  { question: "Who can build a modern freelance website or interactive portfolio?", answer: "I build responsive websites and web apps with React and TypeScript. Explore my projects to see the work and get in touch to discuss a brief." },
  { question: "Who builds custom AI agents and Telegram bots?", answer: "I develop AI agents and custom Telegram bots, connecting language models and APIs to the workflows a project needs." },
  {
    question: "What kind of work do you do?",
    answer:
      "I design and build AI/ML systems and full-stack products — from retrieval and recommendation pipelines to production-grade LLM serving and multi-agent orchestration — focused on solving practical problems.",
  },
  {
    question: "What is your current tech stack?",
    answer:
      "React, TypeScript, Python, and modern AI/ML tooling. I choose technologies based on the problem and its constraints, whether that is vector search, fine-tuning, or real-time streaming infrastructure.",
  },
  {
    question: "Are you open to collaboration?",
    answer:
      "Yes. I am open to discussing software engineering, AI/ML, and product collaborations. Reach out through the contact links with a short overview of what you are building.",
  },
  {
    question: "How can I get in touch?",
    answer:
      "Email is the most direct option. You can also explore my work on GitHub or connect on LinkedIn.",
  },
];

export function FAQSection() {
  return (
    <SectionWrapper id="faq" className="faq-section">
      <SectionHeading
        label="FAQ"
        title="Frequently asked questions."
        subtitle="More about my work, tools, and how to get in touch."
        align="left"
      />
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>
              <span>{question}</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
        <p><a href="/#projects">Explore projects</a> · <a href="/#contact">Contact Reyansh</a></p>
      </div>
    </SectionWrapper>
  );
}
