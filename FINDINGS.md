# Findings: CopilotKit docs, Deep Agents (Python) + Angular

Open doc defects for https://docs.copilotkit.ai/angular/deepagents (Angular pages). Page statuses come from the team's QA document (`team-testing-doc.docx`, "Deep Agents (Angular)"); pages it does not cover were set by the owner, except the Components and surfaces pages (Deep Agents sidebar, Angular tab), which were probed on 2026-12-08. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.6.0, `@copilotkit/runtime` 1.85.0 (`@copilotkit/core` 1.85.0), `@ag-ui/client` 1.0.4, `@angular/core` 22.1.4 · `deepagents` 0.7.44, `copilotkit` 0.1.97, `langchain-openai` 1.8.5, `langgraph` 1.2.25, `langgraph-cli[inmem]` 0.4.45 (`langgraph-api` 0.19.2), model `openai:gpt-6-luna` · Node 24.21.0, npm 11, Python 3.13 (uv 0.12) · Windows 11 · docs snapshot 2026-12-03. Components and surfaces pages (`frontend-genui/`): `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.91.0, `@tanstack/ai` 1.11.0, `@tanstack/ai-openai` 1.2.1, docs read 2026-12-08. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Shared State](https://docs.copilotkit.ai/angular/deepagents/shared-state)
**#1 Shared state does not work as documented (team doc: ❌ Not Working).**
- **Doc:** "Click **Mark high priority**, then ask the agent for the current priority. It answers \"high\"." The page shows only the Angular side (`injectAgentStore` + `agent.setState`); no Deep Agents state schema or backend step is shown.
- **Result (team doc):** Not Working.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop/useInterrupt)
**#2 No Deep Agents backend that pauses is shown (team doc: ❌ Issue).**
- **Doc:** "When the backend agent pauses for input" and `injectInterrupt<ReviewRequest>("default")`; no backend that calls `interrupt()` is given, and the payload shape (`title` / `choices`) is never defined.
- **Result (team doc):** Issue: the quickstart's `default` Deep Agent never interrupts, so nothing appears.

### [Sub-agents](https://docs.copilotkit.ai/angular/deepagents/multi-agent/subagents)
**#3 "Not available for Langchain DeepAgents yet": no backend, and the Angular snippet is a fragment.**
- **Doc:** the page opens with "**Not available for Langchain DeepAgents yet.** The code on this page comes from the showcase's `subagents` demo, and Langchain DeepAgents doesn't have it yet." No Deep Agents supervisor or sub-agent code is shown. The Angular snippet calls `readDelegations(...)` and `registerRenderToolCall(subAgentRendererConfig(name))` inside a class fragment.
- **Result:** `readDelegations`, `subAgentRendererConfig`, `SubAgentName`, `this.agentId`, `this.feature` are never defined, and there is no agent that writes `delegations`, so the live delegation log can't be built.

### [WebMCP](https://docs.copilotkit.ai/angular/deepagents/webmcp)
**#4 "Expose every tool": `defaultWebMCPTools` does not exist in `@copilotkit/angular` (doc changed 2026-12-04).**
- **Doc:** "Set `defaultWebMCPTools` on the provider." with `src/app/app.config.ts`: `provideCopilotKit({ runtimeUrl: "/api/copilotkit", defaultWebMCPTools: true })`.
- **Error:** `TS2353: Object literal may only specify known properties, and 'defaultWebMCPTools' does not exist in type 'CopilotKitConfig'.` (`@copilotkit/angular` 0.6.0 = npm latest; only `@copilotkit/core` 1.91.0 has the option). `ng serve` type-checks, so the app won't build with the snippet in it (kept verbatim in `frontend/doc-verbatim/webmcp/app.config.ts`).
- **Result:** the page's "Expose one tool" path still works (probe 2026-12-07: the agent calls `searchOrders`); only the new "Expose every tool" path is blocked.

### [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components)
**#5 The "Try it" runtime (Angular tab) never answers: `server.ts` won't start under `tsx`, and every run fails with "chat() needs a threadId".**
- **Doc:** step 2, Angular tab: "the runtime is a small Node server next to the app. Start it with `npx tsx server.ts`", with `factory: ({ input, abortController }) => { ... return chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts: [...], tools, abortController }); }`.
- **Error 1:** `npx tsx server.ts` in the Angular app: `Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in node_modules/@tanstack/ai/package.json`. `@tanstack/ai` and `@tanstack/ai-openai` export only `import`, and an Angular CLI `package.json` has no `"type": "module"`, so `tsx` loads `server.ts` as CommonJS.
- **Error 2:** run as ESM (harness copy `frontend-genui/server.mts`, evidence only), every chat turn fails: `Agent execution failed: Error: chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.` The factory never passes a `threadId` to `chat()`. The chat shows no reply and no table (2 of 2 probes, 2026-12-08).
- **Confirmed by harness:** the page's other path ("Already have CopilotKit running? Do step 3 only ... For a LangChain Python agent, add CopilotKitMiddleware") works with the quickstart Deep Agent: `render_ui` is called and the standard components render (the eight sub-pages below).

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
- Tool Call Rendering: the weather tool fetches `/api/weather`, which the page leaves to the reader.
- A2UI: `catalog: productCatalog` (and `dynamicString`, `AcmeBadge`, `PanelComponent`) is never defined or imported.
- MCP Apps: only `provideMCPApps()` is shown; the MCP server and the runtime `mcpApps` config are the reader's own.
- MCP Apps, Open Generative UI: `runtimeUrl: "/api/copilotkit"` assumes a same-origin runtime the Angular setup doesn't have.
- Human-in-the-loop: the page never says where `ApprovalToolsService` is provided.
- Headless Interrupts: `injectAgentStore("ticketing")` uses a `ticketing` agent that is never shown or registered (harness maps it to the quickstart agent).
- WebMCP: `searchOrders` is never defined.
- WebMCP: "Keep one tool private" shows React code (`DeleteOrder.tsx`, `useFrontendTool` from `@copilotkit/react-core/v2`) on the Angular page; the Angular form (`webmcp: false` on `registerFrontendTool`) is only named in a sentence. `deleteOrder` is never defined.
- Sub-agents: the page links to /angular/deepagents/shared-state/streaming, which returns 404.

- Components and surfaces pages (Deep Agents sidebar, Angular tab): Catalogs, Standard catalog, Markdown mode and Adopt from A2UI use `runtimeUrl: "/api/copilotkit"`, which Angular does not serve (the Try it uses `http://localhost:8200/api/copilotkit`); their providers are `providers: [...]` fragments, and Standard catalog uses `provideCopilotKit` without importing it.
- Surfaces: `shopUI` is imported from `./shop-ui` but shown only on the Catalogs page; `ProductRow`, `Product` and `MyFallback` are never defined; the `provideGenerativeUI({...});` snippet ends with `;`, which can't stand inside the providers array.
- State and actions: `shopUI` is split over two `createGenerativeUI` blocks (state + bind, functions + events) that must be merged into one; `CartStore` and the `z` / `createGenerativeUI` imports are never shown; `CartState` and `CartActions` are `@Component({ /* ... */ })` with no template.
- Adopt from A2UI: the `Airport` and `Arrow` renderers are never shown, and `z` is not imported.

## Build-only

- `frontend/server.ts`: `LangGraphAgent` from `@copilotkit/runtime/langgraph` is not assignable to `CopilotRuntime`'s `AbstractAgent` under `tsc` (two `@ag-ui/client` copies); it runs under `tsx`.
