// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 "Encontre o significado" — DADOS
//
// Aqui ficam só os OBJETOS de cada fase. O funcionamento está em
// js/missing-meaning-jogo01.js.
//
// Como acrescentar uma fase nova: crie outro item em MMJ_FASES com o seu
// "pool" (lista de objetos). Como acrescentar um objeto numa fase que já
// existe: acrescente uma linha no pool dela. Cada objeto tem:
//   en    = a palavra em inglês (aparece em maiúsculas na tela)
//   emoji = a imagem (um emoji que represente UM objeto só, sem ambiguidade)
//   pt    = a tradução EXATA do objeto da imagem; aparece embaixo do nome em inglês quando o jogador acerta e no resultado final
// Cada partida sorteia 10 objetos do pool. O pool precisa ter 10 ou mais.
// ═══════════════════════════════════════════════════════════════════

const MMJ_FASES = [
  {
    id: 'f01',
    numero: 1,
    titulo: 'Objetos e coisas',
    pares: 10,
    pool: [
      { en: 'book', emoji: '📕', pt: 'livro' },
      { en: 'chair', emoji: '🪑', pt: 'cadeira' },
      { en: 'phone', emoji: '📱', pt: 'celular' },
      { en: 'key', emoji: '🔑', pt: 'chave' },
      { en: 'clock', emoji: '🕒', pt: 'relógio de parede' },
      { en: 'backpack', emoji: '🎒', pt: 'mochila' },
      { en: 'cup', emoji: '☕', pt: 'xícara' },
      { en: 'bulb', emoji: '💡', pt: 'lâmpada' },
      { en: 'pencil', emoji: '✏️', pt: 'lápis' },
      { en: 'camera', emoji: '📷', pt: 'câmera' },
      { en: 'umbrella', emoji: '☂️', pt: 'guarda-chuva' },
      { en: 'scissors', emoji: '✂️', pt: 'tesoura' },
      { en: 'glasses', emoji: '👓', pt: 'óculos' },
      { en: 'sneaker', emoji: '👟', pt: 'tênis' },
      { en: 'watch', emoji: '⌚', pt: 'relógio de pulso' },
      { en: 'bed', emoji: '🛏️', pt: 'cama' },
      { en: 'door', emoji: '🚪', pt: 'porta' },
      { en: 'window', emoji: '🪟', pt: 'janela' },
      { en: 'ball', emoji: '⚽', pt: 'bola' },
      { en: 'guitar', emoji: '🎸', pt: 'guitarra' },
      { en: 'envelope', emoji: '✉️', pt: 'envelope' },
      { en: 'bell', emoji: '🔔', pt: 'sino' },
      { en: 'candle', emoji: '🕯️', pt: 'vela' },
      { en: 'mirror', emoji: '🪞', pt: 'espelho' },
      { en: 'toothbrush', emoji: '🪥', pt: 'escova de dentes' },
      { en: 'spoon', emoji: '🥄', pt: 'colher' },
      { en: 'knife', emoji: '🔪', pt: 'faca' },
      { en: 'laptop', emoji: '💻', pt: 'notebook' },
      { en: 'headphones', emoji: '🎧', pt: 'fones de ouvido' },
      { en: 'ring', emoji: '💍', pt: 'anel' },
      { en: 'lock', emoji: '🔒', pt: 'cadeado' },
      { en: 'hammer', emoji: '🔨', pt: 'martelo' },
      { en: 'broom', emoji: '🧹', pt: 'vassoura' },
      { en: 'bucket', emoji: '🪣', pt: 'balde' },
      { en: 'box', emoji: '📦', pt: 'caixa' },
      { en: 'balloon', emoji: '🎈', pt: 'balão' },
      { en: 'gift', emoji: '🎁', pt: 'presente' },
      { en: 'flag', emoji: '🚩', pt: 'bandeira' },
      // Objetos usados nas frases da Fase 02 (alimentos e bebidas):
      { en: 'plate', emoji: '🍽️', pt: 'prato' },
      { en: 'glass', emoji: '🥃', pt: 'copo' },
      { en: 'bowl', emoji: '🥣', pt: 'tigela' },
    ],
  },
];
