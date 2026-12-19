const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const { project: dist, asset } = require('../scripts/source.cjs');
const source = name => fs.readFileSync(asset(name), 'utf8');

test('the manifest launches in its own folder and has correctly sized PNG icons', () => {
  const manifest = JSON.parse(source('manifest.webmanifest'));
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './index.html');
  for (const icon of manifest.icons) {
    const png = fs.readFileSync(path.join(dist, icon.src));
    assert.equal(png.subarray(1, 4).toString(), 'PNG');
    assert.equal(icon.sizes, png.readUInt32BE(16) + 'x' + png.readUInt32BE(20));
  }
  assert.ok(manifest.icons.some(icon => icon.purpose === 'maskable'));
});

test('the release inventory matches the build and keeps scene units optional', () => {
  execFileSync(process.execPath, [path.join(root, 'scripts/update-offline.cjs'), dist, '--check']);
  const files = vm.runInNewContext(source('sw-assets.js') + '\n;({core:OFFLINE_FILES, scenes:SCENE_FILES})');
  assert.equal(files.scenes.length, 12);
  assert.equal(files.core.some(file => file.startsWith('scenes/')), false);
  for (const match of source('index.html').matchAll(/(?:src|href)="([^"#:]+)"/g)) {
    assert.ok(files.core.includes(match[1]), 'missing core asset ' + match[1]);
  }
});

test('offline handling is limited to this app’s exact scope and known static files', () => {
  const handlers = {};
  const scope = 'https://example.test/learning/';
  vm.runInNewContext(source('sw-assets.js') + '\n' + source('sw.js'), {
    URL, Set, Promise, Request, importScripts() {},
    self: { registration: { scope }, addEventListener(name, fn) { handlers[name] = fn; } },
  });
  for (const [url, method, mode] of [
    ['https://example.test/other/index.html', 'GET', 'navigate'],
    ['https://example.test/learning/login', 'GET', 'navigate'],
    ['https://www.merriam-webster.com/dictionary/word', 'GET', 'navigate'],
    [scope + 'app.js', 'POST', 'cors'],
    [scope + 'app.js?private=query', 'GET', 'cors'],
  ]) handlers.fetch({ request: { url, method, mode }, respondWith() { assert.fail('intercepted ' + url); } });
});

test('a cached download makes a previously unavailable scene usable without reloading', () => {
  const { createApp } = require('./app-harness.cjs');
  const app = createApp({}, { deferScenes: true });
  app.run('sceneView="diagram"; switchMode("study", 599)');
  const asset = 'scenes/unit-12.js';
  app.finishScene(asset, false);
  assert.equal(app.run('ensureScene(WORDS[599])'), 'unavailable');
  app.document.dispatch('cixu:scenes-saved');
  assert.equal(app.run('ensureScene(WORDS[599])'), 'loading');
  app.finishScene(asset);
  assert.equal(app.run('ensureScene(WORDS[599])'), 'ready');
});
