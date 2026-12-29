# CASA Legal & Support — Integração jurídica V3 e QA

**Registro:** 01/12/2026.  
**Branch de entrega:** `vct/casa-legal-integracao-juridica-v3`.  
**Baseline visual:** `vct/casa-legal-revamp-v2 @ d51d349e0f7821d2530d90f7a4ccb4f6c8c28fea`.  
**Fonte jurídica:** `vct/casa-legal-conformidade-2026-12-01 @ 39d6d0afcb4ff3f419859169de133e7e12d7f6cd`.  
**Estado:** INTEGRADO NA BRANCH; NÃO MESCLADO; NÃO PUBLICADO.

## Contrato de alteração

Preservar V2 de Codex (marca Nicho 3.0, landing, layout, cabeçalho, rodapé, vídeo e capturas). Trazer as cláusulas integrais e fontes de governança da branch de conformidade. Recriar sumários acessíveis por âncoras, validar responsividade/teclado/WCAG e não publicar sem identificação, suporte e AAB final.

### Arquivos modificados

| Arquivo | Mudança |
|---|---|
| `privacidade.html` | 12 seções integrais da conformidade + sumário V2; preservado `#compartilhamento` usado na landing |
| `termos.html` | 11 seções integrais + sumário V2 |
| `exclusao.html` | 6 seções integrais + sumário V2 |
| `suporte.html` | 8 seções integrais + sumário V2 |
| `assets/site.css` | Apenas regras de leitura para listas, identificadores, quebras longas e rolagem de sumários |
| `scripts/check-site.mjs` | Verificação de 37 seções e integridade do índice; gate opcional `REQUIRE_LEGAL_READY=true` |
| `scripts/check-browser.cjs` | Novo teste de 222 ativações dos links legais + atualização de âncora na jornada |
| `.github/workflows/legal-v3-browser.yml` | Execução remota do Playwright e axe-core no Chromium, com capturas anexadas à CI |

Adicionados **sem modificar o conteúdo**: `docs/legal/DECISOES_AQ23_AQ42.md`, `INVENTARIO_TRATAMENTO_DADOS.md`, `MATRIZ_SEGURANCA_DADOS_GOOGLE_PLAY.md`, `GATES_E_CHECKLIST_LANCAMENTO.md` e `GUIA_GESTAO_SOLICITACOES.md`.

## Fidelidade documental

Inspeção por GitHub em 01/12/2026 comparou o artigo integral da fonte jurídica com o artigo da V3 em cada uma das quatro páginas. Conteúdo de todos os 37 capítulos foi preservado; em Privacidade foi ajustado apenas o identificador da seção de compartilhamento de `sec-5` para `compartilhamento`, para manter o link já existente na landing.

Também foi comprovada a igualdade literal do HTML antes e depois de `<main>...</main>` entre V2 e V3 nas quatro páginas. Isso confirma que a implementação não alterou cabeçalho, navegação de topo ou rodapé. **Não constitui por si só prova visual renderizada.**

## Evidências de teste

| Gate | Resultado | Evidência |
|---|---|---|
| Fonte jurídica e integridade da estrutura | PASS | Quatro comparações de artigos e dos elementos externos ao main, executadas via GitHub |
| Integridade de links, sumários, arquivos e mídia | PASS | https://github.com/joaohenrique7950/CASA-Legal/actions/runs/46706230117 |
| Playwright Chromium — navegação | PASS | https://github.com/joaohenrique7950/CASA-Legal/actions/runs/46706147729 |
| Sumários jurídicos | PASS | 222 ativações de 37 âncoras em 390, 768 e 1440 px, claro/escuro |
| Layout, tema e ausência de erros JS/HTTP | PASS | 6 páginas × 6 larguras × 2 temas (72 combinações) |
| axe-core (WCAG automatizada) | PASS COM ESCOPO LIMITADO | 25 auditorias sem violações detectadas para regras avaliadas |
| Navegação por teclado, menu, FAQ, 200% de texto | PASS | Fluxos do Playwright documentados no mesmo run |
| Vídeo | PASS | Playback e simulações de movimento reduzido, pausa, falha de rede, HTTP 206 |
| Safari, leitores de tela reais, Lighthouse | NOT_RUN | Não incluídos nesta rodada |
| Revisão jurídica profissional | NOT_RUN | Requer homologação do responsável |
| Exclusão integral no AAB final e Firebase produção | NOT_RUN | Funcionalidade aprovada para a versão de lançamento; execução não comprovada aqui |
| Deploy Pages da V3 | NOT_RUN | Não autorizado; permanece fonte de produção anterior |

A instalação temporária de `playwright@1.62.1` (Apache-2.0) e `axe-core@4.10.3` (MPL-2.0) ocorre apenas no runner da CI. Nenhuma biblioteca foi adicionada ao runtime do site.

## Limites jurídicos para publicação

A integração não preencheu informações inexistentes: **`[EMAIL_PUBLICO_CASA]`** e **`[NOME_LEGAL_DO_RESPONSAVEL]`** permanecem evidentes. O e-mail deverá receber e responder solicitações, inclusive exclusão. O responsável deverá confirmar identidade no cadastro da Google Play Console.

A funcionalidade de exclusão integral Firebase foi assumida como requisito aprovado para a versão de lançamento, **não** como resultado verificado em APK/AAB/Firestore de produção. Precisamos auditar a exclusão integral e o tratamento de contas compartilhadas. Segurança dos Dados da Google Play deve ser reconciliada com versão final, SDKs e infraestrutura.

`REQUIRE_LEGAL_READY=true node scripts/check-site.mjs` é uma trava documental: deve falhar enquanto houver placeholders/status de minuta; quando aprovada uma versão final, as verificações e o gate devem ser ajustados de forma explícita à política aprovada.

## Entrega e reversão

Nenhuma alteração foi feita à `main`, à branch do Codex `vct/casa-legal-revamp-v2` nem à fonte atual de GitHub Pages. Reversão: descartar esta branch (ou reverter seus commits), sem afetar a V2.

**Próximo passo:** preencher dados legais, conferir AAB/Firebase, revisar conteúdo e incorporar a branch V3 por PR e publicação explicitamente aprovados.
