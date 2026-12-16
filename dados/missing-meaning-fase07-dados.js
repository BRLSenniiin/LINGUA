// ═════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 07 "Inglês em situações do cotidiano"
// Dados da fase. Segue o plano da FASE 07: 6 etapas, 51 minijogos, tudo CONTÍNUO (um minijogo leva ao seguinte).
//
//   ETAPA 01 · Ouça, reconheça e compreenda       (escuta e pronúncia)
//   ETAPA 02 · Compre e descubra as quantidades   (compras, preços, quantificadores)
//   ETAPA 03 · Descubra os lugares e encontre o caminho
//   ETAPA 04 · Compare, escolha e expresse suas preferências
//   ETAPA 05 · Planeje, escolha e descubra possibilidades (can, should, must, going to, present continuous)
//   ETAPA 06 · Leia, escreva e utilize o inglês    (termina na Missão do cotidiano)
//
// COMO ESTE ARQUIVO É ORGANIZADO (igual ao da Fase 06)
//   MMJ7_MAPAS = mapas e cenas desenhados por código (emoji em grade; não precisam de imagem)
//   MMJ7_JOGOS = os 51 minijogos: ficha (plano pedagógico), licao (ensina antes de cobrar) e rodadas
//                (a metade inicial é GUIADA, com dica em português; a outra metade é INDEPENDENTE).
//   ouvir      = áudio falado pela voz em inglês do navegador (o texto só aparece depois do acerto)
//   Tipos de desafio: mcq, multi, order, build, match, fix, livre (como na Fase 06).
//
// REGRA DE LEITURA DOS MAPAS: quem caminha pela avenida vai da ESQUERDA para a DIREITA (→).
//   A fileira de cima fica à sua ESQUERDA (on your left) e a de baixo à sua DIREITA (on your right).
// ═════════════════════════════════════════════════════════════════

MMJ_FASES.push({
  id: 'f07',
  numero: 7,
  titulo: 'Inglês em situações do cotidiano',
  tipo: 'aplicacao',
  rotulo: '6 etapas · 51 minijogos',
});

const MMJ7_HAB = {
  assoc: 'Associar',
  escuta: 'Escuta',
  pronuncia: 'Pronúncia',
  vocab: 'Vocabulário',
  gramatica: 'Gramática',
  leitura: 'Leitura',
  escrita: 'Escrita',
  interacao: 'Interação',
};

const MMJ7_ETAPAS = [
  { n: 1, nome: 'Ouça, reconheça e compreenda' },
  { n: 2, nome: 'Compre e descubra as quantidades' },
  { n: 3, nome: 'Descubra os lugares e encontre o caminho' },
  { n: 4, nome: 'Compare, escolha e expresse suas preferências' },
  { n: 5, nome: 'Planeje, escolha e descubra possibilidades' },
  { n: 6, nome: 'Leia, escreva e utilize o inglês' },
];

// ── Mapas e cenas (grade de emoji) ────────────────────────────────
function m7cel(e, n, s) { return { e: e, n: n, s: s }; }
const MMJ7_MAPAS = {
  cidade1: {
    titulo: 'Mapa da cidade · Main Street (você caminha da esquerda para a direita →)',
    linhas: [
      { cel: [m7cel('🏦', 'bank'), m7cel('🏥', 'hospital'), m7cel('🏫', 'school'), m7cel('📚', 'library')] },
      { rua: '🚶 Main Street →' },
      { cel: [m7cel('💊', 'pharmacy'), m7cel('🛒', 'supermarket'), m7cel('🍽️', 'restaurant'), m7cel('🌳', 'park')] },
    ],
  },
  cidade2: {
    titulo: 'Mapa de outra rua',
    linhas: [
      { cel: [m7cel('🍽️', 'restaurant'), m7cel('🍽️', 'restaurant'), m7cel('🏦', 'bank')] },
      { rua: 'Park Street →' },
      { cel: [m7cel('🏫', 'school'), m7cel('🌳', 'park'), m7cel('🚌', 'bus station')] },
    ],
  },
  obj_on: { titulo: 'Cena 1', linhas: [{ cel: [m7cel('📖', 'book')] }, { cel: [m7cel('🪑', 'table')] }] },
  obj_under: { titulo: 'Cena 2', linhas: [{ cel: [m7cel('🪑', 'table')] }, { cel: [m7cel('🎒', 'bag')] }] },
  obj_between: { titulo: 'Cena 3', linhas: [{ cel: [m7cel('🏦', 'bank'), m7cel('🏥', 'hospital'), m7cel('🏫', 'school')] }] },
  casa: { titulo: 'Planta da casa', linhas: [{ cel: [m7cel('🛏️', 'bedroom'), m7cel('🚿', 'bathroom')] }, { cel: [m7cel('🍳', 'kitchen'), m7cel('🛋️', 'living room')] }] },
  casas: { titulo: 'Duas casas', linhas: [{ cel: [m7cel('🏠', 'first house', 72), m7cel('🏡', 'second house', 34)] }] },
  bolsas: { titulo: 'Três bolsas', linhas: [{ cel: [m7cel('🎒', 'red bag', 30), m7cel('🎒', 'blue bag', 46), m7cel('🎒', 'green bag', 66)] }] },
};

// ── Construtores de desafio (deixam a lista dos jogos curta e legível) ──
function m7ok(t) { return { t: t, ok: true }; }
function m7no(t) { return { t: t, ok: false }; }
// escolha única: certa, erradas[]
function m7mcq(p, ctx, certa, erradas, exp, pt, hab) {
  return { k: 'mcq', hab: hab, p: p, ctx: ctx || {}, opts: [m7ok(certa)].concat(erradas.map(m7no)), exp: exp, pt: pt || '' };
}
// escolha única com mais de uma resposta aceita (qualquer uma serve)
function m7mcqAny(p, ctx, certas, erradas, exp, pt, hab) {
  return { k: 'mcq', hab: hab, p: p, ctx: ctx || {}, opts: certas.map(m7ok).concat(erradas.map(m7no)), exp: exp, pt: pt || '' };
}
function m7multi(p, ctx, certas, erradas, exp, pt, hab) {
  return { k: 'multi', hab: hab, p: p, ctx: ctx || {}, opts: certas.map(m7ok).concat(erradas.map(m7no)), exp: exp, pt: pt || '' };
}
// itens: strings ou { q: [idHistoria, indiceDoQuadro] }
function m7order(p, ctx, itens, exp, pt, hab) {
  return { k: 'order', hab: hab, p: p, ctx: ctx || {}, itens: itens, exp: exp, pt: pt || '' };
}
function m7build(p, ctx, alvo, extras, exp, pt, alts, hab) {
  return { k: 'build', hab: hab, p: p, ctx: ctx || {}, alvo: alvo, extras: extras || [], alts: alts || [], exp: exp, pt: pt || '' };
}
// pares: [esquerda, direita]; esquerda pode ser { clock: '7:30' }; direita pode ser { q: [idHistoria, indice] }
function m7match(p, ctx, pares, exp, pt, hab) {
  return { k: 'match', hab: hab || 'assoc', p: p, ctx: ctx || {}, pares: pares, exp: exp, pt: pt || '' };
}
function m7fix(p, ctx, frase, erro, certo, outras, exp, pt, hab) {
  return { k: 'fix', hab: hab, p: p, ctx: ctx || {}, frase: frase, erro: erro, certo: certo, outras: outras, exp: exp, pt: pt || '' };
}
// chaves = lista de grupos; um grupo conta se QUALQUER palavra dele aparecer no texto
function m7livre(p, ctx, chaves, minimo, modelo, exp, pt, hab) {
  return { k: 'livre', hab: hab, p: p, ctx: ctx || {}, chaves: chaves, minimo: minimo, modelo: modelo, exp: exp, pt: pt || '' };
}
function m7ficha(novo, pre, rev, apres, guiada, indep, transf) {
  return { 'Conteúdo novo': novo, 'Pré-requisitos': pre, 'Revisão': rev, 'Apresentação': apres, 'Prática guiada': guiada, 'Desafio independente': indep, 'Transferência': transf };
}
function m7ls(titulo, itens, nota, extra) {
  const o = { tit: titulo, itens: itens, nota: nota || '' };
  if (extra) for (const k in extra) o[k] = extra[k];
  return o;
}



// ═════════════════════════════════════════════════════════════════
// OS 51 MINIJOGOS
// ═════════════════════════════════════════════════════════════════

const MMJ7_JOGOS = {};

function m7i(en, pt) { return { en: en, pt: pt }; }
const M7_OUV = 'Ouça com atenção. Use "Ouvir devagar" quantas vezes quiser.';

// ───────────────────────── ETAPA 01 · Ouça, reconheça e compreenda ─────────────────────────

MMJ7_JOGOS['1.1'] = {
  etapa: 1, num: '1.1', nome: 'Ouvido investigativo', imagem: false, hab: 'escuta',
  desc: 'Escute uma palavra ou frase e encontre a imagem ou o sentido correspondente.',
  ficha: m7ficha(
    'Reconhecer palavras e frases faladas, sem ver o texto.',
    'Objetos e alimentos (Fases 01 e 02), verbos (Fase 04), características (Fase 05).',
    'apple, bread, milk, chair, bag, coffee, drink, read, hungry.',
    'As palavras aparecem escritas e com som antes de serem cobradas.',
    'Palavras isoladas com imagens; depois verbos, característica e expressão curta.',
    'Frase completa, sem apoio escrito.',
    'Mesmo som em contextos diferentes (palavra, expressão, frase).'),
  licao: [
    m7ls('Palavras para ouvir (toque no 🔊)', [
      m7i('apple', 'maçã'), m7i('bread', 'pão'), m7i('milk', 'leite'), m7i('chair', 'cadeira'),
      m7i('bag', 'bolsa'), m7i('coffee', 'café'), m7i('book', 'livro'),
    ], 'Ouça cada palavra mais de uma vez. Nos desafios o texto fica escondido: só o som conta.'),
    m7ls('Ações, característica e expressão', [
      m7i('drink', 'beber'), m7i('read', 'ler'), m7i('eat', 'comer'), m7i('hungry', 'com fome'),
      m7i('Good morning', 'Bom dia'), m7i('The boy eats bread.', 'O menino come pão.'),
    ], ''),
  ],
  rodadas: [
    m7mcq('Que palavra você ouviu? Escolha a imagem.', { ouvir: 'apple' }, '🍎', ['🍞', '🥛', '🪑'], 'Apple = maçã.', M7_OUV),
    m7mcq('Escolha a imagem da palavra que você ouviu.', { ouvir: 'milk' }, '🥛', ['🍞', '☕', '🍎'], 'Milk = leite.', M7_OUV),
    m7mcq('Escolha a imagem da palavra que você ouviu.', { ouvir: 'chair' }, '🪑', ['🍎', '📖', '🎒'], 'Chair = cadeira.', M7_OUV),
    m7mcq('Escolha a imagem da palavra que você ouviu.', { ouvir: 'bag' }, '🎒', ['📖', '🪑', '🥛'], 'Bag = bolsa.', M7_OUV),
    m7mcq('Qual verbo você ouviu?', { ouvir: 'drink' }, 'beber', ['comer', 'ler', 'abrir'], 'Drink = beber.', ''),
    m7mcq('Qual verbo você ouviu?', { ouvir: 'read' }, 'ler', ['beber', 'escrever', 'comer'], 'Read = ler.', ''),
    m7mcq('Qual característica você ouviu?', { ouvir: 'hungry' }, 'com fome', ['com sono', 'feliz', 'cansado'], 'Hungry = com fome.', ''),
    m7mcq('Qual expressão você ouviu?', { ouvir: 'Good morning' }, 'Bom dia', ['Boa noite', 'Obrigado', 'Até logo'], 'Good morning = bom dia.', ''),
    m7mcq('O que a frase diz?', { ouvir: 'The boy eats bread.' }, 'O menino come pão.', ['O menino bebe leite.', 'A menina come pão.', 'O menino lê um livro.'], 'The boy eats bread: quem come é o menino, e o que ele come é pão.', ''),
    m7mcq('O que a frase diz?', { ouvir: 'The girl drinks coffee.' }, 'A menina bebe café.', ['A menina come pão.', 'O menino bebe café.', 'A menina bebe leite.'], 'The girl drinks coffee: menina + bebe + café.', ''),
  ],
};

MMJ7_JOGOS['1.2'] = {
  etapa: 1, num: '1.2', nome: 'Qual frase você ouviu?', imagem: false, hab: 'escuta',
  desc: 'Frases parecidas: ouça e identifique exatamente a que foi dita.',
  ficha: m7ficha(
    'Perceber diferenças pequenas entre frases (vocabulário, pessoa, número).',
    'Frases das Fases 04 a 06.',
    'eats, drinks, happy, hungry, red, big.',
    'Pares de frases lidas e ouvidas lado a lado.',
    'Frases que mudam uma palavra.',
    'Frases que mudam um som ou um detalhe (hungry/angry, two/three).',
    'Quem fala, o que, quantos.'),
  licao: [
    m7ls('Uma palavra muda tudo', [
      m7i('The boy eats bread.', 'O menino come pão.'), m7i('The boy drinks water.', 'O menino bebe água.'),
      m7i('The girl is happy.', 'A menina está feliz.'), m7i('The girl is hungry.', 'A menina está com fome.'),
    ], 'Compare os pares. Eles têm quase os mesmos sons, mas significam coisas diferentes.'),
  ],
  rodadas: [
    m7mcq('Qual frase você ouviu?', { ouvir: 'The boy eats bread.' }, 'The boy eats bread.', ['The boy drinks water.', 'The girl eats bread.'], 'Foi dita: The boy eats bread.', M7_OUV),
    m7mcq('Qual frase você ouviu?', { ouvir: 'The boy drinks water.' }, 'The boy drinks water.', ['The boy eats bread.', 'The boy drinks milk.'], 'Foi dita: The boy drinks water.', M7_OUV),
    m7mcq('Qual frase você ouviu?', { ouvir: 'The girl is hungry.' }, 'The girl is hungry.', ['The girl is happy.', 'The girl is angry.'], 'Foi dita: The girl is hungry. Hungry (com fome) e happy (feliz) soam parecidas no começo.', M7_OUV),
    m7mcq('Qual frase você ouviu?', { ouvir: 'The man reads a book.' }, 'The man reads a book.', ['The man reads a letter.', 'The woman reads a book.'], 'Foi dita: The man reads a book.', M7_OUV),
    m7mcq('Qual frase você ouviu?', { ouvir: 'She has a red bag.' }, 'She has a red bag.', ['She has a big bag.', 'He has a red bag.'], 'Foi dita: She has a red bag (ela, vermelha).', ''),
    m7mcq('Qual frase você ouviu?', { ouvir: 'The coffee is cold.' }, 'The coffee is cold.', ['The coffee is hot.', 'The coffee is cheap.'], 'Foi dita: The coffee is cold (frio).', ''),
    m7mcq('Qual frase você ouviu?', { ouvir: 'They are at the park.' }, 'They are at the park.', ['They are at the bank.', 'We are at the park.'], 'Foi dita: They are at the park (eles, parque).', ''),
    m7mcq('Qual frase você ouviu?', { ouvir: 'I need two apples.' }, 'I need two apples.', ['I need three apples.', 'I need two bananas.'], 'Foi dita: I need two apples (dois, maçãs).', ''),
  ],
};

MMJ7_JOGOS['1.3'] = {
  etapa: 1, num: '1.3', nome: 'Escute e reconstrua', imagem: false, hab: 'escuta',
  desc: 'Ouça a frase e monte-a com as peças, na ordem em que foi dita.',
  ficha: m7ficha(
    'Transformar o que se ouve em frase escrita.',
    'Ordem das palavras (Fases 03 a 06).',
    'sujeito + verbo + objeto; there is; need.',
    'Uma frase ouvida e montada com ajuda.',
    'Frases curtas com uma peça sobrando.',
    'Frases mais longas, sem tradução.',
    'Mesma estrutura com palavras novas.'),
  licao: [
    m7ls('Ouvir e montar', [
      m7i('The old man drinks coffee.', 'O senhor idoso bebe café.'), m7i('The girl eats an apple.', 'A menina come uma maçã.'),
      m7i('My mother reads a book.', 'Minha mãe lê um livro.'),
    ], 'Nos desafios você ouve a frase e monta com as peças. Uma peça sobra: ela não foi dita.'),
  ],
  rodadas: [
    m7build('Ouça a frase e monte-a.', { ouvir: 'The old man drinks coffee.' }, 'The old man drinks coffee', ['tea'], 'The old man drinks coffee: o senhor idoso bebe café.', M7_OUV),
    m7build('Ouça a frase e monte-a.', { ouvir: 'The girl eats an apple.' }, 'The girl eats an apple', ['bread'], 'The girl eats an apple: an antes de vogal.', M7_OUV),
    m7build('Ouça a frase e monte-a.', { ouvir: 'My mother reads a book.' }, 'My mother reads a book', ['the'], 'My mother reads a book: minha mãe lê um livro.', M7_OUV),
    m7build('Ouça a frase e monte-a.', { ouvir: 'We are at the park.' }, 'We are at the park', ['bank'], 'We are at the park: nós estamos no parque.', ''),
    m7build('Ouça a frase e monte-a.', { ouvir: 'She is very tired.' }, 'She is very tired', ['happy'], 'She is very tired: ela está muito cansada.', ''),
    m7build('Ouça a frase e monte-a.', { ouvir: 'I need two bottles of water.' }, 'I need two bottles of water', ['milk'], 'I need two bottles of water: preciso de duas garrafas de água.', ''),
  ],
};

MMJ7_JOGOS['1.4'] = {
  etapa: 1, num: '1.4', nome: 'Entenda a conversa', imagem: false, hab: 'escuta',
  desc: 'Escute diálogos curtos e responda sobre o que foi dito.',
  ficha: m7ficha(
    'Compreender diálogos curtos só pelo som.',
    'Cumprimentos, perguntas e respostas (Fase 06).',
    'Hello, how are you, thank you, how much.',
    'Os três diálogos são ensinados, linha por linha, antes do desafio.',
    'Perguntas sobre quem, como, quanto.',
    'Perguntas sem dica.',
    'Cumprimento, compra e combinação de passeio.'),
  licao: [
    m7ls('Diálogo 1 · Cumprimento', [
      m7i('Ben: Hello, Anna! How are you?', 'Ben: Olá, Anna! Como você está?'), m7i("Anna: I'm fine, thank you. And you?", 'Anna: Estou bem, obrigada. E você?'), m7i("Ben: I'm good, thanks.", 'Ben: Estou bem, obrigado.'),
    ], ''),
    m7ls('Diálogo 2 · Na loja', [
      m7i('Customer: Excuse me, how much is the milk?', 'Cliente: Com licença, quanto custa o leite?'), m7i('Seller: It is two dollars.', 'Vendedor: Custa dois dólares.'),
      m7i("Customer: I'll take two, please.", 'Cliente: Vou levar dois, por favor.'), m7i('Seller: Here you are.', 'Vendedor: Aqui está.'),
    ], "I'll take = vou levar."),
    m7ls('Diálogo 3 · Combinando um passeio', [
      m7i('Mia: Are you free on Saturday?', 'Mia: Você está livre no sábado?'), m7i('Leo: Yes, I am.', 'Leo: Sim, estou.'),
      m7i("Mia: Let's go to the park.", 'Mia: Vamos ao parque.'), m7i('Leo: Great idea! See you at ten.', 'Leo: Ótima ideia! Até as dez.'),
    ], "Let's = vamos (convite). Free = livre."),
  ],
  rodadas: [
    m7mcq('Quem está sendo cumprimentado?', { ouvir: [{ q: 'Ben', t: 'Hello, Anna! How are you?' }, { q: 'Anna', t: "I'm fine, thank you. And you?" }, { q: 'Ben', t: "I'm good, thanks." }] }, 'Anna', ['Ben', 'Os dois', 'Ninguém'], 'Ben diz "Hello, Anna!": quem recebe o cumprimento é a Anna.', M7_OUV),
    m7mcq('Como a Anna está?', { ouvir: [{ q: 'Ben', t: 'Hello, Anna! How are you?' }, { q: 'Anna', t: "I'm fine, thank you. And you?" }, { q: 'Ben', t: "I'm good, thanks." }] }, 'Bem', ['Cansada', 'Com fome', 'Triste'], "Anna: I'm fine = estou bem.", M7_OUV),
    m7mcq('Qual expressão foi usada para agradecer?', { ouvir: [{ q: 'Ben', t: 'Hello, Anna! How are you?' }, { q: 'Anna', t: "I'm fine, thank you. And you?" }, { q: 'Ben', t: "I'm good, thanks." }] }, 'thank you / thanks', ['how are you', 'hello', 'and you'], 'Thank you e thanks significam obrigado.', ''),
    m7mcq('O que o cliente pergunta?', { ouvir: [{ q: 'Customer', t: 'Excuse me, how much is the milk?' }, { q: 'Seller', t: 'It is two dollars.' }, { q: 'Customer', t: "I'll take two, please." }, { q: 'Seller', t: 'Here you are.' }] }, 'O preço do leite', ['Onde fica o leite', 'Se o leite é fresco', 'Quantos leites existem'], 'How much is the milk? = quanto custa o leite?', M7_OUV),
    m7mcq('Quanto custa o leite?', { ouvir: [{ q: 'Customer', t: 'Excuse me, how much is the milk?' }, { q: 'Seller', t: 'It is two dollars.' }, { q: 'Customer', t: "I'll take two, please." }, { q: 'Seller', t: 'Here you are.' }] }, 'Dois dólares', ['Três dólares', 'Um dólar', 'Dez dólares'], 'It is two dollars.', ''),
    m7mcq('Quantos leites o cliente vai levar?', { ouvir: [{ q: 'Customer', t: 'Excuse me, how much is the milk?' }, { q: 'Seller', t: 'It is two dollars.' }, { q: 'Customer', t: "I'll take two, please." }, { q: 'Seller', t: 'Here you are.' }] }, 'Dois', ['Um', 'Três', 'Nenhum'], "I'll take two = vou levar dois.", ''),
    m7mcq('Em que dia a Mia quer sair?', { ouvir: [{ q: 'Mia', t: 'Are you free on Saturday?' }, { q: 'Leo', t: 'Yes, I am.' }, { q: 'Mia', t: "Let's go to the park." }, { q: 'Leo', t: 'Great idea! See you at ten.' }] }, 'No sábado', ['No domingo', 'Na sexta', 'Hoje'], 'Saturday = sábado.', ''),
    m7mcq('Aonde eles vão?', { ouvir: [{ q: 'Mia', t: 'Are you free on Saturday?' }, { q: 'Leo', t: 'Yes, I am.' }, { q: 'Mia', t: "Let's go to the park." }, { q: 'Leo', t: 'Great idea! See you at ten.' }] }, 'Ao parque', ['Ao banco', 'À escola', 'Ao mercado'], "Let's go to the park = vamos ao parque.", ''),
    m7mcq('A que horas eles se encontram?', { ouvir: [{ q: 'Mia', t: 'Are you free on Saturday?' }, { q: 'Leo', t: 'Yes, I am.' }, { q: 'Mia', t: "Let's go to the park." }, { q: 'Leo', t: 'Great idea! See you at ten.' }] }, 'Às dez', ['Às duas', 'Às nove', 'Ao meio-dia'], 'See you at ten = até as dez.', ''),
  ],
};

MMJ7_JOGOS['1.5'] = {
  etapa: 1, num: '1.5', nome: 'Laboratório de pronúncia', imagem: false, hab: 'pronuncia',
  desc: 'Perceba sons parecidos e as terminações -s e -ed. Voz modelo do navegador.',
  ficha: m7ficha(
    'Perceber vogais longas/curtas e as terminações -s e -ed.',
    'Palavras já vistas nas fases anteriores.',
    'ship, sheep, bit, beat, plays, works, played, worked.',
    'Pares de palavras ouvidos lado a lado, com a diferença explicada.',
    'Escolher qual palavra foi dita.',
    'Identificar o som final da palavra.',
    'Aplicar a regra em verbos novos.',
  ),
  licao: [
    m7ls('Vogal curta e vogal longa', [
      m7i('ship', 'navio (som curto: i)'), m7i('sheep', 'ovelha (som longo: ii)'), m7i('bit', 'um pouco (curto)'), m7i('beat', 'bater/ritmo (longo)'),
    ], 'Em português é fácil confundir. O som longo é mais esticado e com a boca mais aberta de lado, como num sorriso.'),
    m7ls('Terminações -s e -ed', [
      m7i('works', 'som final /s/ (depois de som surdo)'), m7i('plays', 'som final /z/ (depois de som sonoro)'), m7i('watches', 'sílaba extra /iz/ (depois de ch, sh, s, x)'),
      m7i('worked', 'som final /t/'), m7i('played', 'som final /d/'), m7i('wanted', 'sílaba extra /id/ (depois de t, d)'),
    ], 'A voz do navegador é só um modelo. Este jogo não grava a sua voz.'),
  ],
  rodadas: [
    m7mcq('Qual palavra você ouviu?', { ouvir: 'ship' }, 'ship', ['sheep'], 'Ship tem o som curto de i.', M7_OUV),
    m7mcq('Qual palavra você ouviu?', { ouvir: 'sheep' }, 'sheep', ['ship'], 'Sheep tem o som longo (ii).', M7_OUV),
    m7mcq('Qual palavra você ouviu?', { ouvir: 'beat' }, 'beat', ['bit'], 'Beat tem o som longo.', M7_OUV),
    m7mcq('Qual palavra você ouviu?', { ouvir: 'bit' }, 'bit', ['beat'], 'Bit tem o som curto.', M7_OUV),
    m7mcq('Como termina o som de "works"?', { ouvir: 'works' }, '/s/', ['/z/', 'sílaba extra'], 'Works termina com /s/ porque o k é um som surdo.', ''),
    m7mcq('Como termina o som de "plays"?', { ouvir: 'plays' }, '/z/', ['/s/', 'sílaba extra'], 'Plays termina com /z/ porque o y é um som sonoro.', ''),
    m7mcq('Como termina o som de "watches"?', { ouvir: 'watches' }, 'sílaba extra', ['/s/', '/z/'], 'Depois de ch, ganha uma sílaba extra: wat-ches.', ''),
    m7mcq('Como termina o som de "worked"?', { ouvir: 'worked' }, '/t/', ['/d/', 'sílaba extra'], 'Worked termina com /t/.', ''),
    m7mcq('Como termina o som de "wanted"?', { ouvir: 'wanted' }, 'sílaba extra', ['/t/', '/d/'], 'Depois de t, ganha uma sílaba extra: wan-ted.', ''),
  ],
};

MMJ7_JOGOS['1.6'] = {
  etapa: 1, num: '1.6', nome: 'Números, datas e horários', imagem: false, hab: 'escuta',
  desc: 'Escute números, horas, datas e informações pessoais e encontre o valor certo.',
  ficha: m7ficha(
    'Compreender em áudio números, horas, datas e dados pessoais (idade, endereço, telefone).',
    'Números básicos e dias da semana.',
    'thirteen/thirty, half past, quarter to, May tenth, years old, phone number.',
    'Números, horas, meses e datas ensinados com som antes de aparecerem nos desafios.',
    'Números com som parecido, depois horas.',
    'Datas, idade e telefone sem dica.',
    'Mesma informação em formatos diferentes (hora em palavras e em números).'),
  licao: [
    m7ls('Números que se confundem (toque no 🔊)', [
      m7i('thirteen (13) / thirty (30)', 'o final -teen é mais forte: thir-TEEN; -ty é curto: THIR-ty'),
      m7i('fifteen (15) / fifty (50)', 'fif-TEEN / FIF-ty'), m7i('seventeen (17) / seventy (70)', 'seven-TEEN / SEV-en-ty'),
      m7i('twenty-two (22)', 'vinte e dois'),
    ], 'Em -teen a sílaba forte é a última; em -ty, a primeira.'),
    m7ls('Horas, datas e dados pessoais', [
      m7i('It is half past three.', 'São três e meia (3:30).'), m7i('It is a quarter past three.', 'São três e quinze (3:15).'), m7i('It is a quarter to five.', 'São quinze para as cinco (4:45).'),
      m7i('My birthday is on May tenth.', 'Meu aniversário é em 10 de maio.'), m7i('I am twenty-two years old.', 'Tenho 22 anos.'),
      m7i('My phone number is five five five, one two three four.', 'Meu telefone é 555-1234 (números um a um).'),
    ], 'Meses: January, February, March, April, May, June, July, August, September, October, November, December. Datas usam ordinais: first, second, third... tenth.'),
  ],
  rodadas: [
    m7mcq('Que número você ouviu?', { ouvir: 'thirteen' }, '13', ['30', '15', '50'], 'Thirteen = 13 (a sílaba final é forte).', M7_OUV),
    m7mcq('Que número você ouviu?', { ouvir: 'fifty' }, '50', ['15', '40', '5'], 'Fifty = 50 (a primeira sílaba é forte).', M7_OUV),
    m7mcq('Que número você ouviu?', { ouvir: 'seventeen' }, '17', ['70', '7', '71'], 'Seventeen = 17.', ''),
    m7mcq('Que horas são?', { ouvir: 'It is half past three.' }, '3:30', ['3:15', '2:30', '4:30'], 'Half past three = três e meia.', M7_OUV),
    m7mcq('Que horas são?', { ouvir: 'It is a quarter to five.' }, '4:45', ['5:15', '4:15', '5:45'], 'A quarter to five = quinze para as cinco.', ''),
    m7mcq('Quando é o aniversário?', { ouvir: 'My birthday is on May tenth.' }, '10 de maio', ['10 de março', '5 de outubro', '12 de maio'], 'May tenth = 10 de maio.', ''),
    m7mcq('Quantos anos a pessoa tem e onde mora?', { ouvir: 'I am twenty-two years old and I live in Boston.' }, '22 anos, Boston', ['12 anos, Boston', '22 anos, Austin', '32 anos, Boston'], 'Twenty-two years old; live in Boston.', ''),
    m7mcq('Qual é o telefone?', { ouvir: 'My phone number is five five five, one two three four.' }, '555-1234', ['555-1243', '505-1234', '555-4321'], 'Os números são ditos um a um.', ''),
  ],
};

MMJ7_JOGOS['1.7'] = {
  etapa: 1, num: '1.7', nome: 'Avisos e instruções', imagem: false, hab: 'escuta',
  desc: 'Entenda instruções de sala de aula e avisos curtos de estação e loja.',
  ficha: m7ficha(
    'Reconhecer instruções e anúncios simples por áudio.',
    'Lugares e horários (Etapa 03) e verbos.',
    'please, turn off, open, sit down, wait, platform, closes.',
    'Instruções e avisos ensinados com tradução antes de serem ouvidos.',
    'Instruções curtas.',
    'Avisos mais longos, com número ou horário.',
    'Instrução na sala, no trem, na loja.'),
  licao: [
    m7ls('Instruções', [
      m7i('Please turn off your phone.', 'Por favor, desligue o celular.'), m7i('Open your books, please.', 'Abram os livros, por favor.'),
      m7i('Please sit down.', 'Por favor, sentem-se.'), m7i('Please wait here.', 'Por favor, espere aqui.'), m7i('Do not touch the paintings.', 'Não toque nas pinturas.'),
    ], 'Please deixa a ordem educada. Do not = não faça.'),
    m7ls('Avisos', [
      m7i('Attention, please.', 'Atenção, por favor.'), m7i('The train to Boston leaves from platform three.', 'O trem para Boston sai da plataforma 3.'),
      m7i('The shop closes in ten minutes.', 'A loja fecha em dez minutos.'),
    ], 'Anúncios começam com Attention, please.'),
  ],
  rodadas: [
    m7mcq('O que a pessoa pede?', { ouvir: 'Please turn off your phone.' }, 'Desligue o celular.', ['Ligue o celular.', 'Abra o livro.', 'Sente-se.'], 'Turn off = desligar.', M7_OUV),
    m7mcq('O que a pessoa pede?', { ouvir: 'Open your books, please.' }, 'Abra os livros.', ['Feche os livros.', 'Desligue o celular.', 'Espere aqui.'], 'Open = abrir.', ''),
    m7mcq('O que a pessoa pede?', { ouvir: 'Please sit down.' }, 'Sente-se.', ['Levante-se.', 'Espere aqui.', 'Abra a porta.'], 'Sit down = sentar.', ''),
    m7mcq('De qual plataforma sai o trem?', { ouvir: 'Attention, please. The train to Boston leaves from platform three.' }, 'Plataforma 3', ['Plataforma 2', 'Plataforma 4', 'Plataforma 13'], 'Platform three = plataforma 3.', ''),
    m7mcq('O que o aviso diz?', { ouvir: 'Attention, please. The shop closes in ten minutes.' }, 'A loja fecha em dez minutos.', ['A loja abre em dez minutos.', 'A loja fecha em duas horas.', 'A loja já está fechada.'], 'Closes in ten minutes.', ''),
    m7mcq('O que a pessoa pede?', { ouvir: 'Please wait here.' }, 'Espere aqui.', ['Venha aqui.', 'Saia daqui.', 'Pague aqui.'], 'Wait = esperar.', ''),
    m7mcq('O que a pessoa diz?', { ouvir: 'Do not touch the paintings.' }, 'Não toque nas pinturas.', ['Toque nas pinturas.', 'Olhe as pinturas.', 'Compre as pinturas.'], 'Do not touch = não toque.', ''),
  ],
};

MMJ7_JOGOS['1.8'] = {
  etapa: 1, num: '1.8', nome: 'Pergunta ou afirmação?', imagem: false, hab: 'escuta',
  desc: 'Diferencie perguntas e afirmações pelo som e pela ordem das palavras.',
  ficha: m7ficha(
    'Perceber se a frase é pergunta ou afirmação.',
    'be, do/does e perguntas das fases anteriores.',
    'Do you...? / Is she...? / Where...?',
    'Pares de frases com a mesma ideia como pergunta e como afirmação.',
    'Classificar frases ouvidas.',
    'Identificar a frase exata ouvida.',
    'Perguntas com do/be e com wh-.'),
  licao: [
    m7ls('Pergunta ou afirmação?', [
      m7i('You like coffee.', 'Afirmação: o tom desce no final.'), m7i('Do you like coffee?', 'Pergunta: o tom sobe no final.'),
      m7i('She is a teacher.', 'Afirmação'), m7i('Is she a teacher?', 'Pergunta: o verbo vem antes do sujeito.'),
    ], 'A voz do navegador marca a subida do tom pelo ponto de interrogação, e a ordem das palavras também ajuda: verbo antes do sujeito = pergunta.'),
  ],
  rodadas: [
    m7mcq('Pergunta ou afirmação?', { ouvir: 'Do you like coffee?' }, 'Pergunta', ['Afirmação'], 'Do you...? começa com o auxiliar: pergunta.', M7_OUV),
    m7mcq('Pergunta ou afirmação?', { ouvir: 'She is a teacher.' }, 'Afirmação', ['Pergunta'], 'Sujeito antes do verbo: afirmação.', ''),
    m7mcq('Pergunta ou afirmação?', { ouvir: 'Where is the bank?' }, 'Pergunta', ['Afirmação'], 'Where... = pergunta.', ''),
    m7mcq('Pergunta ou afirmação?', { ouvir: 'It is two dollars.' }, 'Afirmação', ['Pergunta'], 'Resposta com preço: afirmação.', ''),
    m7mcq('Pergunta ou afirmação?', { ouvir: 'Are you free on Saturday?' }, 'Pergunta', ['Afirmação'], 'Are you...? = pergunta.', ''),
    m7mcq('Qual frase você ouviu?', { ouvir: 'Is he a doctor?' }, 'Is he a doctor?', ['He is a doctor.'], 'Verbo antes do sujeito: pergunta.', ''),
    m7mcq('Qual frase você ouviu?', { ouvir: 'They are at home.' }, 'They are at home.', ['Are they at home?'], 'Sujeito antes do verbo: afirmação.', ''),
    m7mcq('Pergunta ou afirmação?', { ouvir: 'I am hungry.' }, 'Afirmação', ['Pergunta'], 'I am hungry: afirmação.', ''),
  ],
};

// ───────────────────────── ETAPA 02 · Compre e descubra as quantidades ─────────────────────────

MMJ7_JOGOS['2.1'] = {
  etapa: 2, num: '2.1', nome: 'Mercado inteligente', imagem: false, hab: 'vocab',
  desc: 'Leia a lista de compras em português e escolha os produtos, as unidades e as quantidades em inglês.',
  ficha: m7ficha(
    'Unidades e embalagens: a bottle of, a glass of, a cup of, a kilo of, a piece of, a bag of.',
    'Alimentos e bebidas (Fase 02) e números.',
    'apple, milk, bread, rice, water, coffee.',
    'Cada unidade ensinada com um produto.',
    'Lista em português para escolher a frase certa.',
    'Mesma tarefa sem dica.',
    'Produtos novos com as mesmas unidades.'),
  licao: [
    m7ls('Unidades e embalagens', [
      m7i('a bottle of water', 'uma garrafa de água'), m7i('a glass of milk', 'um copo de leite'), m7i('a cup of coffee', 'uma xícara de café'),
      m7i('a kilo of apples', 'um quilo de maçãs'), m7i('a piece of bread', 'uma fatia/um pedaço de pão'), m7i('a bag of rice', 'um pacote de arroz'),
    ], 'O padrão é: quantidade + unidade + of + produto. Bread, milk, water e rice não ganham -s: conte a unidade (two pieces of bread).'),
  ],
  rodadas: [
    m7mcq('Lista: "Duas maçãs". Como se diz?', {}, 'two apples', ['two apple', 'a apples', 'one apples'], 'Com mais de um, a maçã vai para o plural: two apples.', 'Apple é contável: duas = plural.'),
    m7mcq('Lista: "Um pacote de arroz".', {}, 'a bag of rice', ['a rice of bag', 'a bottle of rice', 'a glass of rice'], 'Bag of rice: unidade + of + produto.', 'Pacote/saco = bag.'),
    m7mcq('Lista: "Uma garrafa de água".', {}, 'a bottle of water', ['a water of bottle', 'a bottle water', 'a bag of water'], 'A bottle of water.', 'Garrafa = bottle.'),
    m7mcq('Lista: "Um copo de leite".', {}, 'a glass of milk', ['a bottle of milk', 'a glass milk', 'a milk of glass'], 'A glass of milk. Falta o of nas outras.', 'Copo = glass.'),
    m7mcq('Lista: "Três fatias de pão".', {}, 'three pieces of bread', ['three breads', 'three bread piece', 'three of bread pieces'], 'Bread não vai para o plural: conta-se a unidade (pieces).', 'Pão em fatias: pieces of bread.'),
    m7mcq('Lista: "Uma xícara de café".', {}, 'a cup of coffee', ['a glass of coffee', 'a bag of coffee', 'a cup coffee'], 'A cup of coffee.', ''),
    m7mcq('Lista: "Um quilo de maçãs".', {}, 'a kilo of apples', ['a kilo apples', 'a kilo of apple', 'one kilos of apples'], 'A kilo of apples: depois de of, apples fica no plural.', ''),
    m7multi('Lista: "Um quilo de maçãs e uma garrafa de água". Marque as 2 frases certas.', {}, ['a kilo of apples', 'a bottle of water'], ['a bag of rice', 'a glass of milk'], 'Quilo de maçãs = a kilo of apples; garrafa de água = a bottle of water.', ''),
  ],
};

MMJ7_JOGOS['2.2'] = {
  etapa: 2, num: '2.2', nome: 'Quanto custa?', imagem: false, hab: 'interacao',
  desc: 'Veja as etiquetas de preço e pergunte e responda sobre quanto custa.',
  ficha: m7ficha(
    'How much is...? / It is ... dollars. / The ... is ... dollars.',
    'Números e alimentos.',
    'apple, milk, bread, coffee, juice, chocolate.',
    'Pergunta e resposta modelo com uma etiqueta.',
    'Etiquetas com resposta de escolha.',
    'Ligar perguntas às respostas.',
    'Outra etiqueta com produtos novos.'),
  licao: [
    m7ls('Perguntar e dizer o preço', [
      m7i('How much is the apple?', 'Quanto custa a maçã?'), m7i('It is two dollars.', 'Custa dois dólares.'),
      m7i('The milk is three dollars.', 'O leite custa três dólares.'), m7i('It is one dollar.', 'Custa um dólar (singular).'),
    ], 'Um dólar = one dollar. Dois ou mais = dollars. Use It is para um produto só.'),
  ],
  rodadas: [
    m7mcq('Quanto custa a maçã?', { texto: '🍎 apple — $2\n🥛 milk — $3\n🍞 bread — $1' }, 'It is two dollars.', ['It is three dollars.', 'It is one dollar.', 'They are two dollars.'], 'A etiqueta da maçã diz $2: It is two dollars.', 'Leia o número ao lado de apple.'),
    m7mcq('Responda: How much is the milk?', { texto: '🍎 apple — $2\n🥛 milk — $3\n🍞 bread — $1' }, 'The milk is three dollars.', ['The milk is two dollars.', 'The milk is one dollar.', 'The bread is three dollars.'], 'Milk = $3.', 'Procure milk na etiqueta.'),
    m7mcq('Responda: How much is the bread?', { texto: '🍎 apple — $2\n🥛 milk — $3\n🍞 bread — $1' }, 'It is one dollar.', ['It is two dollars.', 'It is three dollars.', 'It is ten dollars.'], 'Bread = $1: one dollar (singular).', 'Um só dólar: sem -s.'),
    m7mcq('Que produto custa três dólares?', { texto: '🍎 apple — $2\n🥛 milk — $3\n🍞 bread — $1' }, 'The milk', ['The apple', 'The bread', 'All of them'], 'O leite custa $3.', ''),
    m7mcq('How much is the coffee?', { texto: '☕ coffee — $4\n🍫 chocolate — $2\n🧃 juice — $5' }, 'It is four dollars.', ['It is five dollars.', 'It is two dollars.', 'It is three dollars.'], 'Coffee = $4.', ''),
    m7mcq('How much is the juice?', { texto: '☕ coffee — $4\n🍫 chocolate — $2\n🧃 juice — $5' }, 'It is five dollars.', ['It is four dollars.', 'It is two dollars.', 'It is one dollar.'], 'Juice = $5.', ''),
    m7match('Ligue cada pergunta à resposta da etiqueta.', { texto: '☕ coffee — $4\n🍫 chocolate — $2\n🧃 juice — $5' }, [['How much is the coffee?', 'It is four dollars.'], ['How much is the chocolate?', 'It is two dollars.'], ['How much is the juice?', 'It is five dollars.']], 'Cada pergunta nomeia um produto; a resposta traz o preço da etiqueta.', ''),
    m7build('Monte a pergunta: "Quanto custa o leite?"', {}, 'How much is the milk', ['are', 'many'], 'How much is the milk?', ''),
  ],
};

MMJ7_JOGOS['2.3'] = {
  etapa: 2, num: '2.3', nome: 'Complete a quantidade', imagem: false, hab: 'gramatica',
  desc: 'Escolha entre many, much, some, any, a few, a little e a lot of.',
  ficha: m7ficha(
    'Contáveis e incontáveis; some, any, much, many, a lot of, a few, a little.',
    'Plurais e alimentos.',
    'apple(s), water, bread, milk, rice.',
    'Regra simples com exemplo concreto cada.',
    'Frases com lacuna e dica.',
    'Mesmas lacunas sem dica.',
    'Pessoas e lugares (people, shop).'),
  licao: [
    m7ls('Contável ou incontável?', [
      m7i('apples, books, people', 'dá para contar um por um (contáveis)'), m7i('water, bread, milk, rice', 'não se conta um por um (incontáveis)'),
      m7i('many apples', 'muitas maçãs (contável)'), m7i('much water', 'muita água (incontável)'),
      m7i('a few apples', 'algumas/poucas maçãs'), m7i('a little water', 'um pouco de água'),
    ], 'Many e a few: contáveis. Much e a little: incontáveis. A lot of serve para os dois.'),
    m7ls('some e any', [
      m7i('We have some bread.', 'Temos (um pouco de) pão.'), m7i('Do you have any milk?', 'Você tem leite?'), m7i("I don't have any rice.", 'Não tenho arroz.'),
    ], 'Some: frases afirmativas. Any: perguntas e frases negativas.'),
  ],
  rodadas: [
    m7mcq('I need ___ apples.', { frase: 'I need ___ apples.' }, 'a few', ['a little', 'much'], 'Apples é contável: a few apples.', 'Apples dá para contar.'),
    m7mcq('There is ___ water in the bottle.', { frase: 'There is ___ water in the bottle.' }, 'a little', ['a few', 'many'], 'Water é incontável: a little water.', 'Água não se conta.'),
    m7mcq('We have ___ bread.', { frase: 'We have ___ bread.' }, 'some', ['many', 'a few'], 'Frase afirmativa com incontável: some bread.', 'Afirmativa.'),
    m7mcq('How ___ apples do you need?', { frase: 'How ___ apples do you need?' }, 'many', ['much', 'a little'], 'Perguntar quantidade de contáveis: how many.', ''),
    m7mcq('How ___ water do we have?', { frase: 'How ___ water do we have?' }, 'much', ['many', 'a few'], 'Quantidade de incontável: how much.', ''),
    m7mcq('Do you have ___ milk?', { frase: 'Do you have ___ milk?' }, 'any', ['many', 'a few'], 'Pergunta: any milk.', ''),
    m7mcq("I don't have ___ rice.", { frase: "I don't have ___ rice." }, 'any', ['a few', 'many'], 'Negativa: not ... any.', ''),
    m7mcq('There are ___ people in the shop.', { frase: 'There are ___ people in the shop.' }, 'a lot of', ['much', 'a little'], 'People é contável e plural: a lot of people.', ''),
  ],
};

MMJ7_JOGOS['2.4'] = {
  etapa: 2, num: '2.4', nome: 'Monte o pedido', imagem: false, hab: 'leitura',
  desc: 'Leia o pedido de alguém e monte os itens e as quantidades corretos.',
  ficha: m7ficha(
    'Interpretar pedidos com itens, unidades e quantidades.',
    'Unidades (2.1) e quantificadores (2.3).',
    'bottle, glass, piece, kilo, bag, sandwich.',
    'Pedido lido item por item.',
    'Marcar itens e quantidades.',
    'Escrever o pedido com peças.',
    'Pedidos novos.'),
  licao: [
    m7ls('Ler um pedido', [
      m7i('I need two bottles of water and a sandwich.', 'Preciso de duas garrafas de água e de um sanduíche.'),
      m7i('We want three glasses of milk.', 'Queremos três copos de leite.'),
      m7i('She needs a kilo of rice.', 'Ela precisa de um quilo de arroz.'),
    ], 'Cada pedido tem itens ligados por and. Anote a quantidade de cada item.'),
  ],
  rodadas: [
    m7multi('Marque os 2 itens do pedido.', { frase: 'I need two bottles of water and a sandwich.' }, ['2 bottles of water', '1 sandwich'], ['2 sandwiches', '1 bottle of water'], 'Two bottles of water e a sandwich.', 'Observe two e a.'),
    m7multi('Marque os 2 itens do pedido.', { frase: 'We want three glasses of milk and a piece of bread.' }, ['3 glasses of milk', '1 piece of bread'], ['3 pieces of bread', '1 glass of milk'], 'Three glasses of milk e a piece of bread.', 'Observe three e a.'),
    m7multi('Marque os 2 itens do pedido.', { frase: 'I need a cup of coffee and two apples.' }, ['1 cup of coffee', '2 apples'], ['2 cups of coffee', '1 apple'], 'A cup of coffee e two apples.', ''),
    m7multi('Marque os 2 itens do pedido.', { frase: 'She needs a kilo of rice and a bag of apples.' }, ['1 kilo of rice', '1 bag of apples'], ['2 kilos of rice', '1 kilo of apples'], 'A kilo of rice e a bag of apples.', ''),
    m7build('Monte: "Preciso de duas garrafas de água."', {}, 'I need two bottles of water', ['bottle', 'milk'], 'I need two bottles of water.', 'Two bottles: plural.'),
    m7build('Monte: "Nós temos um pacote de arroz."', {}, 'We have a bag of rice', ['bottle', 'an'], 'We have a bag of rice.', ''),
  ],
};

MMJ7_JOGOS['2.5'] = {
  etapa: 2, num: '2.5', nome: 'Caixa registradora', imagem: false, hab: 'interacao',
  desc: 'Some os preços e entenda o que o atendente diz.',
  ficha: m7ficha(
    'Total da compra e falas do caixa: How much is everything? / Here you are.',
    'Preços (2.2) e números.',
    'dollar, how much, here you are, thank you.',
    'Falas do caixa explicadas.',
    'Somas pequenas, com apoio visual.',
    'Somas com três itens e conversa em ordem.',
    'Outras compras.'),
  licao: [
    m7ls('No caixa', [
      m7i('How much is everything?', 'Quanto é tudo?'), m7i('It is ten dollars.', 'São dez dólares.'), m7i('Here you are.', 'Aqui está / Tome.'), m7i('Thank you.', 'Obrigado.'),
    ], 'Everything = tudo. O objetivo é o inglês: as contas são pequenas.'),
  ],
  rodadas: [
    m7mcq('How much is everything?', { texto: '🥛 milk — $3\n🍞 bread — $2' }, 'It is five dollars.', ['It is four dollars.', 'It is six dollars.', 'It is three dollars.'], '3 + 2 = 5.', 'Some os dois preços.'),
    m7mcq('How much is everything?', { texto: '☕ coffee — $4\n🍫 chocolate — $2' }, 'It is six dollars.', ['It is five dollars.', 'It is seven dollars.', 'It is two dollars.'], '4 + 2 = 6.', ''),
    m7mcq('How much is everything?', { texto: '🍎 apples — $5\n🧃 juice — $5' }, 'It is ten dollars.', ['It is five dollars.', 'It is eight dollars.', 'It is eleven dollars.'], '5 + 5 = 10.', ''),
    m7mcq('How much is everything?', { texto: '🍞 bread — $2\n🥛 milk — $3\n🍎 apple — $1' }, 'It is six dollars.', ['It is five dollars.', 'It is seven dollars.', 'It is three dollars.'], '2 + 3 + 1 = 6.', ''),
    m7order('Coloque a conversa do caixa em ordem.', {}, ['How much is everything?', 'It is ten dollars.', 'Here you are.', 'Thank you.'], 'Primeiro a pergunta, depois o preço, depois a entrega e o agradecimento.', ''),
    m7mcq('O atendente diz: "Here you are." O que significa?', {}, 'Aqui está / Tome.', ['Quanto custa?', 'Até logo.', 'Eu preciso de ajuda.'], 'Here you are é o que se diz ao entregar algo.', ''),
    m7build('Monte: "Quanto é tudo?"', {}, 'How much is everything', ['many', 'are'], 'How much is everything?', ''),
  ],
};

MMJ7_JOGOS['2.6'] = {
  etapa: 2, num: '2.6', nome: 'Loja de roupas', imagem: false, hab: 'vocab',
  desc: 'Roupas, acessórios, tamanhos e cores: compre e peça o tamanho certo.',
  ficha: m7ficha(
    'Roupas, acessórios e tamanhos; Do you have this in...? What size...?',
    'Cores e números; How much (2.2).',
    'shirt, pants, dress, shoes, jacket, hat, small, medium, large, too big/small.',
    'Roupas e tamanhos ensinados antes de qualquer cobrança.',
    'Etiquetas e tamanhos.',
    'Pedidos e comparação de preço.',
    'Roupas diferentes nas mesmas frases.'),
  licao: [
    m7ls('Roupas e acessórios', [
      m7i('shirt', 'camisa'), m7i('pants', 'calça'), m7i('dress', 'vestido'), m7i('skirt', 'saia'), m7i('jacket', 'jaqueta'), m7i('shoes', 'sapatos'), m7i('socks', 'meias'), m7i('hat', 'chapéu/boné'),
    ], 'Pants, shoes e socks vêm em par: sempre no plural.'),
    m7ls('Tamanhos e pedidos', [
      m7i('small / medium / large', 'pequeno / médio / grande (tamanhos)'), m7i('What size are you?', 'Qual é o seu tamanho?'), m7i('I wear a medium.', 'Eu uso tamanho médio.'),
      m7i('Do you have this jacket in black?', 'Vocês têm esta jaqueta em preto?'), m7i('Yes, we do. / No, we don\'t.', 'Sim, temos. / Não, não temos.'),
      m7i('It is too small.', 'Está pequeno demais.'),
    ], ''),
  ],
  rodadas: [
    m7mcq('What size is the shirt?', { texto: '👕 shirt — size M — $15' }, 'Medium', ['Small', 'Large', 'It is $15.'], 'M = medium.', 'M é de medium.'),
    m7mcq('Do you have this jacket in black?', {}, 'Yes, we do.', ['Yes, it is.', 'No, I am not.', 'It is $60.'], 'Pergunta com Do you have: resposta com we do.', ''),
    m7mcq('"Eu uso tamanho médio."', {}, 'I wear a medium.', ['I wear a mediums.', 'I wearing a medium.', 'I am wear medium.'], 'I wear a medium.', ''),
    m7mcq('"The shoes are too small." significa:', {}, 'Os sapatos estão pequenos demais.', ['Os sapatos são baratos.', 'Os sapatos são novos.', 'Os sapatos são grandes.'], 'Too small = pequeno demais.', ''),
    m7multi('Marque os 2 itens do pedido.', { frase: 'I need a blue shirt and black pants.' }, ['a blue shirt', 'black pants'], ['a black shirt', 'blue pants'], 'Cada cor acompanha a sua peça.', ''),
    m7build('Monte: "Quanto custa este vestido?"', {}, 'How much is this dress', ['are', 'these'], 'How much is this dress?', ''),
    m7match('Ligue ao português.', {}, [['shirt', 'camisa'], ['pants', 'calça'], ['dress', 'vestido'], ['hat', 'chapéu'], ['jacket', 'jaqueta']], 'As peças do dia a dia.', ''),
    m7mcq('Which is the cheapest?', { texto: '👗 dress — $40\n👖 pants — $30\n🧥 jacket — $60' }, 'The pants', ['The dress', 'The jacket'], 'Calça: $30.', ''),
  ],
};

MMJ7_JOGOS['2.7'] = {
  etapa: 2, num: '2.7', nome: 'No restaurante', imagem: false, hab: 'interacao',
  desc: 'Peça comida e bebida, entenda o garçom e peça a conta.',
  ficha: m7ficha(
    'Pedidos de restaurante: I\'d like..., Can I have...?, The bill, please.',
    'Alimentos (Fase 02), preços e quantidades (2.1, 2.2).',
    'menu, soup, salad, chicken, water, bill, anything else.',
    'Diálogo completo ensinado fala por fala.',
    'Respostas ao garçom.',
    'Montar e ordenar o pedido.',
    'Itens diferentes, mesma estrutura.'),
  licao: [
    m7ls('Falas do restaurante', [
      m7i('What would you like?', 'O que você gostaria?'), m7i("I'd like the chicken, please.", 'Eu gostaria do frango, por favor.'),
      m7i('Anything to drink?', 'Algo para beber?'), m7i('Anything else?', 'Mais alguma coisa?'), m7i("No, thank you. That's all.", 'Não, obrigado. É só isso.'),
      m7i('Can I have the bill, please?', 'Pode trazer a conta, por favor?'),
    ], "I'd like = I would like: jeito educado de pedir."),
  ],
  rodadas: [
    m7order('Ponha o pedido em ordem.', {}, ['Good evening. What would you like?', "I'd like the chicken, please.", 'Anything to drink?', 'Water, please.'], 'Garçom, pedido, bebida, resposta.', ''),
    m7mcq('Responda ao garçom: "What would you like?"', {}, "I'd like a salad, please.", ['I am a salad.', 'It is two dollars.', "You're welcome."], "I'd like + comida.", ''),
    m7mcq('Peça a conta.', {}, 'Can I have the bill, please?', ['I have the bill, please.', 'Can I bill have?', 'Do I can have the bill?'], 'Can I have...?', ''),
    m7multi('Marque os 2 itens do pedido.', { frase: "I'd like two soups and a juice." }, ['2 soups', '1 juice'], ['2 juices', '1 soup'], 'Two soups e a juice.', ''),
    m7build('Monte: "Eu gostaria de uma salada e um copo de água."', {}, 'I would like a salad and a glass of water', ['are', 'bill'], 'I would like a salad and a glass of water.', ''),
    m7mcq('How much are a soup and a salad?', { texto: 'MENU\nSoup — $4\nChicken — $9\nSalad — $5\nWater — $1' }, '$9', ['$13', '$10', '$6'], '4 + 5 = 9.', ''),
    m7mcq('Responda: "Anything else?"', {}, "No, thank you. That's all.", ['Yes, I am.', 'Here you are.', 'It is on your left.'], 'Encerrando o pedido.', ''),
  ],
};

MMJ7_JOGOS['2.8'] = {
  etapa: 2, num: '2.8', nome: 'Ingredientes, medidas e disponibilidade', imagem: false, hab: 'vocab',
  desc: 'Receitas, porções, embalagens, medidas e se o produto está disponível.',
  ficha: m7ficha(
    'Ingredientes, medidas (grams, litre, ml, slice, bowl) e disponibilidade (in stock, out of stock).',
    'Unidades (2.1) e quantificadores (2.3).',
    'flour, sugar, eggs, butter, salt, gram, litre, slice, in stock.',
    'Receita lida junto, com medidas explicadas.',
    'Quantidades da receita.',
    'Preço por quilo e disponibilidade.',
    'Mesmas medidas com outros produtos.'),
  licao: [
    m7ls('Ingredientes e medidas', [
      m7i('flour', 'farinha'), m7i('sugar', 'açúcar'), m7i('eggs', 'ovos'), m7i('butter', 'manteiga'), m7i('salt', 'sal'),
      m7i('200 grams (200 g)', 'duzentos gramas'), m7i('a litre / 500 ml', 'um litro / quinhentos mililitros'), m7i('a slice of cake', 'uma fatia de bolo'), m7i('a bowl of soup', 'uma tigela de sopa'),
    ], 'Ovos contam-se (three eggs); farinha e açúcar medem-se (200 grams of flour).'),
    m7ls('Disponibilidade', [
      m7i('in stock', 'disponível em estoque'), m7i('out of stock', 'esgotado'), m7i('We have some left.', 'Ainda temos alguns.'), m7i("We don't have any.", 'Não temos nenhum.'),
    ], ''),
  ],
  rodadas: [
    m7mcq('How many eggs?', { texto: 'CAKE\n200 g flour\n100 g sugar\n3 eggs' }, 'Three', ['Two', 'Five', 'Thirty'], '3 eggs.', 'Procure eggs.'),
    m7mcq('How much sugar?', { texto: 'CAKE\n200 g flour\n100 g sugar\n3 eggs' }, '100 grams', ['200 grams', 'Three', '1 litre'], '100 g sugar.', ''),
    m7mcq('"Uma fatia de bolo"', {}, 'a slice of cake', ['a bowl of cake', 'a litre of cake', 'a cake of slice'], 'Slice = fatia.', ''),
    m7mcq('Do we have ___ eggs?', { frase: 'Do we have ___ eggs?' }, 'any', ['much', 'a little'], 'Pergunta com contável plural: any eggs.', ''),
    m7mcq('Which is cheaper per kilo?', { texto: 'Shop A: 1 kg rice — $4\nShop B: 2 kg rice — $6' }, 'Shop B', ['Shop A', 'They are the same'], 'Shop B: $3 por quilo; Shop A: $4.', ''),
    m7mcq('Can you buy pears?', { texto: 'Apples: in stock\nPears: out of stock' }, 'No, they are out of stock.', ['Yes, they are in stock.', 'Yes, there are some pears.', 'No, they are cheaper.'], 'Out of stock = esgotado.', ''),
    m7build('Monte: "Nós não temos nenhum pão."', {}, 'We do not have any bread', ['some', 'many'], 'We do not have any bread.', ''),
  ],
};

// ───────────────────────── ETAPA 03 · Lugares e caminhos ─────────────────────────

MMJ7_JOGOS['3.1'] = {
  etapa: 3, num: '3.1', nome: 'Mapa em movimento', imagem: false, hab: 'leitura',
  desc: 'Aprenda os lugares da cidade e as relações no mapa: next to, between, across from.',
  ficha: m7ficha(
    'Nomes de lugares e Where is...? / next to, between, across from.',
    'Perguntas (Fase 06) e preposições.',
    'bank, hospital, school, library, pharmacy, supermarket, restaurant, park.',
    'Primeiro os nomes no mapa; depois as relações.',
    'Perguntas sobre o mapa com dica.',
    'Mesmas perguntas sem dica.',
    'Outro mapa na 3.4 e 3.5.'),
  licao: [
    m7ls('Os lugares', [
      m7i('bank', 'banco'), m7i('hospital', 'hospital'), m7i('school', 'escola'), m7i('library', 'biblioteca'),
      m7i('pharmacy', 'farmácia'), m7i('supermarket', 'supermercado'), m7i('restaurant', 'restaurante'), m7i('park', 'parque'),
      m7i('bus station', 'rodoviária/ponto de ônibus'), m7i('train station', 'estação de trem'),
    ], '', { mapa: 'cidade1' }),
    m7ls('Onde fica?', [
      m7i('next to', 'ao lado de'), m7i('between ... and ...', 'entre ... e ...'), m7i('across from', 'do outro lado da rua, de frente para'),
      m7i('near', 'perto de'), m7i('far from', 'longe de'),
      m7i('Where is the bank?', 'Onde fica o banco?'), m7i('The bank is next to the hospital.', 'O banco fica ao lado do hospital.'),
    ], 'Across from = do outro lado da rua. O banco (em cima) está across from a farmácia (embaixo).', { mapa: 'cidade1' }),
  ],
  rodadas: [
    m7mcq('Where is the bank?', { mapa: 'cidade1' }, 'It is next to the hospital.', ['It is next to the park.', 'It is next to the pharmacy.', 'It is next to the restaurant.'], 'O banco está ao lado do hospital (mesma fileira). A farmácia fica do outro lado da rua.', 'Olhe a mesma fileira.'),
    m7mcq('Where is the supermarket?', { mapa: 'cidade1' }, 'It is between the pharmacy and the restaurant.', ['It is between the bank and the school.', 'It is between the park and the library.', 'It is next to the bank.'], 'O supermercado fica entre a farmácia e o restaurante.', 'Entre dois lugares.'),
    m7mcq('Which place is across from the school?', { mapa: 'cidade1' }, 'The restaurant', ['The bank', 'The library', 'The park'], 'A escola (em cima) está de frente para o restaurante (embaixo).', 'Mesma coluna, outro lado da rua.'),
    m7mcq('Where is the hospital?', { mapa: 'cidade1' }, 'It is between the bank and the school.', ['It is next to the park.', 'It is across from the bank.', 'It is between the pharmacy and the park.'], 'O hospital fica entre o banco e a escola.', ''),
    m7multi('Marque as 2 frases verdadeiras sobre o mapa.', { mapa: 'cidade1' }, ['The pharmacy is next to the supermarket.', 'The library is next to the school.'], ['The park is next to the bank.', 'The hospital is next to the park.'], 'A farmácia está ao lado do supermercado; a biblioteca, ao lado da escola.', ''),
    m7mcq('Where is the park?', { mapa: 'cidade1' }, 'It is next to the restaurant.', ['It is next to the library.', 'It is next to the hospital.', 'It is across from the bank.'], 'O parque fica ao lado do restaurante (e de frente para a biblioteca).', ''),
    m7mcq('Which place is across from the pharmacy?', { mapa: 'cidade1' }, 'The bank', ['The school', 'The park', 'The supermarket'], 'O banco está de frente para a farmácia.', ''),
  ],
};

MMJ7_JOGOS['3.2'] = {
  etapa: 3, num: '3.2', nome: 'Onde está?', imagem: false, hab: 'gramatica',
  desc: 'Descrições com on, under, between, behind, in front of e across from.',
  ficha: m7ficha(
    'Preposições de lugar: on, under, between, behind, in front of, across from.',
    'Objetos (Fase 01) e lugares (3.1).',
    'book, table, bag, chair, door.',
    'Cada preposição com uma cena.',
    'Escolher a frase que descreve a cena.',
    'Frases em português para o inglês.',
    'Lugares e objetos.'),
  licao: [
    m7ls('Cenas', [
      m7i('The book is on the table.', 'O livro está em cima da mesa.'), m7i('The bag is under the table.', 'A bolsa está embaixo da mesa.'),
      m7i('The hospital is between the bank and the school.', 'O hospital fica entre o banco e a escola.'),
      m7i('The boy is behind the door.', 'O menino está atrás da porta.'), m7i('The bag is in front of the chair.', 'A bolsa está na frente da cadeira.'),
    ], 'On = em cima (encostado). Under = embaixo. Behind = atrás. In front of = na frente de.', { mapa: 'obj_on' }),
  ],
  rodadas: [
    m7mcq('Where is the book?', { mapa: 'obj_on' }, 'The book is on the table.', ['The book is under the table.', 'The book is behind the table.', 'The book is next to the table.'], 'O livro está em cima da mesa.', 'Ele está acima.'),
    m7mcq('The bag is ___ the table.', { mapa: 'obj_under', frase: 'The bag is ___ the table.' }, 'under', ['on', 'between', 'in front of'], 'A bolsa está embaixo: under.', ''),
    m7mcq('The hospital is ___ the bank and the school.', { mapa: 'obj_between', frase: 'The hospital is ___ the bank and the school.' }, 'between', ['behind', 'under', 'in'], 'Fica no meio dos dois: between.', ''),
    m7mcq('"O menino está atrás da porta."', {}, 'The boy is behind the door.', ['The boy is in front of the door.', 'The boy is under the door.', 'The boy is on the door.'], 'Atrás = behind.', 'Atrás = behind.'),
    m7mcq('"A bolsa está na frente da cadeira."', {}, 'The bag is in front of the chair.', ['The bag is behind the chair.', 'The bag is under the chair.', 'The bag is between the chair.'], 'Na frente de = in front of.', ''),
    m7mcq('"O banco fica do outro lado da rua, de frente para a farmácia."', { mapa: 'cidade1' }, 'The bank is across from the pharmacy.', ['The bank is next to the pharmacy.', 'The bank is between the pharmacy and the park.', 'The bank is behind the pharmacy.'], 'Do outro lado da rua = across from.', ''),
    m7multi('Marque as 2 frases verdadeiras sobre o mapa.', { mapa: 'cidade1' }, ['The bank is next to the hospital.', 'The school is next to the library.'], ['The hospital is across from the bank.', 'The park is next to the school.'], 'Banco e hospital são vizinhos; escola e biblioteca também.', ''),
  ],
};

MMJ7_JOGOS['3.3'] = {
  etapa: 3, num: '3.3', nome: 'Siga as instruções', imagem: false, hab: 'leitura',
  desc: 'Leia instruções de caminho e descubra onde você chega.',
  ficha: m7ficha(
    'Go straight ahead, stop here, cross the street, on your left/right.',
    'Lugares (3.1) e ordinais (first, second, third).',
    'left, right, straight, building.',
    'Regra de leitura do mapa: você anda da esquerda para a direita.',
    'Instruções curtas com dica.',
    'Instruções sem dica.',
    'Outras posições do mapa.'),
  licao: [
    m7ls('Instruções', [
      m7i('Go straight ahead.', 'Siga em frente.'), m7i('Turn left.', 'Vire à esquerda.'), m7i('Turn right.', 'Vire à direita.'),
      m7i('Cross the street.', 'Atravesse a rua.'), m7i('Stop here.', 'Pare aqui.'),
      m7i('It is on your left.', 'Fica à sua esquerda.'), m7i('It is on your right.', 'Fica à sua direita.'),
      m7i('first, second, third, fourth, last', 'primeiro, segundo, terceiro, quarto, último'),
    ], 'No mapa você caminha pela Main Street da esquerda para a direita (→). A fileira de cima fica à sua ESQUERDA; a de baixo, à sua DIREITA.', { mapa: 'cidade1' }),
  ],
  rodadas: [
    m7mcq('Onde você para?', { mapa: 'cidade1', texto: 'Go straight ahead.\nStop at the second building on your left.' }, 'The hospital', ['The school', 'The supermarket', 'The bank'], 'Esquerda = fileira de cima; o segundo prédio é o hospital.', 'Esquerda = cima.'),
    m7mcq('Onde você para?', { mapa: 'cidade1', texto: 'Go straight ahead.\nStop at the third building on your right.' }, 'The restaurant', ['The pharmacy', 'The school', 'The park'], 'Direita = fileira de baixo; o terceiro prédio é o restaurante.', 'Direita = baixo.'),
    m7mcq('Onde você para?', { mapa: 'cidade1', texto: 'Go straight ahead.\nStop at the first building on your left.' }, 'The bank', ['The pharmacy', 'The hospital', 'The library'], 'Primeiro à esquerda: o banco.', ''),
    m7mcq('Onde você para?', { mapa: 'cidade1', texto: 'Go straight ahead.\nStop at the fourth building on your left.' }, 'The library', ['The park', 'The school', 'The restaurant'], 'Quarto à esquerda: a biblioteca.', ''),
    m7mcq('Qual instrução leva ao parque?', { mapa: 'cidade1' }, 'Go straight ahead. The park is the last building on your right.', ['Go straight ahead. The park is the last building on your left.', 'Go straight ahead. The park is the first building on your right.', 'Go straight ahead. The park is the second building on your left.'], 'O parque é o último prédio da fileira de baixo (direita).', ''),
    m7order('Ponha a instrução em ordem.', {}, ['Go straight ahead.', 'Stop at the supermarket.', 'It is on your right.'], 'Primeiro andar, depois parar, depois dizer o lado.', ''),
    m7mcq('"Atravesse a rua."', {}, 'Cross the street.', ['Turn left.', 'Stop here.', 'Go straight ahead.'], 'Cross the street.', ''),
    m7mcq('"Pare aqui."', {}, 'Stop here.', ['Turn right.', 'Cross the street.', 'Go straight ahead.'], 'Stop here.', ''),
  ],
};

MMJ7_JOGOS['3.4'] = {
  etapa: 3, num: '3.4', nome: 'O que existe neste lugar?', imagem: false, hab: 'gramatica',
  desc: 'There is e There are: descreva o que existe no mapa.',
  ficha: m7ficha(
    'There is (um) e There are (vários); Is there...? Yes, there is / No, there isn\'t.',
    'Lugares (3.1) e plural.',
    'restaurant(s), park, bank, school, bus station.',
    'There is com singular e There are com plural, com o mapa.',
    'Contar e escolher a frase.',
    'Perguntas e respostas curtas.',
    'Outro mapa.'),
  licao: [
    m7ls('There is / There are', [
      m7i('There is a hospital.', 'Há um hospital.'), m7i('There are two restaurants.', 'Há dois restaurantes.'),
      m7i('There is a park near the school.', 'Há um parque perto da escola.'),
      m7i('Is there a bank near here?', 'Há um banco perto daqui?'), m7i('Yes, there is.', 'Sim, há.'), m7i("No, there isn't.", 'Não, não há.'),
    ], 'There is + um só. There are + dois ou mais.', { mapa: 'cidade2' }),
  ],
  rodadas: [
    m7mcq('Quantos restaurantes há no mapa?', { mapa: 'cidade2' }, 'There are two restaurants.', ['There is two restaurants.', 'There is one restaurant.', 'There are a restaurant.'], 'Dois restaurantes: There are two restaurants.', 'Dois = are.'),
    m7mcq('Existe um parque?', { mapa: 'cidade2' }, 'There is a park.', ['There are a park.', 'There is two parks.', 'There are park.'], 'Um só: There is a park.', ''),
    m7mcq('There ___ a bank.', { mapa: 'cidade2', frase: 'There ___ a bank.' }, 'is', ['are', 'am', 'be'], 'Um banco: is.', ''),
    m7mcq('There ___ two restaurants.', { mapa: 'cidade2', frase: 'There ___ two restaurants.' }, 'are', ['is', 'am', 'be'], 'Dois: are.', ''),
    m7multi('Marque as 2 frases verdadeiras.', { mapa: 'cidade2' }, ['There is a bank.', 'There are two restaurants.'], ['There is a hospital.', 'There are two schools.'], 'Há um banco e dois restaurantes; não há hospital nem duas escolas.', ''),
    m7build('Descreva: "Há um parque perto da escola."', { mapa: 'cidade2' }, 'There is a park near the school', ['are', 'bank'], 'There is a park near the school.', ''),
    m7mcq('Is there a bus station near here?', { mapa: 'cidade2' }, 'Yes, there is.', ['Yes, there are.', 'No, there is.', 'Yes, it is.'], 'Há uma rodoviária no mapa.', ''),
    m7mcq('Is there a hospital near here?', { mapa: 'cidade2' }, "No, there isn't.", ["No, there aren't.", 'Yes, there is.', "No, it isn't."], 'Não há hospital neste mapa.', ''),
  ],
};

MMJ7_JOGOS['3.5'] = {
  etapa: 3, num: '3.5', nome: 'Guia da cidade', imagem: false, hab: 'interacao',
  desc: 'Ajude alguém a encontrar um destino: entenda a pergunta e escolha ou escreva a resposta.',
  ficha: m7ficha(
    'Responder perguntas de turista: Where is...? Is there...? How can I get to...?',
    'Todo o vocabulário da Etapa 03.',
    'next to, across from, straight ahead, on your left/right.',
    'Perguntas modelo com resposta.',
    'Escolher a resposta certa.',
    'Montar e escrever a resposta.',
    'Mesmo mapa, perguntas novas.'),
  licao: [
    m7ls('Perguntas do turista', [
      m7i('Excuse me, where is the bank?', 'Com licença, onde fica o banco?'), m7i('Is there a supermarket near here?', 'Há um supermercado perto daqui?'),
      m7i('How can I get to the library?', 'Como posso chegar à biblioteca?'), m7i('You are welcome.', 'De nada.'),
    ], 'Responda com uma frase de lugar (next to...) ou de caminho (Go straight ahead...).', { mapa: 'cidade1' }),
  ],
  rodadas: [
    m7mcq('Responda ao turista.', { mapa: 'cidade1', dialogo: [{ q: 'Tourist', t: 'Excuse me, where is the bank?' }, { q: 'You', gap: true }] }, 'It is next to the hospital.', ['It is next to the park.', 'It is next to the pharmacy.', 'It is on the hospital.'], 'O banco fica ao lado do hospital.', 'Veja a fileira de cima.'),
    m7mcq('Responda ao turista.', { mapa: 'cidade1', dialogo: [{ q: 'Tourist', t: 'Excuse me, is there a supermarket near here?' }, { q: 'You', gap: true }] }, 'Yes, there is. It is across from the hospital.', ["No, there isn't.", 'Yes, there is. It is next to the bank.', 'Yes, there are. It is across from the school.'], 'O supermercado fica de frente para o hospital.', ''),
    m7mcq('Responda ao turista.', { mapa: 'cidade1', dialogo: [{ q: 'Tourist', t: 'How can I get to the library?' }, { q: 'You', gap: true }] }, 'Go straight ahead. It is the last building on your left.', ['Go straight ahead. It is the last building on your right.', 'Go straight ahead. It is the first building on your left.', 'Turn left. It is next to the pharmacy.'], 'A biblioteca é o último prédio da fileira de cima (esquerda).', ''),
    m7mcq('Responda ao turista.', { mapa: 'cidade1', dialogo: [{ q: 'Tourist', t: 'How can I get to the park?' }, { q: 'You', gap: true }] }, 'Go straight ahead. It is the last building on your right.', ['Go straight ahead. It is the last building on your left.', 'Go straight ahead. It is the first building on your right.', 'Cross the street. It is next to the bank.'], 'O parque é o último prédio da fileira de baixo (direita).', ''),
    m7order('Ponha o diálogo em ordem.', {}, ['Excuse me, where is the pharmacy?', 'It is next to the supermarket.', 'Thank you!', "You're welcome."], 'Pergunta, resposta, agradecimento, resposta ao agradecimento.', ''),
    m7build('Monte a resposta: "A escola fica ao lado da biblioteca."', { mapa: 'cidade1' }, 'The school is next to the library', ['between', 'behind'], 'The school is next to the library.', ''),
    m7livre('Escreva em inglês onde fica o banco (use next to, near, across from ou between).', { mapa: 'cidade1' }, [['bank'], ['next to', 'near', 'across from', 'between']], 2, 'The bank is next to the hospital.', 'Duas ideias: o lugar (bank) e a posição.', 'Escreva "The bank is ..." com a posição.'),
  ],
};

MMJ7_JOGOS['3.6'] = {
  etapa: 3, num: '3.6', nome: 'Minha casa', imagem: false, hab: 'vocab',
  desc: 'Cômodos da casa e atividades domésticas, com um mapa da casa.',
  ficha: m7ficha(
    'Ambientes da casa e atividades domésticas: cook, sleep, take a shower, watch TV, clean, wash the dishes.',
    'Lugares (3.1), preposições (3.2) e verbos (Fase 04).',
    'bedroom, bathroom, kitchen, living room.',
    'Planta da casa com os nomes e uma atividade em cada cômodo.',
    'Onde se faz cada coisa.',
    'Descrever a planta e montar frases.',
    'Outras atividades nos mesmos cômodos.'),
  licao: [
    m7ls('A casa e o que fazemos em cada cômodo', [
      m7i('bedroom', 'quarto'), m7i('bathroom', 'banheiro'), m7i('kitchen', 'cozinha'), m7i('living room', 'sala de estar'),
      m7i('I sleep in the bedroom.', 'Eu durmo no quarto.'), m7i('I cook in the kitchen.', 'Eu cozinho na cozinha.'), m7i('I take a shower in the bathroom.', 'Eu tomo banho no banheiro.'),
      m7i('I watch TV in the living room.', 'Eu assisto TV na sala.'), m7i('I clean the house. / I wash the dishes.', 'Eu limpo a casa. / Eu lavo a louça.'),
    ], '', { mapa: 'casa' }),
  ],
  rodadas: [
    m7mcq('Where do you sleep?', { mapa: 'casa' }, 'I sleep in the bedroom.', ['I sleep in the kitchen.', 'I sleep in the bathroom.', 'I sleep in the living room.'], 'Dormir: quarto.', 'Qual cômodo é para dormir?'),
    m7mcq('Where do you cook?', { mapa: 'casa' }, 'I cook in the kitchen.', ['I cook in the bedroom.', 'I cook in the bathroom.', 'I cook in the living room.'], 'Cozinhar: cozinha.', ''),
    m7mcq('Where do you watch TV?', { mapa: 'casa' }, 'I watch TV in the living room.', ['I watch TV in the bathroom.', 'I watch TV in the kitchen.', 'I watch TV in the bedroom of.'], 'Assistir TV: sala.', ''),
    m7mcq('Qual frase é verdadeira sobre a planta?', { mapa: 'casa' }, 'The bathroom is next to the bedroom.', ['The bathroom is next to the kitchen.', 'The kitchen is next to the bathroom.', 'The living room is next to the bedroom.'], 'Banheiro e quarto ficam lado a lado.', ''),
    m7mcq('"Eu lavo a louça."', {}, 'I wash the dishes.', ['I washing the dishes.', 'I wash the dishes of.', 'I am wash the dishes.'], 'I wash the dishes.', ''),
    m7match('Ligue a atividade ao cômodo.', {}, [['cook', 'kitchen'], ['sleep', 'bedroom'], ['take a shower', 'bathroom'], ['watch TV', 'living room']], 'Cada atividade tem o seu lugar.', ''),
    m7build('Monte: "Eu tomo banho no banheiro."', {}, 'I take a shower in the bathroom', ['kitchen', 'takes'], 'I take a shower in the bathroom.', ''),
  ],
};

MMJ7_JOGOS['3.7'] = {
  etapa: 3, num: '3.7', nome: 'Aeroporto, estação e transportes', imagem: false, hab: 'leitura',
  desc: 'Leia painéis de voo e de trem e escolha o transporte e o trajeto.',
  ficha: m7ficha(
    'Aeroporto, estação e meios de transporte; trajetos e horários.',
    'Horas (1.6), lugares (3.1) e How can I get to...? (3.5).',
    'flight, gate, ticket, passport, platform, bus, train, taxi, by bus.',
    'Vocabulário de viagem e painéis ensinados.',
    'Ler painéis.',
    'Ordenar o caminho do aeroporto e escolher o transporte.',
    'Aeroporto e estação.'),
  licao: [
    m7ls('Viagem e transporte', [
      m7i('flight', 'voo'), m7i('gate', 'portão de embarque'), m7i('ticket', 'passagem/bilhete'), m7i('passport', 'passaporte'), m7i('suitcase', 'mala'),
      m7i('platform', 'plataforma'), m7i('bus', 'ônibus'), m7i('train', 'trem'), m7i('taxi', 'táxi'), m7i('plane', 'avião'),
      m7i('I go to work by bus.', 'Eu vou ao trabalho de ônibus.'), m7i('board the plane', 'embarcar no avião'),
    ], 'Com meios de transporte use by: by bus, by train, by taxi, by plane.'),
  ],
  rodadas: [
    m7mcq('Which gate?', { texto: '✈️ Flight BA 204\nGate 12 — 10:30' }, 'Gate 12', ['Gate 10', 'Gate 204', 'Gate 30'], 'Gate 12.', 'Procure Gate.'),
    m7mcq('What time is the flight?', { texto: '✈️ Flight BA 204\nGate 12 — 10:30' }, 'At 10:30.', ['At 12:00.', 'At 2:04.', 'At 10:12.'], 'O horário é 10:30.', ''),
    m7mcq('Where does the train leave from?', { texto: '🚆 Train to Boston\nPlatform 3 — 9:15' }, 'Platform 3', ['Platform 9', 'Gate 3', 'Platform 15'], 'Platform 3.', ''),
    m7mcq('"Eu vou ao trabalho de ônibus."', {}, 'I go to work by bus.', ['I go to work in bus.', 'I go to work by a bus.', 'I go work by bus.'], 'Go ... by bus.', ''),
    m7order('Ponha o caminho no aeroporto em ordem.', {}, ['Show your passport.', 'Check in your suitcase.', 'Go to the gate.', 'Board the plane.'], 'Passaporte, mala, portão, embarque.', ''),
    m7match('Ligue o emoji ao transporte.', {}, [['🚌', 'bus'], ['🚆', 'train'], ['🚕', 'taxi'], ['✈️', 'plane']], 'Os quatro meios de transporte.', ''),
    m7mcq('How can I get to the airport?', {}, 'You can take a taxi or a bus.', ['You are welcome.', 'It is $20.', 'I am at the airport.'], 'Resposta de caminho: take a taxi/bus.', ''),
  ],
};

MMJ7_JOGOS['3.8'] = {
  etapa: 3, num: '3.8', nome: 'Distâncias, endereços e serviços', imagem: false, hab: 'interacao',
  desc: 'How far...? Endereços e onde resolver cada coisa: padaria, correio, delegacia.',
  ficha: m7ficha(
    'Distâncias, endereços e serviços públicos.',
    'Números (1.6) e lugares (3.1).',
    'How far, kilometers, on foot, post office, bakery, police station.',
    'Frases modelo para distância e serviço.',
    'Onde fazer cada coisa.',
    'Perguntas e respostas completas.',
    'Mesmas estruturas, lugares novos.'),
  licao: [
    m7ls('Distância e endereço', [
      m7i('How far is the station?', 'A que distância fica a estação?'), m7i('It is two kilometers from here.', 'Fica a dois quilômetros daqui.'), m7i('It is ten minutes on foot.', 'Fica a dez minutos a pé.'),
      m7i('I live at 25 Main Street.', 'Eu moro na Main Street, 25.'),
    ], 'O número vem antes do nome da rua.'),
    m7ls('Serviços e estabelecimentos', [
      m7i('bakery', 'padaria'), m7i('post office', 'correio'), m7i('police station', 'delegacia'), m7i('hospital', 'hospital'), m7i('library', 'biblioteca'),
      m7i('Where can I buy bread? At the bakery.', 'Onde posso comprar pão? Na padaria.'),
    ], ''),
  ],
  rodadas: [
    m7mcq('How far is the station?', { texto: 'STATION — 2 km — 10 min on foot' }, 'It is two kilometers from here.', ['It is two dollars.', 'It is at two o\'clock.', 'It is two floors.'], '2 km = dois quilômetros.', ''),
    m7mcq('Qual é o endereço?', { ouvir: 'I live at twenty-five Main Street.' }, '25 Main Street', ['15 Main Street', '25 Park Street', '52 Main Street'], 'Twenty-five = 25.', M7_OUV),
    m7mcq('Where can I buy bread?', {}, 'At the bakery.', ['At the bank.', 'At the post office.', 'At the library.'], 'Pão: padaria.', ''),
    m7mcq('Where can I send a letter?', {}, 'At the post office.', ['At the bakery.', 'At the hospital.', 'At the school.'], 'Carta: correio.', ''),
    m7mcq('Where can I ask the police for help?', {}, 'At the police station.', ['At the bakery.', 'At the library.', 'At the park.'], 'Police station = delegacia.', ''),
    m7match('Ligue o serviço ao lugar.', {}, [['buy bread', 'bakery'], ['send a letter', 'post office'], ['borrow a book', 'library'], ['see a doctor', 'hospital']], 'Cada serviço tem o seu lugar.', ''),
    m7build('Monte: "A que distância fica a estação?"', {}, 'How far is the station', ['many', 'old'], 'How far is the station?', ''),
  ],
};

MMJ7_JOGOS['3.9'] = {
  etapa: 3, num: '3.9', nome: 'Que pergunta é essa?', imagem: false, hab: 'gramatica',
  desc: 'What, where, when, who, why e how: ligue a resposta à pergunta certa.',
  ficha: m7ficha(
    'Perguntas com what, where, when, who, why e how.',
    'Respostas curtas das fases anteriores.',
    'what, where, when, who, why, how.',
    'Cada palavra de pergunta ligada a um tipo de resposta.',
    'Escolher a palavra pela resposta.',
    'Completar perguntas.',
    'Mesmas palavras em contextos diferentes.'),
  licao: [
    m7ls('Palavras de pergunta', [
      m7i('What', 'o quê (coisa): What is it? — A book.'), m7i('Where', 'onde (lugar): Where is it? — At the bank.'), m7i('When', 'quando (tempo): When is it? — On Saturday.'),
      m7i('Who', 'quem (pessoa): Who is he? — My brother.'), m7i('Why', 'por que (motivo): Why? — Because I am tired.'), m7i('How', 'como (modo): How? — By bus.'),
    ], 'Pense na resposta: coisa, lugar, tempo, pessoa, motivo ou modo.'),
  ],
  rodadas: [
    m7mcq('A resposta é: "At the bank." Qual pergunta?', {}, 'Where', ['When', 'Who', 'Why'], 'Lugar → where.', 'Lugar.'),
    m7mcq('A resposta é: "On Saturday." Qual pergunta?', {}, 'When', ['Where', 'Who', 'How'], 'Tempo → when.', 'Tempo.'),
    m7mcq('A resposta é: "My brother." Qual pergunta?', {}, 'Who', ['What', 'When', 'Why'], 'Pessoa → who.', 'Pessoa.'),
    m7mcq('A resposta é: "Because I am tired." Qual pergunta?', {}, 'Why', ['How', 'Where', 'Who'], 'Motivo → why.', ''),
    m7mcq('A resposta é: "It is a book." Qual pergunta?', {}, 'What', ['Where', 'When', 'Who'], 'Coisa → what.', ''),
    m7mcq('A resposta é: "By bus." Qual pergunta?', {}, 'How', ['Why', 'When', 'Who'], 'Modo → how.', ''),
    m7mcq('___ is your name?', { frase: '___ is your name?' }, 'What', ['Where', 'When', 'Why'], 'What is your name?', ''),
    m7mcq('___ do you live?', { frase: '___ do you live?' }, 'Where', ['Who', 'What', 'Why'], 'Where do you live?', ''),
  ],
};

// ───────────────────────── ETAPA 04 · Compare, escolha e expresse suas preferências ─────────────────────────

MMJ7_JOGOS['4.1'] = {
  etapa: 4, num: '4.1', nome: 'Duelo de características', imagem: false, hab: 'gramatica',
  desc: 'Compare duas coisas com bigger, smaller, older, faster, cheaper, better.',
  ficha: m7ficha(
    'Comparativos: bigger/smaller, taller, older/younger, faster, cheaper, better + than.',
    'Adjetivos da Fase 05.',
    'big, small, old, young, fast, cheap, good.',
    'Pares comparados com o mapa e a frase modelo.',
    'Escolher a frase verdadeira.',
    'Montar e corrigir comparações.',
    'Pessoas, preços e velocidade.'),
  licao: [
    m7ls('Comparar com -er ... than', [
      m7i('big → bigger', 'grande → maior'), m7i('small → smaller', 'pequeno → menor'), m7i('tall → taller', 'alto → mais alto'),
      m7i('old → older / young → younger', 'velho → mais velho / jovem → mais jovem'), m7i('fast → faster / slow → slower', 'rápido → mais rápido / lento → mais lento'),
      m7i('cheap → cheaper', 'barato → mais barato'), m7i('expensive → more expensive', 'caro → mais caro (adjetivos longos usam more)'), m7i('good → better / bad → worse', 'bom → melhor / ruim → pior (irregulares)'),
      m7i('The first house is bigger than the second house.', 'A primeira casa é maior que a segunda.'),
    ], 'Sempre use than depois do comparativo.', { mapa: 'casas' }),
  ],
  rodadas: [
    m7mcq('Qual frase é verdadeira?', { mapa: 'casas' }, 'The first house is bigger than the second house.', ['The first house is smaller than the second house.', 'The second house is bigger than the first house.', 'The first house is bigger the second house.'], 'A primeira casa é maior; falta o than na última.', 'Compare os tamanhos.'),
    m7mcq('Qual frase é verdadeira?', { texto: 'Anna: 25 years old\nPaul: 30 years old' }, 'Paul is older than Anna.', ['Paul is younger than Anna.', 'Anna is older than Paul.', 'Paul is oldest than Anna.'], 'Paul tem 30, Anna 25.', ''),
    m7mcq('Qual frase é verdadeira?', { texto: 'Bag A: $20\nBag B: $30' }, 'Bag A is cheaper than bag B.', ['Bag A is more expensive than bag B.', 'Bag B is cheaper than bag A.', 'Bag A is cheaper bag B.'], 'A custa menos.', ''),
    m7mcq('Qual frase é verdadeira?', { texto: '🚗 car: 100 km/h\n🚲 bike: 20 km/h' }, 'The car is faster than the bike.', ['The bike is faster than the car.', 'The car is slower than the bike.', 'The car is more fast than the bike.'], 'O carro é mais rápido.', ''),
    m7mcq('Qual frase é verdadeira?', { texto: 'Pizza: ⭐⭐⭐⭐⭐\nSoup: ⭐⭐⭐' }, 'The pizza is better than the soup.', ['The pizza is worse than the soup.', 'The soup is better than the pizza.', 'The pizza is gooder than the soup.'], 'Good → better (irregular).', ''),
    m7mcq('Qual frase é verdadeira?', { texto: 'Tom: 1.80 m\nBen: 1.70 m' }, 'Tom is taller than Ben.', ['Tom is shorter than Ben.', 'Ben is taller than Tom.', 'Tom is more tall than Ben.'], 'Tom é mais alto.', ''),
    m7build('Monte a comparação das bolsas.', { mapa: 'bolsas' }, 'The blue bag is bigger than the red bag', ['smaller', 'then'], 'A azul é maior que a vermelha.', ''),
    m7fix('Ache o erro na comparação.', { mapa: 'bolsas' }, 'The red bag is bigger than the blue bag.', 'bigger', 'smaller', ['more big', 'biger'], 'A vermelha é a menor: smaller.', ''),
  ],
};

MMJ7_JOGOS['4.2'] = {
  etapa: 4, num: '4.2', nome: 'Encontre o melhor', imagem: false, hab: 'gramatica',
  desc: 'Superlativos: encontre o maior, o menor, o mais barato, o melhor.',
  ficha: m7ficha(
    'Superlativos: the biggest, the smallest, the oldest, the cheapest, the most expensive, the best, the worst.',
    'Comparativos (4.1).',
    'big, small, old, cheap, expensive, good, bad.',
    'Três itens e a pergunta Which ... is the ...?',
    'Escolher o item.',
    'Escolher e montar a frase.',
    'Idades, preços e notas.'),
  licao: [
    m7ls('Superlativos', [
      m7i('the biggest', 'o maior'), m7i('the smallest', 'o menor'), m7i('the oldest', 'o mais velho'), m7i('the cheapest', 'o mais barato'),
      m7i('the most expensive', 'o mais caro'), m7i('the best', 'o melhor'), m7i('the worst', 'o pior'),
      m7i('Which bag is the biggest?', 'Qual bolsa é a maior?'),
    ], 'Com três ou mais itens: the + -est (ou the most + adjetivo longo).', { mapa: 'bolsas' }),
  ],
  rodadas: [
    m7mcq('Which bag is the biggest?', { mapa: 'bolsas' }, 'The green bag', ['The red bag', 'The blue bag'], 'A verde é a maior.', 'Procure o tamanho maior.'),
    m7mcq('Which bag is the smallest?', { mapa: 'bolsas' }, 'The red bag', ['The blue bag', 'The green bag'], 'A vermelha é a menor.', ''),
    m7mcq('Which is the cheapest?', { texto: '🍎 apples — $5\n🥛 milk — $3\n🍞 bread — $2' }, 'The bread', ['The milk', 'The apples'], 'Pão custa $2.', ''),
    m7mcq('Which is the most expensive?', { texto: '🍎 apples — $5\n🥛 milk — $3\n🍞 bread — $2' }, 'The apples', ['The milk', 'The bread'], 'Maçãs custam $5.', ''),
    m7mcq('Who is the oldest?', { texto: 'Ana: 12\nLeo: 15\nMia: 9' }, 'Leo', ['Ana', 'Mia'], 'Leo tem 15.', ''),
    m7mcq('Which is the best?', { texto: 'Film A: ⭐⭐⭐\nFilm B: ⭐⭐⭐⭐⭐\nFilm C: ⭐⭐' }, 'Film B', ['Film A', 'Film C'], 'Cinco estrelas.', ''),
    m7mcq('Which is the worst?', { texto: 'Film A: ⭐⭐⭐\nFilm B: ⭐⭐⭐⭐⭐\nFilm C: ⭐⭐' }, 'Film C', ['Film A', 'Film B'], 'Duas estrelas.', ''),
    m7build('Monte: "A bolsa verde é a maior."', { mapa: 'bolsas' }, 'The green bag is the biggest', ['bigger', 'than'], 'The green bag is the biggest.', ''),
  ],
};

MMJ7_JOGOS['4.3'] = {
  etapa: 4, num: '4.3', nome: 'Laboratório de preferências', imagem: false, hab: 'leitura',
  desc: 'Entenda o que cada pessoa gosta ou não gosta: like, love, hate, prefer, favorite.',
  ficha: m7ficha(
    'like, love, hate, prefer, favorite; doesn\'t like (3ª pessoa).',
    'Alimentos e pessoas.',
    'apples, bananas, coffee, tea, football.',
    'Falas curtas com cada verbo.',
    'Perguntas sobre as falas.',
    'Corrigir a 3ª pessoa.',
    'Outras pessoas e gostos.'),
  licao: [
    m7ls('Gostos', [
      m7i('I like coffee.', 'Eu gosto de café.'), m7i('I love music.', 'Eu amo música.'), m7i("I don't like tea.", 'Eu não gosto de chá.'), m7i('I hate rain.', 'Eu odeio chuva.'),
      m7i('I prefer tea.', 'Eu prefiro chá.'), m7i('My favorite color is blue.', 'Minha cor favorita é azul.'),
      m7i('She likes coffee. / She doesn\'t like tea.', 'Ela gosta de café. / Ela não gosta de chá.'),
    ], 'Com he/she, o verbo ganha -s (likes) e a negativa vira doesn\'t like.'),
  ],
  rodadas: [
    m7mcq('O que a Anna NÃO gosta?', { frase: "Anna likes apples, but she doesn't like bananas." }, 'bananas', ['apples', 'coffee', 'tea'], "Doesn't like = não gosta.", 'Procure doesn\'t like.'),
    m7mcq('O que o Tom odeia?', { frase: 'Tom loves coffee. He hates tea.' }, 'tea', ['coffee', 'water', 'milk'], 'Hates = odeia.', ''),
    m7mcq('Quem prefere café?', { frase: 'Mia prefers tea. Her brother prefers coffee.' }, 'Her brother', ['Mia', 'Both of them', 'Nobody'], 'Her brother prefers coffee.', ''),
    m7match('Ligue o inglês ao português.', {}, [['I love coffee', 'Eu amo café'], ["I don't like tea", 'Eu não gosto de chá'], ['I hate rain', 'Eu odeio chuva'], ['I prefer tea', 'Eu prefiro chá']], 'Love = amar; don\'t like = não gostar; hate = odiar; prefer = preferir.', ''),
    m7multi('Marque as 2 frases verdadeiras.', { frase: "Leo likes football, but he doesn't like swimming. He loves music." }, ['Leo likes football.', 'Leo loves music.'], ['Leo likes swimming.', 'Leo hates music.'], 'Futebol: gosta. Música: ama.', ''),
    m7mcq('"Minha cor favorita é azul."', {}, 'My favorite color is blue.', ['I prefer color blue.', 'My favorite is blue color.', 'I am favorite blue.'], 'My favorite + coisa + is + ...', ''),
    m7fix('Ache o erro.', {}, 'She like coffee.', 'like', 'likes', ['liking', 'liked'], 'Com she: likes.', ''),
    m7fix('Ache o erro.', {}, "He don't like tea.", "don't", "doesn't", ['not', 'no'], "Com he: doesn't.", ''),
  ],
};

MMJ7_JOGOS['4.4'] = {
  etapa: 4, num: '4.4', nome: 'Escolha com justificativa', imagem: false, hab: 'escrita',
  desc: 'Escolha entre opções e explique por quê, com because, and e but.',
  ficha: m7ficha(
    'Conectores because, and, but para justificar escolhas.',
    'Comparativos e preferências.',
    'prefer, like, because, cheaper, delicious.',
    'Frases modelo e peças de palavras.',
    'Montar justificativas.',
    'Escrever a própria justificativa.',
    'Outros produtos e lugares.'),
  licao: [
    m7ls('Conectores', [
      m7i('I like coffee because it is delicious.', 'Gosto de café porque é delicioso.'),
      m7i('I prefer the blue bag because it is cheaper.', 'Prefiro a bolsa azul porque é mais barata.'),
      m7i('I prefer tea, but my sister likes coffee.', 'Prefiro chá, mas minha irmã gosta de café.'),
      m7i('I have a bag and a book.', 'Tenho uma bolsa e um livro.'),
    ], 'Because = porque (a razão). But = mas (contraste). And = e (soma).'),
  ],
  rodadas: [
    m7build('Monte: "Prefiro a bolsa azul porque é mais barata."', {}, 'I prefer the blue bag because it is cheaper', ['but', 'cheap'], 'I prefer the blue bag because it is cheaper.', 'Escolha + because + motivo.'),
    m7build('Monte: "Gosto de café porque é delicioso."', {}, 'I like coffee because it is delicious', ['but', 'tea'], 'I like coffee because it is delicious.', ''),
    m7build('Monte: "Prefiro chá, mas minha irmã gosta de café."', {}, 'I prefer tea but my sister likes coffee', ['because', 'like'], 'I prefer tea, but my sister likes coffee.', ''),
    m7mcq('I like pizza ___ it is delicious.', { frase: 'I like pizza ___ it is delicious.' }, 'because', ['but', 'and'], 'Because dá o motivo.', ''),
    m7mcq("I like tea ___ I don't like coffee.", { frase: "I like tea ___ I don't like coffee." }, 'but', ['because', 'and'], 'But marca contraste.', ''),
    m7mcq('I have a bag ___ a book.', { frase: 'I have a bag ___ a book.' }, 'and', ['because', 'but'], 'And soma dois itens.', ''),
    m7livre('Você prefere café ou chá? Escreva uma frase com because.', {}, [['prefer', 'like'], ['because']], 2, 'I prefer tea because it is delicious.', 'Escolha + because + motivo.', 'Comece com I prefer...'),
  ],
};

MMJ7_JOGOS['4.5'] = {
  etapa: 4, num: '4.5', nome: 'Perfil de escolhas', imagem: false, hab: 'leitura',
  desc: 'Leia o perfil de uma pessoa e descubra o que ela gosta e o que é melhor para ela.',
  ficha: m7ficha(
    'Interpretar perfis: gostos, desgostos e a melhor escolha.',
    'Etapa 04 inteira.',
    'like, hate, prefer, cheaper, better.',
    'Um perfil lido junto.',
    'Perguntas sobre o perfil.',
    'Escolher a melhor opção e justificar.',
    'Um segundo perfil.'),
  licao: [
    m7ls('Ler um perfil', [
      m7i('Sara likes tea and books. She does not like coffee. She prefers cheap things.', 'Sara gosta de chá e livros. Não gosta de café. Prefere coisas baratas.'),
    ], 'Em um perfil, procure: o que gosta, o que não gosta e o que prefere.'),
  ],
  rodadas: [
    m7mcq('What does Sara like?', { texto: 'Sara\nLikes: tea, books\nDoes not like: coffee\nPrefers: cheap things' }, 'Tea and books', ['Coffee and books', 'Tea and music', 'Coffee and tea'], 'Likes: tea, books.', 'Leia Likes.'),
    m7mcq('Which drink is better for Sara?', { texto: 'Sara\nLikes: tea, books\nDoes not like: coffee\nPrefers: cheap things' }, 'Tea', ['Coffee', 'Both', 'None'], 'Ela gosta de chá e não gosta de café.', ''),
    m7mcq('Which bag is better for Sara?', { texto: 'Sara prefers cheap things.\nBag A: $15\nBag B: $40' }, 'Bag A, because it is cheaper.', ['Bag B, because it is cheaper.', 'Bag A, because it is more expensive.', 'Bag B, because it is the best.'], 'Sara prefere o barato: Bag A.', ''),
    m7mcq('Which activity is better for Dan?', { texto: 'Dan\nLoves: sports, sun\nHates: cold weather' }, 'Football in the sun', ['Skiing in the snow', 'Reading in the cold', 'Swimming in cold water'], 'Dan ama esporte e sol e odeia frio.', ''),
    m7mcq('What does Dan hate?', { texto: 'Dan\nLoves: sports, sun\nHates: cold weather' }, 'Cold weather', ['Sports', 'The sun', 'Football'], 'Hates: cold weather.', ''),
    m7livre('Escreva uma frase dizendo o que a Sara gosta.', { texto: 'Sara\nLikes: tea, books\nDoes not like: coffee' }, [['sara', 'she'], ['likes', 'love', 'loves'], ['tea', 'book']], 2, 'Sara likes tea and books.', 'Sujeito + likes + o que gosta.', 'Sara likes ...'),
  ],
};

MMJ7_JOGOS['4.6'] = {
  etapa: 4, num: '4.6', nome: 'Compare roupas, lugares e atividades', imagem: false, hab: 'gramatica',
  desc: 'Comparativos e superlativos aplicados a roupas, lugares e atividades.',
  ficha: m7ficha(
    'Comparar roupas, lugares e atividades: cheaper, nearer, farther, more exciting, the most comfortable.',
    'Comparativos e superlativos (4.1 e 4.2).',
    'nearer, farther, more exciting, comfortable.',
    'Novos adjetivos ensinados antes de usar.',
    'Comparar com dados na tela.',
    'Corrigir e montar comparações.',
    'Roupas, lugares e atividades.'),
  licao: [
    m7ls('Novos comparativos', [
      m7i('near → nearer', 'perto → mais perto'), m7i('far → farther', 'longe → mais longe'), m7i('exciting → more exciting', 'emocionante → mais emocionante'),
      m7i('comfortable → more comfortable / the most comfortable', 'confortável → mais confortável / o mais confortável'),
    ], 'Adjetivos longos usam more e the most.'),
  ],
  rodadas: [
    m7mcq('Qual frase é verdadeira?', { texto: '🧥 red jacket — $60\n🧥 blue jacket — $45' }, 'The blue jacket is cheaper than the red jacket.', ['The blue jacket is more expensive than the red jacket.', 'The red jacket is cheaper than the blue jacket.', 'The blue jacket is cheaper the red jacket.'], 'Blue: $45 < $60.', 'Compare os preços.'),
    m7mcq('Qual frase é verdadeira?', { texto: 'Park: 5 minutes\nMuseum: 20 minutes' }, 'The park is nearer than the museum.', ['The park is farther than the museum.', 'The museum is nearer than the park.', 'The park is more near than the museum.'], 'O parque está a 5 minutos.', ''),
    m7mcq('"Futebol é mais emocionante que xadrez."', {}, 'Football is more exciting than chess.', ['Football is exciting than chess.', 'Football is excitinger than chess.', 'Football is more exciting chess.'], 'More exciting than.', ''),
    m7mcq('Which is the most comfortable?', { texto: 'Chair A: ⭐⭐\nChair B: ⭐⭐⭐⭐\nChair C: ⭐⭐⭐' }, 'Chair B', ['Chair A', 'Chair C'], 'Mais estrelas = mais confortável.', ''),
    m7fix('Ache o erro.', {}, 'This hat is cheapest than that hat.', 'cheapest', 'cheaper', ['cheap', 'more cheap'], 'Para duas coisas: cheaper than.', ''),
    m7build('Monte: "Este chapéu é mais barato que aquele chapéu."', {}, 'This hat is cheaper than that hat', ['cheapest', 'then'], 'This hat is cheaper than that hat.', ''),
  ],
};

MMJ7_JOGOS['4.7'] = {
  etapa: 4, num: '4.7', nome: 'Concordo ou discordo', imagem: false, hab: 'interacao',
  desc: 'Concorde e discorde de forma simples e dê sua opinião.',
  ficha: m7ficha(
    'I think..., In my opinion..., I agree / I don\'t agree, Me too / Me neither.',
    'Preferências (4.3) e justificativas (4.4).',
    'think, opinion, agree, me too, me neither.',
    'Falas modelo com resposta.',
    'Escolher a resposta de concordância.',
    'Opinar sobre opções.',
    'Gostos e produtos diferentes.'),
  licao: [
    m7ls('Concordar e discordar', [
      m7i('I think the park is better.', 'Eu acho que o parque é melhor.'), m7i('In my opinion, the film is great.', 'Na minha opinião, o filme é ótimo.'),
      m7i('I agree.', 'Eu concordo.'), m7i("I don't agree.", 'Eu não concordo.'), m7i('Me too.', 'Eu também (concordo com algo positivo).'), m7i('Me neither.', 'Eu também não (concordo com algo negativo).'),
      m7i('What do you think?', 'O que você acha?'),
    ], 'Me too responde a "gosto"; Me neither responde a "não gosto".'),
  ],
  rodadas: [
    m7mcq('A: I like pizza.  B: ___', { dialogo: [{ q: 'A', t: 'I like pizza.' }, { q: 'B', gap: true }] }, 'Me too.', ['Me neither.', "I don't.", 'I am pizza.'], 'Gosta também: Me too.', 'Ele gosta; você também.'),
    m7mcq("A: I don't like coffee.  B: ___", { dialogo: [{ q: 'A', t: "I don't like coffee." }, { q: 'B', gap: true }] }, 'Me neither.', ['Me too.', 'Yes, I do.', 'I agree coffee.'], 'Também não gosta: Me neither.', ''),
    m7mcq('B diz "I agree." O que isso significa?', { dialogo: [{ q: 'A', t: 'The film is great.' }, { q: 'B', t: 'I agree.' }] }, 'B concorda.', ['B discorda.', 'B não ouviu.', 'B quer sair.'], 'I agree = concordo.', ''),
    m7mcq('B concorda?', { dialogo: [{ q: 'A', t: 'This bag is the best.' }, { q: 'B', t: "I don't agree. I think the blue bag is better." }] }, 'Não, B discorda.', ['Sim, B concorda.', 'B não opina.', 'B compra a bolsa.'], "I don't agree = discordo.", ''),
    m7mcq('"Na minha opinião, o parque é melhor."', {}, 'In my opinion, the park is better.', ['In my opinion, the park is best.', 'I opinion, the park is better.', 'In my opinion the park better is.'], 'In my opinion, ...', ''),
    m7build('Monte: "Eu acho que a jaqueta azul é mais bonita."', {}, 'I think the blue jacket is nicer', ['are', 'nice'], 'I think the blue jacket is nicer.', ''),
    m7livre('O que você acha de pizza? Dê sua opinião.', {}, [['i think', 'in my opinion', 'i like', 'i love'], ['pizza']], 2, 'I think pizza is delicious.', 'Opinião + pizza.', 'I think...'),
  ],
};

MMJ7_JOGOS['4.8'] = {
  etapa: 4, num: '4.8', nome: 'Conectores: so e then', imagem: false, hab: 'gramatica',
  desc: 'Ligue ideias: so (por isso), then (depois), porque e mas.',
  ficha: m7ficha(
    'Conectores so e then, revendo and, but e because.',
    'Conectores da Etapa 4.4.',
    'so, then, because, but, and.',
    'Cada conector com uma pequena história.',
    'Completar lacunas.',
    'Ordenar uma sequência e escrever.',
    'Rotina, clima e sentimentos.'),
  licao: [
    m7ls('so e then', [
      m7i('I am hungry, so I eat a sandwich.', 'Estou com fome, por isso como um sanduíche. (resultado)'),
      m7i('First I cook, then I eat.', 'Primeiro eu cozinho, depois eu como. (sequência)'),
      m7i('I stay at home because it is raining.', 'Fico em casa porque está chovendo. (motivo)'),
    ], 'Because dá o motivo; so dá a consequência; then mostra a ordem dos fatos.'),
  ],
  rodadas: [
    m7mcq('I am hungry, ___ I eat a sandwich.', { frase: 'I am hungry, ___ I eat a sandwich.' }, 'so', ['but', 'because'], 'Fome → consequência: so.', ''),
    m7mcq('First I cook, ___ I eat.', { frase: 'First I cook, ___ I eat.' }, 'then', ['so', 'but'], 'Sequência: then.', ''),
    m7mcq('I stay at home ___ it is raining.', { frase: 'I stay at home ___ it is raining.' }, 'because', ['so', 'then'], 'Motivo: because.', ''),
    m7mcq("I like tea ___ I don't like coffee.", { frase: "I like tea ___ I don't like coffee." }, 'but', ['so', 'then'], 'Contraste: but.', ''),
    m7build('Monte: "Está frio, então eu uso uma jaqueta."', {}, 'It is cold so I wear a jacket', ['because', 'then'], 'It is cold, so I wear a jacket.', ''),
    m7order('Ponha a sequência em ordem.', {}, ['I wake up.', 'Then I have breakfast.', 'Then I go to work.'], 'A ordem do dia.', ''),
    m7livre('Escreva uma frase com so (sentimento + consequência).', {}, [['so'], ['tired', 'hungry', 'cold', 'hot', 'sick', 'thirsty']], 2, 'I am tired, so I go to bed.', 'Sentimento + so + ação.', 'I am tired, so...'),
  ],
};

// ───────────────────────── ETAPA 05 · Planeje, escolha e descubra possibilidades ─────────────────────────

MMJ7_JOGOS['5.1'] = {
  etapa: 5, num: '5.1', nome: 'O que você consegue fazer?', imagem: false, hab: 'leitura',
  desc: 'Can e can\'t: o que cada pessoa consegue ou não consegue fazer.',
  ficha: m7ficha(
    'can e can\'t para habilidades.',
    'Verbos da Fase 04.',
    'swim, drive, play the guitar, sleep, open.',
    'Pessoas com habilidades.',
    'Perguntas sobre quem pode o quê.',
    'Montar frases com can e can\'t.',
    'Outras atividades.'),
  licao: [
    m7ls('Can e can\'t', [
      m7i('John can swim.', 'John sabe/consegue nadar.'), m7i("Mary can't drive.", 'Mary não sabe/não consegue dirigir.'), m7i('Peter can play the guitar.', 'Peter sabe tocar violão.'),
    ], 'Depois de can, o verbo fica sem -s e sem to: she can swim.'),
  ],
  rodadas: [
    m7mcq('Who can swim?', { texto: "John can swim.\nMary can't drive.\nPeter can play the guitar." }, 'John', ['Mary', 'Peter', 'Nobody'], 'John can swim.', ''),
    m7mcq("Who can't drive?", { texto: "John can swim.\nMary can't drive.\nPeter can play the guitar." }, 'Mary', ['John', 'Peter', 'Everybody'], "Mary can't drive.", ''),
    m7match('Ligue cada pessoa à habilidade.', { texto: "John can swim.\nMary can't drive.\nPeter can play the guitar." }, [['John', 'can swim'], ['Mary', "can't drive"], ['Peter', 'can play the guitar']], 'Leia a lista e ligue.', ''),
    m7multi('Marque as 2 frases verdadeiras.', { texto: "John can swim.\nMary can't drive.\nPeter can play the guitar." }, ['Peter can play the guitar.', "Mary can't drive."], ['Mary can swim.', "John can't swim."], 'Só essas duas estão na lista.', ''),
    m7mcq('"Ele sabe nadar."', {}, 'He can swim.', ['He cans swim.', 'He can swims.', 'He can to swim.'], 'Can + verbo base.', ''),
    m7mcq('"Eu não consigo dormir."', {}, "I can't sleep.", ["I don't can sleep.", 'I can sleeping.', 'I no can sleep.'], "Negativa: can't.", ''),
    m7build('Monte: "Mary não sabe dirigir."', {}, "Mary can't drive", ['cans', 'drives'], "Mary can't drive.", ''),
    m7fix('Ache o erro.', {}, 'She cans swim.', 'cans', 'can', ['canning', 'to can'], 'Can não ganha -s.', ''),
  ],
};

MMJ7_JOGOS['5.2'] = {
  etapa: 5, num: '5.2', nome: 'Laboratório de possibilidades', imagem: false, hab: 'interacao',
  desc: 'Perguntar e responder com can: Can you swim? Yes, I can. / No, I can\'t.',
  ficha: m7ficha(
    'Perguntas e respostas com can; pedir permissão (Can I...?).',
    '5.1.',
    'swim, play, open, window.',
    'Diálogos modelo.',
    'Escolher a resposta.',
    'Ordenar e montar perguntas.',
    'Novas atividades.'),
  licao: [
    m7ls('Perguntar com can', [
      m7i('Can you swim?', 'Você sabe nadar?'), m7i('Yes, I can.', 'Sim, sei.'), m7i("No, I can't.", 'Não, não sei.'), m7i('Can I open the window?', 'Posso abrir a janela?'),
    ], 'Pergunta: Can + pessoa + verbo? A resposta curta repete can/can\'t.'),
  ],
  rodadas: [
    m7mcq('Leo não sabe nadar. Responda.', { dialogo: [{ q: 'Ana', t: 'Can you swim?' }, { q: 'Leo', gap: true }] }, "No, I can't.", ["No, I don't can.", 'Yes, I can.', 'No, I am not.'], "Resposta curta: No, I can't.", ''),
    m7mcq('Ana toca violão. Responda.', { dialogo: [{ q: 'Leo', t: 'Can you play the guitar?' }, { q: 'Ana', gap: true }] }, 'Yes, I can.', ['Yes, I do.', "No, I can't.", 'Yes, I am.'], 'Resposta curta: Yes, I can.', ''),
    m7order('Ponha o diálogo em ordem.', {}, ['Can you swim?', 'Yes, I can.', 'Can you swim fast?', "No, I can't."], 'Pergunta, resposta, nova pergunta, nova resposta.', ''),
    m7build('Monte: "Você sabe nadar?"', {}, 'Can you swim', ['do', 'swims'], 'Can you swim?', ''),
    m7mcq('"Posso abrir a janela?"', {}, 'Can I open the window?', ['I can open the window?', 'Do I can open the window?', 'Can open I the window?'], 'Can vem antes do sujeito na pergunta.', ''),
    m7fix('Ache o erro.', {}, 'Can she swims?', 'swims', 'swim', ['swimming', 'to swim'], 'Depois de can, verbo base.', ''),
    m7livre('Responda: Can you swim? (em inglês, com can ou can\'t)', {}, [['yes', 'no'], ['can', 'cant']], 2, "Yes, I can. / No, I can't.", 'Yes/No + can ou can\'t.', 'Comece com Yes ou No.'),
  ],
};

MMJ7_JOGOS['5.3'] = {
  etapa: 5, num: '5.3', nome: 'Conselhos, obrigações e proibições', imagem: false, hab: 'gramatica',
  desc: 'should, shouldn\'t, must, mustn\'t, have to e don\'t have to: cada um significa uma coisa.',
  ficha: m7ficha(
    'Conselho (should), obrigação (must/have to), proibição (mustn\'t) e ausência de necessidade (don\'t have to).',
    'Verbos e rotinas das fases anteriores.',
    'rest, eat, study, work, smoke.',
    'Uma lição por significado, com contraste.',
    'Situação para conselho.',
    'Regras e avisos.',
    'Misturar tudo.'),
  licao: [
    m7ls('Conselhos', [
      m7i('You should rest.', 'Você deveria descansar.'), m7i("You shouldn't eat too much sugar.", 'Você não deveria comer muito açúcar.'),
      m7i('You should see a doctor.', 'Você deveria ir ao médico.'), m7i('You should take an umbrella.', 'Você deveria levar um guarda-chuva.'),
    ], 'Should dá um conselho: é bom, mas ninguém é obrigado.'),
    m7ls('Obrigação, proibição e falta de necessidade', [
      m7i('You must wear a seat belt.', 'É obrigatório usar cinto.'), m7i("You mustn't smoke here.", 'É proibido fumar aqui.'),
      m7i("You don't have to work on Sunday.", 'Você não precisa trabalhar no domingo (não é necessário).'), m7i('I have to study today.', 'Eu tenho que estudar hoje.'),
    ], "Atenção: mustn't = é PROIBIDO. Don't have to = NÃO É NECESSÁRIO (mas pode, se quiser). Não são a mesma coisa."),
  ],
  rodadas: [
    m7mcq('Uma pessoa está muito cansada. Que conselho?', {}, 'You should rest.', ['You should run.', "You shouldn't sleep.", 'You should eat sugar.'], 'Cansado: descansar.', 'Cansaço pede descanso.'),
    m7mcq('Alguém está com fome. Que conselho?', {}, 'You should eat something.', ["You shouldn't eat.", 'You should study.', 'You should sleep.'], 'Fome: comer.', ''),
    m7mcq('Alguém está doente. Que conselho?', {}, 'You should see a doctor.', ["You shouldn't see a doctor.", 'You should go swimming.', 'You should eat more sugar.'], 'Doente: ir ao médico.', ''),
    m7mcq('Está chovendo e você vai sair.', {}, 'You should take an umbrella.', ["You shouldn't take an umbrella.", 'You should wear sunglasses.', 'You should go swimming.'], 'Chuva: guarda-chuva.', ''),
    m7mcq('"You shouldn\'t eat too much sugar." significa:', {}, 'Você não deveria comer muito açúcar.', ['Você não pode comer açúcar.', 'Você precisa comer açúcar.', 'Você comeu açúcar.'], "Shouldn't = não deveria (conselho).", ''),
    m7mcq('Proibido fumar aqui.', {}, "You mustn't smoke here.", ["You don't have to smoke here.", 'You must smoke here.', 'You should smoke here.'], "Proibição = mustn't.", ''),
    m7mcq('No domingo você não precisa trabalhar (se quiser, pode).', {}, "You don't have to work on Sunday.", ["You mustn't work on Sunday.", 'You must work on Sunday.', 'You should work on Sunday.'], "Não é necessário = don't have to.", ''),
    m7mcq('"You must wear a seat belt." significa:', {}, 'É obrigatório usar cinto.', ['É opcional usar cinto.', 'É proibido usar cinto.', 'Você deveria usar cinto, mas não precisa.'], 'Must = obrigação.', ''),
    m7match('Ligue a expressão ao significado.', {}, [['must', 'é obrigatório'], ["mustn't", 'é proibido'], ["don't have to", 'não é necessário'], ['should', 'é um bom conselho']], 'São quatro ideias diferentes.', ''),
  ],
};

MMJ7_JOGOS['5.4'] = {
  etapa: 5, num: '5.4', nome: 'Agenda do futuro', imagem: false, hab: 'escrita',
  desc: 'Transforme uma agenda em frases com going to.',
  ficha: m7ficha(
    'be going to para planos; marcadores: tomorrow, next week, this weekend.',
    'Rotinas e dias da semana.',
    'study, visit, play, travel.',
    'Agenda ligada a frases modelo.',
    'Montar frases da agenda.',
    'Escrever um plano seu.',
    'Outros planos.'),
  licao: [
    m7ls('Going to', [
      m7i("I'm going to study English on Monday.", 'Eu vou estudar inglês na segunda.'), m7i('She is going to visit her grandmother.', 'Ela vai visitar a avó.'),
      m7i('We are going to travel next week.', 'Nós vamos viajar na semana que vem.'), m7i('tomorrow, next week, next month, this weekend', 'amanhã, semana que vem, mês que vem, neste fim de semana'),
    ], 'am/is/are + going to + verbo.'),
  ],
  rodadas: [
    m7build('Monte frase da agenda de segunda.', { texto: 'Monday: Study English\nWednesday: Visit grandmother\nSaturday: Play football' }, "I'm going to study English on Monday", ['studying', 'at'], "I'm going to study English on Monday.", ''),
    m7mcq('Mia: What is she going to do on Wednesday?', { texto: 'Mia\nMonday: Study English\nWednesday: Visit grandmother\nSaturday: Play football' }, 'She is going to visit her grandmother.', ['She is going to play football.', 'She is going to study English.', 'She visits her grandmother yesterday.'], 'Wednesday: visit grandmother.', ''),
    m7mcq('When is Mia going to play football?', { texto: 'Mia\nMonday: Study English\nWednesday: Visit grandmother\nSaturday: Play football' }, 'On Saturday.', ['On Monday.', 'On Wednesday.', 'Yesterday.'], 'Saturday: play football.', ''),
    m7mcq('"Nós vamos viajar na próxima semana."', {}, 'We are going to travel next week.', ['We going to travel next week.', 'We are go to travel next week.', 'We are going travel next week.'], 'are + going to + verbo.', ''),
    m7mcq('They ___ going to watch a film tonight.', { frase: 'They ___ going to watch a film tonight.' }, 'are', ['is', 'am', 'do'], 'They → are.', ''),
    m7fix('Ache o erro.', {}, 'He is going to studies tomorrow.', 'studies', 'study', ['studying', 'studied'], 'Depois de going to: verbo base.', ''),
    m7build('Monte: "Ela vai estudar amanhã."', {}, 'She is going to study tomorrow', ['studies', 'was'], 'She is going to study tomorrow.', ''),
    m7livre('Escreva um plano seu para o sábado ou o fim de semana com going to.', {}, [['going to'], ['saturday', 'sunday', 'weekend', 'tomorrow', 'next']], 2, "I'm going to visit my friend on Saturday.", 'going to + verbo + quando.', "Comece com I'm going to..."),
  ],
};

MMJ7_JOGOS['5.5'] = {
  etapa: 5, num: '5.5', nome: 'Agora ou habitualmente?', imagem: false, hab: 'gramatica',
  desc: 'Present Simple (hábito) ou Present Continuous (agora): She works / She is working.',
  ficha: m7ficha(
    'Present Continuous (am/is/are + -ing) versus Simple Present.',
    'Simple Present e verbos.',
    'work, play, cook, study, drink.',
    'Dois tempos lado a lado.',
    'Classificar hábito ou agora.',
    'Completar e corrigir.',
    'Outros verbos.'),
  licao: [
    m7ls('Hábito e agora', [
      m7i('She works every day.', 'Ela trabalha todo dia. (hábito)'), m7i('She is working now.', 'Ela está trabalhando agora. (acontecendo)'),
      m7i('He plays football every Saturday.', 'Ele joga futebol todo sábado.'), m7i('He is playing football now.', 'Ele está jogando futebol agora.'),
      m7i('They are cooking.', 'Eles estão cozinhando.'),
    ], 'Hábito: verbo simples + every day/always. Agora: am/is/are + verbo-ing + now.'),
  ],
  rodadas: [
    m7mcq('A frase fala de hábito ou do que acontece agora? "She works every day."', {}, 'Hábito (todo dia)', ['Agora (neste momento)'], 'Every day = hábito.', ''),
    m7mcq('"She is working now."', {}, 'Agora (neste momento)', ['Hábito (todo dia)'], 'Is working + now = agora.', ''),
    m7mcq('"They are playing football."', {}, 'Agora (neste momento)', ['Hábito (todo dia)'], 'Are playing = acontecendo.', ''),
    m7mcq('"I study English on Mondays."', {}, 'Hábito (todo dia)', ['Agora (neste momento)'], 'On Mondays = hábito.', ''),
    m7mcq('Look! The boy ___ a cake.', { frase: 'Look! The boy ___ a cake.' }, 'is eating', ['eats', 'eating', 'are eating'], 'Look! = agora: is eating.', ''),
    m7mcq('He ___ coffee every morning.', { frase: 'He ___ coffee every morning.' }, 'drinks', ['is drinking', 'drinking', 'drink'], 'Every morning = hábito: drinks.', ''),
    m7build('Monte: "Eles estão jogando futebol agora."', {}, 'They are playing football now', ['play', 'is'], 'They are playing football now.', ''),
    m7fix('Ache o erro.', {}, 'She is cook now.', 'cook', 'cooking', ['cooks', 'cooked'], 'Is + verbo-ing.', ''),
    m7match('Ligue ao português.', {}, [['I am studying now.', 'Estou estudando agora.'], ['She works every day.', 'Ela trabalha todo dia.'], ['They are cooking.', 'Eles estão cozinhando.']], 'Verbo-ing = agora; verbo simples + every day = hábito.', ''),
  ],
};

MMJ7_JOGOS['5.6'] = {
  etapa: 5, num: '5.6', nome: 'Fim de semana e viagens', imagem: false, hab: 'escrita',
  desc: 'Planos de fim de semana e de viagem com going to.',
  ficha: m7ficha(
    'Planos de viagem: travel, book a hotel, pack, stay for three days.',
    'going to (5.4) e transportes (3.7).',
    'book, pack, stay, trip, hotel, for three days.',
    'Vocabulário de viagem ensinado antes dos planos.',
    'Entender um roteiro.',
    'Montar e escrever planos.',
    'Outros destinos e durações.'),
  licao: [
    m7ls('Planejar uma viagem', [
      m7i('I am going to book a hotel.', 'Eu vou reservar um hotel.'), m7i('We are going to pack the suitcases.', 'Nós vamos arrumar as malas.'),
      m7i('How long are you going to stay?', 'Quanto tempo você vai ficar?'), m7i("I'm going to stay for three days.", 'Vou ficar por três dias.'),
      m7i('She is going to travel by plane.', 'Ela vai viajar de avião.'),
    ], 'For + tempo diz a duração: for three days, for a week.'),
  ],
  rodadas: [
    m7build('Monte: "Nós vamos viajar para o Rio na próxima semana."', {}, 'We are going to travel to Rio next week', ['travelling', 'is'], 'We are going to travel to Rio next week.', ''),
    m7mcq('What is she going to do on Saturday?', { texto: 'Her plan\nFriday: pack the suitcase\nSaturday: take the train to the beach\nSunday: come back' }, 'She is going to take the train to the beach.', ['She is going to pack the suitcase.', 'She is going to come back.', 'She takes the train yesterday.'], 'Saturday: take the train to the beach.', ''),
    m7mcq('"Eu vou reservar um hotel."', {}, 'I am going to book a hotel.', ['I going to book a hotel.', 'I am go to book a hotel.', 'I am going book a hotel.'], 'am + going to + verbo.', ''),
    m7mcq('How long are you going to stay?', {}, "I'm going to stay for three days.", ['I stayed for three days yesterday.', 'It is three dollars.', 'I am three days.'], 'For three days.', ''),
    m7multi('Marque as 2 frases verdadeiras.', { texto: 'Max is going to travel by plane.\nHe is going to stay at a hotel for two days.' }, ['Max is going to travel by plane.', 'Max is going to stay for two days.'], ['Max is going to travel by train.', "Max is going to stay at his friend's house."], 'Plane e hotel por dois dias.', ''),
    m7fix('Ache o erro.', {}, 'We are going to traveling next week.', 'traveling', 'travel', ['traveled', 'travels'], 'Depois de going to: verbo base.', ''),
    m7livre('Escreva um plano de viagem com going to.', {}, [['going to'], ['travel', 'visit', 'stay', 'book', 'pack']], 2, 'I am going to travel to Rio and stay for three days.', 'going to + travel/stay/visit.', ''),
  ],
};

MMJ7_JOGOS['5.7'] = {
  etapa: 5, num: '5.7', nome: 'Calendário e compromissos', imagem: false, hab: 'leitura',
  desc: 'Leia uma agenda com dias, datas e horas e fale de obrigações com have to.',
  ficha: m7ficha(
    'Agenda: on + dia, at + hora, in + mês; have to / has to para obrigações.',
    'Horas e datas (1.6) e should/must (5.3).',
    'appointment, meeting, have to, has to, on Tuesday, at three.',
    'Frases de agenda ensinadas antes da leitura.',
    'Ler a agenda.',
    'Ouvir uma data e usar have to.',
    'Outros compromissos.'),
  licao: [
    m7ls('Agenda e obrigações', [
      m7i('I have a dentist appointment on Tuesday at 3 p.m.', 'Tenho consulta no dentista na terça às 15h.'),
      m7i('My appointment is in May.', 'Minha consulta é em maio.'), m7i('I have to go to the doctor.', 'Eu tenho que ir ao médico.'),
      m7i('She has to work on Saturday.', 'Ela tem que trabalhar no sábado.'),
    ], 'With he/she/it: has to. Com I/you/we/they: have to.'),
  ],
  rodadas: [
    m7mcq('When is the dentist?', { texto: 'Monday: Math class — 9:00\nTuesday: Dentist — 15:00\nFriday: Birthday party — 19:00' }, 'On Tuesday at 3 p.m.', ['On Monday at 9 a.m.', 'On Friday at 7 p.m.', 'On Tuesday at 5 p.m.'], 'Tuesday: Dentist — 15:00 = 3 p.m.', ''),
    m7mcq('What is on Friday?', { texto: 'Monday: Math class — 9:00\nTuesday: Dentist — 15:00\nFriday: Birthday party — 19:00' }, 'A birthday party.', ['A math class.', 'A dentist appointment.', 'Nothing.'], 'Friday: Birthday party.', ''),
    m7mcq('What time is the math class?', { texto: 'Monday: Math class — 9:00\nTuesday: Dentist — 15:00\nFriday: Birthday party — 19:00' }, 'At nine.', ['At three.', 'At seven.', 'At ten.'], '9:00 = nine.', ''),
    m7mcq('Quando é a consulta?', { ouvir: "My appointment is on May fifth at two o'clock." }, '5 de maio, às 2h', ['5 de março, às 2h', '15 de maio, às 2h', '5 de maio, às 12h'], 'May fifth, two o\'clock.', M7_OUV),
    m7mcq('"Eu tenho que ir ao médico na terça."', {}, 'I have to go to the doctor on Tuesday.', ['I have go to the doctor on Tuesday.', 'I has to go to the doctor on Tuesday.', 'I must to go to the doctor on Tuesday.'], 'I have to + verbo.', ''),
    m7mcq('She ___ to work on Saturday.', { frase: 'She ___ to work on Saturday.' }, 'has to', ['have to', 'must to', 'is to'], 'She → has to.', ''),
    m7build('Monte: "Eu tenho uma reunião às dez na segunda."', {}, 'I have a meeting at ten on Monday', ['am', 'in'], 'I have a meeting at ten on Monday.', ''),
  ],
};

MMJ7_JOGOS['5.8'] = {
  etapa: 5, num: '5.8', nome: 'Com que frequência?', imagem: false, hab: 'gramatica',
  desc: 'always, usually, often, sometimes, never e as perguntas e negativas do Simple Present.',
  ficha: m7ficha(
    'Advérbios de frequência, rotina e How often...?; negativas e perguntas no Simple Present.',
    'Simple Present e Present Continuous (5.5).',
    'always, usually, often, sometimes, never, wake up, get dressed, go to work.',
    'Escala de frequência e a posição do advérbio; do/does antes de usar.',
    'Comparar I always / I sometimes / I never.',
    'Organizar a rotina e corrigir perguntas.',
    'Hábitos diferentes, mesma estrutura.'),
  licao: [
    m7ls('Com que frequência?', [
      m7i('always', 'sempre (100%)'), m7i('usually', 'geralmente'), m7i('often', 'frequentemente'), m7i('sometimes', 'às vezes'), m7i('never', 'nunca (0%)'),
      m7i('I work every day.', 'Eu trabalho todos os dias.'), m7i('I sometimes work at night.', 'Às vezes trabalho à noite.'), m7i('I never work on Sundays.', 'Nunca trabalho aos domingos.'),
    ], 'O advérbio vem antes do verbo (I always study) e depois do be (She is never late).'),
    m7ls('Rotina, perguntas e negativas', [
      m7i('wake up, get dressed, go to work, study, cook, clean, sleep', 'acordar, vestir-se, ir ao trabalho, estudar, cozinhar, limpar, dormir'),
      m7i('How often do you study?', 'Com que frequência você estuda?'), m7i('I study three times a week.', 'Estudo três vezes por semana.'),
      m7i('Do you work on Sundays? No, I don\'t.', 'Você trabalha aos domingos? Não.'), m7i("She doesn't work on Sundays.", 'Ela não trabalha aos domingos.'), m7i('Does she work on Saturdays?', 'Ela trabalha aos sábados?'),
    ], 'Perguntas e negativas usam do/does e o verbo volta ao básico: Does she work? (sem -s).'),
  ],
  rodadas: [
    m7mcq('Qual frase diz que a pessoa NUNCA trabalha aos domingos?', {}, 'I never work on Sundays.', ['I work every day.', 'I sometimes work at night.', 'I always work on Sundays.'], 'Never = nunca.', 'Never = 0%.'),
    m7match('Ligue ao português.', {}, [['always', 'sempre'], ['usually', 'geralmente'], ['often', 'frequentemente'], ['sometimes', 'às vezes'], ['never', 'nunca']], 'Da escala mais alta à mais baixa.', ''),
    m7mcq('Todo santo dia, ela ___ toma café de manhã.', { frase: 'She ___ drinks coffee in the morning. (todos os dias)' }, 'always', ['never', 'sometimes'], 'Todos os dias = always.', ''),
    m7mcq('Ele chega atrasado 0% das vezes? Não: ele ___ chega no horário.', { frase: 'He is ___ late. (0% das vezes)' }, 'never', ['always', 'often'], 'Never = nunca.', ''),
    m7mcq('How often do you study?', {}, 'I study three times a week.', ['I am studying.', 'It is two dollars.', 'I studied yesterday.'], 'How often pede frequência.', ''),
    m7order('Organize a rotina do dia.', {}, ['I wake up.', 'I get dressed.', 'I go to work.', 'I cook dinner.', 'I sleep.'], 'Da manhã até a noite.', ''),
    m7mcq("Você nunca trabalha aos domingos. Responda: Do you work on Sundays?", {}, "No, I don't.", ["No, I doesn't.", 'No, I am not.', 'Yes, I do.'], "Resposta curta: No, I don't.", ''),
    m7fix('Ache o erro.', {}, 'Does she works on Saturdays?', 'works', 'work', ['working', 'worked'], 'Depois de does: verbo base.', ''),
  ],
};

// ───────────────────────── ETAPA 06 · Leia, escreva e utilize o inglês ─────────────────────────

MMJ7_JOGOS['6.1'] = {
  etapa: 6, num: '6.1', nome: 'Detetive de textos', imagem: false, hab: 'leitura',
  desc: 'Leia cardápios, placas, avisos e horários e ache as informações importantes.',
  ficha: m7ficha(
    'Ler textos do cotidiano: cardápio, placa, aviso, horário.',
    'Números, preços, comparativos e rotinas.',
    'open, close, menu, parking, bus.',
    'Um texto de cada tipo lido junto.',
    'Perguntas com dica.',
    'Perguntas sem dica.',
    'Outro tipo de texto.'),
  licao: [
    m7ls('Palavras de textos do dia a dia', [
      m7i('open', 'aberto / abre'), m7i('closed', 'fechado'), m7i('Monday to Friday', 'de segunda a sexta'), m7i('No parking', 'Proibido estacionar'),
      m7i('Be careful: wet floor', 'Cuidado: piso molhado'), m7i('menu', 'cardápio'), m7i('Open: 8:00–18:00', 'Aberto das 8h às 18h'),
    ], 'Em textos curtos, procure números, dias e palavras de aviso.'),
  ],
  rodadas: [
    m7mcq('How much is a tea?', { texto: 'CAFÉ SOL\nCoffee — $3\nTea — $2\nSandwich — $5\nOpen: 8:00–18:00' }, '$2', ['$3', '$5', '$8'], 'Tea — $2.', 'Procure Tea.'),
    m7mcq('Which is the most expensive?', { texto: 'CAFÉ SOL\nCoffee — $3\nTea — $2\nSandwich — $5\nOpen: 8:00–18:00' }, 'The sandwich', ['The tea', 'The coffee'], 'Sandwich — $5 é o maior preço.', ''),
    m7mcq('A que horas o café fecha?', { texto: 'CAFÉ SOL\nCoffee — $3\nTea — $2\nSandwich — $5\nOpen: 8:00–18:00' }, 'Às 18h', ['Às 8h', 'Às 12h', 'Às 20h'], 'Open: 8:00–18:00 = abre às 8h e fecha às 18h.', ''),
    m7mcq('Você pode estacionar no sábado?', { texto: 'NO PARKING\nMonday to Friday\n8:00 – 17:00' }, 'Sim, a proibição é de segunda a sexta', ['Não, nunca', 'Só às 8h', 'Só de segunda a sexta'], 'O aviso vale de segunda a sexta.', ''),
    m7mcq('O que significa o aviso?', { texto: 'BE CAREFUL\nWet floor' }, 'Cuidado: piso molhado', ['Piso novo', 'Proibido entrar', 'Saída de emergência'], 'Wet floor = piso molhado.', ''),
    m7mcq('Qual é o primeiro ônibus depois das 8h?', { texto: 'BUS 12\n7:30 · 8:30 · 9:30' }, '8:30', ['7:30', '9:30', '8:00'], 'O próximo depois das 8h é o das 8:30.', ''),
    m7mcq('Quando a loja está aberta?', { texto: 'SHOP\nOpen: Monday to Saturday\nClosed: Sunday' }, 'De segunda a sábado', ['Só no domingo', 'Todo dia', 'Só de segunda a sexta'], 'Closed: Sunday = fecha no domingo.', ''),
    m7multi('Marque as 2 informações do cardápio.', { texto: 'CAFÉ SOL\nCoffee — $3\nTea — $2\nSandwich — $5' }, ['Há café por $3.', 'Há sanduíche por $5.'], ['Há suco por $2.', 'O chá custa $5.'], 'Só coffee, tea e sandwich estão no cardápio.', ''),
  ],
};

MMJ7_JOGOS['6.2'] = {
  etapa: 6, num: '6.2', nome: 'Mensagens escondidas', imagem: false, hab: 'leitura',
  desc: 'Leia mensagens curtas e descubra quem escreveu, onde está, o que faz e o que espera.',
  ficha: m7ficha(
    'Compreender mensagens curtas (presente, passado e planos).',
    'Present Continuous, was/went, going to.',
    'park, school, supermarket, waiting, visit.',
    'Uma mensagem lida junto.',
    'Quem, onde, o quê.',
    'Mensagens com passado e planos.',
    'Pequena conversa escrita.'),
  licao: [
    m7ls('Ler uma mensagem', [
      m7i("Hi, Ana! I'm at the park. I'm waiting for you. See you soon!", 'Oi, Ana! Estou no parque. Estou esperando você. Até já!'),
      m7i('waiting for', 'esperando por'), m7i('See you soon!', 'Até logo!'),
    ], 'Quem escreve assina no fim. Quem recebe vem depois de Hi.'),
  ],
  rodadas: [
    m7mcq('Quem enviou a mensagem?', { texto: "Hi, Ana! I'm at the park. I'm waiting for you. See you soon!\n— Leo" }, 'Leo', ['Ana', 'Ninguém', 'Os dois'], 'A assinatura no fim é Leo.', 'Procure o nome depois do traço.'),
    m7mcq('Onde Leo está?', { texto: "Hi, Ana! I'm at the park. I'm waiting for you. See you soon!\n— Leo" }, 'No parque', ['Na escola', 'Em casa', 'No banco'], "I'm at the park.", ''),
    m7mcq('O que Leo está fazendo?', { texto: "Hi, Ana! I'm at the park. I'm waiting for you. See you soon!\n— Leo" }, 'Esperando a Ana', ['Jogando futebol', 'Comendo', 'Dormindo'], "I'm waiting for you.", ''),
    m7mcq('O que Leo espera que aconteça?', { texto: "Hi, Ana! I'm at the park. I'm waiting for you. See you soon!\n— Leo" }, 'Que a Ana chegue logo', ['Que a Ana viaje', 'Que a Ana ligue amanhã', 'Nada'], 'See you soon = até já.', ''),
    m7mcq('O que a mensagem pede?', { texto: 'Hi Mom, I am at school. I have a test today. Call me at four.\n— Sam' }, 'Que a mãe ligue às quatro', ['Que a mãe venha à escola', 'Que a mãe ligue amanhã', 'Que a mãe cozinhe'], 'Call me at four.', ''),
    m7mcq('Onde a pessoa estava ontem e onde está hoje?', { texto: 'Hello! I was at the supermarket yesterday. Today I am at home. I am cooking dinner.' }, 'Ontem no supermercado; hoje em casa', ['Ontem em casa; hoje no supermercado', 'Ontem e hoje em casa', 'Ontem e hoje no supermercado'], 'Was at... yesterday = ontem; am at home = hoje.', ''),
    m7mcq('O que Tom vai fazer no sábado?', { texto: 'Hi Tom! We are going to visit the museum on Saturday. Do you want to come?' }, 'Foi convidado para visitar o museu', ['Vai trabalhar', 'Vai viajar sozinho', 'Vai ao banco'], 'Going to visit the museum + convite.', ''),
    m7order('Ponha a conversa escrita em ordem.', {}, ['Hi! Are you free tomorrow?', 'Yes, I am.', "Let's go to the cinema.", 'Great idea!'], 'Pergunta, resposta, proposta, aceitação.', ''),
  ],
};

MMJ7_JOGOS['6.3'] = {
  etapa: 6, num: '6.3', nome: 'Construa um convite', imagem: false, hab: 'escrita',
  desc: 'Escreva convites e respostas: Would you like to...? Yes, I\'d love to! Sorry, I can\'t.',
  ficha: m7ficha(
    'Would you like to ...? e respostas sociais.',
    'can, going to, convites simples.',
    'party, cinema, come, invitation.',
    'Estrutura nova ensinada antes de aparecer.',
    'Montar o convite.',
    'Escolher a resposta adequada.',
    'Outros convites.'),
  licao: [
    m7ls('Convidar e responder', [
      m7i('Would you like to come to my party?', 'Você gostaria de vir à minha festa?'), m7i("Yes, I'd love to!", 'Sim, eu adoraria!'),
      m7i("Sorry, I can't.", 'Desculpe, não posso.'), m7i('Thank you for the invitation.', 'Obrigado pelo convite.'),
    ], 'Would you like to + verbo = convite educado.'),
  ],
  rodadas: [
    m7build('Monte o convite: "Você gostaria de vir à minha festa?"', {}, 'Would you like to come to my party', ['likes', 'do'], 'Would you like to come to my party?', 'Would you like to + verbo.'),
    m7mcq('Aceite o convite.', { dialogo: [{ q: 'Ana', t: 'Would you like to come to my party?' }, { q: 'You', gap: true }] }, "Yes, I'd love to!", ["Sorry, I can't.", 'It is two dollars.', 'I am fine.'], 'Aceitar com entusiasmo.', ''),
    m7mcq('Você não pode ir. Responda.', { dialogo: [{ q: 'Ana', t: 'Would you like to come to the cinema?' }, { q: 'You', gap: true }] }, "Sorry, I can't.", ["Yes, I'd love to!", 'You are welcome.', 'I am hungry.'], 'Recusar com educação.', ''),
    m7mcq('Agradeça o convite.', {}, 'Thank you for the invitation.', ['Here you are.', 'See you soon.', 'How much is it?'], 'Thank you for the invitation.', ''),
    m7match('Ligue ao português.', {}, [['Would you like to come?', 'Você gostaria de vir?'], ["Yes, I'd love to!", 'Sim, eu adoraria!'], ["Sorry, I can't.", 'Desculpe, não posso.'], ['Thank you for the invitation.', 'Obrigado pelo convite.']], 'Frases sociais de convite.', ''),
    m7fix('Ache o erro.', {}, 'Would you likes to come to my party?', 'likes', 'like', ['liking', 'liked'], 'Depois de would you: like.', ''),
    m7livre('Convide um amigo para o cinema (em inglês).', {}, [['would you like', 'do you want', 'lets'], ['cinema', 'film', 'movie']], 2, 'Would you like to go to the cinema?', 'Convite + lugar.', 'Would you like to...?'),
  ],
};

MMJ7_JOGOS['6.4'] = {
  etapa: 6, num: '6.4', nome: 'Oficina de pequenos textos', imagem: false, hab: 'escrita',
  desc: 'Escreva pequenos textos: apresentação, sua casa, ontem, planos e preferências.',
  ficha: m7ficha(
    'Produzir frases e pequenos textos com as estruturas aprendidas.',
    'Todas as fases anteriores.',
    'my name is, there is, yesterday, going to, I prefer.',
    'Frases-modelo.',
    'Montar frases-modelo.',
    'Escrever textos próprios.',
    'Cinco situações diferentes.'),
  licao: [
    m7ls('Modelos para começar', [
      m7i('My name is Sam and I am from Brazil.', 'Meu nome é Sam e eu sou do Brasil.'), m7i('There is a sofa next to the window.', 'Há um sofá ao lado da janela.'),
      m7i('Yesterday I went to the park.', 'Ontem eu fui ao parque.'), m7i("I'm going to visit my friend.", 'Vou visitar meu amigo.'), m7i('I prefer tea because it is delicious.', 'Prefiro chá porque é delicioso.'),
    ], 'A conferência é por palavras-chave: sempre depois você vê um modelo. Não há inteligência artificial.'),
  ],
  rodadas: [
    m7build('Apresente-se: "Meu nome é Sam e eu sou do Brasil."', {}, 'My name is Sam and I am from Brazil', ['are', 'his'], 'My name is Sam and I am from Brazil.', 'Modelo da lição.'),
    m7livre('Apresente-se: diga seu nome e de onde você é.', {}, [['my name', 'i am', 'im'], ['from', 'brazil']], 2, 'My name is Ana. I am from Brazil.', 'Nome + origem.', 'My name is ...'),
    m7build('Descreva a casa: "Há um sofá ao lado da janela."', {}, 'There is a sofa next to the window', ['are', 'behind'], 'There is a sofa next to the window.', ''),
    m7livre('Descreva sua casa com There is e next to ou in.', {}, [['there is', 'there are'], ['next to', 'in', 'near', 'between']], 2, 'There is a table next to the window.', 'There is + coisa + lugar.', 'There is ...'),
    m7livre('Conte sobre ontem (use yesterday e um verbo no passado).', {}, [['yesterday'], ['was', 'went', 'ate', 'played', 'watched', 'visited', 'had', 'worked', 'studied', 'cooked']], 2, 'Yesterday I went to the park.', 'yesterday + verbo no passado.', 'Yesterday I...'),
    m7livre('Fale dos seus planos (going to).', {}, [['going to'], ['tomorrow', 'saturday', 'sunday', 'weekend', 'next']], 2, "I'm going to visit my friend tomorrow.", 'going to + quando.', ''),
    m7livre('Descreva uma preferência com prefer ou like e because.', {}, [['prefer', 'like'], ['because']], 2, 'I prefer coffee because it is delicious.', 'Escolha + because.', ''),
  ],
};

MMJ7_JOGOS['6.5'] = {
  etapa: 6, num: '6.5', nome: 'Correspondência cotidiana', imagem: false, hab: 'interacao',
  desc: 'Receba uma mensagem e escreva ou escolha uma resposta adequada.',
  ficha: m7ficha(
    'Responder a convites, agradecimentos, atrasos e confirmações.',
    'Convites (6.3) e perguntas (Fase 06).',
    'free, late, thank you, welcome, sorry.',
    'Pares de mensagem e resposta.',
    'Escolher a resposta.',
    'Escrever a resposta.',
    'Situações novas.'),
  licao: [
    m7ls('Mensagens e respostas', [
      m7i('Are you free on Saturday?', 'Você está livre no sábado?'), m7i('Yes, I am. What time?', 'Sim, estou. Que horas?'),
      m7i('Thank you for your help!', 'Obrigado pela ajuda!'), m7i("You're welcome!", 'De nada!'), m7i("Sorry, I'm late.", 'Desculpe, estou atrasado.'),
    ], ''),
  ],
  rodadas: [
    m7mcq('Responda: "Hello! Are you free on Saturday?"', {}, 'Yes, I am. What time?', ['Yes, I do.', 'I am fine, thanks.', 'It is two dollars.'], 'Are you free? → Yes, I am.', ''),
    m7mcq('Responda ao convite.', { texto: 'Would you like to come to the cinema?' }, "Yes, I'd love to! What time?", ['You are welcome.', 'It is on your left.', 'I am hungry.'], 'Aceitar e perguntar a hora.', ''),
    m7mcq('Responda ao agradecimento.', { texto: 'Thank you for your help!' }, "You're welcome!", ['Here you are.', 'See you soon!', 'Sorry, I can\'t.'], 'De nada.', ''),
    m7mcq('Você vai se atrasar. Escreva.', {}, "Sorry, I'm late. I'm on the bus.", ["Sorry, I'm early.", 'Thank you, I am on the bus.', "Yes, I'm happy."], 'Avisar do atraso.', ''),
    m7mcq('Confirme o horário.', { texto: "The class is at three o'clock. Is that OK?" }, "Yes, that's fine. See you at three.", ['No, it is two dollars.', 'Yes, I am hungry.', 'It is next to the bank.'], 'Confirmar e repetir a hora.', ''),
    m7livre('Responda: "Hello! Are you free on Saturday?"', {}, [['yes', 'no', 'sorry', 'sure'], ['saturday', 'free', 'busy', 'can']], 2, "Yes, I am free on Saturday. Let's go to the park.", 'Sim/não + dia ou disponibilidade.', ''),
    m7livre('Agradeça uma ajuda.', {}, [['thank'], ['help']], 2, 'Thank you for your help!', 'Thank you + help.', ''),
  ],
};

MMJ7_JOGOS['6.6'] = {
  etapa: 6, num: '6.6', nome: 'Formulários', imagem: false, hab: 'leitura',
  desc: 'Leia dados pessoais e descubra o que vai em cada campo de um formulário.',
  ficha: m7ficha(
    'Campos de formulário e informações pessoais.',
    'Apresentação pessoal e números.',
    'first name, last name, age, nationality, address, occupation, phone number.',
    'Campos de formulário ensinados com tradução.',
    'Ler dados e achar o campo.',
    'Preencher com seus dados.',
    'Outra pessoa, mesmos campos.'),
  licao: [
    m7ls('Campos de formulário', [
      m7i('First name / Last name', 'Nome / Sobrenome'), m7i('Age', 'Idade'), m7i('Nationality', 'Nacionalidade'), m7i('Address', 'Endereço'),
      m7i('Phone number', 'Telefone'), m7i('Occupation', 'Profissão'), m7i('Date of birth', 'Data de nascimento'),
    ], 'Nationality é Brazilian (não Brazil). Occupation é nurse, teacher, student...'),
  ],
  rodadas: [
    m7mcq('Qual é o Last name?', { texto: 'Hi, I am Carla Souza. I am 28 and I am Brazilian.\nI live at 45 Park Street, Boston. I am a nurse.' }, 'Souza', ['Carla', 'Boston', 'Park'], 'Carla = first name; Souza = last name.', 'Nome vem antes do sobrenome.'),
    m7mcq('Qual é o Age?', { texto: 'Hi, I am Carla Souza. I am 28 and I am Brazilian.\nI live at 45 Park Street, Boston. I am a nurse.' }, '28', ['45', '18', 'Souza'], 'I am 28.', ''),
    m7mcq('Qual é a Nationality?', { texto: 'Hi, I am Carla Souza. I am 28 and I am Brazilian.\nI live at 45 Park Street, Boston. I am a nurse.' }, 'Brazilian', ['Brazil', 'Boston', 'nurse'], 'Brazilian = brasileira.', ''),
    m7mcq('Qual é a Occupation?', { texto: 'Hi, I am Carla Souza. I am 28 and I am Brazilian.\nI live at 45 Park Street, Boston. I am a nurse.' }, 'Nurse', ['Boston', 'Brazilian', '28'], 'I am a nurse.', ''),
    m7mcq('Qual é o Address?', { texto: 'Hi, I am Carla Souza. I am 28 and I am Brazilian.\nI live at 45 Park Street, Boston. I am a nurse.' }, '45 Park Street, Boston', ['28 Park Street', 'Boston, Brazil', 'Souza, 45'], 'I live at 45 Park Street, Boston.', ''),
    m7match('Ligue o campo ao português.', {}, [['First name', 'Nome'], ['Last name', 'Sobrenome'], ['Age', 'Idade'], ['Occupation', 'Profissão'], ['Phone number', 'Telefone']], 'Campos mais comuns.', ''),
    m7livre('Preencha: escreva seu nome, sua idade e seu país.', {}, [['my name', 'name is'], ['years old', 'age'], ['brazil', 'from']], 2, 'My name is Ana. I am 25 years old. I am from Brazil.', 'Nome + idade + país.', 'My name is...'),
  ],
};

MMJ7_JOGOS['6.7'] = {
  etapa: 6, num: '6.7', nome: 'Encontros e compromissos', imagem: false, hab: 'escrita',
  desc: 'Leia e escreva mensagens para marcar, mudar e confirmar encontros.',
  ficha: m7ficha(
    'Mensagens para marcar, remarcar e confirmar compromissos.',
    'Agenda (5.7), convites (6.3) e respostas (6.5).',
    'meet, change, How about...?, Can we...?, See you.',
    'Mensagens modelo com tradução.',
    'Entender a mensagem.',
    'Responder e escrever.',
    'Marcar, mudar e confirmar.'),
  licao: [
    m7ls('Marcar, mudar e confirmar', [
      m7i('Can we meet on Thursday at 4 p.m.?', 'Podemos nos encontrar na quinta às 16h?'), m7i("Sorry, I can't. How about Friday?", 'Desculpe, não posso. Que tal sexta?'),
      m7i('Can we change it to Friday?', 'Podemos mudar para sexta?'), m7i('See you on Thursday at four.', 'Até quinta, às quatro.'),
    ], ''),
  ],
  rodadas: [
    m7mcq('O que a Lia quer?', { texto: 'Hi Ben, can we meet on Thursday at 4 p.m.?\n— Lia' }, 'Encontrar o Ben na quinta às 16h', ['Cancelar o encontro', 'Encontrar o Ben na sexta', 'Perguntar o preço'], 'Can we meet on Thursday at 4 p.m.?', 'Quando e que horas.'),
    m7mcq('O Ben tem aula na quinta. Responda.', { texto: 'Can we meet on Thursday at 4 p.m.?' }, "Sorry, I can't on Thursday. How about Friday?", ["Yes, I'd love to.", "You're welcome.", 'It is two dollars.'], 'Recusar e sugerir outro dia.', ''),
    m7mcq('Qual é o novo horário?', { texto: 'Change: The meeting is now on Monday at 11:00 (not at 10:00).' }, '11:00', ['10:00', '1:00', '12:00'], 'Now at 11:00.', ''),
    m7build('Confirme: "Até quinta, às quatro."', {}, 'See you on Thursday at four', ['was', 'in'], 'See you on Thursday at four.', ''),
    m7mcq('"Podemos mudar para sexta?"', {}, 'Can we change it to Friday?', ['Can we changing it to Friday?', 'We can change it Friday?', 'Can change we it to Friday?'], 'Can we + verbo?', ''),
    m7order('Ponha a conversa em ordem.', {}, ['Hi! Are you free on Thursday?', "Sorry, I can't. How about Friday?", 'Friday is fine. At what time?', 'At four.'], 'Convite, recusa, aceite, horário.', ''),
    m7livre('Escreva uma mensagem para marcar um encontro (dia e hora).', {}, [['can we', 'are you free', 'lets', 'how about'], ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'], ['at ', 'pm', 'am', 'oclock']], 2, 'Hi! Can we meet on Friday at four?', 'Convite + dia + hora.', ''),
  ],
};

MMJ7_JOGOS['6.8'] = {
  etapa: 6, num: '6.8', nome: 'Avisos, saúde e instruções', imagem: false, hab: 'leitura',
  desc: 'Leia avisos, instruções de remédio e mensagens sobre saúde.',
  ficha: m7ficha(
    'Sintomas, instruções simples de remédio e mensagens de saúde.',
    'should (5.3) e rotina (5.8).',
    'headache, stomachache, fever, sick, thirsty, tablet, twice a day.',
    'Sintomas e expressões (My head hurts, I feel sick) ensinados antes.',
    'Ler a bula e a mensagem.',
    'Dar conselhos e achar o sintoma.',
    'Outros sintomas.'),
  licao: [
    m7ls('Sintomas e sensações', [
      m7i('headache', 'dor de cabeça'), m7i('stomachache', 'dor de barriga'), m7i('fever', 'febre'), m7i('sick', 'doente'), m7i('tired', 'cansado'), m7i('thirsty', 'com sede'),
      m7i('My head hurts.', 'Minha cabeça dói.'), m7i('My stomach hurts.', 'Minha barriga dói.'), m7i('I feel sick.', 'Eu me sinto mal.'),
    ], ''),
    m7ls('Instruções', [
      m7i('Take one tablet twice a day.', 'Tome um comprimido duas vezes ao dia.'), m7i('Do not drive.', 'Não dirija.'), m7i('Drink a lot of water.', 'Beba muita água.'),
      m7i('Keep in a cool place.', 'Guarde em lugar fresco.'), m7i('Keep out of reach of children.', 'Mantenha longe do alcance de crianças.'),
    ], ''),
  ],
  rodadas: [
    m7mcq('Quantos comprimidos por vez?', { texto: 'MEDICINE\nTake one tablet twice a day.\nDo not drive.' }, 'Um', ['Dois', 'Três', 'Nenhum'], 'One tablet.', 'Procure one.'),
    m7mcq('Quantas vezes por dia?', { texto: 'MEDICINE\nTake one tablet twice a day.\nDo not drive.' }, 'Duas vezes', ['Uma vez', 'Três vezes', 'Só à noite'], 'Twice a day = duas vezes.', ''),
    m7mcq('O que não se deve fazer?', { texto: 'MEDICINE\nTake one tablet twice a day.\nDo not drive.' }, 'Dirigir', ['Beber água', 'Dormir', 'Comer'], 'Do not drive.', ''),
    m7mcq('Como a pessoa está?', { texto: 'Hi Mom, I feel sick and my head hurts. I am at home.' }, 'Doente, com dor de cabeça', ['Feliz, no trabalho', 'Com sede, na escola', 'Cansada, no parque'], 'I feel sick; my head hurts.', ''),
    m7mcq('What should he do?', { texto: 'He has a headache.' }, 'He should rest and drink water.', ['He should run.', "He shouldn't drink water.", 'He should eat sugar.'], 'Dor de cabeça: descansar.', ''),
    m7mcq('"Minha barriga dói."', {}, 'My stomach hurts.', ['My stomach is hurt.', 'I hurt stomach.', 'My stomachs hurts.'], 'My stomach hurts.', ''),
    m7match('Ligue o sintoma ao português.', {}, [['headache', 'dor de cabeça'], ['stomachache', 'dor de barriga'], ['fever', 'febre'], ['sick', 'doente'], ['thirsty', 'com sede']], 'Os sintomas mais comuns.', ''),
    m7mcq('Onde guardar o remédio?', { texto: 'KEEP IN A COOL PLACE\nKeep out of reach of children' }, 'Em lugar fresco', ['Em lugar quente', 'No sol', 'Na geladeira, ao alcance das crianças'], 'Keep in a cool place.', ''),
  ],
};

MMJ7_JOGOS['6.9'] = {
  etapa: 6, num: '6.9', nome: 'Transporte e recados', imagem: false, hab: 'interacao',
  desc: 'Leia horários de transporte e passe a informação para outra pessoa.',
  ficha: m7ficha(
    'Ler horários de transporte e transmitir uma informação a outra pessoa.',
    'Transportes (3.7), horas (1.6) e mensagens (6.2).',
    'timetable, platform, leaves, tell, says.',
    'Horário lido junto e frases de recado ensinadas.',
    'Achar a informação certa.',
    'Resumir e transmitir.',
    'Outro horário, outro recado.'),
  licao: [
    m7ls('Horários e recados', [
      m7i('The train leaves at nine.', 'O trem sai às nove.'), m7i('Tell Tom: the train is late.', 'Diga ao Tom: o trem está atrasado.'),
      m7i('Anna says she is late.', 'A Anna diz que está atrasada.'), m7i('Bring your laptop.', 'Traga o seu notebook.'),
    ], 'Says = diz. Para passar o recado, repita só a informação importante: dia, hora e o que fazer.'),
  ],
  rodadas: [
    m7mcq('Qual plataforma do trem das 9:15?', { texto: 'TRAIN TO BOSTON\n8:15 — Platform 1\n9:15 — Platform 3\n10:15 — Platform 2' }, 'Platform 3', ['Platform 1', 'Platform 2', 'Platform 9'], '9:15 — Platform 3.', 'Ache 9:15.'),
    m7mcq('Qual é o último trem?', { texto: 'TRAIN TO BOSTON\n8:15 — Platform 1\n9:15 — Platform 3\n10:15 — Platform 2' }, '10:15', ['8:15', '9:15', '11:15'], 'O último horário da lista.', ''),
    m7mcq('Como você avisa o Tom?', { texto: 'Please tell Tom: the train is late. It leaves at ten.' }, 'The train is late. It leaves at ten.', ['Tom is late. He leaves at ten.', 'The train is at ten.', 'I leave at ten.'], 'Passe o recado como está.', ''),
    m7mcq('O que a Anna disse?', { texto: 'Anna says she is late.' }, 'Que ela está atrasada.', ['Que ela chegou cedo.', 'Que ela está doente.', 'Que ela vai viajar.'], 'Says she is late.', ''),
    m7build('Monte: "A Anna diz que está atrasada."', {}, 'Anna says she is late', ['say', 'was'], 'Anna says she is late.', ''),
    m7mcq('Qual é o melhor resumo para um colega?', { texto: 'Hi! The meeting is at ten on Friday. Bring your laptop. See you there!' }, 'The meeting is on Friday at ten. Bring your laptop.', ['The meeting is on Monday at ten. Bring your laptop.', 'The meeting is at ten. Bring a book.', 'The meeting is on Friday. Bring nothing.'], 'Dia, hora e o que levar.', ''),
    m7livre('Transmita ao Tom: a reunião é na sexta às dez.', {}, [['meeting'], ['friday'], ['ten', '10']], 2, 'Tom, the meeting is on Friday at ten.', 'Reunião + dia + hora.', ''),
  ],
};

MMJ7_JOGOS['6.10'] = {
  etapa: 6, num: '6.10', nome: 'Missão do cotidiano', imagem: false, hab: 'interacao',
  desc: 'Desafio final: combine tudo o que aprendeu para organizar um passeio com um amigo.',
  ficha: m7ficha(
    'Integração: mensagem, lugar, preços, comparação, preferência, plano e resposta.',
    'Todas as etapas desta fase.',
    'meeting place, time, cheaper, prefer, going to.',
    'Revisão das expressões usadas na missão.',
    'Primeiros passos com dica.',
    'Últimos passos sem dica.',
    'Uma única situação com sete passos.'),
  licao: [
    m7ls('Missão: organizar um passeio', [
      m7i("Let's go out on Saturday.", 'Vamos sair no sábado.'), m7i('Meet me at the park at ten.', 'Encontre-me no parque às dez.'),
      m7i('I prefer the museum because it is cheaper.', 'Prefiro o museu porque é mais barato.'), m7i("I'm going to leave at nine.", 'Vou sair às nove.'), m7i('leave', 'sair / partir'),
    ], 'Sete passos: entender a mensagem, o local, a hora, comparar, calcular, preferir, avisar a saída e responder.'),
  ],
  rodadas: [
    m7mcq('1. Onde é o encontro?', { texto: "Hi! Let's go out on Saturday. Meet me at the park at ten. Do you want to go to the cinema or to the museum?" }, 'No parque', ['No cinema', 'No museu', 'Em casa'], 'Meet me at the park.', 'Procure Meet me at...'),
    m7mcq('2. A que horas é o encontro?', { texto: "Hi! Let's go out on Saturday. Meet me at the park at ten. Do you want to go to the cinema or to the museum?" }, 'Às dez', ['Às nove', 'Às duas', 'Ao meio-dia'], 'At ten.', ''),
    m7mcq('3. Which is cheaper?', { texto: 'Cinema — $8 — 2 hours\nMuseum — $5 — 1 hour' }, 'The museum', ['The cinema', 'They cost the same'], 'Museum $5 < Cinema $8.', ''),
    m7mcq('4. How much are two tickets for the cinema?', { texto: 'Cinema — $8 per ticket\nMuseum — $5 per ticket' }, '$16', ['$8', '$13', '$10'], '2 × 8 = 16.', ''),
    m7build('5. Diga sua preferência: "Prefiro o museu porque é mais barato."', {}, 'I prefer the museum because it is cheaper', ['cinema', 'but'], 'I prefer the museum because it is cheaper.', ''),
    m7build('6. Diga quando você vai sair: "Vou sair às nove."', {}, 'I am going to leave at nine', ['was', 'leaves'], "I'm going to leave at nine.", ''),
    m7livre('7. Escreva a resposta ao amigo (preferência, parque e hora).', { texto: "Hi! Let's go out on Saturday. Meet me at the park at ten. Do you want to go to the cinema or to the museum?" }, [['museum', 'cinema'], ['saturday', 'park', 'ten', 'nine', 'see you']], 2, 'Hi! I prefer the museum because it is cheaper. See you at the park at ten!', 'Preferência + lugar ou hora.', ''),
  ],
};

// ═════════════════════════════════════════════════════════════════
// COMPLEMENTOS — conteúdos inseridos nos jogos que já existiam (nada foi reescrito)
// m7add(jogo, slides de lição, desafios novos, posição): a lição nova entra no fim da lição do jogo
// e os desafios novos entram logo no começo da parte GUIADA (com dica), antes dos independentes.
// ═════════════════════════════════════════════════════════════════

function m7add(id, slides, rodadas, pos) {
  const j = MMJ7_JOGOS[id];
  if (!j) return;
  (slides || []).forEach((s) => j.licao.push(s));
  j.rodadas.splice(pos == null ? 2 : pos, 0, ...rodadas);
}

// 1.4 · Pedidos de repetição
m7add('1.4', [
  m7ls('Quando você não entendeu', [
    m7i('Sorry?', 'Como? / Desculpe? (não ouvi direito)'), m7i('Could you repeat that, please?', 'Você poderia repetir, por favor?'),
    m7i("I don't understand.", 'Eu não entendo.'), m7i('Can you speak slowly, please?', 'Você pode falar devagar, por favor?'),
  ], 'Pedir para repetir é normal e educado. Use Sorry? ou Could you repeat that, please?'),
], [
  m7mcq('O que a pessoa pede?', { ouvir: 'Sorry? Could you repeat that, please?' }, 'Que a outra pessoa repita.', ['Que a outra pessoa pague.', 'Que a outra pessoa saia.', 'Que a outra pessoa espere.'], 'Could you repeat that = você poderia repetir.', M7_OUV),
  m7mcq('Por que B pediu para repetir?', { ouvir: [{ q: 'A', t: 'The train leaves at nine.' }, { q: 'B', t: 'Sorry? Could you repeat that, please?' }, { q: 'A', t: 'At nine.' }] }, 'Não entendeu bem.', ['Está atrasado.', 'Quer comprar um bilhete.', 'Está com fome.'], 'Sorry? = não ouvi/entendi.', ''),
  m7mcq('A que horas sai o trem?', { ouvir: [{ q: 'A', t: 'The train leaves at nine.' }, { q: 'B', t: 'Sorry? Could you repeat that, please?' }, { q: 'A', t: 'At nine.' }] }, 'Às nove', ['Às cinco', 'Às dez', 'Ao meio-dia'], 'A repete: At nine.', ''),
]);

// 2.1 · Contáveis e incontáveis, com a / an / some
m7add('2.1', [
  m7ls('a, an e some', [
    m7i('an apple', 'uma maçã (an antes de som de vogal)'), m7i('a banana', 'uma banana (a antes de consoante)'),
    m7i('some rice', 'um pouco de arroz (incontável)'), m7i('some milk', 'um pouco de leite (incontável)'),
  ], 'Contável no singular: a/an. Incontável: some (sem plural e sem a/an).'),
], [
  m7mcq('I need ___ apple.', { frase: 'I need ___ apple.' }, 'an', ['a', 'some'], 'Apple começa com som de vogal: an apple.', 'Som de vogal.'),
  m7mcq('We have ___ rice.', { frase: 'We have ___ rice.' }, 'some', ['an', 'a'], 'Rice é incontável: some rice.', ''),
  m7mcq('Qual está correta?', {}, 'an apple and some milk', ['a apple and some milk', 'an apple and a milk', 'some apple and some milk'], 'Contável: an apple. Incontável: some milk.', ''),
]);

// 2.3 · a few / a little / much / many em situações reais
m7add('2.3', [
  m7ls('Em situações reais', [
    m7i('There are many people at the party.', 'Há muita gente na festa. (contável)'), m7i('There is a lot of traffic.', 'Há muito trânsito. (incontável)'),
    m7i('I have a few coins.', 'Tenho poucas moedas. (contável)'), m7i('I have a little time.', 'Tenho um pouco de tempo. (incontável)'),
  ], 'Few e little querem dizer "poucos/um pouco"; many e much, "muitos/muito".'),
], [
  m7mcq('Há ___ pessoas na festa (muitas).', { frase: 'There are ___ people at the party.' }, 'many', ['much', 'a little'], 'People é contável: many.', 'Contável.'),
  m7mcq('Tenho ___ tempo (um pouco).', { frase: 'I have ___ time.' }, 'a little', ['a few', 'many'], 'Time é incontável: a little.', ''),
  m7mcq('Tenho ___ moedas (poucas).', { frase: 'I have ___ coins.' }, 'a few', ['a little', 'much'], 'Coins é contável: a few.', ''),
  m7mcq('Não tenho ___ dinheiro (muito).', { frase: "I don't have ___ money." }, 'much', ['many', 'a few'], 'Money é incontável: much.', ''),
]);

// 2.7 · Pedidos e problemas com alimentos
m7add('2.7', [
  m7ls('Quando algo não está certo', [
    m7i('There is no soup.', 'Não há sopa. (acabou)'), m7i('Can I have some water?', 'Posso pedir um pouco de água?'),
    m7i('The soup is cold.', 'A sopa está fria.'), m7i('This is not what I ordered.', 'Isto não é o que eu pedi.'),
  ], ''),
], [
  m7mcq('"Não há sopa."', {}, 'There is no soup.', ['There is not a soup of.', 'No there soup is.', 'It is no soup there.'], 'There is no + coisa.', 'There is no...'),
  m7mcq('Peça um pouco de água.', {}, 'Can I have some water?', ['I have some water can?', 'Can I some water have?', 'Do I can have water?'], 'Can I have some...?', ''),
  m7mcq('A sopa veio fria. Diga ao garçom.', {}, 'The soup is cold.', ['The soup is hot.', 'The soup is cheap.', 'The soup is empty.'], 'Cold = frio.', ''),
  m7mcq('Veio o prato errado. Diga:', {}, 'This is not what I ordered.', ['This is what I ordered.', 'I order this tomorrow.', 'This is a good menu.'], 'Not what I ordered = não é o que pedi.', ''),
]);

// 3.2 · Demonstrativos
m7add('3.2', [
  m7ls('this, that, these, those', [
    m7i('this (perto, um)', 'This is my book.  Este é o meu livro.'), m7i('that (longe, um)', 'That is a big house.  Aquela é uma casa grande.'),
    m7i('these (perto, vários)', 'These are apples.  Estas são maçãs.'), m7i('those (longe, vários)', 'Those are birds.  Aqueles são pássaros.'),
  ], 'Perto: this/these. Longe: that/those. Um só: this/that. Vários: these/those.'),
], [
  m7mcq('Eu gosto ___ sapatos aqui (perto de mim).', { frase: 'I like ___ shoes here.' }, 'these', ['those', 'this'], 'Perto + plural = these.', 'Perto e plural.'),
  m7mcq('Olhe ___ montanhas lá longe.', { frase: 'Look at ___ mountains over there.' }, 'those', ['these', 'that'], 'Longe + plural = those.', ''),
  m7mcq('"Aquela é uma casa grande." (longe)', {}, 'That is a big house.', ['This is a big house.', 'Those is a big house.', 'These is a big house.'], 'Longe + um = that.', ''),
  m7mcq('"Este é o meu livro." (perto)', {}, 'This is my book.', ['That is my book.', 'These is my book.', 'Those are my book.'], 'Perto + um = this.', ''),
]);

// 3.4 · There isn't / There aren't
m7add('3.4', [
  m7ls('Quando não existe', [
    m7i("There isn't a hospital.", 'Não há um hospital.'), m7i("There aren't any museums.", 'Não há museus.'),
  ], "There isn't + um só. There aren't any + vários."),
], [
  m7mcq('There ___ a hospital.', { mapa: 'cidade2', frase: 'There ___ a hospital.' }, "isn't", ["aren't", 'is', 'are'], 'Não há hospital: There isn\'t.', 'Procure no mapa.'),
  m7mcq('There ___ any museums.', { mapa: 'cidade2', frase: 'There ___ any museums.' }, "aren't", ["isn't", 'is', 'are'], "Vários + não existe: aren't any.", ''),
  m7multi('Marque as 2 frases verdadeiras.', { mapa: 'cidade2' }, ["There isn't a hospital.", "There aren't any museums."], ["There isn't a bank.", "There aren't two restaurants."], 'No mapa há banco e dois restaurantes; hospital e museu não existem.', ''),
]);

// 3.6 · Móveis, objetos e possessivos
m7add('3.6', [
  m7ls('Móveis e de quem são', [
    m7i('sofa', 'sofá'), m7i('bed', 'cama'), m7i('table', 'mesa'), m7i('lamp', 'abajur'),
    m7i('my, your, his, her', 'meu/seu (de você)/dele/dela'), m7i('This is my bedroom.', 'Este é o meu quarto.'), m7i('Her bag is in the kitchen.', 'A bolsa dela está na cozinha.'),
  ], 'His = dele; her = dela. Eles concordam com o dono, não com o objeto.'),
], [
  m7mcq('"Este é o meu quarto."', { mapa: 'casa' }, 'This is my bedroom.', ['This is me bedroom.', 'This is I bedroom.', 'That are my bedroom.'], 'My = meu.', 'My = meu.'),
  m7mcq('Anna is in the kitchen. ___ bag is on the table.', { frase: 'Anna is in the kitchen. ___ bag is on the table.' }, 'Her', ['His', 'My'], 'Anna é mulher: her bag.', ''),
  m7mcq('Tom is in the bedroom. ___ lamp is on.', { frase: 'Tom is in the bedroom. ___ lamp is on.' }, 'His', ['Her', 'Your'], 'Tom é homem: his lamp.', ''),
  m7match('Ligue o móvel ao português.', {}, [['sofa', 'sofá'], ['bed', 'cama'], ['table', 'mesa'], ['lamp', 'abajur']], 'Os móveis mais comuns.', ''),
]);

// 3.7 · Problemas de viagem
m7add('3.7', [
  m7ls('Quando algo dá errado na viagem', [
    m7i('My suitcase is lost.', 'Minha mala foi perdida.'), m7i('I have the wrong ticket.', 'Estou com a passagem errada.'),
    m7i('The flight is late.', 'O voo está atrasado.'), m7i('Where is the information desk?', 'Onde fica o balcão de informações?'), m7i('Can you help me, please?', 'Pode me ajudar, por favor?'),
  ], ''),
], [
  m7mcq('"Minha mala foi perdida."', {}, 'My suitcase is lost.', ['My suitcase is late.', 'My suitcase is cheap.', 'I lost suitcase my.'], 'Lost = perdida.', 'Lost = perdido(a).'),
  m7mcq('O voo atrasou. Diga:', {}, 'The flight is late.', ['The flight is lost.', 'The flight is wrong.', 'The flight is cold.'], 'Late = atrasado.', ''),
  m7mcq('Você não sabe onde pedir informação. Pergunte:', {}, 'Where is the information desk?', ['Where the information desk is?', 'What is the information desk?', 'Who is the information desk?'], 'Where is...?', ''),
  m7mcq('"Estou com a passagem errada."', {}, 'I have the wrong ticket.', ['I have a wrong ticket of.', 'I am the wrong ticket.', 'I has the wrong ticket.'], 'I have the wrong ticket.', ''),
]);

// 4.1 · Características físicas
m7add('4.1', [
  m7ls('Aparência física', [
    m7i('tall / short', 'alto / baixo'), m7i('young / old', 'jovem / velho'), m7i('long hair / short hair', 'cabelo comprido / curto'), m7i('curly hair / straight hair', 'cabelo cacheado / liso'),
    m7i('She has long hair.', 'Ela tem cabelo comprido.'), m7i('He is tall.', 'Ele é alto.'),
  ], 'Descrevemos o cabelo com have/has (She has...) e a altura com be (He is...).'),
], [
  m7mcq('Who has curly hair?', { texto: 'Anna: tall, long hair\nBen: short, curly hair' }, 'Ben', ['Anna', 'Both of them', 'Nobody'], 'Ben: short, curly hair.', 'Leia cada pessoa.'),
  m7mcq('Qual frase é verdadeira?', { texto: 'Anna: tall, long hair\nBen: short, curly hair' }, 'Anna is taller than Ben.', ['Ben is taller than Anna.', 'Anna has curly hair.', 'Ben has long hair.'], 'Anna é alta; Ben é baixo.', ''),
  m7build('Monte: "Ela tem cabelo comprido."', {}, 'She has long hair', ['have', 'is'], 'She has long hair.', ''),
  m7mcq('"Ele é baixo."', {}, 'He is short.', ['He has short.', 'He is shorts.', 'He short is.'], 'He is short.', ''),
]);

// 4.2 · Superlativos (the biggest, the cheapest e the best já estavam; entram mais dois)
m7add('4.2', [
  m7ls('Mais superlativos', [
    m7i('tall → the tallest', 'o mais alto'), m7i('beautiful → the most beautiful', 'o mais bonito'),
  ], 'Adjetivos curtos: the + -est. Longos: the most.'),
], [
  m7mcq('Who is the tallest?', { texto: 'Anna: 1.60 m\nBen: 1.85 m\nCarla: 1.72 m' }, 'Ben', ['Anna', 'Carla'], 'Ben tem 1.85 m.', ''),
  m7mcq('Qual está correta?', {}, 'This is the most beautiful city.', ['This is the beautifulest city.', 'This is the more beautiful city.', 'This is most beautiful the city.'], 'Adjetivo longo: the most.', ''),
]);

// 5.1 · Habilidades pessoais e esportes
m7add('5.1', [
  m7ls('Esportes e atividades', [
    m7i('swim', 'nadar'), m7i('play football', 'jogar futebol'), m7i('play tennis', 'jogar tênis'), m7i('ride a bike', 'andar de bicicleta'), m7i('run', 'correr'),
  ], ''),
], [
  m7mcq('"Ele sabe jogar futebol."', {}, 'He can play football.', ['He can plays football.', 'He cans play football.', 'He can to play football.'], 'Can + verbo base.', ''),
  m7mcq('"Ela não sabe andar de bicicleta."', {}, "She can't ride a bike.", ["She don't can ride a bike.", "She can't rides a bike.", 'She no can ride a bike.'], "Can't + verbo base.", ''),
  m7match('Ligue o emoji ao esporte.', {}, [['⚽', 'football'], ['🎾', 'tennis'], ['🏊', 'swim'], ['🚴', 'ride a bike']], 'Os quatro esportes.', ''),
]);

// 5.3 · Saúde e sintomas
m7add('5.3', [
  m7ls('Corpo e sintomas', [
    m7i('head, stomach, back, arm, leg', 'cabeça, barriga, costas, braço, perna'), m7i('headache, stomachache, fever, cough', 'dor de cabeça, dor de barriga, febre, tosse'),
    m7i('My back hurts.', 'Minhas costas doem.'), m7i('You must take care.', 'Você precisa se cuidar. (obrigação)'),
  ], ''),
], [
  m7mcq('Você tem febre e tosse. O que deve fazer?', {}, 'You should see a doctor.', ["You shouldn't rest.", 'You should run.', 'You should go swimming.'], 'Febre e tosse: ir ao médico.', ''),
  m7mcq('"Minhas costas doem."', {}, 'My back hurts.', ['My back is hurt.', 'I hurt back.', 'My backs hurts.'], 'My back hurts.', ''),
  m7match('Ligue o corpo ao português.', {}, [['head', 'cabeça'], ['stomach', 'barriga'], ['back', 'costas'], ['arm', 'braço'], ['leg', 'perna']], 'Partes do corpo.', ''),
]);

// 5.4 · Planos pessoais
m7add('5.4', [
  m7ls('Planos com a família', [
    m7i("I'm going to visit my family.", 'Vou visitar minha família.'), m7i('She is going to call her grandmother.', 'Ela vai ligar para a avó.'),
  ], ''),
], [
  m7build('Monte: "Eu vou visitar minha família."', {}, "I'm going to visit my family", ['visiting', 'is'], "I'm going to visit my family.", ''),
  m7mcq('"Ela vai ligar para a avó."', {}, 'She is going to call her grandmother.', ['She going to call her grandmother.', 'She is go to call her grandmother.', 'She is going call her grandmother.'], 'am/is/are going to + verbo.', ''),
]);

// 5.6 · Hobbies e lazer no passado
m7add('5.6', [
  m7ls('O que você fez no lazer', [
    m7i('go swimming → I went swimming.', 'ir nadar → eu fui nadar.'), m7i('play tennis → We played tennis.', 'jogar tênis → jogamos tênis.'),
    m7i('watch a film → I watched a film.', 'assistir a um filme → assisti a um filme.'),
  ], 'Go é irregular: went. Os verbos regulares ganham -ed: played, watched.'),
], [
  m7mcq('"Eu fui nadar."', {}, 'I went swimming.', ['I goed swimming.', 'I go swimming yesterday.', 'I was swimming go.'], 'Go → went.', 'Go → went.'),
  m7mcq('We ___ tennis yesterday.', { frase: 'We ___ tennis yesterday.' }, 'played', ['play', 'playing'], 'Yesterday pede passado: played.', ''),
  m7build('Monte: "Nós jogamos tênis no domingo."', {}, 'We played tennis on Sunday', ['play', 'at'], 'We played tennis on Sunday.', ''),
]);

// 5.7 · Estações e clima
m7add('5.7', [
  m7ls('Clima e estações', [
    m7i('sunny / rainy / cloudy / windy / snowy', 'ensolarado / chuvoso / nublado / ventoso / com neve'),
    m7i('spring / summer / autumn / winter', 'primavera / verão / outono / inverno'), m7i('It is rainy.', 'Está chuvoso.'), m7i('In winter it is cold.', 'No inverno faz frio.'),
  ], ''),
], [
  m7mcq('What is the weather on Tuesday?', { texto: 'Mon ☀️ sunny\nTue 🌧️ rainy\nWed ☁️ cloudy' }, 'It is rainy.', ['It is sunny.', 'It is cloudy.', 'It is windy.'], 'Tue 🌧️ = rainy.', 'Procure Tue.'),
  m7match('Ligue o clima ao português.', {}, [['sunny', 'ensolarado'], ['rainy', 'chuvoso'], ['cloudy', 'nublado'], ['windy', 'ventoso'], ['snowy', 'com neve']], 'Os cinco climas.', ''),
  m7mcq('In ___ it is cold and snowy.', { frase: 'In ___ it is cold and snowy.' }, 'winter', ['summer', 'spring'], 'Frio e neve: winter.', ''),
  m7match('Ligue a estação ao português.', {}, [['spring', 'primavera'], ['summer', 'verão'], ['autumn', 'outono'], ['winter', 'inverno']], 'As quatro estações.', ''),
]);

// 6.1 · Perfis, anúncios, profissões, tecnologia e clima em pequenos textos
m7add('6.1', [
  m7ls('Profissões e tecnologia', [
    m7i('teacher, doctor, nurse, chef, mechanic, engineer, office worker', 'professor, médico, enfermeiro, cozinheiro, mecânico, engenheiro, funcionário de escritório'),
    m7i('phone, computer, screen, message, email, website', 'telefone, computador, tela, mensagem, e-mail, site'), m7i('call, send, receive', 'ligar, enviar, receber'),
  ], 'Em anúncios, procure o que a pessoa faz (job) e como entrar em contato.'),
], [
  m7mcq("What is Paul's job?", { texto: 'PROFILE\nName: Paul Lima\nJob: mechanic\nInterests: football, music' }, 'He is a mechanic.', ['He is a teacher.', 'He is a doctor.', 'He is a chef.'], 'Job: mechanic.', ''),
  m7mcq('How do you apply?', { texto: 'JOB AD\nWe need an office worker.\nMonday to Friday, 9:00–17:00.\nSend your email to jobs@abc.com' }, 'Send an email.', ['Call by phone only.', 'Go to the website.', 'Send a letter.'], 'Send your email.', ''),
  m7mcq('Como estará o tempo?', { texto: 'WEATHER\nTomorrow: windy and cloudy, 15°C' }, 'Ventoso e nublado', ['Ensolarado e quente', 'Chuvoso e frio', 'Com neve'], 'Windy and cloudy.', ''),
]);

// 6.2 · E-mails e relatos curtos
m7add('6.2', [
  m7ls('E-mails e relatos', [
    m7i('I sent you an email.', 'Enviei um e-mail para você.'), m7i('I received your message.', 'Recebi sua mensagem.'), m7i('Last weekend we visited my aunt.', 'No fim de semana passado visitamos minha tia.'),
  ], 'Em e-mails, procure: o que aconteceu, como a pessoa se sente e o que quer fazer.'),
], [
  m7mcq('Como o Sam se sente agora?', { texto: "Hi Sam,\nI went to the doctor today. I had a fever, but I feel better now. I'm going to rest at home.\n— Lia" }, 'Melhor', ['Pior', 'Com fome', 'Cansado'], 'I feel better now.', 'Procure feel.'),
  m7mcq('O que a Lia pretende fazer?', { texto: "Hi Sam,\nI went to the doctor today. I had a fever, but I feel better now. I'm going to rest at home.\n— Lia" }, 'Descansar em casa', ['Ir ao médico', 'Viajar', 'Trabalhar'], "I'm going to rest at home.", ''),
  m7mcq('O que a pessoa fez?', { texto: 'Hi! I sent you an email. Please check your phone and call me.' }, 'Enviou um e-mail e pediu uma ligação.', ['Recebeu uma carta.', 'Comprou um computador.', 'Foi ao médico.'], 'Sent an email; call me.', ''),
]);

// 6.4 · Descrição pessoal e pequenos relatos
m7add('6.4', [
  m7ls('Sobre mim, minha família e meu trabalho', [
    m7i('I am a teacher. I work in an office.', 'Sou professor. Trabalho em um escritório.'), m7i('My mother is a nurse.', 'Minha mãe é enfermeira.'), m7i('I usually wake up at seven.', 'Geralmente acordo às sete.'),
  ], ''),
], [
  m7livre('Fale da sua família (use my + parentesco).', {}, [['my'], ['mother', 'father', 'brother', 'sister', 'family', 'parents', 'grandmother', 'grandfather']], 2, 'My mother is a nurse and my brother is a student.', 'my + parente + o que faz.', 'My mother is...'),
  m7livre('Fale da sua rotina (use usually ou always).', {}, [['usually', 'always', 'often', 'sometimes'], ['wake up', 'work', 'study', 'sleep', 'cook', 'go']], 2, 'I usually wake up at seven.', 'Advérbio + verbo.', ''),
  m7livre('Peça a alguém para enviar uma mensagem ou ligar.', {}, [['send', 'call'], ['message', 'email', 'phone']], 2, 'Please send me a message.', 'send/call + message/email.', ''),
], 3);

// 6.8 · Mais sintomas e orientações
m7add('6.8', [], [
  m7mcq('"Eu estou com tosse."', {}, 'I have a cough.', ['I am a cough.', 'I have cough a.', 'My cough have.'], 'I have a cough.', ''),
  m7mcq('Você tem dor nas costas. Conselho:', {}, 'You should rest and see a doctor.', ["You shouldn't rest.", 'You should run.', 'You should carry heavy bags.'], 'Descansar e procurar um médico.', ''),
]);

// 6.10 · Missão: informações novas
m7add('6.10', [], [
  m7mcq('Passo extra: o tempo no sábado.', { texto: 'WEATHER\nSaturday: rainy and windy' }, 'Melhor levar um guarda-chuva', ['Melhor usar óculos de sol', 'Melhor ir à praia', 'Não há informação'], 'Rainy = chuvoso.', ''),
  m7mcq('Passo extra: o seu amigo escreve que está doente.', { texto: 'Hi! I feel sick and my head hurts. I am going to stay at home.' }, 'Ele não vai sair no sábado.', ['Ele vai ao parque.', 'Ele está no museu.', 'Ele está com fome.'], 'Going to stay at home.', ''),
], 6);
