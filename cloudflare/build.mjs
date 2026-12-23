import { cp, mkdir, writeFile, readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const fromRoot = (path) => fileURLToPath(new URL(path, root));
await mkdir(fromRoot('dist'), { recursive: true });
await cp(fromRoot('public'), fromRoot('dist'), { recursive: true });
// Add a content version to CSS and JS links, so an update is never shown with an old cached file.
const version = new Map();
const stamp = (text) => text.replace(/(["'])(\/[\w-]+\.(?:css|js))\1/g, (all, quote, path) => version.has(path) ? quote + path + '?v=' + version.get(path) + quote : all);
for (const name of ['styles.css', 'case3d.js', 'script.js', 'home3d.js', 'designer.js']) {
  const text = stamp(await readFile(fromRoot('dist/' + name), 'utf8'));
  await writeFile(fromRoot('dist/' + name), text);
  version.set('/' + name, createHash('sha256').update(text).digest('hex').slice(0, 10));
}
for (const name of await readdir(fromRoot('dist'))) if (name.endsWith('.html')) await writeFile(fromRoot('dist/' + name), stamp(await readFile(fromRoot('dist/' + name), 'utf8')));
const features = (await readFile(fromRoot('shared/features.mjs'), 'utf8')).replace(/^export /gm, '');
const worker = (await readFile(fromRoot('cloudflare/worker.mjs'), 'utf8')).replace(/^import \{ mediaSection, uploadValues, chatMessages \} from '..\/shared\/features.mjs';\r?\n/, '');
await writeFile(fromRoot('dist/_worker.js'), features + '\n' + worker);
console.log('Cloudflare Pages output: dist/');
