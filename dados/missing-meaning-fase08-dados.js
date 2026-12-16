// ═════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 08 "Descubra, interprete e conecte o mundo"
// Dados da fase: 6 etapas × 3 minijogos = 18 minijogos, tudo CONTÍNUO.
//
//   ETAPA 1 · Animais, características e habitats
//   ETAPA 2 · Países, nacionalidades e idiomas
//   ETAPA 3 · Clima, estações e natureza
//   ETAPA 4 · Pronomes objeto e relações
//   ETAPA 5 · Sintomas comuns e situações de saúde
//   ETAPA 6 · Grande investigação: conecte tudo (relatório, missão e caso final)
//
// Estrutura de cada minijogo (igual à da Fase 07): ficha (plano pedagógico), licao (apresenta antes de cobrar)
// e rodadas (a primeira metade é GUIADA, com dica; a segunda é INDEPENDENTE).
// Progressão pedida no plano: reconhecimento → associação → compreensão → raciocínio → transferência.
// Cada explicação (exp) diz POR QUE a resposta é aquela, para o erro também ensinar.
// ═════════════════════════════════════════════════════════════════

MMJ_FASES.push({
  id: 'f08',
  numero: 8,
  titulo: 'Descubra, interprete e conecte o mundo',
  tipo: 'consolidacao',
  rotulo: '6 etapas · 18 minijogos',
});

const MMJ8_HAB = {
  assoc: 'Associar',
  vocab: 'Vocabulário',
  leitura: 'Leitura',
  gramatica: 'Gramática',
  raciocinio: 'Raciocínio',
  interacao: 'Interação',
  escrita: 'Escrita',
};

const MMJ8_ETAPAS = [
  { n: 1, nome: 'Animais, características e habitats' },
  { n: 2, nome: 'Países, nacionalidades e idiomas' },
  { n: 3, nome: 'Clima, estações e natureza' },
  { n: 4, nome: 'Pronomes objeto e relações' },
  { n: 5, nome: 'Sintomas comuns e situações de saúde' },
  { n: 6, nome: 'Grande investigação: conecte tudo' },
];

// ── Cenas desenhadas por código (grade de emoji) ──────────────────
function m8cel(e, n, s) { return { e: e, n: n, s: s }; }
const MMJ8_MAPAS = {
  artico: { titulo: 'Um lugar', linhas: [{ cel: [m8cel('❄️', 'snow'), m8cel('🧊', 'ice'), m8cel('🌨️', 'cold wind')] }] },
  deserto: { titulo: 'Um lugar', linhas: [{ cel: [m8cel('🏜️', 'sand'), m8cel('🌵', 'cactus'), m8cel('☀️', 'sun')] }] },
  oceano: { titulo: 'Um lugar', linhas: [{ cel: [m8cel('🌊', 'water'), m8cel('🐚', 'shell'), m8cel('🧂', 'salt')] }] },
  selva: { titulo: 'Um lugar', linhas: [{ cel: [m8cel('🌴', 'palm trees'), m8cel('🌧️', 'rain'), m8cel('🌿', 'plants')] }] },
  savana: { titulo: 'Um lugar', linhas: [{ cel: [m8cel('🌾', 'grass'), m8cel('🌳', 'one tree'), m8cel('☀️', 'sun')] }] },
  rio_cheio: { titulo: 'Antes', linhas: [{ cel: [m8cel('🌳', 'trees'), m8cel('🏞️', 'river with water'), m8cel('🌳', 'trees')] }] },
  rio_seco: { titulo: 'Depois', linhas: [{ cel: [m8cel('🌳', 'trees'), m8cel('🏜️', 'dry river'), m8cel('🌵', 'dry plants')] }] },
  estacoes: {
    titulo: 'A mesma árvore em quatro momentos do ano',
    linhas: [{ cel: [m8cel('🌸', 'scene A'), m8cel('🌳', 'scene B'), m8cel('🍂', 'scene C'), m8cel('❄️', 'scene D')] }],
  },
  clima: {
    titulo: 'Símbolos do tempo',
    linhas: [{ cel: [m8cel('☀️', 'sunny'), m8cel('🌧️', 'rainy'), m8cel('☁️', 'cloudy')] }, { cel: [m8cel('💨', 'windy'), m8cel('❄️', 'snowy'), m8cel('⛈️', 'stormy')] }],
  },
};

// ── Construtores de desafio (deixam a lista dos jogos curta e legível) ──
function m8ok(t) { return { t: t, ok: true }; }
function m8no(t) { return { t: t, ok: false }; }
// escolha única: certa, erradas[]
function m8mcq(p, ctx, certa, erradas, exp, pt, hab) {
  return { k: 'mcq', hab: hab, p: p, ctx: ctx || {}, opts: [m8ok(certa)].concat(erradas.map(m8no)), exp: exp, pt: pt || '' };
}
// escolha única com mais de uma resposta aceita (qualquer uma serve)
function m8mcqAny(p, ctx, certas, erradas, exp, pt, hab) {
  return { k: 'mcq', hab: hab, p: p, ctx: ctx || {}, opts: certas.map(m8ok).concat(erradas.map(m8no)), exp: exp, pt: pt || '' };
}
function m8multi(p, ctx, certas, erradas, exp, pt, hab) {
  return { k: 'multi', hab: hab, p: p, ctx: ctx || {}, opts: certas.map(m8ok).concat(erradas.map(m8no)), exp: exp, pt: pt || '' };
}
// itens: strings ou { q: [idHistoria, indiceDoQuadro] }
function m8order(p, ctx, itens, exp, pt, hab) {
  return { k: 'order', hab: hab, p: p, ctx: ctx || {}, itens: itens, exp: exp, pt: pt || '' };
}
function m8build(p, ctx, alvo, extras, exp, pt, alts, hab) {
  return { k: 'build', hab: hab, p: p, ctx: ctx || {}, alvo: alvo, extras: extras || [], alts: alts || [], exp: exp, pt: pt || '' };
}
// pares: [esquerda, direita]; esquerda pode ser { clock: '7:30' }; direita pode ser { q: [idHistoria, indice] }
function m8match(p, ctx, pares, exp, pt, hab) {
  return { k: 'match', hab: hab || 'assoc', p: p, ctx: ctx || {}, pares: pares, exp: exp, pt: pt || '' };
}
function m8fix(p, ctx, frase, erro, certo, outras, exp, pt, hab) {
  return { k: 'fix', hab: hab, p: p, ctx: ctx || {}, frase: frase, erro: erro, certo: certo, outras: outras, exp: exp, pt: pt || '' };
}
// chaves = lista de grupos; um grupo conta se QUALQUER palavra dele aparecer no texto
function m8livre(p, ctx, chaves, minimo, modelo, exp, pt, hab) {
  return { k: 'livre', hab: hab, p: p, ctx: ctx || {}, chaves: chaves, minimo: minimo, modelo: modelo, exp: exp, pt: pt || '' };
}
function m8ficha(novo, pre, rev, apres, guiada, indep, transf) {
  return { 'Conteúdo novo': novo, 'Pré-requisitos': pre, 'Revisão': rev, 'Apresentação': apres, 'Prática guiada': guiada, 'Desafio independente': indep, 'Transferência': transf };
}
function m8ls(titulo, itens, nota, extra) {
  const o = { tit: titulo, itens: itens, nota: nota || '' };
  if (extra) for (const k in extra) o[k] = extra[k];
  return o;
}




function m8i(en, pt) { return { en: en, pt: pt }; }
const M8_DICA_EXP = '';

// ═════════════════════════════════════════════════════════════════
// OS 18 MINIJOGOS
// ═════════════════════════════════════════════════════════════════

const MMJ8_JOGOS = {};

// ───────────────────────── ETAPA 1 · Animais, características e habitats ─────────────────────────

MMJ8_JOGOS['1.1'] = {
  etapa: 1, num: '1.1', nome: 'Detetive dos habitats', imagem: false, hab: 'vocab',
  desc: 'Descubra quais animais vivem em cada ambiente usando as pistas do lugar.',
  ficha: m8ficha(
    'Animais, habitats e a ideia de viver em um lugar (lives in).',
    'Características e cores (Fase 05), there is/there are e leitura de textos curtos.',
    'polar bear, penguin, camel, snake, dolphin, shark, whale, monkey, parrot, desert, ocean, jungle, savanna, Arctic.',
    'Animais e habitats apresentados com tradução antes do primeiro desafio.',
    'Ambiente com pistas visuais e escritas.',
    'Descrição sem o nome do habitat.',
    'Dois habitats parecidos (forest/jungle, river/lake).'),
  licao: [
    m8ls('Animais (toque no 🔊 para ouvir)', [
      m8i('lion', 'leão 🦁'), m8i('elephant', 'elefante 🐘'), m8i('monkey', 'macaco 🐒'), m8i('polar bear', 'urso-polar 🐻‍❄️'), m8i('camel', 'camelo 🐪'),
      m8i('snake', 'cobra 🐍'), m8i('penguin', 'pinguim 🐧'), m8i('parrot', 'papagaio 🦜'), m8i('dolphin', 'golfinho 🐬'), m8i('shark', 'tubarão 🦈'), m8i('whale', 'baleia 🐋'), m8i('fish', 'peixe 🐟'),
    ], 'Você vai ver outros animais nas próximas lições, aos poucos.'),
    m8ls('Habitats e a frase "lives in"', [
      m8i('Arctic', 'Ártico (muito frio, gelo e neve)'), m8i('desert', 'deserto (quente e seco)'), m8i('ocean', 'oceano (água salgada)'), m8i('jungle', 'selva (quente e úmida)'),
      m8i('savanna', 'savana (campo grande, quente e seco)'), m8i('forest', 'floresta'), m8i('river', 'rio (a água corre até o mar)'), m8i('lake', 'lago (água parada)'),
      m8i('The polar bear lives in the Arctic.', 'O urso-polar vive no Ártico.'), m8i('The fish lives in water.', 'O peixe vive na água.'),
    ], 'Lives in = vive em. Com he/she/it o verbo ganha -s: lives.'),
  ],
  rodadas: [
    m8multi('Marque os 2 animais que vivem neste lugar.', { mapa: 'artico', texto: 'This place is very cold.\nThere is a lot of ice and snow.' }, ['polar bear', 'penguin'], ['camel', 'monkey'], 'Frio, gelo e neve: urso-polar e pinguim vivem em lugares assim. Camelo vive no deserto e macaco na selva.', 'Frio, gelo e neve.'),
    m8multi('Marque os 2 animais que vivem neste lugar.', { mapa: 'deserto', texto: 'This place is very hot and dry.\nThere is sand and sun.' }, ['camel', 'snake'], ['penguin', 'fish'], 'Quente e seco: camelo e cobra. Pinguim precisa de frio e peixe precisa de água.', 'Quente e seco.'),
    m8multi('Marque os 3 animais que vivem neste lugar.', { mapa: 'oceano', texto: 'There is a lot of salt water here.' }, ['dolphin', 'shark', 'whale'], ['lion', 'monkey'], 'Salt water = água salgada: o oceano. Golfinho, tubarão e baleia vivem nele.', 'Água salgada.'),
    m8mcq('Which animal lives in the jungle?', { mapa: 'selva', texto: 'There are many tall trees. It is warm and wet.' }, 'monkey', ['shark', 'polar bear', 'camel'], 'Selva: quente, úmida, cheia de árvores. O macaco sobe nas árvores.', 'Quente, úmida e com árvores.'),
    m8mcq('Qual é o habitat?', { mapa: 'savana', texto: 'It is a big, hot, dry place with a lot of grass and very few trees.' }, 'savanna', ['Arctic', 'ocean', 'forest'], 'Grama, calor e poucas árvores: savana.', ''),
    m8mcq('Qual é o habitat?', { texto: 'The water moves and goes to the sea. Fish live here.' }, 'river', ['lake', 'desert', 'ocean'], 'A água que corre até o mar é de rio. No lago a água fica parada.', ''),
    m8mcq('Qual é o habitat?', { texto: 'It is hot and wet all year. Monkeys and parrots live here.' }, 'jungle', ['forest', 'savanna', 'Arctic'], 'Quente e úmida o ano todo é a selva. A floresta (forest) também tem árvores, mas costuma ter estações mais frias.', ''),
    m8match('Ligue o habitat ao animal.', {}, [['desert', 'camel'], ['ocean', 'whale'], ['jungle', 'monkey'], ['Arctic', 'polar bear']], 'Cada animal tem o seu lugar.', ''),
  ],
};

MMJ8_JOGOS['1.2'] = {
  etapa: 1, num: '1.2', nome: 'Quem sou eu?', imagem: false, hab: 'raciocinio',
  desc: 'Descubra o animal por pistas: a cada pista, sobram menos possibilidades.',
  ficha: m8ficha(
    'Descrever animais por características e ações (I am..., I have..., I can...).',
    'Adjetivos e cores (Fase 05) e verbos (Fase 04).',
    'wild, domestic, dangerous, small, large, fast, slow, strong, weak; swim, fly, run, climb, hunt, sleep, eat, jump.',
    'Características e ações apresentadas antes das pistas.',
    'Pistas simples sobre um animal.',
    'Quatro pistas combinadas.',
    'Uma pista falsa no meio das verdadeiras.'),
  licao: [
    m8ls('Características', [
      m8i('wild / domestic', 'selvagem / doméstico'), m8i('dangerous', 'perigoso'), m8i('small / large', 'pequeno / grande'), m8i('fast / slow', 'rápido / lento'), m8i('strong / weak', 'forte / fraco'),
    ], ''),
    m8ls('Ações e partes do corpo', [
      m8i('swim', 'nadar'), m8i('fly', 'voar'), m8i('run', 'correr'), m8i('climb', 'subir/escalar'), m8i('hunt', 'caçar'), m8i('sleep', 'dormir'), m8i('eat', 'comer'), m8i('jump', 'pular'),
      m8i('I have four legs.', 'Eu tenho quatro patas.'), m8i('I have a long neck.', 'Eu tenho um pescoço comprido.'), m8i('I can fly.', 'Eu sei voar.'),
    ], 'Leia todas as pistas antes de decidir: uma pista sozinha pode servir para vários animais.'),
  ],
  rodadas: [
    m8mcq('Quem sou eu?', { texto: 'I am an animal.\nI have four legs.\nI am very large.\nI have a long trunk.' }, 'elephant', ['lion', 'giraffe', 'whale'], 'Quatro patas, muito grande e tromba comprida (trunk): elefante.', 'Trunk = tromba.'),
    m8mcq('Quem sou eu?', { texto: 'I live in the ocean.\nI am the biggest animal in the ocean.' }, 'whale', ['shark', 'dolphin', 'turtle'], 'O maior animal do oceano é a baleia.', ''),
    m8mcq('Quem sou eu?', { texto: 'I have long legs and a long neck.\nI am very tall and I eat leaves.\nI live in the savanna.' }, 'giraffe', ['zebra', 'horse', 'elephant'], 'Pescoço comprido e muito alta: girafa.', ''),
    m8mcq('Quem sou eu?', { texto: 'I can fly.\nI have big eyes.\nI sleep in the day and I hunt at night.' }, 'owl', ['eagle', 'parrot', 'duck'], 'Dorme de dia e caça à noite: coruja.', ''),
    m8mcq('Quem sou eu?', { texto: 'I am small and fast.\nI have long ears.\nI jump.' }, 'rabbit', ['turtle', 'sheep', 'cow'], 'Pequeno, rápido, orelhas compridas e pula: coelho.', ''),
    m8mcq('Quem sou eu?', { texto: 'I am a black and white bird.\nI cannot fly.\nI live in a cold place.' }, 'penguin', ['eagle', 'duck', 'owl'], 'Ave que não voa e vive no frio: pinguim.', ''),
    m8mcq('Quem sou eu?', { texto: 'I am a domestic animal.\nI have four legs.\nI give milk.' }, 'cow', ['dog', 'chicken', 'cat'], 'Doméstico, quatro patas e dá leite: vaca.', ''),
    m8mcq('Which clue is false?', { texto: 'I am a shark.\n1) I live in water.\n2) I can fly.\n3) I have a fin on my back.' }, '2) I can fly.', ['1) I live in water.', '3) I have a fin on my back.'], 'Tubarão não voa. As outras pistas são verdadeiras.', ''),
  ],
};

MMJ8_JOGOS['1.3'] = {
  etapa: 1, num: '1.3', nome: 'Habitat em perigo', imagem: false, hab: 'raciocinio',
  desc: 'Entenda o que acontece com os animais quando o ambiente muda.',
  ficha: m8ficha(
    'Causa e consequência: o que muda no ambiente afeta quem vive ali.',
    'there is/there are, negação e habitats (1.1).',
    'dry, dirty, fire, no water, need, lose, leave.',
    'Mudanças (seca, poluição, fogo) apresentadas com frases modelo.',
    'Identificar o que mudou.',
    'Ler relatos e comparar duas cenas.',
    'Mesma lógica em outro habitat.'),
  licao: [
    m8ls('Quando o ambiente muda', [
      m8i('There is no water in the river.', 'Não há água no rio.'), m8i('The river is dry.', 'O rio está seco.'), m8i('The lake is dirty.', 'O lago está sujo.'),
      m8i('The forest is on fire.', 'A floresta está pegando fogo.'), m8i('There are no trees.', 'Não há árvores.'), m8i('Animals need water, trees and food.', 'Os animais precisam de água, árvores e comida.'),
      m8i('The animals leave their home.', 'Os animais deixam a sua casa.'),
    ], 'No ... / no + substantivo mostra que algo não existe mais.'),
  ],
  rodadas: [
    m8mcq('O que mudou?', { mapa: 'rio_seco', texto: 'There is no water in the river.' }, 'The river is dry.', ['The river is full.', 'The river is cold.', 'The river is fast.'], 'Sem água, o rio está seco.', 'Compare com o rio com água.'),
    m8multi('Which animals live in the river?', { mapa: 'rio_cheio', texto: 'There is no water in the river now.' }, ['fish', 'frog', 'duck'], ['camel', 'lion'], 'Peixe, sapo e pato dependem do rio. Eles são os afetados quando o rio seca.', ''),
    m8multi('The forest is on fire. Which animals lose their home?', {}, ['monkey', 'owl', 'fox'], ['whale', 'shark'], 'Macaco, coruja e raposa vivem na floresta. Baleia e tubarão vivem no mar.', ''),
    m8mcq('There are no trees now. Which animal needs trees?', {}, 'monkey', ['dolphin', 'shark', 'camel'], 'O macaco sobe e vive nas árvores.', ''),
    m8mcq('Quem é afetado?', { texto: 'The lake is dirty. There is a lot of trash in the water.' }, 'The fish', ['The camel', 'The lion', 'The eagle'], 'O peixe vive na água suja do lago.', ''),
    m8mcq('Por que os animais saem?', { texto: 'It did not rain for six months. The river is dry. The animals go to another place.' }, 'Porque não há água.', ['Porque há muita neve.', 'Porque o rio está cheio.', 'Porque é inverno.'], 'Sem chuva o rio secou, então eles procuram água em outro lugar.', ''),
    m8mcq('What changed?', { texto: 'Before: The river is full. Many fish are in the river.\nAfter: The river is dry. There are no fish.' }, 'There is no water and no fish now.', ['There is more water now.', 'There are more fish now.', 'The river is bigger.'], 'Before = antes, After = depois: o rio secou e os peixes se foram.', ''),
    m8fix('Ache o erro.', {}, 'There is no animals in the river.', 'is', 'are', ['am', 'be'], 'Animals é plural: There are no animals.', ''),
  ],
};

// ───────────────────────── ETAPA 2 · Países, nacionalidades e idiomas ─────────────────────────

MMJ8_JOGOS['2.1'] = {
  etapa: 2, num: '2.1', nome: 'Passaporte investigativo', imagem: false, hab: 'leitura',
  desc: 'Complete passaportes: país, nacionalidade e idioma não são a mesma coisa.',
  ficha: m8ficha(
    'Diferenciar país, nacionalidade e idioma.',
    'Apresentação pessoal (Fase 03) e campos de formulário (Etapa 6 da Fase 07).',
    'Brazil/Brazilian/Portuguese, Japan/Japanese, France/French, Mexico/Mexican/Spanish, Germany/German, Italy/Italian.',
    'Tabela país → nacionalidade → idioma ensinada primeiro.',
    'Completar um campo que falta.',
    'Achar a informação trocada e comparar passaportes.',
    'Mais países nos mesmos formatos.'),
  licao: [
    m8ls('País, nacionalidade e idioma', [
      m8i('Brazil → Brazilian → Portuguese', 'Brasil → brasileiro → português'), m8i('United States → American → English', 'Estados Unidos → americano → inglês'),
      m8i('Japan → Japanese → Japanese', 'Japão → japonês → japonês'), m8i('France → French → French', 'França → francês → francês'),
      m8i('Germany → German → German', 'Alemanha → alemão → alemão'), m8i('Italy → Italian → Italian', 'Itália → italiano → italiano'),
      m8i('Spain → Spanish → Spanish', 'Espanha → espanhol → espanhol'), m8i('Mexico → Mexican → Spanish', 'México → mexicano → espanhol'),
      m8i('China → Chinese → Chinese', 'China → chinês → chinês'), m8i('Canada → Canadian → English / French', 'Canadá → canadense → inglês / francês'),
    ], 'São três informações diferentes. Em inglês, nacionalidades e idiomas começam com letra maiúscula.'),
  ],
  rodadas: [
    m8mcq('Qual é a Nationality de Lucas?', { texto: 'TRAVEL PROFILE\nName: Lucas\nCountry: Brazil\nNationality: ?\nLanguage: Portuguese' }, 'Brazilian', ['Brazil', 'Portuguese', 'American'], 'Quem nasce no Brazil (país) é Brazilian (nacionalidade).', 'Nacionalidade termina diferente do país.'),
    m8mcq('Qual é a Language de Yuki?', { texto: 'TRAVEL PROFILE\nName: Yuki\nCountry: Japan\nNationality: Japanese\nLanguage: ?' }, 'Japanese', ['Japan', 'Chinese', 'English'], 'No Japão fala-se japonês: Japanese.', ''),
    m8mcq('Qual é a Nationality de Pierre?', { texto: 'TRAVEL PROFILE\nName: Pierre\nCountry: France\nNationality: ?\nLanguage: French' }, 'French', ['France', 'German', 'Italian'], 'France (país) → French (nacionalidade).', ''),
    m8mcq('Qual é a Language de Carlos?', { texto: 'TRAVEL PROFILE\nName: Carlos\nCountry: Mexico\nNationality: Mexican\nLanguage: ?' }, 'Spanish', ['Mexican', 'English', 'Italian'], 'No México fala-se espanhol: Spanish. Mexican é a nacionalidade, não o idioma.', ''),
    m8mcq('Qual informação está errada?', { texto: 'Name: Hans\nCountry: Germany\nNationality: Spanish\nLanguage: German' }, 'Nationality', ['Country', 'Language', 'Name'], 'Quem é da Alemanha (Germany) tem nacionalidade German, não Spanish.', ''),
    m8multi('Maria: Country: ? / Nationality: Italian / Language: ?  Marque os 2 que completam.', {}, ['Italy', 'Italian'], ['Spain', 'French'], 'País: Italy. Idioma: Italian.', ''),
    m8mcq('Qual frase é verdadeira?', { texto: 'A — Country: Canada, Nationality: Canadian, Language: English, French\nB — Country: United States, Nationality: American, Language: English' }, 'A speaks two languages.', ['B speaks French.', 'A is American.', 'B is Canadian.'], 'A fala inglês e francês. B só inglês, e é americano.', ''),
    m8match('Ligue o país à nacionalidade.', {}, [['Brazil', 'Brazilian'], ['Japan', 'Japanese'], ['Germany', 'German'], ['Spain', 'Spanish'], ['China', 'Chinese']], 'A nacionalidade descreve quem é daquele país.', ''),
  ],
};

MMJ8_JOGOS['2.2'] = {
  etapa: 2, num: '2.2', nome: 'Conexões pelo mundo', imagem: false, hab: 'assoc',
  desc: 'Monte as relações entre países, nacionalidades e idiomas, inclusive de quem fala mais de um.',
  ficha: m8ficha(
    'Relações país–nacionalidade–idioma, com pessoas que falam mais de um idioma.',
    '2.1.',
    'Canadian, English, French, multilingual.',
    'A regra de que a nacionalidade não define todos os idiomas.',
    'Ligar cartões.',
    'Completar relações e ler perfis.',
    'Combinações possíveis em um conjunto de perfis.'),
  licao: [
    m8ls('Nem sempre é um para um', [
      m8i('Canada → Canadian → English / French', 'No Canadá há dois idiomas oficiais.'), m8i('Sofia is Canadian. She speaks English and French.', 'Sofia é canadense. Ela fala inglês e francês.'),
      m8i('Pablo is Mexican. He speaks Spanish and English.', 'Pablo é mexicano. Ele fala espanhol e inglês.'),
    ], 'Uma pessoa pode falar mais de um idioma, e a nacionalidade não mostra todos os idiomas que ela conhece.'),
  ],
  rodadas: [
    m8match('Ligue o país ao idioma principal.', {}, [['Brazil', 'Portuguese'], ['France', 'French'], ['Italy', 'Italian'], ['Germany', 'German']], 'O idioma mais falado em cada país.', ''),
    m8order('Ponha em ordem: país, nacionalidade, idioma.', {}, ['Brazil', 'Brazilian', 'Portuguese'], 'Primeiro o país, depois a nacionalidade, depois o idioma.', 'País → nacionalidade → idioma.'),
    m8mcq('Japan → Japanese → ___', { frase: 'Japan → Japanese → ___' }, 'Japanese', ['English', 'Chinese', 'Korean'], 'Idioma do Japão: Japanese (a mesma palavra da nacionalidade).', ''),
    m8mcq('Germany → ___ → German', { frase: 'Germany → ___ → German' }, 'German', ['Germany', 'Spanish', 'Japanese'], 'A nacionalidade também é German.', ''),
    m8mcq('The United States → American → ___', { frase: 'The United States → American → ___' }, 'English', ['American', 'Spanish', 'French'], 'O idioma mais usado: English.', ''),
    m8multi('Sofia is Canadian. Marque os idiomas que ela fala.', { texto: 'Sofia is Canadian. She speaks English and French.' }, ['English', 'French'], ['Spanish', 'Portuguese'], 'O texto diz English and French.', ''),
    m8mcq('Pablo is Mexican. Qual idioma ele provavelmente fala?', {}, 'Spanish', ['Mexican', 'Italian', 'Chinese'], 'Mexican é nacionalidade. O idioma é Spanish. Ele ainda pode falar outros.', ''),
    m8multi('Quem pode ser canadense?', { texto: 'Ana: Brazil. Portuguese.\nLiam: Canada. English.\nChloé: Canada. French.\nTom: United States. English.' }, ['Liam', 'Chloé'], ['Ana', 'Tom'], 'Liam e Chloé são do Canada. Os dois idiomas do país aparecem nos perfis.', ''),
  ],
};

MMJ8_JOGOS['2.3'] = {
  etapa: 2, num: '2.3', nome: 'Quem está falando?', imagem: false, hab: 'leitura',
  desc: 'Leia conversas curtas e responda sobre origem, nacionalidade e idiomas de cada pessoa.',
  ficha: m8ficha(
    'Interpretar apresentações e perguntas com Where, What e Which.',
    '2.1 e 2.2; perguntas Wh- (Fase 07).',
    'Where is...from? What is her nationality? Which languages...?',
    'Apresentação modelo com as três perguntas.',
    'Achar a informação explícita.',
    'Cruzar informações de três pessoas.',
    'Achar a afirmação errada de um resumo.'),
  licao: [
    m8ls('Apresentar-se e perguntar', [
      m8i('Hello! My name is Anna. I am from Germany. I speak German and English.', 'Olá! Meu nome é Anna. Sou da Alemanha. Falo alemão e inglês.'),
      m8i('Where is Anna from?', 'De onde a Anna é? → Germany'), m8i('What is her nationality?', 'Qual é a nacionalidade dela? → German'), m8i('Which languages does she speak?', 'Que idiomas ela fala? → German and English'),
    ], 'Where = país. What nationality = nacionalidade. Which languages = idiomas.'),
  ],
  rodadas: [
    m8mcq('Where is Anna from?', { texto: 'Hello! My name is Anna. I am from Germany. I speak German and English.' }, 'Germany', ['German', 'English', 'Spain'], 'I am from Germany: o país.', 'Where pede o país.'),
    m8mcq('What is her nationality?', { texto: 'Hello! My name is Anna. I am from Germany. I speak German and English.' }, 'German', ['Germany', 'English', 'Anna'], 'Quem é da Germany é German.', ''),
    m8multi('Which languages does she speak?', { texto: 'Hello! My name is Anna. I am from Germany. I speak German and English.' }, ['German', 'English'], ['French', 'Spanish'], 'I speak German and English.', ''),
    m8mcq('Who is Mexican?', { texto: 'Kenji: Hi! I am Kenji. I am from Japan.\nMaria: Hello, Kenji! I am Maria. I am from Mexico. I speak Spanish.' }, 'Maria', ['Kenji', 'Both', 'Nobody'], 'Maria é do Mexico: Mexican.', ''),
    m8mcq('Where is Kenji from?', { texto: 'Kenji: Hi! I am Kenji. I am from Japan.\nMaria: Hello, Kenji! I am Maria. I am from Mexico. I speak Spanish.' }, 'Japan', ['Mexico', 'Spain', 'China'], 'Kenji: I am from Japan.', ''),
    m8multi('Who speaks English?', { texto: 'Lia: I am Brazilian. I speak Portuguese.\nMax: I am German. I speak German and English.\nSue: I am American. I speak English.' }, ['Max', 'Sue'], ['Lia'], 'Max e Sue dizem English. Lia fala Portuguese.', ''),
    m8mcq('Who is German?', { texto: 'Lia: I am Brazilian. I speak Portuguese.\nMax: I am German. I speak German and English.\nSue: I am American. I speak English.' }, 'Max', ['Lia', 'Sue', 'Nobody'], 'Max diz I am German.', ''),
    m8mcq('Qual frase do resumo está errada?', { texto: 'Lia: I am Brazilian. I speak Portuguese.\nMax: I am German. I speak German and English.\nSue: I am American. I speak English.\n\nSUMMARY:\nLia is Brazilian.\nMax speaks German and English.\nSue speaks Portuguese.' }, 'Sue speaks Portuguese.', ['Lia is Brazilian.', 'Max speaks German and English.'], 'Sue fala English, não Portuguese.', ''),
  ],
};

// ───────────────────────── ETAPA 3 · Clima, estações e natureza ─────────────────────────

MMJ8_JOGOS['3.1'] = {
  etapa: 3, num: '3.1', nome: 'Central do clima', imagem: false, hab: 'leitura',
  desc: 'Interprete previsões do tempo e descubra como está o clima e a temperatura.',
  ficha: m8ficha(
    'Descrever o tempo e a temperatura; perguntar What is the weather like?',
    'Números, estados e adjetivos (Fase 05) e perguntas.',
    'sunny, rainy, cloudy, windy, snowy, stormy, hot, warm, cool, cold, degrees.',
    'Símbolos e palavras do clima e uma escala de temperatura.',
    'Símbolo → palavra e frases curtas.',
    'Comparar previsões e achar a incompatível.',
    'Montar uma previsão.'),
  licao: [
    m8ls('O tempo (weather)', [
      m8i('sunny', 'ensolarado ☀️'), m8i('rainy', 'chuvoso 🌧️'), m8i('cloudy', 'nublado ☁️'), m8i('windy', 'ventoso 💨'), m8i('snowy', 'com neve ❄️'), m8i('stormy', 'com tempestade ⛈️'),
      m8i('What is the weather like?', 'Como está o tempo?'), m8i('It is cloudy and windy today.', 'Hoje está nublado e ventoso.'),
    ], '', { mapa: 'clima' }),
    m8ls('Temperatura', [
      m8i('hot (30°C)', 'muito quente'), m8i('warm (22°C)', 'agradável/quente'), m8i('cool (12°C)', 'fresco'), m8i('cold (2°C)', 'frio'),
      m8i('The temperature is 12 degrees.', 'A temperatura é de 12 graus.'),
    ], 'Degrees = graus. Cool é mais ameno do que cold.'),
  ],
  rodadas: [
    m8match('Ligue o símbolo à palavra.', {}, [['☀️', 'sunny'], ['🌧️', 'rainy'], ['☁️', 'cloudy'], ['💨', 'windy'], ['❄️', 'snowy'], ['⛈️', 'stormy']], 'Os seis símbolos do tempo.', ''),
    m8mcq('What is the weather like?', { texto: "It's cloudy and windy today. The temperature is 12 degrees." }, 'It is cloudy and windy.', ['It is sunny and hot.', 'It is rainy and warm.', 'It is snowy and cold.'], 'O texto diz cloudy and windy.', 'Leia a primeira frase.'),
    m8mcq('Is it sunny?', { texto: "It's cloudy and windy today. The temperature is 12 degrees." }, "No, it isn't.", ['Yes, it is.', "No, it doesn't.", 'Yes, it does.'], 'Está nublado, não ensolarado. Com be a resposta curta usa isn\'t.', ''),
    m8mcq('How is the temperature?', { texto: "It's cloudy and windy today. The temperature is 12 degrees." }, 'It is cool.', ['It is hot.', 'It is warm.', 'It is very cold.'], '12 graus: cool (fresco).', 'Veja a escala da lição.'),
    m8mcq('Which day is warmer?', { texto: 'Monday: sunny, 28 degrees\nTuesday: rainy, 15 degrees' }, 'Monday', ['Tuesday', 'Both days'], '28 é mais quente que 15.', ''),
    m8mcq('Which day is rainy?', { texto: 'Monday: sunny, 28 degrees\nTuesday: rainy, 15 degrees' }, 'Tuesday', ['Monday', 'Both days'], 'Tuesday: rainy.', ''),
    m8mcq('Qual previsão é incompatível (não faz sentido)?', {}, 'It is snowy and 30 degrees.', ['It is sunny and 28 degrees.', 'It is rainy and 15 degrees.', 'It is snowy and 0 degrees.'], 'Neve exige frio. Com 30 graus não neva.', ''),
    m8build('Monte: "Hoje está chuvoso e ventoso."', {}, 'It is rainy and windy today', ['sunny', 'are'], 'It is rainy and windy today.', ''),
  ],
};

MMJ8_JOGOS['3.2'] = {
  etapa: 3, num: '3.2', nome: 'O ano em transformação', imagem: false, hab: 'raciocinio',
  desc: 'Relacione cada mudança da natureza à estação do ano.',
  ficha: m8ficha(
    'As quatro estações e as mudanças da natureza em cada uma; frases no presente contínuo.',
    'Clima (3.1), cores e ações.',
    'spring, summer, autumn/fall, winter, tree, flower, leaf, mountain, lake.',
    'Estações e natureza apresentadas separadamente e depois ligadas.',
    'Reconhecer as estações.',
    'Descobrir a estação por frases e ordenar.',
    'Descrições sem imagem.'),
  licao: [
    m8ls('Natureza', [
      m8i('tree', 'árvore'), m8i('flower', 'flor'), m8i('leaf / leaves', 'folha / folhas'), m8i('river', 'rio'), m8i('mountain', 'montanha'), m8i('lake', 'lago'), m8i('forest', 'floresta'),
    ], ''),
    m8ls('As estações e suas mudanças', [
      m8i('spring', 'primavera: flores aparecem, árvores ficam verdes'), m8i('summer', 'verão: quente e ensolarado'), m8i('autumn / fall', 'outono: as folhas mudam de cor e caem'), m8i('winter', 'inverno: frio, neve'),
      m8i('The leaves are falling from the trees.', 'As folhas estão caindo das árvores.'), m8i('Flowers are growing.', 'As flores estão crescendo.'),
    ], 'Autumn (inglês britânico) e fall (inglês americano) são a mesma estação.', { mapa: 'estacoes' }),
  ],
  rodadas: [
    m8match('Ligue o símbolo à estação.', {}, [['🌸', 'spring'], ['☀️', 'summer'], ['🍂', 'autumn'], ['❄️', 'winter']], 'Flor = primavera, sol = verão, folha caída = outono, neve = inverno.', ''),
    m8mcq('Which season is it?', { texto: 'The leaves are falling from the trees.' }, 'Autumn', ['Spring', 'Summer', 'Winter'], 'Folhas caindo: outono.', 'Folhas caindo.'),
    m8mcq('Which season is it?', { texto: 'Flowers are growing and the trees are green.' }, 'Spring', ['Autumn', 'Winter', 'Summer'], 'Flores e árvores verdes: primavera.', ''),
    m8mcq('Which season is it?', { texto: 'It is hot and sunny. People go to the beach.' }, 'Summer', ['Winter', 'Spring', 'Autumn'], 'Calor e praia: verão.', ''),
    m8mcq('Which season is it?', { texto: 'There is snow on the mountains and the lake is ice.' }, 'Winter', ['Summer', 'Spring', 'Autumn'], 'Neve e gelo: inverno.', ''),
    m8order('Ponha as estações em ordem, começando pela primavera.', {}, ['spring', 'summer', 'autumn', 'winter'], 'Primavera, verão, outono e inverno.', ''),
    m8mcq('"As folhas estão caindo."', {}, 'The leaves are falling.', ['The leaves fall to be.', 'The leaf is falling.', 'The leaves falling.'], 'Leaves é plural: are falling.', ''),
    m8mcq('Which season is it?', { texto: 'The trees have no leaves. The ground is white. The river is ice.' }, 'Winter', ['Autumn', 'Spring', 'Summer'], 'Sem folhas, chão branco e rio congelado: inverno.', ''),
    m8mcq('Autumn também se diz:', {}, 'fall', ['spring', 'winter', 'summer'], 'No inglês americano, outono é fall.', ''),
  ],
};

MMJ8_JOGOS['3.3'] = {
  etapa: 3, num: '3.3', nome: 'Previsão com consequências', imagem: false, hab: 'raciocinio',
  desc: 'Veja o que acontece quando o tempo muda: previsão, consequência e escolha.',
  ficha: m8ficha(
    'Causa e consequência do clima (so, because).',
    'Clima (3.1), conectores (Fase 07) e estados.',
    'wet, dry, storm, strong wind, umbrella, sunglasses, covered with.',
    'Pares causa–consequência apresentados.',
    'Uma condição e uma consequência clara.',
    'Várias consequências e escolhas.',
    'Comparar antes e depois.'),
  licao: [
    m8ls('Causa e consequência', [
      m8i('It is raining heavily. The ground is wet.', 'Chove forte. O chão está molhado.'), m8i('It is snowing. The streets are white.', 'Está nevando. As ruas estão brancas.'),
      m8i('It is very hot. People drink a lot of water.', 'Está muito quente. As pessoas bebem muita água.'), m8i('There is a storm. The wind is strong.', 'Há uma tempestade. O vento está forte.'),
      m8i('umbrella / sunglasses', 'guarda-chuva / óculos de sol'),
    ], 'So = por isso. It is raining, so the ground is wet.'),
  ],
  rodadas: [
    m8mcq('It is raining heavily. Qual é a consequência?', {}, 'The ground is wet.', ['The sky is sunny.', 'The trees are covered with snow.', 'The ground is dry.'], 'Chuva forte molha o chão.', 'Chuva molha.'),
    m8mcq('It is snowing all night. Qual é a consequência?', {}, 'The streets are white.', ['The streets are green.', 'The river is hot.', 'The sun is strong.'], 'Neve cobre as ruas de branco.', ''),
    m8mcq('It is very hot today. Qual é a consequência?', {}, 'People drink a lot of water.', ['People wear big jackets.', 'The lake is ice.', 'People make snowmen.'], 'No calor se bebe muita água.', ''),
    m8multi('There is a strong storm. Marque 2 consequências.', {}, ['The wind is strong.', 'The sky is dark.'], ['The sun is bright.', 'The day is warm and dry.'], 'Tempestade: vento forte e céu escuro.', ''),
    m8mcq('What should Anna do?', { texto: 'Tomorrow: windy and rainy.\nAnna wants to walk in the park.' }, 'Anna should take an umbrella.', ['Anna should wear sunglasses.', 'Anna should buy ice cream.', 'Anna should go swimming.'], 'Vai chover: guarda-chuva (umbrella).', ''),
    m8mcq('What changed?', { texto: 'Before: It is sunny and the ground is dry.\nAfter: It is raining and the ground is wet.' }, 'It is rainy and the ground is wet now.', ['It is sunny now.', 'The ground is dry now.', 'Nothing changed.'], 'Before/After mostram a mudança: de sol e seco para chuva e molhado.', ''),
    m8fix('Ache o erro.', {}, 'It is snowing, so the ground is dry.', 'dry', 'white', ['hot', 'green'], 'Se neva, o chão fica branco (e molhado), não seco.', ''),
    m8build('Monte: "Está chovendo, então o chão está molhado."', {}, 'It is raining so the ground is wet', ['sunny', 'dry'], 'It is raining, so the ground is wet.', ''),
  ],
};

// ───────────────────────── ETAPA 4 · Pronomes objeto e relações ─────────────────────────

MMJ8_JOGOS['4.1'] = {
  etapa: 4, num: '4.1', nome: 'Quem recebe a ação?', imagem: false, hab: 'gramatica',
  desc: 'Primeiro, entenda quem faz e quem recebe a ação. Depois, os pronomes objeto.',
  ficha: m8ficha(
    'Quem faz a ação (sujeito) e quem a recebe; primeiros pronomes objeto.',
    'Pessoas, ações e frases (Fases 03 e 04).',
    'me, you, him, her, it, us, them.',
    'Uma lição só sobre sujeito e objeto, e só depois a tabela dos pronomes.',
    'Identificar quem recebe.',
    'Escolher o pronome objeto adequado.',
    'Frases com mais de duas pessoas.'),
  licao: [
    m8ls('Quem faz e quem recebe', [
      m8i('Tom helps Anna.', 'Tom ajuda a Anna. → Tom faz a ação; Anna recebe a ação.'), m8i('Anna calls Peter.', 'Anna liga para o Peter. → Anna faz; Peter recebe.'),
      m8i('Tom gives Anna a book.', 'Tom dá um livro à Anna. → Anna recebe o livro.'),
    ], 'Pergunte sempre: quem faz? quem recebe? Em inglês, quem faz vem antes do verbo.'),
    m8ls('Os pronomes objeto', [
      m8i('I → me', 'Anna calls me.'), m8i('you → you', 'Tom helps you.'), m8i('he → him', 'Anna helps him.'), m8i('she → her', 'Tom helps her.'),
      m8i('it → it', 'Look at it.'), m8i('we → us', 'They help us.'), m8i('they → them', 'We see them.'),
    ], 'Pronome sujeito vem ANTES do verbo (She helps). Pronome objeto vem DEPOIS do verbo (Tom helps her).'),
  ],
  rodadas: [
    m8mcq('Quem recebe o livro?', { texto: 'Tom gives Anna a book.' }, 'Anna', ['Tom', 'O livro', 'Ninguém'], 'Tom dá; Anna recebe.', 'Quem recebe vem depois do verbo.'),
    m8mcq('Quem recebe a ligação?', { texto: 'Anna calls Peter.' }, 'Peter', ['Anna', 'Os dois', 'Ninguém'], 'Anna faz a ligação; Peter a recebe.', ''),
    m8mcq('Quem é "her"?', { texto: 'Tom gives Anna a book. Tom gives the book to her.' }, 'Anna', ['Tom', 'Peter', 'The book'], 'Her substitui Anna: ela recebe o livro.', ''),
    m8mcq('Quem é "him"?', { texto: 'Peter calls Anna. Anna calls him.' }, 'Peter', ['Anna', 'Tom', 'Ninguém'], 'Him substitui Peter, que recebe a ligação da Anna.', ''),
    m8mcq('Anna helps Tom. Anna helps ___.', { frase: 'Anna helps Tom. Anna helps ___.' }, 'him', ['he', 'her', 'they'], 'Tom recebe a ajuda: him. He seria quem ajuda.', ''),
    m8mcq('Anna and Tom help the boys. They help ___.', { frase: 'Anna and Tom help the boys. They help ___.' }, 'them', ['they', 'him', 'her'], 'The boys são vários e recebem a ação: them.', ''),
    m8mcq('Quem recebe a caneta?', { texto: 'Tom gives Anna a book. Anna gives Peter a pen.' }, 'Peter', ['Anna', 'Tom', 'Ninguém'], 'Anna dá a caneta; Peter a recebe.', ''),
    m8mcq('"Anna gives it to him." Quem é "him" e o que é "it"?', { texto: 'Tom gives Anna a book. Anna gives Peter a pen.' }, 'him = Peter; it = the pen', ['him = Tom; it = the pen', 'him = Peter; it = the book', 'him = Anna; it = the pen'], 'Anna dá a caneta (it) ao Peter (him).', ''),
  ],
};

MMJ8_JOGOS['4.2'] = {
  etapa: 4, num: '4.2', nome: 'Substitua sem perder o significado', imagem: false, hab: 'gramatica',
  desc: 'Troque nomes por pronomes objeto e entenda por que um pronome serve e outro não.',
  ficha: m8ficha(
    'Substituir nomes por me, you, him, her, it, us, them sem mudar o sentido.',
    '4.1.',
    'me, him, her, it, us, them.',
    'A regra: quem recebe a ação usa o pronome objeto.',
    'Uma pessoa e duas alternativas.',
    'Vários personagens e um parágrafo.',
    'Frases novas com os mesmos pronomes.'),
  licao: [
    m8ls('Como substituir', [
      m8i('I see Maria. → I see her.', 'Maria recebe a ação de ver: her (e não she).'), m8i('We know Tom. → We know him.', 'Tom recebe: him.'),
      m8i('The dog likes my sister and me. → The dog likes us.', 'Minha irmã e eu = nós, objeto: us.'),
      m8i('They see John and Peter. → They see them.', 'John e Peter = vários, objeto: them.'),
    ], 'She, he, we, they fazem a ação. Her, him, us, them recebem.'),
  ],
  rodadas: [
    m8mcq('I see Maria. I see ___.', { frase: 'I see Maria. I see ___.' }, 'her', ['he', 'she', 'they'], 'Maria recebe a ação de ver. Por isso é her (objeto). She seria quem vê.', 'Quem recebe?'),
    m8mcq('We know Tom. We know ___.', { frase: 'We know Tom. We know ___.' }, 'him', ['he', 'her', 'them'], 'Tom é homem e recebe a ação: him.', ''),
    m8mcq('The dog likes my sister and me. The dog likes ___.', { frase: 'The dog likes my sister and me. The dog likes ___.' }, 'us', ['we', 'them', 'her'], 'Minha irmã e eu somos nós, recebendo a ação: us.', ''),
    m8mcq('Anna and Peter help John. They help ___.', { frase: 'Anna and Peter help John. They help ___.' }, 'him', ['he', 'them', 'us'], 'They são Anna e Peter, que fazem. John recebe: him.', ''),
    m8mcq('Look at the cat. Look at ___.', { frase: 'Look at the cat. Look at ___.' }, 'it', ['he', 'them', 'us'], 'Cat (coisa/animal) vira it.', ''),
    m8mcq('They invite Maria and me. They invite ___.', { frase: 'They invite Maria and me. They invite ___.' }, 'us', ['we', 'them', 'her'], 'Maria e eu recebemos o convite: us.', ''),
    m8mcq('Tom and Anna see John and Peter. They see ___.', { frase: 'Tom and Anna see John and Peter. They see ___.' }, 'them', ['they', 'us', 'him'], 'John e Peter recebem: them.', ''),
    m8mcq('Maria is my friend. I call Maria every day. Maria calls me too.', { texto: 'Maria is my friend. I call Maria every day. Maria calls me too.' }, 'I call her every day. She calls me too.', ['I call she every day. She calls me too.', 'I call her every day. Her calls me too.', 'I call she every day. Her calls I too.'], 'Maria recebe a ligação (her); depois ela faz a ligação (she) e eu recebo (me).', ''),
  ],
};

MMJ8_JOGOS['4.3'] = {
  etapa: 4, num: '4.3', nome: 'Conserte a conversa', imagem: false, hab: 'interacao',
  desc: 'Corrija conversas em que os pronomes foram usados do jeito errado.',
  ficha: m8ficha(
    'Corrigir o uso de pronomes objeto em diálogos e entender a quem cada um se refere.',
    '4.1 e 4.2.',
    'me, him, her, us, them, it.',
    'Os erros mais comuns (know she, call I) mostrados antes.',
    'Corrigir uma palavra.',
    'Corrigir falas inteiras.',
    'Descobrir a quem cada pronome se refere.'),
  licao: [
    m8ls('Erros comuns', [
      m8i('I know she. ✗', 'I know her. ✓  (Sarah recebe a ação de conhecer)'), m8i('She calls I. ✗', 'She calls me. ✓  (eu recebo a ligação)'), m8i('We love they. ✗', 'We love them. ✓'),
    ], 'Depois do verbo, use o pronome objeto: me, him, her, us, them.'),
  ],
  rodadas: [
    m8fix('Conserte a fala do diálogo.', { texto: 'A: Do you know Sarah?\nB: Yes, I know she.' }, 'Yes, I know she.', 'she', 'her', ['he', 'they'], 'Sarah recebe a ação de conhecer: her.', 'Depois do verbo.'),
    m8fix('Ache o erro.', {}, 'We love they.', 'they', 'them', ['us', 'he'], 'Eles recebem o amor: them.', ''),
    m8fix('Ache o erro.', {}, 'She calls I every day.', 'I', 'me', ['my', 'we'], 'Eu recebo a ligação: me.', ''),
    m8mcq('Qual resposta está correta?', { dialogo: [{ q: 'A', t: 'Do you see Tom?' }, { q: 'B', gap: true }] }, 'Yes, I see him.', ['Yes, I see he.', 'Yes, I see she.', 'Yes, I see they.'], 'Tom recebe a ação de ver: him.', ''),
    m8order('Ponha o diálogo em ordem.', {}, ['Do you know Sarah?', 'Yes, I know her.', 'Do you like her?', 'Yes, I like her a lot.'], 'Pergunta, resposta, nova pergunta, nova resposta.', ''),
    m8mcq('Qual fala está errada?', { texto: 'A: Do you know Tom and Anna?\nB: Yes, I know they.\nA: I like them.' }, 'Yes, I know they.', ['Do you know Tom and Anna?', 'I like them.'], 'Tom e Anna recebem: them, não they.', ''),
    m8mcq('Quem é "her"?', { texto: 'Anna: Where is the book?\nTom: I give it to her.' }, 'Anna', ['Tom', 'The book', 'Nobody'], 'Tom entrega o livro (it) à Anna (her).', ''),
    m8build('Monte: "Sim, eu a conheço."', {}, 'Yes I know her', ['she', 'hers'], 'Yes, I know her.', ''),
  ],
};

// ───────────────────────── ETAPA 5 · Sintomas comuns e situações de saúde ─────────────────────────

MMJ8_JOGOS['5.1'] = {
  etapa: 5, num: '5.1', nome: 'Detetive dos sintomas', imagem: false, hab: 'vocab',
  desc: 'Descubra o que a pessoa sente a partir do que ela diz.',
  ficha: m8ficha(
    'Sintomas comuns, partes do corpo e sensações; relatar o que sente.',
    'Corpo e saúde (Fase 07), estados e sensações (Fase 05).',
    'headache, stomachache, toothache, cough, fever, sore throat, runny nose, backache; tired, dizzy, sick, weak.',
    'Cada sintoma com a expressão e a frase modelo antes de qualquer cobrança.',
    'Um sintoma por relato.',
    'Dois sintomas no mesmo relato.',
    'Escolher entre várias alternativas.'),
  licao: [
    m8ls('Sintomas (toque no 🔊)', [
      m8i('headache', 'dor de cabeça'), m8i('stomachache', 'dor de barriga'), m8i('toothache', 'dor de dente'), m8i('backache', 'dor nas costas'),
      m8i('cough', 'tosse'), m8i('fever', 'febre'), m8i('sore throat', 'dor de garganta'), m8i('runny nose', 'nariz escorrendo'),
    ], 'Os sintomas terminados em -ache são "dor de ...": head-ache, stomach-ache, tooth-ache, back-ache.'),
    m8ls('Como dizer o que sente', [
      m8i('I have a headache.', 'Estou com dor de cabeça.'), m8i('My throat hurts.', 'Minha garganta dói.'), m8i('I have a fever.', 'Estou com febre.'), m8i('I feel sick.', 'Estou me sentindo mal.'),
      m8i('tired / dizzy / sick / weak', 'cansado / tonto / mal / fraco'), m8i('head, stomach, throat, nose, tooth, back', 'cabeça, barriga, garganta, nariz, dente, costas'),
    ], 'Para dor, use have a + sintoma, ou parte do corpo + hurts (My head hurts).'),
  ],
  rodadas: [
    m8mcq('Qual sintoma?', { texto: 'I have a headache. My head hurts.' }, 'headache', ['stomachache', 'toothache', 'backache'], 'Head = cabeça.', 'Head = cabeça.'),
    m8mcq('Qual sintoma?', { texto: 'My tooth hurts.' }, 'toothache', ['headache', 'stomachache', 'fever'], 'Tooth = dente.', ''),
    m8mcq('Qual sintoma?', { texto: 'My back hurts.' }, 'backache', ['headache', 'toothache', 'cough'], 'Back = costas.', ''),
    m8multi('Marque os 2 sintomas.', { texto: 'I have a cough and a sore throat.' }, ['cough', 'sore throat'], ['fever', 'runny nose'], 'O relato cita cough e sore throat.', ''),
    m8mcq('"Estou com febre."', {}, 'I have a fever.', ['I am a fever.', 'I feel a fever.', 'My fever hurts.'], 'Para sintomas: I have a + sintoma.', ''),
    m8mcq('Como a pessoa se sente?', { texto: 'My throat hurts. I feel weak.' }, 'Weak', ['Dizzy', 'Sick', 'Tired'], 'I feel weak = me sinto fraco.', ''),
    m8multi('Marque os 2 sintomas.', { texto: 'My nose is running and I have a cough.' }, ['runny nose', 'cough'], ['headache', 'toothache'], 'Nose is running = runny nose.', ''),
    m8match('Ligue o sintoma ao português.', {}, [['headache', 'dor de cabeça'], ['fever', 'febre'], ['cough', 'tosse'], ['sore throat', 'dor de garganta'], ['toothache', 'dor de dente']], 'Os sintomas mais comuns.', ''),
  ],
};

MMJ8_JOGOS['5.2'] = {
  etapa: 5, num: '5.2', nome: 'O que está acontecendo?', imagem: false, hab: 'leitura',
  desc: 'Compare o relato de três pessoas e responda sem confundir quem tem o quê.',
  ficha: m8ficha(
    'Localizar e comparar informações de várias pessoas; perguntas com Who e Does.',
    '5.1 e pronomes pessoais.',
    'Who has...? Who feels...? Does A have...?',
    'Relatos modelo lidos junto.',
    'Localizar um sintoma.',
    'Cruzar os relatos e negar.',
    'Achar a afirmação incorreta.'),
  licao: [
    m8ls('Perguntar sobre os relatos', [
      m8i('Who has a headache?', 'Quem está com dor de cabeça?'), m8i('Who feels sick?', 'Quem está se sentindo mal?'),
      m8i("Does A have a stomachache? — No, A doesn't.", 'A está com dor de barriga? — Não.'),
    ], 'Leia cada pessoa separadamente antes de responder.'),
  ],
  rodadas: [
    m8mcq('Who has a headache?', { texto: 'A: I have a headache. I feel tired.\nB: My stomach hurts. I feel sick.\nC: I have a cough and a runny nose.' }, 'A', ['B', 'C', 'Nobody'], 'A diz I have a headache.', 'Leia A, B e C.'),
    m8mcq('Who has a cough?', { texto: 'A: I have a headache. I feel tired.\nB: My stomach hurts. I feel sick.\nC: I have a cough and a runny nose.' }, 'C', ['A', 'B', 'Nobody'], 'C diz I have a cough.', ''),
    m8mcq('Who feels sick?', { texto: 'A: I have a headache. I feel tired.\nB: My stomach hurts. I feel sick.\nC: I have a cough and a runny nose.' }, 'B', ['A', 'C', 'Nobody'], 'B diz I feel sick.', ''),
    m8mcq('Does Person A have a stomachache?', { texto: 'A: I have a headache. I feel tired.\nB: My stomach hurts. I feel sick.\nC: I have a cough and a runny nose.' }, "No, A doesn't.", ['Yes, A does.', 'Yes, B does.', "No, B doesn't."], 'A tem dor de cabeça, não de barriga. Quem tem dor de barriga é B.', ''),
    m8mcq('Who feels tired?', { texto: 'A: I have a headache. I feel tired.\nB: My stomach hurts. I feel sick.\nC: I have a cough and a runny nose.' }, 'A', ['B', 'C', 'Nobody'], 'A: I feel tired.', ''),
    m8multi('Quais pessoas têm dor na cabeça ou na barriga?', { texto: 'A: I have a headache. I feel tired.\nB: My stomach hurts. I feel sick.\nC: I have a cough and a runny nose.' }, ['A', 'B'], ['C'], 'A (head) e B (stomach). C tem tosse e nariz escorrendo.', ''),
    m8mcq('Which sentence is false?', { texto: 'A: I have a headache. I feel tired.\nB: My stomach hurts. I feel sick.\nC: I have a cough and a runny nose.' }, 'C has a stomachache.', ['A feels tired.', 'B feels sick.'], 'C não falou de dor de barriga.', ''),
    m8mcq('"Person C does not have a headache." É verdadeiro?', { texto: 'A: I have a headache. I feel tired.\nB: My stomach hurts. I feel sick.\nC: I have a cough and a runny nose.' }, 'True', ['False'], 'C tem tosse e nariz escorrendo; dor de cabeça é de A.', ''),
  ],
};

MMJ8_JOGOS['5.3'] = {
  etapa: 5, num: '5.3', nome: 'Monte o atendimento', imagem: false, hab: 'interacao',
  desc: 'Monte e complete uma conversa simples entre paciente e profissional de saúde.',
  ficha: m8ficha(
    'Conversa de atendimento: What\'s wrong? How do you feel? Where does it hurt?',
    '5.1 e diálogos (Fase 06).',
    'doctor, patient, medicine, appointment.',
    'Perguntas do médico e respostas do paciente em pares.',
    'Ligar pergunta e resposta.',
    'Ordenar e completar falas.',
    'Construir sua própria fala de paciente.'),
  licao: [
    m8ls('No consultório', [
      m8i("What's wrong?", 'O que você tem?'), m8i('How do you feel?', 'Como você se sente?'), m8i('Where does it hurt?', 'Onde dói?'), m8i('Do you have a cough?', 'Você tem tosse?'),
      m8i('I have an appointment.', 'Tenho uma consulta marcada.'), m8i('Take this medicine.', 'Tome este remédio.'), m8i('doctor / patient', 'médico / paciente'),
    ], 'Perguntas do médico: What\'s wrong? How do you feel? Where does it hurt?'),
  ],
  rodadas: [
    m8match('Ligue a pergunta à resposta.', {}, [["What's wrong?", 'I have a fever.'], ['How do you feel?', 'I feel tired.'], ['Where does it hurt?', 'My throat hurts.'], ['Do you have a cough?', 'Yes, I do.']], 'Cada pergunta pede um tipo de resposta.', ''),
    m8order('Ponha a conversa em ordem.', {}, ["What's wrong?", 'I have a fever.', 'How do you feel?', 'I feel tired.'], 'Primeiro o problema, depois como se sente.', ''),
    m8mcq('Você é o paciente. Responda.', { dialogo: [{ q: 'Doctor', t: "What's wrong?" }, { q: 'Patient', gap: true }] }, 'I have a sore throat.', ['I am a doctor.', 'It is two dollars.', 'I am from Brazil.'], 'What\'s wrong? pede o problema.', 'Diga o que sente.'),
    m8mcq('Você é o paciente. Responda.', { dialogo: [{ q: 'Doctor', t: 'Where does it hurt?' }, { q: 'Patient', gap: true }] }, 'My stomach hurts.', ['My stomach is tall.', 'I stomach hurts.', 'I am a stomach.'], 'Where does it hurt? → parte do corpo + hurts.', ''),
    m8mcq('Você não tem febre. Responda.', { dialogo: [{ q: 'Doctor', t: 'Do you have a fever?' }, { q: 'Patient', gap: true }] }, "No, I don't. But I have a headache.", ['Yes, I am.', 'No, I am a fever.', "No, I doesn't."], "Resposta curta com do: No, I don't.", ''),
    m8build('Complete: "Eu tenho tosse e febre."', {}, 'I have a cough and a fever', ['has', 'am'], 'I have a cough and a fever.', ''),
    m8mcq('Qual fala combina com o relato?', { texto: 'Paulo has a toothache and feels weak.' }, 'My tooth hurts and I feel weak.', ['My head hurts and I feel tired.', 'I have a cough.', 'My back hurts and I feel dizzy.'], 'Toothache = My tooth hurts; weak = fraco.', ''),
    m8livre('Você é o paciente. Diga o que sente.', {}, [['i have', 'my', 'i feel'], ['headache', 'fever', 'cough', 'hurts', 'sick', 'tired', 'sore throat', 'stomachache', 'toothache']], 2, 'I have a headache and I feel tired.', 'Sintoma + sensação.', 'I have...'),
  ],
};

// ───────────────────────── ETAPA 6 · Grande investigação: conecte tudo ─────────────────────────

MMJ8_JOGOS['6.1'] = {
  etapa: 6, num: '6.1', nome: 'O relatório incompleto', imagem: false, hab: 'leitura',
  desc: 'Cruze informações espalhadas e complete um relatório sobre uma pessoa.',
  ficha: m8ficha(
    'Reunir informações de várias fontes: país, nacionalidade, idiomas, clima.',
    'Etapas 2 e 3 desta fase.',
    'Nada de vocabulário novo: só o já ensinado.',
    'Um exemplo de relatório preenchido.',
    'Informações explícitas.',
    'Informações em dois ou mais cartões e contradições.',
    'Montar uma frase-resumo.'),
  licao: [
    m8ls('Como investigar', [
      m8i('Emma is from Canada. She speaks English and French.', 'Cada cartão traz uma parte da informação.'), m8i('REPORT: Emma is from Canada. Her nationality is Canadian.', 'O relatório junta tudo.'),
    ], 'Leia todos os cartões antes de preencher. Se dois cartões se contradizem, descubra qual é o errado.'),
  ],
  rodadas: [
    m8mcq('Emma is from ___.', { texto: 'FOUND:\nEmma is from Canada.\nShe speaks English and French.\nIt is very cold today.\nThere is snow on the ground.' }, 'Canada', ['Canadian', 'English', 'Snow'], 'O país: Canada.', 'País, não nacionalidade.'),
    m8mcq('Her nationality is ___.', { texto: 'FOUND:\nEmma is from Canada.\nShe speaks English and French.\nIt is very cold today.\nThere is snow on the ground.' }, 'Canadian', ['Canada', 'French', 'American'], 'Quem é do Canada é Canadian.', ''),
    m8multi('She speaks ___ and ___.', { texto: 'FOUND:\nEmma is from Canada.\nShe speaks English and French.\nIt is very cold today.\nThere is snow on the ground.' }, ['English', 'French'], ['Canadian', 'Canada'], 'Idiomas: English e French.', ''),
    m8mcq('The weather is ___.', { texto: 'FOUND:\nEmma is from Canada.\nShe speaks English and French.\nIt is very cold today.\nThere is snow on the ground.' }, 'cold', ['hot', 'sunny', 'rainy'], 'It is very cold today.', ''),
    m8mcq('The ground is covered with ___.', { texto: 'FOUND:\nEmma is from Canada.\nShe speaks English and French.\nIt is very cold today.\nThere is snow on the ground.' }, 'snow', ['rain', 'leaves', 'water'], 'There is snow on the ground.', ''),
    m8mcq("What is Kenji's nationality?", { texto: 'Card 1: Kenji lives in Japan.\nCard 2: He speaks Japanese. It is hot and sunny there.' }, 'Japanese', ['Japan', 'Chinese', 'Korean'], 'O Card 1 dá o país; a nacionalidade de quem é do Japan é Japanese.', ''),
    m8multi('Quais afirmações do relatório estão erradas?', { texto: 'FOUND:\nEmma is from Canada.\nShe speaks English and French.\n\nREPORT:\nEmma is from the United States.\nShe speaks Spanish.' }, ['Emma is from the United States.', 'She speaks Spanish.'], ['Emma is from Canada.', 'She speaks English and French.'], 'As informações encontradas dizem Canada e English and French.', ''),
    m8build('Monte: "Emma é canadense."', {}, 'Emma is Canadian', ['Canada', 'Canadians'], 'Emma is Canadian.', ''),
  ],
};

MMJ8_JOGOS['6.2'] = {
  etapa: 6, num: '6.2', nome: 'Missão: o mundo mudou', imagem: false, hab: 'raciocinio',
  desc: 'Organize uma sequência de acontecimentos e entenda como a mudança afeta animais e ambiente.',
  ficha: m8ficha(
    'Sequência, causa e consequência e comparação de antes e depois.',
    '1.3 (habitat em perigo), 3.3 e passado (was/were).',
    'wet, dry, less water, move, before, after.',
    'Uma pequena história com sequência.',
    'Ordenar e responder.',
    'Relato sem imagem.',
    'Escolher a sequência correta.'),
  licao: [
    m8ls('Uma história em sequência', [
      m8i('The forest is green and there is a river.', 'A floresta é verde e há um rio.'), m8i('It does not rain for a long time.', 'Não chove por muito tempo.'),
      m8i('The river has less water.', 'O rio tem menos água.'), m8i('Some animals go to another place.', 'Alguns animais vão para outro lugar.'), m8i('The forest was wet. Now it is dry.', 'A floresta era úmida. Agora está seca.'),
    ], 'Before/after e was/were mostram o que era e o que é agora.'),
  ],
  rodadas: [
    m8order('Ponha os acontecimentos em ordem.', {}, ['The forest is green and there is a river.', 'It does not rain for a long time.', 'The river has less water.', 'Some animals go to another place.'], 'Primeiro tudo está bem; sem chuva o rio diminui; os animais saem.', 'Causa vem antes da consequência.'),
    m8mcq('What happened to the river?', { texto: 'The forest is green and there is a river. It does not rain for a long time. The river has less water.' }, 'It has less water.', ['It has more water.', 'It is a lake now.', 'It is cold.'], 'Less water = menos água.', ''),
    m8mcq('Why are the animals moving?', { texto: 'The river has less water. Some animals go to another place.' }, 'Because there is less water.', ['Because there is snow.', 'Because it is winter.', 'Because they are tired.'], 'Eles buscam água.', ''),
    m8mcq('Was the forest wet or dry before?', { texto: 'The forest was green and wet. Now it is dry.' }, 'It was wet.', ['It was dry.', 'It was cold.', 'It was snowy.'], 'Was green and wet = era verde e úmida.', ''),
    m8mcq('What is different in picture 2?', { texto: 'Picture 1: The river is full of water. Fish and ducks are there.\nPicture 2: The river is dry. There are no fish.' }, 'There is no water and no fish.', ['There is more water.', 'There are more ducks.', 'The river is bigger.'], 'Compare as duas descrições.', ''),
    m8mcq('Qual sequência está correta?', { texto: 'A) The river is dry.\nB) It does not rain.\nC) The animals are thirsty.' }, 'B → A → C', ['A → B → C', 'C → A → B', 'A → C → B'], 'Sem chuva (B), o rio seca (A), os animais ficam com sede (C).', ''),
    m8fix('Ache o erro.', {}, 'The river were dry.', 'were', 'was', ['is', 'be'], 'River é singular: was.', ''),
    m8multi('Quais frases combinam com a história?', { texto: 'The forest was green. It did not rain. Now the river has less water.' }, ['The forest was green.', 'The river has less water now.'], ['The river has more water now.', 'It is snowing in the forest.'], 'A história diz green, no rain e less water.', ''),
  ],
};

MMJ8_JOGOS['6.3'] = {
  etapa: 6, num: '6.3', nome: 'O caso final', imagem: false, hab: 'raciocinio',
  desc: 'Resolva a investigação final usando tudo: países, idiomas, clima, animais, saúde e pronomes.',
  ficha: m8ficha(
    'Integração e transferência de tudo o que foi ensinado na fase.',
    'Etapas 1 a 5.',
    'Sem vocabulário novo.',
    'Um dossiê com três personagens, lido antes dos desafios.',
    'Resolver pistas separadas.',
    'Combinar categorias e corrigir um diálogo.',
    'Última tarefa em situação nova, sem pista visual.'),
  licao: [
    m8ls('O dossiê', [
      m8i('Lucas is from Brazil. He speaks Portuguese.', 'Lucas é do Brasil. Ele fala português.'), m8i('Anna is from Germany. She speaks German and English.', 'Anna é da Alemanha. Ela fala alemão e inglês.'),
      m8i('Kenji is from Japan. He speaks Japanese.', 'Kenji é do Japão. Ele fala japonês.'), m8i('It is raining in Brazil.', 'Está chovendo no Brasil.'), m8i('It is snowy in Japan.', 'Está nevando no Japão.'),
      m8i('Anna has a headache.', 'Anna está com dor de cabeça.'), m8i('Kenji feels sick.', 'Kenji está se sentindo mal.'),
    ], 'Leia o dossiê com calma. Ele será usado em todos os desafios.'),
  ],
  rodadas: [
    m8mcq("What is Lucas's nationality?", { texto: 'DOSSIER\nLucas is from Brazil. He speaks Portuguese.\nAnna is from Germany. She speaks German and English.\nKenji is from Japan. He speaks Japanese.\nIt is raining in Brazil. It is snowy in Japan.\nAnna has a headache. Kenji feels sick.' }, 'Brazilian', ['Brazil', 'Portuguese', 'German'], 'Quem é do Brazil é Brazilian.', 'País vs nacionalidade.'),
    m8multi('Which languages does Anna speak?', { texto: 'DOSSIER\nLucas is from Brazil. He speaks Portuguese.\nAnna is from Germany. She speaks German and English.\nKenji is from Japan. He speaks Japanese.\nIt is raining in Brazil. It is snowy in Japan.\nAnna has a headache. Kenji feels sick.' }, ['German', 'English'], ['Portuguese', 'Japanese'], 'She speaks German and English.', ''),
    m8mcq('What is the weather in Brazil?', { texto: 'DOSSIER\nLucas is from Brazil. He speaks Portuguese.\nAnna is from Germany. She speaks German and English.\nKenji is from Japan. He speaks Japanese.\nIt is raining in Brazil. It is snowy in Japan.\nAnna has a headache. Kenji feels sick.' }, 'It is rainy.', ['It is snowy.', 'It is sunny.', 'It is windy.'], 'It is raining in Brazil = chuvoso.', ''),
    m8mcq('Which animal can you find in the jungle in Brazil?', {}, 'parrot', ['polar bear', 'penguin', 'camel'], 'O papagaio vive na selva. Os outros vivem no gelo ou no deserto.', ''),
    m8mcq('What does Anna have?', { texto: 'DOSSIER\nLucas is from Brazil.\nAnna is from Germany. She has a headache.\nKenji is from Japan. He feels sick.' }, 'A headache.', ['A cough.', 'A fever.', 'A toothache.'], 'Anna has a headache.', ''),
    m8mcq('"Lucas knows Anna." Troque Anna por um pronome.', {}, 'Lucas knows her.', ['Lucas knows she.', 'Lucas knows him.', 'Lucas knows they.'], 'Anna recebe a ação de conhecer: her.', ''),
    m8mcq('"Anna knows Lucas." Troque Lucas por um pronome.', {}, 'Anna knows him.', ['Anna knows he.', 'Anna knows her.', 'Anna knows them.'], 'Agora Lucas recebe a ação: him.', ''),
    m8mcq('Qual fala está errada?', { texto: 'A: Is Kenji from Germany?\nB: No, he is from Japan.\nA: Does he speak German?\nB: Yes, he speaks German.' }, 'Yes, he speaks German.', ['No, he is from Japan.', 'Is Kenji from Germany?'], 'Kenji fala Japanese. Quem fala German é a Anna.', ''),
    m8livre('Situação nova: Mei é da China, está ventando e frio, e ela tem tosse. Escreva um relatório curto.', { texto: 'Mei is from China.\nIt is windy and cold.\nMei has a cough.' }, [['china', 'chinese'], ['windy', 'cold', 'cough', 'speaks']], 2, 'Mei is from China. It is cold and she has a cough.', 'País + clima ou sintoma.', 'Mei is from...'),
  ],
};
