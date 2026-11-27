const credentials = [
  { title: "Introduction of LLMs", issuer: "Google", logo: "google.svg", certificate: "google-llm.jpg", width: 1470, height: 1132, href: "https://www.coursera.org/verify/77LHLSOTF1FK", description: "Foundations of large language models, their capabilities, and practical use cases." },
  { title: "RAG and Agentic AI", issuer: "IBM", logo: "ibm.svg", certificate: "ibm-rag.jpg", width: 1284, height: 1140, href: "https://www.coursera.org/verify/professional-cert/E545OP12XALY", description: "Grounded retrieval workflows and agentic patterns for useful AI applications." },
  { title: "Machine Learning Operations", issuer: "Duke University", logo: "duke.png", certificate: "mlops.jpg", width: 1304, height: 1154, href: "https://www.coursera.org/verify/specialization/ZCF7SZTK1U6H", description: "Reliable ML delivery, evaluation, deployment, and operational workflows." },
  { title: "Python Programming", issuer: "Udemy", logo: "udemy.svg", certificate: "python.jpg", width: 1484, height: 1112, href: "https://www.udemy.com/certificate/UC-8c6c715e-7771-46ae-94f5-382b061b446b/", description: "Python programming fundamentals for building practical applications." },
  { title: "AI Foundations", issuer: "OpenAI", logo: "openai.svg", certificate: "ai-foundations.svg", width: 1440, height: 900, href: "", description: "" },
  { title: "Claude with the Anthropic API", issuer: "Anthropic", logo: "anthropic.svg", certificate: "anthropic-api.jpg", width: 1424, height: 1080, href: "", description: "" },
];

export function Certificates({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="certificates" className="site-section">
      <div className="portfolio-copy">
        {standalone ? <h1 className="certificates-heading">Certificates</h1> : <h2 className="certificates-heading"><a href="/certificates">Certificates</a></h2>}
        <ul className="credential-lines">
          {credentials.map(({ title, issuer, logo, certificate, width, height, href, description }) => (
            <li key={title} className="credential-item">
              <div className="credential-copy">
                <div className="credential-line">
                  <span className="credential-dot" aria-hidden="true" />
                  <img className={`credential-logo credential-logo-${issuer.toLowerCase().replace(/[^a-z]+/g, "-")}`} src={`/logos/${logo}`} alt={`${issuer} logo`} width="32" height="32" />
                  {href ? <a href={href} target="_blank" rel="noreferrer">{title}</a> : <span>{title}</span>}
                </div>
                {description && <p>{description}</p>}
              </div>
              <a className="certificate-preview-link" href={`/certificates/${certificate}`} target="_blank" rel="noreferrer" aria-label={`Open ${title} certificate in full view`}>
                <img className="certificate-preview" src={`/certificates/${certificate}`} alt={`${title} certificate`} width={width} height={height} loading="lazy" decoding="async" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
