import assert from 'node:assert/strict';
import fs from 'node:fs';

const file = 'apps/web/dist/web/browser/index.html';
const html = fs.readFileSync(file, 'utf8');
const one = (pattern, label) => {
  const matches = [...html.matchAll(pattern)];
  assert.equal(matches.length, 1, `${file}: expected one ${label}`);
  return matches[0][1];
};
assert.match(html, /<html\b[^>]*lang="es"/);
assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/);
assert.doesNotMatch(html, /user-scalable=no|maximum-scale=/);
assert.match(one(/<title>(.*?)<\/title>/gis, 'title'), /Picas y Fijas.*Pilopia/);
assert.doesNotMatch(html, /Beastie Studio/i);
assert.ok(one(/<meta name="description" content="([^"]+)"/g, 'description').length > 50);
assert.equal(one(/<meta name="robots" content="([^"]+)"/g, 'robots'), 'index,follow');
assert.equal(one(/<link rel="canonical" href="([^"]+)"/g, 'canonical'), 'https://pilopia.com/picas-fijas/');
for (const marker of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
  const count = [...html.matchAll(new RegExp(`(?:property|name)="${marker}"`, 'g'))].length;
  assert.equal(count, 1, `${marker} must be unique`);
}
assert.equal(JSON.parse(one(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, 'JSON-LD'))['@type'], 'VideoGame');
assert.match(html, /<noscript>[\s\S]*?<h1[^>]*>Picas y Fijas[\s\S]*?deducción lógica[\s\S]*?pilopia\.com\/juegos\/picas-fijas\//i);
const startButton = fs.readFileSync('apps/web/src/app/app.component.pf03.html', 'utf8');
assert.match(startButton, /<button[^>]*class="primary-button start-cta-card unified-start-cta"/);
assert.doesNotMatch(startButton.match(/<button[^>]*class="primary-button start-cta-card unified-start-cta"[^>]*>/)?.[0] || '', /aria-label=/);
console.log('SEO artifact valid:', file);
