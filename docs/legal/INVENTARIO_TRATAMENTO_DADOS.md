# Inventário técnico de dados — CASA Android

**Data da auditoria:** 2026-12-01. **Fonte de código:** `joaohenrique7950/CASA` `main@bcb885662aff10f35ad87566aa5d93dea7771dd4`.  
**Estado:** inferência por código-fonte, **não** prova de execução de AAB, Firebase em produção, rede, exclusão ou console. Não publicar este inventário como texto de marketing.

## Fontes de referência

- `app/src/main/java/com/example/data/local/LocalWorkspaceStore.kt` — persistência JSON em `filesDir`; dados de residências, membros, listas, compras, estoque, auditorias.
- `app/src/main/java/com/example/data/local/CasaLocalDatabase.kt` e `CasaDao.kt` — Room e fila de operações offline.
- `app/src/main/java/com/example/data/local/SettingsRepository.kt` — preferências DataStore.
- `app/src/main/java/com/example/data/firebase/AuthManager.kt` — Firebase Auth e provedores Google/e-mail; restauração e recuperação.
- `app/src/main/java/com/example/data/repository/HouseholdRepository.kt` — perfis, residências, convites, membros e Firestore.
- `app/src/main/java/com/example/data/repository/InventoryShoppingRepository.kt` — listas, produtos e compras em Firestore + Room.
- `app/src/main/java/com/example/data/ai/CasaAiService.kt` — Firebase AI Logic / geração de texto, recomendações e resumos com contexto doméstico.
- `app/src/main/java/com/example/notifications/CasaNotificationManager.kt` — notificações locais.
- `app/src/main/java/com/example/MainActivity.kt` — composição das funcionalidades, permissão de exclusão local.
- `app/src/main/java/com/example/ui/viewmodel/CasaViewModel.kt` — ações locais e sincronização.
- `app/src/main/AndroidManifest.xml` — INTERNET, ACCESS_NETWORK_STATE e POST_NOTIFICATIONS; `android:allowBackup="true"`.
- `app/src/main/res/xml/backup_rules.xml`, `data_extraction_rules.xml` — modelos com configuração pendente.
- `firestore.rules` — políticas de autenticação e permissão no código (validade da implantação ainda não testada).
- `app/build.gradle.kts` — dependências, incluindo Firebase Auth, Firebase AI Logic e App Check.

## Mapa de tratamentos

| Dados / evento | Fonte no app | Local / destinatário provável | Origem | Finalidade | Estado |
|---|---|---|---|---|---|
| Nome e e-mail da conta | Autenticação por e-mail/Google | Firebase Authentication e perfil Firestore | Usuário ou provedor | Criar/recuperar conta, acesso | Código presente; configuração de produção pendente |
| Identificador UID e metadados de autenticação | Firebase Auth | Firebase | SDK | Autenticação, controle de acesso | Código presente |
| Nome da residência, membros, papéis, convites | Gestão da residência | JSON local ou Firestore | Usuário | Organização e colaboração | Código presente |
| Listas, itens, categorias, quantidade, unidades | Compras | JSON/Room/Firestore conforme modo | Usuário | Planejar compras | Código presente |
| Produtos, marca, código de barras, validade, lotes, localização doméstica | Estoque | JSON/Room/Firestore | Usuário | Controle doméstico | Código presente |
| Preços, despesas, orçamento, estimativa | Compras/Orçamento | JSON/Firestore | Usuário | Planejamento financeiro doméstico | Código presente |
| Histórico de operações e estoque | Domínio / repositórios | JSON/Firestore/Room | Ações de moradores | Auditabilidade e correção | Código presente |
| Prompt e contexto da IA | Assistente Ana | Firebase AI Logic + provedor Gemini escolhido | Acionamento da pessoa usuária | Estruturar produtos, resumos e recomendações | Chamadas identificadas; provedor de produção/retenção a confirmar |
| Configurações de tema, preferências, alertas | Ajustes | DataStore/Android | Usuário | Experiência e alertas | Código presente |
| Identificadores de integridade, metadados de rede | Firebase App Check e serviços | Google/Firebase (dependente do SDK) | SDK | Segurança operacional | Mapear runtime e política de terceiros |
| E-mail, texto, anexos de suporte | Canal Gmail escolhido | Servidor de e-mail do serviço | Usuário | Suporte/solicitação LGPD | E-mail ainda não criado/testado |
| Backup do Android | Sistema operacional | Serviço de backup/configuração do aparelho | Sistema | Recuperação | Regras não validadas; `allowBackup=true` |

## Limites de sensibilidade e classificação

- Produtos, medicamentos, alergias ou informações textuais podem conter inferências pessoais. Evitar afirmar que não há dados potencialmente sensíveis; o aplicativo não deve executar perfilagem clínica.
- **Orçamento doméstico não é serviço financeiro**, mas registros de gastos e limites podem exigir análise da categoria **Financial info** no formulário de Segurança dos Dados. Não confundir a categoria do formulário com a declaração de funcionalidades financeiras.
- Não há indicação de solicitação de permissão de localização, câmera ou microfone no manifesto consultado. SDKs podem processar informações técnicas independentes de permissões; não declarar ausência absoluta desses dados sem testar.
- Notificações locais não implicam Firebase Cloud Messaging automaticamente.
- O processamento por IA remoto requer análise de dados fornecidos, retenção do provedor e eventual monitoramento de prompts (conforme configuração).
- Modo convidado usa armazenamento local, mas qualquer operação remota acionada opcionalmente ainda pode coletar dados técnicos e conteúdo enviado.

## Exclusão no contexto de release

O proprietário informa que a versão de lançamento terá exclusão completa da conta Firebase e dados associados; **validar em AAB final**: conta, perfil, residência, contribuições de terceiros, listas, estoque, fila offline, cache, backup e eventos de reautenticação. Não equiparar `clearAllLocalData` à exclusão remota.

## Fatos que precisam ser confirmados no ambiente

1. Qual provedor Gemini foi efetivamente configurado e sua política de prompts.
2. Firebase Authentication, Firestore rules, App Check e fluxos de exclusão após a build assinada.
3. Persistência após limpeza, logout, reinstalação e sincronização offline.
4. Retenção de logs, backups e obrigações legais.
5. Versão final do manifesto e dependências reais (incluindo bibliotecas transitivas).
