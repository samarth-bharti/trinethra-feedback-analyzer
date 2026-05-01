function KpiMapping({ kpiMapping = [] }) {
  return (
    <section className="card">
      <h2>KPI Mapping</h2>
      {kpiMapping.length === 0 ? (
        <p className="empty-state">No KPI mapping was provided.</p>
      ) : (
        <div className="kpi-grid">
          {kpiMapping.map((item, index) => (
            <article className="kpi-card" key={`${item.kpi}-${index}`}>
              <div className="item-topline">
                <strong>{item.kpi || "KPI"}</strong>
                <span className="badge">{item.systemOrPersonal || "unspecified"}</span>
              </div>
              <p className="evidence-line">{item.evidence || "No evidence provided."}</p>
              <p>{item.explanation || "No explanation provided."}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default KpiMapping;
