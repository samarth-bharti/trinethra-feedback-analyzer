import BiasWarnings from "./BiasWarnings";
import EvidenceList from "./EvidenceList";
import FollowUpQuestions from "./FollowUpQuestions";
import GapAnalysis from "./GapAnalysis";
import KpiMapping from "./KpiMapping";
import ScoreCard from "./ScoreCard";

function AnalysisResult({ result }) {
  if (!result) {
    return (
      <section className="panel empty-output">
        <h2>Analysis Output</h2>
        <p>Run an analysis to see rubric scoring, evidence, KPI mapping, gaps, and review notes.</p>
      </section>
    );
  }

  return (
    <div className="results">
      <div className="draft-reminder">
        This is an AI draft. Final assessment should be made by the intern.
      </div>
      {result.modelUsed && <div className="model-used">Model used: {result.modelUsed}</div>}
      <ScoreCard score={result.score} />
      <EvidenceList evidence={result.evidence} />
      <KpiMapping kpiMapping={result.kpiMapping} />
      <GapAnalysis gaps={result.gaps} />
      <FollowUpQuestions questions={result.followUpQuestions} />
      <BiasWarnings warnings={result.biasWarnings} />
      <section className="card">
        <h2>Human Review Note</h2>
        <p>{result.humanReviewNote || "No human review note was provided."}</p>
      </section>
    </div>
  );
}

export default AnalysisResult;
