import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';

const pages = ['index.html', 'privacidade.html', 'termos.html', 'exclusao.html', 'suporte.html', '404.html'];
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
  assert.match(html, /assets\/site\.css\?v=[a-f0-9]{12}"/, page);
  assert.match(html, /assets\/site\.js\?v=[a-f0-9]{12}"/, page);
  assert.match(html, /http-equiv="Content-Security-Policy"/, page);
  assert.equal((html.match(/<source srcset="[^"]*casa-lockup-dark\.svg"/g) ?? []).length, 1, page);
  assert.doesNotMatch(html, /creditos\.html/i, page);
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
  assert.match(footer, /href="https:\/\/ende\.app\/".*>Música: Sascha Ende/);
  assert.match(footer, /href="https:\/\/creativecommons\.org\/licenses\/by\/4\.0\/deed\.pt_BR".*>CC BY 4\.0/);
  assert.match(footer, /Filme editado/);
  const header = html.match(/<nav class="nav" id="main-nav"[\s\S]*?<\/nav>/)?.[0] ?? '';
  const navNames = [...header.matchAll(/<a [^>]+>([^<]+)<\/a>/g)].map(match => match[1]);
  assert.deepEqual(navNames, ['Como funciona', 'Privacidade', 'Exclusão de conta', 'Suporte'], page);
  assert.doesNotMatch(html, /google-analytics|gtag\(|facebook-pixel|hotjar/i, page);
  assert.doesNotMatch(html, /href="(?:#|javascript:[^"]*)"/i, page);

  for (const [, reference] of html.matchAll(/\b(?:href|src|srcset|poster)="([^"]+)"/g)) {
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
assert.ok(!existsSync('creditos.html'), 'A página autônoma de créditos deve retornar 404');
assert.match(home, /<video[^>]+preload="none"[^>]+controls[^>]+playsinline[^>]+muted/);
assert.match(home, /<source src="assets\/video\/casa-promo-v4\.mp4" type="video\/mp4">/);
assert.match(home, /assets\/home\.css\?v=[a-f0-9]{12}"/);
assert.match(home, /assets\/home\.js\?v=[a-f0-9]{12}"/);
assert.match(home, /class="store-badge">\s*<img src="assets\/store\/google-play-pt-br\.png"/);
assert.match(home, /Download indisponível/);
assert.doesNotMatch(home, /Vídeo de pré-lançamento|Descrição do vídeo|Em breve na Google Play|play\.google\.com/);
assert.match(home, /privacidade\.html#compartilhamento/);
assert.equal((home.match(/<article class="demo-slide"/g) ?? []).length, 4);
assert.equal((home.match(/<summary>/g) ?? []).length, 4);

const storeSource = readFileSync('assets/home.js', 'utf8');
const storeUrl = JSON.parse(storeSource.match(/^const PLAY_STORE_URL = (null|"[^"]+");$/m)?.[1] ?? '');
if (storeUrl !== null) {
  assert.match(storeUrl, /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-zA-Z][\w]*(?:\.[a-zA-Z][\w]*)+$/);
}
if (process.env.REQUIRE_PLAY_STORE_READY === 'true') {
  assert.ok(storeUrl, 'Publicação bloqueada: URL oficial da ficha CASA ausente');
  assert.ok(process.env.CASA_EXPECTED_PLAY_PACKAGE, 'Informe o identificador do AAB homologado');
  assert.equal(new URL(storeUrl).searchParams.get('id'), process.env.CASA_EXPECTED_PLAY_PACKAGE);
  const response = await fetch(storeUrl, { redirect: 'error', signal: AbortSignal.timeout(10000) });
  assert.equal(response.status, 200, 'Ficha Google Play indisponível');
}

// Contrato legal V3: todas as seções da fonte jurídica devem existir, com índice navegável.
function legalContentFingerprint(article) {
  const sections = [...article.matchAll(/<section aria-labelledby="[^"]+">[\s\S]*?<\/section>/g)];
  const normalized = sections.map(([section]) => section
    .replace(/<a href="mailto:joao\.henrique7950@gmail\.com\?subject=[^"]+">joao\.henrique7950@gmail\.com<\/a>/g, '<strong>[EMAIL_PUBLICO_CASA]</strong>')
    .replaceAll('João Henrique Almeida Silva', '[NOME_LEGAL_DO_RESPONSAVEL]')
    .replace(/e-mail (?:de contato|dedicado)/g, 'e-mail de contato')
    .replace(/O canal de contato (?:será:|é)/g, 'O canal de contato é')
    .replace('o endereço dedicado adotará a infraestrutura de e-mail escolhida', 'o endereço de contato usa a infraestrutura de e-mail informada'));
  return createHash('sha256').update(normalized.join('\n')).digest('hex');
}

const legalPages = [
  ["privacidade.html", 12, "1b1ff3ae171e0b40e24978829c2548be2d38cde0ee83d76b8d3d62f42157858c"],
  ["termos.html", 11, "3e63f6941593267565199e3bafadb98b05145e8a82157ffbf5fe91d8eae562b1"],
  ["exclusao.html", 6, "db8e42c41a062cbc5e2bdde17b8eabe6fbd6f4fe76277175844998b2a8ddf8c6"],
  ["suporte.html", 8, "90974140ee96b038b61ac9d52b095f60ab2b0703bb1b0e9cda2c795947bf7d20"],
];
let legalSections = 0;
for (const [page, expected, digest] of legalPages) {
  const html = documents.get(page);
  const nav = html.match(/<nav aria-label="Nesta página">([\s\S]*?)<\/nav>/)?.[1];
  const article = html.match(/<article class="legal-article">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(nav && article, `Estrutura legal V2 ausente: ${page}`);
  const links = [...nav.matchAll(/<a href="#([^"]+)">([^<]+)<\/a>/g)].map((m) => m[1]);
  const sections = [...article.matchAll(/<section aria-labelledby="([^"]+)">\s*<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
  assert.equal(links.length, expected, `Links do sumário: ${page}`);
  assert.equal(sections.length, expected, `Seções jurídicas: ${page}`);
  assert.deepEqual(links, sections.map((m) => m[2]), `Sumário fora de ordem: ${page}`);
  assert.ok(sections.every((m) => m[1] === m[2]), `aria-labelledby incorreto: ${page}`);
  assert.equal(legalContentFingerprint(article), digest, `Texto substantivo ou links jurídicos alterados: ${page}`);
  assert.match(html, /João Henrique Almeida Silva/);
  assert.match(html, /joao\.henrique7950@gmail\.com/);
  assert.doesNotMatch(html, /\[(?:EMAIL_PUBLICO_CASA|NOME_LEGAL_DO_RESPONSAVEL)\]|Dados de contato pendentes/);
  if (process.env.REQUIRE_LEGAL_READY !== 'true') {
    assert.match(html, /Minuta para homologação/, `Status pré-publicação ausente: ${page}`);
  }
  legalSections += sections.length;
}
assert.equal(legalSections, 37);
for (const [page, label, subject] of [
  ['exclusao.html', 'Solicitar exclusão por e-mail', 'Exclusão de conta — CASA'],
  ['suporte.html', 'Escrever para o suporte', 'Suporte técnico — CASA'],
]) {
  const href = documents.get(page).match(/<a class="primary-link legal-mail" href="([^"]+)">/)?.[1];
  assert.ok(href, label);
  const mail = new URL(href);
  assert.equal(mail.protocol, 'mailto:');
  assert.equal(mail.pathname, 'joao.henrique7950@gmail.com');
  assert.equal(mail.searchParams.get('subject'), subject);
  assert.equal(mail.searchParams.has('body'), false);
}
assert.match(documents.get('privacidade.html'), /Firebase AI Logic/);
assert.match(documents.get('privacidade.html'), /LGPD/);
assert.match(documents.get('exclusao.html'), /autenticação Firebase associada/);
assert.match(documents.get('exclusao.html'), /Exclusão diretamente no aplicativo/);
assert.match(documents.get('suporte.html'), /Exclusão de conta e pedidos LGPD/);
if (process.env.REQUIRE_LEGAL_READY === 'true') {
  // A identidade está preenchida. A minuta depende de revisão jurídica e homologação do AAB.
  for (const [page] of legalPages) {
    const html = documents.get(page);
    assert.doesNotMatch(html, /\[(?:EMAIL_PUBLICO_CASA|NOME_LEGAL_DO_RESPONSAVEL)\]|Minuta para homologação/, `Publicação jurídica bloqueada: ${page}`);
  }
}

const sha256 = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
assert.equal(sha256('assets/video/casa-promo.mp4'), '8d8e359aaa674139af2320ab9709712f1831f945d3bcf5d02a69235a2aa445ab');
assert.equal(sha256('assets/video/casa-poster.webp'), 'e193332b922ae44f831979bff193517541ab2a817a299a928b44657ac5f4b1e1');

assert.equal(sha256('assets/video/casa-promo-v4.mp4'), 'fc1f35b1e0bf9d3c8d88468ea66b5596bdd92a31cea6cac0e049f9ac2aa1fafe');
assert.equal(sha256('assets/video/casa-poster-v4.webp'), '807af6390bf6cd59b5fa4bf6c63b8e016c942f9423dc8fd24ecac27fcf63b29e');
assert.equal(sha256('assets/store/google-play-pt-br.png'), 'e1ad5e03f636d94b05448c1f156e39b012b9e1d772b730d9e27d066695531a6b');

const css = ['assets/site.css', 'assets/home.css'].map((path) => readFileSync(path, 'utf8')).join('\n');
for (const marker of ['prefers-reduced-motion: reduce', 'prefers-color-scheme: dark', ':focus-visible']) {
  assert.ok(css.includes(marker), `CSS: ${marker}`);
}
for (const [, path] of css.matchAll(/url\("([^"]+)"\)/g)) {
  assert.ok(statSync(`assets/${path}`).isFile(), `CSS: ${path}`);
}

console.log(`PASS: ${pages.length} páginas, ${localReferences} referências locais, links/âncoras, selo oficial, 37 seções jurídicas preservadas, contato, atribuição musical e hashes dos originais e derivados.`);
