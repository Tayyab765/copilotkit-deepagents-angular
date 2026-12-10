// The provider for this page's catalog: the Catalogs page's "Then give it to the provider" with this page's
// shopUI. The State and actions page shows no provider of its own.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8633/api/copilotkit" }), // CHANGED: Deep Agents runtime on 8633
    provideGenerativeUI({ ui: shopUI }),
  ],
};
