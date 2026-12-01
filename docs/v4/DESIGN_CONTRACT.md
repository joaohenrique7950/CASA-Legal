# CASA Pure V4

Base confirmada em `fc32611212d32fc4e7d16f3acbab5b886265ef87`. A fonte do Pages é a branch V3. A entrega ocorre na branch de revisão `vct/casa-legal-pure-v4`. A narrativa e a arquitetura da home são novas. O conteúdo principal das quatro páginas jurídicas fica idêntico ao da base, incluindo a ordem dos 37 capítulos, âncoras, links, sumários, pendências e identificadores.

## Três direções avaliadas

| Direção | Composição | Decisão |
| --- | --- | --- |
| Alcova editorial | Tipografia ao lado de um nicho arquitetônico que enquadra o filme vertical. No mobile o filme e os controles convivem em uma faixa abaixo do CTA. | Escolhida. Reconhecível como CASA e legível em telas estreitas, com vídeo íntegro em proporção e sem imagem externa. |
| Montagem de revista | Manchete sobre campo largo, recorte de duas telas Android intercaladas e vídeo em segundo plano | Dispensada. Depende de sobreposição de texto e mídia e dá peso demais ao conjunto de capturas na primeira dobra. |
| Caderno de compras | Composição horizontal inspirada em uma folha de anotações. Itens como pistas de navegação e vídeo na margem | Dispensada. Reforça a lista, mas subordina orçamento e estoque e exige mais leitura antes da ação principal. |

A hierarquia de enquadramento das referências criativas orienta o uso de escala e da mídia na composição. Imagens, marcas, elementos e código das referências ficam fora do site.

## Regras visuais

A escala usa DM Serif Display em títulos e Inter em corpo e controles. A assinatura tem duas linhas, com segunda ênfase em itálico. O corpo da abertura é curto e o selo fica junto à ação secundária para conhecer o app. O filme vertical repousa em um nicho assimétrico inspirado pela geometria do símbolo. A linha inferior alinha a base da mídia aos controles. O corpo de leitura usa contraste de petróleo sobre gelo no claro e tipografia de gelo sobre petróleo no escuro. Mineral é usado nas superfícies e coral marca ênfases, estados e foco. O lockup original é escolhido por `picture`, disponível antes do CSS, e acompanha o tema manual.

Os níveis de título da home usam aproximadamente 42–122 px, 36–76 px e 25–55 px em escala fluida. Corpo de 15–20 px. A largura máxima do grid é 82 rem, com margens fluidas. A abertura e a demonstração empilham nas telas até 46 rem, preservando áreas laterais para comandos ou texto. A composição a 320 px tem variantes próprias de largura e texto a 200% pode quebrar sem rolagem horizontal. As páginas institucionais preservam a hierarquia documental e os sumários da V3. Interação usa foco exposto, estados com forma e texto, alvos de 44 px ou maiores onde cabem e transições curtas quando o movimento é permitido.

## Mídia, demonstração e distribuição

A demonstração alterna quatro estados em uma área com altura estável. Os controles nomeiam as telas, setas de teclado funcionam junto aos seletores, a mudança é anunciada por uma região de status e o foco permanece no controle. Não há rotação automática. A primeira tela carrega com a página e as seguintes são montadas ao serem selecionadas. Sem JavaScript, as telas ficam disponíveis em sequência. As três capturas fornecidas foram redimensionadas para WebP, mantendo todos os pixels visuais da interface em seus limites; a apresentação financeira usa um recorte do filme fornecido, identificado na tela. Nenhum valor do app foi redesenhado.

O filme conserva 9:16 e usa um cartaz derivado do próprio filme. O MP4 original e o cartaz original permanecem preservados. O arquivo de exibição corta a chamada final de download e termina com fade. Reprodução automática é silenciosa no desktop quando o navegador permite. Movimento reduzido, economia de dados e toque antecipam a interação manual. Som exige gesto. O quadro pode ser mantido após falha, com nova tentativa. Créditos e alternativa textual são acessíveis.

O selo oficial pt-BR fica sem ação enquanto a URL verdadeira não existe. As artes do Google Play preservam cor, orientação, proporção e margem interna. O lançamento depende da verificação da ficha correspondente ao CASA. Sem framework, analytics, imagens de banco, instalação de runtime, assets proprietários de referências ou mudanças de domínio/backend. HTML, CSS e JS são estáticos, com URLs de CSS/JS assinadas pelo conteúdo.

Revisão artística, identidade do responsável, ficha Google Play e homologação do AAB/Firebase cabem ao proprietário do CASA. Código, capturas, testes e reversão estão descritos no relatório de QA.
