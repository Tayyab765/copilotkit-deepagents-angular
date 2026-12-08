// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions, "Then give the state
// its value from your app", Angular tab, verbatim.
import { Component, inject } from "@angular/core";
import { connectGenerativeUIState } from "@copilotkit/angular/generative-ui";
import { CartStore } from "./cart.store";
import { shopUI } from "./shop-ui";

@Component({ /* ... */ selector: "app-cart-state", template: "" }) // ADDED: selector + template (`/* ... */` on the page; a component needs a template)
export class CartState {
  readonly #cart = inject(CartStore);

  constructor() {
    connectGenerativeUIState(shopUI, "cart", () => ({ items: this.#cart.items() }));
  }
}
