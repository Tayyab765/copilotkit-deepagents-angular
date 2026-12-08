// ADDED: a home page with the Featured Products row (the page's FeaturedProducts) next to the chat
// (<copilot-chat />, the Components page's app.ts). The sample products are the row's own content.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { FeaturedProducts } from "./featured-products.component";
import type { Product } from "./product-row.component";

@Component({
  selector: "app-root",
  imports: [CopilotChat, FeaturedProducts],
  template: `
    <div style="display:flex;height:100vh">
      <main style="flex:1;padding:24px;overflow:auto">
        <h2>Featured Products</h2>
        <app-featured-products [products]="products" />
      </main>
      <aside style="width:440px;border-left:1px solid #e5e5e5"><copilot-chat /></aside>
    </div>
  `,
})
export class App {
  protected readonly products: Product[] = [
    { id: "tee", name: "Classic Tee", price: 20 },
    { id: "tote", name: "Canvas Tote", price: 15 },
  ];
}
