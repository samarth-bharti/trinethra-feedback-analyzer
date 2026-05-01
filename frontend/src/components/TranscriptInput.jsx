function TranscriptInput({
  transcript,
  samples,
  selectedSampleId,
  onTranscriptChange,
  onLoadSample,
  onRunAnalysis,
  loading
}) {
  return (
    <section className="panel input-panel">
      <div className="section-header">
        <div>
          <h2>Transcript</h2>
          <p>Paste supervisor feedback or load one of the sample transcripts.</p>
        </div>
        <select
          value={selectedSampleId}
          onChange={(event) => onLoadSample(event.target.value)}
          aria-label="Load sample transcript"
        >
          <option value="">Choose a sample</option>
          {samples.map((sample) => (
            <option key={sample.id} value={sample.id}>
              Load {sample.name.split(" ")[0]} sample
            </option>
          ))}
        </select>
      </div>

      <div className="sample-buttons">
        {samples.map((sample) => (
          <button key={sample.id} type="button" onClick={() => onLoadSample(sample.id)}>
            Load {sample.name.split(" ")[0]} sample
          </button>
        ))}
      </div>

      <textarea
        value={transcript}
        onChange={(event) => onTranscriptChange(event.target.value)}
        placeholder="Paste transcript here..."
        rows={14}
      />

      <div className="input-actions">
        <span>{transcript.trim().length} characters</span>
        <button type="button" className="primary-button" onClick={onRunAnalysis} disabled={loading}>
          {loading ? "Analyzing..." : "Run Analysis"}
        </button>
      </div>
    </section>
  );
}

export default TranscriptInput;
