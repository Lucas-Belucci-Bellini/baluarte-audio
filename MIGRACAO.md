# Inventário de migração — baluarte-audio

> Gerado em 2026-08-01 a partir de `Lucas-Belucci-Bellini/Projeto-Baluarte`.
> **14 arquivos** em 14 grupos.

Esta lista não é um chute: cada padrão abaixo foi expandido contra a árvore real do
monólito por `gerar-nexus.py` (em `baluarte-docs`), que aborta se um padrão não casar
com nada. Se um arquivo sumiu do monólito, a próxima geração falha em vez de mentir.

O que a lista **não** garante: que o recorte por domínio esteja perfeito. Alguns
arquivos servem a dois domínios e a fronteira final só aparece quando a extração
acontecer de verdade. Divergiu? Corrija na tabela do gerador, não à mão aqui.

## Ordem de trabalho

1. Extrair os arquivos abaixo do monólito preservando o histórico (`git filter-repo`
   ou `git subtree`), não copiar e colar.
2. Ajustar os imports que atravessam a fronteira do domínio — cada um deles é uma
   dependência que precisa aparecer no `contrato.json`.
3. Fazer o domínio rodar isolado.
4. Registrar no orquestrador e validar no navegador.
5. Só então remover a cópia antiga do monólito.

## Arquivos mapeados

### `src/pages/musicas.js`

- `src/pages/musicas.js`

### `src/pages/radio.js`

- `src/pages/radio.js`

### `src/pages/fft.js`

- `src/pages/fft.js`

### `src/utils/fft-engine.js`

- `src/utils/fft-engine.js`

### `src/utils/radio-api.js`

- `src/utils/radio-api.js`

### `src/utils/offline-audio.js`

- `src/utils/offline-audio.js`

### `src/data/musicas-proprias.js`

- `src/data/musicas-proprias.js`

### `src/data/musicas-yt.js`

- `src/data/musicas-yt.js`

### `src/data/soundcloud-tracks.js`

- `src/data/soundcloud-tracks.js`

### `scripts/classify-musicas.mjs`

- `scripts/classify-musicas.mjs`

### `scripts/gen-musicas-yt.mjs`

- `scripts/gen-musicas-yt.mjs`

### `src/styles/musicas.css`

- `src/styles/musicas.css`

### `src/styles/radio.css`

- `src/styles/radio.css`

### `src/styles/fft.css`

- `src/styles/fft.css`

## Dependências declaradas

- `baluarte-core`
- `baluarte-shell`

## Domínios que dependem deste

— nenhum
