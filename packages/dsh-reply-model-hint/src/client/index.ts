/**
 * @dsh-external/dsh-reply-model-hint browser half.
 *
 * Adds a model pill before the shipped usage/time triggers on each completed
 * turn's IconActions row:
 *
 * - registers a `conversation.chat.turn-stats` list entry that renders that
 *   closing message's recorded providerMetadata as a muted pill before usage/time.
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-chat/client'
import { ModelHint } from './ModelHint.tsx'
import { HINT_CSS } from './hint.css.ts'

/** Required service: the renderer-owned slot registry. */
export const inject = ['slots']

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
    const offHint = ctx.slots.inject('conversation.chat.turn-stats', () => ctx.slots.register({
      name: 'conversation.chat.turn-stats',
      id: 'reply-model',
      order: 0,
    }, ModelHint))
    return () => {
      offHint()
      style.remove()
    }
  }, 'reply-model-hint: turn-stats + styles')
}
