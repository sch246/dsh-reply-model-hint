# dsh-reply-model-hint

DeepSeek Harness Web client plugin: a muted pill in each completed reply's action row showing the model that produced it (hover for `provider · model`).

Order after install: `模型名 · 用量 · 用时 · 时间`.

Browser-only Bundle for the `web` profile. The target is Harness `dsh-v0.1.6-alpha.2` with the integrated `conversation.chat.turn-stats` slot inside the usage/time action, before 用量. This required placement is not the public `assistant-actions` list; package versions alone do not establish slot availability.

The plugin reads the Host-selected closing Assistant's `providerMetadata`, populated directly from `assistant/message.source`. It creates no Conversation Definition and does not read usage routes or composer selection. A synthetic interrupted prefix without recorded metadata renders no pill. Build against the selected Host's prepared declarations; this package owns neither a compatibility SlotMap declaration nor a Host patch.

## Install and maintain

Use the [root operation table](../../README.md) and [STATE](../../.intent/state/STATE.md). The installable coordinate is this child package; the root owns build/setup/inspect/remove scripts. Profile operations require explicit `DSH_CHECKOUT`, `DSH_HOME` and `DSH_PROFILE`; setup checks by default and writes only with `--install`. Removal disposes the pill and stylesheet while retaining the shared Host slot and session data. Scripts do not build or change the Host, and do not restart services.
