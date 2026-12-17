/**
 * @dsh-external/dsh-reply-model-hint browser half (DSH 0.2.2-rc.5+).
 *
 * Registers an always-visible model pill in `conversation.chat.assistant-actions`
 * for each finalized assistant reply, reading the model attribution from the
 * session's Chat target snapshot (`assistant-step` providerMetadata or `turn-tail`
 * tokenUsage routes).
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-chat/client'
import { ModelHint, type ModelHintInjected } from './ModelHint.tsx'
import { HINT_CSS } from './hint.css.ts'

/** Required services: slot registry and target-neutral conversation assembly. */
export const inject = ['slots', 'uiConversation']

/**
 * Register the closing-message pill and its removable stylesheet.
 * @param ctx - browser plugin context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.pluginCss = '@dsh-external/dsh-reply-model-hint'
    style.textContent = HINT_CSS
    document.head.appendChild(style)
    const offHint = ctx.slots.inject('conversation.chat.assistant-actions', () => ctx.slots.register({
      name: 'conversation.chat.assistant-actions',
      id: 'reply-model',
      order: 100,
      inject: (sessionId): ModelHintInjected => ({
        hooks: {
          chat: ctx.uiConversation.binding(sessionId).target('chat'),
        },
      }),
    }, ModelHint))
    return () => {
      offHint()
      style.remove()
    }
  }, 'reply-model-hint: assistant-actions + styles')
}
