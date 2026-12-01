# Vídeo promocional CASA — análise e integração pendente

**Arquivo analisado:** `VID-20261201-WA0009.mp4` (fornecido pelo proprietário na conversa de 01/12/2026).  
**Metadados observados:** 20,014667 s; 576 × 1024; 9:16; H.264 a 30 fps; áudio AAC estéreo a 48 kHz; 2.598.221 bytes.

## Leitura de conteúdo
- 0 s: chamada “Acabou o leite.”
- ~2,5 s: apresentação “Sua casa organizada.” e demonstração de tela Início.
- ~5–8 s: Estoque e lista de Compras.
- ~10 s: compra parcial (quantidade efetivamente comprada).
- ~12,5 s: consumo e orçamento.
- ~17,5 s: encerramento CASA com “Baixe agora” e selo Play.

A estética do vídeo é vertical, com moldura clara, planta/folhas e capturas de tela do produto. O visual do filme não equivale necessariamente ao brandkit Nicho 3.0 mais recente: a landing adota os SVGs e tokens oficiais atuais, exibindo o vídeo como peça editorial separada.

## Direitos autorais e créditos
Proprietário informou: **Música de Sascha Ende (ende.app), CC BY 4.0**. A fonte oficial divulga obras sob CC BY 4.0, incluindo uso comercial: https://ende.app/en/faq. 
Crédito público previsto: “Música de Sascha Ende (ende.app) — CC BY 4.0” e link para https://creativecommons.org/licenses/by/4.0/deed.pt_BR.
**Título da faixa não confirmado.** Nenhuma licença ou link de faixa deve ser inventado. O MP4 enviado não contém tags que identifiquem o título.

## Integração técnica
- O site inclui marcação HTML5 para `assets/video/casa-promo.mp4` com `muted`, `playsinline`, `loop`, `preload=metadata`.
- Enquanto o MP4 não estiver versionado, há um pôster editorial CSS honesto, não uma falsa captura.
- **Este arquivo MP4 ainda NÃO foi publicado no GitHub**: a integração GitHub disponível aceita escrita de conteúdo textual, não possui uma ação binária para importar um vídeo montado neste ambiente. NÃO chamar o vídeo de “integrado” antes de existir nesse caminho do repositório.
- Por padrão, autoplay silencioso apenas em desktop com preferência de movimento normal, após metadata, e sob permissão do navegador. Mobile deve tocar para reproduzir; reduzir movimento impede autoplay.
- A versão publicada só deve incluir o vídeo depois de aprovação humana do enquadramento e a eventual correção do “Baixe agora” presente no fim do filme, visto que a Play Store ainda não tem link disponível.
- Considerar poster WebP extraído de frame real, compressão e `preload` para performance.
- `assets/video/casa-promo.mp4` deve ter consentimento de distribuição do autor do vídeo e licença válida da trilha.
- Google Play: obter badge oficial quando houver link real; o CTA provisório da landing é texto **não clicável**, sem selo oficial copiado/recriado.

## Status / QA
- Código da landing gravado em branch, mas **sem testes de navegador, mobile, acessibilidade manual ou deploy**; esses gates continuam pendentes.
- A integração de recursos de rastreamento/analytics não está prevista; não instalar serviços de terceiros sem revisar a política.
- Não mesclar nem publicar sem revisão e autorização do proprietário.
