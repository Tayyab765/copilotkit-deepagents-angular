// ADDED: the A2UI page's catalog snippet uses `AcmeBadge` (a Custom Element "from an existing design
// system") and `PanelComponent` and never shows either. Minimal stand-ins with the snippet's props.
// https://docs.copilotkit.ai/angular/deepagents/generative-ui/a2ui
import { Component, input } from "@angular/core";
import { CopilotA2UIChild } from "@copilotkit/angular/a2ui";

/** ADDED: Custom Element for `Badge`; CopilotKit assigns the node's ComponentContext to `context`. */
export class AcmeBadge extends HTMLElement {
  set context(ctx: { componentModel: { properties: Record<string, unknown> } } | undefined) {
    this.textContent = String(ctx?.componentModel.properties["label"] ?? "");
    this.className = "a2ui-status";
  }
}

/** ADDED: Angular component for `Panel` (`children: ChildListSchema`). */
@Component({
  selector: "app-a2ui-panel",
  imports: [CopilotA2UIChild],
  template: `
    <div class="a2ui-column">
      @for (child of props().children; track $index) {
        <copilot-a2ui-child [child]="child" />
      }
    </div>
  `,
})
export class PanelComponent {
  readonly props = input.required<{ children: Array<string | { id: string; basePath?: string }> }>();
}
