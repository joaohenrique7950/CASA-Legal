# Direção de arte CASA V4.2

Base: V4 em `3466677345ff581fb5d1aa7f2005baafacd0cf89`, fonte ativa do GitHub Pages durante a rodada. A captura comparativa usa o checkout dessa revisão. As imagens do kit foram usadas como referência de diagnóstico. [Baseline](../evidence/v4-2/antes/)

## Escolha de composição

| Estudo | Decisão |
| --- | --- |
| A · Página editorial, aparelho de um lado e texto do outro | A leitura era clara, mas a composição repetia a divisão da V4 e deixava os controles fora da narrativa. |
| B · Aparelho fixo atrás do texto sobreposto | A mídia ganhava escala, mas perdia leitura e exigia sobreposição no celular. |
| C · Nicho de quatro capítulos | Escolhido pelo vínculo com o símbolo Nicho e pela leitura em três planos. O índice acompanha o aparelho na mesma peça. Cada capítulo tem uma anotação curta sobre uma função realmente visível na tela. |

[Três estudos renderizados](../evidence/v4-2/prova/conceitos.png)

A seção inteira foi recomposta em `index.html` e `assets/home.css`. Em desktop, o aparelho ocupa o centro do palco, com índice vertical e setas na mesma coluna. No celular, o índice vira uma faixa de quatro etapas dentro do palco, o aparelho ancora a leitura e o contador fica junto às setas. O 01–04 serve para localização na sequência. A moldura tem dimensões fixas entre estados, preserva pixels e proporções da interface e aproveita as barras que já existem nas capturas. A fase de carregamento mantém o quadro anterior até o próximo ser decodificado.

A linguagem vem dos tokens Nicho 3.0 consultados em leitura e do uso editorial de escala e enquadramento na referência MyTech Upgrade. A composição, a textura e os controles são originais. Nenhuma imagem ou interface de referência foi incorporada.

## Refinamentos executados

**Rodada 1.** A [primeira prova mobile](../evidence/v4-2/prova/showcase-inicio-390-light.jpg) mostrou trama diagonal dominante. O [Orçamento desktop](../evidence/v4-2/prova/showcase-orcamento-1440-dark.jpg) deixava faixas largas acima e abaixo da imagem. Troquei a trama por grão raster estático, local, e usei a captura completa de Orçamento existente no repositório. O recorte com valores do filme passou a ser um detalhe ampliável por escolha da pessoa. Na [rodada 1 desktop](../evidence/v4-2/ciclo-1/showcase-inicio-1440-light.jpg), setas e contador passaram a fechar a coluna do índice.

**Rodada 2.** O [A/B mobile](../evidence/v4-2/ciclo-1/showcase-orcamento-390-light.jpg) comparado ao [fundo liso](../evidence/v4-2/ciclo-1/textura-sem-390.jpg) mostrou grão ainda evidente. Reduzi a opacidade dos pixels para no máximo 4/255. A linha de cada anotação virou uma margem coral, e o texto foi encurtado para caber junto ao aparelho. A medição de 320 px mostrou salto de 56 px ao abrir Orçamento. Ajustei as frases desse capítulo, preservando seus dois links, e medi a geometria novamente. [Acabamento mobile](../evidence/v4-2/depois/showcase-orcamento-390-dark.jpg) · [Acabamento desktop](../evidence/v4-2/depois/showcase-compras-1440-light.jpg)

A abertura mantém a assinatura, o selo, o vídeo e os controles. A plataforma horizontal foi retirada e o nicho passou a envolver a base do quadro. O enquadramento de vídeo continua 9:16.

## Sete passagens Anti-Slop

| Passagem | Problema observado | Reparo e trade-off |
| --- | --- | --- |
| Propósito | Na V4 os quatro botões eram uma barra acima de quatro slides. [Antes](../evidence/v4-2/antes/showcase-inicio-390-light.jpg) | Etapas, observação, tela, contador e setas compartilham o mesmo palco. O contador é discreto e a mudança é anunciada. |
| Marca | A chapa reta da V4 podia acompanhar qualquer produto. [Antes](../evidence/v4-2/antes/showcase-compras-1440-light.jpg) | O aparelho repousa num nicho em dois planos que retoma a silhueta da marca. Gelo e mineral no claro, petróleo no escuro. |
| Ritmo | Texto e aparelho repetiam o mesmo peso. A trama da primeira prova criava ruído. [Prova](../evidence/v4-2/prova/showcase-inicio-390-light.jpg) | Abertura serifada, índice utilitário e notas compactas. Grão quase imperceptível fora do palco. |
| Anatomia | O recorte financeiro não ocupava o mesmo aparelho. [Prova](../evidence/v4-2/prova/showcase-orcamento-1440-dark.jpg) | Quatro imagens em um gabarito. As barras de sistema que existem nos arquivos permanecem nas imagens. O exemplo gráfico fica ampliável. |
| Movimento | Mostrar a nova tela antes do carregamento poderia esvaziar o quadro. | A troca espera a decodificação e usa entrada de 230 ms. O quadro anterior permanece disponível em rede lenta. Movimento reduzido elimina a animação. |
| Acessibilidade | Em tela estreita, a dupla ação de Orçamento empurrava a altura do conjunto. | Texto ajustado para 320 px e verificação geométrica das quatro telas. Índice com estado visual e ARIA, setas e foco estável, alternativa em lista sem JS. |
| Fidelidade | Os valores preenchidos vinham de um quadro do filme, enquanto a captura completa de teste mostra a primeira utilização. | A captura completa documenta o fluxo real. O detalhe mensal mantém os números originais do filme e é apresentado como dado de exemplo. A captura completa foi conferida contra a evidência Android no GitHub; o ambiente não tinha emulador Android. |

Para revisão artística, compare primeiro as pranchas da seção inteira em [390 px](../evidence/v4-2/comparativos/showcase-390-light.jpg) e [1440 px](../evidence/v4-2/comparativos/showcase-1440-dark.jpg). Depois percorra Compras e Orçamento no preview, observando se o olhar segue do índice para o aparelho e se a moldura fica no lugar durante a mudança.
