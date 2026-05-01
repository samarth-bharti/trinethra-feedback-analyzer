const rubric = require("../data/rubric.json");

const allowedConfidence = new Set(["high", "medium", "low"]);

function normalizeReviewStatus(item) {
  return {
    ...item,
    reviewStatus: item?.reviewStatus || "unreviewed"
  };
}

function normalizeAnalysisResult(result) {
  const normalized = {
    ...result,
    score: {
      ...(result.score || {})
    }
  };

  const scoreValue = Number(normalized.score.value);
  const rubricEntry = rubric.find((entry) => entry.score === scoreValue);

  if (rubricEntry) {
    normalized.score.value = rubricEntry.score;
    normalized.score.label = rubricEntry.label;
    normalized.score.band = rubricEntry.band;
  }

  if (!allowedConfidence.has(normalized.score.confidence)) {
    normalized.score.confidence = "medium";
  }

  normalized.evidence = Array.isArray(result.evidence)
    ? result.evidence.map(normalizeReviewStatus)
    : [];
  normalized.kpiMapping = Array.isArray(result.kpiMapping) ? result.kpiMapping : [];
  normalized.gaps = Array.isArray(result.gaps) ? result.gaps.map(normalizeReviewStatus) : [];
  normalized.followUpQuestions = Array.isArray(result.followUpQuestions)
    ? result.followUpQuestions.map(normalizeReviewStatus)
    : [];
  normalized.biasWarnings = Array.isArray(result.biasWarnings) ? result.biasWarnings : [];
  normalized.humanReviewNote =
    typeof result.humanReviewNote === "string" && result.humanReviewNote.trim()
      ? result.humanReviewNote
      : "This AI draft should be reviewed by the intern before any final assessment is made.";

  return normalized;
}

module.exports = normalizeAnalysisResult;
