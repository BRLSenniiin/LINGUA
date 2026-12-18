// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — AQUECIMENTO — BANCOS DE PERGUNTAS (dados)
//
// Cada ETAPA do jogo tem um banco de perguntas educativas, feitas para fixar na cabeça o que a etapa vai
// ensinar ANTES de ela começar. O motor (js/missing-meaning-aquecimento.js) sorteia 10 do banco a cada partida,
// dando preferência às que você ainda não viu e às que errou.
//
// NOME DA CHAVE: 'f' + número da fase + '-' + código da etapa.   Ex.: 'f04-1' = Fase 04, modalidade 1.
//
// FORMATO DE UMA PERGUNTA (escrita à mão):  Q('id-unico', 'pergunta', 'resposta CERTA', ['errada 1', 'errada 2', 'errada 3'], 'explicação')
//   • A resposta certa vai SEMPRE primeiro; a tela embaralha as opções.
//   • O id precisa ser único dentro do banco (é com ele que o jogo lembra o que você errou).
//   • Pode usar <b>negrito</b> na pergunta e na explicação.
// PERGUNTAS GERADAS POR CÓDIGO: o campo "gerar" devolve mais perguntas montadas a partir dos dados da fase
// (verbos, palavras, ferramentas). Elas ampliam o banco sem ninguém ter que escrever uma a uma.
//
// Para acrescentar uma pergunta: ponha mais uma linha Q(...) em "perguntas" da etapa desejada.
// Para criar o aquecimento de outra fase: acrescente MMQ_BANCOS['f05-1'] = { titulo, aprender, perguntas }.
// ═══════════════════════════════════════════════════════════════════

function Q(id, q, certa, erradas, why) {
  return { id, q, o: [certa].concat(erradas), why };
}

// ── Utilidades dos geradores ──────────────────────────────────────

function mmqSorteio(lista, n) {
  return mmqEmbaralhar(lista).slice(0, n);
}
function mmqVerbosF4() {
  return MMJ_F4_VERBOS;
}

// "Qual palavra combina com o verbo V?" e "Qual palavra NÃO combina com V?"
function mmqGerarF4Verbo() {
  const out = [];
  MMJ_F4_VERBOS.forEach((v) => {
    const nat = mmj4Naturais(v.id).filter((w) => w.indexOf(' ') < 0 && !mmj4Pal(w).tipos.some((t) => t === 'pessoa' && v.id !== 'help' && v.id !== 'visit'));
    const longe = v.longe.filter((w) => mmj4Rel(v.id, w) === null);
    if (nat.length < 3 || longe.length < 3) return;
    mmqSorteio(nat, 2).forEach((w) => {
      out.push(Q(`g1a-${v.id}-${w}`, `Qual palavra combina com o verbo <b>${v.en}</b> (${v.pt.split(',')[0]})?`, w, mmqSorteio(longe, 3), `${v.en} pede ${v.pede}: <span class="mmj3-ingles">${mmj4Forma(v.id, w)}</span>.`));
    });
    mmqSorteio(longe, 2).forEach((w) => {
      out.push(Q(`g1b-${v.id}-${w}`, `Qual palavra <b>não</b> combina com o verbo <b>${v.en}</b> (${v.pt.split(',')[0]})?`, w, mmqSorteio(nat, 3), `${v.en} pede ${v.pede}. A palavra <b>${w}</b> não é isso.`));
    });
  });
  return out;
}

// "Qual verbo combina com a palavra W?"
function mmqGerarF4Palavra() {
  const out = [];
  Object.keys(MMJ_F4_TIPAGEM).forEach((w) => {
    if (w.indexOf(' ') >= 0) return;
    const certos = mmj4VerbosDe(w);
    if (!certos.length) return;
    const p = mmj4Pal(w);
    const errados = MMJ_F4_VERBOS.filter((v) => mmj4Rel(v.id, w) === null && p.plausivel.indexOf(v.id) < 0).map((v) => v.en);
    if (errados.length < 3) return;
    const v = certos[Math.floor(Math.random() * certos.length)];
    out.push(Q(`g2-${w}`, `Qual verbo combina com <b>${w}</b> (${p.pt})?`, MMJ_F4_IDX_VERBOS[v].en, mmqSorteio(errados, 3), `<span class="mmj3-ingles">${mmj4Forma(v, w)}</span> · ${mmj4Explica(v, w)}`));
  });
  return out;
}

// "Complete: ___ a book" e "Complete: read ___"
function mmqGerarF4Lacuna() {
  const out = [];
  MMJ_F4_VERBOS.forEach((v) => {
    const nat = mmj4Naturais(v.id).filter((w) => w.indexOf(' ') < 0 && !(mmj4Pal(w).tipos.indexOf('pessoa') >= 0 && ['help', 'visit'].indexOf(v.id) < 0));
    const longe = v.longe.filter((w) => mmj4Rel(v.id, w) === null);
    if (!nat.length || longe.length < 3) return;
    const w = nat[Math.floor(Math.random() * nat.length)];
    const outros = MMJ_F4_VERBOS.filter((x) => mmj4Rel(x.id, w) === null && mmj4Pal(w).plausivel.indexOf(x.id) < 0).map((x) => x.en);
    if (outros.length >= 3) out.push(Q(`g4a-${v.id}-${w}`, `Complete a relação que falta: <span class="mmj3-ingles">___ ${mmj4Obj(w)}</span>`, v.en, mmqSorteio(outros, 3), `<span class="mmj3-ingles">${mmj4Forma(v.id, w)}</span> · ${mmj4Explica(v.id, w)}`));
    out.push(Q(`g4b-${v.id}-${w}`, `Complete a relação que falta: <span class="mmj3-ingles">${v.en} ___</span>`, mmj4Obj(w), mmqSorteio(longe, 3).map((x) => mmj4Obj(x)), `${v.en} pede ${v.pede}: <span class="mmj3-ingles">${mmj4Forma(v.id, w)}</span>.`));
  });
  return out;
}

// "Qual combinação NÃO faz sentido?"
function mmqGerarF4Impossivel() {
  const out = [];
  MMJ_F4_VERBOS.forEach((v) => {
    const longe = v.longe.filter((w) => mmj4Rel(v.id, w) === null);
    if (!longe.length) return;
    mmqSorteio(longe, 2).forEach((w) => {
      const certas = [];
      mmqEmbaralhar(MMJ_F4_VERBOS.filter((x) => x.id !== v.id)).forEach((x) => {
        if (certas.length >= 3) return;
        const nat = mmj4Naturais(x.id).filter((y) => y.indexOf(' ') < 0 && !(mmj4Pal(y).tipos.indexOf('pessoa') >= 0));
        if (nat.length) certas.push(mmj4Forma(x.id, nat[Math.floor(Math.random() * nat.length)]));
      });
      if (certas.length < 3) return;
      out.push(Q(`g5-${v.id}-${w}`, 'Qual combinação <b>não</b> faz sentido?', mmj4Forma(v.id, w), certas, `${v.en} pede ${v.pede}, e <b>${w}</b> não é isso.`));
    });
  });
  return out;
}

// "Como se diz: ...?" com as frases-exemplo das ferramentas de frase
function mmqGerarFerramentas() {
  const out = [];
  const todas = [];
  MMJ_F4_FERRAMENTAS.forEach((g) => g.itens.forEach((f) => f.ex.forEach((e, k) => todas.push({ f, e, k }))));
  todas.forEach((x) => {
    const outras = todas.filter((y) => y.f.id !== x.f.id && y.e[0] !== x.e[0]);
    out.push(Q(`g6-${x.f.id}-${x.k}`, `Como se diz em inglês: <b>“${x.e[1]}”</b>`, x.e[0], mmqSorteio(outras, 3).map((y) => y.e[0]), `Ferramenta: <b>${x.f.pt}</b> = <span class="mmj3-ingles">${x.f.en}</span>. ${x.f.dica}`));
  });
  return out;
}

// ═══════════════════════════════════════════════════════════════════
// FASE 04 · "Ações e relações entre palavras"
// ═══════════════════════════════════════════════════════════════════

const MMQ_BANCOS = {};

MMQ_BANCOS['f04-1'] = {
  titulo: 'Descubra as combinações',
  aprender: [
    { t: 'Cada verbo combina com certos tipos de palavra', ex: 'eat bread · drink water · read a book', pt: 'comer pão · beber água · ler um livro' },
    { t: 'Eat é para o que se mastiga; drink é para líquidos', ex: 'eat an apple · drink milk' },
    { t: 'Um verbo combina com várias palavras', ex: 'read a book, a letter, a newspaper' },
    { t: 'Alguns pares dependem do contexto', ex: 'eat soup', pt: 'o mais comum; "drink soup" só em contextos especiais' },
  ],
  perguntas: [
    Q('a1', 'Qual verbo combina com <b>bread</b> (pão)?', 'eat', ['drink', 'read', 'open'], 'Pão é sólido: <span class="mmj3-ingles">eat bread</span>.'),
    Q('a2', 'Qual verbo combina com <b>water</b> (água)?', 'drink', ['eat', 'wear', 'play'], 'Água é líquido: <span class="mmj3-ingles">drink water</span>.'),
    Q('a3', 'O verbo <b>read</b> combina com que tipo de palavra?', 'algo escrito (livro, carta, jornal)', ['algo que se come', 'um líquido', 'algo que se veste'], 'Read = ler: pede algo escrito.'),
    Q('a4', 'Qual frase está certa?', 'I eat bread.', ['I drink bread.', 'I read bread.', 'I wear bread.'], 'Pão se come: eat bread.'),
    Q('a5', 'Qual verbo combina com uma pessoa que você ajuda?', 'help', ['cook', 'wear', 'play'], '<span class="mmj3-ingles">help a friend</span>: depois de help vem a pessoa ajudada.'),
    Q('a6', 'Qual palavra combina com o verbo <b>wear</b>?', 'glasses', ['water', 'door', 'rice'], 'Wear = vestir/usar no corpo: <span class="mmj3-ingles">wear glasses</span>.'),
    Q('a7', 'Um mesmo verbo pode combinar com mais de uma palavra?', 'Sim: read a book, read a letter, read a story', ['Não: cada verbo tem uma única palavra', 'Só quando as palavras são iguais', 'Só com palavras de comida'], 'Um verbo aceita um TIPO de palavra, e cada tipo tem muitas palavras.'),
    Q('a8', 'Qual par de verbos combina com <b>door</b> (porta)?', 'open e close', ['eat e drink', 'read e write', 'wear e play'], '<span class="mmj3-ingles">open the door · close the door</span>.'),
    Q('a9', 'Em <span class="mmj3-ingles">visit a friend</span>, o verbo visit significa...', 'visitar', ['ajudar', 'vestir', 'escrever'], 'Visit = visitar: pessoas e lugares.'),
    Q('a10', 'Qual é a diferença entre <b>cook</b> e <b>eat</b>?', 'cook é preparar a comida; eat é comer', ['cook é beber; eat é comer', 'são a mesma coisa', 'cook é só para líquidos'], '<span class="mmj3-ingles">cook rice</span> (preparar) e <span class="mmj3-ingles">eat rice</span> (comer).'),
    Q('a11', 'Qual palavra combina com o verbo <b>play</b>?', 'a game', ['a door', 'water', 'bread'], 'Play = jogar, brincar, tocar: <span class="mmj3-ingles">play a game</span>.'),
    Q('a12', 'Para <b>sleep</b> (dormir), qual lugar combina?', 'in a bed', ['in a book', 'in water', 'in a door'], '<span class="mmj3-ingles">sleep in a bed</span>: aqui o verbo pede a preposição in.'),
  ],
  gerar: mmqGerarF4Verbo,
};

MMQ_BANCOS['f04-2'] = {
  titulo: 'Encontre a combinação correta',
  aprender: [
    { t: 'Agora você parte da PALAVRA e acha o verbo', ex: 'letter → read / write', pt: 'carta → ler / escrever' },
    { t: 'A pergunta que ajuda: "o que se faz com isso?"', ex: 'glasses → wear' },
    { t: 'Uma palavra pode ter mais de um verbo', ex: 'door → open, close' },
    { t: 'Pense no TIPO da palavra: comida, bebida, texto, roupa, pessoa', ex: 'friend → help, visit' },
  ],
  perguntas: [
    Q('b1', 'Você vê a palavra <b>letter</b> (carta). Qual verbo combina?', 'read', ['eat', 'drink', 'wear'], 'Carta é um texto: <span class="mmj3-ingles">read a letter</span> ou <span class="mmj3-ingles">write a letter</span>.'),
    Q('b2', 'Qual pergunta ajuda a achar o verbo certo?', 'O que se faz com essa coisa?', ['Como se escreve essa palavra?', 'Quantas letras ela tem?', 'Ela começa com vogal?'], 'O verbo é a ação feita com a coisa. Pense no uso dela.'),
    Q('b3', 'Qual verbo combina com <b>juice</b> (suco)?', 'drink', ['eat', 'open', 'read'], 'Suco é líquido: drink juice.'),
    Q('b4', 'A palavra <b>rice</b> (arroz) combina com quais verbos?', 'eat e cook', ['drink e wear', 'read e write', 'open e close'], 'Arroz se cozinha (cook) e se come (eat).'),
    Q('b5', 'A palavra <b>glasses</b> (óculos) combina com...', 'wear', ['eat', 'drink', 'cook'], '<span class="mmj3-ingles">wear glasses</span>.'),
    Q('b6', 'A palavra <b>friend</b> (amigo) combina com...', 'help e visit', ['eat e drink', 'read e write', 'open e close'], '<span class="mmj3-ingles">help a friend · visit a friend</span>.'),
    Q('b7', 'A palavra <b>guitar</b> (violão) combina com...', 'play', ['wear', 'eat', 'open'], '<span class="mmj3-ingles">play the guitar</span>: tocar.'),
    Q('b8', 'A palavra <b>window</b> (janela) combina com...', 'open e close', ['eat e drink', 'read e write', 'cook e help'], 'Janelas abrem e fecham.'),
    Q('b9', 'Se você não sabe o verbo, o melhor caminho é...', 'pensar no tipo da palavra: comida, bebida, texto...', ['chutar qualquer um', 'usar sempre "do"', 'traduzir palavra por palavra'], 'O tipo da palavra decide o verbo.'),
    Q('b10', 'Qual verbo combina com <b>bed</b> (cama)?', 'sleep', ['eat', 'read', 'wear'], '<span class="mmj3-ingles">sleep in a bed</span>.'),
    Q('b11', '<b>Letter</b> e <b>story</b> têm algo em comum. O quê?', 'ambas são coisas para ler e escrever', ['ambas são comidas', 'ambas são roupas', 'ambas são lugares'], 'Por isso as duas combinam com read e write.'),
    Q('b12', 'Qual verbo combina com <b>newspaper</b> (jornal)?', 'read', ['drink', 'wear', 'sleep'], '<span class="mmj3-ingles">read a newspaper</span>.'),
  ],
  gerar: mmqGerarF4Palavra,
};

MMQ_BANCOS['f04-3'] = {
  titulo: 'Combinações múltiplas',
  aprender: [
    { t: 'Aqui há várias palavras e vários verbos ao mesmo tempo' },
    { t: 'Uma palavra pode ter mais de um verbo', ex: 'door → open, close' },
    { t: 'Cada ligação precisa fazer sentido sozinha', ex: 'eat bread · read a book' },
    { t: 'Palavras do mesmo tipo vão para os mesmos verbos', ex: 'bread, rice, apple → eat' },
  ],
  perguntas: [
    Q('c1', 'Quais dos verbos open, close e wear combinam com <b>door</b>?', 'open e close', ['nenhum', 'só wear', 'os três'], 'Porta abre e fecha; ninguém "veste" uma porta.'),
    Q('c2', 'Verdadeiro ou falso: uma palavra só pode ter um verbo.', 'Falso: letter combina com read e write', ['Verdadeiro: sempre um só', 'Verdadeiro, se for um objeto', 'Falso, mas só para pessoas'], 'Muitas palavras têm vários verbos: <span class="mmj3-ingles">read a letter · write a letter</span>.'),
    Q('c3', 'Depois de ligar tudo, o que você deve fazer?', 'conferir se cada ligação faz sentido sozinha', ['ligar tudo ao mesmo verbo', 'apagar tudo', 'trocar as palavras de lugar'], 'Leia cada par: <span class="mmj3-ingles">verbo + palavra</span>.'),
    Q('c4', 'Qual par de palavras combina com o MESMO verbo <b>eat</b>?', 'bread e rice', ['bread e water', 'book e rice', 'door e bread'], 'Água se bebe; livro se lê; porta se abre.'),
    Q('c5', 'Qual par de verbos combina com <b>friend</b>?', 'help e visit', ['eat e drink', 'read e write', 'open e close'], '<span class="mmj3-ingles">help a friend · visit a friend</span>.'),
    Q('c6', '<b>Open</b> e <b>close</b> são...', 'opostos, e servem para as mesmas coisas', ['verbos de comida', 'só para portas', 'sinônimos'], 'O que abre, fecha: porta, janela, caixa.'),
    Q('c7', 'Se uma palavra combina com read E write, ela provavelmente é...', 'um texto (letter, story, message)', ['uma comida', 'uma bebida', 'uma roupa'], 'Textos se leem e se escrevem.'),
    Q('c8', '<b>Glasses</b>, <b>ring</b> e <b>watch</b> combinam com wear. O que têm em comum?', 'são coisas que se usam no corpo', ['são comidas', 'são bebidas', 'são livros'], 'Wear = vestir, usar no corpo.'),
    Q('c9', 'O verbo <b>play</b> combina com...', 'a game, a ball e the guitar', ['a door, a book e a ring', 'bread, rice e milk', 'water, juice e tea'], 'Play = jogar, brincar, tocar.'),
    Q('c10', 'Qual é um erro comum ao ligar vários verbos?', 'ligar tudo ao primeiro verbo sem pensar no sentido', ['usar mais de um verbo', 'ler a instrução', 'conferir no fim'], 'Pense no sentido de cada par antes de ligar.'),
    Q('c11', 'Qual par de palavras combina com o verbo <b>drink</b>?', 'water e milk', ['bread e milk', 'water e apple', 'book e water'], 'Só líquidos: water, milk, juice, tea, coffee.'),
    Q('c12', 'Qual par de verbos combina com <b>letter</b>?', 'read e write', ['eat e drink', 'wear e play', 'help e visit'], '<span class="mmj3-ingles">read a letter · write a letter</span>.'),
  ],
  gerar: function () {
    // mesmo tipo de pergunta da etapa 2, com outro prefixo de id (o jogo lembra os erros de cada etapa separadamente)
    return mmqGerarF4Palavra().map(function (q) { q.id = 'm' + q.id; return q; });
  },
};

MMQ_BANCOS['f04-4'] = {
  titulo: 'Descubra a relação que falta',
  aprender: [
    { t: 'Falta uma peça: o verbo ou a palavra', ex: '___ a book  ·  drink ___' },
    { t: 'Em inglês a ordem é VERBO + OBJETO', ex: 'eat bread', pt: 'e não "bread eat"' },
    { t: 'A/an entram antes de coisas contáveis; água, arroz e leite dispensam', ex: 'a book · water' },
    { t: 'Com he/she/it o verbo leva -s', ex: 'she reads a book' },
  ],
  perguntas: [
    Q('d1', 'Complete: <span class="mmj3-ingles">I ___ water.</span>', 'drink', ['eat', 'read', 'wear'], 'Água se bebe.'),
    Q('d2', 'Quando usamos <b>an</b> no lugar de <b>a</b>?', 'antes de som de vogal: an apple', ['antes de consoante', 'só com plural', 'antes de verbos'], '<span class="mmj3-ingles">an apple · a book</span>.'),
    Q('d3', 'Qual frase está certa?', 'I drink water.', ['I drinks water.', 'I water drink.', 'I drink a waters.'], 'Com I o verbo fica sem -s, e a ordem é verbo + objeto.'),
    Q('d4', 'Por que <b>water</b>, <b>rice</b> e <b>milk</b> aparecem sem "a"?', 'porque não são contados um a um', ['porque são verbos', 'porque são plurais', 'porque são pessoas'], '<span class="mmj3-ingles">drink water · eat rice</span>: não se diz "a water".'),
    Q('d5', 'Complete: <span class="mmj3-ingles">She ___ glasses.</span>', 'wears', ['wear', 'wearing', 'to wear'], 'She pede o verbo com -s: wears.'),
    Q('d6', 'Em <span class="mmj3-ingles">She reads a book</span>, por que o verbo tem -s?', 'porque he/she/it leva -s', ['porque book é plural', 'porque é passado', 'por nenhum motivo'], 'He, she e it pedem -s no verbo no presente.'),
    Q('d7', 'Complete: <span class="mmj3-ingles">They ___ a game.</span>', 'play', ['plays', 'eat', 'wear'], 'They é plural: play, sem -s.'),
    Q('d8', 'Qual é a ordem certa em inglês?', 'verbo + objeto: eat bread', ['objeto + verbo: bread eat', 'objeto + objeto', 'verbo no fim'], 'Primeiro a ação, depois o que recebe a ação.'),
    Q('d9', 'Complete: <span class="mmj3-ingles">open the ___</span>', 'door', ['water', 'bread', 'rice'], 'Só coisas que abrem: door, window, box.'),
    Q('d10', 'Qual NÃO completa <span class="mmj3-ingles">I read ___</span>?', 'water', ['a book', 'a letter', 'a newspaper'], 'Read pede texto, e água não é texto.'),
    Q('d11', 'Se você esqueceu a palavra exata, o que ajuda?', 'pensar no verbo e no tipo de coisa que ele pede', ['escrever qualquer coisa', 'deixar em branco sempre', 'trocar o verbo por "do"'], 'O verbo diz o tipo de palavra que cabe.'),
    Q('d12', 'Complete: <span class="mmj3-ingles">She ___ a letter to her mother.</span>', 'writes', ['eats', 'drinks', 'wears'], 'Carta se escreve.'),
  ],
  gerar: mmqGerarF4Lacuna,
};

MMQ_BANCOS['f04-5'] = {
  titulo: 'Encontre a combinação impossível',
  aprender: [
    { t: 'Entre quatro combinações, uma não faz sentido', ex: 'read a book · open a book · close a book · drink a book' },
    { t: 'A pista: o verbo pede UM TIPO de coisa, e a palavra não é daquele tipo' },
    { t: 'Há combinações "quase" boas: dependem do contexto e não são o erro procurado', ex: 'eat soup' },
    { t: 'Explicar por quê é parte do aprendizado', ex: 'drink pede um líquido; book não é líquido' },
  ],
  perguntas: [
    Q('e1', 'Qual combinação <b>não</b> faz sentido?', 'drink a book', ['read a book', 'open a book', 'close a book'], 'Drink pede um líquido, e livro não é líquido.'),
    Q('e2', 'Qual combinação <b>não</b> faz sentido?', 'wear bread', ['wear glasses', 'wear a ring', 'wear a watch'], 'Wear pede algo que se veste.'),
    Q('e3', 'O que fazer para achar a combinação impossível?', 'perguntar: esse verbo pede esse tipo de coisa?', ['escolher a mais curta', 'escolher a última', 'escolher a mais difícil'], 'O verbo define o tipo de palavra que cabe.'),
    Q('e4', 'Qual combinação <b>não</b> faz sentido?', 'play water', ['play a game', 'play ball', 'play the guitar'], 'Play pede jogo, brinquedo ou instrumento.'),
    Q('e5', '<span class="mmj3-ingles">cook rice</span> e <span class="mmj3-ingles">eat rice</span> estão certas. E <span class="mmj3-ingles">drink rice</span>?', 'não faz sentido: arroz não é líquido', ['também está certa', 'só no passado', 'só no plural'], 'Drink pede líquido.'),
    Q('e6', 'Uma combinação "de contexto" é aquela que...', 'só funciona em situações específicas; por isso não é o erro procurado', ['nunca existe em inglês', 'é sempre errada', 'só vale em livros'], 'O jogo não usa pares de contexto como resposta errada.'),
    Q('e7', 'Qual combinação <b>não</b> faz sentido?', 'open an apple', ['open a door', 'open a box', 'open a window'], 'Open pede algo que tem porta, tampa ou abertura.'),
    Q('e8', 'Qual combinação <b>não</b> faz sentido?', 'help a chair', ['help a friend', 'help a teacher', 'help a child'], 'Help pede uma pessoa.'),
    Q('e9', 'Qual combinação <b>não</b> faz sentido?', 'visit a pencil', ['visit a park', 'visit a friend', 'visit a school'], 'Visit pede uma pessoa ou um lugar.'),
    Q('e10', 'Para explicar por que algo é impossível, você diz:', 'o verbo pede X, e a palavra é Y', ['não gosto dessa combinação', 'porque sim', 'porque é muito longa'], 'A explicação sempre compara o que o verbo pede com o que a palavra é.'),
    Q('e11', 'Qual combinação <b>não</b> faz sentido?', 'read water', ['read a letter', 'read a story', 'read a magazine'], 'Read pede algo escrito.'),
    Q('e12', 'Qual combinação <b>não</b> faz sentido?', 'eat a door', ['eat a sandwich', 'eat cheese', 'eat an egg'], 'Eat pede comida.'),
  ],
  gerar: mmqGerarF4Impossivel,
};

MMQ_BANCOS['f04-6t'] = {
  titulo: 'Ferramentas de frase',
  aprender: [
    { t: 'Ligar ideias', ex: 'and · but · or · because · so', pt: 'e · mas · ou · porque · então' },
    { t: 'Descrever com "que" e "quem"', ex: 'a creature that nobody knows · Do you know who lives here?', pt: 'uma criatura que ninguém conhece · você sabe quem mora aqui?' },
    { t: 'Comparar e parecer', ex: 'almost the same · looks like · different from', pt: 'quase igual · parece · diferente de' },
    { t: 'Lugar e movimento', ex: 'through the window · between A and B · without', pt: 'através da janela · entre A e B · sem' },
    { t: 'Tempo e existência', ex: 'when · while · there is · suddenly', pt: 'quando · enquanto · há · de repente' },
  ],
  perguntas: [
    Q('t1', 'Como se diz <b>“uma criatura que ninguém conhece”</b>?', 'A creature that nobody knows', ['A creature who knows nobody', 'A creature that nobody know', 'A creature nobody that knows'], 'Nobody leva o verbo no singular: <span class="mmj3-ingles">nobody knows</span>.'),
    Q('t2', 'Como se diz <b>“quase igual”</b>?', 'almost the same', ['almost same', 'almost of the same', 'the almost same'], '<span class="mmj3-ingles">The same</span> leva sempre o THE.'),
    Q('t3', 'Como se diz <b>“através da janela”</b>?', 'through the window', ['trough the window', 'through of the window', 'between the window'], 'through = de um lado ao outro, sem "of".'),
    Q('t4', 'Como se diz <b>“isso ou aquilo”</b>?', 'this or that', ['this and that', 'this but that', 'this so that'], 'or = ou.'),
    Q('t5', 'Como se diz <b>“Você sabe quem mora aqui?”</b>', 'Do you know who lives here?', ['Do you know who live here?', 'Do you know lives who here?', 'Do you know who is lives here?'], 'Depois de "know who" o verbo vem logo, com -s: who lives.'),
    Q('t6', 'Qual palavra dá o <b>motivo</b> (porque)?', 'because', ['so', 'but', 'or'], 'because = porque.'),
    Q('t7', 'Qual palavra dá a <b>consequência</b> (então)?', 'so', ['because', 'but', 'or'], '<span class="mmj3-ingles">It was dark, so I took a candle.</span>'),
    Q('t8', 'Como se diz <b>“Há uma porta na parede”</b>?', 'There is a door in the wall.', ['There have a door in the wall.', 'Have a door in the wall.', 'Is a door in the wall.'], 'Existência = there is / there are.'),
    Q('t9', 'Como se diz <b>“Algo se move”</b>?', 'Something moves.', ['Something move.', 'Nothing moves.', 'Someone moves.'], 'Something = algo, e o verbo leva -s.'),
    Q('t10', 'Depois de <b>nobody</b>, o verbo...', 'leva -s: nobody knows', ['fica sem -s: nobody know', 'leva don\'t: nobody don\'t know', 'vai para o plural'], 'Nobody já é negativo e é singular.'),
    Q('t11', 'Como se diz <b>“A casa parece vazia”</b>?', 'The house looks empty.', ['The house looks like empty.', 'The house is look empty.', 'The house looks emptily.'], 'looks + adjetivo.'),
    Q('t12', 'Qual palavra liga duas ideias <b>opostas</b>?', 'but', ['and', 'so', 'because'], 'but = mas.'),
    Q('t13', 'Como se diz <b>“sem janelas”</b>?', 'without windows', ['with windows', 'not windows', 'out windows'], 'without = sem.'),
    Q('t14', 'Como se diz <b>“diferente de”</b>?', 'different from', ['different of', 'different at', 'different for'], 'different forma par com FROM.'),
    Q('t15', 'Como se diz <b>“mais escuro que”</b>?', 'darker than', ['darker that', 'dark than', 'most dark than'], 'Adjetivo curto: -er + than.'),
  ],
  gerar: mmqGerarFerramentas,
};

MMQ_BANCOS['f04-6a'] = {
  titulo: 'Oficina de frases · Construção',
  aprender: [
    { t: 'Uma frase tem QUEM (ou o quê) + AÇÃO + detalhe', ex: 'The old door is open.' },
    { t: 'O adjetivo vem ANTES do substantivo', ex: 'an ancient creature', pt: 'e não "creature ancient"' },
    { t: 'He/she/it leva -s no verbo; passados especiais precisam ser decorados', ex: 'it lives · I found · I heard' },
    { t: 'Depois da frase básica, você a enriquece com detalhes', ex: 'Last night, I heard a strange whisper in the darkness.' },
  ],
  perguntas: [
    Q('p1', 'Qual frase está na ordem certa?', 'The old door is open.', ['The door old is open.', 'The door is open old.', 'Open is the old door.'], 'Artigo + adjetivo + substantivo + verbo + estado.'),
    Q('p2', 'Toda frase completa em inglês precisa de...', 'um verbo', ['um adjetivo', 'um advérbio', 'um artigo'], 'Sem verbo, a frase fica pela metade.'),
    Q('p3', 'Qual está certa?', 'an ancient creature', ['a ancient creature', 'an creature ancient', 'a creature ancient'], 'Ancient começa com som de vogal: an. E o adjetivo vem antes.'),
    Q('p4', 'Com <b>he / she / it</b> o verbo...', 'leva -s: it lives', ['fica igual: it live', 'perde uma letra', 'vira passado'], 'He, she, it + verbo com -s.'),
    Q('p5', 'O passado de <b>find</b> é...', 'found', ['finded', 'founded', 'finds'], 'Find é irregular: found.'),
    Q('p6', 'O passado de <b>hear</b> é...', 'heard', ['heared', 'hears', 'hearded'], 'Hear é irregular: heard.'),
    Q('p7', 'Como se diz “debaixo da casa”?', 'beneath the house', ['beneath of the house', 'beneath to house', 'of beneath the house'], 'Beneath não leva "of".'),
    Q('p8', 'Qual frase está certa?', 'A strange shadow moves slowly.', ['A strange shadow move slowly.', 'A shadow strange moves slowly.', 'Strange a shadow moves slowly.'], 'Shadow é singular: moves. E o adjetivo antes do substantivo.'),
    Q('p9', 'Como "expandir" uma frase?', 'acrescentando detalhes: adjetivo, lugar ou tempo', ['trocando o verbo', 'tirando o artigo', 'escrevendo em português'], 'The door is open → The ancient door is open in the darkness.'),
    Q('p10', 'O pronome “eu” em inglês se escreve...', 'I (sempre maiúsculo)', ['i', 'Eu', 'me'], 'I é sempre maiúsculo, mesmo no meio da frase.'),
    Q('p11', 'Como se diz “na escuridão”?', 'in the darkness', ['on the darkness', 'at the darkness', 'of the darkness'], 'Para estar “dentro” de algo, in.'),
    Q('p12', 'Em <span class="mmj3-ingles">The door is open</span>, a palavra <b>is</b> faz papel de...', 'verbo (ser/estar)', ['adjetivo', 'substantivo', 'artigo'], 'Is é o verbo BE: liga a coisa ao estado dela.'),
    Q('p13', 'Qual frase é só a ideia básica, sem detalhes?', 'The door is open.', ['The ancient door is open in the darkness.', 'Last night, the old door was open.', 'The old, heavy door is open in the house.'], 'As outras trazem adjetivos, tempo ou lugar a mais.'),
    Q('p14', 'Qual frase <b>não</b> tem erro?', 'I found a forgotten book in a dark room.', ['I finded a forgotten book in a dark room.', 'I found a book forgotten in a dark room.', 'I found an forgotten book in a dark room.'], 'found (passado certo), forgotten antes de book, a antes de som de consoante.'),
    Q('p15', 'Qual frase diz <b>onde</b> a sombra está?', 'The shadow is behind the door.', ['The shadow is door behind.', 'The shadow behind is the door.', 'Behind shadow is door the.'], 'Verbo BE + preposição + lugar.'),
  ],
};

MMQ_BANCOS['f04-6b'] = {
  titulo: 'Oficina de frases · Expressão',
  aprender: [
    { t: 'Agora você escreve com as suas palavras, com cada vez menos apoio' },
    { t: 'O jogo avalia o significado, a gramática que conhece e compara a naturalidade com uma sugestão' },
    { t: 'Qualquer paráfrase vale: não existe uma única resposta', ex: 'The house looks abandoned. / The house seems empty.' },
    { t: 'As ferramentas de frase ajudam a enriquecer', ex: 'that nobody knows · because · there is' },
  ],
  perguntas: [
    Q('w1', 'Qual frase descreve um lugar que parece abandonado?', 'The house looks abandoned.', ['The house looks like abandoned.', 'The house is look abandoned.', 'The house looks abandonedly.'], 'looks + adjetivo.'),
    Q('w2', 'Qual frase descreve uma criatura desconhecida?', 'It is a creature that nobody knows.', ['It is a creature that nobody know.', 'It is a creature nobody not knows.', 'It is a creature who nobody knows.'], 'Nobody knows: verbo com -s e sem negação extra.'),
    Q('w3', 'Qual palavra liga duas ideias por contraste?', 'but', ['and', 'because', 'so'], 'The house is old, but it is beautiful.'),
    Q('w4', 'Qual frase usa o motivo (“porque”)?', 'I am afraid because the room is dark.', ['I am afraid so the room is dark.', 'I am afraid but the room is dark.', 'I am afraid or the room is dark.'], 'because dá o motivo.'),
    Q('w5', 'Qual frase diz que algo EXISTE?', 'There is a light in the window.', ['It has a light in the window.', 'Have a light in the window.', 'Is a light in the window.'], 'There is / there are.'),
    Q('w6', 'O que o jogo faz com a sua frase na Expressão?', 'checa o significado e a gramática que conhece; a naturalidade, só compara com uma sugestão', ['só aceita uma frase exata', 'julga tudo sozinho com certeza total', 'não olha a sua frase'], 'Ele só afirma o que consegue verificar.'),
    Q('w7', 'Se o jogo disse que não consegue julgar a naturalidade, você deve...', 'comparar com a sugestão e ver se a sua soa parecida', ['ignorar a resposta', 'considerar tudo errado', 'apagar tudo'], 'A sugestão é um exemplo, não a única resposta.'),
    Q('w8', 'Parafrasear é...', 'dizer a mesma ideia com outras palavras', ['copiar a sugestão', 'traduzir palavra por palavra', 'escrever só em maiúsculas'], 'Paráfrases também valem.'),
    Q('w9', 'Qual frase diz QUANDO você ouviu o barulho?', 'Last night, I heard a strange noise.', ['Last night I hear a strange noise.', 'Night last, I heard a strange noise.', 'I heard a strange noise last of night.'], 'Tempo no começo, vírgula, e o verbo no passado.'),
    Q('w10', 'Qual destas é uma frase COMPLETA?', 'The shadow moves slowly.', ['The strange shadow behind.', 'Beneath the old house.', 'A creature that nobody knows.'], 'As outras não têm verbo principal.'),
    Q('w11', 'Qual frase está mais rica em detalhes?', 'An unknown creature lives in the forest. It has big, dark eyes.', ['A creature.', 'Creature forest.', 'Creature lives.'], 'Duas frases completas, com lugar e características.'),
    Q('w12', 'Qual é um bom jeito de começar a escrever sem apoio?', 'primeiro quem ou o quê, depois o verbo, depois um detalhe', ['começar pelo detalhe', 'escrever primeiro em português', 'usar só palavras difíceis'], 'The house → is → old and silent.'),
    Q('w13', 'Qual frase liga bem a ideia de “quase igual”?', 'The two doors are almost the same.', ['The two doors are almost same.', 'The two doors almost are the same.', 'The two doors are the almost same.'], 'almost the same: almost antes de the same.'),
    Q('w14', 'Qual frase usa <b>através de</b> corretamente?', 'A light comes through the window.', ['A light comes through of the window.', 'A light comes trough the window.', 'A light through comes the window.'], 'through + lugar, sem “of”.'),
    Q('w15', 'Qual frase usa <b>quando</b> corretamente?', 'When I opened the door, I heard a whisper.', ['When I open the door, I heard a whisper.', 'When opened I the door, I heard a whisper.', 'When I opened the door I hear a whisper.'], 'Os dois verbos no passado, com vírgula entre as partes.'),
  ],
};
