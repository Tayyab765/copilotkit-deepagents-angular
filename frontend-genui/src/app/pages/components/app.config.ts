// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components, "Try it", step 3 "Turn on generative UI",
// Angular tab (src/app/app.config.ts), verbatim.
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8622/api/copilotkit" }), // CHANGED: server.ts on 8622 (doc: 8200)
    provideGenerativeUI({ ui: standardUI }),
  ],
};
