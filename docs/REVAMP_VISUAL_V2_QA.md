# CASA Legal & Support — revisão V2

A V2 reconstrói a landing e o percurso de leitura dos documentos. A base da comparação é a versão que estava no GitHub Pages durante a captura, correspondente à branch `vct/casa-legal-landing-decisoes-2026-12-01` no commit `aacf0024fc05437d80673c2b872762eee6545865`. O trabalho está em `vct/casa-legal-revamp-v2`. O Pages foi confirmado pela API como publicação a partir da raiz da branch anterior.

## Antes e depois

O Chromium capturou a V1 no endereço público e a V2 no servidor de revisão, sempre no subcaminho `/CASA-Legal/`. As duas versões têm evidências em 360, 390, 412, 768, 1280 e 1440 px, com os esquemas claro e escuro do navegador. Nas larguras 390, 768 e 1440 px, as capturas da landing abrangem a página inteira. As cinco páginas institucionais têm capturas em 390 e 1440 px nos dois temas.

| Tela | V1 | V2 |
| --- | --- | --- |
| Landing mobile clara | [390 px](evidence/revamp-v2/antes/home-390-light.jpg) | [390 px](evidence/revamp-v2/depois/home-390-light.jpg) |
| Landing tablet escura | [768 px](evidence/revamp-v2/antes/home-768-dark.jpg) | [768 px](evidence/revamp-v2/depois/home-768-dark.jpg) |
| Landing desktop clara | [1440 px](evidence/revamp-v2/antes/home-1440-light.jpg) | [1440 px](evidence/revamp-v2/depois/home-1440-light.jpg) |
| Landing desktop escura | [1440 px](evidence/revamp-v2/antes/home-1440-dark.jpg) | [1440 px](evidence/revamp-v2/depois/home-1440-dark.jpg) |
| Privacidade desktop | [claro](evidence/revamp-v2/antes/privacidade-1440-light.jpg) | [claro](evidence/revamp-v2/depois/privacidade-1440-light.jpg) |
| Exclusão mobile | [escuro](evidence/revamp-v2/antes/exclusao-390-dark.jpg) | [escuro](evidence/revamp-v2/depois/exclusao-390-dark.jpg) |
| Estados interativos | [Menu V1](evidence/revamp-v2/antes/menu-390-light.jpg) | [Menu](evidence/revamp-v2/depois/menu-390-light.jpg) · [Foco de teclado](evidence/revamp-v2/depois/foco-390-light.jpg) · [Hover](evidence/revamp-v2/depois/hover-1440-light.jpg) · [FAQ](evidence/revamp-v2/depois/faq-390-light.jpg) |
| Reprodução | MP4 e pôster retornaram HTTP 404 no Pages | [Autoplay desktop](evidence/revamp-v2/depois/autoplay-desktop-1440.jpg) · [Mobile](evidence/revamp-v2/depois/reproducao-mobile.jpg) · [Offline](evidence/revamp-v2/depois/video-offline.jpg) |
| Escala | — | [Texto a 200%](evidence/revamp-v2/depois/fonte-200-creditos-390-dark.jpg) · [Reflow a 720 px](evidence/revamp-v2/depois/reflow-zoom-200-home-720-dark.jpg) |

Capturas completas e saídas estão em [evidence/revamp-v2](evidence/revamp-v2/).

## Ferramentas e execução

As quatro habilidades do VibeCoder Toolkit foram consultadas. A busca pelo catálogo efetivamente exposto não retornou executáveis `toolkit_*` nem os provedores de componentes e auditoria. As três referências apontadas nas habilidades (PROVIDERS, QUALITY-GATES e DECISIONS) não puderam ser abertas pelo leitor do pacote. O runtime v0.1.1 também ficou sem confirmação.

| Ferramenta ou habilidade | Exposta? | Ação concreta executada | Evidência | Bloqueador |
| --- | --- | --- | --- | --- |
| `vibecoder-orchestrator` | Skill | Inventário, baseline, contrato e validação | [Contrato visual](REVAMP_VISUAL_V2_CONTRATO.md) | — |
| `vibecoder-provider-actions` | Skill | Busca por ferramentas e avaliação da adequação ao site estático | Esta matriz | — |
| `vibecoder-anti-slop` | Skill | Sete passagens com inspeção das capturas | Seção abaixo | — |
| `vibecoder-delivery` | Skill | Commit de contrato, commit de implementação e commit de QA em branch dedicada | Histórico da branch | — |
| `toolkit_*`, `toolkit_security_scan` | Não | UNAVAILABLE | Busca no catálogo desta sessão | Runtime MCP ausente |
| `watermelon_ui_reference`, `kokonut_ui_search`, `react_bits_component`, `animejs_snippet`, `motion_primitives_search` | Não | UNAVAILABLE | Busca no catálogo. Controles, FAQ e layout foram implementados em HTML/CSS/JS. | MCPs ausentes |
| `impeccable_detect`, `awesome_design_md_search`, `vercel_guidelines_audit` | Não | UNAVAILABLE | Busca no catálogo. A revisão editorial e semântica está registrada abaixo. | MCPs ausentes |
| `chrome_devtools_mcp_call`, `playwright_run`, `lighthouse_ci_run` | Não | UNAVAILABLE | Busca no catálogo | MCPs ausentes |
| Git, GitHub API e HTTP | Sim | Clonagem da base, verificação do Pages, mídia local e remota, verificação das referências de publicação | Git e [manifesto](VIDEO_E_CREDITOS.md) | — |
| Playwright 1.62.1 e Chromium 156 | Local | 72 combinações de página/largura/tema e cenários interativos, coleta de recursos no navegador | [Saída](evidence/revamp-v2/resultados-browser.txt) | — |
| axe-core 4.10.3, MPL 2.0 | QA local | 25 auditorias WCAG nos estados documentados | [Saída](evidence/revamp-v2/resultados-browser.txt) | — |
| Nu HTML Checker 26.11.28, MIT | QA local | HTML e CSS, verificação `--errors-only` | Sete HTML e um CSS sem erros | — |
| FFprobe | Local | Codec, duração, dimensão e tamanho do MP4 e do pôster | [Manifesto](VIDEO_E_CREDITOS.md) | — |
| ECharts, Bklit, img2threejs, Storybook | Não | NOT_APPLICABLE | Escopo sem gráficos web, conversão 3D ou biblioteca de componentes | — |

## Sete passagens de revisão visual

| Passagem | Achado observado | Correção e evidência |
| --- | --- | --- |
| Hierarquia | A V1 dividia o destaque com interface cenográfica e um selo sem ação | A assinatura, o benefício e o filme concentram a abertura. O caminho "Conheça o app" vai à demonstração e a disponibilidade aparece como texto. Consulte as capturas da landing. |
| Marca | No escuro, o lockup petróleo da V1 perdia contraste. A disponibilidade de loja usava um desenho parecido com o selo | O fundo usa gelo ou petróleo. Símbolo e contornos do lockup são canônicos. A versão escura remapeia somente o petróleo e a tampa do pote. Compare as duas capturas de 1440 px. |
| Ritmo | Blocos cenográficos competiam com a informação e os documentos tinham uma coluna sem sumário efetivo | As três tarefas usam uma sequência com imagens do app. A convivência ocupa uma faixa editorial. As páginas institucionais têm títulos contidos, sumário por âncoras e medida de leitura. |
| Componentes | A mensagem do player variava após falha de rede e as versões iniciais da V2 deixavam o controle mobile baixo na tela | Estado de falha preserva pôster e nova tentativa. Os controles aparecem acima do filme no mobile. Validados pelo teste de recuperação e pela captura em 390 px. |
| Movimento | A URL da V1 apontava para um arquivo ausente. O uso de tela e preferência precisava ser validado | Reprodução silenciosa condicionada no desktop. Toque no mobile, pausa fora de quadro, controle de som, movimento reduzido e poster em falha. Consulte os três estados de reprodução. |
| Acessibilidade | A V1 oferecia uma barra lateral com um link genérico. Em QA a figura V2 inicial tinha legenda fora da ordem válida | A estrutura HTML foi corrigida. Validados foco, menu e FAQ por teclado, tema, âncoras, contraste, 200% de texto e reflow. |
| Fidelidade | Artes feitas em CSS pareciam telas do aplicativo | As três imagens Android são capturas reais de teste e estão identificadas. O original de vídeo e o pôster têm hashes idênticos aos do ZIP. |

## Proveniência e estado funcional

Os SVGs claros do repositório público têm os mesmos Git blobs do kit canônico, `c6c2696306feb26f749c8a2b7220645f0c46f87e` (lockup) e `45054a056e0397e82235fc9524eb9c78766fed29` (símbolo). O SVG escuro mantém os caminhos e substitui somente as cores indicadas no contrato.

As capturas `assets/app/compras.png`, `estoque.png` e `orcamento.png` são os PNGs selecionados das evidências Android Nicho 3.1, revisão de teste `925cd15ed78e7bd3aa3ebb0323370659775ea3c8`. Correspondem a Compras com compra parcial, Estoque com filtros e saldos e Orçamento em estado vazio. O código verificado de Compras, Estoque e Orçamento sustenta essas descrições. As telas foram compiladas e renderizadas em testes, com dados de demonstração. A disponibilidade no APK final e na Google Play ainda precisa de confirmação. Conta, residência e serviços sincronizados dependem da configuração e validação de produção.

As fontes locais são DM Serif Display regular e itálica (Google Fonts v17) e Inter variável 400–700 (Google Fonts v20). Foram incluídos os textos OFL 1.1. O site não adiciona dependências de execução, telemetria ou carregamento de fontes por terceiros.

## Qualidade e reprodução

| Etapa | Resultado | Evidência ou limite |
| --- | --- | --- |
| Descoberta | PASS | Ref, HEAD, regras AQ, baseline público, origem da marca e manifesto de mídia conferidos |
| Contrato | PASS | Direção, conteúdo, dependências e reversão documentados |
| Implementação | PASS | Sete rotas HTML, 161 referências locais válidas, MP4 e pôster íntegros, quatro textos institucionais preservados |
| Revisão visual | PASS | Seis tamanhos, dois temas e sete passagens documentadas |
| QA de navegador | PASS | Chromium reproduziu os quadros H.264. Teclado, layout, 404, fallback e carregamento parcial passaram. Visibilidade de aba, economia de dados e bloqueio de autoplay foram simulados em navegador. |
| QA semântico | PASS | 25 auditorias axe sem violações detectadas nas regras aplicáveis. Nu HTML Checker sem erros em sete HTML e um CSS. |
| App em aparelho, Safari/VoiceOver e Lighthouse CI | NOT_RUN | Teste mobile em Chromium com emulação. Sem execução de leitor de tela ou Lighthouse. |
| Entrega e publicação | PASS para a branch de revisão | Produção sujeita à aprovação prevista em AQ21. |

A comparação normalizada do texto e da ordem de parágrafos e perguntas retornou 9 em Privacidade, 8 em Termos, 7 em Exclusão e 15 em Suporte, idênticos entre as versões. O teste em navegador comprovou HTTP 206 com `Content-Range: bytes 0-63/2598221` e `Content-Type: video/mp4` no preview. Em 390 × 844, com movimento reduzido e antes de interação, a landing recebeu cerca de 178 kB de corpo HTTP em execução local, incluindo HTML, marca, pôster, fontes e a primeira captura carregada pelo navegador. O MP4 não foi requisitado nesse estado. Contrastes de texto medidos nos elementos renderizados variaram de 5,82:1 a 10,32:1 no claro e de 7,66:1 a 13,30:1 no escuro.

```sh
node --check assets/site.js
node --check scripts/check-browser.cjs
node scripts/check-site.mjs
git diff --check
java -jar /caminho/vnu.jar --errors-only 404.html index.html privacidade.html termos.html exclusao.html suporte.html creditos.html
java -jar /caminho/vnu.jar --errors-only --css assets/site.css

# Use Playwright disponível no Node e Chromium instalado.
CASA_CHROMIUM=/caminho/chromium \
CASA_AXE_PATH=/caminho/axe.min.js \
CASA_SCREENSHOTS=/caminho/capturas \
node scripts/check-browser.cjs
```

Em ambiente com Playwright fora do diretório do projeto, aponte `NODE_PATH` para o diretório de módulos correspondente. Sem `CASA_AXE_PATH`, o script registra o gate axe como `NOT_RUN`. O hash do arquivo axe utilizado foi `880970c081707360e64f34cea25ff91892f5bc95675b0776925b9709dd8a68bb`. O hash do JAR do Nu HTML Checker foi `b9f00d0500e39e7550c527aa650f4486635d1e4f511b41a04c06b03b82e49dc4`.

## Pendências de lançamento

- Atendimento por e-mail e identificação pública do responsável ainda precisam ser definidos.
- O fluxo de exclusão de conta e dados remotos precisa ser implementado e verificado de ponta a ponta.
- A Política de Privacidade e os Termos permanecem preliminares.
- A ficha na Google Play ainda está indisponível. A identificação da faixa musical específica segue pendente.
