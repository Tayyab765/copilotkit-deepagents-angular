#!/usr/bin/env bash
# HARNESS: starts every Deep Agents (Python) + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8621 Deep Agents server: `langgraph dev` from backend/langgraph.json (graph sample_agent; doc: 8123)
#   8620 Copilot Runtime (frontend/server.ts; doc: 8200), LangGraphAgent per agent name, /threads mount
#   4390 ng serve (doc: 4200)
#   4391 ng serve for frontend-headless/ (Headless UI page only, so a compile error there can't break the others)
# Keys: backend/.env (OPENAI_API_KEY), frontend/.env.intelligence (CPK_INTELLIGENCE_API_KEY); see .env.example.
cd "$(dirname "$0")"
mkdir -p logs

(cd backend && uv run langgraph dev --port 8621 --no-browser > ../logs/backend-8621.log 2>&1) &
echo "waiting for the Deep Agents server on :8621 ..."
for _ in $(seq 1 90); do
  curl -sf http://localhost:8621/ok > /dev/null 2>&1 && break
  sleep 2
done

(cd frontend && npx tsx server.ts > ../logs/runtime-8620.log 2>&1) &
(cd frontend && npm start > ../logs/angular-4390.log 2>&1) &
(cd frontend-headless && npm start > ../logs/angular-headless-4391.log 2>&1) &  # HARNESS: isolated Headless UI app
wait
