# Supervisor Feedback Analyzer — Trinethra Module

## Overview

Supervisor Feedback Analyzer is a local AI-assisted tool for psychology interns to analyze supervisor feedback transcripts. The AI creates a structured draft with score, evidence, KPI links, gaps, bias warnings, and follow-up questions. The intern still has to review the output before using it as a final assessment.

The main idea is simple: the model helps organize messy feedback, but the human reviewer stays responsible for judgment.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- LLM: Ollama `qwen2.5:7b`
- Database: none
- Cloud APIs: none
- API keys required: none

## Setup Instructions

### 1. Install Ollama and pull a local model

```bash
ollama pull llama3.2
```

For most laptops, `llama3.2` or `qwen2.5:3b` is safer. `qwen2.5:7b` gives better reasoning but may crash on some Windows machines. If Ollama is already installed, make sure the Ollama desktop app or local service is running before analysis.

Optional larger model:

```bash
ollama pull qwen2.5:7b
```

### 2. Install dependencies

From the project root:

```bash
npm run install-all
```

### 3. Run app

From the project root:

```bash
npm run dev
```

Alternative backend setup:

```bash
cd backend
npm install
npm run dev
```

Alternative frontend setup:

```bash
cd frontend
npm install
npm run dev
```

Backend runs on `http://localhost:5050`.
Frontend runs on `http://localhost:5173`.

## Ollama Troubleshooting

If `qwen2.5:7b` crashes on your system, install a smaller model:

```bash
ollama pull llama3.2
```

or:

```bash
ollama pull qwen2.5:3b
```

The app automatically tries available local models in this order:

`qwen2.5:3b` -> `llama3.2` -> `phi3` -> `mistral` -> `qwen2.5:7b`

To force a specific model, start the backend with `OLLAMA_MODEL`, for example `OLLAMA_MODEL=qwen2.5:7b`. To increase or reduce the context window, set `OLLAMA_NUM_CTX`; the default is `4096` to keep memory usage safer on Windows laptops.

If `ollama serve` says port `11434` is already in use, it usually means Ollama is already running. The app uses the existing local server.

## Model Choice

I used `qwen2.5:7b` because the task needs local reasoning over a long prompt containing the Fellow model, rubric, KPI definitions, supervisor-bias guardrails, and transcript evidence. It gave a good balance of local performance and structured JSON quality.

## Architecture

React frontend → Express backend → Prompt builder → Ollama local model → JSON parser → Review UI

The backend does not use a database. It reads sample transcripts from local JSON files and sends only the selected transcript and prompt context to the local Ollama API.

## Design Challenges Tackled

### 1. Structured Output Reliability

- strict JSON schema in the prompt
- Ollama `format: "json"`
- JSON parser fallback from first `{` to last `}`
- user-friendly error handling if Ollama is not running or returns messy output

### 2. Showing Uncertainty / Preventing Automation Bias

- AI Draft label near the output
- confidence field in the score card
- human review note
- Accept / Needs Review / Reject controls for evidence, gaps, and follow-up questions

## What I Would Improve With More Time

- side-by-side transcript and analysis view
- quote highlighting in original transcript
- editable final report
- export to PDF
- multi-step prompting: evidence first, scoring second

## Demo Video Checklist

- show `qwen2.5:7b` installed
- start backend
- start frontend
- load sample transcript
- run analysis
- explain score, evidence, KPI, gaps, follow-up questions
- explain AI draft and human review

## Code Walkthrough Checklist

- frontend components
- backend routes
- `promptBuilder.js`
- `ollamaService.js`
- `jsonParser.js`
- scoring guardrails
- improvements with more time
