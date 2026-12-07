export function GovernedEngineeringModel() {
  return (
    <section className="governed-model" aria-labelledby="governed-model-heading">
      <h2 id="governed-model-heading">Governed Engineering Model</h2>
      <p>From human intent through AI-assisted engineering, verification and controlled execution.</p>
      <details>
        <summary>Explore the governance workflow</summary>
        <figure>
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
          <figcaption>Target architecture for language-neutral delivery. Runtime enforcement is verified separately for each workload and environment.</figcaption>
        </figure>
      </details>
    </section>
  );
}
