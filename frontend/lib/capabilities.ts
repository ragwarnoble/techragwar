export const capabilities = [
  {
    "slug": "software-assurance",
    "title": "Software Assurance",
    "summary": "Verify correctness, security and release readiness.",
    "intro": "We assess conventional and AI-generated software against agreed requirements and operating risks.",
    "work": [
      "Review architecture, dependencies, access boundaries and failure paths.",
      "Trace acceptance criteria to tests and review important outcomes independently.",
      "Verify remediation on the release candidate and document residual risks."
    ],
    "deliverable": "A prioritized findings register, reproducible verification evidence and a release-readiness assessment scoped to the agreed criteria.",
    "iconPath": "M12 3l7 3v5c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z M9 11l2 2 4-4"
  },
  {
    "slug": "data-engineering-financial-analytics",
    "title": "Data engineering & financial analytics",
    "summary": "Build reliable pipelines and verify financial calculations.",
    "intro": "We help teams make financial data reproducible from source through reconciliation, calculation and reporting.",
    "work": [
      "Map source systems, transformations and data lineage.",
      "Design schema, completeness and reconciliation checks.",
      "Validate performance calculations against independently derived expectations and document exceptions."
    ],
    "deliverable": "A reviewed data flow, implemented validation checks and reconciliation or calculation evidence for the agreed scope.",
    "iconPath": "M4 19h16 M6 16v-4m6 4V8m6 8V5 M6 9l6-4 5-2"
  },
  {
    "slug": "ai-knowledge-systems",
    "title": "AI & knowledge systems",
    "summary": "Retrieve grounded answers from your own information.",
    "intro": "We build retrieval and question-answering systems that use approved sources and show where answers came from.",
    "work": [
      "Define approved sources, user permissions and intended use.",
      "Implement retrieval, citation links and behavior for insufficient evidence.",
      "Evaluate retrieval relevance, grounding and citation support with representative questions."
    ],
    "deliverable": "A scoped prototype or integration and an evaluation report covering retrieval quality and known gaps.",
    "iconPath": "M5 4h12v11H5z M8 8h6m-6 3h5 M16 16l4 4m0-5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
  },
  {
    "slug": "workflow-automation",
    "title": "Workflow automation",
    "summary": "Connect tools and reduce manual handoffs.",
    "intro": "We turn repeatable operational work into integrations with observable outcomes and clear ownership.",
    "work": [
      "Map the current workflow, exceptions and handoffs.",
      "Implement scoped integrations with validation, safe retries and human review where needed.",
      "Verify failure handling and document how to operate and recover the workflow."
    ],
    "deliverable": "An integration or automation with test evidence, operating instructions and a handoff to the workflow owner.",
    "iconPath": "M3 5h6v5H3z M15 14h6v5h-6z M9 7.5h7a2 2 0 0 1 2 2V14 M15 11l3 3 3-3"
  },
  {
    "slug": "responsible-ai-engineering",
    "title": "Responsible AI engineering",
    "summary": "Build evaluation, human oversight and authorization into AI workflows.",
    "intro": "We help teams define controlled AI behavior and gather evidence that safeguards work in the intended environment.",
    "work": [
      "Define risk, permitted actions, human decision points and requirements for intervention.",
      "Design evaluations and scoped approval and authorization controls.",
      "Verify safeguards against agreed scenarios and document remaining operational gaps."
    ],
    "deliverable": "A governance design, evaluation evidence and a record of the controls and scenarios assessed.",
    "iconPath": "M12 4v15 M6 19h12 M5 7h14 M7 7l-3 6h6L7 7zm10 0l-3 6h6l-3-6z"
  },
  {
    "slug": "governance",
    "title": "Governance",
    "summary": "Define who can approve, what may execute, and how decisions are evidenced.",
    "intro": "Ragwar helps teams translate business intent and risk into explicit decision rights, enforceable execution boundaries and reviewable evidence.",
    "work": [
      "Define policy, accountable roles, allowed actions and escalation paths for each workload.",
      "Separate verification, human approval and execution authorization. Apply scope, expiry and revocation checks at the execution boundary.",
      "Connect gate outcomes, evaluations, target revisions and authorization decisions to an evidence record. Verify blocked and authorized paths in the intended environment."
    ],
    "deliverable": "A governed workflow design, a responsibility and control map, and an evidence plan covering test cases, operational checks and unresolved enforcement gaps.",
    "iconPath": "M12 3l8 4-8 4-8-4 8-4z M4 12l8 4 8-4 M4 17l8 4 8-4"
  }
];

export function getCapability(slug: string) {
  return capabilities.find((capability) => capability.slug === slug);
}
