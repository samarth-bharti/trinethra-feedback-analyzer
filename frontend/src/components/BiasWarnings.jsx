function BiasWarnings({ warnings = [] }) {
  return (
    <section className="card">
      <h2>Bias Warnings</h2>
      {warnings.length === 0 ? (
        <p className="empty-state">No bias warnings were identified.</p>
      ) : (
        <div className="stack">
          {warnings.map((warning, index) => (
            <article className="bias-item" key={`${warning.bias}-${index}`}>
              <span className="badge warning">{warning.bias || "bias"}</span>
              <p>{warning.detail || "No detail provided."}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default BiasWarnings;
