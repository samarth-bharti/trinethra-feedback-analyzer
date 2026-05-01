import ReviewControls from "./ReviewControls";

function GapAnalysis({ gaps = [] }) {
  return (
    <section className="card">
      <h2>Gap Analysis</h2>
      {gaps.length === 0 ? (
        <p className="empty-state">No gaps were identified.</p>
      ) : (
        <div className="stack">
          {gaps.map((gap, index) => (
            <article className="review-item" key={`${gap.dimension}-${index}`}>
              <div className="item-topline">
                <span className="dimension">{gap.dimension || "dimension"}</span>
              </div>
              <p>{gap.detail || "No detail provided."}</p>
              <p className="muted">{gap.whyItMatters || "No rationale provided."}</p>
              <ReviewControls />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default GapAnalysis;
