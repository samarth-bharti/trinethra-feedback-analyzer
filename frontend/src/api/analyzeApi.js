const API_BASE_URL = "";

async function requestJson(url, options) {
  let response;

  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new Error("Could not reach the backend. Make sure the dev server is running.");
  }

  let payload = null;

  try {
    payload = await response.json();
  } catch (error) {
    throw new Error("The backend returned an unreadable response.");
  }

  if (!response.ok) {
    throw new Error(payload.error || payload.message || "The request failed.");
  }

  return payload;
}

export function fetchSamples() {
  return requestJson(`${API_BASE_URL}/api/samples`);
}

export function analyzeTranscript(transcript) {
  return requestJson(`${API_BASE_URL}/api/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ transcript })
  });
}
