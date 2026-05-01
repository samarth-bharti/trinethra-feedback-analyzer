function parseJsonResponse(rawText) {
  if (typeof rawText !== "string" || !rawText.trim()) {
    const error = new Error("Model returned an empty response.");
    error.code = "INVALID_LLM_JSON";
    throw error;
  }

  const text = rawText.trim();

  try {
    return JSON.parse(text);
  } catch (directError) {
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
      const error = new Error("No JSON object found in model response.");
      error.code = "INVALID_LLM_JSON";
      throw error;
    }

    const jsonSlice = text.slice(firstBrace, lastBrace + 1);

    try {
      return JSON.parse(jsonSlice);
    } catch (sliceError) {
      const error = new Error("Model response contained malformed JSON.");
      error.code = "INVALID_LLM_JSON";
      throw error;
    }
  }
}

module.exports = parseJsonResponse;
