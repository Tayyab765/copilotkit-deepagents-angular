// HARNESS (evidence only, FINDINGS.md): byte-for-byte copy of server.ts, run as ESM. The doc's `npx tsx server.ts`
// fails in an Angular app (no "type": "module"): @tanstack/ai has only an "import" export (ERR_PACKAGE_PATH_NOT_EXPORTED).
// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components, "Try it", step 2 "Add the runtime and
// an agent", Angular tab (server.ts), verbatim. Start it with `npx tsx server.ts`.
// The only edit is the port (doc: 8200, no override given): CHANGED below.
import { createServer } from "node:http";
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import {
  BuiltInAgent,
  convertInputToTanStackAI,
  CopilotRuntime,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts: [
        "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        ...systemPrompts,
      ],
      tools,
      abortController,
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

createServer(
  createCopilotNodeListener({ runtime, basePath: "/api/copilotkit", cors: true }),
).listen(8622, () => { // CHANGED: harness port 8622 (doc: 8200)
  console.log("Copilot Runtime listening at http://localhost:8622/api/copilotkit"); // CHANGED: 8622 (doc: 8200)
});
