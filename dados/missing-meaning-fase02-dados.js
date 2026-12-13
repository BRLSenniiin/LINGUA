// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 02 "Alimentos e bebidas" — DADOS
//
// Esta fase NÃO recadastra objetos. Ela usa os objetos da Fase 1
// (dados/missing-meaning-jogo01-dados.js), citando cada um pelo campo "en"
// (a palavra em inglês, que é única). Aqui ficam só:
//   1) MMJ_F2_COMIDAS  = alimentos e bebidas novos (palavra, imagem, tradução)
//   2) MMJ_F2_FRASES   = as situações em português com 2 espaços vazios
//
// Como é uma frase (MMJ_F2_FRASES):
//   id    = identificador único da frase
//   cat   = categoria (só organização)
//   dif   = dificuldade 1, 2 ou 3 (a partida mostra as fáceis primeiro)
//   texto = a frase em português. Cada "{}" é um espaço vazio, na ordem em que aparecem.
//   resp  = as 2 respostas, na MESMA ordem dos "{}". Uma é objeto da Fase 1 e a outra
//           é alimento/bebida da Fase 2 (em qualquer ordem).
//   dist  = alternativas ERRADAS candidatas. A partida sorteia 7 delas e embaralha tudo
//           (2 certas + 7 erradas = 9 alternativas). Só coloque aqui palavras que NÃO
//           servem para a frase, para nunca haver duas respostas possíveis.
// Regras da frase: tudo em português; o contexto precisa permitir uma única resposta.
// ═══════════════════════════════════════════════════════════════════

const MMJ_F2_COMIDAS = [
  { en: 'bread', emoji: '🍞', pt: 'pão' },
  { en: 'tea', emoji: '🍵', pt: 'chá' },
  { en: 'milk', emoji: '🥛', pt: 'leite' },
  { en: 'soup', emoji: '🍲', pt: 'sopa' },
  { en: 'ice cream', emoji: '🍦', pt: 'sorvete' },
  { en: 'cheese', emoji: '🧀', pt: 'queijo' },
  { en: 'pizza', emoji: '🍕', pt: 'pizza' },
  { en: 'sandwich', emoji: '🥪', pt: 'sanduíche' },
  { en: 'cake', emoji: '🍰', pt: 'bolo' },
  { en: 'juice', emoji: '🧃', pt: 'suco' },
  { en: 'apple', emoji: '🍎', pt: 'maçã' },
  { en: 'egg', emoji: '🥚', pt: 'ovo' },
  { en: 'chocolate', emoji: '🍫', pt: 'chocolate' },
  { en: 'rice', emoji: '🍚', pt: 'arroz' },
  { en: 'water', emoji: '💧', pt: 'água' },
  { en: 'banana', emoji: '🍌', pt: 'banana' },
  { en: 'burger', emoji: '🍔', pt: 'hambúrguer' },
  { en: 'honey', emoji: '🍯', pt: 'mel' },
  { en: 'carrot', emoji: '🥕', pt: 'cenoura' },
  { en: 'potato', emoji: '🥔', pt: 'batata' },
  { en: 'strawberry', emoji: '🍓', pt: 'morango' },
  { en: 'cookie', emoji: '🍪', pt: 'biscoito' },
  { en: 'popcorn', emoji: '🍿', pt: 'pipoca' },
  { en: 'orange', emoji: '🍊', pt: 'laranja' },
];

const MMJ_F2_FRASES = [
  {
    id: 's01', cat: 'Café da manhã', dif: 2,
    texto: 'Para o café da manhã, passei manteiga em duas fatias de {} e coloquei tudo num {} raso e redondo.',
    resp: ['bread', 'plate'],
    dist: ['milk', 'juice', 'tea', 'egg', 'chair', 'book', 'cup', 'backpack', 'key'],
  },
  {
    id: 's02', cat: 'Dia frio', dif: 2,
    texto: 'Estava muito frio, então servi uma {} de {} bem quente, feito com folhas e água fervendo.',
    resp: ['cup', 'tea'],
    dist: ['plate', 'backpack', 'key', 'book', 'chair', 'apple', 'bread', 'cheese', 'sandwich'],
  },
  {
    id: 's03', cat: 'Antes de dormir', dif: 1,
    texto: 'Antes de dormir, bebi um {} cheio de {} gelado, branco, que vem da vaca.',
    resp: ['glass', 'milk'],
    dist: ['plate', 'spoon', 'chair', 'key', 'juice', 'water', 'apple', 'bread', 'book'],
  },
  {
    id: 's04', cat: 'Almoço em casa', dif: 2,
    texto: 'Num dia de chuva, minha avó me serviu numa {} funda uma {} quente de legumes.',
    resp: ['bowl', 'soup'],
    dist: ['knife', 'key', 'sneaker', 'chair', 'book', 'bread', 'apple', 'cheese', 'banana'],
  },
  {
    id: 's05', cat: 'Sobremesa', dif: 1,
    texto: 'Peguei uma {} pequena para comer o {} gelado e cremoso que sobrou de sobremesa.',
    resp: ['spoon', 'ice cream'],
    dist: ['knife', 'scissors', 'key', 'book', 'chair', 'bread', 'apple', 'egg', 'rice'],
  },
  {
    id: 's06', cat: 'Cozinha', dif: 2,
    texto: 'Cortei com uma {} afiada o {} que derrete na pizza e é feito de leite.',
    resp: ['knife', 'cheese'],
    dist: ['key', 'book', 'backpack', 'chair', 'bread', 'egg', 'apple', 'rice', 'cup'],
  },
  {
    id: 's07', cat: 'Pedido em casa', dif: 2,
    texto: 'Pedi uma {} pelo aplicativo e ela chegou quentinha, dentro de uma {} de papelão.',
    resp: ['pizza', 'box'],
    dist: ['backpack', 'bucket', 'plate', 'key', 'chair', 'cake', 'banana', 'book', 'gift'],
  },
  {
    id: 's08', cat: 'Escola', dif: 2,
    texto: 'Antes de ir para a escola, coloquei na minha {} um {} de queijo e presunto, embrulhado em papel.',
    resp: ['backpack', 'sandwich'],
    dist: ['bucket', 'gift', 'sneaker', 'book', 'chair', 'cup', 'apple', 'egg', 'rice'],
  },
  {
    id: 's09', cat: 'Festa', dif: 2,
    texto: 'Enchi um {} para a festa de aniversário e depois comi uma fatia de {} com velas e recheio de chocolate.',
    resp: ['balloon', 'cake'],
    dist: ['key', 'chair', 'book', 'bucket', 'pizza', 'cheese', 'apple', 'bread', 'spoon'],
  },
  {
    id: 's10', cat: 'Café da manhã', dif: 1,
    texto: 'Espremi duas laranjas e servi o {} num {} transparente de vidro.',
    resp: ['juice', 'glass'],
    dist: ['milk', 'water', 'tea', 'plate', 'bucket', 'backpack', 'key', 'book', 'bread'],
  },
  {
    id: 's11', cat: 'Feira', dif: 2,
    texto: 'Descasquei com uma {} pequena e afiada a {} vermelha que comprei na feira.',
    resp: ['knife', 'apple'],
    dist: ['key', 'book', 'chair', 'bucket', 'hammer', 'banana', 'egg', 'cheese', 'bread'],
  },
  {
    id: 's12', cat: 'Cozinha', dif: 2,
    texto: 'Quebrei um {} dentro de uma {} grande e bati bem para fazer a massa do bolo.',
    resp: ['egg', 'bowl'],
    dist: ['milk', 'bread', 'apple', 'cheese', 'key', 'chair', 'book', 'backpack', 'candle'],
  },
  {
    id: 's13', cat: 'Festa', dif: 3,
    texto: 'Cantamos parabéns e apaguei a {} que estava em cima do {} de chocolate.',
    resp: ['candle', 'cake'],
    dist: ['key', 'chair', 'book', 'bread', 'cheese', 'apple', 'ball', 'bell', 'egg'],
  },
  {
    id: 's14', cat: 'Depois do doce', dif: 2,
    texto: 'Depois de comer uma barra de {}, escovei os dentes com a minha {} de cerdas macias.',
    resp: ['chocolate', 'toothbrush'],
    dist: ['apple', 'milk', 'egg', 'banana', 'rice', 'key', 'chair', 'scissors', 'mirror'],
  },
  {
    id: 's15', cat: 'Cozinha', dif: 3,
    texto: 'Coloquei o {} na água fervendo e olhei no {} da parede: precisava esperar dez minutos.',
    resp: ['egg', 'clock'],
    dist: ['watch', 'bell', 'mirror', 'window', 'door', 'apple', 'cheese', 'bread', 'book'],
  },
  {
    id: 's16', cat: 'Noite em casa', dif: 2,
    texto: 'Assisti a um filme no meu {} enquanto comia um pedaço de {} de calabresa.',
    resp: ['laptop', 'pizza'],
    dist: ['chair', 'bed', 'mirror', 'window', 'book', 'key', 'cheese', 'bread', 'apple'],
  },
  {
    id: 's17', cat: 'Almoço em casa', dif: 1,
    texto: 'Sentei na {} da cozinha e comi um prato de {} com feijão.',
    resp: ['chair', 'rice'],
    dist: ['bed', 'door', 'key', 'book', 'bread', 'apple', 'milk', 'cheese', 'banana'],
  },
  {
    id: 's18', cat: 'Chegando em casa', dif: 1,
    texto: 'Cheguei em casa, abri a porta com a {} e fui direto beber {} gelada, que sai da torneira.',
    resp: ['key', 'water'],
    dist: ['lock', 'bell', 'ball', 'book', 'milk', 'juice', 'tea', 'chair', 'backpack'],
  },
  {
    id: 's19', cat: 'Parque', dif: 1,
    texto: 'Depois de chutar a {} no parque, comi uma {} comprida e amarela, que se descasca com os dedos.',
    resp: ['ball', 'banana'],
    dist: ['apple', 'egg', 'bread', 'cheese', 'key', 'chair', 'bell', 'balloon', 'book'],
  },
  {
    id: 's20', cat: 'Restaurante', dif: 2,
    texto: 'Coloquei os {} para ler o cardápio do restaurante e pedi um {} com batata frita.',
    resp: ['glasses', 'burger'],
    dist: ['watch', 'sneaker', 'headphones', 'pizza', 'soup', 'cake', 'key', 'chair', 'book'],
  },
  {
    id: 's21', cat: 'Antes de dormir', dif: 2,
    texto: 'Tomei uma colher de {} feito pelas abelhas e fui me deitar na {} para dormir.',
    resp: ['honey', 'bed'],
    dist: ['key', 'book', 'apple', 'milk', 'bread', 'cheese', 'egg', 'backpack', 'mirror'],
  },
];

// A Fase 2 entra na lista de fases do jogo.
MMJ_FASES.push({
  id: 'f02',
  numero: 2,
  titulo: 'Alimentos e bebidas',
  tipo: 'completar',
  desafios: 6, // frases por partida
  rotulo: '6 desafios por partida',
});

// Índice de TODAS as palavras (objetos da Fase 1 + alimentos da Fase 2), por "en".
// "tipo" diz de onde a palavra veio.
const MMJ_INDICE = {};
MMJ_FASES[0].pool.forEach((o) => { MMJ_INDICE[o.en] = { en: o.en, emoji: o.emoji, pt: o.pt, tipo: 'objeto' }; });
MMJ_F2_COMIDAS.forEach((o) => { MMJ_INDICE[o.en] = { en: o.en, emoji: o.emoji, pt: o.pt, tipo: 'comida' }; });
