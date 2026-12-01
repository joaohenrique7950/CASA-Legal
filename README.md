# CASA Legal & Support

Site estático de apresentação e dos documentos institucionais do CASA, em português do Brasil.

- [Decisões aprovadas](docs/DECISOES_CASA_LEGAL_2026-12-01.md)
- [Contrato visual V4](docs/v4/DESIGN_CONTRACT.md)
- [Vídeo e créditos](docs/VIDEO_E_CREDITOS.md)
- [Relatório de QA e evidências V4](docs/v4/QA_REPORT.md)

```sh
node scripts/version-assets.mjs --check
node scripts/check-site.mjs
node scripts/preview.mjs
```

O servidor de preview usa a porta 3000 ou o valor de `PORT`, com o site no caminho `/CASA-Legal/`. Ao editar CSS ou JS, execute `node scripts/version-assets.mjs` para atualizar as referências de cache. A orientação de teste em navegador e homologação está no relatório de QA.
