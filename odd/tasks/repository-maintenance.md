# Repository maintenance before the next feature
Branch: `developer` | Delivery: `ask-on-risk` | Runner: Bun (`build`, TypeScript, ESLint, audit)
Objective: reduce dependency risk and leave the repository maintained before starting new product work.

## Specs

### S1 — Dependency vulnerabilities
User request: “para prioridad alta comencemos con las vulnerabilidades.” Preserve the user’s stability preference: “Empecemos con algo pequeño y estable, hasta donde se pueda.”
- Scope: assess current advisories and apply verified compatible fixes, including only top-level overrides supported by published parent ranges; do not force direct major migrations or out-of-range overrides. Document remaining findings and why they need a separate decision.
- Acceptance: `bun audit` reports the post-change state; build, typecheck, and lint pass.
- Risk: item 5 (dependency and delivery environment).

### S2 — Remove unused Playwright artifacts
User request: “quitar playwright porque no se está usando ni nada.”
- Scope: remove the local experimental `scripts/playwright/` workflow; keep no Playwright dependency, config, or CI step.
- Acceptance: no Playwright runtime, dependency, configuration, or CI references remain in tracked project files (excluding this task record); confirm the local experimental files are removed.
- Risk: none.

### S3 — Basic CI
User request: “Y si agrega un CI básico.”
- Scope: add a GitHub Actions workflow for the repository’s supported Bun install, build, TypeScript, and ESLint checks.
- Acceptance: workflow parses, uses the committed lockfile, and its commands match successful local checks; hosted execution is verified after an authorized push.
- Risk: item 5 (CI and delivery environment).

### S4 — Refresh Browserslist data
User request: “y actualiza el browser list.”
- Scope: refresh stale Browserslist/caniuse data without changing the app’s browser support policy.
- Acceptance: production build no longer reports stale browser data, or record the exact reason it remains.
- Risk: item 5 (build environment/dependencies).

### S5 — Complete previously identified low-priority maintenance
User request: “Ok, y haz todas las tareas de prioridad baja.”
- Scope: align the declared Bun version with the selected supported toolchain; review portfolio experience, project, and professional-link data for verifiable staleness. Do not invent personal or employment facts.
- Acceptance: metadata reflects the selected Bun version; any portfolio content change is backed by repository evidence or explicit user-provided facts. Preserve the user’s confirmation: “La variable resumen de resume si está en Vercel porque acabo de verificarlo y si funciona.”
- Risk: item 5 (Bun toolchain metadata); item 3 only if a shared public content contract changes.

### S6 — Fix Vercel Node.js build runtime
User request: update the application package configuration after Vercel deployments failed on the discontinued Node `20.x` setting.
- Scope: set `engines.node` to `26.x` in `package.json`; do not change the Vercel project-wide setting.
- Acceptance: the branch Preview deployment builds successfully and `/links` redirects to the intended Notion URL; promote to `master` only after verification.
- Risk: item 5 (deployment runtime); the package setting will apply to future Preview and Production deployments for this app.

## Tasks
- T1 — S1 — inline after delegated read-only vulnerability map — needs decision — commit `4f7a188`; 19 findings remain (7 high); no direct-major or out-of-range override forced
- T2 — S2 — inline — complete — no commit; local files removed and no tracked Playwright references
- T3 — S3 — inline — complete locally — pending commit; YAML parses and commands pass locally; hosted run awaits authorized push
- T4 — S4 — inline — complete — no change needed; current lockfile already has refreshed Browserslist data and build emits no stale-data warning
- T5 — S5 — inline — needs user facts/UX decision — Bun metadata committed in `4f7a188`; content was reviewed but not fabricated
- T6 — S6 — inline — in progress — `engines.node: 26.x` pushed on `fix/vercel-node-runtime`; Vercel Preview build succeeded, but route access is SSO-protected and awaits user browser verification

## Log
- L1 (2026-12-12): “Ok, para prioridad alta comencemos con las vulnerabilidades. La variable resumen de resume si está en Vercel porque acabo de verificarlo y si funciona. Para prioridad media, quitar playwright porque no se está usando ni nada. Y si agrega un CI básico. y actualiza el browser list. Ok, y haz todas las tareas de prioridad baja. Delega todo eso para que puedas hacer varias tareas a la vez.”
- L2 (2026-12-12): “Empecemos con algo pequeño y estable, hasta donde se pueda.”
- L3 (2026-12-12): “si” — authorized public npm registry metadata/downloads via Bun without private credentials.
- L4 (2026-12-12): “comienza”
- L5 (2026-12-12): “comienza”
- L6 (2026-12-12): Exploration: repository was clean at `3fdaffc` on `developer`, synchronized with `origin/developer`; Playwright is local and unintegrated; 52 dependency advisories remained after conservative refresh.
- L7 (2026-12-12): Removed the ignored local Playwright README and workflow script; confirmed no tracked Playwright references remain.
- L8 (2026-12-12): Added `.github/workflows/ci.yml` for frozen Bun install, build, typecheck, and ESLint on push and pull request. Ruby YAML parse and local workflow command checks passed; GitHub-hosted execution remains unverified until pushed.
- L9 (2026-12-12): Clarified S2 to exclude this task record from its no-Playwright-runtime-reference acceptance check.
- L10 (2026-12-12): Confirmed the existing dependency refresh already updated Browserslist/caniuse data; `bun run build` succeeds without the stale-data warning, so no additional dependency change is needed for S4.
- L11 (2026-12-12): Local portfolio review found the newest experience ends in Mar 2025 and `IExperience.link` values are not rendered by `ExperienceComponent.tsx`. New job/project facts are unavailable; no personal content or UI behavior was changed.
- L12 (2026-12-12): Delegated read-only audit mapped compatible transitive fixes and found no patched Vite 5 release in checked registry metadata. Parent `bun audit` confirmed 52 findings; `bun pm why` confirmed the locked Vite/Rollup and critical cross-spawn paths. `bun update` and `bun update --force` made no vulnerable transitive changes.
- L13 (2026-12-12): A dry-run and targeted `bun update cross-spawn@7.1.2` added a root direct dependency but left vulnerable nested copies unchanged; removed that unnecessary direct dependency and reconciled the lock. A second read-only compatibility challenge is checking whether any narrowly-scoped overrides are safe.
- L14 (2026-12-12): Updated `packageManager` to Bun 1.3.8 to match the verified local runner and CI setup input. `bun install --frozen-lockfile`, build, typecheck, and ESLint all pass with the current tree.
- L15 (2026-12-12): Added only top-level in-range overrides for `cross-spawn@7.1.2`, `flatted@3.4.2`, `postcss@8.5.35`, `postcss-selector-parser@6.1.5`, `rollup@4.70.2`, `sucrase@3.35.1`, and `yaml@2.9.1`. The Sucrase patch removed the deprecated vulnerable `glob` branch. Audit moved from 52 (1 critical, 27 high, 20 moderate, 4 low) to 19 (0 critical, 7 high, 10 moderate, 2 low); clean lockfile install matched. Remaining findings include Vite/esbuild, brace-expansion, and picomatch; safe version-range/major boundaries are documented for user decision.
- L16 (2026-12-12): `bun install --frozen-lockfile`, build, TypeScript, ESLint, and YAML parsing pass. GitHub-hosted CI is not verified because this maintenance change has not been pushed; no push authorization has been requested for these commits.
- L17 (2026-12-12): Independent high-risk verifier returned no blockers for S1-S5 in a fresh scratch copy. Candidate frozen install, build, typecheck, ESLint, audit, YAML parse, and Playwright scan passed their expected checks; parent spot-check `bun install --frozen-lockfile` passed and verifier scratch was removed.
- L18 (2026-12-12): Dependency work unit committed as `4f7a188` (`chore(deps): patch compatible advisories`), isolated from the remaining CI/task-record unit.
- L19 (2026-12-12): Added S6 after Vercel Preview and Production deployments failed before build on Node `20.x`; user chose the app-level `package.json` engine override rather than changing the Vercel project setting.
- L20 (2026-12-12): Added `engines.node: 26.x` in a `master`-based fix branch; local build and Vercel Preview build passed. Preview route requests redirect to Vercel SSO in this environment, so browser verification remains pending before promotion.
