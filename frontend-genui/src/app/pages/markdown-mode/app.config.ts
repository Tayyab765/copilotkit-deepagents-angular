// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components/markdown-mode, "Turn it on", Angular tab
// (src/app/app.config.ts). The page shows the imports and the `providers: [...]` lines.
import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows a providers fragment only
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8633/api/copilotkit" }), // CHANGED: Deep Agents runtime on 8633 (doc: "/api/copilotkit")
    provideGenerativeUI({ ui: standardUI, transport: "markdown" }),
  ],
};
