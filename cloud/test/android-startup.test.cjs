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
  const start = standalone.indexOf('<script>');
  const end = standalone.indexOf('</script>', start);
  assert.ok(start >= 0 && end > start, 'main application script must exist');
  const script = standalone.slice(start + 8, end);
  const dbInit = script.indexOf('let db=load()');
  const snapshotInit = script.indexOf('lastPersistedState=cloneState(db)');
  assert.ok(dbInit >= 0 && snapshotInit > dbInit, 'db must exist before lastPersistedState reads it');
  assert.ok(script.indexOf('const cloneState=') < dbInit, 'clone helper must exist before load()');
  assert.ok(!script.includes('structuredClone('), 'avoid structuredClone on legacy Android WebView');
  assert.ok(script.includes('function newId()'), 'UUID fallback must be available for legacy WebView');
});
