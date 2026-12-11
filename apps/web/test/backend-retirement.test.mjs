import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('../../../', import.meta.url).pathname);
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');

test('el grafo activo del cliente no conserva el backend propio', () => {
  const packageJson = JSON.parse(read('package.json'));
  assert.deepEqual(packageJson.workspaces, ['apps/web', 'packages/game-core']);
  assert.equal(fs.existsSync(path.join(root, 'apps/api')), false);
  assert.equal(fs.existsSync(path.join(root, 'Dockerfile')), false);
  assert.equal(fs.existsSync(path.join(root, 'deploy/.env.example')), false);
  assert.doesNotMatch(read('playwright.config.ts'), /apps\/api|PORT=3000|ALLOWED_ORIGINS/);
  assert.doesNotMatch(read('package-lock.json'), /apps\/api|@picas-fijas\/api/);
});

test('la entrega conserva la arquitectura Pilopia y declara el estado legado en memoria', () => {
  const baseline = read('docs/PRODUCT-BASELINE.md');
  const deployment = read('docs/DEPLOYMENT-PF10.md');
  assert.match(baseline, /frontend angular autónomo sobre la API común de Pilopia/i);
  assert.match(baseline, /game-core/);
  assert.match(baseline, /backend de instancia única en memoria/);
  assert.match(baseline, /no implica migración PostgreSQL/);
  assert.match(deployment, /interrupción técnica neutral/);
  assert.match(deployment, /no ordena borrar recursos compartidos/);
  assert.doesNotMatch(deployment, /docker run|docker compose|kubectl|curl|ssh|rm\s+-/i);
});
