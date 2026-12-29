# CASA Legal Pure V4 — QA

Data da rodada: 1º de dezembro de 2026. A base remota V3 conferiu com `fc32611212d32fc4e7d16f3acbab5b886265ef87` e alimentava o GitHub Pages em `/`. A V4 foi desenvolvida em `vct/casa-legal-pure-v4`, com revisão independente e o mesmo subcaminho `/CASA-Legal/`.

## Portões

| Gate | Estado | Evidência e limites |
| --- | --- | --- |
| Baseline e contrato | PASS | HEAD confirmado, 12 capturas da V3, três direções avaliadas. [Contrato](DESIGN_CONTRACT.md) |
| Revisão artística | PASS para revisão do proprietário | Prova inicial, dois ciclos de refinamento, comparação estática e carrossel, oito larguras e dois temas. [Auditoria](ANTI_SLOP_AUDIT.md) |
| Integridade estática | PASS | 7 páginas, 199 referências locais, 37 seções com sumários, créditos e hashes de mídia. Node 24.22.3 e Nu HTML Checker 26.11.28 validaram HTML, CSS e sintaxe JS. |
| Fidelidade jurídica | PASS | Os quatro elementos `<main>` são idênticos byte a byte à base V3. Privacidade tem 12 seções, Termos 11, Exclusão 6, Suporte 8. Playwright executou 222 ativações de âncoras. |
| Navegação e responsividade | PASS | Chromium 156 e Playwright 1.62.1. 96 combinações, incluindo 320, 360, 390, 412, 768, 1024, 1280 e 1440 px em ambos os temas. 404, foco, hover, teclado, FAQ, cabeçalho, tema persistido, zoom/reflow e texto 200%. |
| Carrossel | PASS | 4 telas, toque, seletores, setas, Home/End, foco após mudança, anúncio por status, altura estável, captura ampliável e alternativa sem JS. Imagens inativas são montadas sob demanda. |
| Acessibilidade automatizada | PASS no escopo auditado | axe-core 4.10.3, tags WCAG 2 A/AA, 2.1 AA e 2.2 AA. 25 auditorias sem violações detectadas. |
| Mídia | PASS | H.264 decodificado; cartaz, pausa manual/fora da janela, retomada, som por gesto e falha offline com recuperação. Economia de dados, bloqueio de autoplay e aba oculta foram simulados com Playwright. MP4 servido em HTTP 206 `video/mp4`. [Hashes e créditos](../VIDEO_E_CREDITOS.md) |
| Google Play | PASS para revisão, BLOCKED para publicação | Selo oficial pt-BR íntegro. Estado indisponível sem link. Fixture local confirmou que uma configuração válida ativa o link. O teste simulou o destino. A ficha CASA ainda precisa ser confirmada pelo responsável. |
| Cache e CSP | PASS no preview | `site.css`, `site.js`, `home.css` e `home.js` têm hashes SHA-256 truncados nas URLs. Requisições no subcaminho no Chromium, MIME e respostas foram conferidos. CSP de mesma origem nos sete HTMLs. A verificação de CDN de produção fica na lista pós-publicação. |
| Transferência inicial com 4G simulada | PASS | Chromium CDP em 412 × 839, cache frio, 150 ms de latência e 200.000 B/s de download. 241.866 bytes de corpo HTTP, sem MP4 nem capturas inativas. A tela reproduziu o filme após toque. [Saída](../evidence/pure-v4/recursos-4g.txt) |
| Safari, leitor de tela real, Lighthouse CI, dispositivo físico | NOT_RUN | WebKit/Playwright e Lighthouse não estavam instalados. Os testes móveis usaram emulação Chromium. |
| Titular, atendimento, AAB e Firebase | BLOCKED para publicação | O material jurídico preserva os dois campos pendentes. A revisão final do app e da exclusão ainda precisa ser concluída. |

As duas travas de publicação retornaram erro como esperado com os dados atuais. `REQUIRE_LEGAL_READY` bloqueou a minuta de Privacidade. `REQUIRE_PLAY_STORE_READY` bloqueou a URL ausente.

## Evidências

| Tela | Captura |
| --- | --- |
| Primeira dobra comparada | [390 claro](../evidence/pure-v4/comparativos/hero-390-light.jpg) · [390 escuro](../evidence/pure-v4/comparativos/hero-390-dark.jpg) · [1440 claro](../evidence/pure-v4/comparativos/hero-1440-light.jpg) · [1440 escuro](../evidence/pure-v4/comparativos/hero-1440-dark.jpg) |
| Larguras adicionais | [320](../evidence/pure-v4/depois/hero-320-light.jpg) · [360](../evidence/pure-v4/depois/hero-mobile-360.jpg) · [768](../evidence/pure-v4/depois/hero-tablet-768.jpg) |
| Página inteira | [390](../evidence/pure-v4/depois/home-390-light.jpg) · [1440](../evidence/pure-v4/depois/home-1440-light.jpg) |
| Produto | [Carrossel 390](../evidence/pure-v4/depois/carousel-mobile-390.jpg) · [Carrossel 1440](../evidence/pure-v4/depois/carousel-desktop-1440.jpg) · [Estático e navegável](../evidence/pure-v4/comparativos/produto-estatico-e-carrossel-390.jpg) |
| Jurídico e rodapé | [Privacidade](../evidence/pure-v4/depois/legal-privacy-mobile.jpg) · [Exclusão](../evidence/pure-v4/depois/legal-deletion-mobile.jpg) · [Rodapé mobile](../evidence/pure-v4/depois/footer-mobile.jpg) |
| Vídeo | [Autoplay desktop](../evidence/pure-v4/depois/autoplay-desktop-1440.jpg) · [Acionamento mobile](../evidence/pure-v4/depois/reproducao-mobile.jpg) · [Recuperação offline](../evidence/pure-v4/depois/video-offline.jpg) |
| Testes | [Saída de navegador](../evidence/pure-v4/resultados-browser.txt) |

## Reproduzir

```sh
node --check assets/site.js
node --check assets/home.js
node --check scripts/check-browser.cjs
node scripts/version-assets.mjs --check
node scripts/check-site.mjs
git diff --check
java -jar /caminho/vnu.jar --errors-only *.html
java -jar /caminho/vnu.jar --errors-only --css assets/site.css assets/home.css

# Com Playwright e Chromium disponíveis localmente
CASA_CHROMIUM=/caminho/chromium \
CASA_AXE_PATH=/caminho/axe.min.js \
CASA_SCREENSHOTS=/caminho/capturas \
node scripts/check-browser.cjs

PORT=3000 node scripts/preview.mjs
```

O endereço local termina em `/CASA-Legal/`. O workflow de navegador substitui os caminhos de ferramentas pelos módulos do runner. Se forem externos ao checkout, configure `NODE_PATH`. Sem `CASA_AXE_PATH`, a auditoria automatizada é marcada como `NOT_RUN`.

## Homologação e reversão

1. Aprovar as capturas, confirmar o licenciamento da trilha específica e homologar identificação do titular e caixa de e-mail de suporte. Completar revisão jurídica e verificar o fluxo real de exclusão, o AAB, Firebase e a declaração de Segurança dos Dados.
2. Confirmar a ficha pública correspondente ao AAB homologado. Preencher `PLAY_STORE_URL` em `assets/home.js` com a URL real e atualizar as assinaturas via `node scripts/version-assets.mjs`. Executar `REQUIRE_PLAY_STORE_READY=true CASA_EXPECTED_PLAY_PACKAGE=identificador-homologado node scripts/check-site.mjs`. Verificar também manualmente título, titular e comportamento do download na ficha.
3. Executar `REQUIRE_LEGAL_READY=true node scripts/check-site.mjs` após homologação. Repetir a CI e a navegação visual, e obter autorização separada para publicação.
4. Após publicação autorizada, conferir o novo HTML e as respostas das URLs versionadas de CSS/JS em um dispositivo físico, inclusive após navegação com cache existente. Confirmar MIME, mídia, título e um só lockup por tema. Documentar a validação da CDN.
5. Antes da publicação, a reversão consiste em abandonar os commits da V4. Depois de uma integração autorizada, reverter os commits V4 e revisar a origem do Pages com o responsável. A V3 continua disponível no commit base.
