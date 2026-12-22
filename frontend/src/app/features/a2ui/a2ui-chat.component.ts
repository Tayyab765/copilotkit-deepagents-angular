/**
 * A2UI demo: a plain chat under the root provider (src/app/app.config.ts, the page's a2ui options) with the
 * page's catalog (a2ui/a2ui-catalog.ts, the "Use existing web components" snippet, basic catalog
 * included). The runtime enables A2UI with `a2ui: {}` (frontend/server.ts).
 * The "flight example" definitions (`fixedDefinitions`) use `dynamicString`, which the page never
 * defines, and have no components; they stay verbatim in frontend/doc-verbatim/a2ui/.
 * https://docs.copilotkit.ai/angular/deepagents/generative-ui/a2ui
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-a2ui-chat',
  imports: [CopilotChat],
  template: `<div style="height: 100%"><copilot-chat /></div>`,
})
export class A2uiChatComponent {}
