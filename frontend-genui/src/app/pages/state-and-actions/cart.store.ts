// ADDED: the page injects CartStore from "./cart.store" (items(), addItem(productId, quantity)) and never
// shows it. Minimal stand-in.
import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class CartStore {
  readonly items = signal<{ productId: string; quantity: number }[]>([]);

  addItem(productId: string, quantity: number) {
    this.items.update((items) => {
      const hit = items.find((i) => i.productId === productId);
      return hit
        ? items.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i))
        : [...items, { productId, quantity }];
    });
  }
}
