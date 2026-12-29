# CASA Legal & Support — decisões aprovadas

**Data do registro:** 2026-12-01  
**Estado:** escopo e direções aprovados; execução do site e publicação ainda pendentes.  
**Repositório:** `joaohenrique7950/CASA-Legal` (público).  
**Fonte funcional de verificação:** `joaohenrique7950/CASA` (privado; não copiar código-fonte, segredos, credenciais ou dados privados para este repositório).  
**Fluxo de entrega:** branch dedicada, revisão, testes e aprovação antes de merge ou publicação.

Este documento registra as escolhas do proprietário em duas rodadas. Uma escolha de produto **não** significa que determinada funcionalidade já tenha sido implementada, testada ou publicada.

## Rodada 1 — identidade, UX, governança e suporte

| ID | Decisão | Significado da alternativa selecionada |
|---|---|---|
| AQ01 | B | CASA editorial premium, identidade preservada com composição mais institucional |
| AQ02 | D | Editorial minimalista com ilustrações discretas, sem visual genérico |
| AQ03 | C | Temas claro/escuro automáticos, respeitando paleta original |
| AQ04 | C | Início, quatro páginas independentes e FAQ |
| AQ05 | C | Abertura amigável e explicações claras acompanhadas de texto jurídico detalhado |
| AQ06 | C | Português primeiro; inglês poderá ser acrescentado depois |
| AQ07 | C | CASA como marca em destaque e identificação legal do responsável onde necessária |
| AQ08 | C | Auditar o fluxo de exclusão existente; desenvolver procedimento web compatível; e-mail como alternativa |
| AQ09 | B | Suporte por e-mail, FAQ, orientações de conta/dados/compras |
| AQ10 | C | Escolha de implementação guiada por desempenho, manutenção e custo zero |
| AQ11 | Pendente | E-mail público ainda não definido: **não inventar nem divulgar contato falso** |

**Observação R1 (posteriormente esclarecida):** uso obrigatório da codebase e dos critérios do VibeCoder Toolkit quando disponíveis, com honestidade sobre limites de acesso/execução.

## Rodada 2 — landing page, mídia e lançamento

| ID | Decisão | Significado da alternativa selecionada |
|---|---|---|
| AQ12 | A | Hero editorial cinematográfica: título grande e vídeo integrado parcialmente ao fundo |
| AQ13 | A | Vídeo silencioso/discreto no desktop; celular com acionamento por toque; imagem estática para movimento reduzido |
| AQ14 | B | Capturas reais do aplicativo com composições editoriais e ilustrações originais |
| AQ15 | A | Assinatura oficial: **Sua casa, em equilíbrio.** |
| AQ16 | B | Landing completa: hero, três módulos, demonstração, compartilhamento, FAQ e rodapé jurídico |
| AQ17 | A | Motion discreto: transições suaves, revelações e hover; respeitar movimento reduzido |
| AQ18 | C | Manter selo visual Google Play sem link até lançamento; **revisar regras de marca e affordance antes da publicação** |
| AQ19 | A | Criar e-mail dedicado ao CASA antes de habilitar suporte e exclusão |
| AQ20 | C | Projetar página de exclusão; **não afirmar exclusão funcional antes de validar backend e app** |
| AQ21 | A | Branch específica, testes e revisão antes de merge/publicação |
| AQ22 | A | Proprietário enviará MP4 para avaliação de duração, proporção, qualidade e melhor uso |

**Observação R2:** registrar respostas e solicitar o vídeo; usar a codebase real e as quatro skills do VibeCoder Toolkit **como documentação**, sem inventar ferramentas indisponíveis ou alegações não comprovadas.

## Conteúdo e arquitetura aprovados

- Página principal do CASA como apresentação do app, não apenas página legal.
- Quatro destinos independentes: **Política de Privacidade, Termos de Uso, Exclusão de Conta/Dados e Suporte**.
- FAQ, orientação de contas e navegação direta para cada documento.
- Conteúdo comercial limitado às funcionalidades efetivamente suportadas pela versão a ser publicada.
- Recursos Premium futuros devem aparecer como *planejados*, não ativos ou cobrados, até comprovação.
- Identidade derivada do **CASA Nicho 3.0**, com paleta mineral/petróleo/coral, assinatura e elementos gráficos oficiais; evitar fundo branco/creme dominante e repetição de cartões genéricos.
- Site estático no GitHub Pages como opção inicial preferencial, sujeito à validação de implantação, política e links.

## Diagnóstico técnico preliminar (não é certificação)

**Observado via integração GitHub na sessão de 2026-12-01:**
- `CASA-Legal` público e apenas `README.md` na `main` no início; `main` em `4e27b12842537039302b0cc01a5eed785f615c79`.
- Codebase `CASA` privada acessível para leitura: `AuthManager.kt` implementa caminhos de autenticação com Firebase; `PremiumAndLegalScreens.kt` inclui botão **“Apagar dados do aparelho”**, que não prova exclusão da conta ou dos dados remotos.
- O brandkit Nicho 3.0 documenta o SVG de lockup e paleta; confirmar licença/proveniência ao reaproveitar e nunca publicar arte privada não revisada.
- O plugin privado `vibecoder-toolkit` v0.1.1 foi localizado e suas quatro skills (**orchestrator, provider-actions, anti-slop e delivery**) lidas como documentação; **nenhuma ferramenta MCP nativa `toolkit_*` ou providers Watermelon/Kokonut foi encontrada disponível nesta conversa**.
- Ainda não foram executados testes de navegação, responsividade, acessibilidade, build da landing ou publicação. Não declarar PASS.

**Pendências indispensáveis antes de publicação de declarações jurídicas:**
1. Identificar canal real para solicitações de privacidade/exclusão; definir e-mail público e rotina operacional de atendimento.
2. Auditar de ponta a ponta autenticação, controle de dados locais/remotos, compartilhamento residencial, IA, retenção, exclusão e operadores/terceiros; confrontar com a versão de release.
3. Implementar/validar o caminho real para solicitar exclusão de conta (web) e o caminho no aplicativo quando exigido; distinguir limpeza local, exclusão de conta e eventual retenção legal.
4. Redigir as páginas apenas a partir de práticas verificadas; revisar LGPD, Play Console e termos legais aplicáveis.
5. Receber o arquivo promocional **MP4** do proprietário e auditar resolução/proporção/duração/áudio/legendas/licença; decidir poster, autoplay/consentimento, fallback mobile e redução de movimento.
6. Obter capturas reais e aprovadas da versão final do aplicativo; não usar mockups como prova de recurso ativo.
7. Auditar desempenho, acessibilidade e links (incluindo selo/CTA Google Play) e registrar testes executados, falhas e bloqueadores.
8. Revisão do usuário e autorização separada para merge e para publicação do Pages.

## Próxima ação autorizada

**Solicitar ao proprietário o MP4**. Não implementar animação baseada em vídeo inexistente, não inventar e-mail ou URL da Google Play. Esta branch existe para documentar decisões e preparar o trabalho; **não autoriza merge nem publicação**.
