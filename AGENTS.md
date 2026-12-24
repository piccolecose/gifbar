# Agent notes

Tauri 2 menu bar app (Svelte 5 + Vite frontend, Rust in `src-tauri`) that searches GIFs, plus a Cloudflare Worker GIF proxy in `worker/`.
npm only (`package-lock.json` at the root, in `worker/` and in `e2e/`). CI uses Node 24.22.1 and stable Rust. `mise.toml` pins `rust = "latest"`.

## Commands

- Install: `npm ci` at the root, and `cd worker && npm ci` for the worker
- Run the app: `npx tauri dev` (starts `npm run dev` on :1420). Frontend only: `npm run dev`
- Test: `npm test`; one file: `npx vitest run src/lib/gif-api.test.js`
- Lint `npm run lint`, format `npm run format`, check format `npm run format:check`
- Rust (in `src-tauri`): `cargo +stable fmt --check`, `cargo +stable clippy --all-targets -- -D warnings`, `cargo +stable test`
- Worker (in `worker/`): `npm test`, `npm run format:check`, `npm run dev`
- Build: `npm run build` (frontend), `npx tauri build` (installers)
- E2E (`e2e/`, Linux only, needs `tauri-driver` and a display): see `docs/e2e.md`

## Rules

- PR titles must be conventional commits. The `conventional-pr` check enforces it, and release-please builds the changelog from them.
- release-please owns the version (`package.json`, `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml`), `.release-please-manifest.json` and `CHANGELOG.md`. Never edit them by hand.
- Merging to `master` runs `release.yml`. A release only happens when the release-please PR merges, and then a draft release gets installers for macOS (arm64, x64), Linux and Windows before it is published.
- Merging a change under `worker/` also deploys the worker to Cloudflare via `worker.yml`. API keys live only in Cloudflare.
- The release build aborts unless the worker's `/health` answers. The app falls back to `https://gifbar-api.ghent.workers.dev` when `VITE_GIF_API_BASE` is unset (`src/lib/gif-api.js`).
- `createUpdaterArtifacts` stays `false` in `src-tauri/tauri.conf.json`. The release workflow flips it at build time.
- `mise.toml` says `rust = "latest"` but the mise shim can resolve to an old toolchain (1.88 here) that cannot build `wry`. Use `cargo +stable`.
- `master` requires the checks `test`, `rust` and `betterleaks` to pass. `test` runs lint, format check and coverage. `rust` runs fmt, clippy and `cargo test`.
- Frontend tests are vitest + jsdom with Testing Library, next to the source as `*.test.js`.

## Layout

- `src/`: Svelte app (`App.svelte`, `lib/` components and `gif-api.js`)
- `src-tauri/`: Rust backend (`src/lib.rs`, `clipboard.rs`), `tauri.conf.json`, `capabilities/`
- `worker/`: Hono GIF proxy for GIPHY and Tenor (`src/`, `wrangler.toml`)
- `e2e/`: WebdriverIO specs and a stub GIF API
- `docs/`: e2e notes and the Linux tray menu write-up
