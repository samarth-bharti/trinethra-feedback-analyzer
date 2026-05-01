import ReviewControls from "./ReviewControls";

function EvidenceList({ evidence = [] }) {
  return (
    <section className="card">
      <h2>Extracted Evidence</h2>
      {evidence.length === 0 ? (
        <p className="empty-state">No evidence was extracted.</p>
      ) : (
        <div className="stack">
          {evidence.map((item, index) => (
            <article className="review-item" key={`${item.quote}-${index}`}>
              <div className="item-topline">
                <span className={`badge ${item.signal === "negative" ? "warning" : ""}`}>
                  {item.signal || "signal"}
                </span>
                <span className="dimension">{item.dimension || "dimension"}</span>
              </div>
              <blockquote>{item.quote || "No quote provided."}</blockquote>
              <p>{item.interpretation || "No interpretation provided."}</p>
              <ReviewControls />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default EvidenceList;
