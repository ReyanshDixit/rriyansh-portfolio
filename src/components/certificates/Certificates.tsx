const credentials = [
  ["Introduction of LLMs", "Google", "google.svg", "https://www.coursera.org/verify/77LHLSOTF1FK"],
  ["RAG and Agentic AI", "IBM", "ibm.svg", "https://www.coursera.org/verify/professional-cert/E545OP12XALY"],
  ["Machine Learning Operations", "Duke University", "duke.png", "https://www.coursera.org/verify/specialization/ZCF7SZTK1U6H"],
  ["Python Programming", "Udemy", "udemy.svg", "https://www.udemy.com/certificate/UC-8c6c715e-7771-46ae-94f5-382b061b446b/"],
  ["AI Foundations", "OpenAI", "openai.svg", ""],
];

export function Certificates({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="certificates" className="site-section">
      <div className="portfolio-copy">
        {standalone ? <h1>Here are my certificates.</h1> : <h2><a href="/certificates">Here are my certificates.</a></h2>}
        <ul className="credential-lines">
          {credentials.map(([title, issuer, logo, href]) => (
            <li key={title}>
              <span className="credential-line">
                <img src={`/logos/${logo}`} alt={issuer} width="32" height="32" />
                {href ? <a href={href}>{title}</a> : title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
