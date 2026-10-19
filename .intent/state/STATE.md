# dsh-reply-model-hint intent

Status: independent intent and maintenance map. The candidate target is DeepSeek Harness `0.2.1-rc.2` with the local integrated turn-statistics slot; current deployment and semantic acceptance are not established here.

## Map entry

This repository has a Markdown STATE without STATE.json or a selected protocol. Use [Workspace operations](#workspace-operations) for build and composition, [Changed Host and verification](#changed-host-and-verification) for adaptation, and [Uninstall route](#uninstall-route) for removal. Historical logs record revision-bound evidence, not permanent implementation requirements.

## Intent

Show which model produced each completed assistant reply, as a muted pill in the same IconActions row as the shipped usage / duration / clock, in this order:

`模型名 · 用量 · 用时 · 时间`

The pill must read as part of that stock stats cluster — same visual weight, hover geometry, and spacing rhythm as the neighboring usage/time controls — not as a heavier or larger capsule beside them. Exact CSS that achieves the match is Host-revision evidence, not a portable styling checklist.

## Acceptance

- `HINT-001`: Every completed turn with an `assistant/message` shows that message's `source.model` as a pill immediately before the usage pill.
- `HINT-002`: Hover title shows `provider · model`.
- `HINT-003`: Turns whose `turn/start` is outside the loaded window may omit the pill (no crash).
- `HINT-004`: Uninstall restores the stock usage/time row and removes this package’s unused owned slot declaration. A native or shared slot remains with its owner and remaining consumers.
- `HINT-005`: At rest and on hover, the model pill matches the shipped 用量 / 用时 pills' visual weight and cluster spacing so the four-part row looks cohesive; a one-size-larger hover capsule fails this criterion.

## Sources, ownership and data

The selected source is a Harness `0.2.1-rc.2` checkout with local extensions at `94331e0d6ae81cd60ccb80ee7e45ba8a4268f863`. The selected Host must also supply `conversation.chat.turn-stats` inside the stock statistics row, immediately before usage/time. Its `closing` Assistant must expose recorded `providerMetadata`, derived from durable `assistant/message.source`, rather than billed-attempt routes or the current composer selection. The npm version alone does not establish that integrated support.

The [browser entry](../../packages/dsh-reply-model-hint/src/client/index.ts) registers one `reply-model` list entry and its disposable stylesheet. [ModelHint](../../packages/dsh-reply-model-hint/src/client/ModelHint.tsx) reads only `closing.providerMetadata`; absent metadata renders no pill. The plugin owns no Conversation Definition, session projection, SlotMap compatibility declaration or runtime data store. The Host owns message selection, shared slot declaration and placement. This repository carries no Host patch or Host build command.

The [manifest](../../packages/dsh-reply-model-hint/package.json) and [Bundle](../../packages/dsh-reply-model-hint/cordis.patch.yml) use the official out-of-tree path: `dsh.bundle.patch`, `dsh.client`, a profile package dependency and `dsh.profile.bundles`. Keep one `reply-model` list entry and one profile Bundle row. No super-injector or `dev_*` path is used.

## Workspace operations

The repository root is a private development workspace; `packages/dsh-reply-model-hint/` is the sole installable package. Package identity, version, exports and feature data remain independent. Source, build configs and output belong to that package; `.intent/`, Agent guidance and operation scripts stay at the root. There is no runtime forwarding package. Self-owned code is MIT.

Run these commands from the repository root with explicit absolute checkout and Home paths and one profile name:

```sh
export DSH_CHECKOUT=/absolute/harness
export DSH_HOME=/absolute/home
export DSH_PROFILE=web
pnpm install --ignore-scripts
npm run typecheck
npm run build
npm run setup
npm run setup -- --install
npm run inspect
npm run remove
npm run remove -- --remove
```

Build requires the selected Host's prepared declarations and local development dependencies. It links only declared Host peers inside the child package and emits this package's Host/browser artifacts. TypeScript is pinned to 5.9.3 and tsdown to 0.22.14; `DSH_BUILD_TOOLS` may select a directory containing those exact tools. No command installs dependencies implicitly, changes Host source, regenerates Host catalogs or builds the Web application.

`setup` and `remove` default to inspection; only `--install` and `--remove` write profile state. Installation uses `$DSH_CHECKOUT/apps/cli/lib/bin.js` to add the absolute child-package path through `dsh plugin`, with the selected `DSH_HOME` and `DSH_PROFILE`. Removal uses that same transaction. The CLI owns dependency, lockfile, resolution and Bundle changes. `inspect` reads those records without initializing or reconciling the profile. Installation must resolve to the selected package with one Bundle and a matching lock entry. Removal requires the dependency, root lock importer, `node_modules` entry and Bundle membership to be absent. A residual entry, including a broken link, is reported as inconsistent; the native plugin transaction owns its cleanup. Partial or conflicting membership records remain inconsistent. `npm test` verifies these installer checks in private fixtures.

For an existing root-package installation, retain profile overrides, sessions and historical Host receipts. Build the candidate, then replace the root `link:`/`file:` coordinate through `setup --install`. Update source/build aliases in their owning repositories; stable npm imports are unchanged. Do not hand-edit only the manifest or Bundle. Probe changed composition in a private Home before authorized managed activation. Historical patch receipts are not needed for this target and do not authorize reversing shared Host support. No script restarts a service.

## Changed Host and verification

Inspect the current turn-tail renderer, statistics slot, recorded provider/model fields and stock usage/time styling when upgrading. Consume the Host's selected closing message, without recreating its projection or substituting usage attribution. If the required placement or recorded fields are absent, report the missing Host extension before adapting the plugin. Preserve other consumers of the shared slot.

Typecheck/build checks API compatibility, not browser behavior. In a private composed Web profile, cold-load the actual emitted bundle and observe HINT-001–005 on a completed reply, a later composer-model change, a missing turn-start window and an interrupted prefix without a durable message. Check hover and narrow-width spacing beside the stock controls. Inspect served `lib/client.js`, console failures and immutable content revision when the pill is missing or stale. A returned build or profile transaction does not establish these observations. Live activation and restart require the task's applicable authority; this map does not authorize them.

## Uninstall route

`npm run remove -- --remove` removes this package through the selected profile transaction. Its effect disposal removes only the model pill and stylesheet; the Host statistics row and shared slot remain. Preserve session data and historical receipts. Do not reverse an old package patch against the integrated Host. After authorized activation, confirm the stock row remains and the model pill is absent; profile records alone do not prove browser unload.

## Resources

- [Integrated closing-message consumer](../logs/2026-09-20-closing-metadata-consumer.md) records this target's ownership and verification limits.
- [Visual alignment evidence](../logs/2026-09-01-turn-stats-pill-visual-alignment.md) records revision-bound CSS observations. Recheck stock siblings on a new Host rather than treating those properties as requirements.
- [Formal checkout decision](../logs/2026-09-02-formal-checkout-selection.md) preserves the user's explicit default-target choice; operations still require an explicit `DSH_CHECKOUT`.
- [Maintenance-map review](../logs/2026-09-06-installation-maintenance-map.md) records earlier inspection and evidence limits.

## Non-goals

- Replacing TurnUsagePanel / TurnTimePanel.
- Session-header / composer model seat.
- Super-injector / `dev_*` injection path.

## Current adaptation record

The frozen deployment already consumes closing-message metadata without a plugin-owned Conversation projection. This implementation preserves that ownership and removes the starting checkout's duplicate projection, SlotMap declaration and patch installer. [The migration record](../logs/2026-10-08-harness-0.2.1.md) describes the reconstruction and its evidence limits.
