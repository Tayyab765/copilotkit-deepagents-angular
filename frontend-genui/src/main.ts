// HARNESS: one Angular app, one doc page per URL. Every page of Components and surfaces gives its own root
// providers (src/app/app.config.ts with provideGenerativeUI), and the doc says they must be root providers,
// so this entry bootstraps the page named by the first path segment (`/<page id>/demo`) with that page's own
// app.config.ts and root component, as if each were its own app. Nothing in the page code is changed by this.
import { bootstrapApplication } from '@angular/platform-browser';
import type { ApplicationConfig, Type } from '@angular/core';
import { provideCopilotChatLabels } from '@copilotkit/angular';
import { TRY_PROMPTS } from './try-prompts';

type PageApp = { appConfig: ApplicationConfig; App: Type<unknown> };

const pages: Record<string, () => Promise<PageApp>> = {
  components: () => import('./app/pages/components/entry'),
  'components-surfaces': () => import('./app/pages/surfaces/entry'),
  'components-catalogs': () => import('./app/pages/catalogs/entry'),
  'components-standard-catalog': () => import('./app/pages/standard-catalog/entry'),
  'components-state-actions': () => import('./app/pages/state-and-actions/entry'),
  'components-theming': () => import('./app/pages/theming/entry'),
  'components-transports': () => import('./app/pages/transports/entry'),
  'components-markdown-mode': () => import('./app/pages/markdown-mode/entry'),
  'components-from-a2ui': () => import('./app/pages/from-a2ui/entry'),
};

const id = location.pathname.split('/').filter(Boolean)[0] ?? '';
const load = pages[id];
if (!load) {
  document.body.innerHTML = `<p style="padding:2rem">Pages: ${Object.keys(pages).map((p) => `<a href="/${p}/demo">${p}</a>`).join(' · ')}</p>`;
} else {
  // HARNESS: the page's Try it prompt (the recorder's own, src/try-prompts.ts, generated) shown in the empty chat
  // in place of "How can I help you today?". Added next to the page's providers; the page's config is unchanged.
  const prompt = TRY_PROMPTS[id]?.prompt;
  const welcome = prompt ? [provideCopilotChatLabels({ welcomeMessageText: `Try: ${prompt}` })] : [];
  load()
    .then(({ appConfig, App }) => bootstrapApplication(App, { ...appConfig, providers: [...appConfig.providers, ...welcome] }))
    .catch((err) => console.error(err));
}
