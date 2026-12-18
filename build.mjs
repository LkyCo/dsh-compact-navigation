import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const manifest = JSON.parse(read('package.json'));
const options = JSON.parse(read('options.json'));
const css = read('src/sidebar-ui.css');
const template = read('src/client.js');
const patch = read(manifest.dsh.bundle.patch);
assert.ok(patch.includes(`name: '${manifest.name}'`) && template.includes(`id: '${manifest.name}'`), 'Inconsistent plugin name');
for (const lang of ['zh', 'en']) {
  const { meta } = JSON.parse(read(manifest.exports['./locale/*.json'].replace('*', lang)));
  assert.ok(meta.title && meta.description, `Missing ${lang} metadata`);
}
for (const [key, [value, min, max, step, zh, en]] of Object.entries(options)) {
  assert.ok(min <= value && value <= max && step > 0 && Number.isInteger((value - min) / step), key);
  assert.ok(zh && en && css.includes(`var(--cn-${key},`), `Unused or unlabeled option: ${key}`);
}
const bundle = template
  .replace('/* OPTIONS */ {}', () => JSON.stringify(options))
  .replace("/* SHEET */ ''", () => JSON.stringify(css));
assert.ok(bundle.includes(JSON.stringify(css)) && bundle.includes(JSON.stringify(options)), 'Missing template marker');
if (process.argv.includes('--check')) {
  assert.ok(read('client.js') === bundle, 'Run node build.mjs to update client.js');
} else {
  writeFileSync(new URL('client.js', import.meta.url), bundle, 'utf8');
}
console.log(`${manifest.name} ${manifest.version}: ${Object.keys(options).length} options, client.js OK`);
