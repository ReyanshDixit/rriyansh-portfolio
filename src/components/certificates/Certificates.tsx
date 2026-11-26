const credentials = [
  { title: "Introduction of LLMs", issuer: "Google", logo: "google.svg", certificate: "google-llm.jpg", href: "https://www.coursera.org/verify/77LHLSOTF1FK" },
  { title: "RAG and Agentic AI", issuer: "IBM", logo: "ibm.svg", certificate: "ibm-rag.jpg", href: "https://www.coursera.org/verify/professional-cert/E545OP12XALY" },
  { title: "Machine Learning Operations", issuer: "Duke University", logo: "duke.png", certificate: "mlops.jpg", href: "https://www.coursera.org/verify/specialization/ZCF7SZTK1U6H" },
  { title: "Python Programming", issuer: "Udemy", logo: "udemy.svg", certificate: "python.jpg", href: "https://www.udemy.com/certificate/UC-8c6c715e-7771-46ae-94f5-382b061b446b/" },
  { title: "AI Foundations", issuer: "OpenAI", logo: "openai.svg", certificate: "anthropic-api.jpg", href: "" },
];

export function Certificates({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="certificates" className="site-section">
      <div className="portfolio-copy">
        {standalone ? <h1>Here are my certificates.</h1> : <h2><a href="/certificates">Here are my certificates.</a></h2>}
        <ul className="credential-lines">
          {credentials.map(({ title, issuer, logo, certificate, href }) => (
            <li key={title} className="credential-item">
              <div className="credential-line">
                <span className="credential-dot" aria-hidden="true" />
                <img src={`/logos/${logo}`} alt={`${issuer} logo`} width="32" height="32" />
                {href ? <a href={href} target="_blank" rel="noreferrer">{title}</a> : <span>{title}</span>}
              </div>
              <img className="certificate-preview" src={`/certificates/${certificate}`} alt={`${title} certificate`} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
