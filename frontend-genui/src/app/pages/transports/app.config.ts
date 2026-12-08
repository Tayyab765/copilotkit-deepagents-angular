// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components/transports, "Tool transport", Angular
// tab: `provideGenerativeUI({ ui: standardUI }),`, verbatim. The providers around it are the Standard catalog
// page's. "Your agent must use the tools and the context entries of the run ... For a LangChain Python agent,
// add CopilotKitMiddleware": the Deep Agent (backend/main.py) already has it.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8623/api/copilotkit" }), // ADDED: Deep Agents runtime on 8623
    provideGenerativeUI({ ui: standardUI }),
  ],
};
