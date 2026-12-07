import type { getSiteContent } from "../lib/cms";

export function ServicesSection({ content }: { content: Awaited<ReturnType<typeof getSiteContent>> }) {
  return (<>
<section id="services">
        <span className="eyebrow">01 / CAPABILITIES</span>
        <h2>Engineering, assurance and business outcomes.</h2>
        <div id="assurance">
          <h3>Software Assurance — our flagship consulting service</h3>
          <p>AI makes software faster to produce. We help teams assess architecture, code quality, security, data integrity, AI behavior and operational readiness. Our approach connects risk assessment, verification, governance, remediation and documented evidence.</p>
          <p>Reviews are scoped to agreed requirements and available evidence; they are not certifications or guarantees of compliance or production readiness.</p>
          <a className="button" href="#contact">Request an assurance assessment ↗</a>
        </div>
        <details>
          <summary>Explore all capabilities</summary>
          <div className="cards">
            {content.services.map((service, i) => <article key={i}>
              <span className="eyebrow">{String(i + 1).padStart(2, "0")} ↗</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>)}
          </div>
        </details>
      </section>
  </>);
}
