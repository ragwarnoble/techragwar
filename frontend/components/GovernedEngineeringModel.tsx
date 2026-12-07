import Link from "next/link";

export function GovernedEngineeringModel() {
  return (
    <section id="governed-engineering" className="governed-model" aria-labelledby="governed-model-heading">
      <h2 id="governed-model-heading">Governed Engineering Model</h2>
      <p>From human intent through AI-assisted engineering, verification and controlled execution.</p>
      <details name="home-details">
        <summary>Explore the governance workflow</summary>
        <figure>
          <img
            className="model-graphic"
            src="/governed-engineering-model.webp"
            width={840}
            height={1050}
            loading="lazy"
            decoding="async"
            alt="Ragwar Governed Engineering Model. Read the diagram as text below."
          />
          <figcaption>Target architecture for language-neutral delivery. Runtime enforcement is verified separately for each workload and environment.</figcaption>
        </figure>
        <details className="model-text">
          <summary>Read the diagram as text</summary>
          <ol className="model-steps" role="list">
            <li>
              <h3>Human intent and business requirements</h3>
              <p>People define business invariants, acceptance criteria and accountability.</p>
            </li>
            <li>
              <h3>AI-assisted engineering</h3>
              <p>Engineers and approved agents generate, refactor and optimize software in the language that suits the workload.</p>
            </li>
            <li>
              <h3>Ragwar Control Plane</h3>
              <p>Apply engineering checks, security policy, AI evaluation and data validation. Record evidence and provenance, and require human approval where policy calls for it.</p>
            </li>
          </ol>
          <ul className="model-outcomes" role="list">
            <li><strong>Authorized</strong><p>Controlled execution proceeds under current, scoped authorization.</p></li>
            <li><strong>Blocked</strong><p>Missing or denied requirements stop execution for remediation.</p></li>
          </ul>
        </details>
      </details>
      <Link href="/capabilities/governance" className="button">Explore governance services →</Link>
    </section>
  );
}
