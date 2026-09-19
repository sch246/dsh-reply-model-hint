# dsh-reply-model-hint workspace

This repository keeps its independent Git history and intent map. The installable plugin is [packages/dsh-reply-model-hint](packages/dsh-reply-model-hint/README.md); the root is a private development workspace. Begin with [STATE](.intent/state/STATE.md) for effects, target prerequisites, data preservation and verification.

The target is Harness `dsh-v0.1.6-alpha.2` with the integrated `conversation.chat.turn-stats` slot. The Host supplies its closing Assistant and recorded `providerMetadata`; this plugin owns only the pill and stylesheet. It does not declare a second message projection, patch the Host, generate Host catalogs or build Host packages. The npm version range alone does not establish slot availability.

Set `DSH_CHECKOUT`, `DSH_HOME` and `DSH_PROFILE` explicitly for profile operations. Prepare workspace development dependencies with `pnpm install --ignore-scripts`. Build links declared Host peers inside the child package and uses the selected checkout's prepared declarations. Local TypeScript 5.9.3 and tsdown 0.22.14 are required; `DSH_BUILD_TOOLS` may select another directory containing those versions. Commands do not install dependencies automatically.

| Entry from this root | Effect |
| --- | --- |
| `npm run build` | Build the child Host entry, browser declarations and browser bundle against `DSH_CHECKOUT`. |
| `npm run typecheck` | Check the Host and browser compiler programs. |
| `npm test` | Check installer membership and residual-link handling in isolated fixtures. |
| `npm run setup` | Inspect the selected profile without changing it. |
| `npm run setup -- --install` | Add the built child package through the selected Host CLI and verify installation records. |
| `npm run inspect` | Read dependency, lockfile, resolved path and Bundle state. |
| `npm run remove` | Inspect removal state without changing it. |
| `npm run remove -- --remove` | Remove the profile package through the selected CLI and verify absence. |

The root is not a plugin coordinate. Replace existing root links through the setup transaction after preparing the child package; update external source/build aliases in their owning repositories. Removal preserves the shared Host slot and session data. Historical patch receipts do not authorize reversing Host-owned code. No script restarts a service. Self-owned code is MIT. Build success does not establish cold-browser loading, recorded-model attribution, visual cohesion or unload acceptance.
