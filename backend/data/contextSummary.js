const contextSummary = {
  projectName: "Supervisor Feedback Analyzer - Trinethra Module",
  fellowWorkLayers: {
    execution: [
      "Attending meetings",
      "Tracking output",
      "Following up on delays",
      "Coordinating between departments",
      "Handling operational tasks",
      "Being physically present and responsive"
    ],
    systemsBuilding: [
      "Creating SOPs",
      "Building trackers, dashboards, workflows",
      "Designing accountability structures",
      "Documenting processes that continue after the Fellow leaves"
    ],
    criticalDistinction:
      "Layer 1 is necessary, but Layer 2 is the actual mandate. A Fellow who only does Layer 1 leaves no lasting value.",
    survivabilityTest:
      "If the Fellow left tomorrow, would any system they built continue running? If yes, it is systems building. If no, it is task execution or personal dependency."
  },
  kpis: [
    "Lead Generation",
    "Lead Conversion",
    "Upselling",
    "Cross-selling",
    "NPS",
    "PAT",
    "TAT",
    "Quality"
  ],
  assessmentDimensions: ["execution", "systems_building", "kpi_impact", "change_management"],
  supervisorBiases: [
    "helpfulness_bias",
    "presence_bias",
    "halo_effect",
    "horn_effect",
    "recency_bias"
  ],
  scoringGuardrails: [
    "Use only transcript evidence.",
    "Do not invent facts.",
    "Quote exact transcript phrases.",
    "Do not over-score warm praise.",
    "Do not treat helpfulness as systems building.",
    "Do not over-score always on the floor.",
    "Do not punish laptop or Excel work if it creates useful trackers or measurable improvements.",
    "Score above 6 only if there is evidence of problem identification, systems building, or scope expansion.",
    "If work depends completely on the Fellow personally, flag dependency risk.",
    "If a dimension is not mentioned, mark it as a gap.",
    "Output must include confidence: high, medium, or low.",
    "AI output is a draft for human review, not final judgment."
  ]
};

module.exports = contextSummary;
