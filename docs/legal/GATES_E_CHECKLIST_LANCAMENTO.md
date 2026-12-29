# CASA Legal — Gate de publicação / Play Console

**Escopo de 29/12/2026.** A versão prevista exclui a assistente. A auditoria de dezembro descreve a base anterior. A confirmação na versão de lançamento segue pendente.

**Data:** 2026-12-01. **Branch:** `vct/casa-legal-conformidade-2026-12-01` (separada do redesign Codex). **Regra:** não publicar texto como final se dados essenciais ou funcionamento divergem.

## Pendências de fato para publicação

| Prioridade | Ação objetiva | Motivo | Evidência de aceite |
|---|---|---|---|
| P0 | Testar recebimento e resposta no endereço público autorizado: joao.henrique7950@gmail.com | Requisito de contato e exclusão externa | Endereço definitivo + teste de envio/recebimento |
| P0 | Confirmar nome/identificação legal coincidente com cadastro Play Console | Transparência e responsabilidade | Dados confirmados pelo proprietário |
| P0 | Conferir o responsável e o e-mail nas quatro páginas; retirar o aviso de minuta após homologação jurídica | Não publicar placeholders | Busca sem ocorrências + links testados |
| P0 | Validar exclusão integral da conta no AAB final (Firebase Authentication e dados associados) | Compromisso fechado pelo usuário para release | Teste com conta real de teste, exclusão, relogin negado, registros remotos tratados, casos multi-morador |
| P0 | Ter caminho funcional de solicitação de exclusão fora do app | Exigência da Play | Página pública e e-mail de resposta efetiva |
| P0 | Confirmar cópia de dados e retenção de registros compartilhados, backup Android e prazos relevantes | LGPD, transparência | Procedimento/documentação e testes |
| P0 | Conferir SDK, integrações e fluxos efetivos de dados na versão assinada | Segurança dos Dados da Play | Matriz final preenchida e reconciliada com política |
| P0 | Atualizar o texto de privacidade/termos **dentro do aplicativo Android**, ou abrir a política externa acessível, sem divergências | Política acessível no app e coerente com a URL Play | Tela legal e link testados no AAB final |
| P0 | Conferir segurança efetiva dos dados em trânsito | Declaração da Play | Análise de cada fluxo online relevante |
| P0 | Confirmar app 18+ na ficha de público e alterações caso realmente haja usuário menor | Público/menores | Console revisado |
| P1 | Conferir a retirada da assistente no app | Paridade com as minutas | Verificar telas, dependências e tráfego da versão de lançamento |
| P1 | Revisar permissões de residências compartilhadas e tratamento de dados de terceiros | Acesso e exclusão | Testes de regras Firestore implantadas |
| P1 | Revisar textos legais por profissional habilitado | Segurança jurídica e CDC | Parecer/aprovação |
| P1 | Integrar 4 textos à identidade visual final do Codex, sem sobrescrever seu trabalho | Qualidade da landing | Capturas e validação do novo site |
| P1 | Atualizar URLs na Play Console após publicação do branch homologado | Conformidade da ficha | Respostas do formulário conferidas |

## Matriz de gates (estado presente nesta rodada)

| Gate | Estado | Evidência |
|---|---|---|
| Decisões AQ23–AQ42 | PASS | Proprietário aprovou |
| Código fonte Android `main` | PASS parcial (leitura) | Inspeção estática em 2026-12-01 |
| Textos das quatro páginas | PASS como minutas editoriais | HTML na branch legal |
| Exclusão completa em AAB final | **NOT_RUN** | Premissa informada pelo responsável; sem AAB final conferido |
| Identificação editorial | PASS | João Henrique Almeida Silva e joao.henrique7950@gmail.com informados e aplicados
| Correspondência com o cadastro Play Console e teste de recebimento e resposta | **BLOCKED** | Verificação operacional pendente |
| Runtime Firebase / backup Android | **NOT_RUN** | Código não equivale a deploy |
| Preenchimento definitivo Segurança dos Dados | **BLOCKED** | Depende de SDK, AAB e configuração real |
| Revisão profissional jurídica | **NOT_RUN** | Recomendada |
| Publicação no GitHub Pages da nova versão | **NOT_RUN** | Não autorizada |
| Verificação de links e integração Codebase | **PENDING** | Após implementação no revamp |

## Como aplicar sem conflito com Codex

- Esta branch contém os quatro HTML jurídicos e os registros `docs/legal/*`.
- Integrar por comparação/cherry-pick dos arquivos e conteúdo para a branch visual **após** o Codex finalizar a estrutura; em caso de conflito, o conteúdo jurídico aprovado prevalece, o layout visual aprovado é mantido.
- Não fazer merge direto da branch jurídica na branch pública do Pages sem aprovação final, substituição dos campos e execução dos gates.
- O site publicado hoje e as páginas desta branch podem ter conteúdo diferente; não apresentar a URL pública como se já contivesse estas minutas.

## Resumo mínimo para o proprietário

1. Testar a caixa de contato informada para envio, recebimento e resposta.
2. Confirmar nome legal exibido na Play Console.
3. Enviar AAB final para conferir a exclusão e o tratamento de dados; **não precisa decidir novamente a exclusão**.
4. Homologar as quatro páginas e publicar.
