# Fleet Demo — repository guidance

Build the requested milestone, not the entire backlog. This repository starts as a specification/prompt kit, NOT a completed game.

## Sources of truth
- Product boundaries: `docs/00_SCOPE.md`.
- Simulation / timing: `docs/01_COMBAT_RULES.md`.
- Card data: `data/decks.v0_2.json`; edge cases in `docs/02_CARD_RULES.md`.
- Formations / enemies: `docs/03_FORMATIONS_ENEMIES.md`.
- UI: `docs/04_UI_BRIEF.md`. Reference images are mood/layout references only; their text is NOT authoritative.
- Economy: `docs/05_RUN_ECONOMY.md`.
- Acceptance: `docs/06_ACCEPTANCE.md`.
- Provisional choices / deviations: `docs/07_DECISIONS.md`.
Read files relevant to the current task, not all documents on every edit. A specific new user instruction overrides this kit; update affected tests and decision records together. Never silently change a rule because an earlier chat, illustration, or code example differs.

## Engineering constraints
- Inspect existing code, package manager, lockfile and scripts first. Preserve unrelated work. Do not delete or rebuild an existing application without authorization.
- For an empty web project, preferred stack: React + TypeScript + Vite, plain CSS, Vitest for engine tests. Use compatible stable dependencies, record actual versions in the lockfile. Avoid adding packages without a concrete purpose.
- Game engine is framework-independent TypeScript: serializable state + validated actions + deterministic transitions + event log. UI renders state; animation never controls outcomes.
- Centralize balance parameters and content definitions. Cards have unique instance IDs, immutable original CP costs, and explicit destinations.
- Seeded simulation RNG lives in game state. No `Math.random()` / time-based decisions in combat, no RNG use from previews or animations.
- Make every gameplay action atomic. Invalid actions cost nothing, consume nothing, and do not advance RNG. Require one canonical damage / healing / discount calculation shared by engine and preview.
- No live AI inference, API keys, auth, server, database, real-time multiplayer, telemetry or paid assets in this demo. Do not deploy or publish without explicit permission.
- Do not use a chat model for enemy decisions. Use the documented patterns.
- Test code and data, not hard-coded victory sequences or fabricated logs.

## Validation / completion
- For a fresh scaffold, provide scripts: `dev`, `build`, `typecheck`, `test` (non-watch), `test:watch`. Preserve equivalent existing commands in a non-empty repo.
- Run relevant tests, typecheck and production build. Report exact commands and actual results. If blocked, state what ran, what failed, and what remains unverified.
- Test visual work in an available browser when possible; do not claim screenshots or browser tests unless actually produced.
- Update `docs/STATUS.md` with implemented milestones, known gaps, and next milestone. Do not treat planned acceptance criteria as passed tests.
- End each task with changed files, runnable instructions, tests/results, known limitations. Stop at the requested milestone.
