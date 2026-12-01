import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, statSync } from 'node:fs';

const pages = ['index.html', 'privacidade.html', 'termos.html', 'exclusao.html', 'suporte.html', 'creditos.html', '404.html'];
const site = 'https://example.com/CASA-Legal/';
const documents = new Map(pages.map((page) => [page, readFileSync(page, 'utf8')]));
const idsFor = (html) => [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
let localReferences = 0;

for (const [page, html] of documents) {
  const ids = idsFor(html);
  assert.equal(new Set(ids).size, ids.length, `ID duplicado em ${page}`);
  assert.match(html, /<html lang="pt-BR">/, page);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, page);
  assert.match(html, /<main\b[^>]*\bid="conteudo"[^>]*tabindex="-1"/, page);
  assert.match(html, /<nav class="nav" id="main-nav"/, page);
  assert.match(html, /assets\/site\.css/, page);
  assert.match(html, /assets\/site\.js/, page);
  assert.doesNotMatch(html, /google-analytics|gtag\(|facebook-pixel|hotjar/i, page);
  assert.doesNotMatch(html, /href="(?:#|javascript:[^"]*)"/i, page);

  for (const [, reference] of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
    const url = new URL(reference, new URL(page, site));
    if (url.origin !== new URL(site).origin) continue;

    assert.ok(url.pathname.startsWith('/CASA-Legal/'), `Subcaminho inválido em ${page}: ${reference}`);
    const path = url.pathname.slice('/CASA-Legal/'.length) || 'index.html';
    assert.ok(statSync(path).isFile(), `Arquivo esperado em ${page}: ${reference}`);
    if (url.hash) {
      assert.ok(idsFor(documents.get(path)).includes(url.hash.slice(1)), `Âncora ausente em ${page}: ${reference}`);
    }
    localReferences++;
  }
}

const home = documents.get('index.html');
const credits = documents.get('creditos.html');
assert.match(home, /<video[^>]+preload="none"[^>]+controls[^>]+playsinline[^>]+muted/);
assert.match(home, /<source src="assets\/video\/casa-promo\.mp4" type="video\/mp4">/);
assert.match(home, /Vídeo de pré-lançamento/);
assert.match(home, /<p class="availability">[^\n]+Em breve na Google Play/);
assert.doesNotMatch(home, /play\.google\.com/);
assert.match(credits, /Sascha Ende/);
assert.match(credits, /creativecommons\.org\/licenses\/by\/4\.0/);
assert.match(documents.get('privacidade.html'), /não é a versão final/);
assert.match(documents.get('exclusao.html'), /não comprova a eliminação/);
assert.match(documents.get('exclusao.html'), /não recebe solicitações de exclusão/);

const sha256 = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
assert.equal(sha256('assets/video/casa-promo.mp4'), '8d8e359aaa674139af2320ab9709712f1831f945d3bcf5d02a69235a2aa445ab');
assert.equal(sha256('assets/video/casa-poster.webp'), 'e193332b922ae44f831979bff193517541ab2a817a299a928b44657ac5f4b1e1');

const css = readFileSync('assets/site.css', 'utf8');
for (const marker of ['prefers-reduced-motion: reduce', 'prefers-color-scheme: dark', ':focus-visible']) {
  assert.ok(css.includes(marker), `CSS: ${marker}`);
}
for (const [, path] of css.matchAll(/url\("([^"]+)"\)/g)) {
  assert.ok(statSync(`assets/${path}`).isFile(), `CSS: ${path}`);
}

console.log(`PASS: ${pages.length} páginas, ${localReferences} referências locais, links/âncoras, créditos, ressalvas e hashes da mídia original.`);
