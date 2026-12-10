// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces, "When a component fails",
// Angular tab (src/app/app.config.ts). The page shows the provideGenerativeUI call only; the providers around
// it are the Catalogs page's "Then give it to the provider".
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED
import { MyFallback } from "./my-fallback.component"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8633/api/copilotkit" }), // CHANGED: Deep Agents runtime on 8633
    provideGenerativeUI({
      ui: shopUI,
      onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
      // A component with the inputs `message` and `componentId`, and
      // `retry` if it declares it.
      errorFallback: MyFallback,
    }), // CHANGED: the page ends the call with `;`, which cannot stand inside the providers array
  ],
};
