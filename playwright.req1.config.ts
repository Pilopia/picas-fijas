import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report/req-1', open: 'never' }]],
  use: { baseURL: 'http://127.0.0.1:4200', browserName: 'chromium', trace: 'on-first-retry', video: 'on' },
  webServer: [
    { command: 'npm run build --workspace=@picas-fijas/web -- --base-href /picas-fijas/ && node scripts/serve-static-site.mjs apps/web/dist/web/browser 4200', port: 4200, reuseExistingServer: false },
  ],
});
