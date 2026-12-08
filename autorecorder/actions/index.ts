/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take (the Quickstart).
 * Deep Agents (Python) + Angular. Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  runA2uiAction,
  runAgentReadonlyAction,
  runAttachmentsAction,
  runAuthPageAction,
  runCssAction,
  runFrontendToolsAction,
  runGenUiCatalogAction,
  runGenUiFromA2uiAction,
  runGenUiMarkdownAction,
  runGenUiStateActionsAction,
  runGenUiSurfacesAction,
  runGenUiTableAction,
  runGenUiThemingAction,
  runHeadlessThreadsAction,
  runHeadlessUiAction,
  runHitlPageAction,
  runInspectorPageAction,
  runInterruptAction,
  runMcpAppsAction,
  runOpenGenUiAction,
  runPrebuiltAction,
  runSharedStatePageAction,
  runSlotsAction,
  runSubagentsPageAction,
  runThreadsDrawerAction,
  runToolBasedAction,
  runToolRenderingAction,
  runVoicePageAction,
  runWebmcpAction,
} from './dpa.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  'prebuilt-components': runPrebuiltAction,
  'multimodal-attachments': runAttachmentsAction,
  voice: runVoicePageAction, // spoken through the fake mic (fakeMicWav)
  'clf-css': runCssAction,
  'clf-slots': runSlotsAction,
  'clf-headless-ui': runHeadlessUiAction,
  'threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  'frontend-tools': runFrontendToolsAction,
  'gen-ui-tool-based': runToolBasedAction,
  'gen-ui-tool-rendering': runToolRenderingAction,
  a2ui: runA2uiAction,
  'mcp-apps': runMcpAppsAction,
  'open-generative-ui': runOpenGenUiAction,
  'shared-state': runSharedStatePageAction,
  'agent-readonly': runAgentReadonlyAction,
  'human-in-the-loop': runHitlPageAction,
  'use-interrupt': runInterruptAction,
  'headless-interrupts': runInterruptAction,
  webmcp: runWebmcpAction,
  'multi-agent-subagents': runSubagentsPageAction,
  auth: runAuthPageAction,
  inspector: runInspectorPageAction,
  // Declarative > Components and surfaces (frontend-genui/).
  components: runGenUiTableAction,
  'components-surfaces': runGenUiSurfacesAction,
  'components-catalogs': runGenUiCatalogAction,
  'components-standard-catalog': runGenUiTableAction,
  'components-state-actions': runGenUiStateActionsAction,
  'components-theming': runGenUiThemingAction,
  'components-transports': runGenUiTableAction,
  'components-markdown-mode': runGenUiMarkdownAction,
  'components-from-a2ui': runGenUiFromA2uiAction,
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  // ng serve loads lazy route chunks on demand, so markup can be on screen before it is wired.
  await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
