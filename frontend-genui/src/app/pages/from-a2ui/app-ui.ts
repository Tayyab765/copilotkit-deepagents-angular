// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui, "Convert a custom catalog",
// "After", Angular tab, verbatim.
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/angular/generative-ui";
import { z } from "zod"; // ADDED: `z` is used and never imported
import { Airport, Arrow } from "./flight-components"; // ADDED: never shown on the page

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
