# CASA Legal V4.2 — QA e Play Console

## Escopo

A V4 consultada foi `vct/casa-legal-pure-v4` em `3466677345ff581fb5d1aa7f2005baafacd0cf89`. A API do Pages indicou essa branch na raiz. A V4.2 usa `vct/casa-legal-pure-v4-2-art-direction`. O site continua estático no subcaminho `/CASA-Legal/`.

- `index.html`, `assets/home.css` e `assets/home.js` implementam o palco, as notas dos capítulos, a troca após decode e os ajustes na abertura.
- `assets/brand/casa-paper-grain.png` contém um grão estático original de 96 × 96 px. Os arquivos de texto reaproveitam as fontes licenciadas já presentes.
- As quatro páginas jurídicas e o cabeçalho compartilhado servem as novas rotas prioritárias e o contato autorizado. Os quatro conjuntos de capítulos preservam ordem, texto substantivo e referências, verificados por SHA-256 normalizado contra a V4. A página autônoma de créditos retorna 404. A licença e a informação sobre a edição do filme estão no rodapé.
- Os verificadores e a CI acompanham a nova página inicial e as rotas, preservam a validação existente de sumários, mídia, acessibilidade, selo oficial da Google Play e bloqueio de minutas.

## Matriz de provedores

| Origem | Estado | Ação concreta |
| --- | --- | --- |
| `vibecoder-orchestrator` | LIDA | Baseline, checkout, três estudos, implementação e validação. |
| `vibecoder-provider-actions` | LIDA | Descoberta das ferramentas, revisão de fontes oficiais e proveniência de ativos. |
| `vibecoder-anti-slop` | LIDA | Prova, duas rodadas e sete passagens com capturas. [Direção de arte](ART_DIRECTION.md) |
| `vibecoder-delivery` | LIDA | Branch, gates, evidências e reversão. |
| Runtime VibeCoder Toolkit 0.1.1, `toolkit_*`, Watermelon, Kokonut, Impeccable e MCPs Chrome, Playwright e Lighthouse | BLOCKED | Ferramentas ausentes no catálogo exposto. O leitor de skills também não retornou as referências empacotadas PROVIDERS e QUALITY-GATES. |
| Playwright 1.62.1 (Apache-2.0), Chromium 156 e axe-core 4.10.3 (MPL-2.0) | EXECUTED | Browser local com módulos existentes e CI na branch, com evidência em arquivo. |
| Nu HTML Checker 26.11.28 (MIT) e Node 24 | EXECUTED | HTML, CSS, JavaScript, cache e verificações jurídicas. |
| Figma, React e bibliotecas de motion | NOT_APPLICABLE | Estudos renderizados em HTML e animados com CSS, sem dependência de runtime nova. |

O brandkit privado de referência foi consultado em leitura. As três capturas da V4 e a captura completa de Orçamento já estavam no repositório público. O candidato conferido em evidências Android tinha o mesmo SHA-256 do arquivo público. A página MyTech Upgrade serviu de referência de composição. O endereço Dribbble retornou HTTP 202 sem corpo. Nenhum ativo das duas referências foi importado.

## Evidência de validação

| Gate | Estado | Evidência |
| --- | --- | --- |
| Projeto e direção | PASS para revisão | [Antes/depois e estudos](ART_DIRECTION.md), com seção inteira em 390 e 1440. |
| Layout e cache | PASS | 80 combinações das cinco páginas em oito larguras e dois esquemas, além da rota 404, 200% de texto/reflow, menu, FAQ e referências CSS/JS reversionadas por conteúdo. |
| Palco | PASS | Moldura com mesma área e posição em cinco larguras e quatro estados. Teclado, toque, foco, contador, anúncio, carregamento sob demanda, tela anterior durante rede lenta e alternativa sem JavaScript. |
| Acessibilidade automatizada | PASS no escopo | 21 auditorias axe-core em Chromium e verificação suplementar de teclado e estados. [Saída](../evidence/v4-2/resultados-browser.txt) |
| Jurídico | PASS para revisão | 37 seções e 222 ativações de âncoras. Os links de Suporte e Exclusão têm destinatário e assunto testados. Os três destinos já retornam HTTP 200 com HTML no site V4 público. |
| Página de créditos, vídeo e selo | PASS | Rota autônoma removida e testada como 404 na V4.2. Atribuição musical em todos os rodapés. Arquivos de vídeo, pôster e selo conservam os hashes da V4. [Mídia e créditos](../VIDEO_E_CREDITOS.md) |
| Publicação jurídica e URL Google Play | BLOCKED | As duas travas existentes retornam erro enquanto houver minuta ou a ficha real estiver ausente. O teste da badge usa destino simulado. |
| Teste de recebimento/resposta, exclusão nativa e web, AAB, Firestore, SDKs e homologação | BLOCKED | Dependem de caixa postal, documentação e ambientes de produção autorizados. O link de e-mail foi conferido sem envio de mensagem. |
| Safari/WebKit, leitor de tela real, Lighthouse e dispositivo Android físico | NOT_RUN | Ambiente não ofereceu os executáveis e dispositivos necessários. |

## Repetir as verificações

```sh
node scripts/version-assets.mjs --check
node --check assets/home.js
node --check assets/site.js
node --check scripts/check-browser.cjs
node scripts/check-site.mjs
java -jar /caminho/vnu.jar --errors-only *.html
java -jar /caminho/vnu.jar --errors-only --css assets/site.css assets/home.css

CASA_CHROMIUM=/caminho/chromium \
CASA_AXE_PATH=/caminho/axe.min.js \
CASA_SCREENSHOTS=/caminho/capturas \
node scripts/check-browser.cjs

PORT=3000 node scripts/preview.mjs
```

O preview local usa `/CASA-Legal/`. O workflow instala as mesmas versões de Playwright e axe-core apenas no runner de QA. Quando os módulos estiverem em diretório externo, configure `NODE_PATH`.

## Homologação e publicação

1. Aprovar a direção comparando as duas pranchas e alternando os quatro capítulos no preview. Confirmar a identidade editorial no cadastro da Play Console.
2. Testar o recebimento e a resposta do contato informado. Validar exclusão dentro do app e no caminho Web com conta de teste, registros remotos Firebase e regras de residência. Conferir retenção, backup, SDKs, Segurança dos Dados e política no AAB assinado. Homologar as minutas com o responsável. [Política de dados](https://support.google.com/googleplay/android-developer/answer/10144311) · [Exclusão de conta](https://support.google.com/googleplay/android-developer/answer/13327111)
3. Confirmar a ficha pública e atribuição específica da faixa, quando disponível. Configurar `PLAY_STORE_URL` em `assets/home.js` e executar `node scripts/version-assets.mjs`, `REQUIRE_PLAY_STORE_READY=true CASA_EXPECTED_PLAY_PACKAGE=<identificador-homologado> node scripts/check-site.mjs` e `REQUIRE_LEGAL_READY=true node scripts/check-site.mjs`.
4. Após aprovação separada, preparar a integração da V4.2 na fonte do Pages. Confirmar HTTPS anônimo, HTML e links de Privacidade, Exclusão e Suporte no domínio público, validar cache e identidade no dispositivo físico. A reversão pré-publicação consiste em descartar a branch de revisão; após integração autorizada, reverter seus commits ou voltar à revisão V4 verificada.

A descrição sugerida para futura revisão é **“CASA Legal V4.2 — direção de arte e contato institucional”**. Ela inclui o novo palco documental em quatro estados, os dados autorizados de contato, a atribuição no rodapé e os gates de homologação ainda pendentes.
