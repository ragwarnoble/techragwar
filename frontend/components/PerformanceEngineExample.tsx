export function PerformanceEngineExample() {
  return (
    <section id="performance-engine-example" className="approach" aria-labelledby="performance-example-title">
      <span className="eyebrow">PROOF OF CONCEPT</span>
      <h2 id="performance-example-title">Portfolio close reconciliation</h2>
      <p>
        In a 250-portfolio test run, the Performance Engine reconciled 246 portfolios
        and held four with differences between book and custody values.
      </p>
      <details name="home-details">
        <summary>See what the engine checked</summary>
        <p>
          The engine compared book and custody close values by portfolio and
          flagged differences for review. The four book-minus-custody differences
          were −$5, +$10, −$25 and +$50.
        </p>
        <p>
          The run recorded the reconciliation counts and identified each held
          portfolio and its difference. A reviewer could use that evidence to
          investigate the exceptions before clearing them.
        </p>
      </details>
    </section>
  );
}
