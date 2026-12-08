// ADDED: the page imports ProductRow from "./product-row.component" and uses a `Product` type, and shows
// neither (the reader's own row of products, the target's fallback). Minimal stand-ins.
import { Component, input } from "@angular/core";

export type Product = { id: string; name: string; price: number };

@Component({
  selector: "app-product-row",
  template: `
    <div style="display:flex;gap:12px">
      @for (p of products(); track p.id) {
        <div style="border:1px solid #ddd;border-radius:8px;padding:12px;min-width:140px">
          <b>{{ p.name }}</b><div>{{ "$" + p.price }}</div>
        </div>
      }
    </div>
  `,
})
export class ProductRow {
  readonly products = input.required<Product[]>();
}
