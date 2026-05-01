import { useEffect, useState } from "react";
import { analyzeTranscript, fetchSamples } from "./api/analyzeApi";
import AnalysisResult from "./components/AnalysisResult";
import TranscriptInput from "./components/TranscriptInput";

function App() {
  const [samples, setSamples] = useState([]);
  const [selectedSampleId, setSelectedSampleId] = useState("");
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSamples()
      .then(setSamples)
      .catch((sampleError) => {
        setError(sampleError.message);
      });
  }, []);

  function handleLoadSample(sampleId) {
    setSelectedSampleId(sampleId);
    const sample = samples.find((item) => item.id === sampleId);

    if (sample) {
      setTranscript(sample.transcript);
      setResult(null);
      setError("");
    }
  }

  async function handleRunAnalysis() {
    const cleanTranscript = transcript.trim();

    if (!cleanTranscript) {
      setError("Please enter a transcript before running analysis.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const analysis = await analyzeTranscript(cleanTranscript);
      setResult(analysis);
    } catch (analysisError) {
      setError(analysisError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Trinethra Module</p>
          <h1>Supervisor Feedback Analyzer — Trinethra Module</h1>
          <p className="subtitle">
            AI generates a draft analysis. The intern must review before finalizing.
          </p>
        </div>
      </header>

      <div className="workspace">
        <TranscriptInput
          transcript={transcript}
          samples={samples}
          selectedSampleId={selectedSampleId}
          onTranscriptChange={setTranscript}
          onLoadSample={handleLoadSample}
          onRunAnalysis={handleRunAnalysis}
          loading={loading}
        />

        <section className="output-column">
          {loading && (
            <div className="loading-panel">Analyzing transcript with local Ollama model...</div>
          )}

          {error && <div className="error-panel">{error}</div>}

          {!loading && <AnalysisResult result={result} />}
        </section>
      </div>
    </main>
  );
}

export default App;
