// src/app/a2ui-catalog.ts on the A2UI page ("Use existing web components"), verbatim except the zod import.
// https://docs.copilotkit.ai/angular/deepagents/generative-ui/a2ui
// The catalog types are zod 3 (`@copilotkit/angular` ships its own zod 3.25): with the app's zod 4 the
// published `import { z } from "zod"` fails `ng serve` with TS2740 for every page (FINDINGS.md #9), and
// `"zod/v3"` fails too (TS2322, a different copy). The rest of the app stays on zod 4; only this file uses
// the zod 3 copy that `@copilotkit/angular` installs for itself.
// a2ui : catalog start
import { ChildListSchema, createAngularCatalog } from "@copilotkit/angular/a2ui";
import { z } from "../../../../node_modules/@copilotkit/angular/node_modules/zod"; // CHANGED: doc says "zod"; the A2UI catalog needs zod 3, the app runs zod 4 (FINDINGS.md #9)
import { AcmeBadge, PanelComponent } from "./a2ui-catalog-components"; // ADDED: the page uses AcmeBadge and PanelComponent and never defines them

const catalog = createAngularCatalog(
  {
    Badge: { props: z.object({ label: z.string() }) },
    Panel: { props: z.object({ children: ChildListSchema }) },
  },
  {
    Badge: { tagName: "acme-badge", element: AcmeBadge },
    Panel: PanelComponent,
  },
  { includeBasicCatalog: true },
);
// a2ui : catalog end

// ADDED: the provider snippet passes `productCatalog`, which the page never defines; this page's only
// catalog is the one above.
export const productCatalog = catalog;
