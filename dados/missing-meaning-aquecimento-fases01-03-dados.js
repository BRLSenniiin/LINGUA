// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — AQUECIMENTO — FASES 01, 02 e 03 (bancos de perguntas)
//
// Mesmo formato de dados/missing-meaning-aquecimento-dados.js (leia o cabeçalho de lá).
// Chaves: 'f01-1' (Fase 01), 'f02-1' (Fase 02), 'f03-1' a 'f03-4' (as 4 etapas da Fase 03:
// Participantes, Elementos, Interações, Construa). Quem decide QUANDO o aquecimento aparece
// é js/missing-meaning-aquecimento-fases.js (o "porteiro").
// Vale ler este arquivo depois de aquecimento-dados.js (usa Q, MMQ_BANCOS, mmqSorteio).
// ═══════════════════════════════════════════════════════════════════

// ── Geradores ─────────────────────────────────────────────────────

// Objetos da Fase 01 (ou comidas da Fase 02): imagem → inglês, português → inglês e inglês → português
function mmqGerarVocab(lista, pref, rotuloImagem) {
  const out = [];
  lista.forEach((o) => {
    if (o.en.indexOf(' ') >= 0 && pref !== 'f02') return;
    const outros = lista.filter((x) => x.en !== o.en && x.pt !== o.pt);
    if (outros.length < 3) return;
    out.push(Q(`${pref}-im-${o.en}`, `${rotuloImagem}: <span class="mmq-emoji" data-sem-icone>${o.emoji}</span>`, o.en, mmqSorteio(outros, 3).map((x) => x.en), `<span class="mmj3-ingles">${o.en}</span> = ${o.pt}.`));
    out.push(Q(`${pref}-pt-${o.en}`, `Como se diz <b>“${o.pt}”</b> em inglês?`, o.en, mmqSorteio(outros, 3).map((x) => x.en), `<b>${o.pt}</b> em inglês é <span class="mmj3-ingles">${o.en}</span>.`));
    out.push(Q(`${pref}-en-${o.en}`, `O que significa <span class="mmj3-ingles">${o.en}</span>?`, o.pt, mmqSorteio(outros, 3).map((x) => x.pt), `<span class="mmj3-ingles">${o.en}</span> = ${o.pt}.`));
  });
  return out;
}

function mmqGerarF01() {
  return mmqGerarVocab(MMJ_FASES[0].pool, 'g01', 'Qual palavra em inglês é este objeto');
}
function mmqGerarF02() {
  return mmqGerarVocab(MMJ_F2_COMIDAS, 'f02', 'Qual palavra em inglês é este alimento ou bebida');
}

// Fase 03: pessoas, elementos (objetos/alimentos da cena) e verbos
function mmqGerarF03Pessoas() {
  return mmqGerarVocab(MMJ_F3_PESSOAS, 'f3p', 'Quem é esta pessoa em inglês');
}
function mmqGerarF03Elementos() {
  const lista = Object.keys(MMJ_INDICE)
    .map((k) => MMJ_INDICE[k])
    .filter((x) => x.en.indexOf(' ') < 0 && (x.tipo === 'objeto' || x.tipo === 'alimento' || x.tipo === 'comida' || x.tipo === 'bebida' || !x.tipo));
  return mmqSorteio(lista, 40).length ? mmqGerarVocab(mmqSorteio(lista, 40), 'f3e', 'Qual palavra em inglês é este elemento') : [];
}
function mmqGerarF03Verbos() {
  const out = [];
  MMJ_F3_VERBOS.forEach((v) => {
    const outros = MMJ_F3_VERBOS.filter((x) => x.en !== v.en);
    out.push(Q(`f3v-pt-${v.en}`, `Qual verbo significa <b>“${v.pt}”</b>?`, v.en, mmqSorteio(outros, 3).map((x) => x.en), `<span class="mmj3-ingles">${v.en}</span> = ${v.pt}.`));
    out.push(Q(`f3v-en-${v.en}`, `O que significa o verbo <span class="mmj3-ingles">${v.en}</span>?`, v.pt, mmqSorteio(outros, 3).map((x) => x.pt), `<span class="mmj3-ingles">${v.en}</span> = ${v.pt}.`));
    out.push(Q(`f3v-s3-${v.en}`, `Com he ou she, o verbo <span class="mmj3-ingles">${v.en}</span> fica...`, v.s3, [v.en + 'ing', v.en + 'ed', v.en], `Com he/she/it o verbo leva -s: <span class="mmj3-ingles">she ${v.s3}</span>.`));
  });
  return out;
}

// ═══════════════════════════════════════════════════════════════════
// FASE 01 · Objetos e coisas
// ═══════════════════════════════════════════════════════════════════
MMQ_BANCOS['f01-1'] = {
  titulo: 'Fase 01 · Objetos e coisas',
  aprender: [
    { t: 'Você vai ligar 10 palavras em inglês a 10 imagens de objetos', ex: 'book · chair · phone' },
    { t: 'Pense na imagem, não na tradução: ver o objeto e ler a palavra fixa melhor' },
    { t: 'Em inglês, a palavra vem com a / an antes dela', ex: 'a book · an umbrella', pt: 'an antes de som de vogal' },
    { t: 'Para mais de um objeto, em geral acrescenta-se -s', ex: 'one key · two keys' },
  ],
  perguntas: [
    Q('o1', 'Qual é o jeito mais eficiente de fixar uma palavra nova?', 'ligá-la direto à imagem do objeto', ['decorar só a tradução em português', 'ler uma vez e esquecer', 'copiar dez vezes sem olhar o objeto'], 'Imagem + palavra cria uma memória mais forte do que a tradução solta.'),
    Q('o2', 'Neste jogo, a ordem das associações...', 'é livre: pode começar por qualquer uma', ['é fixa, da esquerda para a direita', 'segue a ordem alfabética', 'precisa começar pela palavra'], 'Comece pelas que você já conhece e deixe as dúvidas para o fim.'),
    Q('o3', 'Qual está certa: <span class="mmj3-ingles">___ umbrella</span>?', 'an', ['a', 'the a', 'some a'], 'Umbrella começa com som de vogal: <span class="mmj3-ingles">an umbrella</span>.'),
    Q('o4', 'Qual está certa: <span class="mmj3-ingles">___ book</span>?', 'a', ['an', 'the a', 'two a'], 'Book começa com som de consoante: <span class="mmj3-ingles">a book</span>.'),
    Q('o5', 'Qual é o plural de <b>key</b>?', 'keys', ['keies', 'keyes', 'key'], 'Palavras terminadas em vogal + y só ganham -s: keys.'),
    Q('o6', 'Qual é o plural de <b>box</b>?', 'boxes', ['boxs', 'boxies', 'box'], 'Terminadas em x, s, sh, ch ganham -es: boxes.'),
    Q('o7', 'A palavra <b>watch</b> pode ser...', 'um relógio de pulso ou o verbo "assistir"', ['só um verbo', 'só um relógio de parede', 'só uma comida'], 'Muitas palavras têm mais de um significado; a imagem ajuda a escolher.'),
    Q('o8', 'Se duas palavras parecem servir para a mesma imagem, o que fazer?', 'resolver primeiro as claras; sobra a certa por eliminação', ['chutar sem olhar', 'desistir da partida', 'trocar a imagem'], 'Eliminação é uma estratégia legítima de aprendizado.'),
    Q('o9', 'O que significa <span class="mmj3-ingles">I have a key</span>?', 'Eu tenho uma chave.', ['Eu perdi uma chave.', 'Eu quero uma chave.', 'Eu vejo uma chave.'], 'have = ter; a key = uma chave.'),
    Q('o10', 'Por que é bom ver o nome em inglês e o português logo que você acerta?', 'porque confirma o significado exato', ['porque o jogo termina mais rápido', 'porque troca a imagem', 'porque não importa'], 'Confirmar o PT-BR exato evita aprender o significado errado.'),
    Q('o11', 'Qual dessas é uma palavra para <b>uma coisa</b> (objeto)?', 'table', ['happy', 'run', 'slowly'], 'Table é um objeto; happy é adjetivo, run é verbo e slowly é advérbio.'),
    Q('o12', 'Uma palavra que você errou no jogo deve...', 'voltar a aparecer em outras partidas', ['sumir para sempre', 'ser ignorada', 'virar uma regra'], 'O jogo dá preferência aos objetos que você viu menos.'),
  ],
  gerar: mmqGerarF01,
};

// ═══════════════════════════════════════════════════════════════════
// FASE 02 · Alimentos e bebidas
// ═══════════════════════════════════════════════════════════════════
MMQ_BANCOS['f02-1'] = {
  titulo: 'Fase 02 · Alimentos e bebidas',
  aprender: [
    { t: 'Cada frase em português tem 2 espaços: um objeto (da Fase 1) e um alimento ou bebida' },
    { t: 'As pistas estão no texto: cor, temperatura, origem, uso', ex: 'branco, que vem da vaca → milk' },
    { t: 'Objeto e alimento combinam', ex: 'a cup of tea · a glass of milk · a bowl of soup' },
    { t: 'Algumas comidas não se contam: usa-se some', ex: 'some bread · some water · an apple' },
  ],
  perguntas: [
    Q('f1', 'Em frases com dois espaços, o melhor é...', 'achar pistas para cada espaço no texto', ['preencher qualquer coisa', 'usar a mesma palavra nos dois', 'ignorar as pistas'], 'Cada espaço tem suas pistas: um é objeto, o outro é alimento ou bebida.'),
    Q('f2', 'A pista “branco, que vem da vaca” indica...', 'milk', ['bread', 'tea', 'cake'], 'Milk = leite.'),
    Q('f3', 'Que verbo combina com <b>soup</b>?', 'eat', ['read', 'wear', 'open'], 'Em inglês a sopa normalmente se “come” (eat), pois se usa a colher.'),
    Q('f4', 'Qual está certa para comida que não se conta em unidades?', 'some bread', ['a bread', 'an bread', 'two a bread'], 'Bread, rice, milk, water não se contam: use some.'),
    Q('f5', 'Qual está certa?', 'I eat an egg.', ['I eat a egg.', 'I eat an eggs.', 'I eats an egg.'], 'Egg começa com som de vogal: an egg. Com I o verbo não leva -s.'),
    Q('f6', 'Qual objeto combina com <b>tea</b>?', 'cup', ['key', 'chair', 'book'], '<span class="mmj3-ingles">a cup of tea</span>.'),
    Q('f7', 'Qual objeto combina com <b>soup</b>?', 'spoon', ['key', 'chair', 'book'], 'Tomamos sopa com uma colher: spoon.'),
    Q('f8', 'Qual objeto combina com <b>milk</b>?', 'glass', ['fork', 'key', 'pen'], '<span class="mmj3-ingles">a glass of milk</span>.'),
    Q('f9', '<span class="mmj3-ingles">a cup of tea</span> significa...', 'uma xícara de chá', ['um chá de xícaras', 'uma xícara chá', 'o chá da xícara'], 'a cup of = uma xícara de.'),
    Q('f10', 'Qual verbo combina com <b>juice</b>?', 'drink', ['eat', 'read', 'wear'], 'Líquidos se bebem: drink.'),
    Q('f11', 'Se você não sabe um espaço, o melhor é...', 'resolver primeiro o que tem pista clara e depois o resto por eliminação', ['deixar em branco sempre', 'copiar o outro espaço', 'chutar rápido'], 'A eliminação ajuda mais do que chutar.'),
    Q('f12', 'Em <span class="mmj3-ingles">She drinks tea</span>, por que <b>drinks</b> tem -s?', 'porque she leva -s no verbo', ['porque tea é plural', 'porque é passado', 'não há motivo'], 'He, she e it pedem -s no presente.'),
  ],
  gerar: mmqGerarF02,
};

// ═══════════════════════════════════════════════════════════════════
// FASE 03 · Construa a interação (4 etapas)
// ═══════════════════════════════════════════════════════════════════
MMQ_BANCOS['f03-1'] = {
  titulo: 'Fase 03 · Etapa 1 · Participantes',
  aprender: [
    { t: 'A primeira pergunta diante de uma cena é: QUEM está nela?' },
    { t: 'Marque só quem aparece; as outras pessoas da lista são distrações', ex: 'mother · father · son · daughter' },
    { t: 'Algumas palavras de pessoa têm plural especial', ex: 'man → men · woman → women · child → children' },
    { t: 'Friend e teacher servem para homem e mulher', ex: 'friend = amigo ou amiga' },
  ],
  perguntas: [
    Q('p1', 'A primeira pergunta ao olhar uma cena é...', 'quem está nela?', ['qual a cor da parede?', 'quantas janelas há?', 'que horas são?'], 'Primeiro os participantes; depois os elementos; depois as ações.'),
    Q('p2', 'O plural de <b>woman</b> é...', 'women', ['womans', 'womens', 'womanes'], 'Plural irregular: woman → women.'),
    Q('p3', 'O plural de <b>man</b> é...', 'men', ['mans', 'mens', 'manes'], 'Plural irregular: man → men.'),
    Q('p4', 'O plural de <b>child</b> é...', 'children', ['childs', 'childrens', 'childes'], 'Plural irregular: child → children.'),
    Q('p5', 'Qual é a diferença entre <b>boy</b> e <b>son</b>?', 'boy é qualquer menino; son é o filho de alguém', ['são idênticos', 'boy é adulto', 'son é menina'], 'Son indica parentesco: filho.'),
    Q('p6', 'Qual é a diferença entre <b>girl</b> e <b>daughter</b>?', 'girl é qualquer menina; daughter é a filha de alguém', ['são idênticos', 'girl é adulta', 'daughter é menino'], 'Daughter indica parentesco: filha.'),
    Q('p7', '<b>Friend</b> em português é...', 'amigo ou amiga', ['só amigo', 'só amiga', 'colega de sala'], 'Em inglês a palavra não muda para o feminino.'),
    Q('p8', '<b>Teacher</b> em português é...', 'professor ou professora', ['só professor', 'só professora', 'aluno'], 'A palavra não muda para o feminino.'),
    Q('p9', 'Se uma pessoa da lista NÃO aparece na cena, você deve...', 'não marcá-la', ['marcar mesmo assim', 'marcar todas', 'marcar só a primeira'], 'Algumas opções são distrações: só vale quem está na cena.'),
    Q('p10', 'Como se diz “a mãe” em inglês?', 'the mother', ['mother the', 'a mother the', 'the mothers'], 'Artigo antes da palavra: the mother.'),
    Q('p11', 'Quem serve a comida num restaurante?', 'the waiter', ['the customer', 'the son', 'the teacher'], 'Waiter = garçom; customer = cliente.'),
    Q('p12', 'Quem está comprando ou pedindo num restaurante?', 'the customer', ['the waiter', 'the daughter', 'the teacher'], 'Customer = cliente.'),
  ],
  gerar: mmqGerarF03Pessoas,
};

MMQ_BANCOS['f03-2'] = {
  titulo: 'Fase 03 · Etapa 2 · Elementos',
  aprender: [
    { t: 'Elementos são os objetos e os alimentos que aparecem na cena' },
    { t: 'Eles vêm das Fases 1 e 2: o vocabulário se repete e se junta', ex: 'plate · bread · cup · tea' },
    { t: 'Olhe a imagem inteira: o que está na mesa, na mão, no chão?' },
    { t: 'Marque só o que aparece; os outros são distrações' },
  ],
  perguntas: [
    Q('e1', 'O que são “elementos” numa cena?', 'os objetos e alimentos que aparecem', ['as pessoas', 'os verbos', 'as cores'], 'Pessoas são os participantes; elementos são as coisas.'),
    Q('e2', 'De onde vêm as palavras desta etapa?', 'das Fases 1 e 2, que você já jogou', ['são todas novas', 'do dicionário inteiro', 'da Fase 8'], 'O jogo reaproveita o que você já aprendeu.'),
    Q('e3', 'Qual objeto usamos para comer sopa?', 'spoon', ['fork', 'key', 'book'], 'Spoon = colher.'),
    Q('e4', 'Qual objeto usamos para espetar comida?', 'fork', ['spoon', 'cup', 'bag'], 'Fork = garfo.'),
    Q('e5', 'Qual objeto serve para beber chá quente?', 'cup', ['plate', 'fork', 'bag'], 'Cup = xícara.'),
    Q('e6', 'Qual objeto serve para carregar compras?', 'bag', ['plate', 'cup', 'spoon'], 'Bag = sacola, bolsa.'),
    Q('e7', 'Qual frase está certa?', 'There is a plate on the table.', ['There is a plate in the table.', 'There are a plate on the table.', 'Is a plate on the table.'], 'Sobre a mesa: on the table. Uma coisa: there is.'),
    Q('e8', 'Se um alimento NÃO aparece na imagem, você deve...', 'não marcar', ['marcar mesmo assim', 'marcar tudo', 'esperar'], 'Alguns itens são distrações.'),
    Q('e9', 'Qual dessas palavras é uma comida?', 'bread', ['fork', 'chair', 'key'], 'Bread = pão.'),
    Q('e10', 'Qual dessas palavras é uma bebida?', 'milk', ['bread', 'cake', 'cheese'], 'Milk = leite.'),
    Q('e11', 'Qual destas palavras é um objeto (não uma comida)?', 'basket', ['butter', 'cheese', 'soup'], 'Basket = cesta; butter = manteiga.'),
    Q('e12', 'Como se diz “uma cesta de pães”?', 'a basket of bread', ['a bread of basket', 'a basket bread of', 'basket a of bread'], 'a basket of + coisa.'),
  ],
  gerar: mmqGerarF03Elementos,
};

MMQ_BANCOS['f03-3'] = {
  titulo: 'Fase 03 · Etapa 3 · Interações',
  aprender: [
    { t: 'Uma interação tem: QUEM faz + a AÇÃO + O QUÊ ou para QUEM', ex: 'Mother gives the son a plate.' },
    { t: 'Com he / she / it o verbo ganha -s', ex: 'gives · holds · cuts' },
    { t: 'Give tem duas ordens, e as duas estão certas', ex: 'gives the son a plate · gives a plate to the son' },
    { t: 'Olhe o gesto de cada pessoa na imagem para saber quem faz e quem recebe' },
  ],
  perguntas: [
    Q('i1', 'Em <span class="mmj3-ingles">Mother gives the son a plate</span>, quem DÁ?', 'Mother', ['the son', 'a plate', 'gives'], 'Quem vem antes do verbo faz a ação.'),
    Q('i2', 'Em <span class="mmj3-ingles">Mother gives the son a plate</span>, quem RECEBE?', 'the son', ['Mother', 'gives', 'nobody'], 'Depois de give vêm: quem recebe e o que é dado.'),
    Q('i3', 'Em <span class="mmj3-ingles">Mother gives the son a plate</span>, o que é dado?', 'a plate', ['the son', 'Mother', 'gives'], 'O objeto dado é a plate.'),
    Q('i4', 'Quais frases dizem a mesma coisa?', 'Mother gives the son a plate. / Mother gives a plate to the son.', ['Mother gives the son a plate. / The son gives Mother a plate.', 'Mother gives a plate the son. / Mother the son gives a plate.', 'Mother gives to the son the son.'], 'Com give há duas ordens possíveis, e a segunda usa to.'),
    Q('i5', 'Com <b>he/she/it</b>, o verbo <b>take</b> fica...', 'takes', ['taking', 'taked', 'take'], 'Com he/she/it o verbo leva -s.'),
    Q('i6', 'O verbo que mostra “quem recebe” é...', 'receive', ['give', 'serve', 'hold'], 'Receive = receber.'),
    Q('i7', 'Se uma pessoa estica o prato para outra, o verbo provável é...', 'give', ['cut', 'sleep', 'receive'], 'Quem estende algo a outra pessoa está dando.'),
    Q('i8', 'Em <span class="mmj3-ingles">Father holds the milk</span>, o verbo é...', 'holds', ['Father', 'milk', 'the'], 'Holds = segura (ele).'),
    Q('i9', 'Por que olhar o gesto da pessoa na imagem?', 'porque o gesto mostra quem faz e quem recebe a ação', ['porque as cores importam', 'porque a imagem é grande', 'porque não há outra pista'], 'A imagem é a pista principal para saber quem faz o quê.'),
    Q('i10', 'Qual verbo combina com <b>serve</b> (servir)?', 'serve food', ['serve a bed', 'serve a key', 'serve a chair'], 'Serve = servir comida ou bebida.'),
    Q('i11', 'Qual destas frases está certa?', 'The waiter serves the soup.', ['The waiter serve the soup.', 'The waiter serving the soup.', 'The waiter serves soup the.'], 'The waiter = ele: serve + s.'),
    Q('i12', 'O contrário (do ponto de vista) de <b>give</b> é...', 'receive', ['hold', 'cut', 'eat'], 'Quem dá e quem recebe são os dois lados da mesma ação.'),
  ],
  gerar: mmqGerarF03Verbos,
};

MMQ_BANCOS['f03-4'] = {
  titulo: 'Fase 03 · Etapa 4 · Construa a frase',
  aprender: [
    { t: 'Monte a frase com as peças: QUEM + VERBO + o resto', ex: 'Mother + gives + the son + a plate' },
    { t: 'O verbo leva -s com he / she / it e com uma pessoa só', ex: 'Father holds the milk.' },
    { t: 'Há palavras a mais que atrapalham: use só as que formam a frase' },
    { t: 'Com give, vale também a ordem com to', ex: 'Mother gives a plate to the son.' },
  ],
  perguntas: [
    Q('c1', 'Qual é a ordem básica de uma frase em inglês?', 'quem faz + verbo + o resto', ['verbo + quem faz + o resto', 'o resto + verbo', 'só o verbo'], 'Mother + gives + the son + a plate.'),
    Q('c2', 'Qual frase está certa?', 'Father holds the milk.', ['Father hold the milk.', 'Father holds milk the.', 'Holds Father the milk.'], 'Father = ele: holds. E a ordem: quem + verbo + objeto.'),
    Q('c3', 'Qual frase está certa?', 'The waiter serves the soup.', ['The waiter serve the soup.', 'The waiter the soup serves.', 'Serves the waiter the soup.'], 'Sujeito + verbo com -s + objeto.'),
    Q('c4', 'Qual frase está certa?', 'Mother gives a plate to the son.', ['Mother gives a plate the son to.', 'Mother gives to a plate the son.', 'Mother to gives a plate the son.'], 'give + coisa + TO + pessoa.'),
    Q('c5', 'Qual frase está certa?', 'Mother gives the son a plate.', ['Mother gives the son to a plate.', 'Mother the son gives a plate.', 'Mother gives a plate the son.'], 'give + pessoa + coisa (sem to).'),
    Q('c6', 'Quando aparecem peças a mais que não formam a frase, você deve...', 'deixá-las de fora', ['usar todas', 'colocar no começo', 'colocar no fim'], 'Algumas peças são distrações.'),
    Q('c7', '<b>An</b> ou <b>a</b>? <span class="mmj3-ingles">___ apple</span>', 'an', ['a', 'the a', 'some a'], 'Apple começa com som de vogal.'),
    Q('c8', 'Qual frase está certa?', 'She drinks tea.', ['She drink tea.', 'She drinking tea.', 'She drinks a tea the.'], 'She leva -s no verbo.'),
    Q('c9', 'Qual frase está certa?', 'They eat bread.', ['They eats bread.', 'They eating bread.', 'They bread eat.'], 'They é plural: eat, sem -s.'),
    Q('c10', 'Qual das peças vem DEPOIS do verbo em <span class="mmj3-ingles">Father cuts the bread</span>?', 'the bread', ['Father', 'the', 'cuts'], 'Depois do verbo vem o que recebe a ação.'),
    Q('c11', 'Como se diz “O garçom segura o prato”?', 'The waiter holds the plate.', ['The waiter hold the plate.', 'The plate holds the waiter.', 'The waiter the holds plate.'], 'Quem segura = waiter, com holds.'),
    Q('c12', 'O que a palavra <b>to</b> faz em <span class="mmj3-ingles">gives a plate to the son</span>?', 'mostra quem recebe', ['mostra o tempo', 'mostra o lugar', 'não faz nada'], 'to + pessoa = para a pessoa.'),
  ],
};
