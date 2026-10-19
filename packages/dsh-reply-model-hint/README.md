# dsh-reply-model-hint

Show the model that produced each completed reply as a muted pill before usage/time. The hover title contains `provider · model`, read from the selected closing Assistant's durable provider metadata. Missing metadata renders no pill.

Use the [root operations](../../README.md) and [intent map](../../.intent/state/STATE.md). Build against Harness `0.2.1-rc.2` with the local generic `conversation.chat.turn-stats` slot. The package owns its list entry and removable stylesheet; shared Host slots and reply selection remain with Harness. Installation and removal transact only the explicit profile.
