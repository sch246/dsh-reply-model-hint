# dsh-reply-model-hint workspace

This repository keeps its independent Git history and intent map. The installable plugin is [packages/dsh-reply-model-hint](packages/dsh-reply-model-hint/README.md); the root is a private development workspace. Begin with [STATE](.intent/state/STATE.md) for effects, target prerequisites, data preservation and Host capability ownership.

Set `DSH_CHECKOUT`, `DSH_HOME` and `DSH_PROFILE` explicitly for profile operations. Build uses the selected checkout's prepared declarations and local development tools; prepare dependencies explicitly with `pnpm install --ignore-scripts`. Commands do not install build dependencies automatically.

| Entry from this root | Effect |
| --- | --- |
| `npm run build` | Build the child package; requires `DSH_CHECKOUT`. |
| `npm run typecheck` | Check the owning compiler programs. |
| `npm run setup` | Check the selected profile's installation records. |
| `npm run setup -- --install` | Install `packages/dsh-reply-model-hint/` through the selected Host CLI and verify profile resolution. |
| `npm run inspect` | Read dependency, lockfile, resolved path and Bundle state without changing the profile. |
| `npm run remove` | Check the selected profile's removal state. |
| `npm run remove -- --remove` | Remove the profile package through the selected Host CLI. |

The root is not a plugin coordinate. Migrate existing root links with the setup transaction after preparing the child package; update external source/build aliases in their owning repositories. Package versions, npm identities, exports and feature data remain independent. No script restarts a service. Self-owned code is MIT.

The selected target is Harness `0.2.1-rc.2` with the local generic statistics slot and closing-message metadata. The plugin reads recorded reply metadata and registers only its pill and disposable stylesheet; Harness owns message selection and placement. No installer applies a Host patch or rebuilds Host artifacts.

After building, run `DSH_CHECKOUT=/absolute/harness npm test` for the built pill, missing metadata, effect disposal and installer-record checks. The selected Host supplies the installed DOM and server-rendering test dependencies.
