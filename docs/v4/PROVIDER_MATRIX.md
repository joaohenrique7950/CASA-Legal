# Ferramentas e proveniência

Inventário em 01/12/2026. O catálogo exposto na sessão não retornou as ferramentas nativas do VibeCoder Toolkit. A versão 0.1.1 está identificada no material do proprietário. O servidor MCP local e sua versão não puderam ser confirmados. As três referências empacotadas (PROVIDERS, QUALITY-GATES e DECISIONS) não foram acessíveis pelo leitor de skills. A referência fornecida no ZIP complementou a consulta.

| Habilidade, ferramenta ou provedor | Estado | Uso e evidência |
| --- | --- | --- |
| `vibecoder-orchestrator` | LIDA | Checkout do HEAD V3, comparação, três direções e contrato. [Contrato](DESIGN_CONTRACT.md) |
| `vibecoder-provider-actions` | LIDA | Inventário, análise de dependências e ativos oficiais. Esta matriz. |
| `vibecoder-anti-slop` | LIDA | Inspeção de provas e duas revisões renderizadas. [Auditoria](ANTI_SLOP_AUDIT.md) |
| `vibecoder-delivery` | LIDA | Branch isolada, portões de qualidade e descrição de PR. [QA](QA_REPORT.md) · [PR pronta](PR_DESCRIPTION.md) |
| `toolkit_*` e `toolkit_security_scan` | UNAVAILABLE | Sem servidor nativo na sessão. Verificações de integridade, CSP, links e dependências feitas com código, Git e navegador. |
| Watermelon, Kokonut e React Bits | UNAVAILABLE | Catálogos ausentes. HTML, CSS e JS nativos cobrem os componentes sem instalar React. |
| Anime.js e Motion Primitives | UNAVAILABLE | Ferramentas ausentes. Motion curto via CSS, gerenciamento do filme no DOM. |
| Impeccable, Awesome DESIGN.md e Vercel Guidelines | UNAVAILABLE | Ferramentas ausentes. Revisão manual, capturas e verificações locais documentadas. |
| DevTools MCP e Playwright MCP | UNAVAILABLE | As chamadas de QA foram pelo Playwright local. O protocolo CDP do Chromium simulou 4G e mediu os recursos carregados. |
| Lighthouse CI | NOT_RUN | Sem executável ou MCP neste ambiente. Não foram atribuídos scores Lighthouse. |
| Figma, ECharts, Bklit, Storybook e img2threejs | NOT_APPLICABLE | O fluxo usa provas renderizadas em HTML, capturas Android autênticas e CSS. |
| Playwright 1.62.1 (Apache-2.0) e Chromium 156 | EXECUTED | `node scripts/check-browser.cjs`. [Resultado](../evidence/pure-v4/resultados-browser.txt) |
| axe-core 4.10.3 (MPL-2.0) | EXECUTED | Auditoria WCAG no mesmo teste; biblioteca carregada apenas para QA. |
| Nu HTML Checker 26.11.28 (MIT) | EXECUTED | Validação local de HTML e CSS. |
| Git, GitHub CLI, FFmpeg 7.1.5 e ImageMagick | EXECUTED | Branch, hashes, origens, edição de exibição e pranchas. [QA](QA_REPORT.md) · [Mídia](../VIDEO_E_CREDITOS.md) |

## Referências e ativos do site

- Google Play Partner Marketing Hub, instruções sobre localização, tamanho e área livre. O diretório de downloads usou um catálogo dinâmico. Foi usado o PNG pt-BR byte a byte do domínio oficial Google Play, sem redesenho ou alteração. A arte tem de 46 a 48 px de altura no layout normal e margem de respiro ao redor. Seu estado de revisão mostra a indisponibilidade ao lado da marca. [Diretrizes](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/) · [PNG oficial](https://play.google.com/intl/en_us/badges/static/images/badges/pt-br_badge_web_generic.png)
- DM Serif Display e Inter, versões já presentes no projeto. Licença SIL OFL 1.1 junto aos arquivos. [Fontes](../../assets/fonts/)
- Imagens do proprietário, enquadramento descrito no manifesto de mídia. Base privada do app lida seletivamente no commit `bcb885662aff10f35ad87566aa5d93dea7771dd4` para confirmar os fluxos de compra parcial, saldo confirmado e orçamento. Os valores e telas apresentados são exemplos. O identificador do projeto de app consultado é `com.casa.app`; titular, AAB final e ficha precisam de validação para publicação. [Mídia e créditos](../VIDEO_E_CREDITOS.md)
- MyTech Upgrade, imagem editorial consultada para relação entre escala tipográfica, conteúdo de mídia e composição cinematográfica. A referência permaneceu fora do repositório. [Awwwards](https://www.awwwards.com/sites/mytech-upgrade)
- A URL Dribbble retornou HTTP 202 sem corpo em duas tentativas. Referência direta sem evidência visual e nenhum ativo importado. [Dribbble](https://dribbble.com/shots/17827282-THE-NORTH-FACE-Hero-Header-Concept-Outdoor-Clothes-Shop)
