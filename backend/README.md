# Backend: Deep Agents (Python), served by `langgraph dev`

- `main.py`, `langgraph.json`: the Deep Agents quickstart's agent (docs.copilotkit.ai/deepagents/quickstart,
  Python tab), verbatim. The Angular quickstart shows no backend, so this is `ADDED:` (FINDINGS.md, Quickstart).
- `.env`: `OPENAI_API_KEY` (read by `langgraph.json` `"env": ".env"`). Never committed.
- Run: `uv sync`, then `uv run langgraph dev --port 8621 --no-browser` (doc port 8123; harness port 8621).
  Copilot Runtime (`frontend/server.ts`, 8620) binds graph `sample_agent` with `LangGraphAgent`.
