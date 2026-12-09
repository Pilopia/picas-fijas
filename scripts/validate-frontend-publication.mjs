import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const workflowPath = path.join(root, '.github/workflows/deploy-pages.yml');
const artifactRoot = path.join(root, 'apps/web/dist/web/browser');
const workflow = fs.readFileSync(workflowPath, 'utf8');
const event = process.argv.includes('--event') ? process.argv[process.argv.indexOf('--event') + 1] : undefined;

function checkWorkflow() {
  const workflowFiles = fs.readdirSync(path.join(root, '.github/workflows')).filter((file) => /\.(ya?ml)$/i.test(file));
  assert.deepEqual(workflowFiles, ['deploy-pages.yml'], 'Debe existir un único workflow de publicación');
  assert.match(workflow, /npm run build --workspace=@picas-fijas\/web -- --base-href \/picas-fijas\//);
  assert.match(workflow, /path: apps\/web\/dist\/web\/browser/);
  assert.match(workflow, /cp index\.html 404\.html/);
  assert.match(workflow, /touch \.nojekyll/);
  assert.match(workflow, /assets\/runtime-config\.js/);
  assert.match(workflow, /PICAS_WS_URL/);
  assert.match(workflow, /if: github\.ref == ['"]refs\/heads\/main['"] && github\.event_name != ['"]pull_request['"]/);
  if (event === 'pull_request') {
    const deployCondition = /if:\s*github\.ref\s*==\s*['"]refs\/heads\/main['"]\s*&&\s*github\.event_name\s*!=\s*['"]pull_request['"]/;
    assert.ok(deployCondition.test(workflow), 'deploy debe omitirse para pull_request');
  }
  return { workflowFiles, deploySkippedForPullRequest: event === 'pull_request' };
}

function checkArtifact() {
  const required = ['index.html', 'manifest.webmanifest', 'pf-sw.js', 'offline.html', '404.html', '.nojekyll', 'assets/runtime-config.js'];
  for (const file of required) assert.ok(fs.existsSync(path.join(artifactRoot, file)), `Falta ${file}`);
  const html = fs.readFileSync(path.join(artifactRoot, 'index.html'), 'utf8');
  assert.match(html, /<base href="\/picas-fijas\/">/);
  assert.match(html, /href="manifest\.webmanifest"/);
  assert.match(html, /src="assets\/runtime-config\.js"/);
  assert.match(html, /src="[^"]+\.js"/);
  assert.match(fs.readFileSync(path.join(artifactRoot, '404.html'), 'utf8'), /<base href="\/picas-fijas\/">/);
  const runtime = fs.readFileSync(path.join(artifactRoot, 'assets/runtime-config.js'), 'utf8');
  assert.match(runtime, /__PICAS_FIJAS_CONFIG__/);
  assert.doesNotMatch(runtime.replace(/\/\/.*$/gm, ''), /(?:password|secret|token|api[_-]?key)/i);
  const manifest = JSON.parse(fs.readFileSync(path.join(artifactRoot, 'manifest.webmanifest'), 'utf8'));
  assert.ok(['./', '/picas-fijas/'].includes(manifest.start_url));
  assert.ok(['./', '/picas-fijas/'].includes(manifest.scope));
  assert.equal(new URL(manifest.start_url, 'http://127.0.0.1:4200/picas-fijas/').pathname, '/picas-fijas/');
  assert.equal(new URL(manifest.scope, 'http://127.0.0.1:4200/picas-fijas/').pathname, '/picas-fijas/');
  return { required, manifest: { start_url: manifest.start_url, scope: manifest.scope, resolvedPath: '/picas-fijas/' } };
}

function buildArtifact() {
  const result = spawnSync('npm', ['run', 'build', '--workspace=@picas-fijas/web', '--', '--base-href', '/picas-fijas/'], { cwd: root, encoding: 'utf8', stdio: 'inherit' });
  assert.equal(result.status, 0, 'El build del frontend debe terminar con exit code 0');
  const runtimePath = path.join(artifactRoot, 'assets/runtime-config.js');
  const wsUrl = process.env.PICAS_WS_URL ?? '';
  fs.appendFileSync(runtimePath, `\n// publication-validation runtime config\nglobalThis.__PICAS_FIJAS_CONFIG__.wsUrl = ${JSON.stringify(wsUrl)};\n`);
  fs.copyFileSync(path.join(artifactRoot, 'index.html'), path.join(artifactRoot, '404.html'));
  fs.closeSync(fs.openSync(path.join(artifactRoot, '.nojekyll'), 'w'));
}

if (process.argv.includes('--build')) buildArtifact();
const workflowResult = checkWorkflow();
const artifactResult = checkArtifact();
const report = { workflow: workflowResult, artifact: artifactResult, event: event ?? 'local', remoteEndpoint: process.env.PICAS_WS_URL || null };
console.log(JSON.stringify(report, null, 2));
