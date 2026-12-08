// ADDED: the page's catalog uses the renderers `Airport` and `Arrow` ("Your renderers stay as they are") and
// never shows them. Minimal stand-ins with the "After" props (code, city).
import { Component, input } from "@angular/core";

@Component({
  selector: "app-airport",
  template: `<div style="display:inline-block;text-align:center;padding:8px 16px;border:1px solid #ddd;border-radius:8px"><b style="font-size:1.4em">{{ code() }}</b><div>{{ city() }}</div></div>`,
})
export class Airport {
  readonly code = input.required<string>();
  readonly city = input.required<string>();
}

@Component({ selector: "app-arrow", template: `<span style="font-size:1.6em;padding:0 12px">→</span>` })
export class Arrow {}
