const DEFAULT_OLLAMA_BASE_URL = "http://localhost:11434";

function getOllamaBaseUrl() {
  return process.env.OLLAMA_BASE_URL || DEFAULT_OLLAMA_BASE_URL;
}

function getGenerateUrl() {
  return process.env.OLLAMA_URL || `${getOllamaBaseUrl()}/api/generate`;
}

function getPreferredModels() {
  return [
    process.env.OLLAMA_MODEL,
    "qwen2.5:3b",
    "llama3.2",
    "phi3",
    "mistral",
    "qwen2.5:7b"
  ].filter(Boolean);
}

function removeDuplicates(items) {
  return [...new Set(items)];
}

async function isOllamaReachable() {
  try {
    const response = await fetch(`${getOllamaBaseUrl()}/api/tags`);
    return response.ok;
  } catch (error) {
    return false;
  }
}

async function getInstalledModels() {
  const response = await fetch(`${getOllamaBaseUrl()}/api/tags`);

  if (!response.ok) {
    throw new Error(`Ollama tags endpoint returned status ${response.status}`);
  }

  const data = await response.json();

  return Array.isArray(data.models)
    ? data.models.map((model) => model.name).filter(Boolean)
    : [];
}

async function testModel(modelName) {
  try {
    const response = await fetch(getGenerateUrl(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: modelName,
        prompt: "Return only valid JSON: {\"status\":\"ok\"}",
        stream: false,
        format: "json",
        options: {
          num_ctx: 2048,
          temperature: 0
        }
      })
    });

    if (!response.ok) {
      console.warn(`Ollama model test failed for ${modelName}: status ${response.status}`);
      return false;
    }

    const data = await response.json();
    const text = typeof data.response === "string" ? data.response.trim() : "";

    if (!text) {
      console.warn(`Ollama model test failed for ${modelName}: empty response`);
      return false;
    }

    try {
      JSON.parse(text);
      return true;
    } catch (parseError) {
      return text.toLowerCase().includes("status");
    }
  } catch (error) {
    console.warn(`Ollama model test failed for ${modelName}: ${error.message}`);
    return false;
  }
}

async function getInstalledPreferredModels() {
  const installedModels = await getInstalledModels();
  const installedModelSet = new Set(installedModels);

  const preferredInstalledModels = removeDuplicates(getPreferredModels()).filter((modelName) => {
    return (
      installedModelSet.has(modelName) ||
      installedModels.some((installedModel) => installedModel.startsWith(`${modelName}:`))
    );
  });

  return removeDuplicates([...preferredInstalledModels, ...installedModels]);
}

async function selectWorkingModel(excludedModels = []) {
  const isReachable = await isOllamaReachable();

  if (!isReachable) {
    const error = new Error("Ollama is not running. Please open Ollama and try again.");
    error.code = "OLLAMA_UNAVAILABLE";
    throw error;
  }

  const excludedModelSet = new Set(excludedModels);
  const candidateModels = (await getInstalledPreferredModels()).filter(
    (modelName) => !excludedModelSet.has(modelName)
  );

  for (const modelName of candidateModels) {
    const isWorking = await testModel(modelName);

    if (isWorking) {
      return modelName;
    }
  }

  const error = new Error(
    "No working Ollama model found. Please install a smaller model using: ollama pull llama3.2"
  );
  error.code = "NO_WORKING_MODEL";
  throw error;
}

module.exports = {
  getInstalledModels,
  isOllamaReachable,
  testModel,
  selectWorkingModel,
  getGenerateUrl
};
