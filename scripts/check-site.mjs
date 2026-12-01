import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const pages = ['index.html','privacidade.html','termos.html','exclusao.html','suporte.html','creditos.html'];
const root = '/CASA-Legal/';
let checks = 0;
for (const file of pages) {
  assert.ok(existsSync(file), `Página ausente: ${file}`);
  const html=readFileSync(file,'utf8');
  assert.match(html, /<html lang="pt-BR">/, `Idioma incorreto: ${file}`);
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length, 1, `H1 ausente/duplicado: ${file}`);
  assert.match(html, /<main\b[^>]*\bid="conteudo"/, `Landmark main: ${file}`);
  assert.match(html, /<nav class="nav" id="main-nav"/, `Navegação: ${file}`);
  assert.match(html, /assets\/site.css/, `Estilo: ${file}`);
  assert.match(html, /assets\/site.js/, `Comportamento: ${file}`);
  for(const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if(href.startsWith(root) && !href.includes('#')) assert.ok(existsSync(href.slice(root.length)),`Link interno quebrado em ${file}: ${href}`);
  }
  checks+=7;
}
const css=readFileSync('assets/site.css','utf8');
for (const marker of ['prefers-reduced-motion:reduce','prefers-color-scheme:dark','focus-visible','@media(max-width:800px)']) {
 assert.ok(css.includes(marker),`Marcador CSS ausente: ${marker}`);checks++;
}
const js=readFileSync('assets/site.js','utf8');
assert.ok(js.includes('aria-expanded')&&js.includes('video.muted=true'), 'JS deve tratar menu e autoplay silenciado');checks++;
const credits=readFileSync('creditos.html','utf8');
assert.ok(credits.includes('Sascha Ende')&&credits.includes('creativecommons.org/licenses/by/4.0'),'Crédito musical ausente');checks++;
const privacy=readFileSync('privacidade.html','utf8');
const deletion=readFileSync('exclusao.html','utf8');
assert.match(privacy,/Firebase AI Logic/);checks++;
assert.match(deletion,/Excluir conta/);checks++;
for (const p of ['privacidade.html','termos.html','exclusao.html','suporte.html']) {
 const html=readFileSync(p,'utf8');
 if(process.env.REQUIRE_LEGAL_READY !== 'true') {
   assert.match(html,/\[EMAIL_PUBLICO_CASA\]/, 'A minuta deve evidenciar o contato ainda pendente: '+p);
   assert.match(html,/\[NOME_LEGAL_DO_RESPONSAVEL\]/,'A minuta deve evidenciar o titular ainda pendente: '+p);
 }
 checks+=2;
}
if(process.env.REQUIRE_LEGAL_READY==='true') {
 for(const p of ['privacidade.html','termos.html','exclusao.html','suporte.html']) {
  const html=readFileSync(p,'utf8');
  assert.ok(!html.includes('[EMAIL_PUBLICO_CASA]') && !html.includes('[NOME_LEGAL_DO_RESPONSAVEL]') && !html.includes('dados obrigatórios pendentes'), 'BLOQUEADO: texto legal não homologado: '+p);
 }
}
assert.ok(!pages.some(p=>/google-analytics|gtag\(|facebook-pixel|hotjar/i.test(readFileSync(p,'utf8'))),'Rastreador inesperado');checks++;
if(process.env.REQUIRE_MEDIA==='true') {
 assert.ok(existsSync('assets/video/casa-promo.mp4'), 'Bloqueado: vídeo ainda não foi enviado');
 assert.ok(existsSync('assets/video/casa-poster.webp'), 'Bloqueado: poster ainda não foi enviado');
}
console.log(`PASS: ${checks} verificações estáticas (mídia ${process.env.REQUIRE_MEDIA==='true'?'obrigatória':'opcional'}).`);
