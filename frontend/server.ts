/**
 * ADDED: Copilot Runtime for this harness. The Angular quickstart never shows one for Deep Agents: its
 * "Connect the selected agent backend" step links the runtime guide, whose only server is a Next.js route
 * with no agent (FINDINGS.md #1, minor).
 * Shape: the Node listener from @copilotkit/runtime/v2/node (standalone Angular quickstart), with the
 * Deep Agents quickstart's `LangGraphAgent` (docs.copilotkit.ai/deepagents/quickstart, "Setup Copilot
 * Runtime", Deep Agent tab) pointed at `langgraph dev` in ../backend (graph `sample_agent`).
 * Ports: runtime 8630 (doc: 8200), langgraph dev 8631 (doc: 8123). Override with PORT /
 * LANGGRAPH_DEPLOYMENT_URL. `support` and the other page agent names resolve to the same graph so doc
 * snippets with agentId="support" run verbatim.
 */
// quickstart : copilot runtime
import { createServer } from "node:http";
import { CopilotKitIntelligence, CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph"; // Deep Agents quickstart, Deep Agent tab
import { authApp } from "./auth-runtime"; // CHANGED: Authentication guide hook, served under /auth
import { createTranscriptionService } from "./lib/transcription-service"; // CHANGED: doc path src/lib/transcription-service.ts (generic /voice page); kept outside the Angular src tree

// Deep Agents quickstart, "Setup Copilot Runtime", Deep Agent tab: the LangGraphAgent options, verbatim.
const deploymentUrl =
  process.env["LANGGRAPH_DEPLOYMENT_URL"] || "http://localhost:8631"; // CHANGED: langgraph dev on 8631 (doc: 8123)
const deepAgent = () => // CHANGED: one fresh instance per registered name
  new LangGraphAgent({
    deploymentUrl,
    graphId: "sample_agent",
    langsmithApiKey: process.env["LANGSMITH_API_KEY"] || "",
  });

// quickstart : copilot runtime start
const runtime = new CopilotRuntime({
  agents: {
    // quickstart : connect selected agent backend
    default: deepAgent(), // CHANGED: registered as `default` (Angular quickstart callout; Deep Agents doc: sample_agent)
    // chat ui : support agent
    support: deepAgent(),
    // CHANGED: the Headless Interrupts page injects "ticketing", which no page registers or shows; no
    // page gives an agent that interrupts, so it gets the quickstart agent.
    ticketing: deepAgent(),
    // CHANGED: the Sub-agents page shows no Deep Agents backend ("Not available for Langchain DeepAgents
    // yet", FINDINGS.md); its route reaches the quickstart agent so the page loads.
    subagents: deepAgent(),
  },
  // a2ui : enable a2ui middleware start
  a2ui: {},
  // a2ui : enable a2ui middleware end
});
// quickstart : copilot runtime end

const port = Number(process.env["PORT"] ?? 8630); // CHANGED: runtime port 8630 (doc uses 8200; harness port)

// quickstart : create copilot node listener start
const copilotListener = createCopilotNodeListener({
  runtime,
  basePath: "/api/copilotkit",
  cors: true,
});
// CHANGED: threads pages (Threads Drawer, Headless Threads) need CopilotKit Intelligence; neither page
// says where its key goes. Mounted under /threads only when CPK_INTELLIGENCE_API_KEY is set (QA-RULES 9a).
try { process.loadEnvFile(".env.intelligence"); } catch {} // CHANGED: local key file (gitignored); CI passes the env var
const threadsListener = process.env["CPK_INTELLIGENCE_API_KEY"]
  ? createCopilotNodeListener({
      runtime: new CopilotRuntime({
        agents: { default: deepAgent(), support: deepAgent() },
        intelligence: new CopilotKitIntelligence({ apiKey: process.env["CPK_INTELLIGENCE_API_KEY"]! }),
        identifyUser: async () => ({ id: "dpa-angular-qa-user", name: "Deep Agents Angular QA" }), // CHANGED: no auth here
      }),
      basePath: "/api/copilotkit",
      cors: true,
    })
  : null;
if (!threadsListener) console.warn("CPK_INTELLIGENCE_API_KEY not set: /threads runtime not mounted");

// CHANGED: Voice page backend, from the generic /voice page's Backend section (its only server is a
// Next.js route `app/api/copilotkit-voice/[[...slug]]/route.ts`; ported to this Node listener under /voice).
// The doc's `createBuiltInAgent()` demo helper is replaced by the quickstart agent ("replace them with your own agent").
try { process.loadEnvFile("../backend/.env"); } catch {} // CHANGED: OpenAI key lives in backend/.env
process.env["OPENAI_TRANSCRIPTION_API_KEY"] ??= process.env["OPENAI_API_KEY"]; // CHANGED: doc's key name, same OpenAI key
const voiceRuntime = new CopilotRuntime({
  agents: { default: deepAgent() },
  runner: new InMemoryAgentRunner(),
  transcriptionService: createTranscriptionService(),
});
const voiceListener = createCopilotNodeListener({
  runtime: voiceRuntime,
  basePath: "/api/copilotkit-voice",
  cors: true,
});

// CHANGED: /auth/* goes to the Authentication guide's hooked runtime (auth-runtime.ts).
createServer((req, res) => {
  if (threadsListener && req.url?.startsWith("/threads/")) {
    req.url = req.url.slice("/threads".length);
    threadsListener(req, res);
    return;
  }
  if (req.url?.startsWith("/voice/")) {
    req.url = req.url.slice("/voice".length);
    voiceListener(req, res);
    return;
  }
  if (req.url?.startsWith("/auth/")) {
    req.url = req.url.slice("/auth".length);
    authApp(req, res);
    return;
  }
  copilotListener(req, res);
}).listen(port, () => {
  console.log(
    `Copilot Runtime listening at http://localhost:${port}/api/copilotkit`,
  );
  console.log(`Deep Agents server: ${deploymentUrl} (graph sample_agent)`);
});
// quickstart : create copilot node listener end
