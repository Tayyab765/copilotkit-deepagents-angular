// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions, Angular tabs
// (src/app/shop-ui.ts). The page shows `shopUI` twice: once with `state` + `bind` ("Show live app state") and
// once with `functions` + `events` ("Run your code on a click"), each with its own ProductCard props.
// ADDED: the two merged into one catalog, so one card shows the cart count and adds to the cart. Every line
// below is from one of the two blocks; the imports are never shown.
import { z } from "zod"; // ADDED: never shown on the page
import { createGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED: never shown on the page
import { ProductCard } from "./product-card.component"; // ADDED: never shown on the page

const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
      events: { onAddToCart: {} },
    },
  },
});
