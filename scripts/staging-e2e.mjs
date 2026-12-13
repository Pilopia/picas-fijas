import assert from 'node:assert/strict';
import test from 'node:test';

const baseUrl = process.env.PICAS_STAGING_URL;
assert.ok(baseUrl, 'PICAS_STAGING_URL must be set');

test('picas-fijas staging container serves /picas-fijas/ and runtime-config.js', async () => {
  const page = await fetch(`${baseUrl}/picas-fijas/`);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /<base href="\/picas-fijas\/">/i);

  const cfg = await fetch(`${baseUrl}/picas-fijas/assets/runtime-config.js`);
  assert.equal(cfg.status, 200);
  const cfgText = await cfg.text();
  assert.match(cfgText, /__PICAS_FIJAS_CONFIG__/);
});
