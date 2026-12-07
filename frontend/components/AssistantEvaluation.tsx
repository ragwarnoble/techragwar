const evaluationDimensions = [
  {
    title: "Retrieval quality",
    measure: "Recall@k measures how much of the labeled relevant evidence appears in the first k results. Mean reciprocal rank measures how early the first relevant result appears.",
    improve: "Compare keyword retrieval such as BM25 with semantic retrieval. Tune document chunking, metadata filters and reranking on questions with independently labeled sources.",
  },
  {
    title: "Grounding and citations",
    measure: "Check whether sources support each material claim and whether citations point to the right passages. Track unsupported answers and appropriate abstention.",
    improve: "Supply focused, permission-checked context, require evidence for claims and give the assistant a clear way to say when evidence is missing.",
  },
  {
    title: "Task success and safe behavior",
    measure: "Score whether representative tasks meet acceptance criteria. Separately track permission denials, escalation and whether actions stayed within scope.",
    improve: "Clarify instructions, constrain tool permissions, validate action inputs and route consequential requests to human review.",
  },
  {
    title: "Latency, reliability and cost",
    measure: "Track median and 95th-percentile response time, failure rate and cost per completed task.",
    improve: "Reduce unnecessary context and calls, choose models for each task and retest quality after changing routing or caching.",
  },
];

export function AssistantEvaluation() {
  return (
    <section id="assistant-evaluation" className="approach" aria-labelledby="assistant-evaluation-title">
      <h2 id="assistant-evaluation-title">How we evaluate AI assistants</h2>
      <p>
        Can users get an answer they can verify or complete a task safely? Ragwar measures
        retrieval quality, grounding, task success, and operating performance so teams can
        identify what to fix and verify whether the change helped.
      </p>
      <details name="home-details">
        <summary>What we measure and how we improve it</summary>
        {evaluationDimensions.map(({ title, measure, improve }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p><strong>Measure.</strong> {measure}</p>
            <p><strong>Improve.</strong> {improve}</p>
          </div>
        ))}
        <h3>What you receive</h3>
        <p>
          We set acceptance criteria with you, run a baseline on representative cases,
          and compare design changes against the same suite. The review links metrics
          to case-level failures, recommended changes, and regression tests, with
          open risks and trade-offs documented.
        </p>
      </details>
      <p><a className="button" href="mailto:client.service@ragwartech.com?subject=AI%20assistant%20evaluation">Discuss an AI assistant evaluation ↗</a></p>
    </section>
  );
}
