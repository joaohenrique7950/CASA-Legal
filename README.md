# CASA Legal & Support

Site estático de apresentação e dos documentos institucionais do CASA, em português do Brasil.

A revisão V4.3 de 29/12/2026 retira a assistente das minutas e da apresentação. A captura de Início, o filme e seus pôsteres ficam arquivados fora da página. Os relatórios da V4.2 registram a versão anterior. A homologação depende da conferência do aplicativo.

- [Decisões atualizadas](docs/legal/DECISOES_AQ23_AQ42.md)
- [Decisões aprovadas](docs/DECISOES_CASA_LEGAL_2026-12-01.md)
- [Direção de arte V4.2](docs/v4-2/ART_DIRECTION.md)
- [Vídeo e créditos](docs/VIDEO_E_CREDITOS.md)
- [QA e evidências V4.2](docs/v4-2/QA_REPORT.md)

```sh
node scripts/version-assets.mjs --check
node scripts/check-site.mjs
node scripts/preview.mjs
```

O servidor de preview usa a porta 3000 ou o valor de `PORT`, com o site no caminho `/CASA-Legal/`. Ao editar CSS ou JS, execute `node scripts/version-assets.mjs` para atualizar as referências de cache. A orientação de teste em navegador e homologação está no relatório de QA.
