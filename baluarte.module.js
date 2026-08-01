/**
 * Entrada única do domínio — contrato v1.0.0.
 *
 * O orquestrador do Nexus não lê mais nada deste repositório além deste
 * arquivo. Tudo que o domínio publica (rotas, eventos, dependências) passa
 * por aqui — é o que impede a unificação de virar dependência invisível.
 *
 * Especificação: docs/NEXUS-CONTRATO.md no Projeto-Baluarte.
 */

export default {
  nome: 'audio',
  versao: '0.1.0',
  contrato: '1.0.0',
  natureza: 'paginas',

  /* Vazio de propósito: nada foi extraído ainda. Declarar rota cujo load
   * aponta pra arquivo inexistente seria o orquestrador prometendo tela
   * que quebra ao abrir. Cada entrada chega junto com a página dela. */
  rotas: [],

  /* O que VAI ser publicado. Existe pra que o mapa do Nexus e este
   * repositório não contem histórias diferentes enquanto o domínio
   * está vazio. */
  planejado: [
    { path: '/fft', titulo: 'FFT', peso: 'leve', origem: 'src/pages/fft.js' },
    { path: '/radio', titulo: 'Rádio', peso: 'leve', origem: 'src/pages/radio.js' },
    { path: '/musicas', titulo: 'Músicas', peso: 'leve', origem: 'src/pages/musicas.js' },
  ],

  /* Declarar é obrigatório: evento não declarado é acoplamento escondido. */
  eventos: {
    emite: [],
    escuta: [],
  },

  precisa: ['baluarte-core', 'baluarte-shell', 'baluarte-data'],

  /** Sobe quando o módulo entra. `ctx` traz router, bus, appState, storage. */
  async iniciar(_ctx) {},

  /** Desmonta: solte listener, timer e worker. O que sobra vaza entre rotas. */
  async parar() {},
};
