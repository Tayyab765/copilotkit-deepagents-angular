/**
 * ADDED: the runtime for every Components and surfaces page (Components itself, Surfaces, Catalogs, Standard
 * catalog, State and actions, Theming, Transports, Markdown mode, Adopt from A2UI). This harness tests Deep
 * Agents, so it follows the page's Deep Agents path, not step 2's BuiltInAgent server. The Components page says: "Already have
 * CopilotKit running? Do step 3 only. Your runtime needs no change ... For a LangChain Python agent, add
 * CopilotKitMiddleware." So this is the harness's existing Deep Agents runtime (frontend/server.ts: the Deep
 * Agents quickstart's LangGraphAgent, graph `sample_agent`, whose agent already has CopilotKitMiddleware),
 * with nothing added for generative UI. Its own process only because frontend/ pins an older
 * @copilotkit/runtime and enables the A2UI middleware; this one is the latest runtime a new reader installs.
 * Ports: 8623 (harness), langgraph dev 8621 (Deep Agents doc: 8123).
 */
import { createServer } from "node:http";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph"; // Deep Agents quickstart, Deep Agent tab

const deploymentUrl = process.env["LANGGRAPH_DEPLOYMENT_URL"] || "http://localhost:8621"; // CHANGED: 8621 (doc: 8123)

// CHANGED: registered as `default` (the id <copilot-chat /> uses; Deep Agents doc: sample_agent)
const deepAgent = new LangGraphAgent({
  deploymentUrl,
  graphId: "sample_agent",
  langsmithApiKey: process.env["LANGSMITH_API_KEY"] || "",
});

/*
 * ADDED: GAP FIX, OFF by default. The recommended fix for FINDINGS.md #6; the docs do not have it.
 * The Components page says "Already have CopilotKit running? Do step 3 only. Your runtime needs no change".
 * With step 3 alone the runtime does add the render_ui tool and the generative UI guide to every run (both reach
 * the Deep Agent's system prompt through CopilotKitMiddleware's "App Context"). Even so, the quickstart Deep Agent
 * ("You are a helpful research assistant.") answers the page's prompt with a clarifying question ("Which product
 * or service are you comparing?"), and render_ui renders nothing: 3 of 3 probes, 2026-12-08.
 * The doc's own step-2 agent (server.ts) carries an instruction the Deep Agent never gets:
 *   "When a visual answer helps, render it with generative UI."
 * That sentence alone is not enough (2 of 2 probes still asked a question). Sending it together with "call
 * render_ui in the same turn, and use example data instead of asking" renders the table (2 of 2 probes, ~30 s).
 * Recommended for the docs: in the "Do step 3 only" path, tell the reader that an existing agent needs this
 * instruction in its system prompt; or make the runtime's generative UI guide say it.
 * Off by default, so the harness shows what a reader of the page gets. Start with GENUI_GAP_FIX=1 to turn it on.
 */
if (process.env["GENUI_GAP_FIX"] === "1") {
  deepAgent.use((input, next) =>
    next.run({
      ...input,
      context: [
        ...(input.context ?? []),
        {
          description: "Generative UI",
          value:
            "When a visual answer helps, render it with generative UI." + // the doc's step-2 system prompt line
            " Call render_ui in the same turn; when the request names no data, use clear example data instead of asking a clarifying question.",
        },
      ],
    }),
  );
}

const runtime = new CopilotRuntime({
  agents: {
    default: deepAgent,
  },
  runner: new InMemoryAgentRunner(),
});

const port = Number(process.env["PORT"] ?? 8623); // CHANGED: harness port 8623
createServer(createCopilotNodeListener({ runtime, basePath: "/api/copilotkit", cors: true })).listen(port, () => {
  console.log(`Deep Agents Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
