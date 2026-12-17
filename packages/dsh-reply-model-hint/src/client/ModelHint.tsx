import { memo } from 'react'
import type { HostObservable, InjectFace, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { ChatNode, ChatSnapshot } from '@deepseek-ai/dsh-client-ui-chat/client'

export interface ModelHintInjected {
  readonly hooks: {
    readonly chat: HostObservable<ChatSnapshot | undefined>
  }
}

type ModelHintProps = PropsRuntime<'conversation.chat.assistant-actions'> & InjectFace<ModelHintInjected>

interface ModelAttribution {
  readonly provider: string
  readonly model: string
}

function findAttribution(snapshot: ChatSnapshot | undefined, messageId: string): ModelAttribution | undefined {
  if (snapshot === undefined) return undefined
  let fallback: ModelAttribution | undefined
  for (const rawNode of snapshot.nodes.values()) {
    const node = rawNode as ChatNode
    if (node.kind === 'assistant-step') {
      const finalNode = node.data.finalNode
      if (finalNode?.messageId === messageId && finalNode.providerMetadata !== undefined) {
        return finalNode.providerMetadata
      }
    } else if (node.kind === 'turn-tail') {
      const closing = node.data.closing
      if (closing?.finalNode.messageId === messageId) {
        if (closing.finalNode.providerMetadata !== undefined) {
          return closing.finalNode.providerMetadata
        }
        const lastRoute = node.data.tokenUsage?.routes?.at(-1)
        if (lastRoute !== undefined) fallback = lastRoute
      }
    }
  }
  return fallback
}

/**
 * One always-visible model pill seated in each completed reply's action strip.
 * Visible text is the model id; provider rides the hover title.
 */
export const ModelHint = memo(function ModelHint({ messageId, useChat }: ModelHintProps) {
  const replyModel = useChat(snapshot => findAttribution(snapshot, messageId))
  if (replyModel === undefined) return null
  return (
    <span
      className="dsh-reply-model-hint"
      data-dsh-reply-model-hint=""
      title={`${replyModel.provider} · ${replyModel.model}`}
    >
      {replyModel.model}
    </span>
  )
})
