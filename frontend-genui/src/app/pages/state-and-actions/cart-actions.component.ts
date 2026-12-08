// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions, "Run your code on a
// click", Angular tab (registerGenerativeUIFunction), verbatim.
import { Component, inject } from "@angular/core";
import { registerGenerativeUIFunction } from "@copilotkit/angular/generative-ui";
import { CartStore } from "./cart.store";
import { shopUI } from "./shop-ui";

@Component({ /* ... */ selector: "app-cart-actions", template: "" }) // ADDED: selector + template (`/* ... */` on the page)
export class CartActions {
  readonly #cart = inject(CartStore);

  constructor() {
    registerGenerativeUIFunction(shopUI, "addToCart", ({ productId, quantity }) => {
      this.#cart.addItem(productId, quantity);
      return { added: productId };
    });
  }
}
