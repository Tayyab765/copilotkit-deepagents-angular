// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs, "Then give it to the provider",
// Angular tab (src/app/app.config.ts). The page shows only the `providers: [...]` lines.
import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows a providers fragment only
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8633/api/copilotkit" }), // CHANGED: Deep Agents runtime on 8633 (doc: "/api/copilotkit", which Angular does not serve)
    provideGenerativeUI({ ui: shopUI }),
  ],
};
