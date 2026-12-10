// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components, "Try it", step 3 "Turn on generative UI",
// Angular tab (src/app/app.config.ts), verbatim.
// This harness tests Deep Agents, so the page runs its "Already have CopilotKit running? Do step 3 only" path:
// step 3 on the Deep Agents runtime (deepagents-server.ts, the quickstart Deep Agent with CopilotKitMiddleware),
// not step 2's BuiltInAgent + TanStack AI server (server.ts, kept verbatim as evidence: FINDINGS.md #5).
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8633/api/copilotkit" }), // CHANGED: the Deep Agents runtime on 8633 (doc: step 2's server.ts on 8200)
    provideGenerativeUI({ ui: standardUI }),
  ],
};
