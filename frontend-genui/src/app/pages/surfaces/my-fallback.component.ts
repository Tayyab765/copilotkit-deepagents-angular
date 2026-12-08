// ADDED: "When a component fails" passes `errorFallback: MyFallback` and only describes it ("A component with
// the inputs `message` and `componentId`, and `retry` if it declares it"). Minimal stand-in.
import { Component, input } from "@angular/core";

@Component({
  selector: "app-my-fallback",
  template: `<p role="alert">{{ componentId() }}: {{ message() }} @if (retry(); as r) { <button (click)="r()">Retry</button> }</p>`,
})
export class MyFallback {
  readonly message = input<string>();
  readonly componentId = input<string>();
  readonly retry = input<() => void>();
}
