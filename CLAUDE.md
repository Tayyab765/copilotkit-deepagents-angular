# Deep Agents (Python) + angular harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Deep Agents (Python) (angular): https://docs.copilotkit.ai/angular/deepagents. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **4390**: frontend (ng serve)
  - **4391**: ng serve for frontend-headless/ (Headless UI page only)
  - **4392**: ng serve for frontend-genui/ (Components and surfaces pages)
  - **8620**: Copilot Runtime (frontend/server.ts, LangGraphAgent), /threads mount
  - **8621**: Deep Agents server (`langgraph dev`, backend/langgraph.json), one graph per agent
  - **8622**: frontend-genui/server.ts, step 2 of the Components page (BuiltInAgent, verbatim; evidence for FINDINGS.md #5)
  - **8623**: frontend-genui/deepagents-server.ts (LangGraphAgent) for every Components and surfaces page (GENUI_GAP_FIX=1 turns on the recommended fix for FINDINGS.md #6)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Angular has no server route, so the Copilot Runtime is its own Node process (`frontend/server.ts`, 8620); it binds each Deep Agents graph on 8621 with `LangGraphAgent`.
- The Angular quickstart shows no Deep Agents backend; the agent is the Deep Agents quickstart's Python agent (`backend/main.py`, create_deep_agent + CopilotKitMiddleware), served by `langgraph dev` (marked `ADDED:`).
- Each doc page is a route in `frontend/` with a chrome-free `<route>/demo`; doc snippets that don't compile are kept verbatim in `frontend/doc-verbatim/`.
- The Headless UI page runs alone in `frontend-headless/` (4391), so a compile error in its verbatim code can't break the other pages.
- The Declarative > Components and surfaces pages (Deep Agents sidebar, Angular tab, docs.copilotkit.ai/deepagents/generative-ui/components*) run in `frontend-genui/` (4392): each page needs its own root `provideGenerativeUI`, so `src/main.ts` bootstraps the page named by the URL with that page's own app.config.ts. Every page, Components included, uses the quickstart Deep Agent through `deepagents-server.ts` (8623).
- Env files: `backend/.env` (`OPENAI_API_KEY`, read by langgraph.json), `frontend/.env.intelligence` (`CPK_INTELLIGENCE_API_KEY`, Threads pages).
- Page statuses are taken from the team QA doc, not probed.
- `ng serve` type-checks: TypeScript errors in a page's code are dev blockers, not build-only findings.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
