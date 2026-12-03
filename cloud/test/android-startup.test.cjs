const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const standalone = fs.readFileSync(path.join(root, 'gestion_commerce_standalone.html'), 'utf8');
const androidAsset = fs.readFileSync(path.join(root, 'app/src/main/assets/index.html'), 'utf8');

test('standalone HTML and Android WebView asset stay identical', () => {
  assert.equal(androidAsset, standalone);
});

test('application state is initialized before it is cloned', () => {
  const script = [...standalone.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script\\s*>/gi)]
    .map(match => match[1]).join('\\n');
  const dbInit = script.indexOf('let db=load()');
  const snapshotInit = script.indexOf('lastPersistedState=cloneState(db)');
  assert.ok(dbInit >= 0 && snapshotInit > dbInit, 'db must exist before lastPersistedState reads it');
  assert.ok(script.indexOf('const cloneState=') < dbInit, 'clone helper must exist before load()');
  assert.ok(!script.includes('structuredClone('), 'avoid structuredClone on legacy Android WebView');
  assert.match(script, /function newId\\(\\)/, 'UUID fallback must be available for legacy WebView');
});
