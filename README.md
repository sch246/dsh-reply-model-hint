# dsh-reply-model-hint workspace

This repository keeps its independent Git history and intent map. The installable plugin is [packages/dsh-reply-model-hint](packages/dsh-reply-model-hint/README.md); the root is a private development workspace. Begin with [STATE](.intent/state/STATE.md) for effects, target prerequisites, data preservation and Host patch ownership.

The included reversible patch targets immutable Harness `c291e7961a515f6d7af9304e7fd1d257929aef26`; no unpublished Host commit is needed. The generic stats slot consumes the official closing Assistant, whose provenance comes from its durable message rather than billed-attempt routes. The plugin owns only the pill and its styling.

Set `DSH_CHECKOUT`, `DSH_HOME` and `DSH_PROFILE` explicitly for profile operations. Setup first builds necessary Host Remote declarations, then patched ui-chat declarations and bundle, then this plugin. Direct plugin builds require those prepared declarations. Install development tools explicitly with `pnpm install --ignore-scripts`, or select an existing tools directory with `DSH_BUILD_TOOLS`; TypeScript 5.9.3 and tsdown 0.22.14 are required. Commands do not install build dependencies automatically or rebuild the full Web application.

| Entry from this root | Effect |
| --- | --- |
| `npm run build` | Build the child package; requires `DSH_CHECKOUT`. |
| `npm run typecheck` | Check the owning compiler programs. |
| `npm run setup` | Check the selected profile and, where owned, Host patch. |
| `npm run setup -- --install` | Install `packages/dsh-reply-model-hint/` through the selected Host CLI and verify profile resolution. |
| `npm run inspect` | Read dependency, lockfile, resolved path and Bundle state without changing the profile. |
| `npm run remove` | Check removal state and, where owned, patch applicability. |
| `npm run remove -- --remove` | Remove the profile package; Host removal rules remain in STATE. |
| `npm run remove:host` | Check exact owned-source reversal without changing the profile or Host. |
| `npm run remove:host -- --remove-unshared` | After checking remaining consumers, remove the profile package and its exact owned Host patch, then rebuild ui-chat. |

The root is not a plugin coordinate. Migrate existing root links with the setup transaction after preparing the child package; update external source/build aliases in their owning repositories. Package versions, npm identities, exports and feature data remain independent. No script restarts a service. Self-owned code is MIT; any `patches/LICENSE` retains the Host excerpts' original MIT notice.

Setup records patch digest, immutable source target, ownership, Host HEAD and installation completion in the checkout's Git-private receipt. A pre-existing patch without this receipt remains externally owned; a different receipt or drifted source requires reconciliation. `remove:host` refuses missing, foreign or drifted ownership. Exact reversal proves byte applicability, not absence of other consumers: keep shared Host support and use profile-only removal when another plugin needs it. A failed build leaves the receipt for inspection and repair. Builds and patch checks do not establish cold-browser loading, model attribution, visual cohesion or live removal acceptance.
