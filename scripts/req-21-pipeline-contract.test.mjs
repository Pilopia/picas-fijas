import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const deployPath = path.join(repoRoot, '.github', 'workflows', 'deploy-pages.yml');
const promotePath = path.join(repoRoot, '.github', 'workflows', 'promote-pages.yml');

const deployText = fs.readFileSync(deployPath, 'utf8');
const promoteText = fs.readFileSync(promotePath, 'utf8');

const PUSH_MAIN_GUARD = "if: github.event_name == 'push' && github.ref == 'refs/heads/main'";
const RUNNER_LABELS = 'runs-on: [self-hosted, Linux, X64, picas-fijas-deploy]';
const PUBLISH = '--publish 192.168.0.194:8102:8080';
const ARTIFACT_NAME = 'picas-fijas-pages-${{ github.sha }}';
const STAGING_E2E = 'npm run test:e2e:staging';
const STAGING_URL = 'PICAS_STAGING_URL: http://192.168.0.194:8102';

function jobSection(text, jobName) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => line === `  ${jobName}:`);
  assert.notEqual(start, -1, `job "${jobName}" must exist`);
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^ {2}\S/.test(lines[i])) {
      end = i;
      break;
    }
  }
  return lines.slice(start, end).join('\n');
}

test('deploy-pages.yml keeps the push/main guard on the artifact upload step', () => {
  const build = jobSection(deployText, 'build');
  assert.ok(build.includes(PUSH_MAIN_GUARD), 'build job must guard the artifact upload with push && main');
  assert.ok(build.includes('uses: actions/upload-artifact@v4'), 'build job must upload an artifact');
  assert.ok(build.includes(`name: ${ARTIFACT_NAME}`), 'artifact must be named picas-fijas-pages-<sha>');
});

test('deploy-pages.yml keeps the push/main guard on the e2e-staging job', () => {
  const staging = jobSection(deployText, 'e2e-staging');
  assert.ok(staging.includes(PUSH_MAIN_GUARD), 'e2e-staging job must be guarded with push && main');
});

test('deploy-pages.yml runs staging on the picas-fijas-deploy self-hosted runner', () => {
  const staging = jobSection(deployText, 'e2e-staging');
  assert.ok(staging.includes(RUNNER_LABELS), 'e2e-staging must run on [self-hosted, Linux, X64, picas-fijas-deploy]');
});

test('deploy-pages.yml publishes the staging container on the LAN address', () => {
  const staging = jobSection(deployText, 'e2e-staging');
  assert.ok(staging.includes(PUBLISH), 'staging container must publish 192.168.0.194:8102:8080');
  assert.ok(staging.includes(`name: ${ARTIFACT_NAME}`), 'staging must download the exact <sha> artifact');
});

test('deploy-pages.yml runs the staging smoke against the LAN URL', () => {
  const staging = jobSection(deployText, 'e2e-staging');
  assert.ok(staging.includes(STAGING_E2E), 'staging must run npm run test:e2e:staging');
  assert.ok(staging.includes(STAGING_URL), 'staging smoke must use PICAS_STAGING_URL=http://192.168.0.194:8102');
});

test('promote-pages.yml detects merged doc-close pull requests', () => {
  assert.ok(promoteText.includes('doc-close'), 'promotion must detect the doc-close branch prefix');
  assert.ok(promoteText.includes('commits/${SHA}/pulls'), 'promotion must inspect the PRs of the pushed commit');
});

test('promote-pages.yml resolves the merge parent SHA', () => {
  assert.ok(promoteText.includes('git rev-parse "${SHA}^1"'), 'promotion must resolve the first parent of the merge');
});

test('promote-pages.yml requires a successful e2e-staging check for that SHA', () => {
  assert.ok(promoteText.includes('.name == "e2e-staging"'), 'promotion must look up the e2e-staging check');
  assert.ok(promoteText.includes('.conclusion == "success"'), 'promotion must require the check conclusion success');
  assert.ok(promoteText.includes('e2e-staging did not pass'), 'promotion must fail when staging did not pass');
});

test('promote-pages.yml downloads the exact artifact from the successful run', () => {
  const downloadIndex = promoteText.indexOf('uses: actions/download-artifact@v4');
  assert.notEqual(downloadIndex, -1, 'promotion must download an artifact');
  const downloadBlock = promoteText.slice(downloadIndex, downloadIndex + 400);
  assert.ok(downloadBlock.includes('run-id:'), 'download-artifact must target the successful run via run-id');
  assert.ok(downloadBlock.includes('name: picas-fijas-pages-'), 'download must use the picas-fijas-pages-<sha> artifact');
});

test('promote-pages.yml never rebuilds the site', () => {
  assert.ok(!/npm (?:ci|install|run build)/.test(promoteText), 'promotion must not run any build step');
  assert.ok(!promoteText.includes('--base-href'), 'promotion must not rebuild with a base href');
  assert.ok(!promoteText.includes('actions/setup-node'), 'promotion must not set up a build toolchain');
});
