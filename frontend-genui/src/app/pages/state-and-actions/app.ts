// ADDED: mounts the page's CartState and CartActions, a cart panel that reads CartStore, and the chat
// (<copilot-chat />, the Components page's app.ts).
import { Component, inject } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CartActions } from "./cart-actions.component";
import { CartState } from "./cart-state.component";
import { CartStore } from "./cart.store";

@Component({
  selector: "app-root",
  imports: [CopilotChat, CartState, CartActions],
  template: `
    <app-cart-state /><app-cart-actions />
    <div style="display:flex;height:100vh">
      <aside data-testid="cart" style="width:220px;border-right:1px solid #e5e5e5;padding:16px">
        <b>Cart</b>
        @for (item of cart.items(); track item.productId) {
          <div>{{ item.productId }} × {{ item.quantity }}</div>
        } @empty {
          <div style="color:#888">empty</div>
        }
      </aside>
      <main style="flex:1"><copilot-chat /></main>
    </div>
  `,
})
export class App {
  protected readonly cart = inject(CartStore);
}
