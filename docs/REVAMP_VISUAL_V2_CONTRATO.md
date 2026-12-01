# CASA Legal & Support — contrato visual V2

Base `aacf0024fc05437d80673c2b872762eee6545865` em `vct/casa-legal-landing-decisoes-2026-12-01`, fonte do Pages confirmada pela API como publicação a partir da raiz. A revisão começa na branch `vct/casa-legal-revamp-v2`. A reversão da revisão pode ser feita por revert dos commits nessa branch.

## Caderno vivo da casa

A V1 ocupa o início da página com interface desenhada em CSS, aponta para um MP4 que retorna 404 e usa uma imitação não clicável de selo de loja. As páginas de leitura repetem o mesmo aviso e uma coluna lateral sem links para os próprios tópicos.

A V2 abre com a assinatura "Sua casa, em equilíbrio.", uma descrição de compras, estoque e orçamento e o filme vertical em uma moldura editorial. A disponibilidade da loja é uma frase estática. A seguir, uma sequência de três telas reais liga as tarefas por meio do exemplo da compra parcial. Uma seção de convivência esclarece a dependência de conta e sincronização. FAQ e links institucionais fecham a página. Em desktop, conteúdo e filme dividem a abertura em duas colunas. Em mobile, a leitura precede o filme e as telas são empilhadas.

As páginas de Privacidade, Termos, Exclusão, Suporte e Créditos usam uma abertura curta, sumário com âncoras reais e largura de leitura controlada. Mantêm os caminhos existentes e todas as qualificações sobre dados, contato e lançamento. A FAQ fica na landing e as orientações sobre uso permanecem em Suporte.

## Identidade e conteúdo

O lockup Nicho 3.0 usa os contornos existentes. A versão escura remapeia o petróleo para gelo e a tampa do pote para petróleo, preservando a geometria. A paleta usa gelo `#D6ECF0`, gelo-claro `#E8F4F5`, petróleo `#123E49`, mineral `#78AFBA` e coral `#E58B79`. O tom de texto coral em fundo claro é mais escuro. DM Serif Display e Inter são locais e licenciadas sob OFL 1.1.

As três capturas selecionadas da validação Nicho 3.1 mostram a UI Android com dados de teste. A classificação é código compilado e testado localmente na branch visual, com distribuição final por confirmar. Os dados de demonstração ficam rotulados. Recursos de conta, residência e sincronização são descritos com ressalvas. O vídeo original fica íntegro, com nota de pré-lançamento e alternativa textual.

O desenho dispensa telas inventadas, botões inertes, gráficos ilustrativos, ornamentos sem função, bibliotecas de componentes e animações de entrada. Movimento fica restrito aos estados dos controles e ao vídeo, condicionado à tela, visibilidade e preferências.

## Verificação

`node scripts/check-site.mjs` valida as páginas, links, âncoras, marcas, licenças e mídias. No Chromium, a revisão cobre o subcaminho do Pages, fallback, menu, escala de fonte, navegação, tema e ciclo de reprodução. A evidência antes/depois e a matriz de qualidade ficam no relatório do revamp. A publicação do Pages exige revisão própria.
