// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 04 "Ações e relações entre palavras" — DADOS
//
// A Fase 04 NÃO usa imagens e NÃO recadastra palavras. As palavras vêm das fases anteriores
// (objetos da Fase 1, alimentos da Fase 2, pessoas da Fase 3), citadas pelo campo "en".
// Só são novas aqui: algumas palavras que ainda não existiam (MMJ_F4_NOVAS), os verbos,
// os contrastes entre verbos, o vocabulário literário e os desafios de frases.
//
// COMO AS COMBINAÇÕES FUNCIONAM (ideia central)
// Em vez de listar "à mão" cada par verbo+palavra, cada PALAVRA recebe TIPOS
// (comida, bebida, leitura, abrível, vestir, pessoa...) e cada VERBO diz quais tipos aceita.
// Um par é NATURAL quando o verbo aceita algum tipo da palavra. Por isso uma palavra pode ter
// vários verbos (book: read, write, open, close) e um verbo muitas palavras.
// Pares "possíveis, mas que dependem do contexto" (drink soup, cook pizza, read a phone...)
// ficam em "plausivel": o jogo NUNCA os usa como resposta errada e explica que dependem do contexto.
//
// Para acrescentar uma palavra: coloque-a em MMJ_F4_TIPAGEM (ou em MMJ_F4_NOVAS, se não existir
// nas fases anteriores). Para um verbo novo: MMJ_F4_VERBOS. Um teste por código confere se
// nenhuma resposta errada coincide com uma combinação válida.
// ═══════════════════════════════════════════════════════════════════

// Palavras novas (sem imagem, porque esta fase não usa imagens)
const MMJ_F4_NOVAS = [
  { en: 'coffee', pt: 'café', origem: 'nova' },
  { en: 'letter', pt: 'carta', origem: 'nova' },
  { en: 'newspaper', pt: 'jornal', origem: 'nova' },
  { en: 'magazine', pt: 'revista', origem: 'nova' },
  { en: 'message', pt: 'mensagem', origem: 'nova' },
  { en: 'word', pt: 'palavra', origem: 'nova' },
  { en: 'story', pt: 'história', origem: 'nova' },
  { en: 'song', pt: 'música (canção)', origem: 'nova' },
  { en: 'music', pt: 'música', origem: 'nova' },
  { en: 'game', pt: 'jogo', origem: 'nova' },
  { en: 'meat', pt: 'carne', origem: 'nova' },
  { en: 'vegetables', pt: 'legumes e verduras', origem: 'nova' },
  { en: 'family', pt: 'família', origem: 'nova' },
  { en: 'school', pt: 'escola', origem: 'nova' },
  { en: 'park', pt: 'parque', origem: 'nova' },
  { en: 'house', pt: 'casa', origem: 'nova' },
  { en: 'room', pt: 'quarto, sala', origem: 'nova' },
];

// Tipos de palavra (o texto aparece nos feedbacks)
const MMJ_F4_TIPOS = {
  comida: 'uma comida',
  bebida: 'uma bebida',
  cozinhar: 'um alimento que se cozinha',
  leitura: 'algo para ler',
  escrita: 'algo que se escreve',
  abrivel: 'algo que abre e fecha',
  vestir: 'algo que se veste ou se usa no corpo',
  pessoa: 'uma pessoa',
  visita: 'alguém ou algum lugar que se visita',
  jogo: 'algo com que se brinca ou que se toca',
  cama: 'um lugar para dormir',
};

// Tipos de cada palavra (en → tipos). "obj" = como a palavra aparece depois do verbo
// (a book, my friend, water...). Se não houver "obj", o sistema escolhe a/an automaticamente.
// "nc" = não precisa de artigo (água, arroz, legumes...).
const MMJ_F4_TIPAGEM = {
  // comida
  bread: { t: ['comida'], nc: 1 }, apple: { t: ['comida'] }, rice: { t: ['comida', 'cozinhar'], nc: 1 },
  sandwich: { t: ['comida'] }, cheese: { t: ['comida'], nc: 1 }, pizza: { t: ['comida'] }, cake: { t: ['comida'] },
  egg: { t: ['comida', 'cozinhar'] }, banana: { t: ['comida'] }, burger: { t: ['comida'] },
  carrot: { t: ['comida', 'cozinhar'] }, potato: { t: ['comida', 'cozinhar'] }, strawberry: { t: ['comida'] },
  cookie: { t: ['comida'] }, popcorn: { t: ['comida'], nc: 1 }, orange: { t: ['comida'] }, chocolate: { t: ['comida'], nc: 1 },
  'ice cream': { t: ['comida'], nc: 1 }, soup: { t: ['comida', 'cozinhar'], nc: 1, plausivel: ['drink'] },
  meat: { t: ['comida', 'cozinhar'], nc: 1 }, vegetables: { t: ['comida', 'cozinhar'], nc: 1 },
  // bebida
  water: { t: ['bebida'], nc: 1, plausivel: ['cook'] }, milk: { t: ['bebida'], nc: 1, plausivel: ['cook'] },
  juice: { t: ['bebida'], nc: 1, plausivel: ['cook'] }, tea: { t: ['bebida'], nc: 1 }, coffee: { t: ['bebida'], nc: 1 },
  // leitura e escrita
  book: { t: ['leitura', 'escrita', 'abrivel'] }, letter: { t: ['leitura', 'escrita', 'abrivel'] },
  newspaper: { t: ['leitura'] }, magazine: { t: ['leitura'] }, message: { t: ['leitura', 'escrita', 'abrivel'] },
  word: { t: ['leitura', 'escrita'] }, story: { t: ['leitura', 'escrita'] }, song: { t: ['escrita', 'jogo'], plausivel: ['read'] },
  // abrir e fechar
  door: { t: ['abrivel'], obj: 'the door' }, window: { t: ['abrivel'], obj: 'the window' }, box: { t: ['abrivel'] },
  bag: { t: ['abrivel'] }, envelope: { t: ['abrivel'], plausivel: ['read'] }, gift: { t: ['abrivel'] },
  backpack: { t: ['abrivel', 'vestir'] }, umbrella: { t: ['abrivel'] }, laptop: { t: ['abrivel'], plausivel: ['read'] },
  // vestir
  glasses: { t: ['vestir'], nc: 1 }, watch: { t: ['vestir'] }, ring: { t: ['vestir'] }, sneaker: { t: ['vestir'], obj: 'sneakers' },
  headphones: { t: ['vestir'], nc: 1 },
  // brincar e tocar
  guitar: { t: ['jogo'], obj: 'the guitar' }, ball: { t: ['jogo'] }, music: { t: ['jogo'], nc: 1 }, game: { t: ['jogo'] },
  // pessoas
  mother: { t: ['pessoa', 'visita'], obj: 'my mother' }, father: { t: ['pessoa', 'visita'], obj: 'my father' },
  son: { t: ['pessoa'], obj: 'my son' }, daughter: { t: ['pessoa'], obj: 'my daughter' },
  friend: { t: ['pessoa', 'visita'], obj: 'a friend' }, teacher: { t: ['pessoa', 'visita'], obj: 'a teacher' },
  boy: { t: ['pessoa'] }, girl: { t: ['pessoa'] }, man: { t: ['pessoa'] }, woman: { t: ['pessoa'] },
  customer: { t: ['pessoa'] }, waiter: { t: ['pessoa'] }, family: { t: ['pessoa', 'visita'], obj: 'my family' },
  // lugares
  school: { t: ['visita'], nc: 1, plausivel: ['open', 'close'] }, park: { t: ['visita'], plausivel: ['open', 'close'] },
  house: { t: ['visita'], plausivel: ['open', 'close', 'sleep'] },
  // dormir
  bed: { t: ['cama'], plausivel: [] }, room: { t: ['cama'], plausivel: ['open', 'close'] },
  // palavras usadas só como "pegadinha" justa: possíveis em alguns contextos
  phone: { t: [], plausivel: ['open', 'read'] }, chair: { t: [], plausivel: ['sleep'] },
};

// Verbos. "aceita" = tipos de palavra que combinam. "pede" = frase usada nos feedbacks.
// "perto" = palavras que PARECEM combinar mas não combinam (usadas nos níveis mais difíceis);
// "longe" = palavras que claramente não combinam (níveis iniciais).
const MMJ_F4_VERBOS = [
  { id: 'eat', en: 'eat', s3: 'eats', pt: 'comer', aceita: ['comida'], pede: 'algo sólido que se come',
    nota: 'Para comidas. Para líquidos, o verbo é drink.',
    longe: ['book', 'chair', 'key', 'door', 'pencil', 'ball'], perto: ['water', 'milk', 'juice', 'tea', 'coffee'] },
  { id: 'drink', en: 'drink', s3: 'drinks', pt: 'beber', aceita: ['bebida'], pede: 'um líquido',
    nota: 'Para líquidos. Sopa é um caso de contexto: normalmente se come (eat soup).',
    longe: ['book', 'chair', 'key', 'door', 'pencil', 'ball'], perto: ['bread', 'apple', 'pizza', 'cake', 'sandwich', 'cheese'] },
  { id: 'read', en: 'read', s3: 'reads', pt: 'ler', aceita: ['leitura'], pede: 'algo escrito',
    nota: 'Para qualquer coisa escrita: livro, carta, jornal, revista, mensagem.',
    longe: ['apple', 'water', 'chair', 'spoon', 'ball', 'rice'], perto: ['pencil', 'window', 'box'] },
  { id: 'write', en: 'write', s3: 'writes', pt: 'escrever', aceita: ['escrita'], pede: 'algo que se escreve (um texto)',
    nota: 'Você escreve um texto: carta, mensagem, palavra, história.',
    longe: ['water', 'door', 'chair', 'apple', 'ball', 'rice'], perto: ['pencil', 'camera'] },
  { id: 'open', en: 'open', s3: 'opens', pt: 'abrir', aceita: ['abrivel'], pede: 'algo que tem porta, tampa ou abertura',
    nota: 'O oposto de close.',
    longe: ['apple', 'rice', 'pencil', 'ball', 'sneaker', 'candle'], perto: ['bed', 'mirror', 'bell'] },
  { id: 'close', en: 'close', s3: 'closes', pt: 'fechar', aceita: ['abrivel'], pede: 'algo que tem porta, tampa ou abertura',
    nota: 'O oposto de open.',
    longe: ['apple', 'rice', 'pencil', 'ball', 'sneaker', 'candle'], perto: ['bed', 'mirror', 'bell'] },
  { id: 'help', en: 'help', s3: 'helps', pt: 'ajudar', aceita: ['pessoa'], pede: 'uma pessoa',
    nota: 'Depois de help vem a pessoa ajudada: help a friend.',
    longe: ['book', 'chair', 'apple', 'key', 'pencil', 'bread'], perto: ['bell', 'mirror'] },
  { id: 'visit', en: 'visit', s3: 'visits', pt: 'visitar', aceita: ['visita'], pede: 'uma pessoa ou um lugar que se visita',
    nota: 'Serve para pessoas (visit my family) e lugares (visit a park).',
    longe: ['bread', 'pencil', 'apple', 'spoon', 'juice', 'key'], perto: ['book', 'phone'] },
  { id: 'cook', en: 'cook', s3: 'cooks', pt: 'cozinhar', aceita: ['cozinhar'], pede: 'um alimento que vai ao fogo',
    nota: 'Cook rice, cook vegetables. Pizza, bolo e hambúrguer dependem do contexto (assar, fazer).',
    longe: ['book', 'chair', 'key', 'door', 'pencil', 'ball'], perto: ['ice cream', 'tea', 'coffee'] },
  { id: 'wear', en: 'wear', s3: 'wears', pt: 'vestir, usar (no corpo)', aceita: ['vestir'], pede: 'algo que se veste ou se usa no corpo',
    nota: 'Wear glasses, wear a watch, wear a ring.',
    longe: ['bread', 'water', 'door', 'book', 'apple', 'spoon', 'rice', 'chair'], perto: ['umbrella', 'camera', 'key'] },
  { id: 'play', en: 'play', s3: 'plays', pt: 'brincar, jogar, tocar', aceita: ['jogo'], pede: 'um jogo, brinquedo ou instrumento',
    nota: 'Play a game, play ball, play the guitar.',
    longe: ['bread', 'door', 'water', 'apple', 'window', 'spoon', 'rice'], perto: ['book', 'pencil'] },
  { id: 'sleep', en: 'sleep', s3: 'sleeps', pt: 'dormir', aceita: ['cama'], pede: 'um lugar de dormir', prep: 'in',
    nota: 'Sleep in a bed. É uma ação que não recebe objeto direto.',
    longe: ['apple', 'bread', 'water', 'pencil', 'ball', 'spoon'], perto: ['door', 'window'] },
];

// Contrastes entre verbos (usados nos feedbacks quando o jogador confunde um com outro)
const MMJ_F4_CONTRASTES = [
  { a: 'eat', b: 'drink', tipo: 'próximos', pt: 'Eat é para o que se mastiga; drink é para líquidos.', exa: 'eat bread', exb: 'drink water' },
  { a: 'open', b: 'close', tipo: 'opostos', pt: 'Open abre e close fecha: a mesma coisa pode receber os dois.', exa: 'open the door', exb: 'close the door' },
  { a: 'read', b: 'write', tipo: 'próximos', pt: 'Read é receber o texto (ler); write é produzir o texto (escrever).', exa: 'read a letter', exb: 'write a letter' },
  { a: 'cook', b: 'eat', tipo: 'frequentemente confundidos', pt: 'Cook é o preparo; eat é comer o resultado.', exa: 'cook rice', exb: 'eat rice' },
  { a: 'wear', b: 'play', tipo: 'diferentes', pt: 'Wear é o que você veste; play é o que você joga ou toca.', exa: 'wear glasses', exb: 'play a game' },
  { a: 'help', b: 'visit', tipo: 'frequentemente confundidos', pt: 'Help é fazer algo por alguém; visit é ir ver alguém ou algum lugar.', exa: 'help a friend', exb: 'visit a friend' },
];

// Conjuntos da Modalidade 3 (várias palavras para vários verbos). A resposta é calculada pelos
// tipos, então uma palavra pode ter mais de um verbo. Nenhum par "de contexto" entra aqui.
const MMJ_F4_CONJUNTOS = [
  { verbos: ['eat', 'drink', 'read'], palavras: ['bread', 'water', 'book', 'milk', 'apple', 'newspaper'] },
  { verbos: ['open', 'close', 'wear'], palavras: ['door', 'glasses', 'window', 'ring', 'box', 'watch'] },
  { verbos: ['cook', 'eat', 'help'], palavras: ['rice', 'friend', 'vegetables', 'teacher', 'egg', 'potato'] },
  { verbos: ['read', 'write', 'play'], palavras: ['letter', 'guitar', 'story', 'ball', 'book', 'word'] },
];

// Vocabulário literário (coleção temática de escrita; é enriquecimento, não o limite da fase)
const MMJ_F4_LITERARIO = [
  { en: 'strange', pt: 'estranho', classe: 'adjetivo' },
  { en: 'dark', pt: 'escuro', classe: 'adjetivo' },
  { en: 'darkness', pt: 'escuridão', classe: 'substantivo' },
  { en: 'shadow', pt: 'sombra', classe: 'substantivo' },
  { en: 'whisper', pt: 'sussurro / sussurrar', classe: 'substantivo ou verbo' },
  { en: 'ancient', pt: 'antigo, ancestral', classe: 'adjetivo' },
  { en: 'forgotten', pt: 'esquecido', classe: 'adjetivo' },
  { en: 'creature', pt: 'criatura', classe: 'substantivo' },
  { en: 'fear', pt: 'medo', classe: 'substantivo' },
  { en: 'unknown', pt: 'desconhecido', classe: 'adjetivo' },
  { en: 'mysterious', pt: 'misterioso', classe: 'adjetivo' },
  { en: 'eerie', pt: 'sinistro, arrepiante', classe: 'adjetivo' },
  { en: 'dreadful', pt: 'terrível, assustador', classe: 'adjetivo' },
  { en: 'beneath', pt: 'abaixo de, sob', classe: 'preposição' },
  { en: 'abandoned', pt: 'abandonado', classe: 'adjetivo' },
  { en: 'silent', pt: 'silencioso', classe: 'adjetivo' },
  { en: 'strange noise', pt: 'ruído estranho', classe: 'expressão' },
  { en: 'hidden', pt: 'escondido', classe: 'adjetivo' },
];

// ── OFICINA DE FRASES · PARTE 1: CONSTRUÇÃO ──────────────────────────
// Os 5 desafios iniciais do documento. NÃO são respostas únicas: o jogo avalia por regras.
//   nucleo   = ideias que a frase precisa ter (cada uma com "dica" se faltar)
//   erros    = erros conhecidos (tipo: gramática | escolha de palavra) e a explicação
//   detalhes = o que conta como "expansão" (informação a mais, coerente)
//   sugestao / expansao = exemplos mostrados no fim (nunca "a única resposta")
// Erros gerais (a/an, "I" minúsculo, adjetivo depois do substantivo) valem para todos (no JS).
const MMJ_F4_CONSTRUCAO = [
  {
    id: 'k1', tema: 'A porta antiga', intencao: 'Descreva uma porta antiga que está aberta.',
    apoio: ['The', 'door', 'old', 'ancient', 'is', 'open', 'strange'],
    nucleo: [
      { re: /\bdoor\b/, dica: 'Falta a coisa descrita: a porta (door).' },
      { re: /\b(is|was)\b/, dica: 'Falta o verbo BE: "The door IS open". Em inglês a frase precisa do verbo.' },
      { re: /\bopen\b/, dica: 'Falta dizer que ela está aberta: open.' },
      { re: /\b(old|ancient)\b/, dica: 'Falta dizer que ela é antiga: old ou ancient.' },
    ],
    erros: [
      { re: /\bdoor (old|ancient|strange)\b/, tipo: 'gramática', msg: 'O adjetivo vem ANTES do substantivo: "old door", não "door old".' },
      { re: /\b(are)\b/, tipo: 'gramática', msg: 'Uma só porta pede "is", não "are".' },
      { re: /\bis (the )?open door\b/, tipo: 'gramática', msg: 'A ordem é "The door is open": primeiro a coisa, depois is, depois como ela está.' },
    ],
    detalhes: [
      { re: /\b(in|inside|at) the (dark|darkness|house|room|night|shadows?)\b/, label: 'um detalhe de lugar ou ambiente' },
      { re: /\b(old|ancient|strange|dark|heavy|wooden|big)\b.*\b(old|ancient|strange|dark|heavy|wooden|big)\b/, label: 'mais de um adjetivo' },
    ],
    sugestao: 'The old door is open.', expansao: 'The ancient door is open in the darkness.',
    trabalha: 'verbo BE, adjetivo antes do substantivo e um detalhe de lugar.',
  },
  {
    id: 'k2', tema: 'O som estranho', intencao: 'Conte que você ouviu um sussurro estranho na escuridão.',
    apoio: ['I', 'hear', 'heard', 'a', 'strange', 'whisper', 'in', 'the', 'darkness'],
    nucleo: [
      { re: /\bi\b/, dica: 'Falta quem ouviu: I (eu).' },
      { re: /\b(hear|heard)\b/, dica: 'Falta o verbo ouvir: hear (agora) ou heard (já ouvi).' },
      { re: /\bwhisper\b/, dica: 'Falta o sussurro: whisper.' },
      { re: /\bstrange\b/, dica: 'Falta dizer que ele era estranho: strange.' },
      { re: /\b(darkness|dark)\b/, dica: 'Falta o lugar: "na escuridão" = in the darkness.' },
    ],
    erros: [
      { re: /\bwhisper strange\b/, tipo: 'gramática', msg: 'O adjetivo vem antes do substantivo: "strange whisper".' },
      { re: /\bheared\b/, tipo: 'gramática', msg: 'O passado de hear não é "heared": é heard (forma especial).' },
      { re: /\bi hears\b/, tipo: 'gramática', msg: 'Com I o verbo não leva -s: "I hear".' },
      { re: /\b(on|at) the dark(ness)?\b/, tipo: 'escolha de palavra', msg: 'Para "na escuridão" use IN: "in the darkness".' },
      { re: /\bin the darkness (a|an) /, tipo: 'gramática', msg: 'O lugar (in the darkness) costuma vir no fim da frase.' },
    ],
    detalhes: [{ re: /\b(last night|yesterday|tonight|this morning|at night|every night)\b/, label: 'uma informação de tempo' }],
    sugestao: 'I heard a strange whisper in the darkness.', expansao: 'Last night, I heard a strange whisper in the darkness.',
    trabalha: 'verbo de percepção, adjetivo, lugar e um detalhe de tempo. "heard" é só a forma do verbo que a frase precisa; se preferir, use "I hear".',
  },
  {
    id: 'k3', tema: 'A criatura antiga', intencao: 'Descreva uma criatura antiga que vive debaixo da casa.',
    apoio: ['An', 'ancient', 'creature', 'lives', 'beneath', 'the', 'house', 'strange'],
    nucleo: [
      { re: /\bcreature\b/, dica: 'Falta a criatura: creature.' },
      { re: /\b(ancient|old)\b/, dica: 'Falta dizer que ela é antiga: ancient.' },
      { re: /\blives?\b/, dica: 'Falta o verbo viver/morar: lives.' },
      { re: /\b(beneath|under|below)\b/, dica: 'Falta "debaixo de": beneath (ou under).' },
      { re: /\bhouse\b/, dica: 'Falta a casa: house.' },
    ],
    erros: [
      { re: /\bcreature live\b/, tipo: 'gramática', msg: 'Uma criatura (ele/ela/it) pede o verbo com -s: "lives".' },
      { re: /\bcreature (ancient|strange|old)\b/, tipo: 'gramática', msg: 'O adjetivo vem antes do substantivo: "ancient creature".' },
      { re: /\b(beneath|under) of\b/, tipo: 'gramática', msg: 'Beneath e under não levam "of": "beneath the house".' },
    ],
    detalhes: [
      { re: /\b(ancient|old|strange|dark|hidden|silent)\b.*\b(ancient|old|strange|dark|hidden|silent)\b/, label: 'mais de uma característica' },
    ],
    sugestao: 'An ancient creature lives beneath the house.', expansao: 'An ancient and strange creature lives beneath the old house.',
    trabalha: 'descrever um ser, verbo no presente (lives), relação de lugar e acréscimo de características.',
  },
  {
    id: 'k4', tema: 'O livro esquecido', intencao: 'Conte que você encontrou um livro esquecido em uma sala escura.',
    apoio: ['I', 'found', 'a', 'forgotten', 'book', 'in', 'the', 'dark', 'room', 'old'],
    nucleo: [
      { re: /\bi\b/, dica: 'Falta quem encontrou: I (eu).' },
      { re: /\b(found|find)\b/, dica: 'Falta o verbo encontrar: found (já encontrei) ou find (encontro).' },
      { re: /\bbook\b/, dica: 'Falta o livro: book.' },
      { re: /\bforgotten\b/, dica: 'Falta dizer que ele estava esquecido: forgotten.' },
      { re: /\broom\b/, dica: 'Falta a sala: room.' },
      { re: /\bdark\b/, dica: 'Falta dizer que a sala era escura: dark.' },
    ],
    erros: [
      { re: /\bfinded\b/, tipo: 'gramática', msg: 'O passado de find não é "finded": é found (forma especial).' },
      { re: /\bfounded\b/, tipo: 'escolha de palavra', msg: '"Founded" significa "fundou". Para "encontrou", a forma é found.' },
      { re: /\bbook forgotten\b/, tipo: 'gramática', msg: 'O adjetivo vem antes do substantivo: "forgotten book".' },
      { re: /\bin (a|the) room dark\b/, tipo: 'gramática', msg: 'O adjetivo vem antes: "a dark room".' },
    ],
    detalhes: [
      { re: /\b(old|dusty|ancient|strange|big|small)\b/, label: 'um adjetivo a mais' },
      { re: /\b(last night|yesterday|tonight|this morning|one day)\b/, label: 'uma informação de tempo' },
    ],
    sugestao: 'I found a forgotten book in a dark room.', expansao: 'I found an old, forgotten book in a dark room.',
    trabalha: 'ação de encontrar, objeto, adjetivos e lugar. "found" é só a forma do verbo que a frase precisa.',
  },
  {
    id: 'k5', tema: 'A sombra', intencao: 'Descreva uma sombra estranha que se move lentamente atrás da porta.',
    apoio: ['A', 'strange', 'shadow', 'moves', 'slowly', 'behind', 'the', 'door', 'dark'],
    nucleo: [
      { re: /\bshadow\b/, dica: 'Falta a sombra: shadow.' },
      { re: /\bstrange\b/, dica: 'Falta dizer que ela é estranha: strange.' },
      { re: /\bmoves?\b/, dica: 'Falta o verbo mover-se: moves.' },
      { re: /\bslowly\b/, dica: 'Falta o "lentamente": slowly.' },
      { re: /\bbehind\b/, dica: 'Falta "atrás de": behind.' },
      { re: /\bdoor\b/, dica: 'Falta a porta: door.' },
    ],
    erros: [
      { re: /\bshadow move\b/, tipo: 'gramática', msg: 'Uma sombra (ele/ela/it) pede o verbo com -s: "moves".' },
      { re: /\bmoves? slow\b/, tipo: 'gramática', msg: 'Para dizer COMO algo se move, use o advérbio: slowly (com -ly).' },
      { re: /\bbehind of\b/, tipo: 'gramática', msg: 'Behind não leva "of": "behind the door".' },
      { re: /\bshadow (strange|dark)\b/, tipo: 'gramática', msg: 'O adjetivo vem antes do substantivo: "strange shadow".' },
    ],
    detalhes: [
      { re: /\b(strange|dark|long|tall|black)\b.*\b(strange|dark|long|tall|black)\b/, label: 'mais de um adjetivo' },
      { re: /\b(old|ancient|closed) door\b/, label: 'uma característica da porta' },
    ],
    sugestao: 'A strange shadow moves slowly behind the door.', expansao: 'A strange, dark shadow moves slowly behind the old door.',
    trabalha: 'ação de movimento, advérbio de modo (slowly), relação de espaço e acréscimo de adjetivos.',
  },
];

// ── OFICINA DE FRASES · PARTE 2: EXPRESSÃO ───────────────────────────
// O jogador escreve com as próprias palavras. O apoio vai diminuindo ao longo dos desafios.
//   grupos = ideias que a resposta precisa comunicar (basta a maioria; qualquer paráfrase serve)
//   minFrases = quantas frases (terminadas em . ! ?) a resposta deve ter
const MMJ_F4_EXPRESSAO = [
  {
    id: 'x1', nivel: 'Com palavras de apoio', proposta: 'Descreva um lugar que parece abandonado.',
    apoio: ['abandoned', 'silent', 'dark', 'old', 'house', 'empty', 'looks', 'is'],
    grupos: [
      { nome: 'o lugar', re: /\b(house|building|place|room|school|hospital|village|town|street|church|farm|factory|hotel|castle|garden)\b/ },
      { nome: 'como ele parece', re: /\b(abandoned|empty|silent|old|dark|forgotten|lonely|broken|quiet|deserted)\b/ },
    ],
    minPalavras: 3, minFrases: 1,
    sugestao: 'The old house looks abandoned and silent.',
  },
  {
    id: 'x2', nivel: 'Menos apoio', proposta: 'Conte o que você ouviu durante a noite.',
    apoio: ['hear', 'heard', 'noise', 'whisper', 'night', 'strange'],
    grupos: [
      { nome: 'o que você ouviu', re: /\b(hear|heard|listen|listened)\b/ },
      { nome: 'o som', re: /\b(noise|sound|whisper|voice|music|steps|footsteps|scream|bell|knock|knocking)\b/ },
      { nome: 'quando (a noite)', re: /\b(night|midnight|darkness|dark|bed)\b/ },
    ],
    minPalavras: 4, minFrases: 1,
    sugestao: 'During the night, I heard a strange noise.',
  },
  {
    id: 'x3', nivel: 'Sem palavras de apoio', proposta: 'Descreva uma criatura que ninguém conhece.',
    apoio: [],
    grupos: [
      { nome: 'a criatura', re: /\b(creature|monster|animal|beast|being|thing)\b/ },
      { nome: 'que ninguém conhece', re: /\b(unknown|strange|mysterious|nobody|no one|never seen|nobody knows)\b/ },
      { nome: 'uma característica ou ação', re: /\b(is|has|lives|moves|looks|hides|eyes|big|small|dark|ancient|hidden|hungry|tall|long|silent)\b/ },
    ],
    minPalavras: 5, minFrases: 1,
    sugestao: 'An unknown creature lives in the forest. It has big, dark eyes.',
  },
  {
    id: 'x4', nivel: 'Duas frases conectadas', proposta: 'Escreva duas frases sobre uma casa misteriosa.',
    apoio: [],
    grupos: [
      { nome: 'a casa', re: /\bhouse\b/ },
      { nome: 'o mistério', re: /\b(mysterious|strange|dark|silent|eerie|old|ancient|hidden|abandoned|unknown|secret)\b/ },
      { nome: 'uma ação ou detalhe', re: /\b(is|has|lives|moves|opens|hear|heard|see|saw|light|window|door|voice|whisper|shadow)\b/ },
    ],
    minPalavras: 8, minFrases: 2,
    sugestao: 'The house is old and mysterious. A strange light moves behind the window.',
  },
];

// ── Montagem dos índices da Fase 4 ───────────────────────────────────
MMJ_FASES.push({
  id: 'f04',
  numero: 4,
  titulo: 'Ações e relações entre palavras',
  tipo: 'relacoes',
  rotulo: '6 modalidades',
});

const MMJ_F4_PAL = {}; // en → { en, pt, tipos, plausivel, nc, obj, origem }
(function montarPalavrasF4() {
  MMJ_F4_NOVAS.forEach((n) => { MMJ_F4_PAL[n.en] = { en: n.en, pt: n.pt, origem: 'Fase 4' }; });
  Object.keys(MMJ_F4_TIPAGEM).forEach((en) => {
    const t = MMJ_F4_TIPAGEM[en];
    let base = MMJ_F4_PAL[en];
    if (!base) {
      const velha = (typeof MMJ_INDICE !== 'undefined' && MMJ_INDICE[en]) || (typeof MMJ_F3_IDX_PESSOAS !== 'undefined' && MMJ_F3_IDX_PESSOAS[en]);
      base = { en, pt: velha ? velha.pt : en, origem: velha ? (typeof MMJ_F3_IDX_PESSOAS !== 'undefined' && MMJ_F3_IDX_PESSOAS[en] ? 'Fase 3' : velha.tipo === 'objeto' ? 'Fase 1' : 'Fase 2') : 'Fase 4' };
    }
    base.tipos = t.t; base.plausivel = t.plausivel || []; base.nc = !!t.nc; base.obj = t.obj || null;
    MMJ_F4_PAL[en] = base;
  });
})();
const MMJ_F4_IDX_VERBOS = {};
MMJ_F4_VERBOS.forEach((v) => { MMJ_F4_IDX_VERBOS[v.id] = v; });
