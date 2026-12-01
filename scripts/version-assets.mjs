import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const pages = ['index.html', 'privacidade.html', 'termos.html', 'exclusao.html', 'suporte.html', 'creditos.html', '404.html'];
const files = ['site.css', 'site.js', 'home.css', 'home.js'];
const signatures = new Map(files.map((file) => [
  file, createHash('sha256').update(readFileSync(new URL(`assets/${file}`, root))).digest('hex').slice(0, 12),
]));
const verify = process.argv.includes('--check');

for (const page of pages) {
  const path = new URL(page, root);
  const previous = readFileSync(path, 'utf8');
  const current = previous.replace(/(assets\/((?:site|home)\.(?:css|js)))(?:\?v=[^"]+)?(?=")/g,
    (_, asset, file) => `${asset}?v=${signatures.get(file)}`);
  if (current === previous) continue;
  if (verify) {
    console.error(`Versão de asset desatualizada: ${fileURLToPath(path)}`);
    process.exitCode = 1;
  } else {
    writeFileSync(path, current);
  }
}
