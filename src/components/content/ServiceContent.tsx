import { services, type Service } from "../../data/services";
import { Breadcrumbs } from "./Breadcrumbs";

export function ServiceLinks() {
  return <nav className="text-projects" aria-label="Services">
    <h2><a href="/services">Services</a></h2>
    <ul className="text-projects-list">
      {services.map(item => <li key={item.id}><a href={`/services/${item.slug}`}>{item.name}</a></li>)}
    </ul>
  </nav>;
}
export function ServiceDirectory() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]} />
    <h1>Services</h1>
    <ul>{services.map(item => <li key={item.id}>
      <a href={`/services/${item.slug}`}>{item.name}</a>
      <p>{item.shortDescription}</p>
    </li>)}</ul>
  </>;
}
export function ServiceContent({ service }: { service: Service }) {
  return <article>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" },
      { label: service.name, href: `/services/${service.slug}` }]} />
    <h1>{service.name}</h1>
    <section className="answer-first"><p>{service.shortDescription}</p></section>
    {service.sections.map(section => <section key={section.title}>
      <h2>{section.title}</h2>
      <p>{section.copy}</p>
    </section>)}
    <h2>What you receive</h2>
    <ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
    <h2>Related engineering work</h2>
    <p><a href={service.evidenceUrl}>{service.evidenceLabel} case study</a></p>
    <h2>Frequently asked questions</h2>
    {service.faq.map(item => <details key={item.question}>
      <summary>{item.question}</summary><p>{item.answer}</p>
    </details>)}
    <p><a href="/contact">Discuss your project</a></p>
  </article>;
}
