import ReviewControls from "./ReviewControls";

function FollowUpQuestions({ questions = [] }) {
  return (
    <section className="card">
      <h2>Suggested Follow-up Questions</h2>
      {questions.length === 0 ? (
        <p className="empty-state">No follow-up questions were suggested.</p>
      ) : (
        <div className="stack">
          {questions.map((item, index) => (
            <article className="review-item" key={`${item.question}-${index}`}>
              <p className="question-text">{item.question || "No question provided."}</p>
              <div className="item-topline">
                <span className="dimension">{item.targetGap || "gap"}</span>
                <span className="muted">{item.lookingFor || "No looking-for detail provided."}</span>
              </div>
              <ReviewControls />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default FollowUpQuestions;
