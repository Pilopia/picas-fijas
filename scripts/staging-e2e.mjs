import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { chromium } from '@playwright/test';

const baseUrl = process.env.PICAS_STAGING_URL;
assert.ok(baseUrl, 'PICAS_STAGING_URL must be set');

function browserExecutable() {
  return ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));
}

test('picas-fijas staging container serves /picas-fijas/, runtime-config.js, and renders in Chromium without errors', async (t) => {
  const pageRes = await fetch(`${baseUrl}/picas-fijas/`);
  assert.equal(pageRes.status, 200);
  const html = await pageRes.text();
  assert.match(html, /<base href="\/picas-fijas\/">/i);

  const cfg = await fetch(`${baseUrl}/picas-fijas/assets/runtime-config.js`);
  assert.equal(cfg.status, 200);
  const cfgText = await cfg.text();
  assert.match(cfgText, /__PICAS_FIJAS_CONFIG__/);

  const executablePath = browserExecutable();
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });
  t.after(() => browser.close());

  const page = await browser.newPage();
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto(`${baseUrl}/picas-fijas/`, { waitUntil: 'networkidle', timeout: 30000 });
  const bodyText = await page.locator('body').innerText();
  assert.ok(bodyText.trim().length > 0, 'Body should render visible content');
  assert.deepEqual(pageErrors, []);
});
