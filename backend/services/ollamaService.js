async function callOllama(prompt) {
  const { getGenerateUrl, selectWorkingModel } = require("./modelManager");
  const failedModels = [];
  const contextWindow = Number(process.env.OLLAMA_NUM_CTX) || 4096;

  while (true) {
    const workingModel = await selectWorkingModel(failedModels);

    try {
      const response = await fetch(getGenerateUrl(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: workingModel,
          prompt,
          stream: false,
          format: "json",
          options: {
            temperature: 0.1,
            num_ctx: contextWindow
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Ollama returned status ${response.status}`);
      }

      const data = await response.json();
      return {
        response: data.response || "",
        modelUsed: workingModel
      };
    } catch (error) {
      console.warn(`Ollama analysis failed for ${workingModel}: ${error.message}`);
      failedModels.push(workingModel);
    }
  }
}

module.exports = callOllama;
