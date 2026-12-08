// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components, "Try it", step 3, Angular tab
// (src/app/app.ts), verbatim.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

@Component({
  selector: "app-root",
  imports: [CopilotChat],
  template: `<copilot-chat />`,
})
export class App {}
