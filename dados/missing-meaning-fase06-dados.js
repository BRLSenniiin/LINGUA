// ═════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 06 "Compreensão e comunicação através de imagens"
// Dados da fase. Segue o plano da FASE 06: 3 etapas, 16 minijogos.
//
//   ETAPA 01 · Compreenda o que está acontecendo   (frases completas: quem, ação, objeto, lugar)
//   ETAPA 02 · Compreenda o tempo e a sequência    (rotina, passado, horas, histórias)
//   ETAPA 03 · Compreenda as pessoas e participe   (perguntas, respostas, tirinhas, conversas)
//
// COMO ESTE ARQUIVO É ORGANIZADO
//   MMJ6_CENAS   = imagens de cenas (a imagem ainda não existe: o jogo mostra um AVISO com a descrição
//                  completa do que deve aparecer; quando você colocar o arquivo indicado em "arquivo",
//                  a imagem cobre o aviso sozinha).
//   MMJ6_HIST    = histórias e tirinhas em quadros (4 quadros cada), com descrição explícita de cada quadro.
//   MMJ6_JOGOS   = os 16 minijogos. Cada um tem:
//       ficha   = ficha pedagógica (conteúdo novo, pré-requisitos, revisão, apresentação, prática guiada,
//                 desafio independente, transferência). "Erros registrados" é gerado pelo jogo.
//       licao   = telas de ensino que aparecem ANTES dos desafios (nada é cobrado sem ter sido ensinado)
//       rodadas = os desafios. As primeiras (metade) são "guiadas" (mostram a dica em português);
//                 as demais são "independentes" (sem dica).
//
// TIPOS DE DESAFIO (campo k)
//   mcq    escolha única            multi  marcar todas as certas        order  colocar em ordem
//   build  montar a frase com peças match  ligar pares                   fix    achar a parte errada e corrigir
//   livre  escrever com as próprias palavras (conferido por palavras-chave, sem inteligência artificial)
//
// HABILIDADES (campo hab) — o jogo registra cada uma separadamente, porque acertar uma associação
// não é dominar uma frase, entender uma frase não é saber perguntar, e perguntar não é conversar:
//   assoc = associar    frase = compreender frases    pergunta = perguntas e respostas    conversa = conversar
//
// REGRA DAS DESCRIÇÕES DE IMAGEM: cada descrição diz quem aparece, de que lado, o que cada um segura,
// quem faz e quem recebe cada ação, e o que NÃO deve aparecer. Sem texto dentro das imagens.
// ═════════════════════════════════════════════════════════════════

MMJ_FASES.push({
  id: 'f06',
  numero: 6,
  titulo: 'Compreensão e comunicação através de imagens',
  tipo: 'compreensao',
  rotulo: '3 etapas · 16 minijogos',
});

const MMJ6_HAB = {
  assoc: 'Associar',
  frase: 'Compreender frases',
  pergunta: 'Perguntas e respostas',
  conversa: 'Conversar',
};

const MMJ6_ETAPAS = [
  { n: 1, nome: 'Compreenda o que está acontecendo', desc: 'Sair das palavras isoladas e compreender mensagens completas: quem faz o quê, com o quê e onde.' },
  { n: 2, nome: 'Compreenda o tempo e a sequência', desc: 'Rotina, passado, horas e histórias: quando algo acontece e em que ordem.' },
  { n: 3, nome: 'Compreenda as pessoas e participe', desc: 'Entender perguntas, escolher respostas que fazem sentido e conversar.' },
];

// ── Imagens de cena (um quadro grande, vários acontecimentos) ─────
// els = cada acontecimento da imagem. O jogo destaca a linha do acontecimento citado.
const MMJ6_CENAS = {
  CE01: {
    titulo: 'Café da manhã na cozinha',
    arquivo: 'img/missing-meaning/F06-CE01.webp',
    base: 'Cozinha de uma casa, de manhã, vista de frente. Uma mesa no centro e uma janela grande ao fundo, no canto direito. Quatro pessoas, e só elas.',
    els: {
      mulher: 'A MULHER (adulta) está EM PÉ à esquerda, junto ao fogão, despejando café de uma cafeteira numa xícara.',
      menino: 'O MENINO (uns 7 anos) está SENTADO à mesa, no centro, com uma fatia de pão na mão, perto da boca, comendo.',
      homem: 'O HOMEM (adulto) está SENTADO à mesa, à direita do menino, segurando um copo com uma das mãos, sem beber.',
      menina: 'A MENINA (uns 9 anos) está SENTADA numa cadeira ao lado da JANELA, no canto direito, olhando para fora.',
    },
    nao: 'ninguém além dessas quatro pessoas; nenhum texto.',
  },
  CE02: {
    titulo: 'Tarde no parque',
    arquivo: 'img/missing-meaning/F06-CE02.webp',
    base: 'Parque num dia de sol, vista de frente: um banco à esquerda, uma árvore grande à direita e uma fonte ao fundo. Quatro pessoas, e só elas.',
    els: {
      mulher: 'A MULHER (adulta) está SENTADA no banco, à esquerda, com um livro aberto nas mãos, lendo.',
      menino: 'O MENINO (uns 8 anos) está EM PÉ no centro, com o pé levantado, prestes a chutar uma bola.',
      menina: 'A MENINA (uns 6 anos) está EM PÉ ao lado da fonte, bebendo água de uma garrafa.',
      homem: 'O HOMEM (idoso) está SENTADO num banquinho embaixo da árvore, à direita, de mãos no colo.',
    },
    nao: 'cachorros, outras crianças e qualquer texto.',
  },
  CE03: {
    titulo: 'Padaria',
    arquivo: 'img/missing-meaning/F06-CE03.webp',
    base: 'Interior de uma padaria, vista de frente: um balcão comprido no centro, a porta de entrada à direita e uma vitrine com um bolo grande à esquerda. Quatro pessoas, e só elas.',
    els: {
      padeiro: 'O PADEIRO (homem de avental e gorro) está ATRÁS do balcão, estendendo um pão para a menina.',
      menina: 'A MENINA (uns 8 anos) está EM PÉ na frente do balcão, com a mão aberta, pronta para pegar o pão.',
      mulher: 'A MULHER (adulta) está EM PÉ perto da porta, à direita, esperando a vez, de bolsa no ombro.',
      menino: 'O MENINO (uns 7 anos) está EM PÉ diante da vitrine, à esquerda, olhando para o bolo grande.',
      velho: 'O SENHOR IDOSO está SENTADO a uma mesinha ao fundo, lendo um jornal aberto.',
    },
    nao: 'mais ninguém além dessas cinco pessoas; nenhum texto.',
  },
};

// ── Histórias e tirinhas em quadros (4 quadros) ───────────────────
// HIST = história só com imagens (as frases são ensinadas e relacionadas pelo jogo).
// TIR  = tirinha: cada quadro tem um balão (o balão é desenhado pelo jogo, a imagem traz o balão VAZIO).
const MMJ6_HIST = {
  HIST01: {
    titulo: 'O guarda-chuva esquecido',
    arquivo: 'img/missing-meaning/F06-HIST01-',
    q: [
      { en: 'He left home.', pt: 'Ele saiu de casa.', desc: 'Dia de sol. Um MENINO (uns 9 anos, mochila nas costas) está na porta de casa, saindo para a calçada, com a porta aberta atrás dele. As duas mãos estão vazias.' },
      { en: 'It started to rain.', pt: 'Começou a chover.', desc: 'O MESMO menino, já na calçada, olha para o céu cheio de nuvens escuras, com gotas de chuva caindo. As mãos continuam vazias.' },
      { en: 'He forgot his umbrella.', pt: 'Ele esqueceu o guarda-chuva.', desc: 'O menino, molhado, leva a mão à testa com os olhos arregalados (gesto de "esqueci"). Ao fundo, pela porta aberta da casa, vê-se um guarda-chuva azul pendurado no cabide da entrada.' },
      { en: 'His friend helped him.', pt: 'O amigo o ajudou.', desc: 'Um AMIGO (menino da mesma idade, à direita) segura um guarda-chuva aberto sobre os dois. O primeiro menino (à esquerda, de mochila) sorri, agora protegido da chuva.' },
    ],
  },
  HIST02: {
    titulo: 'O bolo da menina',
    arquivo: 'img/missing-meaning/F06-HIST02-',
    q: [
      { en: 'She went to the kitchen.', pt: 'Ela foi para a cozinha.', desc: 'Uma MENINA (uns 10 anos) entra por uma porta na cozinha vazia, de avental, as mãos vazias. Sobre a mesa ainda não há nada.' },
      { en: 'She made a cake.', pt: 'Ela fez um bolo.', desc: 'A menina, de pé junto à bancada, mistura a massa numa tigela grande. Ao lado da tigela, ovos e um pacote de farinha. O bolo ainda não está pronto.' },
      { en: 'She put the cake on the table.', pt: 'Ela pôs o bolo na mesa.', desc: 'A menina coloca um bolo pronto, num prato, no centro da mesa. As duas mãos ainda seguram o prato.' },
      { en: 'The family ate the cake.', pt: 'A família comeu o bolo.', desc: 'Quatro pessoas sentadas à mesa (pai, mãe, a menina e um menino pequeno) comendo fatias do bolo. O bolo já está cortado e com falta de fatias.' },
    ],
  },
  TIR01: {
    titulo: 'Conhecendo alguém',
    arquivo: 'img/missing-meaning/F06-TIR01-',
    q: [
      { quem: 'Ana', en: 'Hello!', pt: 'Olá!', desc: 'Num parque, ANA (menina, à esquerda) acena com a mão direita para LEO (menino, à direita). Balão VAZIO saindo da boca da Ana.' },
      { quem: 'Leo', en: "Hello! What's your name?", pt: 'Olá! Qual é o seu nome?', desc: 'O LEO (à direita) sorri e levanta a mão, olhando para a Ana (à esquerda). Balão VAZIO saindo da boca do Leo.' },
      { quem: 'Ana', en: 'My name is Ana. And you?', pt: 'Meu nome é Ana. E você?', desc: 'A ANA (à esquerda) aponta para si mesma com a mão no peito e depois estende a outra mão aberta em direção ao Leo. Balão VAZIO saindo da boca da Ana.' },
      { quem: 'Leo', en: "I'm Leo. Nice to meet you!", pt: 'Eu sou o Leo. Prazer em conhecê-la!', desc: 'O LEO estende a mão para cumprimentar a Ana, que também estende a mão. Os dois sorriem. Balão VAZIO saindo da boca do Leo.' },
    ],
  },
  TIR02: {
    titulo: 'No mercado',
    arquivo: 'img/missing-meaning/F06-TIR02-',
    q: [
      { quem: 'Marta', en: 'Where is the milk?', pt: 'Onde está o leite?', desc: 'Num corredor de supermercado, MARTA (mulher com um carrinho, à esquerda) olha para as prateleiras, com ar de quem procura algo. PAULO (funcionário de colete, à direita) está parado perto. Balão VAZIO saindo da boca da Marta.' },
      { quem: 'Paulo', en: 'It is near the bread.', pt: 'Fica perto do pão.', desc: 'PAULO (à direita) aponta com o braço esticado para uma prateleira com pães, e ao lado dela há uma prateleira com caixas de leite. Balão VAZIO saindo da boca do Paulo.' },
      { quem: 'Marta', en: 'Thank you!', pt: 'Obrigada!', desc: 'MARTA (à esquerda) sorri para o Paulo, já com uma caixa de leite no carrinho. Balão VAZIO saindo da boca da Marta.' },
      { quem: 'Paulo', en: "You're welcome!", pt: 'De nada!', desc: 'PAULO (à direita) sorri e faz um aceno com a mão para a Marta, que segue com o carrinho. Balão VAZIO saindo da boca do Paulo.' },
    ],
  },
};

// ── Construtores de desafio (deixam a lista dos jogos curta e legível) ──
function m6ok(t) { return { t: t, ok: true }; }
function m6no(t) { return { t: t, ok: false }; }
// escolha única: certa, erradas[]
function m6mcq(p, ctx, certa, erradas, exp, pt, hab) {
  return { k: 'mcq', hab: hab, p: p, ctx: ctx || {}, opts: [m6ok(certa)].concat(erradas.map(m6no)), exp: exp, pt: pt || '' };
}
// escolha única com mais de uma resposta aceita (qualquer uma serve)
function m6mcqAny(p, ctx, certas, erradas, exp, pt, hab) {
  return { k: 'mcq', hab: hab, p: p, ctx: ctx || {}, opts: certas.map(m6ok).concat(erradas.map(m6no)), exp: exp, pt: pt || '' };
}
function m6multi(p, ctx, certas, erradas, exp, pt, hab) {
  return { k: 'multi', hab: hab, p: p, ctx: ctx || {}, opts: certas.map(m6ok).concat(erradas.map(m6no)), exp: exp, pt: pt || '' };
}
// itens: strings ou { q: [idHistoria, indiceDoQuadro] }
function m6order(p, ctx, itens, exp, pt, hab) {
  return { k: 'order', hab: hab, p: p, ctx: ctx || {}, itens: itens, exp: exp, pt: pt || '' };
}
function m6build(p, ctx, alvo, extras, exp, pt, alts, hab) {
  return { k: 'build', hab: hab, p: p, ctx: ctx || {}, alvo: alvo, extras: extras || [], alts: alts || [], exp: exp, pt: pt || '' };
}
// pares: [esquerda, direita]; esquerda pode ser { clock: '7:30' }; direita pode ser { q: [idHistoria, indice] }
function m6match(p, ctx, pares, exp, pt, hab) {
  return { k: 'match', hab: hab || 'assoc', p: p, ctx: ctx || {}, pares: pares, exp: exp, pt: pt || '' };
}
function m6fix(p, ctx, frase, erro, certo, outras, exp, pt, hab) {
  return { k: 'fix', hab: hab, p: p, ctx: ctx || {}, frase: frase, erro: erro, certo: certo, outras: outras, exp: exp, pt: pt || '' };
}
// chaves = lista de grupos; um grupo conta se QUALQUER palavra dele aparecer no texto
function m6livre(p, ctx, chaves, minimo, modelo, exp, pt, hab) {
  return { k: 'livre', hab: hab, p: p, ctx: ctx || {}, chaves: chaves, minimo: minimo, modelo: modelo, exp: exp, pt: pt || '' };
}
function m6ficha(novo, pre, rev, apres, guiada, indep, transf) {
  return { 'Conteúdo novo': novo, 'Pré-requisitos': pre, 'Revisão': rev, 'Apresentação': apres, 'Prática guiada': guiada, 'Desafio independente': indep, 'Transferência': transf };
}
function m6ls(titulo, itens, nota, extra) {
  const o = { tit: titulo, itens: itens, nota: nota || '' };
  if (extra) for (const k in extra) o[k] = extra[k];
  return o;
}

// ═════════════════════════════════════════════════════════════════
// OS 16 MINIJOGOS
// ═════════════════════════════════════════════════════════════════
const MMJ6_JOGOS = {};

// ───────────────────────── ETAPA 01 ─────────────────────────

MMJ6_JOGOS['1.1'] = {
  etapa: 1, num: '1.1', nome: 'Observador de cenas', imagem: true, hab: 'frase',
  desc: 'Uma imagem cheia de pequenas situações: aprenda as frases e encontre quem faz o quê.',
  ficha: m6ficha(
    'Frases completas sobre cenas (sujeito + ação + objeto/lugar).',
    'Pessoas, objetos, alimentos e ações das Fases 01 a 05.',
    'woman, man, boy, girl, bread, coffee, glass, window.',
    'Imagem sem pergunta; nomes com tradução; frases ensinadas com cada elemento destacado.',
    'Tradução em português visível; encontrar quem, qual pessoa, qual frase.',
    'Sem tradução; duas informações da mesma frase; cenas com mais personagens e frases maiores.',
    'Três cenas diferentes (cozinha, parque, padaria).'),
  licao: [
    m6ls('Cena 1 · Café da manhã', [
      { en: 'The woman makes coffee.', pt: 'A mulher faz (prepara) café.', el: 'mulher' },
      { en: 'The boy eats bread.', pt: 'O menino come pão.', el: 'menino' },
      { en: 'The man has a glass.', pt: 'O homem tem (segura) um copo.', el: 'homem' },
      { en: 'The girl sits near the window.', pt: 'A menina senta perto da janela.', el: 'menina' },
    ], 'Toque numa frase para ver na descrição qual parte da imagem ela conta. Note: o verbo ganha -s quando fala de uma pessoa só (makes, eats, has, sits).', { cena: 'CE01' }),
    m6ls('Palavras desta cena', [
      { en: 'woman', pt: 'mulher' }, { en: 'man', pt: 'homem' }, { en: 'boy', pt: 'menino' }, { en: 'girl', pt: 'menina' },
      { en: 'coffee', pt: 'café' }, { en: 'bread', pt: 'pão' }, { en: 'glass', pt: 'copo' }, { en: 'window', pt: 'janela' },
      { en: 'near', pt: 'perto de' }, { en: 'sits', pt: 'senta' },
    ], ''),
    m6ls('Cena 2 · Parque', [
      { en: 'The woman reads a book.', pt: 'A mulher lê um livro.', el: 'mulher' },
      { en: 'The boy plays with a ball.', pt: 'O menino brinca com uma bola.', el: 'menino' },
      { en: 'The girl drinks water.', pt: 'A menina bebe água.', el: 'menina' },
      { en: 'The man sits near the tree.', pt: 'O homem senta perto da árvore.', el: 'homem' },
    ], 'Palavras novas: reads (lê), plays (brinca/joga), ball (bola), tree (árvore), book (livro).', { cena: 'CE02' }),
    m6ls('Cena 3 · Padaria (mais pessoas, frases maiores)', [
      { en: 'The baker gives bread to the girl.', pt: 'O padeiro dá pão para a menina.', el: 'padeiro' },
      { en: 'The woman waits near the door.', pt: 'A mulher espera perto da porta.', el: 'mulher' },
      { en: 'The boy looks at a big cake.', pt: 'O menino olha para um bolo grande.', el: 'menino' },
      { en: 'The old man reads a newspaper.', pt: 'O senhor idoso lê um jornal.', el: 'velho' },
    ], 'Palavras novas: baker (padeiro), gives (dá), waits (espera), door (porta), looks at (olha para), big (grande), cake (bolo), old (idoso), newspaper (jornal).', { cena: 'CE03' }),
  ],
  rodadas: [
    m6mcq('Encontre quem está comendo pão.', { cena: 'CE01' }, 'The boy', ['The girl', 'The man', 'The woman'], 'The boy eats bread: o menino está com a fatia de pão na mão.', 'Eat = comer; bread = pão.'),
    m6mcq('Identifique quem está preparando o café.', { cena: 'CE01' }, 'The woman', ['The man', 'The boy', 'The girl'], 'The woman makes coffee: ela despeja o café na xícara.', 'Make = fazer/preparar.'),
    m6mcq('Qual pessoa está perto da janela?', { cena: 'CE01' }, 'The girl', ['The boy', 'The man', 'The woman'], 'The girl sits near the window: a menina está ao lado da janela.', 'Near = perto de.'),
    m6mcq('Selecione a frase que corresponde à situação do homem.', { cena: 'CE01' }, 'The man has a glass.', ['The man eats bread.', 'The woman drinks milk.', 'The boy sits near the window.'], 'O homem segura um copo: The man has a glass.', 'Has = tem / segura.'),
    m6multi('Frase: "The boy eats bread." Marque as 2 informações que ela dá (quem faz e o que come).', { cena: 'CE01', frase: 'The boy eats bread.' }, ['The boy', 'bread'], ['coffee', 'window'], 'A frase diz QUEM (The boy) e O QUE ele come (bread). Coffee e window não aparecem nela.', 'Quem faz a ação + o que ele come.'),
    m6mcq('Quem está lendo um livro?', { cena: 'CE02' }, 'The woman', ['The girl', 'The boy', 'The man'], 'The woman reads a book: ela está no banco com o livro aberto.', 'Read = ler; book = livro.'),
    m6mcq('Qual frase corresponde à menina?', { cena: 'CE02' }, 'The girl drinks water.', ['The girl plays with a ball.', 'The boy drinks water.', 'The woman drinks water.'], 'A menina ao lado da fonte bebe água: The girl drinks water.', 'Drink = beber.'),
    m6multi('Marque as 2 frases verdadeiras sobre esta cena.', { cena: 'CE02' }, ['The boy plays with a ball.', 'The man sits near the tree.'], ['The woman plays with a ball.', 'The girl reads a book.'], 'O menino brinca com a bola e o homem senta perto da árvore. A mulher lê e a menina bebe água.', 'Duas frases combinam com a imagem.'),
    m6mcq('Quem recebe o pão?', { cena: 'CE03' }, 'The girl', ['The woman', 'The boy', 'The old man'], 'The baker gives bread to the girl: quem recebe é a menina (to the girl).', 'Gives ... to = dá ... para.'),
    m6multi('Marque as 2 frases verdadeiras sobre a padaria.', { cena: 'CE03' }, ['The woman waits near the door.', 'The boy looks at a big cake.'], ['The old man eats the cake.', 'The baker reads a newspaper.'], 'A mulher espera perto da porta e o menino olha o bolo. O jornal é do senhor idoso.', 'Duas frases combinam com a imagem.'),
  ],
};

MMJ6_JOGOS['1.2'] = {
  etapa: 1, num: '1.2', nome: 'Desmonte a mensagem', imagem: false, hab: 'frase',
  desc: 'Separe a frase em partes, descubra o papel de cada uma e monte de novo.',
  ficha: m6ficha(
    'Estrutura da frase: quem (sujeito) + ação (verbo) + elemento envolvido (objeto).',
    'Pessoas, ações e objetos já vistos.',
    'eat, drink, read, hold; boy, girl, man, woman.',
    'Uma frase dividida em partes com o significado de cada uma.',
    'Ligar parte e significado; achar quem, ação e objeto.',
    'Montar a frase sozinho e perceber o que muda ao trocar uma parte.',
    'Frases novas com os mesmos moldes.'),
  licao: [
    m6ls('Uma frase tem partes', [
      { en: 'The boy', pt: 'O menino (quem faz a ação)' },
      { en: 'eats', pt: 'come (a ação)' },
      { en: 'an apple', pt: 'uma maçã (o elemento envolvido)' },
    ], 'The boy eats an apple. = O menino come uma maçã. A frase não é um monte de palavras soltas: cada parte tem um papel. Antes de vogal usamos "an" (an apple); antes de consoante, "a" (a book).'),
    m6ls('Troque uma parte, mude o significado', [
      { en: 'The boy eats an apple.', pt: 'O menino come uma maçã.' },
      { en: 'The girl eats an apple.', pt: 'A menina come uma maçã. (mudou QUEM faz)' },
      { en: 'The boy drinks water.', pt: 'O menino bebe água. (mudou a AÇÃO e o OBJETO)' },
    ], 'Só uma parte mudou na segunda frase, mas a pessoa que faz a ação é outra.'),
    m6ls('Mais frases para desmontar', [
      { en: 'The girl drinks water.', pt: 'A menina bebe água.' },
      { en: 'The man reads a book.', pt: 'O homem lê um livro.' },
      { en: 'The woman holds a glass.', pt: 'A mulher segura um copo.' },
    ], ''),
  ],
  rodadas: [
    m6match('Ligue cada parte da frase ao seu significado.', { frase: 'The boy eats an apple.' }, [['The boy', 'O menino'], ['eats', 'come'], ['an apple', 'uma maçã']], 'Sujeito (quem), verbo (ação) e objeto (o que).', 'Três partes, três significados.'),
    m6mcq('Quem realiza a ação?', { frase: 'The girl drinks water.' }, 'The girl', ['water', 'drinks', 'The boy'], 'Quem faz a ação é o sujeito: The girl.', 'Quem bebe?'),
    m6mcq('Qual é a ação?', { frase: 'The girl drinks water.' }, 'drinks', ['The girl', 'water', 'The boy'], 'A ação é o verbo: drinks (bebe).', 'Ação = verbo.'),
    m6mcq('Qual é o elemento envolvido (o que ela bebe)?', { frase: 'The girl drinks water.' }, 'water', ['drinks', 'The girl', 'The man'], 'O elemento envolvido é water (água).', 'O que ela bebe?'),
    m6build('Monte a frase: "O homem lê um livro."', {}, 'The man reads a book.', ['eats', 'girl'], 'Sujeito + ação + elemento: The man + reads + a book.', 'O homem lê um livro.'),
    m6mcq('The boy eats an apple. → The girl eats an apple. O que mudou?', {}, 'Só quem realiza a ação', ['A ação', 'O elemento envolvido', 'Nada mudou'], 'Trocamos The boy por The girl: mudou quem faz. A ação e a maçã continuam.', ''),
    m6mcq('The woman holds a glass. → The woman holds a book. O que mudou?', {}, 'Só o elemento envolvido', ['Quem realiza a ação', 'A ação', 'Tudo mudou'], 'Trocamos a glass por a book. Quem segura (a mulher) e a ação (holds) são os mesmos.', ''),
    m6match('Desmonte a frase e ligue cada parte ao significado.', { frase: 'The man reads a book.' }, [['The man', 'O homem'], ['reads', 'lê'], ['a book', 'um livro']], 'Mesmo molde: quem + ação + o quê.', ''),
  ],
};

MMJ6_JOGOS['1.3'] = {
  etapa: 1, num: '1.3', nome: 'Detetive de mensagens', imagem: false, hab: 'frase',
  desc: 'Confira se você entendeu o que a mensagem diz, e o que ela não diz.',
  ficha: m6ficha(
    'Interpretar uma mensagem sem traduzir palavra por palavra.',
    'Frases simples com sujeito, ação e objeto.',
    'Vocabulário de pessoas, ações e objetos das fases anteriores.',
    'Frases com a tradução que preserva o significado.',
    'Escolher o que a mensagem informa; comparar frases.',
    'Achar a interpretação incorreta, a palavra que mudou e o que a frase não informa.',
    'Frases novas, sem o apoio da tradução.'),
  licao: [
    m6ls('Entenda a mensagem inteira', [
      { en: 'The girl drinks water.', pt: 'A menina bebe água.' },
      { en: 'The boy eats bread.', pt: 'O menino come pão.' },
      { en: 'The girl holds an apple.', pt: 'A menina segura uma maçã.' },
      { en: 'The man reads a book.', pt: 'O homem lê um livro.' },
    ], 'Uma frase informa QUEM faz, O QUE faz e (às vezes) COM O QUÊ. O que ela não diz, não podemos supor: "The man reads a book" não diz onde ele está.'),
    m6ls('Frases parecidas, informações diferentes', [
      { en: 'The woman drinks coffee.', pt: 'A mulher bebe café.' },
      { en: 'The woman drinks milk.', pt: 'A mulher bebe leite.' },
      { en: 'The boy sits near the window.', pt: 'O menino senta perto da janela.' },
      { en: 'The boy sits near the door.', pt: 'O menino senta perto da porta.' },
    ], 'Uma só palavra pode mudar a informação.'),
  ],
  rodadas: [
    m6mcq('O que a mensagem informa?', { frase: 'The girl drinks water.' }, 'A menina está bebendo água.', ['O menino está comendo pão.', 'A menina está segurando uma maçã.'], 'The girl drinks water = a menina bebe água.', 'Menina + beber + água.'),
    m6mcq('Qual tradução preserva o significado?', { frase: 'The man reads a book.' }, 'O homem lê um livro.', ['O livro lê o homem.', 'O homem compra um livro.', 'A mulher lê um livro.'], 'Quem lê é o homem (The man) e o que ele lê é o livro (a book).', 'Cuidado com quem faz a ação.'),
    m6mcq('Qual interpretação está INCORRETA?', { frase: 'The boy eats bread.' }, 'A menina está comendo pão.', ['O menino está comendo pão.', 'O pão é o que o menino come.'], 'A frase fala de The boy (menino), não de uma menina.', 'Procure a que não combina.'),
    m6mcq('Qual palavra mudou a informação?', { frase: 'A: The woman drinks coffee.   B: The woman drinks milk.' }, 'coffee → milk', ['woman', 'drinks', 'Nada mudou'], 'Só o que ela bebe mudou: coffee virou milk.', 'Compare as duas frases.'),
    m6mcq('As duas frases dizem a mesma coisa?', { frase: 'A: The boy sits near the window.   B: The boy sits near the door.' }, 'Não: muda o lugar (window / door)', ['Sim, são iguais', 'Não: muda quem senta', 'Não: muda a ação'], 'Window = janela; door = porta. Quem senta e a ação são iguais, o lugar muda.', ''),
    m6multi('Marque o que a mensagem INFORMA.', { frase: 'The girl drinks water.' }, ['Quem bebe: a menina', 'O que ela bebe: água'], ['Onde ela está', 'Quando isso acontece'], 'A frase informa quem e o que bebe. Não diz onde nem quando.', ''),
    m6mcq('O que a mensagem NÃO informa?', { frase: 'The man reads a book.' }, 'Onde o homem está', ['Quem lê', 'O que ele lê'], 'A frase diz quem (the man) e o que (a book), mas não diz onde.', ''),
    m6mcq('Qual frase diz "A mulher segura um copo."?', {}, 'The woman holds a glass.', ['The woman has a book.', 'The girl holds a glass.', 'The man holds a glass.'], 'Woman = mulher; holds = segura; glass = copo.', ''),
  ],
};

MMJ6_JOGOS['1.4'] = {
  etapa: 1, num: '1.4', nome: 'Caçador de informações', imagem: false, hab: 'pergunta',
  desc: 'Leia uma pequena descrição e encontre a informação que a pergunta pede.',
  ficha: m6ficha(
    'Perguntas com Who, What e Where e respostas curtas (She is near the supermarket).',
    'Frases com lugar (in, on, near) e características simples.',
    'near, in, on; big, small, red, blue.',
    'Pergunta e resposta lado a lado; a construção de Where is...?',
    'Achar pessoa, objeto, característica e lugar com a tradução à vista.',
    'Responder em inglês e achar duas informações numa mesma mensagem.',
    'Descrições novas com as mesmas perguntas.'),
  licao: [
    m6ls('Where? = Onde?', [
      { en: 'The woman is near the supermarket.', pt: 'A mulher está perto do supermercado.' },
      { en: 'Where is the woman?', pt: 'Onde está a mulher?' },
      { en: 'She is near the supermarket.', pt: 'Ela está perto do supermercado.' },
    ], 'Where is ...? pergunta o LUGAR. Na resposta trocamos The woman por She. Lugares: near (perto de), in (em/dentro de), on (sobre).'),
    m6ls('Who? e What?', [
      { en: 'Who is in the garden?', pt: 'Quem está no jardim?' },
      { en: 'The boy is in the garden.', pt: 'O menino está no jardim.' },
      { en: 'What does the girl drink?', pt: 'O que a menina bebe?' },
      { en: 'She drinks water.', pt: 'Ela bebe água.' },
    ], 'Who = quem; What = o quê. Em "What does the girl drink?", o verbo volta sem -s (drink).'),
    m6ls('Características', [
      { en: 'The big red ball is on the table.', pt: 'A bola grande e vermelha está sobre a mesa.' },
      { en: 'big / small', pt: 'grande / pequeno' },
      { en: 'red / blue', pt: 'vermelho / azul' },
    ], ''),
  ],
  rodadas: [
    m6mcq('Quem está perto do supermercado?', { texto: 'The woman is near the supermarket. The boy is in the garden.' }, 'The woman', ['The boy', 'The girl', 'The man'], 'The woman is near the supermarket.', 'Near = perto de.'),
    m6mcq('Where is the boy?', { texto: 'The woman is near the supermarket. The boy is in the garden.' }, 'In the garden.', ['Near the supermarket.', 'On the table.', 'In the kitchen.'], 'The boy is in the garden = o menino está no jardim.', 'Where = onde.'),
    m6multi('Marque as 2 características da bola.', { texto: 'The big red ball is on the table. The small cup is under the chair.' }, ['big', 'red'], ['small', 'on the table'], 'A bola é big (grande) e red (vermelha). Small é do copo; on the table é lugar, não característica.', 'Características descrevem como é.'),
    m6mcq('Where is the woman? Escolha a resposta.', { texto: 'The woman is near the supermarket.', frase: 'Where is the woman?' }, 'She is near the supermarket.', ['She is in the garden.', 'He is near the supermarket.', 'The woman is the supermarket.'], 'She = ela (a mulher). Near the supermarket é o lugar.', 'She = ela.'),
    m6build('Responda: Where is the man?', { texto: 'The man is in the kitchen.', frase: 'Where is the man?' }, 'He is in the kitchen.', ['She', 'on'], 'A resposta troca The man por He e repete o lugar.', 'Ele está na cozinha.', ['The man is in the kitchen.']),
    m6multi('Marque as 2 informações que o texto dá.', { texto: 'The old man is in the park. He reads a book.' }, ['Onde: no parque', 'O que faz: lê um livro'], ['Quem: o menino', 'O que lê: um jornal'], 'O texto diz onde (in the park) e o que ele faz (reads a book).', ''),
    m6mcq('What does the girl drink?', { texto: 'The girl is in the kitchen. She drinks water.' }, 'Water.', ['Milk.', 'Coffee.', 'Juice.'], 'She drinks water: ela bebe água.', ''),
    m6mcq('Who is in the garden?', { texto: 'The woman is near the supermarket. The boy is in the garden.' }, 'The boy', ['The woman', 'The girl', 'The old man'], 'Who = quem. The boy is in the garden.', ''),
  ],
};

MMJ6_JOGOS['1.5'] = {
  etapa: 1, num: '1.5', nome: 'Corrija o significado', imagem: false, hab: 'frase',
  desc: 'A frase não combina com a situação. Ache a informação errada e reconstrua a mensagem.',
  ficha: m6ficha(
    'Comparar uma frase com uma situação e corrigir pessoa, ação, objeto ou característica.',
    'Estrutura da frase (jogo 1.2) e vocabulário das fases anteriores.',
    'eat, drink, read, make; hot, cold, big, small.',
    'A situação em português e a frase em inglês lado a lado.',
    'Tocar na palavra errada e escolher a correção.',
    'Duas informações erradas na mesma frase e reconstrução completa.',
    'Situações novas com os mesmos tipos de erro.'),
  licao: [
    m6ls('Compare a situação com a frase', [
      { en: 'Situação: um menino está comendo uma maçã.', pt: '' },
      { en: 'The boy drinks milk.', pt: 'Não combina: a ação e o objeto estão errados.' },
      { en: 'The boy eats an apple.', pt: 'Combina com a situação.' },
    ], 'Tipos de erro: pessoa errada, ação errada, objeto errado, característica incompatível e duas informações contraditórias. O trabalho é achar a parte que não combina.'),
  ],
  rodadas: [
    m6fix('Situação: um menino está comendo uma maçã. Toque na palavra ERRADA da frase.', { sit: 'Um menino está comendo uma maçã.' }, 'The boy drinks an apple.', 'drinks', 'eats', ['reads', 'holds'], 'Ação errada: ele come (eats), não bebe (drinks).', 'Ação incorreta.'),
    m6fix('Situação: uma menina bebe água. Toque na palavra ERRADA.', { sit: 'Uma menina bebe água.' }, 'The boy drinks water.', 'boy', 'girl', ['woman', 'man'], 'Pessoa errada: quem bebe é a menina (girl).', 'Pessoa incorreta.'),
    m6fix('Situação: um homem lê um livro. Toque na palavra ERRADA.', { sit: 'Um homem lê um livro.' }, 'The man reads a glass.', 'glass', 'book', ['apple', 'bread'], 'Objeto errado: ele lê um livro (book).', 'Objeto incorreto.'),
    m6fix('Situação: uma mulher faz café. Toque na palavra ERRADA.', { sit: 'Uma mulher faz café.' }, 'The woman drinks coffee.', 'drinks', 'makes', ['eats', 'sits'], 'Ação errada: na situação ela faz (makes) o café.', 'Ação incorreta.'),
    m6fix('Situação: uma bola grande e vermelha. Toque na palavra ERRADA.', { sit: 'Uma bola grande e vermelha.' }, 'The ball is small and red.', 'small', 'big', ['blue', 'old'], 'Característica incompatível: a bola é grande (big).', 'Característica incompatível.'),
    m6fix('Situação: o café está quente. Toque na palavra ERRADA.', { sit: 'O café está quente.' }, 'The coffee is cold.', 'cold', 'hot', ['big', 'blue'], 'Característica incompatível: quente = hot; cold = frio.', 'Característica incompatível.'),
    m6multi('Situação: um menino está comendo uma maçã. Marque as 2 partes erradas.', { sit: 'Um menino está comendo uma maçã.', frase: 'The boy drinks milk.' }, ['drinks', 'milk'], ['The boy'], 'Duas informações contraditórias: a ação (drinks) e o objeto (milk). Quem faz (The boy) está certo.', 'A pessoa está certa.'),
    m6build('Agora reconstrua a mensagem correta: "O menino come uma maçã."', { sit: 'Um menino está comendo uma maçã.' }, 'The boy eats an apple.', ['drinks', 'milk'], 'The boy + eats + an apple.', 'O menino come uma maçã.'),
  ],
};

// ───────────────────────── ETAPA 02 ─────────────────────────

MMJ6_JOGOS['2.1'] = {
  etapa: 2, num: '2.1', nome: 'Construa a rotina', imagem: false, hab: 'frase',
  desc: 'Acompanhe o dia de uma pessoa e aprenda a falar de hábitos (Simple Present).',
  ficha: m6ficha(
    'Simple Present: hábitos e rotinas; a diferença entre I work e He works.',
    'Ações e vocabulário de comidas e objetos.',
    'eat, drink, work, go; coffee, breakfast, office, home.',
    'A rotina do Tom, frase a frase, com os verbos ensinados.',
    'Pôr a rotina em ordem; completar com o verbo.',
    'Dizer quem faz cada coisa; comparar I eat e She eats; montar a frase sozinho.',
    'Outras pessoas e outros hábitos.'),
  licao: [
    m6ls('A rotina do Tom', [
      { en: 'He wakes up at seven.', pt: 'Ele acorda às sete.' },
      { en: 'He eats breakfast.', pt: 'Ele toma o café da manhã.' },
      { en: 'He works in an office.', pt: 'Ele trabalha num escritório.' },
      { en: 'He drinks coffee.', pt: 'Ele bebe café.' },
      { en: 'He goes home.', pt: 'Ele vai para casa.' },
    ], 'Simple Present fala de hábitos: o que a pessoa faz sempre. Palavras novas: wake up (acordar), breakfast (café da manhã), office (escritório), go (ir), home (casa).'),
    m6ls('I work × He works', [
      { en: 'I work in an office.', pt: 'Eu trabalho num escritório.' },
      { en: 'He works in an office.', pt: 'Ele trabalha num escritório.' },
      { en: 'I eat breakfast.', pt: 'Eu tomo o café da manhã.' },
      { en: 'She eats breakfast.', pt: 'Ela toma o café da manhã.' },
    ], 'Com I (eu) o verbo fica simples: I work, I eat. Com he / she (ele / ela) acrescentamos -s: he works, she eats. Casos especiais: go → goes, watch → watches.'),
  ],
  rodadas: [
    m6order('Ponha a rotina do Tom em ordem: acorda, toma café da manhã, trabalha, bebe um café, volta para casa.', {}, ['He wakes up at seven.', 'He eats breakfast.', 'He works in an office.', 'He drinks coffee.', 'He goes home.'], 'Wake up → breakfast → work → coffee → home.', 'Tom acorda, come, trabalha, bebe café e vai para casa.'),
    m6mcq('Qual frase descreve um hábito (algo que se faz sempre)?', {}, 'He drinks coffee every morning.', ['He has a blue coffee cup.', 'The coffee is hot.'], 'Every morning = toda manhã: é um hábito. As outras descrevem um objeto e um estado.', 'Every = todo/toda.'),
    m6mcq('Complete: He ___ coffee.', {}, 'drinks', ['drink', 'drinking', 'drinked'], 'Com He o verbo ganha -s: drinks.', 'He → -s.'),
    m6mcq('Complete: I ___ in an office.', {}, 'work', ['works', 'working', 'worked'], 'Com I o verbo fica simples: I work.', 'I → sem -s.'),
    m6mcq('Quem trabalha num escritório?', { texto: 'Tom wakes up at seven. He eats breakfast. He works in an office.' }, 'Tom', ['O escritório', 'O café da manhã', 'Ninguém'], 'He works in an office: He = Tom.', ''),
    m6mcq('Qual frase está correta?', {}, 'She eats breakfast.', ['She eat breakfast.', 'She eating breakfast.', 'She eated breakfast.'], 'She pede -s: eats.', ''),
    m6build('Monte: "Ele acorda às sete."', {}, 'He wakes up at seven.', ['wake', 'eight'], 'He + wakes up + at seven.', 'Ele acorda às sete.'),
    m6multi('Marque as frases corretas.', {}, ['I work.', 'She works.'], ['He work.', 'She eat breakfast.'], 'I work e She works estão certas. Com He/She o verbo precisa do -s.', ''),
  ],
};

MMJ6_JOGOS['2.2'] = {
  etapa: 2, num: '2.2', nome: 'Ontem, hoje e amanhã', imagem: false, hab: 'frase',
  desc: 'Descubra quando as coisas acontecem: presente, passado e as palavras de tempo.',
  ficha: m6ficha(
    'Today, yesterday, tomorrow; Simple Past com verbos regulares e alguns irregulares.',
    'Simple Present (jogo 2.1).',
    'visit, play, walk, watch, go, eat.',
    'Palavras de tempo; presente × passado; um verbo irregular por vez.',
    'Reconhecer presente e passado; completar verbos regulares.',
    'Irregulares praticados um a um antes de aparecerem juntos; interpretar mensagens sobre o que já aconteceu.',
    'Frases novas com o mesmo contraste.'),
  licao: [
    m6ls('Today, yesterday, tomorrow', [
      { en: 'today', pt: 'hoje' }, { en: 'yesterday', pt: 'ontem' }, { en: 'tomorrow', pt: 'amanhã' },
    ], ''),
    m6ls('Presente × passado', [
      { en: 'She visits her friend.', pt: 'Ela visita a amiga. (hábito / presente)' },
      { en: 'She visited her friend yesterday.', pt: 'Ela visitou a amiga ontem. (passado)' },
    ], 'Visited indica uma ação passada. Nos verbos regulares, o passado termina em -ed.'),
    m6ls('Verbos regulares: -ed', [
      { en: 'visit → visited', pt: 'visitar → visitou' }, { en: 'play → played', pt: 'jogar → jogou' },
      { en: 'walk → walked', pt: 'andar → andou' }, { en: 'watch → watched', pt: 'assistir → assistiu' },
    ], ''),
    m6ls('Irregular nº 1: go → went', [
      { en: 'I go to school.', pt: 'Eu vou à escola.' },
      { en: 'Yesterday I went to school.', pt: 'Ontem eu fui à escola.' },
    ], 'Went não segue a regra do -ed. Precisa ser memorizado.'),
    m6ls('Irregular nº 2: eat → ate', [
      { en: 'She eats bread.', pt: 'Ela come pão.' },
      { en: 'Yesterday she ate bread.', pt: 'Ontem ela comeu pão.' },
    ], 'Ate também é irregular.'),
  ],
  rodadas: [
    m6match('Ligue a palavra de tempo ao significado.', {}, [['today', 'hoje'], ['yesterday', 'ontem'], ['tomorrow', 'amanhã']], 'Today = hoje; yesterday = ontem; tomorrow = amanhã.', ''),
    m6mcq('Quando acontece?', { frase: 'She visits her friend.' }, 'É um hábito / presente', ['Já aconteceu (passado)', 'Vai acontecer amanhã'], 'Visits (sem -ed) está no presente.', 'Sem -ed = presente.'),
    m6mcq('Quando acontece?', { frase: 'She visited her friend yesterday.' }, 'Já aconteceu (passado)', ['É um hábito / presente', 'Vai acontecer amanhã'], 'Visited + yesterday = passado.', '-ed + yesterday.'),
    m6mcq('Complete: Yesterday he ___ football.', {}, 'played', ['plays', 'play', 'playing'], 'Yesterday pede o passado: played.', 'Yesterday = ontem.'),
    m6match('Ligue o presente ao passado.', {}, [['visit', 'visited'], ['walk', 'walked'], ['watch', 'watched']], 'Verbos regulares ganham -ed.', ''),
    m6mcq('Tom walked to school. Qual situação combina?', {}, 'Isso aconteceu ontem', ['Isso acontece todo dia', 'Isso vai acontecer amanhã'], 'Walked está no passado.', ''),
    m6mcq('Complete: Yesterday I ___ to school.', {}, 'went', ['goed', 'go', 'goes'], 'Go é irregular: o passado é went.', 'Go → went.'),
    m6mcq('Complete: Yesterday she ___ bread.', {}, 'ate', ['eated', 'eats', 'eat'], 'Eat é irregular: o passado é ate.', 'Eat → ate.'),
    m6mcq('O que aconteceu antes de hoje?', { texto: 'Yesterday Ana visited her friend. They watched a film.' }, 'Ana visitou a amiga e elas assistiram a um filme', ['Ana vai visitar a amiga amanhã', 'Ana visita a amiga todo dia'], 'Visited e watched estão no passado; yesterday = ontem.', ''),
  ],
};

MMJ6_JOGOS['2.3'] = {
  etapa: 2, num: '2.3', nome: 'Laboratório de transformações', imagem: false, hab: 'frase',
  desc: 'Receba uma frase e uma nova informação e transforme a mensagem.',
  ficha: m6ficha(
    'Transformar frases do presente para o passado; negativa (didn\'t) e interrogativa (Did...?).',
    'Simple Present e Simple Past (jogos 2.1 e 2.2).',
    'play → played; drink → drank; visit → visited.',
    'Exemplos de transformação; negativa e interrogativa ensinadas numa tela separada.',
    'Escolher a forma verbal; substituir palavras.',
    'Montar frases completas; negativa e interrogativa só depois de ensinadas.',
    'Outros verbos nas mesmas transformações.'),
  licao: [
    m6ls('Presente → passado', [
      { en: 'He plays football. + ontem → He played football yesterday.', pt: 'Ele joga futebol. → Ele jogou futebol ontem.' },
      { en: 'She drinks milk. + ontem → She drank milk yesterday.', pt: 'Ela bebe leite. → Ela bebeu leite ontem.' },
    ], 'O -s do presente desaparece no passado: played, drank (não existe "playeds").'),
    m6ls('Negativa e interrogativa (passado)', [
      { en: "He didn't play football.", pt: 'Ele não jogou futebol.' },
      { en: 'Did he play football?', pt: 'Ele jogou futebol?' },
    ], 'Com didn\'t e did, o verbo volta para a forma simples: play (não played).'),
  ],
  rodadas: [
    m6mcq('Frase: "He plays football." Nova informação: ontem.', {}, 'He played football yesterday.', ['He plays football yesterday.', 'He playeds football yesterday.', 'He play football yesterday.'], 'Ontem pede o passado: played.', 'Presente → passado.'),
    m6mcq('Frase: "She drinks milk." Nova informação: ontem.', {}, 'She drank milk yesterday.', ['She drinks milk yesterday.', 'She drinked milk yesterday.', 'She drink milk yesterday.'], 'Drink é irregular: drank.', ''),
    m6build('Transforme para ontem: "She visits her friend."', {}, 'She visited her friend yesterday.', ['visits', 'tomorrow'], 'Visits → visited, e acrescentamos yesterday.', 'Ela visitou a amiga ontem.'),
    m6mcq('Troque "He" por "She". Qual fica certa?', { frase: 'He played football yesterday.' }, 'She played football yesterday.', ['She plays football yesterday.', 'She playeds football yesterday.'], 'No passado o verbo não muda com he/she.', ''),
    m6mcq('"She watches TV." + ontem. O que precisa mudar?', {}, 'O verbo (watches → watched) e acrescentar yesterday', ['O sujeito', 'O objeto (TV)', 'Nada'], 'Só o verbo e a palavra de tempo mudam.', ''),
    m6fix('Corrija o verbo da frase.', {}, 'He plays football yesterday.', 'plays', 'played', ['play', 'playing'], 'Yesterday pede o passado: played.', ''),
    m6mcq('Como dizer que ele NÃO jogou?', { frase: 'He played football.' }, "He didn't play football.", ["He didn't played football.", 'He not played football.', 'He no play football.'], "Didn't + verbo simples: didn't play.", 'Negativa.'),
    m6mcq('Qual é a pergunta correta?', { frase: 'He played football.' }, 'Did he play football?', ['Did he played football?', 'Did he plays football?', 'Does he played football?'], 'Did + sujeito + verbo simples.', 'Interrogativa.'),
  ],
};

MMJ6_JOGOS['2.4'] = {
  etapa: 2, num: '2.4', nome: 'Relógio das mensagens', imagem: false, hab: 'pergunta',
  desc: 'Leia horários no relógio e relacione cada hora a uma rotina.',
  ficha: m6ficha(
    'Horas (o\'clock, thirty), partes do dia e a pergunta What time...?',
    'Simple Present (rotina).',
    'wake up, eat breakfast, work, go home.',
    'Horários no relógio com a frase falada; partes do dia.',
    'Ler o relógio e relacionar relógio e frase.',
    'Responder perguntas sobre horário e completar uma rotina.',
    'Half past seven como outro modo de dizer seven thirty.'),
  licao: [
    m6ls('Horas redondas e meias horas', [
      { en: "Seven o'clock.", pt: 'Sete horas.', clock: '7:00' },
      { en: 'Seven thirty.', pt: 'Sete e meia.', clock: '7:30' },
      { en: "Eight o'clock.", pt: 'Oito horas.', clock: '8:00' },
    ], ''),
    m6ls('Partes do dia', [
      { en: 'in the morning', pt: 'de manhã' }, { en: 'in the afternoon', pt: 'à tarde' }, { en: 'at night', pt: 'à noite' },
    ], 'Atenção: dizemos in the morning, in the afternoon, mas at night.'),
    m6ls('Pergunta e resposta', [
      { en: 'What time does she wake up?', pt: 'A que horas ela acorda?' },
      { en: 'She wakes up at seven thirty.', pt: 'Ela acorda às sete e meia.' },
    ], ''),
    m6ls('Mais adiante: half past', [
      { en: 'half past seven', pt: 'sete e meia (outro jeito de dizer seven thirty)' },
    ], 'Half past = meia hora depois. Seven thirty e half past seven são a mesma hora.'),
  ],
  rodadas: [
    m6mcq('Que horas são?', { relogio: '7:00' }, "Seven o'clock.", ["Eight o'clock.", 'Seven thirty.', "Six o'clock."], 'O ponteiro grande no 12: hora redonda. O pequeno no 7.', ''),
    m6mcq('Que horas são?', { relogio: '7:30' }, 'Seven thirty.', ["Seven o'clock.", 'Eight thirty.', 'Six thirty.'], 'O ponteiro grande no 6 = trinta (thirty).', ''),
    m6match('Ligue cada relógio à frase.', {}, [[{ clock: '8:00' }, "It's eight o'clock."], [{ clock: '7:30' }, "It's seven thirty."], [{ clock: '7:00' }, "It's seven o'clock."]], 'Relógio e hora falada.', ''),
    m6mcq('Encontre o horário mencionado.', { texto: 'She wakes up at seven thirty.' }, 'Seven thirty.', ["Seven o'clock.", "Eight o'clock.", 'Night.'], 'At seven thirty = às sete e meia.', ''),
    m6mcq('What time does she wake up?', { texto: 'She wakes up at seven thirty.' }, 'She wakes up at seven thirty.', ["She wakes up at seven o'clock.", 'She wakes up at eight thirty.', 'She goes home at seven thirty.'], 'A pergunta pede a hora em que ela acorda.', ''),
    m6order('Complete a rotina: ponha as frases na ordem do dia.', {}, ['He wakes up at seven.', 'He eats breakfast at seven thirty.', 'He works at eight.', 'He goes home at night.'], 'Das 7:00 até a noite.', ''),
    m6mcq('Complete: She sleeps ___.', {}, 'at night', ['in the morning', 'in the afternoon', 'at the night'], 'Com a noite dizemos at night.', ''),
    m6build('Monte: "Ele trabalha às oito."', {}, "He works at eight o'clock.", ['seven', 'work'], 'He works + at eight o\'clock.', 'Ele trabalha às oito.', ['He works at eight.']),
    m6mcq('Half past seven é o mesmo que:', {}, 'Seven thirty.', ["Seven o'clock.", 'Eight thirty.', "Eight o'clock."], 'Half past seven = sete e meia.', ''),
  ],
};

MMJ6_JOGOS['2.5'] = {
  etapa: 2, num: '2.5', nome: 'Reconstrua o acontecimento', imagem: true, hab: 'frase',
  desc: 'Uma história em 4 quadros embaralhados: organize, relacione as frases e conte de novo.',
  ficha: m6ficha(
    'Sequência de acontecimentos, verbos no passado e pequenas narrativas.',
    'Simple Past (jogos 2.2 e 2.3).',
    'left, started, forgot, helped; went, made, put, ate.',
    'Os 4 quadros na ordem certa com a frase de cada um; verbos irregulares um a um.',
    'Organizar os quadros; relacionar frase e quadro; completar verbos.',
    'Segunda história; reconstruir com as próprias palavras.',
    'História nova (o bolo) com o mesmo molde.'),
  licao: [
    m6ls('História 1 · O guarda-chuva esquecido', [
      { en: 'He left home.', pt: 'Ele saiu de casa. (leave → left)', q: ['HIST01', 0] },
      { en: 'It started to rain.', pt: 'Começou a chover.', q: ['HIST01', 1] },
      { en: 'He forgot his umbrella.', pt: 'Ele esqueceu o guarda-chuva. (forget → forgot)', q: ['HIST01', 2] },
      { en: 'His friend helped him.', pt: 'O amigo o ajudou.', q: ['HIST01', 3] },
    ], 'Left e forgot são irregulares. Started e helped seguem a regra do -ed.', { hist: 'HIST01' }),
    m6ls('História 2 · O bolo da menina', [
      { en: 'She went to the kitchen.', pt: 'Ela foi para a cozinha.', q: ['HIST02', 0] },
      { en: 'She made a cake.', pt: 'Ela fez um bolo. (make → made)', q: ['HIST02', 1] },
      { en: 'She put the cake on the table.', pt: 'Ela pôs o bolo na mesa. (put → put, não muda)', q: ['HIST02', 2] },
      { en: 'The family ate the cake.', pt: 'A família comeu o bolo.', q: ['HIST02', 3] },
    ], 'Went, made e ate são irregulares; put não muda.', { hist: 'HIST02' }),
  ],
  rodadas: [
    m6order('Organize os quadros na ordem em que o fato aconteceu.', { quadros: 'HIST01' }, [{ q: ['HIST01', 0] }, { q: ['HIST01', 1] }, { q: ['HIST01', 2] }, { q: ['HIST01', 3] }], 'Sai de casa → chove → esquece o guarda-chuva → o amigo ajuda.', 'Toque nas letras na ordem certa.'),
    m6match('Ligue cada frase ao quadro.', { quadros: 'HIST01' }, [['He left home.', { q: ['HIST01', 0] }], ['It started to rain.', { q: ['HIST01', 1] }], ['He forgot his umbrella.', { q: ['HIST01', 2] }], ['His friend helped him.', { q: ['HIST01', 3] }]], 'Cada frase conta um quadro.', ''),
    m6mcq('Complete: He ___ his umbrella.', { quadros: 'HIST01' }, 'forgot', ['forget', 'forgeted', 'forgots'], 'Forget é irregular: forgot.', 'Forget → forgot.'),
    m6mcq('Complete: His friend ___ him.', { quadros: 'HIST01' }, 'helped', ['help', 'helps', 'helping'], 'Help segue a regra: helped.', ''),
    m6build('Monte: "Ele saiu de casa."', {}, 'He left home.', ['leave', 'umbrella'], 'Left é o passado de leave.', 'Ele saiu de casa.'),
    m6order('História 2: organize os quadros.', { quadros: 'HIST02' }, [{ q: ['HIST02', 0] }, { q: ['HIST02', 1] }, { q: ['HIST02', 2] }, { q: ['HIST02', 3] }], 'Entra na cozinha → faz o bolo → põe na mesa → a família come.', ''),
    m6order('Agora ordene as frases da história 2.', { quadros: 'HIST02' }, ['She went to the kitchen.', 'She made a cake.', 'She put the cake on the table.', 'The family ate the cake.'], 'A mesma ordem dos quadros.', ''),
    m6livre('Conte a história 1 com as suas palavras, em inglês (use pelo menos 3 das 4 ideias).', { quadros: 'HIST01' }, [['left', 'leave', 'home'], ['rain'], ['umbrella'], ['friend', 'help']], 3, 'He left home. It started to rain. He forgot his umbrella. His friend helped him.', 'Vale usar as suas palavras. O jogo procura as ideias: sair de casa, chuva, guarda-chuva e amigo.', ''),
  ],
};

// ───────────────────────── ETAPA 03 ─────────────────────────

MMJ6_JOGOS['3.1'] = {
  etapa: 3, num: '3.1', nome: 'Descubra o que dizer', imagem: false, hab: 'assoc',
  desc: 'Situações sociais e a expressão certa para cada uma.',
  ficha: m6ficha(
    'Expressões sociais básicas: cumprimentar, perguntar como alguém está, responder, perguntar o nome, apresentar-se, despedir-se.',
    'Frases com be (I\'m, My name is).',
    'Nomes e pessoas das fases anteriores.',
    'Tabela situação × expressão.',
    'Ligar expressão e situação; escolher a resposta adequada.',
    'Completar interações curtas e montar a expressão.',
    'Diálogos completos no jogo 3.2.'),
  licao: [
    m6ls('Situação → expressão', [
      { en: 'Hello!', pt: 'Cumprimentar' }, { en: 'How are you?', pt: 'Perguntar como alguém está' },
      { en: "I'm fine.", pt: 'Responder' }, { en: "What's your name?", pt: 'Perguntar o nome' },
      { en: 'My name is Ana.', pt: 'Apresentar-se' }, { en: 'Goodbye!', pt: 'Despedir-se' },
    ], "I'm = I am (eu estou/sou). What's = What is."),
  ],
  rodadas: [
    m6match('Ligue a situação à expressão.', {}, [['Cumprimentar', 'Hello!'], ['Perguntar como alguém está', 'How are you?'], ['Perguntar o nome', "What's your name?"], ['Apresentar-se', 'My name is Ana.'], ['Despedir-se', 'Goodbye!']], 'Cada situação tem a sua expressão.', ''),
    m6mcq('O que significa "How are you?"', {}, 'Como você está?', ['Qual é o seu nome?', 'Onde você mora?', 'Até logo!'], 'How are you? = Como você está?', ''),
    m6mcq('Quando usamos "Goodbye!"?', {}, 'Ao se despedir', ['Ao conhecer alguém', 'Ao perguntar o nome', 'Ao responder "como você está"'], 'Goodbye = tchau / adeus.', ''),
    m6mcq('Escolha a resposta adequada.', { dialogo: [{ q: 'A', t: 'How are you?' }, { q: 'B', gap: true }] }, "I'm fine.", ['Goodbye!', 'My name is Ana.', "What's your name?"], "How are you? pede uma resposta sobre como a pessoa está: I'm fine.", ''),
    m6mcq('Escolha a resposta adequada.', { dialogo: [{ q: 'A', t: "What's your name?" }, { q: 'B', gap: true }] }, 'My name is Ana.', ["I'm fine.", 'Goodbye!', 'How are you?'], 'A pergunta pede o nome.', ''),
    m6mcq('Escolha a resposta adequada.', { dialogo: [{ q: 'A', t: 'Hello!' }, { q: 'B', gap: true }] }, 'Hello!', ['Goodbye!', "I'm fine.", "What's your name?"], 'Cumprimento se responde com cumprimento.', ''),
    m6mcq('Qual expressão você usa para se apresentar?', {}, 'My name is Ana.', ["What's your name?", 'How are you?', 'Goodbye!'], 'My name is... diz o SEU nome.', ''),
    m6build('Monte a expressão: "Meu nome é Ana."', {}, 'My name is Ana.', ['your', 'am'], 'My name is + nome.', 'Meu nome é Ana.'),
  ],
};

MMJ6_JOGOS['3.2'] = {
  etapa: 3, num: '3.2', nome: 'Monte o diálogo', imagem: false, hab: 'pergunta',
  desc: 'Um diálogo com lacunas: complete, relacione pergunta e resposta e ponha as falas em ordem.',
  ficha: m6ficha(
    'Respostas coerentes; Where do you live?, Do you like...?, What did you do yesterday?',
    'Expressões do jogo 3.1 e Simple Past (Etapa 2).',
    'Hello, How are you, My name is, I live in.',
    'Diálogo completo antes das lacunas; cada conjunto de perguntas com a sua tela.',
    'Completar uma resposta; relacionar pergunta e resposta.',
    'Organizar falas embaralhadas; diferentes respostas possíveis.',
    'Diálogos novos com as mesmas perguntas.'),
  licao: [
    m6ls('Diálogo completo', [
      { en: 'A: Hello!', pt: 'A: Olá!' }, { en: "B: Hello! What's your name?", pt: 'B: Olá! Qual é o seu nome?' },
      { en: 'A: My name is Ana.', pt: 'A: Meu nome é Ana.' },
    ], 'Em um diálogo cada fala responde à anterior.'),
    m6ls('Onde você mora?', [
      { en: 'Where do you live?', pt: 'Onde você mora?' }, { en: 'I live in Rio.', pt: 'Eu moro no Rio.' },
    ], ''),
    m6ls('Você gosta de...?', [
      { en: 'Do you like coffee?', pt: 'Você gosta de café?' },
      { en: "Yes, I do.", pt: 'Sim, gosto.' }, { en: "No, I don't.", pt: 'Não, não gosto.' },
    ], 'Duas respostas são possíveis: as duas estão certas.'),
    m6ls('O que você fez ontem?', [
      { en: 'What did you do yesterday?', pt: 'O que você fez ontem?' }, { en: 'I watched TV.', pt: 'Eu assisti à TV.' },
    ], 'A resposta usa o passado (watched).'),
  ],
  rodadas: [
    m6mcq('Complete o diálogo.', { dialogo: [{ q: 'A', t: 'Hello!' }, { q: 'B', gap: true }, { q: 'A', t: "What's your name?" }] }, 'Hello!', ['Goodbye!', 'I live in Rio.', 'Yes, I do.'], 'A fala B responde ao cumprimento.', ''),
    m6mcq('Complete o diálogo.', { dialogo: [{ q: 'A', t: 'Hello!' }, { q: 'B', t: "Hello! What's your name?" }, { q: 'A', gap: true }] }, 'My name is Ana.', ["I'm fine.", 'I live in Rio.', 'Goodbye!'], 'A pergunta anterior foi o nome.', ''),
    m6mcq('Quem pergunta o nome?', { dialogo: [{ q: 'A', t: 'Hello!' }, { q: 'B', t: "Hello! What's your name?" }, { q: 'A', t: 'My name is Ana.' }] }, 'B', ['A'], 'A fala "What\'s your name?" é do B.', ''),
    m6match('Ligue a pergunta à resposta.', {}, [["What's your name?", 'My name is Ana.'], ['How are you?', "I'm fine."], ['Where do you live?', 'I live in Rio.']], 'Cada pergunta pede um tipo de resposta.', ''),
    m6order('Ponha as falas na ordem.', {}, ['Hello!', 'Hello! How are you?', "I'm fine. And you?", "I'm fine, too."], 'Cumprimento, pergunta, resposta e retorno.', 'A: Olá! B: Olá, como vai? A: Bem, e você? B: Bem também.'),
    m6multi('Do you like coffee? Marque as respostas possíveis.', {}, ['Yes, I do.', "No, I don't."], ['I live in Rio.', 'My name is Ana.'], 'As duas respostas sim/não funcionam. As outras respondem a outras perguntas.', ''),
    m6mcq('Where do you live?', {}, 'I live in Rio.', ["I'm fine.", 'Yes, I do.', 'My name is Ana.'], 'Where pede um lugar.', ''),
    m6mcq('What did you do yesterday?', {}, 'I watched TV.', ['I watch TV tomorrow.', 'I live in Rio.', 'Yes, I do.'], 'A pergunta está no passado e a resposta também (watched).', ''),
    m6build('Responda: "Eu assisti à TV."', {}, 'I watched TV.', ['watch', 'live'], 'I + watched + TV.', 'Eu assisti à TV.'),
  ],
};

MMJ6_JOGOS['3.3'] = {
  etapa: 3, num: '3.3', nome: 'Organize a tirinha', imagem: true, hab: 'conversa',
  desc: 'Quadrinhos embaralhados com balões de fala: reconstrua a sequência do diálogo.',
  ficha: m6ficha(
    'Compreender diálogos em sequência: quem fala, o que perguntou e qual resposta combina.',
    'Expressões do jogo 3.1 e perguntas do jogo 3.2.',
    'Hello, name, Where is..., Thank you, You\'re welcome.',
    'A tirinha completa com a tradução de cada fala.',
    'Organizar os quadrinhos com a tradução à vista.',
    'Sem tradução; achar fala fora de contexto e completar o último quadrinho.',
    'Uma segunda tirinha (no mercado).'),
  licao: [
    m6ls('Tirinha 1 · Conhecendo alguém', [
      { en: 'Hello!', pt: 'Olá! (Ana)', q: ['TIR01', 0] },
      { en: "Hello! What's your name?", pt: 'Olá! Qual é o seu nome? (Leo)', q: ['TIR01', 1] },
      { en: 'My name is Ana. And you?', pt: 'Meu nome é Ana. E você? (Ana)', q: ['TIR01', 2] },
      { en: "I'm Leo. Nice to meet you!", pt: 'Eu sou o Leo. Prazer em conhecê-la! (Leo)', q: ['TIR01', 3] },
    ], 'Nice to meet you = prazer em conhecer você. And you? = e você?', { hist: 'TIR01', ordem: true }),
    m6ls('Tirinha 2 · No mercado', [
      { en: 'Where is the milk?', pt: 'Onde está o leite? (Marta)', q: ['TIR02', 0] },
      { en: 'It is near the bread.', pt: 'Fica perto do pão. (Paulo)', q: ['TIR02', 1] },
      { en: 'Thank you!', pt: 'Obrigada! (Marta)', q: ['TIR02', 2] },
      { en: "You're welcome!", pt: 'De nada! (Paulo)', q: ['TIR02', 3] },
    ], 'Thank you = obrigado(a). You\'re welcome = de nada.', { hist: 'TIR02', ordem: true }),
  ],
  rodadas: [
    m6order('Organize os quadrinhos na ordem da conversa.', { quadros: 'TIR01', balao: true }, [{ q: ['TIR01', 0] }, { q: ['TIR01', 1] }, { q: ['TIR01', 2] }, { q: ['TIR01', 3] }], 'Cumprimento → pergunta do nome → resposta → despedida da apresentação.', 'Toque nas letras na ordem.'),
    m6mcq('Quem diz "My name is Ana. And you?"', { quadros: 'TIR01', balao: true }, 'Ana', ['Leo'], 'A Ana se apresenta e devolve a pergunta.', ''),
    m6mcq('O que o Leo perguntou?', { quadros: 'TIR01', balao: true }, 'Qual é o seu nome?', ['Como você está?', 'Onde você mora?'], '"What\'s your name?" = qual é o seu nome?', ''),
    m6mcq('Que resposta combina com "What\'s your name?"', { quadros: 'TIR01', balao: true }, 'My name is Ana.', ["I'm fine.", 'Thank you!', "You're welcome!"], 'Quem pergunta o nome recebe o nome.', ''),
    m6mcq('Qual fala NÃO combina com esta tirinha?', { quadros: 'TIR02', balao: true }, "My name is Ana.", ['Where is the milk?', 'It is near the bread.', 'Thank you!'], 'Na tirinha do mercado ninguém diz o nome.', ''),
    m6order('Organize a tirinha 2.', { quadros: 'TIR02', balao: true }, [{ q: ['TIR02', 0] }, { q: ['TIR02', 1] }, { q: ['TIR02', 2] }, { q: ['TIR02', 3] }], 'Pergunta → resposta → agradecimento → de nada.', ''),
    m6mcq('Qual fala deveria vir depois de "Thank you!"?', { quadros: 'TIR02', quadrosAte: 3, balao: true }, "You're welcome!", ['Where is the milk?', 'My name is Paulo.', 'Goodbye, Marta!'], 'Quem agradece ouve "You\'re welcome!".', ''),
    m6mcq('Que fala mostra que a Marta quer saber um lugar?', { quadros: 'TIR02', balao: true }, 'Where is the milk?', ['Thank you!', 'It is near the bread.'], 'Where = onde.', ''),
  ],
};

MMJ6_JOGOS['3.4'] = {
  etapa: 3, num: '3.4', nome: 'Qual é a intenção?', imagem: false, hab: 'pergunta',
  desc: 'Descubra o que a pessoa quer saber, e não apenas o que as palavras dizem.',
  ficha: m6ficha(
    'Intenção comunicativa: pedir o nome, um lugar, uma preferência, o horário.',
    'Perguntas dos jogos 3.1, 3.2 e 2.4.',
    'What\'s your name?, Where is..., Do you like..., What time is it?',
    'Cada pergunta ao lado da sua finalidade.',
    'Identificar a intenção da pergunta.',
    'Diferenciar perguntas parecidas e reconhecer resposta que não atende.',
    'Perguntas novas com as mesmas finalidades.'),
  licao: [
    m6ls('O que a pessoa quer saber?', [
      { en: "What's your name?", pt: 'Pedir o nome' }, { en: 'Where is the supermarket?', pt: 'Perguntar uma localização' },
      { en: 'Do you like coffee?', pt: 'Perguntar sobre uma preferência' }, { en: 'What time is it?', pt: 'Perguntar o horário' },
    ], 'Mesma palavra no começo (What) pode ter intenções diferentes. Observe o resto da pergunta.'),
  ],
  rodadas: [
    m6mcq('Qual é a intenção?', { frase: "What's your name?" }, 'Pedir o nome', ['Perguntar um lugar', 'Perguntar o horário'], 'Name = nome.', ''),
    m6mcq('Qual é a intenção?', { frase: 'Where is the supermarket?' }, 'Perguntar uma localização', ['Pedir o nome', 'Perguntar sobre uma preferência'], 'Where = onde.', ''),
    m6mcq('Qual é a intenção?', { frase: 'Do you like coffee?' }, 'Perguntar sobre uma preferência', ['Perguntar o horário', 'Pedir o nome'], 'Like = gostar.', ''),
    m6mcq('Qual é a intenção?', { frase: 'What time is it?' }, 'Perguntar o horário', ['Perguntar sobre uma preferência', 'Perguntar uma localização'], 'Time = hora.', ''),
    m6match('Agrupe cada pergunta pela finalidade.', {}, [["What's your name?", 'Pedir o nome'], ['Where is the bank?', 'Saber onde fica'], ['Do you like tea?', 'Saber uma preferência'], ['What time is it?', 'Saber as horas']], 'Cada pergunta tem uma finalidade.', ''),
    m6mcq('Que resposta combina com a pergunta?', { frase: 'Where is the supermarket?' }, 'It is near the bank.', ['My name is Ana.', "It's seven thirty.", 'Yes, I do.'], 'A pergunta pede um lugar.', ''),
    m6mcq('Qual das duas pergunta onde a pessoa MORA?', {}, 'Where do you live?', ['Where is the milk?', 'What time is it?'], 'Where do you live? = onde você mora?', ''),
    m6mcq('A resposta atende à pergunta?', { dialogo: [{ q: 'A', t: 'What time is it?' }, { q: 'B', t: 'My name is Ana.' }] }, 'Não: pediram o horário e a resposta deu um nome', ['Sim, atende', 'Sim, mas só em parte'], 'A pergunta é sobre horário; a resposta fala de nome.', ''),
  ],
};

MMJ6_JOGOS['3.5'] = {
  etapa: 3, num: '3.5', nome: 'Situações do cotidiano', imagem: false, hab: 'conversa',
  desc: 'Pequenas situações práticas: conhecer alguém, comprar, pedir informação, falar do dia.',
  ficha: m6ficha(
    'Comunicação aplicada: loja, localização de produtos, pedir informação, preferências, ontem.',
    'Jogos 3.1 a 3.4.',
    'Where is..., How much is it?, Do you like..., What did you do yesterday?',
    'Uma mini-aula para cada situação antes do desafio.',
    'Escolher a fala adequada ao contexto.',
    'Interpretar a resposta e localizar o produto.',
    'Mais situações no jogo 3.6.'),
  licao: [
    m6ls('Conhecer alguém', [
      { en: "Hello! I'm Leo.", pt: 'Olá! Eu sou o Leo.' }, { en: "Hello, Leo! I'm Ana.", pt: 'Olá, Leo! Eu sou a Ana.' },
    ], ''),
    m6ls('Na loja', [
      { en: 'How much is it?', pt: 'Quanto custa?' }, { en: 'It is five dollars.', pt: 'Custa cinco dólares.' },
    ], ''),
    m6ls('No supermercado', [
      { en: 'Where is the milk?', pt: 'Onde está o leite?' }, { en: 'It is near the bread.', pt: 'Fica perto do pão.' },
    ], 'Para achar o produto: ache primeiro o que a resposta cita (the bread) e procure ao lado.'),
    m6ls('Pedir informação, preferências e ontem', [
      { en: 'Excuse me, where is the bank?', pt: 'Com licença, onde fica o banco?' },
      { en: 'It is near the supermarket.', pt: 'Fica perto do supermercado.' },
      { en: 'Do you like tea?', pt: 'Você gosta de chá?' },
      { en: "No, I don't. I like coffee.", pt: 'Não. Eu gosto de café.' },
      { en: 'What did you do yesterday?', pt: 'O que você fez ontem?' },
      { en: 'I visited my friend.', pt: 'Eu visitei meu amigo.' },
    ], ''),
  ],
  rodadas: [
    m6mcq('Conhecendo alguém: escolha a fala.', { dialogo: [{ q: 'Leo', t: "Hello! I'm Leo." }, { q: 'Você', gap: true }] }, "Hello, Leo! I'm Ana.", ['Goodbye, Leo!', 'It is near the bread.', 'It is five dollars.'], 'Cumprimentamos e dizemos o nosso nome.', ''),
    m6mcq('Na loja: escolha a fala.', { dialogo: [{ q: 'Você', t: 'How much is it?' }, { q: 'Vendedor', gap: true }] }, 'It is five dollars.', ['It is near the bread.', 'I live in Rio.', "I'm fine."], 'How much pede o preço.', ''),
    m6mcq('Em qual prateleira você procura o leite?', { texto: 'Prateleira 1: the apples. Prateleira 2: the bread. Prateleira 3: the cheese.', dialogo: [{ q: 'Você', t: 'Where is the milk?' }, { q: 'Funcionário', t: 'It is near the bread.' }] }, 'Perto da prateleira do pão (a 2)', ['Perto das maçãs (a 1)', 'Perto do queijo (a 3)', 'Fora do supermercado'], 'A resposta cita the bread: o leite fica perto do pão.', ''),
    m6mcq('Pedindo informação: escolha a resposta.', { dialogo: [{ q: 'Você', t: 'Excuse me, where is the bank?' }, { q: 'Moça', gap: true }] }, 'It is near the supermarket.', ["I'm fine.", 'It is five dollars.', 'Yes, I do.'], 'Where pede um lugar.', ''),
    m6mcq('Preferências: escolha a resposta.', { dialogo: [{ q: 'A', t: 'Do you like tea?' }, { q: 'B', gap: true }] }, "No, I don't. I like coffee.", ['It is five dollars.', 'I live in Rio.', 'Goodbye!'], 'Do you like...? pede sim ou não.', ''),
    m6mcq('Falando do dia anterior: escolha a resposta.', { dialogo: [{ q: 'A', t: 'What did you do yesterday?' }, { q: 'B', gap: true }] }, 'I visited my friend.', ['I live in Rio.', 'Yes, I do.', 'It is five dollars.'], 'A pergunta está no passado.', ''),
    m6build('Monte: "Onde está o leite?"', {}, 'Where is the milk?', ['are', 'what'], 'Where + is + the milk.', 'Onde está o leite?'),
    m6mcq('O que significa "It is five dollars."?', {}, 'Custa cinco dólares.', ['Fica a cinco minutos.', 'Eu tenho cinco anos.'], 'Dollars = dólares: é um preço.', ''),
  ],
};

MMJ6_JOGOS['3.6'] = {
  etapa: 3, num: '3.6', nome: 'Minha vez de conversar', imagem: false, hab: 'conversa',
  desc: 'Desafio final: participe de uma conversa completa, com cada vez menos apoio.',
  ficha: m6ficha(
    'Conversa independente: cumprimentar, perguntar o nome, apresentar-se, responder e encerrar.',
    'Todos os jogos da Etapa 3 e o Simple Past da Etapa 2.',
    'Hello, name, How are you, Do you like, Where do you live, What did you do yesterday.',
    'Personagem apresentado, situação em português e expressões à mão.',
    'Escolher cada fala com a tradução à vista.',
    'Montar e escrever as falas sozinho; conversa sobre rotina e passado.',
    'Conversa sobre preferências, moradia e acontecimentos passados.'),
  licao: [
    m6ls('Conhecendo o Leo', [
      { en: 'Hello!', pt: 'Cumprimentar' }, { en: "What's your name?", pt: 'Perguntar o nome' },
      { en: 'My name is Ana.', pt: 'Apresentar-se' }, { en: "I'm fine, thank you.", pt: 'Responder como está' },
      { en: 'Yes, I do. / No, I don\'t.', pt: 'Responder sobre preferência' }, { en: 'Goodbye!', pt: 'Encerrar' },
    ], 'Você é a Ana e vai conhecer o Leo. No começo você tem apoio; depois ele diminui. Usamos só o que você já estudou.'),
  ],
  rodadas: [
    m6mcq('1) Cumprimente o Leo.', { sit: 'O Leo chega e olha para você sorrindo.' }, 'Hello!', ['Goodbye!', 'My name is Ana.', "I'm fine."], 'O primeiro passo é cumprimentar.', 'Hello! = Olá!', 'conversa'),
    m6mcq('2) Pergunte o nome dele.', { dialogo: [{ q: 'Leo', t: 'Hello!' }, { q: 'Você', t: 'Hello!' }, { q: 'Você', gap: true }] }, "What's your name?", ['How are you?', 'Where do you live?', 'Goodbye!'], 'What\'s your name? pede o nome.', 'Qual é o seu nome?'),
    m6build('3) O Leo disse: "My name is Leo. And you?" Apresente-se.', { dialogo: [{ q: 'Leo', t: 'My name is Leo. And you?' }] }, 'My name is Ana.', ['your', 'am'], 'Você diz o seu nome.', 'Meu nome é Ana.'),
    m6build('4) O Leo disse: "Nice to meet you! How are you?" Responda.', { dialogo: [{ q: 'Leo', t: 'Nice to meet you! How are you?' }] }, "I'm fine, thank you.", ['name', 'live'], 'How are you? pede como você está.', 'Estou bem, obrigada.', ["I'm fine."]),
    m6mcqAny('5) O Leo perguntou: "Do you like coffee?" Escolha uma resposta possível.', { dialogo: [{ q: 'Leo', t: 'Do you like coffee?' }, { q: 'Você', gap: true }] }, ['Yes, I do.', "No, I don't."], ['I live in Rio.', 'My name is Ana.'], 'As duas respostas sim/não servem: o jogo aceita qualquer uma.', ''),
    m6livre('6) O Leo perguntou: "Where do you live?" Escreva em inglês onde você mora.', { dialogo: [{ q: 'Leo', t: 'Where do you live?' }] }, [['live']], 1, 'I live in Rio.', 'Escreva com "I live in ...".', ''),
    m6livre('7) O Leo perguntou: "What did you do yesterday?" Escreva uma frase no passado.', { dialogo: [{ q: 'Leo', t: 'What did you do yesterday?' }] }, [['watched', 'visited', 'played', 'walked', 'went', 'ate', 'drank', 'worked', 'made', 'read', 'helped']], 1, 'I watched TV.', 'Use um verbo no passado (watched, visited, went...).', ''),
    m6build('8) Encerre a conversa.', { dialogo: [{ q: 'Leo', t: 'I have to go. See you!' }] }, 'Goodbye!', ['Hello', 'Thanks'], 'Para encerrar: Goodbye!', 'Tchau!', ['Goodbye, Leo!']),
  ],
};

// ═════════════════════════════════════════════════════════════════
// COMPLEMENTOS — conteúdos inseridos nos jogos que já existiam (nada foi reescrito)
// m6add(jogo, slides de lição, desafios novos, posição): a lição nova entra no fim da lição do jogo
// e os desafios novos entram na parte GUIADA (com dica), antes dos independentes.
// ═════════════════════════════════════════════════════════════════

function m6i(en, pt) { return { en: en, pt: pt }; }
function m6add(id, slides, rodadas, pos) {
  const j = MMJ6_JOGOS[id];
  if (!j) return;
  (slides || []).forEach((s) => j.licao.push(s));
  j.rodadas.splice(pos == null ? 2 : pos, 0, ...rodadas);
}

// 2.1 · Preposições de tempo: in, on, at
m6add('2.1', [
  m6ls('in, on e at', [
    m6i('at seven', 'às sete (hora exata)'), m6i('on Monday', 'na segunda (dia da semana)'), m6i('in the morning', 'de manhã (parte do dia)'), m6i('in May', 'em maio (mês)'),
  ], 'At = hora exata. On = dia. In = mês e partes do dia.'),
], [
  m6mcq('I wake up ___ seven.', { frase: 'I wake up ___ seven.' }, 'at', ['on', 'in'], 'Hora exata: at seven.', 'Hora exata.'),
  m6mcq('We have class ___ Monday.', { frase: 'We have class ___ Monday.' }, 'on', ['at', 'in'], 'Dia: on Monday.', ''),
  m6mcq('I study ___ the morning.', { frase: 'I study ___ the morning.' }, 'in', ['on', 'at'], 'Parte do dia: in the morning.', ''),
  m6mcq('My birthday is ___ May.', { frase: 'My birthday is ___ May.' }, 'in', ['on', 'at'], 'Mês: in May.', ''),
]);

// 2.2 · Was / Were e mais verbos no passado
m6add('2.2', [
  m6ls('Was e were', [
    m6i('I was tired yesterday.', 'Eu estava cansado ontem.'), m6i('They were at home.', 'Eles estavam em casa.'),
    m6i('I/he/she/it → was', 'singular: was'), m6i('you/we/they → were', 'plural e you: were'),
  ], ''),
  m6ls('Mais verbos no passado', [
    m6i('see → saw', 'ver → viu'), m6i('have → had', 'ter → teve'), m6i('make → made', 'fazer → fez'), m6i('come → came', 'vir → veio'),
  ], 'São irregulares: é preciso decorar cada forma.'),
], [
  m6mcq('I ___ tired yesterday.', { frase: 'I ___ tired yesterday.' }, 'was', ['were', 'am'], 'I → was.', 'I → was.'),
  m6mcq('They ___ at home.', { frase: 'They ___ at home.' }, 'were', ['was', 'is'], 'They → were.', ''),
  m6mcq('Yesterday I ___ a movie. (see)', { frase: 'Yesterday I ___ a movie.' }, 'saw', ['see', 'seed'], 'See → saw.', ''),
  m6mcq('She ___ breakfast at eight. (have)', { frase: 'She ___ breakfast at eight.' }, 'had', ['has', 'haved'], 'Have → had.', ''),
  m6mcq('He ___ a cake. (make)', { frase: 'He ___ a cake.' }, 'made', ['maked', 'make'], 'Make → made.', ''),
  m6mcq('They ___ to the party. (come)', { frase: 'They ___ to the party.' }, 'came', ['comed', 'come'], 'Come → came.', ''),
]);

// 2.3 · Wasn't / Weren't e perguntas com Was/Were
m6add('2.3', [
  m6ls("Negativa e pergunta com was/were", [
    m6i("They weren't home.", 'Eles não estavam em casa.'), m6i("She wasn't happy.", 'Ela não estava feliz.'), m6i('Was she happy?', 'Ela estava feliz?'), m6i('Were they at home?', 'Eles estavam em casa?'),
  ], 'Na pergunta, was/were vai antes do sujeito. Na negativa, ganha n\'t.'),
], [
  m6mcq('"Eles não estavam em casa."', {}, "They weren't home.", ["They wasn't home.", "They didn't home.", "They aren't home."], "They → weren't.", 'They → were.'),
  m6mcq('"Ela estava feliz?"', {}, 'Was she happy?', ['She was happy?', 'Did she happy?', 'Is she was happy?'], 'Was antes do sujeito.', ''),
  m6build('Monte: "Eles estavam em casa?"', {}, 'Were they at home', ['was', 'did'], 'Were they at home?', ''),
]);

// 3.2 · Pedir repetição e esclarecimento
m6add('3.2', [
  m6ls('Quando você não entende', [
    m6i('Can you repeat that, please?', 'Você pode repetir, por favor?'), m6i('What do you mean?', 'O que você quer dizer?'), m6i("I don't understand.", 'Eu não entendo.'), m6i('Can you speak slowly?', 'Você pode falar devagar?'), m6i('What does this mean?', 'O que isto significa?'),
  ], 'Pedir esclarecimento mantém a conversa viva.'),
], [
  m6mcq('Você não ouviu direito. Diga:', { dialogo: [{ q: 'Leo', t: 'The meeting is at ten.' }, { q: 'Você', gap: true }] }, 'Can you repeat that, please?', ['What is your name?', 'It is two dollars.', 'See you soon!'], 'Pedir para repetir.', 'Você não ouviu.'),
  m6mcq('Você não entendeu a ideia. Diga:', { dialogo: [{ q: 'Leo', t: 'It is a piece of cake.' }, { q: 'Você', gap: true }] }, 'What do you mean?', ['Thank you very much.', 'I am fine.', 'Where is the bank?'], 'What do you mean? pede esclarecimento.', ''),
  m6mcq('Alguém fala rápido demais. Diga:', {}, 'Can you speak slowly, please?', ['Can you eat slowly?', 'I speak a lot.', 'Please speak fast.'], 'Speak slowly = falar devagar.', ''),
]);

// 3.3 · Reações e continuidade
m6add('3.3', [
  m6ls('Reagir ao que a pessoa diz', [
    m6i('Really?', 'É mesmo?'), m6i('Oh, I see!', 'Ah, entendi!'), m6i("That's interesting!", 'Que interessante!'),
  ], 'Reagir mostra que você está acompanhando a conversa.'),
], [
  m6mcq('Reaja à notícia.', { dialogo: [{ q: 'Ana', t: 'I won a prize!' }, { q: 'Você', gap: true }] }, 'Really? That is great!', ['I do not like prizes.', 'Where is the park?', 'It is two dollars.'], 'Really? mostra interesse.', 'Mostre interesse.'),
  m6mcq('Você entendeu a explicação. Diga:', { dialogo: [{ q: 'Ana', t: 'The shop closes at six on Sundays.' }, { q: 'Você', gap: true }] }, 'Oh, I see!', ['I am hungry.', 'See you later!', 'It is cold.'], 'Oh, I see! = ah, entendi.', ''),
  m6mcq('Reaja ao comentário.', { dialogo: [{ q: 'Ana', t: 'I speak four languages.' }, { q: 'Você', gap: true }] }, "That's interesting!", ["That's the bank!", 'I am not tired.', 'You are welcome.'], 'Reação positiva.', ''),
]);

// 3.4 · Pedido indireto de ajuda
m6add('3.4', [
  m6ls('Informação ou pedido de ajuda?', [
    m6i('Do you know where the bank is?', 'Você sabe onde fica o banco? (quer a informação)'), m6i("I can't find my bag.", 'Não encontro minha bolsa. (pede ajuda sem pedir)'),
    m6i('Could you help me?', 'Você poderia me ajudar? (pede ajuda)'),
  ], 'Às vezes a pessoa pede ajuda sem dizer "help me": ela só conta o problema.'),
], [
  m6mcq('"Do you know where the bank is?" é:', {}, 'Um pedido de informação', ['Um agradecimento', 'Uma despedida', 'Um convite'], 'Quer saber onde fica o banco.', 'A pessoa quer saber algo.'),
  m6mcq('"I can\'t find my bag." provavelmente é:', {}, 'Um pedido de ajuda', ['Uma despedida', 'Um agradecimento', 'Uma resposta de preço'], 'Quem conta o problema geralmente espera ajuda.', ''),
  m6mcq('Qual frase pede ajuda de forma educada?', {}, 'Could you help me, please?', ['I help you, please.', 'Help is my bag.', 'You are helping.'], 'Could you...? é pedido educado.', ''),
]);

// 3.5 · Explicar problemas simples
m6add('3.5', [
  m6ls('Explicar um problema', [
    m6i("I can't find my bag.", 'Não encontro minha bolsa.'), m6i("I don't understand.", 'Eu não entendo.'), m6i("My phone doesn't work.", 'Meu telefone não funciona.'),
  ], ''),
], [
  m6mcq('"Meu telefone não funciona."', {}, "My phone doesn't work.", ["My phone don't work.", "My phone isn't work.", 'My phone no works.'], "Doesn't + verbo base.", 'Doesn\'t.'),
  m6mcq('"Não encontro minha bolsa."', {}, "I can't find my bag.", ["I don't can find my bag.", "I can't finding my bag.", 'I no find bag my.'], "Can't + verbo base.", ''),
  m6build('Diga: "Eu não entendo."', {}, "I don't understand", ['doesn\'t', 'am'], "I don't understand.", ''),
]);

// 3.6 · Perguntas de acompanhamento
m6add('3.6', [
  m6ls('Continue a conversa', [
    m6i('I like tennis. — Really? Do you play often?', 'Eu gosto de tênis. — É mesmo? Você joga com frequência?'), m6i('I live in Recife. — Oh! Do you like it?', 'Moro no Recife. — Ah! Você gosta?'),
  ], 'Responda e acrescente uma pergunta ligada ao que a pessoa disse.'),
], [
  m6mcq('Faça uma pergunta de acompanhamento.', { dialogo: [{ q: 'Leo', t: 'I like tennis.' }, { q: 'Você', gap: true }] }, 'Really? Do you play often?', ['What time is it?', 'Where is the bank?', 'I am a student.'], 'A pergunta liga-se ao tema: tênis.', 'Continue no tema.'),
  m6mcq('Faça uma pergunta de acompanhamento.', { dialogo: [{ q: 'Leo', t: 'I live in Recife.' }, { q: 'Você', gap: true }] }, 'Oh! Do you like it?', ['How much is the milk?', 'I am hungry.', 'Goodbye!'], 'A pergunta liga-se ao tema: morar no Recife.', ''),
  m6mcq('Responda e pergunte.', { dialogo: [{ q: 'Leo', t: 'Do you like pizza?' }] }, "Yes, I do. Do you like it too?", ['It is two dollars.', 'Yes, it is.', 'My name is Ana.'], 'Responda e devolva a pergunta.', ''),
]);
