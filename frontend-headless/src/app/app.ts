import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TRY_PROMPTS } from '../try-prompts';

// HARNESS: the page's Try it prompt (the recorder's own, src/try-prompts.ts, generated) above the hand-written
// chat, which has no empty-chat text of its own. The doc's component is unchanged.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    @if (prompt) {
      <p style="margin:16px 0 8px;font:600 15px system-ui,sans-serif;color:#0f172a">Try: {{ prompt }}</p>
    }
    <router-outlet />
  `,
})
export class App {
  protected readonly prompt = TRY_PROMPTS['clf-headless-ui']?.prompt;
}
