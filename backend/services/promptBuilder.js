const rubric = require("../data/rubric.json");
const contextSummary = require("../data/contextSummary");

function buildPrompt(transcript) {
  const schema = {
    score: {
      value: 6,
      label: "Reliable and Productive",
      band: "Productivity",
      confidence: "medium",
      justification: "string"
    },
    evidence: [
      {
        quote: "string",
        signal: "positive",
        dimension: "execution",
        interpretation: "string",
        reviewStatus: "unreviewed"
      }
    ],
    kpiMapping: [
      {
        kpi: "TAT",
        evidence: "string",
        systemOrPersonal: "system",
        explanation: "string"
      }
    ],
    gaps: [
      {
        dimension: "systems_building",
        detail: "string",
        whyItMatters: "string",
        reviewStatus: "unreviewed"
      }
    ],
    followUpQuestions: [
      {
        question: "string",
        targetGap: "systems_building",
        lookingFor: "string",
        reviewStatus: "unreviewed"
      }
    ],
    biasWarnings: [
      {
        bias: "presence_bias",
        detail: "string"
      }
    ],
    humanReviewNote: "string"
  };

  return `
You are an assessment assistant for the Supervisor Feedback Analyzer - Trinethra Module.

Your job is to analyze a supervisor feedback transcript about a DT Fellow and return ONLY valid JSON.
Do not include markdown, explanations outside JSON, comments, or trailing text.

Core domain context:
${JSON.stringify(contextSummary, null, 2)}

Rubric:
${JSON.stringify(rubric, null, 2)}

Critical 6 vs 7 boundary:
- 6 = excellent executor of tasks defined by others.
- 7 = identifies problems the supervisor had not clearly articulated.
- The difference is initiative direction.

Scoring guardrails:
- Use only transcript evidence.
- Do not invent facts.
- Quote exact transcript phrases.
- Quote exact transcript phrases only. Do not paraphrase inside quote fields.
- Do not over-score warm praise.
- Glowing praise is not enough for score above 6.
- Do not treat helpfulness as systems building.
- Helpful task absorption is usually 5-6, not 8-9.
- Do not over-score "always on the floor".
- Being physically present is positive execution but not automatically systems building.
- Do not punish laptop/Excel work if it creates useful trackers or measurable improvements.
- Excel, trackers, SOPs, and alerts can be strong systems evidence if they improve outcomes.
- Unused SOPs are systems-building attempts but also change-management gaps.
- Score above 6 only if there is evidence of problem identification, systems building, or scope expansion.
- If work depends completely on the Fellow personally, flag dependency risk.
- If a dimension is not mentioned, mark it as a gap.
- If evidence is missing, say it is a gap.
- Output confidence must be one of: high, medium, low.
- AI output is a draft for human review, not final judgment.

Sample calibration examples:
- A Fellow like Karthik should usually score 6 or 7. Do not over-score sincerity, floor presence, or warm reliability unless there is clear initiative beyond assigned tasks.
- A Fellow like Meena should usually score 7 or 8. Do not under-score laptop or Excel work when trackers, analysis, alerts, or SOPs produce useful operational insight or measurable protection.
- A Fellow like Anil should usually score 5 or 6. Do not over-score him just because the supervisor praises him as dependable or a right hand. Personal dependency and task absorption are not the same as durable systems.

Assessment dimensions:
- execution
- systems_building
- kpi_impact
- change_management

Supervisor biases to detect:
- helpfulness_bias
- presence_bias
- halo_effect
- horn_effect
- recency_bias

Allowed KPI values:
- Lead Generation
- Lead Conversion
- Upselling
- Cross-selling
- NPS
- PAT
- TAT
- Quality

Return JSON matching this schema exactly:
${JSON.stringify(schema, null, 2)}

Important consistency rule:
- score.label and score.band must exactly match the rubric entry for score.value.
- Do not mix a score value from one rubric level with the label or band from another level.

Transcript:
"""${transcript}"""
`.trim();
}

module.exports = buildPrompt;
