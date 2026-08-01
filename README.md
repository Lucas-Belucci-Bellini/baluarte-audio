# baluarte-audio

Domínio do [Projeto Nexus Baluarte](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte).

**Responsabilidade:** Áudio: FFT, síntese, rádio e player de músicas.

**Estado:** `vazio` — nada foi extraído ainda. Enquanto este domínio não
estiver `estavel`, **a versão que vale é a do Projeto-Baluarte**.

---

## Rotas planejadas

Ainda não publicadas — `baluarte.module.js` declara `rotas: []` porque nada
foi extraído. Cada uma entra junto com a página, uma por vez.

| Rota | Página | Origem no monólito | Peso |
|---|---|---|---|
| `/fft` | FFT | `src/pages/fft.js` | leve |
| `/radio` | Rádio | `src/pages/radio.js` | leve |
| `/musicas` | Músicas | `src/pages/musicas.js` | leve |

> `peso: pesado` = só carrega no app desktop (`window.baluarte.native`);
> na web vira teaser "abre no app". Regra do mega-plano #238.

## O que vem do monólito

Arquivos que este domínio herda na extração:

- `src/pages/fft.js`
- `src/pages/radio.js`
- `src/pages/musicas.js`
- `src/utils/fft-engine.js`
- `src/utils/offline-audio.js`
- `src/utils/radio-api.js`
- `src/data/musicas-proprias.js`
- `src/data/musicas-yt.js`
- `src/data/soundcloud-tracks.js`
- `src/data/albuns.js`

## Contrato

Implementa o **contrato v1.0.0**
([`docs/NEXUS-CONTRATO.md`](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/NEXUS-CONTRATO.md)).
Entrada única: [`baluarte.module.js`](baluarte.module.js) — o orquestrador não
lê mais nada daqui.

- **Precisa:** `baluarte-core`, `baluarte-shell`, `baluarte-data`
- **Não importa outro domínio direto.** Só o `core` e o contrato.

`npm run verificar` valida o manifesto contra o contrato — e roda no CI.

## Rodar

```bash
npm install
npm run verificar    # o manifesto bate com o contrato?
```

## Nota

O `/radio` e o `/fft` abrem captura de áudio. O que for aberto em `iniciar()`
precisa ser solto em `parar()` — faixa de microfone que sobrevive à troca de
rota vaza entre telas.

## Regras herdadas

- **JS puro (ES2022)**, sem TypeScript e sem framework. Vite só empacota.
- **Tokens primeiro:** nada de hex ou px solto — sempre `variables.css`.
- **Por feature:** branch própria → commit → PR draft → merge com CI verde.
- **Validar no navegador**, não só no build.
- **Número sem fonte não entra.** O que não foi medido aparece como ausente,
  nunca como zero.
