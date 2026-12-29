# Matriz — Segurança dos Dados e URLs da Google Play Console

**Escopo de 29/12/2026.** A versão prevista exclui a assistente. A auditoria de dezembro descreve a base anterior. A confirmação na versão de lançamento segue pendente.

**Versão de referência:** CASA Android `main@bcb885662...`, 2026-12-01. **Não é uma declaração já homologada**: revisar AAB final, SDKs, Firebase em produção e fluxos de exclusão antes de enviar.

## URLs propostas (somente depois da publicação revisada)

| Campo | URL prevista | Observação |
|---|---|---|
| Política de Privacidade | `https://joaohenrique7950.github.io/CASA-Legal/privacidade.html` | URL pública, HTTPS, sem login; substituir placeholders legais e aprovar revisão |
| Exclusão de conta | `https://joaohenrique7950.github.io/CASA-Legal/exclusao.html` | Deve ter caminho de solicitação efetivamente funcional |
| Termos | `https://joaohenrique7950.github.io/CASA-Legal/termos.html` | Não é requisito geral do mesmo formulário, mas recomendado |
| Suporte | `https://joaohenrique7950.github.io/CASA-Legal/suporte.html` | Canal verificável e identificação compatível com a ficha |

**Atenção:** os documentos estão em `vct/casa-legal-conformidade-2026-12-01`, não na branch ativa do Pages. Não inserir as URLs na Console enquanto apontarem para a versão antiga.

## Perguntas iniciais

| Pergunta | Resposta planejada | Validação obrigatória |
|---|---|---|
| O app coleta dados de usuários? | **SIM** se a build oferecer login ou sincronização, porque dados são transmitidos para serviços remotos | Tráfego e SDKs em AAB final |
| O app compartilha dados com terceiros? | **NÃO DECIDIR ainda**: diferenciar provedores de serviço contratados, compartilhamento intencional com moradores e eventuais finalidades próprias de terceiros | Termos Firebase e configuração real |
| Todos os dados transmitidos são criptografados em trânsito? | **PENDENTE** — não marcar SIM sem verificar todos os fluxos de dados, inclusive SDKs | Inspeção de rede, Firebase/Google, e-mail, serviços secundários |
| Usuários podem solicitar exclusão de dados/conta? | **SIM, COMO PREMISSA DE LANÇAMENTO APROVADA**; aguarda evidência do fluxo completo no AAB final e contato web operacional | Teste de exclusão integral e URL pública |
| Os dados são opcionais? | **MISTO**: modo local sem conta; e-mail/nome para conta | Testar uso sem login e fluxo de onboarding |
| Crianças como público-alvo? | **NÃO**, proposta de público 18+ | Conferir segmentação e apresentação na Console |

## Tipos de dados — análise por item

| Tipo na Play Console | Dados do CASA que podem se enquadrar | Hipótese de declaração | Finalidade provável | Obrigatório/opcional | Evidência / bloqueador |
|---|---|---|---|---|---|
| **Personal info > Name** | Nome exibido, nome de morador ou convite | **SIM** para conta/sync | Account management, app functionality | Conta opcional, conforme recurso | AuthManager, HouseholdRepository |
| **Personal info > Email address** | E-mail Google/e-mail-senha, convite e suporte | **SIM** para conta/sync | Account management, developer communications (suporte) | Conta opcional | AuthManager, HouseholdRepository |
| **Personal info > User IDs** | UID Firebase / ID de perfil | **SIM** para conta/sync | Account management, security | Necessário ao recurso de conta | AuthManager, Firestore |
| **Financial info > Other financial info** | Orçamento doméstico, valores de gastos | **AVALIAR; POSSÍVEL SIM** | App functionality | Usuário decide registrar | Domínio de orçamento; classificação oficial |
| **Financial info > Purchase history** | Registros de compras de supermercado | **AVALIAR CONTEXTO** | App functionality | Usuário decide registrar | Não é histórico de compras do Google Play; verificar definição |
| **App activity > Other user-generated content** | Notas, descrições, listas, inventário | **CANDIDATO A SIM** | App functionality | Em geral opcional; pode compor uso básico | LocalWorkspaceStore e fluxos de sincronização |
| **App activity > App interactions** | Telemetria de operações/uso se SDK coleta | **INDETERMINADO** | App functionality, analytics apenas se comprovado | Verificar SDK | Não inferir Analytics/Crashlytics sem dependência |
| **Device or other IDs** | IDs técnicos, tokens de instalação/integridade | **VERIFICAR COM CUIDADO** | Security, fraud prevention, app functionality | Possivelmente técnicos/essenciais | App Check e bibliotecas transitivas |
| **App info and performance > Diagnostics** | Logs e relatórios de falhas enviados | **INDETERMINADO** | Diagnostics, security | Não verificado | Crashlytics não identificado diretamente; Android/SDK requer auditoria |
| **Files and docs** | Anexos efetivamente enviados ao suporte | **DEPENDE DO CANAL** | Developer communications | Opcional | Gmail/suporte, sem upload no app identificado |
| **Health and fitness > Health info** | Nome de medicamento em estoque (sem diagnóstico) | **NÃO ASSUMIR AUTOMATICAMENTE** | Se app coletar informação de saúde, reavaliar | Depende do conteúdo | Não pedir nem inferir diagnósticos |
| **Location** | GPS/coordenadas | **NÃO IDENTIFICADO POR PERMISSÃO** | — | — | Manifest não solicita localização; tráfego de SDK ainda a verificar |
| **Photos and videos / Audio** | Nenhum fluxo de upload encontrado na análise do manifesto e módulos principais | **NÃO IDENTIFICADO** | — | — | Reavaliar AAB final |
| **Messages** | Texto enviado ao suporte, se canal externo Gmail | **ANALISAR ESCOPO** | Developer communications | Opcional | Fora do fluxo app, mas na política sim |

**Não marcar categorias como “não coletadas” apenas porque o app armazena dados localmente**: as funções de conta e sincronização alteram o quadro. **Não confundir processamento por prestador com compartilhamento** no sentido específico da Play, que possui exceções/definições próprias.

## Critérios para preencher cada item

1. Confirmar se sai do aparelho e se é transferido para o desenvolvedor ou SDK.
2. Classificar se necessário para funcionalidade, segurança ou personalização (ou mais de uma finalidade real).
3. Marcar obrigatório/opcional segundo alternativas reais do usuário, não uma hipótese.
4. Identificar se o dado é processado temporariamente, armazenado, compartilhado e eventualmente retido por terceiros.
5. Verificar criptografia em trânsito para todos os fluxos; **não inventar que 100% está cifrado**.
6. Comparar o formulário preenchido com a Política de Privacidade publicada.
7. Testar exclusão via app e web; verificar a eliminação dos dados fora do aparelho.

## Links normativos oficiais

- Google Play — Política de dados do usuário: https://support.google.com/googleplay/android-developer/answer/10144311
- Google Play — Segurança dos Dados (categorias, escopo, SDKs): https://support.google.com/googleplay/android-developer/answer/10787469
- Google Play — Exclusão de conta: https://support.google.com/googleplay/android-developer/answer/13327111
- Firebase — Privacidade e segurança: https://firebase.google.com/support/privacy/
