const express = require("express");
const samples = require("../data/sample-transcripts.json");
const buildPrompt = require("../services/promptBuilder");
const callOllama = require("../services/ollamaService");
const parseJsonResponse = require("../services/jsonParser");
const normalizeAnalysisResult = require("../services/resultNormalizer");

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.get("/samples", (req, res) => {
  res.json(samples);
});

router.post("/analyze", async (req, res) => {
  const transcript = typeof req.body?.transcript === "string" ? req.body.transcript.trim() : "";

  if (!transcript) {
    return res.status(400).json({ error: "Transcript is required." });
  }

  try {
    const prompt = buildPrompt(transcript);
    const llmOutput = await callOllama(prompt);
    const parsed = parseJsonResponse(llmOutput.response);
    const normalized = normalizeAnalysisResult(parsed);
    normalized.modelUsed = llmOutput.modelUsed;

    return res.json(normalized);
  } catch (error) {
    if (error.code === "OLLAMA_UNAVAILABLE") {
      return res.status(503).json({
        error: "Ollama is not running. Please open Ollama and try again."
      });
    }

    if (error.code === "NO_WORKING_MODEL") {
      return res.status(503).json({
        error: "No working Ollama model found. Try installing a smaller model: ollama pull llama3.2"
      });
    }

    if (error.code === "INVALID_LLM_JSON") {
      return res.status(502).json({
        error: "Unable to parse model response as JSON.",
        detail: error.message
      });
    }

    console.error(error);
    return res.status(500).json({
      error: "Analysis failed.",
      detail: "The transcript could not be analyzed."
    });
  }
});

module.exports = router;
