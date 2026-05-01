function ScoreCard({ score }) {
  if (!score) {
    return null;
  }

  return (
    <section className="card score-card">
      <div className="score-value">{score.value ?? "-"}</div>
      <div className="score-details">
        <div className="card-heading-row">
          <h2>Rubric Score</h2>
          <span className="badge">{score.confidence || "unknown"} confidence</span>
        </div>
        <h3>{score.label || "Unlabeled score"}</h3>
        <p className="muted">Band: {score.band || "Not specified"}</p>
        <p>{score.justification || "No justification provided."}</p>
      </div>
    </section>
  );
}

export default ScoreCard;
