# Apply evidence — req-5

## Candidate checks

- `npm test --workspace=@picas-fijas/web`: PASS, 43/43, exit 0.
- `npm test`: PASS, web 43/43, API 25/25, game-core 24/24, exit 0.
- `npm run build --workspace=@picas-fijas/web`: PASS, exit 0.
- `npm run build`: PASS, exit 0.
- `npx playwright test e2e/pf05-online.spec.ts e2e/pf07-public-matching.spec.ts`: PASS, 7/7, exit 0; local browser harness only.
- `npm run e2e`: PASS, 87/87, exit 0; Chromium local harness only, with local frontend/API servers and no public API traffic.
- Production artifact scan: PASS; no `8100`, `127.0.0.1:3000`, `localhost:3000`, `/public-rooms` or `/public-matching` in `apps/web/dist/web/browser`; runtime contains only the Pilopia REST/WSS defaults.

## Scope

The implementation changes only frontend configuration, transport, UI integration, tests, documentation and this OpenSpec change. `game-core` and `apps/api` source were not modified.

## Candidate closure

- The complete browser matrix is green (`87/87`, exit 0), so the prior correction finding for tasks 5.2 and 5.4 is resolved in this worktree.
- No PR or merge was performed by Apply.

The shared worktree Git metadata was read-only during cleanup, so Playwright-generated tracked report changes from the verification run may remain alongside the candidate; no implementation file was reverted or overwritten.
