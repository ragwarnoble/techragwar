import { Assistant } from "./Assistant";

export function ApproachSection() {
  return (
    <section id="approach" className="approach">
      <span className="eyebrow">02 / OUR APPROACH</span>
      <h2>Build with purpose. Verify with evidence. <em>Govern with integrity.</em></h2>
      <p>We agree on what success looks like, then use testing and human review to decide what is ready for the next step.</p>
      <details name="home-details">
        <summary>More about our approach and portfolio</summary>
        <p>We begin with your team’s real problem and build a focused solution grounded in service, education and responsible technology.</p>
        <Assistant enabled={
          process.env.RAG_CHAT_ENABLED === "true" &&
          Boolean(process.env.RAG_API_URL)
        } />
      </details>
    </section>
  );
}
