/**
 * ADDED: the runtime for the Components and surfaces sub-pages (Surfaces, Catalogs, Standard catalog, State and
 * actions, Theming, Transports, Markdown mode, Adopt from A2UI). The Components page says: "Already have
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

const runtime = new CopilotRuntime({
  agents: {
    // CHANGED: registered as `default` (the id <copilot-chat /> uses; Deep Agents doc: sample_agent)
    default: new LangGraphAgent({
      deploymentUrl,
      graphId: "sample_agent",
      langsmithApiKey: process.env["LANGSMITH_API_KEY"] || "",
    }),
  },
  runner: new InMemoryAgentRunner(),
});

const port = Number(process.env["PORT"] ?? 8623); // CHANGED: harness port 8623
createServer(createCopilotNodeListener({ runtime, basePath: "/api/copilotkit", cors: true })).listen(port, () => {
  console.log(`Deep Agents Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
