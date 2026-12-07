import type { getSiteContent } from "../lib/cms";

export function ServicesSection({ content }: { content: Awaited<ReturnType<typeof getSiteContent>> }) {
  return (
    <section id="services">
      <span className="eyebrow">01 / CAPABILITIES</span>
      <h2>Engineering, assurance and business outcomes.</h2>
      <div id="assurance">
        <h3>Software Assurance — our flagship consulting service</h3>
        <p>We assess architecture, code quality, security, data integrity, AI behavior and operational readiness.</p>
        <details name="home-details">
          <summary>How Software Assurance works</summary>
          <p>Our approach connects risk assessment, verification, governance, remediation and documented evidence.</p>
          <p>We scope reviews to agreed requirements and available evidence. Certification and regulatory or production-readiness determinations are outside the scope of these reviews.</p>
          <a className="button" href="#contact">Request an assurance assessment ↗</a>
        </details>
      </div>
      <details name="home-details">
        <summary>Explore all capabilities</summary>
        <div className="cards">
          {content.services.map((service, i) => (
            <article key={i}>
              <span className="eyebrow">{String(i + 1).padStart(2, "0")} ↗</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}
