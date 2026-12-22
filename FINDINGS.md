# Findings: CopilotKit docs, Deep Agents (Python) + Angular

Open doc defects for https://docs.copilotkit.ai/angular/deepagents (Angular pages). Page statuses come from the team's QA document (`team-testing-doc.docx`, "Deep Agents (Angular)"); pages it does not cover were set by the owner, except the Components and surfaces pages (Deep Agents sidebar, Angular tab), which were probed on 2026-12-08. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.6.0, `@copilotkit/runtime` 1.85.0 (`@copilotkit/core` 1.85.0), `@ag-ui/client` 1.0.4, `@angular/core` 22.1.4 · `deepagents` 0.7.44, `copilotkit` 0.1.97, `langchain-openai` 1.8.5, `langgraph` 1.2.25, `langgraph-cli[inmem]` 0.4.45 (`langgraph-api` 0.19.2), model `openai:gpt-6-luna` · Node 24.21.0, npm 11, Python 3.13 (uv 0.12) · Windows 11 · docs snapshot 2026-12-03. Components and surfaces pages (`frontend-genui/`): `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.91.0, `@tanstack/ai` 1.11.0, `@tanstack/ai-openai` 1.2.1, docs read 2026-12-08. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Shared State](https://docs.copilotkit.ai/angular/deepagents/shared-state)
**#1 The agent never sees the shared state: the page leaves out the backend steps.**
- **Doc:** "Click **Mark high priority**, then ask the agent for the current priority. It answers \"high\"." The page shows only the Angular side (`injectAgentStore` + `agent.setState`); no Deep Agents state schema or backend step is shown.
- **Result:** the panel shows "Priority: high" after the click, but the agent does not answer "high" (probe 2026-12-21, two runs): "Which priority do you mean—such as a task or ticket priority, or a setting in a particular app?" The panel's priority is blank after the reply.
- **Missing steps:** the Deep Agents page (https://docs.copilotkit.ai/deepagents/shared-state) says to declare the field in a state schema and list it in `CopilotKitMiddleware(expose_state=[...])`; without the list "the model answers as if the UI had written nothing". The Angular page neither says this nor links there.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop/useInterrupt)
**#2 No Deep Agents backend that pauses is shown.**
- **Doc:** "When the backend agent pauses for input" and `injectInterrupt<ReviewRequest>("default")`; no backend that calls `interrupt()` is given, and the payload shape (`title` / `choices`) is never defined.
- **Result:** with the snippet verbatim, the panel never appears (probe 2026-12-21, two runs): the quickstart's `default` Deep Agent never interrupts and just answers in text ("Which project and release target should I use").

### [Headless Interrupts](https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop/headless)
**#7 No Deep Agents backend that emits an interrupt is shown, and the `ticketing` agent is never defined.**
- **Doc:** "When the backend agent emits an AG-UI interrupt, the agent store already holds the pending decision" and `injectAgentStore("ticketing")`; no page shows or registers a `ticketing` agent, or a backend that interrupts.
- **Result:** with the snippet verbatim and `ticketing` mapped to the quickstart agent, the approval section never appears (probe 2026-12-21, two runs): the agent answers in text ("I can’t deploy TCK-42 from this chat").

### [Sub-agents](https://docs.copilotkit.ai/angular/deepagents/multi-agent/subagents)
**#3 "Not available for Langchain DeepAgents yet": no backend, and the Angular snippet is a fragment.**
- **Doc:** the page opens with "**Not available for Langchain DeepAgents yet.** The code on this page comes from the showcase's `subagents` demo, and Langchain DeepAgents doesn't have it yet." No Deep Agents supervisor or sub-agent code is shown. The Angular snippet calls `readDelegations(...)` and `registerRenderToolCall(subAgentRendererConfig(name))` inside a class fragment.
- **Result:** `readDelegations`, `subAgentRendererConfig`, `SubAgentName`, `this.agentId`, `this.feature` are never defined, and there is no agent that writes `delegations`, so the live delegation log can't be built.

### [WebMCP](https://docs.copilotkit.ai/angular/deepagents/webmcp)
**#4 (resolved 2026-12-11) "Expose every tool": `defaultWebMCPTools` does not exist in `@copilotkit/angular` (doc changed 2026-12-04).** `@copilotkit/angular` 0.7.0 (npm latest on 2026-12-11) has `defaultWebMCPTools` on `CopilotKitConfig`; the finding is closed.
- **Doc:** "Set `defaultWebMCPTools` on the provider." with `src/app/app.config.ts`: `provideCopilotKit({ runtimeUrl: "/api/copilotkit", defaultWebMCPTools: true })`.
- **Error:** `TS2353: Object literal may only specify known properties, and 'defaultWebMCPTools' does not exist in type 'CopilotKitConfig'.` (`@copilotkit/angular` 0.6.0 = npm latest; only `@copilotkit/core` 1.91.0 has the option). `ng serve` type-checks, so the app won't build with the snippet in it (kept verbatim in `frontend/doc-verbatim/webmcp/app.config.ts`).
- **Result:** the page's "Expose one tool" path still works (probe 2026-12-07: the agent calls `searchOrders`); only the new "Expose every tool" path is blocked.

### [Tool Call Rendering](https://docs.copilotkit.ai/angular/deepagents/generative-ui/tool-rendering)
**#8 The weather card never shows a weather result: the handler fetches `/api/weather`, which the page never provides.**
- **Doc:** `registerFrontendTool({ name: "getWeather", ..., component: WeatherCardComponent, handler: async ({ city }, { signal }) => { const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`, { signal }); return response.text(); } })` and "The weather card shows \"Loading weather for Paris\", then the city and the tool result."
- **Result:** "What is the weather in Paris right now?": the weather card never reached "complete" (CI run 51054378506, 2026-12-22). No `/api/weather` route exists in an Angular app; `ng serve` answers the fetch with the app's `index.html`, so even a completed card would show HTML, not weather.

### [A2UI](https://docs.copilotkit.ai/angular/deepagents/generative-ui/a2ui)
**#9 No catalog can be built from the page: `productCatalog` is never defined, and the catalog snippet does not compile with zod 4.**
- **Doc:** `provideCopilotKit({ runtimeUrl: "/api/copilotkit", a2ui: { catalog: productCatalog, recovery: {...} } })` and "A catalog is required: without one, A2UI stays off even when the runtime enables it". The catalog snippets use `dynamicString`, `AcmeBadge` and `PanelComponent`, none of them defined.
- **Result:** "Show me a flight from SFO to JFK on United for $320 using one of your catalog components.": no A2UI surface renders; the agent answers in text ("United Airlines · SFO → JFK $320 · round trip ...") (CI run 51054378506, 2026-12-22).
- **Error:** the `createAngularCatalog` snippet with `import { z } from "zod"` fails `ng serve` when zod 4 is installed: `TS2740: Type 'ZodObject<{ label: ZodString; }, $strip>' is missing the following properties from type 'ZodObject<any, UnknownKeysParam, ...>'` (`@copilotkit/angular` 0.7.0 ships its own zod 3.25.76). `zod/v3` from zod 4 fails too (TS2322). The page never says which zod to install. Snippets kept verbatim in `frontend/doc-verbatim/a2ui/`.

### [MCP Apps](https://docs.copilotkit.ai/angular/deepagents/generative-ui/mcp-apps)
**#10 Only `provideMCPApps()` is shown: no MCP server and no runtime config, so no app can come back.**
- **Doc:** `providers: [provideCopilotKit({ runtimeUrl: "/api/copilotkit" }), provideMCPApps()]` and "MCP resource and tool requests travel through the selected AG-UI agent. The browser provider does not take a server URL."
- **Result:** "Open an interactive app from your MCP server for me.": no MCP app renders; the agent answers in text ("I can’t open an app from an MCP server here—no MCP app-launch tool is available in this chat.") (CI run 51054378506, 2026-12-22). The page never says which MCP server to connect or where (the runtime's `mcpApps` option is not mentioned).

### [Open Generative UI](https://docs.copilotkit.ai/angular/deepagents/generative-ui/open-generative-ui)
**#11 No sandboxed UI renders: the agent answers in text.**
- **Doc:** `provideCopilotKit({ runtimeUrl: "/api/copilotkit", openGenerativeUI: { sandboxFunctions: [setDashboardFilter] } })`, "Generated code runs in a sandboxed iframe". The page shows only this provider; nothing on the runtime or the agent.
- **Result:** "Generate a small interactive UI right here in the chat: three buttons All, Open and Closed. Clicking one should set the dashboard filter.": no sandboxed iframe renders; the agent answers in text ("I can’t embed working stateful buttons in this chat, but here’s a small UI you can use: html ...") (CI run 51054378506, 2026-12-22).

### [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components)
**#5 The "Try it" runtime (Angular tab) never answers: `server.ts` won't start under `tsx`, and every run fails with "chat() needs a threadId".**
- **Doc:** step 2, Angular tab: "the runtime is a small Node server next to the app. Start it with `npx tsx server.ts`", with `factory: ({ input, abortController }) => { ... return chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts: [...], tools, abortController }); }`.
- **Error 1:** `npx tsx server.ts` in the Angular app: `Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in node_modules/@tanstack/ai/package.json`. `@tanstack/ai` and `@tanstack/ai-openai` export only `import`, and an Angular CLI `package.json` has no `"type": "module"`, so `tsx` loads `server.ts` as CommonJS.
- **Error 2:** run as ESM (harness copy `frontend-genui/server.mts`, evidence only), every chat turn fails: `Agent execution failed: Error: chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.` The factory never passes a `threadId` to `chat()`. The chat shows no reply and no table (2 of 2 probes, 2026-12-08).
- Step 2 is the generic BuiltInAgent path; the Deep Agents path of this page is #6.

**#6 On the Deep Agents path ("Do step 3 only"), `render_ui` renders nothing: the Deep Agent answers the page's prompt with a question.**
- **Doc:** "Already have CopilotKit running? Do step 3 only. Your runtime needs no change ... For a LangChain Python agent, add `CopilotKitMiddleware`." Then "Ask for something visual: `Compare the Starter, Team, and Enterprise plans in a table`".
- **Result:** step 3 verbatim (`provideGenerativeUI({ ui: standardUI })`) against the Deep Agents quickstart runtime and agent (`frontend-genui/deepagents-server.ts`, `backend/main.py` with `CopilotKitMiddleware`). The runtime does add the `render_ui` tool and the generative UI guide, and both reach the agent's prompt. The agent still replies in text ("Which product or service are you comparing?"), and no table renders (3 of 3 probes, 2026-12-08).
- **Gap:** the doc's own step-2 agent has the instruction "When a visual answer helps, render it with generative UI." An existing Deep Agent never gets it, and the page doesn't say it needs one. That sentence alone is still not enough (2 of 2 probes asked a question).
- **Recommended fix (in the harness, off by default: `GENUI_GAP_FIX=1` in `frontend-genui/deepagents-server.ts`):** give the agent "When a visual answer helps, render it with generative UI. Call render_ui in the same turn; when the request names no data, use clear example data instead of asking a clarifying question." The table then renders (2 of 2 probes, about 30 s). For the docs: in the "Do step 3 only" path, say that an existing agent needs this in its system prompt, or put it in the runtime's generative UI guide.
- The sub-pages below pass on the same runtime without the fix because the harness's prompts name their data (e.g. the plans' prices); the doc's bare prompt is what fails.

## Minor notes

- Quickstart: the Angular quickstart shows no Deep Agents backend; "Connect the selected agent backend" only links the runtime guide, whose sole server is a Next.js route with no agent. The harness uses the Deep Agents quickstart's own `main.py` / `langgraph.json` and its `LangGraphAgent` (`ADDED:` / `CHANGED:` lines).
- Quickstart: on Windows, `langgraph dev` needs `uv add colorama` in the backend (team doc).
- Prebuilt Components: the page's `AppComponent` mounts `copilot-popup` and `copilot-sidebar` together; both launchers sit on the same spot, so "Click the popup launcher button" opens the sidebar.
- Prebuilt Components, Headless Threads: `agentId="support"` is used without saying it must be registered in the runtime.
- Headless UI: `this.copilotKit.core.runAgent({ agent })` fails `ng serve` with `TS2739` (`AbstractAgent` from two `@ag-ui/client` versions: `@copilotkit/angular` 0.6.0 ships 1.0.2, `@copilotkit/core` 1.0.5) after the doc's install line; an npm `overrides` pin to one `@ag-ui/client` fixes it (harness: `frontend-headless/package.json`). The team doc marks the page working.
- Voice: the "Voice backend setup" link opens the generic /voice page, whose backend is a Next.js route only.
- Threads Drawer: the provider snippet needs your agent id instead of `default`; it lists threads only on an Intelligence runtime, which the page never mentions.
- Headless Threads: the page never says the list needs a CopilotKit Intelligence runtime or where its key goes; `selectedThreadId` is never defined.
- Frontend Tools: no imports; `BackgroundToolArgs` and `resolveGradient` are never defined.
- Components as Tools: no imports and no host component.
- MCP Apps, Open Generative UI: `runtimeUrl: "/api/copilotkit"` assumes a same-origin runtime the Angular setup doesn't have.
- Human-in-the-loop: the page never says where `ApprovalToolsService` is provided.
- WebMCP: `searchOrders` is never defined.
- WebMCP: "Expose every tool" (page rewritten 2026-12-11) shows the `webmcp: false` example as a React-style `useFrontendTool({...})` call on the Angular page; Angular has `registerFrontendTool`. `deleteOrder` is never defined.
- Sub-agents: the page links to /angular/deepagents/shared-state/streaming, which returns 404.

- Components and surfaces pages (Deep Agents sidebar, Angular tab): Catalogs, Standard catalog, Markdown mode and Adopt from A2UI use `runtimeUrl: "/api/copilotkit"`, which Angular does not serve (the Try it uses `http://localhost:8200/api/copilotkit`); their providers are `providers: [...]` fragments, and Standard catalog uses `provideCopilotKit` without importing it.
- Surfaces: `shopUI` is imported from `./shop-ui` but shown only on the Catalogs page; `ProductRow`, `Product` and `MyFallback` are never defined; the `provideGenerativeUI({...});` snippet ends with `;`, which can't stand inside the providers array.
- State and actions: `shopUI` is split over two `createGenerativeUI` blocks (state + bind, functions + events) that must be merged into one; `CartStore` and the `z` / `createGenerativeUI` imports are never shown; `CartState` and `CartActions` are `@Component({ /* ... */ })` with no template.
- Adopt from A2UI: the `Airport` and `Arrow` renderers are never shown, and `z` is not imported.

## Build-only

- `frontend/server.ts`: `LangGraphAgent` from `@copilotkit/runtime/langgraph` is not assignable to `CopilotRuntime`'s `AbstractAgent` under `tsc` (two `@ag-ui/client` copies); it runs under `tsx`.
