/**
 * HARNESS: the "Try it" box of each page: what to do, and what passes. The prompt itself is not written here:
 * it is the recorder's prompt (autorecorder/config/pages.config.ts), read into try-prompts.ts by
 * scripts/generate-sources.ts, so the doc route, the demo and the clip always use the same one.
 * Keys are route paths without the leading slash.
 */
import type { Routes } from '@angular/router';
import { provideCopilotChatLabels } from '@copilotkit/angular';

import { TRY_PROMPTS } from './try-prompts';

export interface TryItNote {
  /** What to do, before or around sending the prompt. Optional: the default is "Open the demo and send:". */
  steps?: string;
  pass: string;
  fail: string;
}

const NOTES: Record<string, TryItNote> = {
  quickstart: {
    pass: 'the reply streams in and renders as markdown.',
    fail: 'nothing streams: one of the servers is down (see the Introduction route).',
  },
  'prebuilt-components': {
    steps: 'Send this in the inline chat, then open the popup launcher and send it again:',
    pass: 'the inline chat (agentId "support") replies, and the popup replies too.',
    fail: 'no reply in either chat, or no popup launcher.',
  },
  'multimodal-attachments': {
    steps: 'Attach the chart image (frontend/public) with the paperclip, then send:',
    pass: 'the reply reads the chart: its title and the highest quarter.',
    fail: 'the agent says it cannot see an image, or no reply.',
  },
  voice: {
    steps: 'Click the mic button in the composer and say:',
    pass: 'the transcript lands in the composer, and the agent answers it.',
    fail: 'no mic button, or the transcript never reaches the composer.',
  },
  'clf-css': {
    pass: 'the user bubble is blue (#2563eb) and the assistant bubble pale blue (#eff6ff).',
    fail: 'the messages keep the default colors.',
  },
  'clf-slots': {
    pass: 'the reply renders through the custom assistant message (the "Assistant" label).',
    fail: 'the reply uses the default message, or the custom one is empty.',
  },
  'clf-headless-ui': {
    steps: 'Type in the hand-written textarea and click Send:',
    pass: 'the reply appears as an article in the hand-written transcript.',
    fail: 'the app does not load, or no reply appears.',
  },
  'threads-drawer': {
    pass: 'the drawer lists the conversation next to the chat.',
    fail: 'the drawer stays empty after the reply.',
  },
  'headless-threads': {
    pass: 'the injectThreads list shows the conversation.',
    fail: 'only the New conversation button shows.',
  },
  'frontend-tools': {
    pass: 'the agent calls change_background and the gradient behind the chat changes.',
    fail: 'the background stays the same.',
  },
  'gen-ui-tool-based': {
    pass: 'show_incident renders the incident card with the id INC-4711.',
    fail: 'no card, or a card without the id.',
  },
  'gen-ui-tool-rendering': {
    pass: 'the weather card shows the city and a weather result.',
    fail: 'no card, or the card shows something that is not weather.',
  },
  a2ui: {
    pass: 'an A2UI surface renders in the chat.',
    fail: 'the agent answers in text only.',
  },
  'mcp-apps': {
    pass: 'an MCP app renders in the chat.',
    fail: 'the agent answers in text only.',
  },
  'open-generative-ui': {
    steps: 'Send this, then click an Open button inside the generated UI:',
    pass: 'a sandboxed UI renders, and its button calls setDashboardFilter.',
    fail: 'no sandboxed UI, or its button does nothing.',
  },
  'shared-state': {
    steps: 'Click "Mark high priority", then send:',
    pass: 'the panel shows "Priority: high" and the agent answers "high".',
    fail: 'the agent does not know the priority.',
  },
  'agent-readonly': {
    steps: 'Click "Use London time", then send:',
    pass: 'the agent knows Ada, Europe/London and record-42 from the app context.',
    fail: 'the agent does not see the app context.',
  },
  'human-in-the-loop': {
    steps: 'Send this, then click Approve on the card:',
    pass: 'the approval card appears in the chat and, after Approve, the run continues with the result.',
    fail: 'no card, or the run never resumes.',
  },
  'use-interrupt': {
    steps: 'Send this, then answer the interrupt panel above the chat:',
    pass: 'the interrupt panel appears, and after your choice the run resumes.',
    fail: 'no panel: the agent never pauses.',
  },
  'headless-interrupts': {
    steps: 'Send this, then click Approve on the ticket approval:',
    pass: 'the ticket approval appears, and after Approve the run resumes.',
    fail: 'no approval UI, or the run never resumes.',
  },
  webmcp: {
    pass: 'the agent calls searchOrders and answers with the orders.',
    fail: 'searchOrders is never called.',
  },
  'multi-agent-subagents': {
    pass: 'the supervisor delegates, and the delegation log fills in.',
    fail: 'no delegation is logged.',
  },
  auth: {
    steps: 'Send this signed out, then click Sign in and send it again:',
    pass: 'signed out there is no reply (401); signed in the agent replies.',
    fail: 'it replies while signed out, or not after signing in.',
  },
  inspector: {
    pass: 'the Inspector launcher sits in the bottom-left corner and the chat replies.',
    fail: 'no Inspector, or the launcher is elsewhere.',
  },
  components: {
    pass: 'the plans arrive as a standard table in the chat.',
    fail: 'the agent asks which product you mean and no table renders (FINDINGS.md #6; the fix is GENUI_GAP_FIX=1 on the Deep Agents runtime).',
  },
  'components-surfaces': {
    pass: 'the shoes replace the Featured Products row as product cards, outside the chat.',
    fail: 'the row keeps its own products, or the shoes show only in the chat.',
  },
  'components-catalogs': {
    pass: 'the catalog’s own ProductCard components render in the chat.',
    fail: 'the agent answers in text only.',
  },
  'components-standard-catalog': {
    pass: 'the plans arrive as a standard Table component.',
    fail: 'the agent answers in text or markdown only.',
  },
  'components-state-actions': {
    steps: 'Send this, then click "Add to cart" on the card:',
    pass: 'the cart shows trail-runner × 1 and the card says "In cart: 1", with no new agent turn.',
    fail: 'no card, or the cart and the card do not change.',
  },
  'components-theming': {
    pass: 'the card renders with the theme: an amber (#d97706) accent on the button.',
    fail: 'no card, or the default accent color.',
  },
  'components-transports': {
    pass: 'the plans arrive as a standard table through the render_ui tool.',
    fail: 'the agent answers in text only.',
  },
  'components-markdown-mode': {
    steps: 'Send this, then move the slider:',
    pass: 'the reply holds a live surface with a seats slider and the price.',
    fail: 'the reply shows a raw code block, or text only.',
  },
  'components-from-a2ui': {
    pass: 'two Airport components (SFO, JFK) render with an Arrow between them.',
    fail: 'no Airport component renders.',
  },
};

export interface TryIt extends TryItNote {
  prompt: string;
  spoken?: boolean;
}

/** The Try it box of a route ("/a2ui" or "a2ui"), or undefined when the recorder has no prompt for it. */
export function tryItFor(route: string): TryIt | undefined {
  const key = route.replace(/^\/+|\/+$/g, '').replace(/\/demo$/, '');
  const p = TRY_PROMPTS[key];
  if (!p) return undefined;
  const note = NOTES[key] ?? { pass: 'the agent replies.', fail: 'no reply.' };
  return { ...note, prompt: p.prompt, spoken: p.spoken };
}

/**
 * HARNESS: shows a demo's prompt in the empty chat ("Try: ..." in place of "How can I help you today?").
 * Added as a route-level provider on every `<route>/demo` route (app.routes.ts), so no page code changes.
 */
export function withTryItWelcome(routes: Routes): Routes {
  return routes.map((r) => {
    const t = r.path?.endsWith('/demo') ? tryItFor(r.path) : undefined;
    if (!t) return r;
    const welcome = provideCopilotChatLabels({ welcomeMessageText: `Try: ${t.prompt}` });
    return { ...r, providers: [...(r.providers ?? []), welcome] };
  });
}
