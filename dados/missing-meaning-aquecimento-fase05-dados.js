// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — AQUECIMENTO — FASE 05 (bancos de perguntas)
//
// Mesmo formato de dados/missing-meaning-aquecimento-dados.js (leia o cabeçalho de lá).
// Chaves: 'f05-1', 'f05-2', 'f05-3', 'f05-4', 'f05-5', 'f05-6a', 'f05-6b' = as 7 modalidades da Fase 05
// (o número depois do "f05-" é o mesmo código da modalidade em MMJ5_MODOS).
// Quem decide QUANDO o aquecimento aparece é js/missing-meaning-aquecimento-fases.js (o "porteiro").
// Vale ler este arquivo depois de aquecimento-dados.js (usa Q, MMQ_BANCOS, mmqSorteio).
// ═══════════════════════════════════════════════════════════════════

// ── Geradores (montam perguntas a partir dos dados da Fase 05) ────

function mmqF5Pal(tipo) {
  return MMJ_F5_PALAVRAS.filter((p) => !tipo || p.tipo === tipo);
}
function mmqF5Ing(t) {
  return `<span class="mmj3-ingles">${t}</span>`;
}

// palavra → significado, significado → palavra, e "o que essa palavra descreve?"
function mmqGerarF5Palavras(tipo) {
  const out = [];
  const todas = mmqF5Pal();
  mmqF5Pal(tipo).forEach((p) => {
    const outras = todas.filter((x) => x.en !== p.en && x.pt !== p.pt);
    out.push(Q(`p-en-${p.en}`, `O que significa ${mmqF5Ing(p.en)}?`, p.pt, mmqSorteio(outras, 3).map((x) => x.pt), `${mmqF5Ing(p.en)} = ${p.pt}.`));
    out.push(Q(`p-pt-${p.en}`, `Como se diz <b>“${p.pt}”</b> em inglês?`, p.en, mmqSorteio(outras, 3).map((x) => x.en), `<b>${p.pt}</b> em inglês é ${mmqF5Ing(p.en)}.`));
    const outrasCat = [];
    Object.keys(MMJ_F5_CATS).forEach((c) => {
      if (c !== p.cat) outrasCat.push(MMJ_F5_CATS[c]);
    });
    out.push(Q(`p-cat-${p.en}`, `${mmqF5Ing(p.en)} descreve…`, MMJ_F5_CATS[p.cat], mmqSorteio(outrasCat, 3), `${mmqF5Ing(p.en)} (${p.pt}) fala sobre ${MMJ_F5_CATS[p.cat]}.`));
  });
  return out;
}

// palavras que também são verdadeiras para um elemento (relações da fase + cenas "marque várias")
function mmqF5Valido(ent, w) {
  if (MMJ_F5_IDX_ENTES[ent] && MMJ_F5_IDX_ENTES[ent].rels[w]) return true;
  return MMJ_F5_MULTI.some((m) => m.ent === ent && m.ok.indexOf(w) >= 0);
}

// pista em português → palavra (usa as relações de cada elemento)
function mmqGerarF5Pistas() {
  const out = [];
  const todas = mmqF5Pal();
  MMJ_F5_ENTES.forEach((e) => {
    Object.keys(e.rels).forEach((a) => {
      const p = MMJ_F5_IDX[a];
      if (!p) return;
      const impossiveis = todas.filter((x) => !mmqF5Valido(e.en, x.en) && x.cat !== p.cat);
      out.push(Q(`pi-${e.en}-${a}`, `${e.emoji} <b>${e.pt}</b>: “${e.rels[a].p}” Qual palavra descreve isso?`, a, mmqSorteio(impossiveis, 3).map((x) => x.en), `${mmqF5Ing(a)} (${p.pt}) combina com a pista.`));
    });
  });
  return out;
}

// qual palavra combina com o elemento? (tabuleiro)
function mmqGerarF5Elementos() {
  const out = [];
  const todas = mmqF5Pal();
  MMJ_F5_ENTES.forEach((e) => {
    Object.keys(e.rels).forEach((a) => {
      const ruins = todas.filter((x) => !mmqF5Valido(e.en, x.en) && MMJ_F5_IDX[a] && x.cat !== MMJ_F5_IDX[a].cat);
      out.push(Q(`el-${e.en}-${a}`, `Qual destas palavras pode descrever ${e.emoji} ${e.pt} (${mmqF5Ing(e.en)})?`, a, mmqSorteio(ruins, 3).map((x) => x.en), `${e.en} pode ser ${mmqF5Ing(a)} (${MMJ_F5_IDX[a].pt}): ${e.rels[a].p}`));
    });
  });
  return out;
}

// opostos
function mmqGerarF5Opostos() {
  const out = [];
  const pares = MMJ_F5_CONTRASTES.filter((c) => c.rel === 'oposicao');
  pares.forEach((c) => {
    [[c.a, c.b], [c.b, c.a]].forEach((par) => {
      const outros = pares.filter((x) => x.a !== c.a).reduce((l, x) => l.concat([x.a, x.b]), []).filter((w) => w !== par[0] && w !== par[1]);
      out.push(Q(`op-${par[0]}`, `Qual é o oposto de ${mmqF5Ing(par[0])} (${MMJ_F5_IDX[par[0]].pt})?`, par[1], mmqSorteio(outros, 3), `${mmqF5Ing(par[0])} ≠ ${mmqF5Ing(par[1])} (${MMJ_F5_IDX[par[1]].pt}).`));
    });
    const naoPar = pares.filter((x) => x.a !== c.a && x.b !== c.b)[0];
    out.push(Q(`op-nao-${c.a}`, 'Qual par NÃO é de opostos?', `${c.a} / ${naoPar.b}`, mmqSorteio(pares.filter((x) => x.a !== c.a && x.a !== naoPar.a), 3).map((x) => `${x.a} / ${x.b}`), `${mmqF5Ing(c.a)} e ${mmqF5Ing(naoPar.b)} falam de assuntos diferentes; os outros pares são opostos.`));
  });
  return out;
}

// situação → estado
function mmqGerarF5Situacoes() {
  const out = [];
  const estados = mmqF5Pal('estado');
  MMJ_F5_SITUACOES.forEach((s, i) => {
    const outros = estados.filter((x) => x.en !== s.ans && x.cat !== MMJ_F5_IDX[s.ans].cat);
    out.push(Q(`sit-${i}`, `“${s.pt}” Como a pessoa ou coisa está?`, s.ans, mmqSorteio(outros, 3).map((x) => x.en), `${mmqF5Ing(s.ans)} (${MMJ_F5_IDX[s.ans].pt}) é o que as pistas mostram.`));
  });
  MMJ_F5_MUDANCAS.forEach((m, i) => {
    const outros = estados.filter((x) => x.en !== m.para && x.en !== m.de);
    out.push(Q(`mud-${i}`, `“${m.pt}” Qual é o estado DEPOIS da mudança?`, m.para, mmqSorteio(outros, 3).map((x) => x.en), `Antes: ${mmqF5Ing(m.de)}. Depois: ${mmqF5Ing(m.para)}.`));
  });
  return out;
}

// contradições
function mmqGerarF5Contradicoes() {
  const out = [];
  const pares = MMJ_F5_CONTRASTES.filter((c) => c.rel === 'oposicao');
  pares.forEach((c) => {
    const outro = pares.filter((x) => x.a !== c.a);
    const o1 = outro[0], o2 = outro[outro.length - 1];
    out.push(Q(`ct-${c.a}`, `Qual descrição se contradiz (para um único objeto, no mesmo momento)?`, `It is ${c.a} and ${c.b}.`, [`It is ${c.a} and ${o1.a}.`, `It is ${c.b} and ${o2.b}.`, `It is ${o2.a}.`], `${mmqF5Ing(c.a)} e ${mmqF5Ing(c.b)} não podem ser verdade juntos.`));
  });
  return out;
}

const MMQ_F5_REG = 'Qual frase está correta?';

// ── Banco 1 · Descubra a característica ───────────────────────────
MMQ_BANCOS['f05-1'] = {
  titulo: 'Descubra a característica',
  aprender: [
    { t: 'Característica = como algo É', ex: 'big · old · red · fast', pt: 'tamanho, idade, cor, velocidade…' },
    { t: 'Em inglês a característica vem ANTES do nome', ex: 'a big house', pt: 'e não "a house big"' },
    { t: 'Com o verbo to be a característica vem DEPOIS', ex: 'The house is big.' },
    { t: 'Algumas palavras têm dois sentidos: veja a pista', ex: 'light = leve ou luz', pt: 'o contexto decide' },
  ],
  perguntas: [
    Q('a1', 'Qual é a ordem certa em inglês?', 'a big house', ['a house big', 'big a house', 'house a big'], 'A característica vem antes do nome: <span class="mmj3-ingles">a big house</span>.'),
    Q('a2', 'Complete: <span class="mmj3-ingles">The apple ___ red.</span>', 'is', ['are', 'am', 'be'], 'Com <b>the apple</b> (singular) usamos <span class="mmj3-ingles">is</span>.'),
    Q('a3', 'Complete: <span class="mmj3-ingles">The apples ___ red.</span>', 'are', ['is', 'am', 'be'], 'Plural pede <span class="mmj3-ingles">are</span>.'),
    Q('a4', 'Qual palavra descreve a COR?', 'green', ['heavy', 'slow', 'hungry'], '<span class="mmj3-ingles">green</span> = verde, uma cor.'),
    Q('a5', 'Qual palavra descreve o TAMANHO?', 'small', ['cold', 'red', 'tired'], '<span class="mmj3-ingles">small</span> = pequeno.'),
    Q('a6', 'Em <span class="mmj3-ingles">The cheetah is fast</span>, a palavra que descreve é…', 'fast', ['cheetah', 'the', 'is'], '<span class="mmj3-ingles">fast</span> diz como o guepardo é.'),
    Q('a7', 'Qual frase está certa?', 'The elephant is big.', ['The elephant big is.', 'The big is elephant.', 'Elephant the is big.'], 'Sujeito + <span class="mmj3-ingles">is</span> + característica.'),
    Q('a8', 'Em <span class="mmj3-ingles">The light box is on the table</span>, <b>light</b> significa…', 'leve', ['luz', 'ligar', 'claro demais'], 'Antes de um nome e falando de peso, <span class="mmj3-ingles">light</span> = leve.'),
    Q('a9', 'Quando usamos <b>an</b> antes da característica?', 'quando ela começa com som de vogal: an old house', ['quando é plural', 'quando é cor', 'nunca'], '<span class="mmj3-ingles">an old house · a big house</span>.'),
    Q('a10', 'Qual característica combina com um gelo?', 'cold', ['hot', 'slow', 'dirty'], 'Gelo é <span class="mmj3-ingles">cold</span> (frio).'),
    Q('a11', 'Qual frase está certa?', 'It is a small mouse.', ['It is small a mouse.', 'It a small is mouse.', 'It is a mouse small.'], '<span class="mmj3-ingles">a + característica + nome</span>.'),
    Q('a12', 'A característica muda quando o nome é plural?', 'Não: big houses (sem -s no big)', ['Sim: bigs houses', 'Sim: big houses vira bigs', 'Só com cores'], 'Em inglês a característica não varia: <span class="mmj3-ingles">a big house · two big houses</span>.'),
  ],
  gerar: function () {
    return mmqGerarF5Palavras('caracteristica').concat(mmqGerarF5Pistas());
  },
};

// ── Banco 2 · Laboratório de contrastes ───────────────────────────
MMQ_BANCOS['f05-2'] = {
  titulo: 'Laboratório de contrastes',
  aprender: [
    { t: 'Opostos ajudam a fixar o significado', ex: 'big ↔ small · hot ↔ cold' },
    { t: 'Nem tudo tem oposto direto: depende da situação', ex: 'beautiful ↔ ugly', pt: 'muda conforme quem olha' },
    { t: 'Para comparar duas coisas, use as duas palavras na mesma frase', ex: 'The elephant is big, but the mouse is small.' },
    { t: 'But = mas: liga uma ideia ao contraste', ex: 'The coffee is hot, but the juice is cold.' },
  ],
  perguntas: [
    Q('c1', 'Qual é o oposto de <span class="mmj3-ingles">big</span>?', 'small', ['old', 'fast', 'heavy'], 'big ↔ small.'),
    Q('c2', 'Qual é o oposto de <span class="mmj3-ingles">hot</span>?', 'cold', ['dark', 'light', 'open'], 'hot ↔ cold.'),
    Q('c3', 'Complete: <span class="mmj3-ingles">The turtle is slow, ___ the cheetah is fast.</span>', 'but', ['and', 'so', 'or'], '<span class="mmj3-ingles">but</span> = mas, marca o contraste.'),
    Q('c4', 'Qual palavra liga duas características que se SOMAM?', 'and', ['but', 'or', 'not'], '<span class="mmj3-ingles">small and red</span>: pequeno e vermelho.'),
    Q('c5', 'Qual frase se contradiz?', 'The door is open and closed.', ['The door is old and big.', 'The door is open.', 'The door is closed.'], 'Uma porta não está <span class="mmj3-ingles">open</span> e <span class="mmj3-ingles">closed</span> ao mesmo tempo.'),
    Q('c6', 'Qual par é de opostos?', 'full / empty', ['full / big', 'empty / red', 'full / old'], '<span class="mmj3-ingles">full ↔ empty</span>: cheio e vazio.'),
    Q('c7', 'Por que <span class="mmj3-ingles">beautiful / ugly</span> é um contraste "de contexto"?', 'porque depende de quem olha', ['porque são verbos', 'porque são cores', 'porque são iguais'], 'Beleza é opinião, não medida.'),
    Q('c8', 'Complete: <span class="mmj3-ingles">The box is not heavy. It is ___.</span>', 'light', ['full', 'tired', 'noisy'], 'Not heavy = <span class="mmj3-ingles">light</span>.'),
    Q('c9', 'Qual frase compara corretamente?', 'The mouse is small, but the elephant is big.', ['The mouse small but elephant big.', 'The mouse is small, but big the elephant.', 'Is small the mouse, but is big.'], 'Cada lado tem sujeito + <span class="mmj3-ingles">is</span> + característica.'),
    Q('c10', 'Qual é o oposto de <span class="mmj3-ingles">quiet</span>?', 'noisy', ['clean', 'fresh', 'tired'], 'quiet ↔ noisy.'),
    Q('c11', 'Qual par NÃO é de opostos?', 'red / slow', ['hot / cold', 'clean / dirty', 'dark / bright'], 'Cor e velocidade são assuntos diferentes.'),
    Q('c12', 'Em inglês, a negação com is é…', 'is not (isn’t)', ['no is', 'not is', 'don’t is'], '<span class="mmj3-ingles">The glass is not full.</span>'),
  ],
  gerar: function () {
    return mmqGerarF5Opostos().concat(mmqGerarF5Palavras('caracteristica').filter((q) => q.id.indexOf('p-cat-') === 0));
  },
};

// ── Banco 3 · Descubra o estado ───────────────────────────────────
MMQ_BANCOS['f05-3'] = {
  titulo: 'Descubra o estado',
  aprender: [
    { t: 'Estado = como alguém ou algo ESTÁ agora', ex: 'tired · hungry · open · broken', pt: 'pode mudar' },
    { t: 'Sentimentos e sensações usam to be, não "ter"', ex: 'I am hungry.', pt: 'não "I have hunger"' },
    { t: 'As pistas contam o estado sem dizer a palavra', ex: 'Ele não come desde ontem.', pt: '= hungry' },
    { t: 'Uma mudança tem ANTES e DEPOIS', ex: 'He was tired. Now he is rested.' },
  ],
  perguntas: [
    Q('e1', 'Como se diz "Estou com fome"?', 'I am hungry.', ['I have hungry.', 'I am hunger.', 'I hungry.'], 'Estados usam <span class="mmj3-ingles">to be</span>: <span class="mmj3-ingles">I am hungry</span>.'),
    Q('e2', 'Como se diz "Ela está cansada"?', 'She is tired.', ['She has tired.', 'She tired is.', 'She are tired.'], '<span class="mmj3-ingles">She is tired.</span>'),
    Q('e3', 'Qual palavra é um ESTADO?', 'broken', ['red', 'big', 'old'], '<span class="mmj3-ingles">broken</span> descreve como algo está agora.'),
    Q('e4', 'Qual palavra mostra uma EMOÇÃO?', 'angry', ['empty', 'dark', 'clean'], '<span class="mmj3-ingles">angry</span> = com raiva.'),
    Q('e5', 'Quem não bebe nada desde cedo e está com a boca seca está…', 'thirsty', ['hungry', 'happy', 'full'], '<span class="mmj3-ingles">thirsty</span> = com sede.'),
    Q('e6', 'Complete: <span class="mmj3-ingles">The glass ___ empty.</span>', 'is', ['are', 'am', 'have'], 'Um copo (singular) pede <span class="mmj3-ingles">is</span>.'),
    Q('e7', 'Complete: <span class="mmj3-ingles">We ___ happy.</span>', 'are', ['is', 'am', 'has'], '<span class="mmj3-ingles">we are</span>.'),
    Q('e8', 'Se algo estava <span class="mmj3-ingles">closed</span> e agora está <span class="mmj3-ingles">open</span>, o que mudou?', 'o estado, de fechado para aberto', ['a cor', 'o tamanho', 'nada'], 'Closed → open é mudança de estado.'),
    Q('e9', 'Qual é a diferença entre característica e estado?', 'estado pode mudar logo; característica é mais permanente', ['não há diferença', 'estado só vale para objetos', 'característica só vale para pessoas'], 'Uma pessoa <span class="mmj3-ingles">is tall</span> (característica) e <span class="mmj3-ingles">is tired</span> (estado, passa depois de descansar).'),
    Q('e10', 'O quarto sem nenhuma luz está…', 'dark', ['quiet', 'broken', 'thirsty'], '<span class="mmj3-ingles">dark</span> = escuro.'),
    Q('e11', 'Qual é o oposto de <span class="mmj3-ingles">tired</span>?', 'rested', ['hungry', 'sad', 'closed'], 'tired ↔ rested.'),
    Q('e12', 'Em <span class="mmj3-ingles">I am afraid of dogs</span>, <b>afraid</b> significa…', 'com medo', ['com raiva', 'com fome', 'cansado'], '<span class="mmj3-ingles">afraid</span> = com medo.'),
  ],
  gerar: function () {
    return mmqGerarF5Palavras('estado').concat(mmqGerarF5Situacoes());
  },
};

// ── Banco 4 · Relacione as características ────────────────────────
MMQ_BANCOS['f05-4'] = {
  titulo: 'Relacione as características',
  aprender: [
    { t: 'Cada coisa aceita certas características', ex: 'a heavy elephant · a fresh apple', pt: 'não "a fresh elephant"' },
    { t: 'Uma coisa pode ter várias características', ex: 'a small, red, fresh apple' },
    { t: 'Só vale o que o contexto sustenta', ex: 'Ice is cold.', pt: 'ice is hot não faz sentido' },
    { t: 'A mesma palavra pode servir para coisas diferentes', ex: 'a dirty car · a dirty glass' },
  ],
  perguntas: [
    Q('r1', 'Qual característica combina com <span class="mmj3-ingles">ice</span>?', 'cold', ['hot', 'fast', 'tired'], 'Gelo é frio.'),
    Q('r2', 'Qual característica combina com <span class="mmj3-ingles">fire</span>?', 'hot', ['cold', 'quiet', 'empty'], 'Fogo é quente.'),
    Q('r3', 'Qual combina com <span class="mmj3-ingles">turtle</span>?', 'slow', ['fast', 'angry', 'open'], 'Tartaruga é lenta.'),
    Q('r4', 'Qual NÃO combina com <span class="mmj3-ingles">apple</span>?', 'hungry', ['red', 'small', 'fresh'], 'Uma maçã não sente fome; quem sente é uma pessoa.'),
    Q('r5', 'Qual NÃO combina com <span class="mmj3-ingles">glass</span> (copo)?', 'angry', ['full', 'empty', 'dirty'], 'Copo não sente raiva.'),
    Q('r6', 'Quantas características um mesmo elemento pode receber?', 'várias, se o contexto sustentar', ['só uma', 'no máximo duas', 'nenhuma'], '<span class="mmj3-ingles">a small, red, fresh apple</span>.'),
    Q('r7', 'Qual frase usa duas características corretamente?', 'The apple is red and fresh.', ['The apple red and fresh is.', 'The apple is red fresh.', 'Red and fresh apple the.'], 'Duas características se ligam com <span class="mmj3-ingles">and</span>.'),
    Q('r8', 'Qual combina com <span class="mmj3-ingles">door</span>?', 'closed', ['hungry', 'happy', 'thirsty'], 'Porta pode estar <span class="mmj3-ingles">closed</span>.'),
    Q('r9', 'Qual combina com <span class="mmj3-ingles">boy</span> (estado)?', 'tired', ['broken', 'empty', 'fresh'], 'Menino pode estar cansado.'),
    Q('r10', 'Qual característica combina com <span class="mmj3-ingles">mouse</span>?', 'small', ['big', 'heavy', 'dark'], 'Rato é pequeno.'),
    Q('r11', 'Num tabuleiro, por que uma peça às vezes serve para dois elementos?', 'porque a mesma característica vale para os dois', ['por engano', 'porque o jogo está quebrado', 'nunca acontece'], '<span class="mmj3-ingles">old</span> serve para uma casa e um vaso.'),
    Q('r12', 'Qual frase faz sentido?', 'The room is dark and quiet.', ['The room is hungry and quiet.', 'The room is tired and dark.', 'The room is thirsty.'], 'Quarto pode ser escuro e silencioso.'),
  ],
  gerar: function () {
    return mmqGerarF5Elementos();
  },
};

// ── Banco 5 · Detetive das descrições ─────────────────────────────
MMQ_BANCOS['f05-5'] = {
  titulo: 'Detetive das descrições',
  aprender: [
    { t: 'Erro: a palavra não combina com a imagem', ex: 'a red apple ≠ The apple is green.' },
    { t: 'Contradição: duas palavras que não podem valer juntas', ex: 'open and closed' },
    { t: 'Falta algo: a frase não diz de QUAL coisa se fala', ex: 'duas maçãs: the red apple' },
    { t: 'Nem tudo é erro: algumas descrições dependem da interpretação', ex: 'beautiful', pt: 'o jogo diz isso em vez de marcar errado' },
  ],
  perguntas: [
    Q('d1', 'A imagem mostra uma maçã vermelha. Qual frase está ERRADA?', 'The apple is green.', ['The apple is red.', 'The apple is small.', 'The apple is on the table.'], 'Se a imagem é vermelha, <span class="mmj3-ingles">green</span> contradiz a imagem.'),
    Q('d2', 'O que é uma contradição?', 'duas informações que não podem ser verdade juntas', ['uma frase curta', 'uma palavra nova', 'uma pergunta'], '<span class="mmj3-ingles">The glass is full and empty.</span>'),
    Q('d3', 'Há duas portas: uma aberta e uma fechada. “The door is old.” identifica…', 'não identifica qual: falta um detalhe', ['a porta aberta', 'a porta fechada', 'as duas, com clareza'], 'Falta <span class="mmj3-ingles">open</span> ou <span class="mmj3-ingles">closed</span> para diferenciar.'),
    Q('d4', 'Qual frase acrescenta informação SEM mudar o sentido de <span class="mmj3-ingles">The house is old.</span>?', 'The house is old and big.', ['The house is new.', 'The house is not old.', 'The house is small and new.'], 'Só acrescentou <span class="mmj3-ingles">big</span>.'),
    Q('d5', 'Corrija: <span class="mmj3-ingles">The small elephant is heavy.</span> (imagem: elefante enorme)', 'The big elephant is heavy.', ['The small elephant is light.', 'The elephant big is heavy.', 'The big elephant is small.'], 'O erro era só <span class="mmj3-ingles">small</span>.'),
    Q('d6', 'Qual frase NÃO tem contradição?', 'The room is dark and quiet.', ['The room is dark and bright.', 'The room is quiet and noisy.', 'The room is empty and full.'], 'Escuro e silencioso podem coexistir.'),
    Q('d7', '“The house is beautiful.” está errada para uma casa de pedra cercada de flores?', 'não: é uma interpretação possível', ['sim, sempre', 'sim, porque house é verbo', 'só se for de noite'], 'Beleza é opinião e as pistas sustentam.'),
    Q('d8', 'O que o detetive faz ANTES de apontar o erro?', 'compara a frase com a imagem ou o contexto', ['troca todas as palavras', 'apaga a frase', 'traduz palavra por palavra'], 'Primeiro olhe o que a cena mostra.'),
    Q('d9', 'Qual par se contradiz?', 'open / closed', ['open / old', 'closed / big', 'old / red'], 'Aberto e fechado se excluem.'),
    Q('d10', 'Corrija: <span class="mmj3-ingles">The glass is full.</span> (imagem: copo vazio)', 'The glass is empty.', ['The glass is not empty.', 'The glass full is.', 'The glass is dirty.'], 'Copo sem nada = <span class="mmj3-ingles">empty</span>.'),
    Q('d11', 'Qual descrição é mais clara para distinguir duas maçãs (uma vermelha, uma verde)?', 'The red apple is small.', ['The apple is small.', 'An apple is.', 'The apple.'], 'Uma característica que diferencia (<span class="mmj3-ingles">red</span>) resolve.'),
    Q('d12', 'Preservar o significado quer dizer…', 'acrescentar ou reformular sem mudar a ideia', ['trocar por um oposto', 'tirar todas as características', 'mudar o sujeito'], 'Mesmo sentido, mais detalhes.'),
  ],
  gerar: function () {
    return mmqGerarF5Contradicoes();
  },
};

// ── Banco 6a · Oficina · Construção ───────────────────────────────
MMQ_BANCOS['f05-6a'] = {
  titulo: 'Oficina de descrições · Construção',
  aprender: [
    { t: 'Molde 1: sujeito + is + característica', ex: 'The house is old.' },
    { t: 'Molde 2: a/the + característica + nome', ex: 'an old house · the big dog' },
    { t: 'Enriqueça com and e but', ex: 'The house is old and big, but it is clean.' },
    { t: 'Plural: are, e a característica não muda', ex: 'The houses are old.' },
  ],
  perguntas: [
    Q('o1', 'Monte: casa + antiga + grande', 'The old house is big.', ['The house old big is.', 'Old the house is big.', 'The is old house big.'], 'Característica antes do nome, <span class="mmj3-ingles">is</span> antes da próxima.'),
    Q('o2', 'Qual frase está completa?', 'The boy is tired.', ['The boy tired.', 'Boy is.', 'Tired the.'], 'Sujeito + <span class="mmj3-ingles">is</span> + característica.'),
    Q('o3', 'Complete: <span class="mmj3-ingles">It is ___ old house.</span>', 'an', ['a', 'the old', 'some'], 'Antes de <span class="mmj3-ingles">old</span> (som de vogal): <span class="mmj3-ingles">an</span>.'),
    Q('o4', 'Complete: <span class="mmj3-ingles">It is ___ big dog.</span>', 'a', ['an', 'are', 'is'], '<span class="mmj3-ingles">a big dog</span>.'),
    Q('o5', 'Qual palavra enriquece com uma segunda característica?', 'and', ['the', 'is', 'on'], '<span class="mmj3-ingles">old and big</span>.'),
    Q('o6', 'Como se escreve "Os vasos são antigos"?', 'The vases are old.', ['The vases is old.', 'The vase are olds.', 'The vases old are.'], 'Plural: <span class="mmj3-ingles">are</span>, e <span class="mmj3-ingles">old</span> não muda.'),
    Q('o7', 'Qual frase usa o molde a + característica + nome?', 'a small mouse', ['mouse a small', 'small mouse a', 'a mouse small'], 'Característica antes do nome.'),
    Q('o8', 'Como acrescentar um contraste a <span class="mmj3-ingles">The car is new.</span>?', 'The car is new, but it is dirty.', ['The car is new, and dirty but.', 'The car new but dirty.', 'The car is but dirty.'], '<span class="mmj3-ingles">, but it is dirty</span>.'),
    Q('o9', 'Qual frase está certa?', 'My room is dark and quiet.', ['My room dark and quiet.', 'My room are dark.', 'Room my is dark quiet.'], 'Sujeito + <span class="mmj3-ingles">is</span> + duas características com <span class="mmj3-ingles">and</span>.'),
    Q('o10', 'Para dizer "ela está feliz" você escreve…', 'She is happy.', ['She happy is.', 'She has happy.', 'She are happy.'], '<span class="mmj3-ingles">She is happy.</span>'),
    Q('o11', 'Por que <span class="mmj3-ingles">It is a clean glass</span> usa <b>a</b> e não <b>an</b>?', 'porque clean começa com som de consoante', ['porque glass é plural', 'porque is é verbo', 'por acaso'], 'Quem decide é o som da palavra que vem logo depois.'),
    Q('o12', 'Qual frase NÃO precisa de <b>a/an</b>?', 'The apples are red.', ['It is red apple.', 'She has old car.', 'It is big dog.'], 'Plural com <span class="mmj3-ingles">the</span> dispensa a/an.'),
  ],
  gerar: function () {
    return mmqGerarF5Elementos().slice(0, 40);
  },
};

// ── Banco 6b · Oficina · Expressão ────────────────────────────────
MMQ_BANCOS['f05-6b'] = {
  titulo: 'Oficina de descrições · Expressão',
  aprender: [
    { t: 'Escreva do seu jeito, mas com o molde certo', ex: 'The room is dark and quiet.' },
    { t: 'Use as palavras da fase como pontos de apoio', ex: 'tired · hungry · full · happy' },
    { t: 'Releia: sujeito, is/are, característica', ex: 'The boy is happy.' },
    { t: 'Em dúvida, escreva uma frase curta e certa', ex: 'It is old.', pt: 'vale mais do que uma longa e confusa' },
  ],
  perguntas: [
    Q('x1', 'Qual é o primeiro passo ao escrever uma descrição?', 'escolher o que descrever', ['traduzir palavra por palavra', 'decorar frases', 'usar só uma palavra'], 'Saber o que se descreve guia as palavras.'),
    Q('x2', 'Qual frase descreve bem uma criança cansada e com fome?', 'The boy is tired and hungry.', ['The boy are tired hungry.', 'Boy tired hungry the.', 'The boy has tired.'], 'Duas características ligadas por <span class="mmj3-ingles">and</span>.'),
    Q('x3', 'Verifique: <span class="mmj3-ingles">The house are old.</span> O que está errado?', 'are deveria ser is', ['old', 'the', 'house'], 'Singular pede <span class="mmj3-ingles">is</span>.'),
    Q('x4', 'Verifique: <span class="mmj3-ingles">She is happys.</span> O que está errado?', 'happy não leva -s', ['she', 'is', 'nada'], 'A característica não varia.'),
    Q('x5', 'Qual frase está certa?', 'My dog is old, but it is fast.', ['My dog old, but is fast.', 'My dog is old but fast it.', 'Dog my is old fast but.'], 'Cada parte é uma frase completa.'),
    Q('x6', 'Para dar mais detalhe você pode…', 'juntar mais uma característica com and', ['apagar o sujeito', 'trocar is por have', 'tirar a característica'], '<span class="mmj3-ingles">old and big</span>.'),
    Q('x7', 'Qual frase usa <span class="mmj3-ingles">very</span> corretamente?', 'The room is very dark.', ['The room very is dark.', 'The very room is dark is.', 'Very the room dark.'], '<span class="mmj3-ingles">very</span> vem antes da característica.'),
    Q('x8', 'Como escrever "Estou com sede"?', 'I am thirsty.', ['I have thirsty.', 'Me is thirsty.', 'I thirsty am.'], '<span class="mmj3-ingles">I am thirsty.</span>'),
    Q('x9', 'Qual é a forma certa de negar?', 'The glass is not empty.', ['The glass no is empty.', 'The glass not empty is.', 'The glass is no empty.'], '<span class="mmj3-ingles">is not</span>.'),
    Q('x10', 'Qual frase pode ser uma descrição de uma tartaruga?', 'The turtle is slow.', ['The turtle is fast.', 'The turtle is noisy fire.', 'The slow is turtle.'], 'Tartaruga é lenta.'),
    Q('x11', 'Quando uma frase tem dois sujeitos (the boy and the girl), o verbo é…', 'are', ['is', 'am', 'be'], '<span class="mmj3-ingles">The boy and the girl are happy.</span>'),
    Q('x12', 'Qual frase está inteira e certa?', 'It is a dark room.', ['It is dark a room.', 'It dark is room a.', 'Is it a room dark.'], '<span class="mmj3-ingles">a + dark + room</span>.'),
  ],
  gerar: function () {
    return mmqGerarF5Palavras('estado').filter((q) => q.id.indexOf('p-pt-') === 0);
  },
};
