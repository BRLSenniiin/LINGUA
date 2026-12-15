// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 03 "Construa a interação" — DADOS
//
// REGRA DA FASE: ela NÃO recadastra objetos nem alimentos. Os objetos vêm da Fase 1 e os
// alimentos/bebidas da Fase 2, citados pelo campo "en" (a palavra em inglês, única) e lidos
// no índice MMJ_INDICE (dados/missing-meaning-fase02-dados.js). Só são novos aqui:
//   1) MMJ_F3_EXTRAS    = 4 itens que as cenas precisam e que ainda não existiam
//                         (fork, bag, basket, butter). Entram no MMJ_INDICE, sem duplicar nada.
//   2) MMJ_F3_PESSOAS   = banco de pessoas (novo vocabulário)
//   3) MMJ_F3_VERBOS    = banco de ações, com a "lição" de cada verbo
//   4) MMJ_F3_CENAS     = banco de situações. Cada cena é uma ficha com pessoas, objetos,
//                         alimentos, ações, interações (quem faz o quê com quem) e desafios.
//
// IMAGEM: a tela mostra um AVISO ("imagem a inserir") com o ID da cena, o nome do arquivo e a
// descrição do que deve ser ilustrado. Quando o arquivo existir na pasta indicada em "arquivo"
// (ex.: img/missing-meaning/SC001.webp), a ilustração aparece sozinha no lugar do aviso.
// O campo "desenho" (cena montada com emojis) fica guardado, mas desligado: para religar,
// mude MMJ3_DESENHAR_EMOJIS para true em js/missing-meaning-fase03.js.
//
// Como é uma cena (MMJ_F3_CENAS):
//   id, titulo, local, nivel (1 a 4), fundo (cor do cenário)
//   pessoas / objetos / alimentos : o que APARECE na cena (ids "en")
//   pessoasDist / itensDist       : o que NÃO aparece (alternativas erradas das etapas 1 e 2)
//   verbos                        : verbos da cena (lição da etapa 3)
//   interacoes                    : quem faz o quê. "en" é a frase certa; "alt" são outras
//                                   formas igualmente certas; "pt" é a tradução;
//                                   "dist" são palavras a mais que atrapalham na etapa 4
//   perguntas                     : 3 perguntas da etapa 3 (tipo: pessoa | item | verbo)
//   construir                     : quais interações viram desafio na etapa 4
//   desenho                       : lista de peças do desenho {e: emoji, x, y: posição em %,
//                                   s: tamanho, a: animação opcional} + "mesa"/"toalha"
// ═══════════════════════════════════════════════════════════════════

const MMJ_F3_EXTRAS = [
  { en: 'fork', emoji: '🍴', pt: 'garfo', tipo: 'objeto' },
  { en: 'bag', emoji: '🛍️', pt: 'sacola', tipo: 'objeto' },
  { en: 'basket', emoji: '🧺', pt: 'cesta', tipo: 'objeto' },
  { en: 'butter', emoji: '🧈', pt: 'manteiga', tipo: 'comida' },
];

const MMJ_F3_PESSOAS = [
  { en: 'mother', emoji: '👩', pt: 'mãe' },
  { en: 'father', emoji: '👨', pt: 'pai' },
  { en: 'son', emoji: '👦', pt: 'filho' },
  { en: 'daughter', emoji: '👧', pt: 'filha' },
  { en: 'friend', emoji: '🧑', pt: 'amigo(a)' },
  { en: 'teacher', emoji: '🧑‍🏫', pt: 'professor(a)' },
  { en: 'boy', emoji: '👦', pt: 'menino' },
  { en: 'girl', emoji: '👧', pt: 'menina' },
  { en: 'man', emoji: '👨', pt: 'homem' },
  { en: 'woman', emoji: '👩', pt: 'mulher' },
  { en: 'waiter', emoji: '🤵', pt: 'garçom / atendente' },
  { en: 'customer', emoji: '🙋‍♀️', pt: 'cliente' },
];

// "molde" mostra a estrutura; "usos" mostram o verbo dentro de frases reais.
// partes: [texto, papel]  papel = s (quem faz), v (a ação), o (o que), p (a quem)
const MMJ_F3_VERBOS = [
  {
    en: 'give', s3: 'gives', pt: 'dar, entregar', emoji: '🎁',
    dica: 'Quem dá é o sujeito. Depois do verbo vêm duas coisas: QUEM recebe e O QUE é dado. Há duas ordens possíveis, e as duas estão certas.',
    usos: [
      { partes: [['Mother', 's'], ['gives', 'v'], ['the son', 'p'], ['a plate', 'o']], pt: 'A mãe dá um prato ao filho.', regra: 'give + pessoa + coisa' },
      { partes: [['Mother', 's'], ['gives', 'v'], ['a plate', 'o'], ['to the son', 'p']], pt: 'A mãe dá um prato ao filho.', regra: 'give + coisa + TO + pessoa' },
    ],
  },
  {
    en: 'receive', s3: 'receives', pt: 'receber', emoji: '🤲',
    dica: 'É o contrário de give. O sujeito é quem RECEBE, e não quem entrega.',
    usos: [{ partes: [['The son', 's'], ['receives', 'v'], ['the plate', 'o']], pt: 'O filho recebe o prato.', regra: 'quem recebe + receive + o que' }],
  },
  {
    en: 'hold', s3: 'holds', pt: 'segurar', emoji: '✋',
    dica: 'A pessoa fica com a coisa nas mãos. Não quer dizer comer, beber nem dar.',
    usos: [{ partes: [['Father', 's'], ['holds', 'v'], ['the milk', 'o']], pt: 'O pai segura o leite.', regra: 'quem + hold + o que' }],
  },
  {
    en: 'offer', s3: 'offers', pt: 'oferecer', emoji: '🙌',
    dica: 'Oferecer é estender a coisa para a pessoa, antes de ela pegar. Funciona na mesma estrutura de give.',
    usos: [
      { partes: [['The boy', 's'], ['offers', 'v'], ['the girl', 'p'], ['a sandwich', 'o']], pt: 'O menino oferece um sanduíche à menina.', regra: 'offer + pessoa + coisa' },
      { partes: [['The boy', 's'], ['offers', 'v'], ['a sandwich', 'o'], ['to the girl', 'p']], pt: 'O menino oferece um sanduíche à menina.', regra: 'offer + coisa + TO + pessoa' },
    ],
  },
  {
    en: 'serve', s3: 'serves', pt: 'servir', emoji: '🍽️',
    dica: 'É o verbo de quem atende: coloca a comida ou a bebida diante do cliente. Segue a mesma estrutura de give.',
    usos: [
      { partes: [['The waiter', 's'], ['serves', 'v'], ['the customer', 'p'], ['a sandwich', 'o']], pt: 'O garçom serve um sanduíche à cliente.', regra: 'serve + pessoa + coisa' },
      { partes: [['The waiter', 's'], ['serves', 'v'], ['a sandwich', 'o'], ['to the customer', 'p']], pt: 'O garçom serve um sanduíche à cliente.', regra: 'serve + coisa + TO + pessoa' },
    ],
  },
  {
    en: 'cut', s3: 'cuts', pt: 'cortar', emoji: '🔪',
    dica: 'Usa-se uma faca (knife) para cortar um alimento. Atenção: no passado e no presente cut é igual, mas com he/she ele ganha -s: cuts.',
    usos: [{ partes: [['Father', 's'], ['cuts', 'v'], ['the carrot', 'o']], pt: 'O pai corta a cenoura.', regra: 'quem + cut + o que' }],
  },
  {
    en: 'take', s3: 'takes', pt: 'pegar, tirar', emoji: '🫳',
    dica: 'Pegar algo para si. Quando a coisa sai de dentro de um lugar, aparece FROM: take o pão DE DENTRO da sacola.',
    usos: [{ partes: [['The man', 's'], ['takes', 'v'], ['the bread', 'o'], ['from the bag', 'p']], pt: 'O homem tira o pão da sacola.', regra: 'quem + take + o que + FROM + onde' }],
  },
  {
    en: 'eat', s3: 'eats', pt: 'comer', emoji: '🍴',
    dica: 'Para alimentos sólidos. Para líquidos, use drink.',
    usos: [{ partes: [['The boy', 's'], ['eats', 'v'], ['the sandwich', 'o']], pt: 'O menino come o sanduíche.', regra: 'quem + eat + comida' }],
  },
  {
    en: 'drink', s3: 'drinks', pt: 'beber', emoji: '🥤',
    dica: 'Para líquidos: água, leite, suco, chá.',
    usos: [{ partes: [['The girl', 's'], ['drinks', 'v'], ['the juice', 'o']], pt: 'A menina bebe o suco.', regra: 'quem + drink + bebida' }],
  },
  {
    en: 'share', s3: 'shares', pt: 'compartilhar', emoji: '🤝',
    dica: 'Duas pessoas usam a mesma coisa, ou cada uma fica com uma parte.',
    usos: [{ partes: [['The friends', 's'], ['share', 'v'], ['the snack', 'o']], pt: 'Os amigos compartilham o lanche.', regra: 'quem + share + o que' }],
  },
  {
    en: 'help', s3: 'helps', pt: 'ajudar', emoji: '🆘',
    dica: 'Depois de help vem a pessoa ajudada: help + pessoa.',
    usos: [{ partes: [['The man', 's'], ['helps', 'v'], ['the woman', 'p']], pt: 'O homem ajuda a mulher.', regra: 'quem ajuda + help + quem é ajudado' }],
  },
  {
    en: 'put', s3: 'puts', pt: 'colocar, pôr', emoji: '📥',
    dica: 'Colocar algo em algum lugar: put + coisa + on/in + lugar.',
    usos: [{ partes: [['The man', 's'], ['puts', 'v'], ['the bread', 'o'], ['on the table', 'p']], pt: 'O homem coloca o pão sobre a mesa.', regra: 'quem + put + o que + ON + onde' }],
  },
];

const MMJ_F3_CENAS = [
  // ── 01 ── nível 2: duas pessoas e uma ação principal
  {
    id: 'SC001', titulo: 'Café da manhã em família', local: 'Cozinha', nivel: 2, fundo: 'cozinha',
    imagem: null, // se preencher com um caminho, ele passa a valer no lugar do arquivo abaixo
    arquivo: 'img/missing-meaning/SC001.webp', // onde colocar a ilustração (se existir, aparece sozinha)
    descricao: '<b>Cena:</b> cozinha de uma casa, de manhã, com luz de janela. No centro, uma mesa de madeira retangular, vista de frente.<br><b>Quem aparece (da esquerda para a direita):</b> (1) a MÃE, mulher adulta, EM PÉ ao lado esquerdo da mesa; (2) o FILHO, menino pequeno (uns 5 anos), SENTADO numa cadeira no centro, de frente para a mãe; (3) o PAI, homem adulto, SENTADO à direita da mesa. Só essas 3 pessoas.<br><b>O que cada um faz:</b> a mãe segura com as duas mãos um prato com 3 fatias de pão e o estende na direção do filho (o prato ainda está nas mãos dela). O filho está com os dois braços esticados e as mãos abertas, prestes a receber o prato. O pai segura um copo de leite cheio com uma das mãos, parado, sem beber e sem entregar a ninguém.<br><b>Sobre a mesa:</b> pratos, copos, colheres, pão, manteiga e uma jarra de leite, todos bem visíveis.<br><b>Não deve aparecer:</b> ninguém bebendo, ninguém comendo, nenhum texto.',
    pessoas: ['mother', 'father', 'son'],
    pessoasDist: ['teacher', 'friend', 'daughter'],
    objetos: ['plate', 'glass', 'spoon', 'chair'],
    alimentos: ['bread', 'butter', 'milk'],
    itensDist: ['apple', 'cup', 'knife', 'cheese'],
    verbos: ['give', 'receive', 'hold'],
    interacoes: {
      i1: { en: 'Mother gives the son a plate.', alt: ['Mother gives a plate to the son.'], pt: 'A mãe dá um prato ao filho.', v: 'give', dist: ['give', 'daughter', 'takes'] },
      i2: { en: 'Father holds the milk.', alt: [], pt: 'O pai segura o leite.', v: 'hold', dist: ['hold', 'glass', 'drinks'] },
    },
    construir: ['i1', 'i2'],
    perguntas: [
      { tipo: 'pessoa', pt: 'Quem está entregando o prato?', resp: 'mother', opts: ['mother', 'father', 'son', 'teacher'], exp: 'Mother é quem entrega: a mãe está de pé e estende o prato.' },
      { tipo: 'pessoa', pt: 'Quem está recebendo o prato?', resp: 'son', opts: ['son', 'mother', 'father', 'friend'], exp: 'The son recebe o prato: ele estende as mãos para pegá-lo.' },
      { tipo: 'verbo', pt: 'Qual verbo descreve o que o pai faz com o leite?', resp: 'hold', opts: ['hold', 'drink', 'give', 'share'], exp: 'Hold = segurar. Ele só está com o copo na mão, não está bebendo nem dando a ninguém.' },
    ],
    desenho: [
      { t: 'mesa', x: 56, y: 76, w: 62, h: 7 },
      { e: '👩', x: 17, y: 46, s: 15, a: 'balancar' },
      { e: '🍽️', x: 33, y: 55, s: 8 }, { e: '🍞', x: 33, y: 49, s: 5 },
      { e: '➡️', x: 40, y: 47, s: 6, a: 'seta' },
      { e: '🪑', x: 58, y: 66, s: 11 }, { e: '👦', x: 58, y: 56, s: 11 },
      { e: '🥄', x: 46, y: 70, s: 5 }, { e: '🧈', x: 52, y: 70, s: 5 }, { e: '🥃', x: 72, y: 70, s: 6 },
      { e: '👨', x: 84, y: 46, s: 15, a: 'balancar' }, { e: '🥛', x: 76, y: 56, s: 7 },
    ],
  },
  // ── 02 ── nível 3: duas pessoas, trocas nos dois sentidos
  {
    id: 'SC002', titulo: 'Amigos compartilhando um lanche', local: 'Parque', nivel: 3, fundo: 'parque',
    imagem: null, // se preencher com um caminho, ele passa a valer no lugar do arquivo abaixo
    arquivo: 'img/missing-meaning/SC002.webp', // onde colocar a ilustração (se existir, aparece sozinha)
    descricao: '<b>Cena:</b> parque num dia de sol, com grama e uma árvore ao fundo. Uma toalha de piquenique xadrez estendida no chão, no centro da imagem.<br><b>Quem aparece:</b> dois amigos sentados na toalha, um de frente para o outro: o MENINO fica à ESQUERDA e a MENINA fica à DIREITA. Só os dois.<br><b>O que cada um faz:</b> o menino estende um braço para a menina segurando UM SANDUÍCHE, oferecendo (a menina ainda não pegou). Ao mesmo tempo, a menina estende um braço com UMA GARRAFINHA DE SUCO na direção do menino, entregando. Os dois braços ficam esticados e se cruzam no meio: o sanduíche vai da esquerda para a direita e o suco vai da direita para a esquerda. Os dois se olham e sorriem.<br><b>Entre os dois, na toalha:</b> uma cesta com maçãs e outros sanduíches, pratos, copos e guardanapos. As maçãs ficam DENTRO DA CESTA: ninguém segura uma maçã.<br><b>Não deve aparecer:</b> nenhum adulto, nenhum texto.',
    pessoas: ['boy', 'girl'],
    pessoasDist: ['mother', 'teacher', 'waiter', 'customer'],
    objetos: ['plate', 'glass', 'basket'],
    alimentos: ['sandwich', 'apple', 'juice'],
    itensDist: ['bread', 'cake', 'fork', 'bag', 'spoon'],
    verbos: ['offer', 'give', 'receive'],
    interacoes: {
      i1: { en: 'The boy offers the girl a sandwich.', alt: ['The boy offers a sandwich to the girl.'], pt: 'O menino oferece um sanduíche à menina.', v: 'offer', dist: ['gives', 'mother', 'juice'] },
      i2: { en: 'The girl gives the boy juice.', alt: ['The girl gives juice to the boy.'], pt: 'A menina dá suco ao menino.', v: 'give', dist: ['offers', 'mother', 'a'] },
    },
    construir: ['i1', 'i2'],
    perguntas: [
      { tipo: 'pessoa', pt: 'Quem está oferecendo o sanduíche?', resp: 'boy', opts: ['boy', 'girl', 'mother', 'teacher'], exp: 'The boy oferece o sanduíche: a mão dele está estendida na direção da menina.' },
      { tipo: 'item', pt: 'O que a menina entrega ao menino?', resp: 'juice', opts: ['juice', 'apple', 'sandwich', 'bread'], exp: 'Ela entrega o suco (juice). O sanduíche vai no outro sentido, do menino para ela.' },
      { tipo: 'verbo', pt: 'Qual verbo descreve melhor o que o menino faz com o sanduíche?', resp: 'offer', opts: ['offer', 'eat', 'take', 'drink'], exp: 'Offer = oferecer. Ele estende o sanduíche para a menina, que ainda vai pegar.' },
    ],
    desenho: [
      { t: 'toalha', x: 50, y: 78, w: 84, h: 15 },
      { e: '🌳', x: 8, y: 36, s: 17 }, { e: '☀️', x: 90, y: 14, s: 9, a: 'flutuar' },
      { e: '👦', x: 22, y: 52, s: 15, a: 'balancar' }, { e: '🥪', x: 38, y: 50, s: 8 }, { e: '➡️', x: 45, y: 51, s: 6, a: 'seta' },
      { e: '👧', x: 78, y: 52, s: 15, a: 'balancar' }, { e: '🧃', x: 62, y: 62, s: 7 }, { e: '⬅️', x: 55, y: 63, s: 6, a: 'seta' },
      { e: '🧺', x: 50, y: 76, s: 10 }, { e: '🍎', x: 41, y: 80, s: 5 }, { e: '🍽️', x: 60, y: 82, s: 6 }, { e: '🥃', x: 70, y: 80, s: 5 },
    ],
  },
  // ── 03 ── nível 4: cena de preparo, várias ações
  {
    id: 'SC003', titulo: 'Preparando uma refeição', local: 'Cozinha', nivel: 4, fundo: 'cozinha',
    imagem: null, // se preencher com um caminho, ele passa a valer no lugar do arquivo abaixo
    arquivo: 'img/missing-meaning/SC003.webp', // onde colocar a ilustração (se existir, aparece sozinha)
    descricao: '<b>Cena:</b> cozinha de uma casa, com uma bancada comprida no centro, vista de frente.<br><b>Quem aparece:</b> o PAI, homem adulto, em pé à ESQUERDA da bancada; e a FILHA, menina de uns 8 anos, em pé à DIREITA, ao lado dele e virada para ele. Só os dois.<br><b>O que cada um faz:</b> o pai segura uma FACA e corta uma CENOURA sobre uma tábua de madeira: uma parte da cenoura já está em rodelas e o resto ainda está inteiro. Ao lado da cenoura, na mesma tábua, está uma BATATA inteira, ainda sem cortar, esperando a vez dela. A filha segura com as duas mãos uma TIGELA vazia, perto da tábua, esperando o pai colocar os pedaços dentro. Ela não corta nada.<br><b>Sobre a bancada (parados, ninguém usando):</b> um pão, um prato, um garfo, um copo e uma jarra de água.<br><b>Não deve aparecer:</b> a filha com faca na mão, outras pessoas, nenhum texto.',
    pessoas: ['father', 'daughter'],
    pessoasDist: ['mother', 'son', 'friend', 'waiter'],
    objetos: ['knife', 'bowl', 'plate', 'glass', 'fork'],
    alimentos: ['carrot', 'potato', 'bread', 'water'],
    itensDist: ['spoon', 'cake', 'cheese', 'basket', 'chair'],
    verbos: ['cut', 'hold', 'put'],
    interacoes: {
      i1: { en: 'Father cuts the carrot.', alt: [], pt: 'O pai corta a cenoura.', v: 'cut', dist: ['cut', 'daughter', 'knife'] },
      i2: { en: 'The daughter holds the bowl.', alt: [], pt: 'A filha segura a tigela.', v: 'hold', dist: ['hold', 'father', 'a'] },
    },
    construir: ['i1', 'i2'],
    perguntas: [
      { tipo: 'pessoa', pt: 'Quem está cortando os alimentos?', resp: 'father', opts: ['father', 'daughter', 'mother', 'friend'], exp: 'Father corta: ele está com a faca na mão, sobre a bancada.' },
      { tipo: 'item', pt: 'O que o pai está cortando?', resp: 'carrot', opts: ['carrot', 'bread', 'water', 'bowl'], exp: 'Ele corta a cenoura (carrot). A batata ainda está esperando na tábua.' },
      { tipo: 'verbo', pt: 'Qual verbo descreve o que a filha faz com a tigela?', resp: 'hold', opts: ['hold', 'cut', 'eat', 'serve'], exp: 'Hold = segurar. Ela segura a tigela para receber os alimentos.' },
    ],
    desenho: [
      { t: 'mesa', x: 50, y: 78, w: 92, h: 7 },
      { e: '👨', x: 24, y: 48, s: 15, a: 'balancar' }, { e: '🔪', x: 37, y: 62, s: 7, a: 'cortar' },
      { e: '🥕', x: 43, y: 68, s: 6 }, { e: '🥔', x: 33, y: 70, s: 6 },
      { e: '👧', x: 74, y: 50, s: 13, a: 'balancar' }, { e: '🥣', x: 62, y: 62, s: 8 },
      { e: '🍞', x: 52, y: 70, s: 6 }, { e: '🍽️', x: 66, y: 72, s: 6 }, { e: '🥃', x: 78, y: 72, s: 5 },
      { e: '💧', x: 85, y: 70, s: 5 }, { e: '🍴', x: 56, y: 73, s: 4 },
    ],
  },
  // ── 04 ── nível 2: duas pessoas, uma ação principal
  {
    id: 'SC004', titulo: 'Atendendo um cliente', local: 'Cafeteria', nivel: 2, fundo: 'cafe',
    imagem: null, // se preencher com um caminho, ele passa a valer no lugar do arquivo abaixo
    arquivo: 'img/missing-meaning/SC004.webp', // onde colocar a ilustração (se existir, aparece sozinha)
    descricao: '<b>Cena:</b> interior de uma cafeteria pequena. Em primeiro plano, uma mesa de madeira vista de lado; ao fundo, outras mesas e cadeiras vazias, sem pessoas.<br><b>Quem aparece:</b> o GARÇOM, homem adulto de avental, EM PÉ à ESQUERDA da mesa; e a CLIENTE, mulher adulta, SENTADA à DIREITA da mesa, de frente para ele. Só os dois.<br><b>O que cada um faz:</b> o garçom segura com as duas mãos um prato com um SANDUÍCHE e o está pousando na mesa, diante da cliente (o prato ainda está nas mãos dele). A cliente segura com uma das mãos um COPO DE ÁGUA, parado, sem beber, e olha para o garçom.<br><b>Sobre a mesa:</b> um guardanapo, um garfo e uma faca. Nenhuma outra comida.<br><b>Não deve aparecer:</b> a cliente segurando o prato, o garçom segurando o copo, nenhum texto.',
    pessoas: ['waiter', 'customer'],
    pessoasDist: ['mother', 'teacher', 'boy', 'friend'],
    objetos: ['plate', 'glass', 'fork', 'knife', 'chair'],
    alimentos: ['sandwich', 'water'],
    itensDist: ['apple', 'bowl', 'cake', 'basket', 'spoon'],
    verbos: ['serve', 'hold', 'give'],
    interacoes: {
      i1: { en: 'The waiter serves the customer a sandwich.', alt: ['The waiter serves a sandwich to the customer.'], pt: 'O garçom serve um sanduíche à cliente.', v: 'serve', dist: ['gives', 'teacher', 'plate'] },
      i2: { en: 'The customer holds a glass.', alt: [], pt: 'A cliente segura um copo.', v: 'hold', dist: ['hold', 'cup', 'an'] },
    },
    construir: ['i1', 'i2'],
    perguntas: [
      { tipo: 'pessoa', pt: 'Quem está servindo a mesa?', resp: 'waiter', opts: ['waiter', 'customer', 'teacher', 'boy'], exp: 'The waiter serve: ele traz o prato e coloca diante da cliente.' },
      { tipo: 'item', pt: 'O que o garçom coloca diante da cliente?', resp: 'sandwich', opts: ['sandwich', 'bread', 'water', 'apple'], exp: 'Ele coloca um sanduíche (sandwich) num prato.' },
      { tipo: 'verbo', pt: 'Qual verbo descreve o que a cliente faz com o copo de água?', resp: 'hold', opts: ['hold', 'serve', 'cut', 'give'], exp: 'Hold = segurar. Ela está só com o copo na mão enquanto observa.' },
    ],
    desenho: [
      { t: 'mesa', x: 60, y: 78, w: 44, h: 7 },
      { e: '🪑', x: 90, y: 50, s: 9 }, { e: '🪑', x: 8, y: 36, s: 7 }, { e: '☕', x: 94, y: 30, s: 5 },
      { e: '🤵', x: 22, y: 48, s: 15, a: 'balancar' }, { e: '🍽️', x: 44, y: 68, s: 8 }, { e: '🥪', x: 44, y: 64, s: 6 },
      { e: '➡️', x: 36, y: 60, s: 6, a: 'seta' },
      { e: '🙋‍♀️', x: 76, y: 48, s: 15, a: 'balancar' }, { e: '🥃', x: 66, y: 62, s: 6 }, { e: '💧', x: 66, y: 55, s: 4 },
      { e: '🍴', x: 54, y: 74, s: 4 }, { e: '🔪', x: 58, y: 74, s: 4 },
    ],
  },
  // ── 05 ── nível 3: duas pessoas, trocas e ações diferentes
  {
    id: 'SC005', titulo: 'Ajudando um amigo', local: 'Cozinha', nivel: 3, fundo: 'cozinha',
    imagem: null, // se preencher com um caminho, ele passa a valer no lugar do arquivo abaixo
    arquivo: 'img/missing-meaning/SC005.webp', // onde colocar a ilustração (se existir, aparece sozinha)
    descricao: '<b>Cena:</b> cozinha de uma casa, logo depois de voltar das compras. Uma mesa no centro, vista de frente.<br><b>Quem aparece:</b> dois amigos em pé, de frente um para o outro: a MULHER à ESQUERDA e o HOMEM à DIREITA. Só os dois.<br><b>O que cada um faz:</b> a mulher segura, com uma das mãos, uma SACOLA ABERTA na altura do peito, no meio entre os dois; dentro dela aparecem pão, maçãs e uma caixa de leite. Com a outra mão, ela estende UMA MAÇÃ na direção do homem, entregando (a maçã ainda está na mão dela). O homem usa uma das mãos para TIRAR UM PÃO de dentro da sacola (o pão está saindo da sacola) e mantém a outra mão aberta, com a palma para cima, esperando receber a maçã. Resumindo: quem SEGURA a sacola é a mulher; quem TIRA o pão é o homem; quem ENTREGA a maçã é a mulher.<br><b>Sobre a mesa:</b> pratos, copos e uma tigela vazia. O leite e as outras maçãs continuam dentro da sacola.<br><b>Não deve aparecer:</b> o homem segurando a sacola, outras pessoas, nenhum texto.',
    pessoas: ['woman', 'man'],
    pessoasDist: ['mother', 'daughter', 'waiter', 'customer'],
    objetos: ['bag', 'plate', 'glass', 'bowl'],
    alimentos: ['bread', 'apple', 'milk'],
    itensDist: ['basket', 'knife', 'cheese', 'cake', 'fork'],
    verbos: ['take', 'put', 'give', 'help'],
    interacoes: {
      i1: { en: 'The woman holds the bag.', alt: [], pt: 'A mulher segura a sacola.', v: 'hold', dist: ['hold', 'man', 'a'] },
      i2: { en: 'The man takes the bread from the bag.', alt: [], pt: 'O homem tira o pão da sacola.', v: 'take', dist: ['take', 'woman', 'on'] },
      i3: { en: 'The woman gives the man an apple.', alt: ['The woman gives an apple to the man.'], pt: 'A mulher dá uma maçã ao homem.', v: 'give', dist: ['give', 'bread', 'on'] },
    },
    construir: ['i2', 'i3'],
    perguntas: [
      { tipo: 'pessoa', pt: 'Quem segura a sacola de compras?', resp: 'woman', opts: ['woman', 'man', 'mother', 'waiter'], exp: 'The woman segura a sacola aberta, com o pão, as maçãs e o leite.' },
      { tipo: 'item', pt: 'O que a mulher entrega ao homem?', resp: 'apple', opts: ['apple', 'bread', 'milk', 'plate'], exp: 'Ela entrega uma maçã (apple). O pão o homem tira sozinho da sacola.' },
      { tipo: 'verbo', pt: 'Qual verbo descreve o que o homem faz com o pão que está na sacola?', resp: 'take', opts: ['take', 'give', 'eat', 'serve'], exp: 'Take = pegar, tirar. Ele tira o pão de dentro da sacola: take … FROM the bag.' },
    ],
    desenho: [
      { t: 'mesa', x: 66, y: 78, w: 56, h: 7 },
      { e: '👩', x: 18, y: 48, s: 15, a: 'balancar' }, { e: '🛍️', x: 31, y: 56, s: 9 },
      { e: '🥛', x: 29, y: 44, s: 5 }, { e: '🍎', x: 34, y: 44, s: 5 },
      { e: '🍎', x: 47, y: 50, s: 6 }, { e: '➡️', x: 54, y: 52, s: 6, a: 'seta' },
      { e: '👨', x: 80, y: 48, s: 15, a: 'balancar' }, { e: '🍞', x: 62, y: 70, s: 6 },
      { e: '🥣', x: 52, y: 70, s: 6 }, { e: '🍽️', x: 72, y: 72, s: 6 }, { e: '🥃', x: 84, y: 72, s: 5 },
    ],
  },
];

MMJ_FASES.push({
  id: 'f03',
  numero: 3,
  titulo: 'Construa a interação',
  tipo: 'interacao',
  rotulo: '4 etapas por situação',
});

// Os itens novos entram no índice geral (MMJ_INDICE) sem duplicar nada que já existia.
MMJ_F3_EXTRAS.forEach((o) => {
  if (!MMJ_INDICE[o.en]) MMJ_INDICE[o.en] = { en: o.en, emoji: o.emoji, pt: o.pt, tipo: o.tipo };
});

// Índices de apoio da Fase 3
const MMJ_F3_IDX_PESSOAS = {};
MMJ_F3_PESSOAS.forEach((p) => { MMJ_F3_IDX_PESSOAS[p.en] = p; });
const MMJ_F3_IDX_VERBOS = {};
MMJ_F3_VERBOS.forEach((v) => { MMJ_F3_IDX_VERBOS[v.en] = v; });
