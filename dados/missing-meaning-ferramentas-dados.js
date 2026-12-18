// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — FASE 04 — FERRAMENTAS DE FRASE (dados)
//
// Esta etapa ensina os "termos que costuram" as frases em inglês: que ninguém..., quase igual...,
// sabe quem..., através de..., isso ou..., e muitos outros. Ela vem ANTES da Oficina de frases
// (Construção e Expressão), para que a escrita tenha com o que ser feita.
//
// Quem usa este arquivo:
//   • js/missing-meaning-fase04-ferramentas.js  → a etapa de ensino (lição + prática);
//   • js/missing-meaning-fase04-tutor.js        → o explicador de frases (detecta as ferramentas
//                                                 que você usou e sugere outras);
//   • dados/missing-meaning-aquecimento-dados.js → perguntas do aquecimento.
//
// COMO ACRESCENTAR UMA FERRAMENTA: acrescente um objeto em "itens" de um grupo, com
//   id (curto e único), pt (como você pensa em português), en (o molde em inglês),
//   ex (duas frases [inglês, português]), dica (o cuidado principal) e re (como o tutor reconhece
//   o uso dela numa frase escrita). Para acrescentar prática: um item em MMJ_F4_PRATICAS[grupo].
//
// MMJ_F4_PRATICAS: cada grupo tem mais exercícios do que aparecem; a cada partida o jogo sorteia 3.
//   t:'mcq' → escolher entre 4 frases (a PRIMEIRA opção é sempre a certa; a tela embaralha).
//   t:'lac' → completar digitando (aceita = respostas aceitas, em minúsculas).
// ═══════════════════════════════════════════════════════════════════

const MMJ_F4_FERRAMENTAS = [
  {
    grupo: 'g1', titulo: 'Ligar duas ideias',
    intro: 'Com poucas palavrinhas você junta duas ideias numa frase só.',
    itens: [
      { id: 'and', pt: 'e', en: 'and', ex: [['The room is dark and cold.', 'O quarto é escuro e frio.'], ['I opened the door and I heard a whisper.', 'Abri a porta e ouvi um sussurro.']],
        dica: 'Junta coisas do mesmo tipo. Com três: "dark, cold and silent" (vírgula entre os primeiros, and antes do último).', re: /\band\b/ },
      { id: 'but', pt: 'mas', en: 'but', ex: [['The house is old, but it is beautiful.', 'A casa é antiga, mas é bonita.'], ['I want to go, but I am afraid.', 'Quero ir, mas tenho medo.']],
        dica: 'Marca contraste. Normalmente há uma vírgula antes de but.', re: /\bbut\b/ },
      { id: 'or', pt: 'ou · isso ou aquilo', en: 'or · this or that', ex: [['Is it a man or a shadow?', 'É um homem ou uma sombra?'], ['Do you want this or that?', 'Você quer isto ou aquilo?']],
        dica: 'this = isto (perto de mim); that = aquilo (longe de mim). "This or that" = "isso ou aquilo".', re: /\bor\b|\bthis or that\b/ },
      { id: 'because', pt: 'porque', en: 'because', ex: [['I am afraid because the room is dark.', 'Tenho medo porque o quarto é escuro.'], ['She is happy because she found the key.', 'Ela está feliz porque achou a chave.']],
        dica: 'Dá o MOTIVO. Why? pergunta o motivo; because responde.', re: /\bbecause\b/ },
      { id: 'so', pt: 'então · por isso', en: 'so', ex: [['The room was dark, so I took a candle.', 'O quarto estava escuro, então peguei uma vela.'], ['It is late, so we go home.', 'Está tarde, por isso vamos para casa.']],
        dica: 'Dá a CONSEQUÊNCIA: o motivo vem antes, o resultado vem depois de so.', re: /,\s*so\b/ },
    ],
  },
  {
    grupo: 'g2', titulo: 'Descrever com "que" e "quem"',
    intro: 'Aqui estão os moldes de "uma criatura que ninguém conhece", "alguém que mora aqui", "sabe quem...".',
    itens: [
      { id: 'that', pt: 'que (coisa)', en: 'that', ex: [['A creature that lives under the house.', 'Uma criatura que vive debaixo da casa.'], ['This is the door that opens at night.', 'Esta é a porta que abre à noite.']],
        dica: 'that liga a coisa à descrição dela. O verbo seguinte concorda com a coisa: "creature that lives".', re: /\b(creature|thing|door|house|place|room|book|man|woman|light|noise|sound|shadow|key|story)s? that\b/ },
      { id: 'who', pt: 'que (pessoa) · quem', en: 'who', ex: [['A man who lives here.', 'Um homem que mora aqui.'], ['The woman who helps me is kind.', 'A mulher que me ajuda é gentil.']],
        dica: 'who é só para PESSOAS. Para coisas: that. O verbo depois de who leva -s: "who lives".', re: /\bwho\b/ },
      { id: 'nobody', pt: 'que ninguém...', en: 'that nobody / no one', ex: [['A creature that nobody knows.', 'Uma criatura que ninguém conhece.'], ['A place that no one visits.', 'Um lugar que ninguém visita.']],
        dica: 'nobody e no one = ninguém, com verbo no singular: "nobody knows". Não use "don\'t" junto: nobody já é negativo.', re: /\b(nobody|no one|no-one)\b/ },
      { id: 'knowwho', pt: 'sabe quem · sabe o que · sabe onde', en: 'know who / what / where', ex: [['Do you know who lives here?', 'Você sabe quem mora aqui?'], ['I don\'t know what it is.', 'Não sei o que é.'], ['I know where the key is.', 'Sei onde está a chave.']],
        dica: 'Depois de who/what/where a frase volta à ordem normal: "where the key is", não "where is the key".', re: /\bknow (who|what|where|when|why|how)\b/ },
      { id: 'some', pt: 'alguém · algo · nada', en: 'someone / something / nothing', ex: [['Someone is behind the door.', 'Alguém está atrás da porta.'], ['Something moves in the dark.', 'Algo se move no escuro.'], ['There is nothing here.', 'Não há nada aqui.']],
        dica: '-one é pessoa (someone, no one); -thing é coisa (something, nothing). O verbo leva -s: "something moves".', re: /\b(someone|somebody|something|nothing|anything|anyone|everything|everyone|everybody)\b/ },
    ],
  },
  {
    grupo: 'g3', titulo: 'Comparar e parecer',
    intro: 'Para dizer que duas coisas são quase iguais, diferentes ou que algo "parece" outra coisa.',
    itens: [
      { id: 'almost', pt: 'quase igual', en: 'almost the same', ex: [['The two doors are almost the same.', 'As duas portas são quase iguais.'], ['The sound is nearly the same.', 'O som é quase o mesmo.']],
        dica: 'almost e nearly = quase. "The same" leva sempre o THE: "almost the same".', re: /\b(almost|nearly) (the same|identical|equal)\b/ },
      { id: 'sameas', pt: 'igual a · diferente de', en: 'the same as · different from', ex: [['This key is the same as that key.', 'Esta chave é igual àquela.'], ['The night is different from the day.', 'A noite é diferente do dia.']],
        dica: 'the same → AS. different → FROM. São pares fixos.', re: /\b(the same as|different from|different to)\b/ },
      { id: 'like', pt: 'parecido com · como', en: 'like · similar to', ex: [['The sound is like a bell.', 'O som é como um sino.'], ['It is similar to my old house.', 'É parecido com a minha casa antiga.']],
        dica: 'like (como) e similar to (parecido com) vêm antes de uma COISA ou pessoa.', re: /\b(like|similar to)\b/ },
      { id: 'looks', pt: 'parece', en: 'looks · seems · looks like', ex: [['The house looks empty.', 'A casa parece vazia.'], ['It looks like a face.', 'Parece um rosto.']],
        dica: 'looks / seems + ADJETIVO ("looks empty"). looks like + SUBSTANTIVO ("looks like a face").', re: /\b(looks|look|seems|seem)\b/ },
      { id: 'than', pt: 'mais... que · tão... quanto', en: '-er than · more... than · as... as', ex: [['The cellar is darker than the room.', 'O porão é mais escuro que o quarto.'], ['The door is as old as the house.', 'A porta é tão antiga quanto a casa.']],
        dica: 'Adjetivo curto: -er than (darker than). Adjetivo longo: more... than (more mysterious than). Igualdade: as... as.', re: /\b(\w+er than|more \w+ than|as \w+ as)\b/ },
    ],
  },
  {
    grupo: 'g4', titulo: 'Lugar e movimento',
    intro: 'As palavrinhas que dizem ONDE as coisas estão e por onde elas passam.',
    itens: [
      { id: 'through', pt: 'através de', en: 'through', ex: [['A light comes through the window.', 'Uma luz entra através da janela.'], ['We walk through the dark forest.', 'Caminhamos pela floresta escura.']],
        dica: 'through = de um lado ao outro, passando por dentro. Para atravessar uma superfície ou espaço aberto: across ("across the river").', re: /\bthrough\b/ },
      { id: 'inside', pt: 'dentro de · fora de', en: 'inside · outside', ex: [['The key is inside the box.', 'A chave está dentro da caixa.'], ['The cat is outside the house.', 'O gato está fora da casa.']],
        dica: 'inside e outside já significam "dentro de" e "fora de": não precisam de "of" depois.', re: /\b(inside|outside)\b/ },
      { id: 'between', pt: 'entre', en: 'between... and...', ex: [['The door is between the kitchen and the room.', 'A porta fica entre a cozinha e o quarto.'], ['I sit between my friends.', 'Eu me sento entre os meus amigos.']],
        dica: 'between pede dois lados ligados por and: "between A and B".', re: /\bbetween\b/ },
      { id: 'near', pt: 'perto de · longe de', en: 'near · far from', ex: [['The house is near the forest.', 'A casa fica perto da floresta.'], ['The village is far from here.', 'A vila fica longe daqui.']],
        dica: 'near não leva preposição depois ("near the forest"); far leva FROM ("far from here").', re: /\b(near|far from|next to)\b/ },
      { id: 'with', pt: 'com · sem', en: 'with · without', ex: [['A room without windows.', 'Um quarto sem janelas.'], ['I walk with a friend.', 'Eu caminho com um amigo.']],
        dica: 'without = with + out: "sem". Depois de without vem a coisa que falta.', re: /\b(with|without)\b/ },
      { id: 'front', pt: 'ao lado de · na frente de', en: 'next to · in front of', ex: [['The lamp is next to the bed.', 'O abajur fica ao lado da cama.'], ['A shadow stands in front of the door.', 'Uma sombra está na frente da porta.']],
        dica: 'Duas ou três palavras formam uma "preposição": next to, in front of. Aprenda-as como um bloco só.', re: /\b(next to|in front of)\b/ },
    ],
  },
  {
    grupo: 'g5', titulo: 'Tempo e existência',
    intro: 'Quando as coisas acontecem, o que existe num lugar, e com que frequência.',
    itens: [
      { id: 'when', pt: 'quando', en: 'when', ex: [['When I opened the door, I heard a whisper.', 'Quando abri a porta, ouvi um sussurro.'], ['When it rains, the house is silent.', 'Quando chove, a casa fica silenciosa.']],
        dica: 'Se when abre a frase, ponha vírgula antes da segunda parte. Os dois verbos combinam no tempo (opened... heard).', re: /\bwhen\b/ },
      { id: 'while', pt: 'enquanto', en: 'while', ex: [['The shadow moves while I sleep.', 'A sombra se move enquanto eu durmo.'], ['I read while it rains.', 'Eu leio enquanto chove.']],
        dica: 'while = duas coisas acontecendo ao mesmo tempo.', re: /\bwhile\b/ },
      { id: 'beforeafter', pt: 'antes de · depois de', en: 'before · after', ex: [['I close the door before I sleep.', 'Fecho a porta antes de dormir.'], ['After the storm, the house is silent.', 'Depois da tempestade, a casa fica silenciosa.']],
        dica: 'before e after podem vir antes de uma coisa (after the storm) ou de uma frase inteira (before I sleep).', re: /\b(before|after)\b/ },
      { id: 'there', pt: 'há · existe', en: 'there is · there are', ex: [['There is a door in the wall.', 'Há uma porta na parede.'], ['There are two windows.', 'Há duas janelas.']],
        dica: 'there is + UMA coisa; there are + várias. Para dizer que algo existe, não use "have".', re: /\bthere (is|are|was|were)\b/ },
      { id: 'suddenly', pt: 'de repente', en: 'suddenly', ex: [['Suddenly, the light goes out.', 'De repente, a luz se apaga.'], ['Suddenly, I hear a noise.', 'De repente, ouço um barulho.']],
        dica: 'Costuma abrir a frase, com vírgula depois.', re: /\bsuddenly\b/ },
      { id: 'always', pt: 'sempre · nunca · às vezes', en: 'always · never · sometimes', ex: [['The door is always closed.', 'A porta está sempre fechada.'], ['I never open that door.', 'Nunca abro aquela porta.']],
        dica: 'Com o verbo BE, vem DEPOIS (is always). Com os outros verbos, vem ANTES (never open).', re: /\b(always|never|sometimes)\b/ },
    ],
  },
];

// Atalho: id da ferramenta → ferramenta
const MMJ_F4_FERR_IDX = {};
MMJ_F4_FERRAMENTAS.forEach((g) => g.itens.forEach((f) => { f.grupo = g.grupo; MMJ_F4_FERR_IDX[f.id] = f; }));

// Prática de cada grupo (a primeira opção do mcq é sempre a certa)
const MMJ_F4_PRATICAS = {
  g1: [
    { t: 'mcq', pt: 'A casa é antiga, mas é bonita.', o: ['The house is old, but it is beautiful.', 'The house is old, because it is beautiful.', 'The house is old, so it is beautiful.', 'The house is old, or it is beautiful.'], why: 'but marca contraste: antiga × bonita.', f: ['but'] },
    { t: 'mcq', pt: 'É um homem ou uma sombra?', o: ['Is it a man or a shadow?', 'Is it a man and a shadow?', 'Is it a man but a shadow?', 'Is it a man so a shadow?'], why: 'or oferece duas possibilidades: um ou outro.', f: ['or'] },
    { t: 'lac', pt: 'Tenho medo porque o quarto é escuro.', frase: 'I am afraid ___ the room is dark.', aceita: ['because'], why: 'because = porque: dá o motivo do medo.', f: ['because'] },
    { t: 'mcq', pt: 'O quarto estava escuro, então peguei uma vela.', o: ['The room was dark, so I took a candle.', 'The room was dark, because I took a candle.', 'The room was dark, but I took a candle.', 'The room was dark, or I took a candle.'], why: 'so = então: o resultado (peguei uma vela) vem depois.', f: ['so'] },
    { t: 'lac', pt: 'A chave é antiga e pequena.', frase: 'The key is old ___ small.', aceita: ['and'], why: 'and liga duas características da mesma coisa.', f: ['and'] },
  ],
  g2: [
    { t: 'mcq', pt: 'Uma criatura que ninguém conhece.', o: ['A creature that nobody knows.', 'A creature that nobody know.', 'A creature who knows nobody.', 'A creature that everybody knows.'], why: 'Com nobody o verbo leva -s: "nobody knows". "Who knows nobody" seria "que não conhece ninguém".', f: ['nobody'] },
    { t: 'mcq', pt: 'Um homem que mora aqui.', o: ['A man who lives here.', 'A man who live here.', 'A man what lives here.', 'A man who living here.'], why: 'who = que (pessoa), e o verbo concorda: "who lives".', f: ['who'] },
    { t: 'mcq', pt: 'Você sabe quem mora aqui?', o: ['Do you know who lives here?', 'Do you know who live here?', 'Do you know lives who here?', 'Do you know who is lives here?'], why: 'Depois de "know who", o verbo vem logo: "who lives".', f: ['knowwho'] },
    { t: 'lac', pt: 'Não sei onde está a chave.', frase: 'I don\'t know ___ the key is.', aceita: ['where'], why: 'where = onde. Atenção à ordem: "where the key is", e não "where is the key".', f: ['knowwho'] },
    { t: 'mcq', pt: 'Algo se move no escuro.', o: ['Something moves in the dark.', 'Someone moves in the dark.', 'Nothing moves in the dark.', 'Something move in the dark.'], why: 'something = algo (coisa); o verbo leva -s: "moves".', f: ['some'] },
  ],
  g3: [
    { t: 'mcq', pt: 'As duas portas são quase iguais.', o: ['The two doors are almost the same.', 'The two doors are almost the equal.', 'The two doors almost are same.', 'The two doors are almost same.'], why: '"The same" leva o THE, e almost vem antes dele.', f: ['almost'] },
    { t: 'lac', pt: 'A noite é diferente do dia.', frase: 'The night is different ___ the day.', aceita: ['from'], why: 'different forma par com FROM: "different from".', f: ['sameas'] },
    { t: 'mcq', pt: 'A casa parece vazia.', o: ['The house looks empty.', 'The house looks like empty.', 'The house is look empty.', 'The house looks emptily.'], why: 'looks + adjetivo. O "like" só entra antes de um substantivo: "looks like a ruin".', f: ['looks'] },
    { t: 'mcq', pt: 'O som é como um sino.', o: ['The sound is like a bell.', 'The sound is as a bell.', 'The sound like is a bell.', 'The sound is alike a bell.'], why: 'like = como (comparação com uma coisa).', f: ['like'] },
    { t: 'lac', pt: 'O porão é mais escuro que o quarto.', frase: 'The cellar is ___ than the room.', aceita: ['darker'], why: 'Adjetivo curto: dark + er = darker.', f: ['than'] },
  ],
  g4: [
    { t: 'mcq', pt: 'Uma luz entra através da janela.', o: ['A light comes through the window.', 'A light comes across the window.', 'A light comes trough the window.', 'A light comes through of the window.'], why: 'through = passando de um lado ao outro. E sem "of" depois.', f: ['through'] },
    { t: 'mcq', pt: 'Um quarto sem janelas.', o: ['A room without windows.', 'A room with windows.', 'A room out windows.', 'A room not windows.'], why: 'without = sem.', f: ['with'] },
    { t: 'lac', pt: 'A vila fica longe daqui.', frase: 'The village is far ___ here.', aceita: ['from'], why: 'far leva FROM: "far from here".', f: ['near'] },
    { t: 'mcq', pt: 'A porta fica entre a cozinha e o quarto.', o: ['The door is between the kitchen and the room.', 'The door is between the kitchen or the room.', 'The door is between of the kitchen and the room.', 'The door is among the kitchen and the room.'], why: 'between A AND B, sem "of".', f: ['between'] },
    { t: 'lac', pt: 'A chave está dentro da caixa.', frase: 'The key is ___ the box.', aceita: ['inside', 'in'], why: 'inside (ou in) = dentro de.', f: ['inside'] },
  ],
  g5: [
    { t: 'mcq', pt: 'Quando abri a porta, ouvi um sussurro.', o: ['When I opened the door, I heard a whisper.', 'When I open the door, I heard a whisper.', 'When I opened the door, I hear a whisper.', 'When opened I the door, I heard a whisper.'], why: 'Os dois verbos ficam no passado (opened, heard) e há vírgula depois da primeira parte.', f: ['when'] },
    { t: 'mcq', pt: 'Há duas janelas na parede.', o: ['There are two windows in the wall.', 'There is two windows in the wall.', 'There have two windows in the wall.', 'Has two windows in the wall.'], why: 'Existência = there is/are. Duas janelas → are.', f: ['there'] },
    { t: 'lac', pt: 'A porta está sempre fechada.', frase: 'The door is ___ closed.', aceita: ['always'], why: 'always = sempre; com o verbo BE vem depois: "is always".', f: ['always'] },
    { t: 'mcq', pt: 'A sombra se move enquanto eu durmo.', o: ['The shadow moves while I sleep.', 'The shadow moves while I sleeps.', 'The shadow moves when I sleeping.', 'The shadow move while I sleep.'], why: 'while = enquanto. Com I o verbo fica sem -s: "I sleep"; com a sombra leva -s: "moves".', f: ['while'] },
    { t: 'lac', pt: 'De repente, a luz se apaga.', frase: '___, the light goes out.', aceita: ['suddenly'], why: 'suddenly = de repente, no começo, com vírgula.', f: ['suddenly'] },
    { t: 'mcq', pt: 'Fecho a porta antes de dormir.', o: ['I close the door before I sleep.', 'I close the door after I sleep.', 'I closed the door before I sleep.', 'I close the door before sleep I.'], why: 'before = antes de.', f: ['beforeafter'] },
  ],
};
