# Apply evidence — req-5

## Candidate checks

- `npm test --workspace=@picas-fijas/web`: PASS, 33/33, exit 0.
- `npm run build --workspace=@picas-fijas/web`: PASS, exit 0.
- `npm run build`: PASS, exit 0.
- `npx playwright test e2e/pf05-online.spec.ts e2e/pf07-public-matching.spec.ts`: PASS, 7/7, exit 0; local browser harness only.
- Production artifact scan: PASS; no `8100`, `127.0.0.1:3000`, `localhost:3000`, `/public-rooms` or `/public-matching` in `apps/web/dist/web/browser`; runtime contains only the Pilopia REST/WSS defaults.

The repository-wide `npm test` reached the API suite but was non-zero on an existing nondeterministic assertion that rejects a randomly generated public reservation id when it happens to contain `ip`; the frontend (33/33) and game-core suites passed.

## Scope

The implementation changes only frontend configuration, transport, UI integration, tests, documentation and this OpenSpec change. `game-core` and `apps/api` source were not modified.

## Outstanding candidate evidence

- `npm run e2e` was executed but did not exit 0: 68 passed and 16 failed, including pre-existing visual/fixture timing and full-suite publication failures. Therefore task 5.2 remains unchecked.
- Task 5.4 remains unchecked because the complete browser matrix was not green; no PR or merge was performed.

The shared worktree Git metadata was read-only during cleanup, so Playwright-generated tracked report changes from the verification run may remain alongside the candidate; no implementation file was reverted or overwritten.
