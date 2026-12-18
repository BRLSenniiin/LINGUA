// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — AQUECIMENTO — FASES 06, 07 e 08 (bancos de perguntas, um por ETAPA)
//
// Mesmo formato de dados/missing-meaning-aquecimento-dados.js (leia o cabeçalho de lá): cada banco tem um
// cartão "aprender" e perguntas Q(id, enunciado, certa, [erradas], explicação) — a resposta CERTA vai
// sempre primeiro aqui; a tela embaralha.
// Chaves: 'f06-1' a 'f06-3' (3 etapas), 'f07-1' a 'f07-6' (6 etapas), 'f08-1' a 'f08-6' (6 etapas).
// Cada banco tem 14 perguntas; a cada jogada sorteiam-se 10 (com prioridade para as que ainda não
// apareceram ou que você errou).
// Quem decide QUANDO o aquecimento aparece é js/missing-meaning-aquecimento-fases.js (o "porteiro").
// ═══════════════════════════════════════════════════════════════════

function mmqI(t) {
  return `<span class="mmj3-ingles">${t}</span>`;
}

// ═════════════ FASE 06 ═════════════
MMQ_BANCOS['f06-1'] = {
  titulo: 'Compreenda o que está acontecendo',
  aprender: [
    { t: 'Uma frase tem partes: QUEM + FAZ + O QUÊ + ONDE', ex: 'The girl reads a book in the park.' },
    { t: 'Quem faz vem primeiro; a ação vem logo depois', ex: 'The dog eats the bone.', pt: 'o cachorro come o osso, e não o contrário' },
    { t: 'Lugar entra com in, on, at', ex: 'in the kitchen · on the table · at school' },
    { t: 'Entender é achar a informação certa, sem inventar o que a frase não diz', ex: 'She is in the park.', pt: 'não diz com quem' },
  ],
  perguntas: [
    Q('a1', `Em ${mmqI('The girl reads a book in the park')}, QUEM faz a ação?`, 'The girl', ['a book', 'the park', 'reads'], 'Quem faz vem antes do verbo.'),
    Q('a2', `Em ${mmqI('The girl reads a book in the park')}, ONDE acontece?`, 'in the park', ['a book', 'the girl', 'reads'], 'O lugar vem depois do objeto, com <b>in</b>.'),
    Q('a3', `Em ${mmqI('The dog eats the bone')}, o que o cachorro come?`, 'the bone', ['the dog', 'eats', 'nothing'], 'O objeto vem depois do verbo.'),
    Q('a4', `${mmqI('Tom is in the kitchen.')} Onde está o Tom?`, 'na cozinha', ['no quarto', 'no jardim', 'na escola'], `${mmqI('kitchen')} = cozinha.`),
    Q('a5', `${mmqI('The cat is on the table.')} Onde está o gato?`, 'em cima da mesa', ['embaixo da mesa', 'atrás da mesa', 'dentro da mesa'], `${mmqI('on')} = em cima, apoiado.`),
    Q('a6', `${mmqI('Ana is at school.')} O que a frase NÃO diz?`, 'com quem Ana está', ['onde Ana está', 'quem está na escola', 'o nome de quem está lá'], 'Só diz quem e onde; o resto seria inventar.'),
    Q('a7', `Qual frase diz que alguém BEBE água?`, 'He drinks water.', ['He eats water.', 'He reads water.', 'He water drinks.'], `${mmqI('drink')} = beber.`),
    Q('a8', `Em ${mmqI('Mia opens the window')}, qual é a ação?`, 'opens', ['Mia', 'the', 'window'], 'A ação é o verbo.'),
    Q('a9', `Qual frase combina com 🐶 comendo na cozinha?`, 'The dog eats in the kitchen.', ['The dog sleeps in the garden.', 'The cat eats in the kitchen.', 'The dog runs in the park.'], 'Confira quem, o que faz e onde.'),
    Q('a10', 'Se a frase não combina com a imagem, o que fazemos?', 'achamos a informação errada e corrigimos', ['ignoramos a imagem', 'trocamos todas as palavras', 'traduzimos de novo'], 'Compare parte por parte.'),
    Q('a11', `Complete: ${mmqI('The boys ___ football.')}`, 'play', ['plays', 'playing', 'is play'], 'Plural (the boys): sem -s no verbo.'),
    Q('a12', `Complete: ${mmqI('She ___ a letter.')}`, 'writes', ['write', 'writing', 'are write'], 'She pede -s.'),
    Q('a13', `${mmqI('The bird is under the tree.')} Onde está o pássaro?`, 'embaixo da árvore', ['em cima da árvore', 'ao lado da árvore', 'longe da árvore'], `${mmqI('under')} = embaixo.`),
    Q('a14', 'Para achar uma informação num texto curto, o primeiro passo é…', 'ler a pergunta e procurar a palavra-chave', ['ler só a última frase', 'adivinhar', 'traduzir tudo'], 'A pergunta guia o olhar.'),
  ],
};

MMQ_BANCOS['f06-2'] = {
  titulo: 'Compreenda o tempo e a sequência',
  aprender: [
    { t: 'Rotina e hábito: Simple Present', ex: 'I wake up at seven.', pt: 'he/she/it levam -s: she wakes up' },
    { t: 'Passado: o que já aconteceu', ex: 'I watched TV yesterday.', pt: 'muitos verbos ganham -ed' },
    { t: 'Palavras de tempo mostram quando', ex: 'yesterday · today · tomorrow · every day' },
    { t: 'Horas: o clock e o "o\'clock"', ex: 'It is three o\'clock.' },
  ],
  perguntas: [
    Q('b1', `Qual frase fala de ROTINA?`, 'I wake up at seven every day.', ['I woke up at seven yesterday.', 'I will wake up at seven.', 'I am waking up now.'], `${mmqI('every day')} marca hábito.`),
    Q('b2', `Qual palavra indica PASSADO?`, 'yesterday', ['tomorrow', 'every day', 'next week'], `${mmqI('yesterday')} = ontem.`),
    Q('b3', `Qual palavra indica FUTURO?`, 'tomorrow', ['yesterday', 'last night', 'ago'], `${mmqI('tomorrow')} = amanhã.`),
    Q('b4', `Complete: ${mmqI('She ___ up at six.')}`, 'wakes', ['wake', 'waking', 'woke up'], 'She/he/it → -s no presente.'),
    Q('b5', `Passado de ${mmqI('watch')}:`, 'watched', ['watches', 'watching', 'watchs'], 'Verbos regulares: -ed.'),
    Q('b6', `Passado de ${mmqI('go')}:`, 'went', ['goed', 'goes', 'gone'], `${mmqI('go')} é irregular: ${mmqI('went')}.`),
    Q('b7', `${mmqI('It is three o\'clock.')} Que horas são?`, '3 horas em ponto', ['3h30', '2 horas', '12 horas'], `${mmqI('o\'clock')} = hora cheia.`),
    Q('b8', `${mmqI('It is half past two.')} Que horas são?`, '2h30', ['2h15', '3h30', '2h45'], `${mmqI('half past')} = e meia.`),
    Q('b9', `Qual frase está no passado?`, 'He played football yesterday.', ['He plays football every day.', 'He will play football.', 'He is playing football.'], `${mmqI('played')} + ${mmqI('yesterday')}.`),
    Q('b10', 'Qual a ordem certa de uma história?', 'começo → meio → fim', ['fim → começo → meio', 'meio → fim → começo', 'tanto faz'], 'Os quadros seguem a ordem dos acontecimentos.'),
    Q('b11', `Qual palavra marca sequência?`, 'then', ['but', 'because', 'or'], `${mmqI('then')} = depois, em seguida.`),
    Q('b12', `${mmqI('First, I eat breakfast. Then, I go to work.')} O que acontece primeiro?`, 'tomo café da manhã', ['vou trabalhar', 'durmo', 'volto para casa'], `${mmqI('first')} = primeiro.`),
    Q('b13', `Troque para o passado: ${mmqI('I walk to school.')}`, 'I walked to school.', ['I walks to school.', 'I will walk to school.', 'I am walked to school.'], 'walk → walked.'),
    Q('b14', `Qual frase tem a hora certa? "Sete e quinze"`, 'It is quarter past seven.', ['It is quarter to seven.', 'It is half past seven.', 'It is seven o\'clock.'], `${mmqI('quarter past')} = e quinze.`),
  ],
};

MMQ_BANCOS['f06-3'] = {
  titulo: 'Compreenda as pessoas e participe',
  aprender: [
    { t: 'Cada situação social tem uma expressão natural', ex: 'Excuse me · Thank you · You\'re welcome' },
    { t: 'Perguntas começam por palavra de pergunta ou por do/does', ex: 'What is your name? · Do you like pizza?' },
    { t: 'Responder = usar a mesma estrutura', ex: 'Do you like pizza? Yes, I do. / No, I don\'t.' },
    { t: 'A intenção importa mais que as palavras soltas', ex: 'Can you open the window?', pt: 'é um pedido, não uma pergunta sobre habilidade' },
  ],
  perguntas: [
    Q('c1', 'Você esbarra em alguém. O que diz?', 'Sorry!', ['Thank you!', 'Goodbye!', 'You\'re welcome!'], `${mmqI('Sorry')} = desculpe.`),
    Q('c2', 'Alguém diz "Thank you". Você responde…', 'You\'re welcome.', ['Sorry.', 'Goodbye.', 'Excuse me.'], `${mmqI('You\'re welcome')} = de nada.`),
    Q('c3', 'Para chamar a atenção de um desconhecido:', 'Excuse me.', ['Thank you.', 'See you.', 'I\'m fine.'], `${mmqI('Excuse me')} = com licença.`),
    Q('c4', `Resposta para ${mmqI('How are you?')}`, 'I\'m fine, thank you.', ['My name is Ana.', 'At school.', 'Yes, I do.'], 'How are you? pergunta como você está.'),
    Q('c5', `Resposta para ${mmqI('What is your name?')}`, 'My name is Ana.', ['I\'m fine.', 'At five.', 'Yes, please.'], 'Pergunta o nome.'),
    Q('c6', `Resposta para ${mmqI('Do you like pizza?')}`, 'Yes, I do.', ['Yes, I am.', 'Yes, it is.', 'Yes, I like.'], 'Do you…? → Yes, I do.'),
    Q('c7', `Resposta para ${mmqI('Where do you live?')}`, 'I live in Brazil.', ['I am fine.', 'It is nine.', 'Yes, I do.'], `${mmqI('Where')} = onde.`),
    Q('c8', `Em ${mmqI('Can you open the window?')}, a intenção é…`, 'fazer um pedido', ['saber se a pessoa sabe abrir', 'agradecer', 'se despedir'], 'Na prática é um pedido educado.'),
    Q('c9', `Qual é a forma educada de pedir um café?`, 'Can I have a coffee, please?', ['Coffee!', 'Give coffee.', 'I coffee.'], `${mmqI('please')} suaviza o pedido.`),
    Q('c10', `Qual frase se despede?`, 'See you tomorrow.', ['Nice to meet you.', 'Excuse me.', 'How much is it?'], `${mmqI('See you')} = até logo.`),
    Q('c11', `Qual frase se usa ao conhecer alguém?`, 'Nice to meet you.', ['See you later.', 'You\'re welcome.', 'Sorry.'], `${mmqI('Nice to meet you')} = prazer em conhecer.`),
    Q('c12', `Qual pergunta pede informação sobre preço?`, 'How much is it?', ['Where is it?', 'Who is it?', 'What time is it?'], `${mmqI('How much')} = quanto custa.`),
    Q('c13', 'Num diálogo, depois de “Hello!” o mais natural é…', 'Hi! How are you?', ['Goodbye!', 'Sorry!', 'It\'s ten o\'clock.'], 'Cumprimento chama cumprimento.'),
    Q('c14', `Ordene o diálogo: 1) ${mmqI('Thanks!')} 2) ${mmqI('Here is your coffee.')} 3) ${mmqI('Can I have a coffee?')}`, '3 → 2 → 1', ['1 → 2 → 3', '2 → 3 → 1', '1 → 3 → 2'], 'Pedido, entrega, agradecimento.'),
  ],
};

// ═════════════ FASE 07 ═════════════
MMQ_BANCOS['f07-1'] = {
  titulo: 'Ouça, reconheça e compreenda',
  aprender: [
    { t: 'Ouvir é reconhecer sons, não traduzir palavra por palavra', ex: 'ship ≠ sheep' },
    { t: 'Terminações -s e -ed mudam o sentido', ex: 'He works · He worked' },
    { t: 'Números e horas: atenção a -teen e -ty', ex: '13 thirteen · 30 thirty' },
    { t: 'Pergunta ou afirmação? A ordem das palavras entrega', ex: 'You are tired. / Are you tired?' },
  ],
  perguntas: [
    Q('d1', `Qual número é ${mmqI('fifteen')}?`, '15', ['50', '14', '5'], `${mmqI('-teen')} = 13 a 19; ${mmqI('fifty')} = 50.`),
    Q('d2', `Qual número é ${mmqI('forty')}?`, '40', ['14', '4', '400'], `${mmqI('-ty')} = dezenas.`),
    Q('d3', 'Qual é a diferença entre <i>thirteen</i> e <i>thirty</i>?', '13 e 30', ['30 e 13', 'nenhuma', '3 e 30'], `${mmqI('-teen')} fica no fim da palavra e a sílaba final é forte.`),
    Q('d4', `Qual frase é PERGUNTA?`, 'Are you hungry?', ['You are hungry.', 'He is hungry.', 'I am hungry.'], 'Pergunta inverte: verbo antes do sujeito.'),
    Q('d5', `Que palavra tem som de "ship"?`, 'ship (navio)', ['sheep (ovelha)', 'sleep (dormir)', 'sheet (lençol)'], 'Som curto de i.'),
    Q('d6', `${mmqI('He worked yesterday.')} Quando foi?`, 'ontem', ['hoje', 'amanhã', 'sempre'], `${mmqI('-ed')} + ${mmqI('yesterday')}: passado.`),
    Q('d7', `Que horas são? ${mmqI('It is a quarter past nine.')}`, '9h15', ['9h45', '9h30', '8h45'], `${mmqI('quarter past')} = e quinze.`),
    Q('d8', `Em "Turn off the phone, please", o que a pessoa pede?`, 'desligar o celular', ['ligar o celular', 'comprar um celular', 'atender o celular'], `${mmqI('turn off')} = desligar.`),
    Q('d9', `Em um aviso de estação, ${mmqI('Platform 3')} é…`, 'plataforma 3', ['porta 3', 'trem 3', 'rua 3'], `${mmqI('platform')} = plataforma.`),
    Q('d10', `Qual data é ${mmqI('May fifth')}?`, '5 de maio', ['15 de maio', '5 de março', '5 de maio de 1500'], `${mmqI('fifth')} = quinto.`),
    Q('d11', `Qual frase foi dita? Opções parecidas: ${mmqI('He likes dogs')} / ${mmqI('He liked dogs')}. A diferença está em…`, 'o final do verbo', ['o começo da frase', 'o sujeito', 'a ordem'], '-s (presente) × -ed (passado).'),
    Q('d12', `${mmqI('Open your books.')} é…`, 'uma instrução', ['uma pergunta', 'uma despedida', 'um preço'], 'Frase sem sujeito, com verbo no início, costuma ser ordem/instrução.'),
    Q('d13', `Qual é o telefone? ${mmqI('Five-five-oh, one-two-three')}`, '550 123', ['505 123', '550 132', '555 123'], `${mmqI('oh')} = zero.`),
    Q('d14', `${mmqI('Is she a teacher?')} Que tipo de frase?`, 'pergunta', ['afirmação', 'ordem', 'aviso'], 'Verbo antes do sujeito.'),
  ],
};

MMQ_BANCOS['f07-2'] = {
  titulo: 'Compre e descubra as quantidades',
  aprender: [
    { t: 'Quanto custa? How much is it?', ex: 'It is five dollars.' },
    { t: 'Contáveis: many · Incontáveis: much', ex: 'many apples · much water' },
    { t: 'Some em afirmações, any em perguntas e negações', ex: 'I have some milk. · Do you have any milk?' },
    { t: 'a few (poucos, contáveis) · a little (pouco, incontável) · a lot of (muito)', ex: 'a few eggs · a little sugar' },
  ],
  perguntas: [
    Q('e1', 'Como se pergunta o preço?', 'How much is it?', ['How many is it?', 'What is it?', 'Where is it?'], `${mmqI('How much')} = quanto (preço).`),
    Q('e2', `Complete: ${mmqI('How ___ apples do you want?')}`, 'many', ['much', 'little', 'any'], 'Maçãs se contam: <b>many</b>.'),
    Q('e3', `Complete: ${mmqI('How ___ water do you want?')}`, 'much', ['many', 'few', 'some'], 'Água não se conta: <b>much</b>.'),
    Q('e4', `Complete: ${mmqI('I have ___ bread.')}`, 'some', ['any', 'many', 'a few'], 'Afirmação: <b>some</b>.'),
    Q('e5', `Complete: ${mmqI('Do you have ___ eggs?')}`, 'any', ['some', 'a little', 'much'], 'Pergunta: <b>any</b>.'),
    Q('e6', `Complete: ${mmqI('There is a ___ sugar in the cup.')}`, 'little', ['few', 'many', 'two'], 'Incontável: <b>a little</b>.'),
    Q('e7', `Complete: ${mmqI('There are a ___ apples.')}`, 'few', ['little', 'much', 'any'], 'Contável: <b>a few</b>.'),
    Q('e8', `${mmqI('$12.50')} se lê:`, 'twelve dollars fifty', ['one two fifty', 'twenty-one fifty', 'twelve fifteen'], 'Preço: dólares + centavos.'),
    Q('e9', 'Qual é o tamanho P (pequeno) em roupas?', 'S (small)', ['L (large)', 'M (medium)', 'XL'], `${mmqI('small')} = pequeno.`),
    Q('e10', `Na loja: ${mmqI('Can I try it on?')} pede para…`, 'experimentar', ['comprar mais barato', 'devolver', 'embrulhar'], `${mmqI('try on')} = experimentar roupa.`),
    Q('e11', `No restaurante: ${mmqI('The bill, please.')}`, 'a conta, por favor', ['o cardápio', 'a água', 'a sobremesa'], `${mmqI('bill')} = conta.`),
    Q('e12', `Soma: ${mmqI('two coffees at $3 each')} custam…`, '$6', ['$3', '$5', '$9'], '2 × 3 = 6.'),
    Q('e13', `${mmqI('a bottle of water')}: a bottle é…`, 'uma garrafa', ['uma caixa', 'um copo', 'um pacote'], 'Embalagem + of + produto.'),
    Q('e14', `${mmqI('a lot of')} vale para…`, 'contáveis e incontáveis', ['só contáveis', 'só incontáveis', 'só plural'], `${mmqI('a lot of apples · a lot of water')}.`),
  ],
};

MMQ_BANCOS['f07-3'] = {
  titulo: 'Descubra os lugares e encontre o caminho',
  aprender: [
    { t: 'Onde está? Use preposições de lugar', ex: 'next to · between · behind · in front of · across from' },
    { t: 'Direções: turn left/right, go straight', ex: 'Go straight and turn left.' },
    { t: 'There is (1) · There are (vários)', ex: 'There is a bank. · There are two shops.' },
    { t: 'Palavras de pergunta: what, where, when, who, why, how', ex: 'Where is the bank?' },
  ],
  perguntas: [
    Q('f1', `${mmqI('The bank is next to the school.')} Onde fica o banco?`, 'ao lado da escola', ['atrás da escola', 'em frente à escola', 'longe da escola'], `${mmqI('next to')} = ao lado de.`),
    Q('f2', `${mmqI('between')} significa…`, 'entre', ['atrás', 'embaixo', 'ao lado'], 'Fica no meio de dois lugares.'),
    Q('f3', `${mmqI('across from')} significa…`, 'do outro lado, em frente', ['ao lado', 'dentro', 'embaixo'], 'Do outro lado da rua.'),
    Q('f4', `${mmqI('Turn left.')}`, 'vire à esquerda', ['vire à direita', 'siga em frente', 'pare'], `${mmqI('left')} = esquerda.`),
    Q('f5', `${mmqI('Go straight.')}`, 'siga em frente', ['volte', 'vire à direita', 'pare'], `${mmqI('straight')} = reto.`),
    Q('f6', `Complete: ${mmqI('There ___ two parks in the city.')}`, 'are', ['is', 'am', 'be'], 'Plural: <b>there are</b>.'),
    Q('f7', `Complete: ${mmqI('There ___ a hospital near here.')}`, 'is', ['are', 'am', 'have'], 'Singular: <b>there is</b>.'),
    Q('f8', 'Qual pergunta pergunta o LUGAR?', 'Where is the post office?', ['Who is the post office?', 'When is the post office?', 'Why is the post office?'], `${mmqI('Where')} = onde.`),
    Q('f9', 'Qual pergunta pergunta o MOTIVO?', 'Why are you late?', ['Where are you late?', 'When are you late?', 'Who are you late?'], `${mmqI('Why')} = por quê.`),
    Q('f10', `${mmqI('How far is the station?')} pergunta…`, 'a distância', ['o preço', 'a hora', 'o nome'], `${mmqI('How far')} = que distância.`),
    Q('f11', `Onde se compra pão?`, 'at the bakery', ['at the post office', 'at the bank', 'at the police station'], `${mmqI('bakery')} = padaria.`),
    Q('f12', `Em uma casa, onde se cozinha?`, 'in the kitchen', ['in the bathroom', 'in the bedroom', 'in the garage'], `${mmqI('kitchen')} = cozinha.`),
    Q('f13', `${mmqI('Flight BA204 is delayed.')} O voo está…`, 'atrasado', ['cancelado', 'adiantado', 'lotado'], `${mmqI('delayed')} = atrasado.`),
    Q('f14', `${mmqI('The cat is behind the sofa.')}`, 'o gato está atrás do sofá', ['o gato está em cima do sofá', 'o gato está em frente ao sofá', 'o gato está sob o sofá'], `${mmqI('behind')} = atrás.`),
  ],
};

MMQ_BANCOS['f07-4'] = {
  titulo: 'Compare, escolha e expresse suas preferências',
  aprender: [
    { t: 'Comparar duas coisas: -er (than)', ex: 'bigger than · faster than', pt: 'palavras longas: more expensive than' },
    { t: 'O melhor de todos: the -est', ex: 'the biggest · the cheapest' },
    { t: 'Irregulares: good → better → the best', ex: 'bad → worse → the worst' },
    { t: 'Gosto: like, love, hate, prefer, favorite', ex: 'I prefer tea to coffee.' },
  ],
  perguntas: [
    Q('g1', `Complete: ${mmqI('A car is ___ than a bike.')}`, 'faster', ['fast', 'fastest', 'more fast'], 'Comparação com <b>than</b>: -er.'),
    Q('g2', `Complete: ${mmqI('This is the ___ house in the street.')}`, 'biggest', ['bigger', 'big', 'more big'], 'Superlativo: the + -est.'),
    Q('g3', `Comparativo de ${mmqI('good')}:`, 'better', ['gooder', 'best', 'more good'], 'Irregular.'),
    Q('g4', `Superlativo de ${mmqI('bad')}:`, 'the worst', ['the baddest', 'the worse', 'the most bad'], 'bad → worse → the worst.'),
    Q('g5', `Complete: ${mmqI('A phone is ___ expensive than a pen.')}`, 'more', ['most', 'much', 'many'], 'Palavras longas usam <b>more</b>.'),
    Q('g6', `${mmqI('I hate rain.')} Significa…`, 'eu odeio chuva', ['eu amo chuva', 'eu prefiro chuva', 'eu espero a chuva'], `${mmqI('hate')} = odiar.`),
    Q('g7', `${mmqI('My favorite color is blue.')}`, 'minha cor favorita é azul', ['eu odeio azul', 'eu preciso de azul', 'meu céu é azul'], `${mmqI('favorite')} = favorito.`),
    Q('g8', `${mmqI('I prefer tea to coffee.')} O que a pessoa escolhe?`, 'chá', ['café', 'os dois igual', 'nenhum'], `${mmqI('prefer A to B')}: prefere A.`),
    Q('g9', `Qual frase explica uma escolha?`, 'I like it because it is cheap.', ['I like it but.', 'Because I like.', 'I because cheap it.'], `${mmqI('because')} = porque.`),
    Q('g10', `Qual palavra liga ideias que contrastam?`, 'but', ['because', 'and', 'so'], `${mmqI('but')} = mas.`),
    Q('g11', `${mmqI('cheap')} é o oposto de…`, 'expensive', ['small', 'old', 'slow'], 'barato ↔ caro.'),
    Q('g12', `Qual frase está certa?`, 'She is taller than me.', ['She is more tall than me.', 'She is tall than me.', 'She is tallest than me.'], 'tall → taller.'),
    Q('g13', `Se A custa $5 e B custa $8, qual é mais barato?`, 'A', ['B', 'os dois', 'nenhum'], '5 < 8.'),
    Q('g14', `${mmqI('the cheapest')} quer dizer…`, 'o mais barato de todos', ['mais barato que um', 'o mais caro', 'tão barato quanto'], 'Superlativo = entre todos.'),
  ],
};

MMQ_BANCOS['f07-5'] = {
  titulo: 'Planeje, escolha e descubra possibilidades',
  aprender: [
    { t: 'can = consegue · can\'t = não consegue', ex: 'She can swim. · He can\'t drive.' },
    { t: 'should = conselho · must = obrigação forte · have to = obrigação', ex: 'You should rest. · You must stop.' },
    { t: 'going to = plano de futuro', ex: 'I am going to travel next week.' },
    { t: 'Present Continuous = agora · Simple Present = hábito', ex: 'She is working. · She works every day.' },
  ],
  perguntas: [
    Q('h1', `${mmqI('She can swim.')}`, 'ela sabe/consegue nadar', ['ela não nada', 'ela deve nadar', 'ela vai nadar'], `${mmqI('can')} = consegue.`),
    Q('h2', `Resposta curta para ${mmqI('Can you swim?')} (não)`, 'No, I can\'t.', ['No, I don\'t.', 'No, I am not.', 'No, I can.'], 'Can → can\'t.'),
    Q('h3', `${mmqI('You should rest.')} é…`, 'um conselho', ['uma proibição', 'uma pergunta', 'uma ordem forte'], `${mmqI('should')} = deveria.`),
    Q('h4', `${mmqI('You mustn\'t smoke here.')} significa…`, 'é proibido fumar aqui', ['não precisa fumar', 'você deveria fumar', 'você pode fumar'], `${mmqI('mustn\'t')} = proibido.`),
    Q('h5', `${mmqI('You don\'t have to come.')} significa…`, 'não é obrigatório vir', ['é proibido vir', 'você deve vir', 'você pode vir sempre'], `${mmqI('don\'t have to')} = não precisa.`),
    Q('h6', `Complete: ${mmqI('I am ___ to visit Rome.')}`, 'going', ['go', 'goes', 'went'], `${mmqI('am going to')} + verbo.`),
    Q('h7', `${mmqI('They are going to play tomorrow.')} Quando?`, 'amanhã', ['ontem', 'agora', 'sempre'], 'going to = futuro.'),
    Q('h8', `Qual frase é "AGORA"?`, 'She is cooking.', ['She cooks.', 'She cooked.', 'She will cook.'], 'be + -ing = agora.'),
    Q('h9', `Qual frase é hábito?`, 'He plays football on Sundays.', ['He is playing football.', 'He played football.', 'He is going to play.'], 'on Sundays = habitual.'),
    Q('h10', `${mmqI('always')} significa…`, 'sempre', ['nunca', 'às vezes', 'raramente'], 'always = 100%.'),
    Q('h11', `Ordene da maior para a menor frequência: ${mmqI('never · always · sometimes')}`, 'always → sometimes → never', ['never → sometimes → always', 'sometimes → always → never', 'always → never → sometimes'], '100% → 50% → 0%.'),
    Q('h12', `Complete: ${mmqI('Does she ___ coffee?')}`, 'drink', ['drinks', 'drinking', 'drank'], 'Depois de does, verbo sem -s.'),
    Q('h13', `Complete: ${mmqI('He ___ like fish.')} (não)`, 'doesn\'t', ['don\'t', 'isn\'t', 'not'], 'He → doesn\'t.'),
    Q('h14', `${mmqI('I have to work on Monday.')}`, 'eu preciso trabalhar na segunda', ['eu posso trabalhar', 'eu trabalhei', 'eu não trabalho'], `${mmqI('have to')} = obrigação.`),
  ],
};

MMQ_BANCOS['f07-6'] = {
  titulo: 'Leia, escreva e utilize o inglês',
  aprender: [
    { t: 'Em placas e avisos, procure as palavras-chave', ex: 'Open · Closed · Exit · No parking' },
    { t: 'Convites: Would you like to…? Aceite ou recuse com educação', ex: 'Yes, I\'d love to! · Sorry, I can\'t.' },
    { t: 'Formulários: first name, last name, address, phone', ex: 'First name: Ana' },
    { t: 'Mensagens curtas: quem escreve, onde, o que espera', ex: 'See you at 6!' },
  ],
  perguntas: [
    Q('i1', `Uma porta com ${mmqI('Exit')} indica…`, 'saída', ['entrada', 'banheiro', 'caixa'], `${mmqI('exit')} = saída.`),
    Q('i2', `${mmqI('No parking')} significa…`, 'proibido estacionar', ['estacionamento grátis', 'estacione aqui', 'estacionamento coberto'], 'no + nome = proibido.'),
    Q('i3', `Como convidar alguém?`, 'Would you like to come to my party?', ['You come party.', 'Do party come you?', 'I like you party.'], `${mmqI('Would you like to…?')} = quer…?`),
    Q('i4', `Como aceitar um convite?`, 'Yes, I\'d love to!', ['No, I don\'t.', 'I am sorry, yes.', 'It is fine, no.'], `${mmqI('I\'d love to')} = adoraria.`),
    Q('i5', `Como recusar com educação?`, 'Sorry, I can\'t.', ['No!', 'I don\'t go.', 'Never.'], 'Sorry suaviza a recusa.'),
    Q('i6', 'Em um formulário, <i>Last name</i> é…', 'sobrenome', ['nome', 'apelido', 'endereço'], `${mmqI('last name')} = sobrenome.`),
    Q('i7', 'Em um formulário, <i>Address</i> é…', 'endereço', ['telefone', 'idade', 'e-mail'], `${mmqI('address')} = endereço.`),
    Q('i8', `${mmqI('See you at 6!')} quer dizer…`, 'nos vemos às 6', ['eu vi às 6', 'você é às 6', 'olhe às 6'], `${mmqI('See you')} = até já.`),
    Q('i9', `${mmqI('I\'m running late.')}`, 'estou atrasado', ['estou correndo', 'estou cedo', 'estou perdido'], 'running late = vou me atrasar.'),
    Q('i10', `Em remédio: ${mmqI('Take one pill twice a day.')}`, 'tome um comprimido duas vezes ao dia', ['tome duas pílulas por dia', 'tome um por semana', 'tome só à noite'], `${mmqI('twice a day')} = 2× ao dia.`),
    Q('i11', `${mmqI('Open 9 a.m. – 5 p.m.')} significa…`, 'aberto das 9h às 17h', ['aberto das 5h às 9h', 'fechado às 9h', 'aberto 24 horas'], 'a.m. = manhã; p.m. = tarde/noite.'),
    Q('i12', `Complete a resposta: ${mmqI('Can we meet at 3?')} → ${mmqI('___, see you then.')}`, 'Yes', ['No', 'Sorry', 'Never'], 'Concorda e confirma.'),
    Q('i13', `Qual frase confirma um encontro?`, 'See you on Friday at noon.', ['I eat on Friday.', 'Friday is a day.', 'Noon you Friday.'], 'dia + hora.'),
    Q('i14', 'Ao ler uma mensagem, o primeiro passo é…', 'ver quem escreve e o que pede', ['traduzir palavra por palavra', 'pular o começo', 'ler só o fim'], 'Quem, onde, o quê.'),
  ],
};

// ═════════════ FASE 08 ═════════════
MMQ_BANCOS['f08-1'] = {
  titulo: 'Animais, características e habitats',
  aprender: [
    { t: 'Habitat = onde o animal vive', ex: 'forest · desert · ocean · farm' },
    { t: 'Animais têm características', ex: 'The giraffe is tall. · A bird can fly.' },
    { t: 'Quem sou eu? Cada pista elimina possibilidades', ex: 'I live in the ocean. I can swim.' },
    { t: 'Quando o ambiente muda, os animais se afetam', ex: 'No water → no fish.' },
  ],
  perguntas: [
    Q('j1', `Onde vive um peixe?`, 'in the ocean (ou rio)', ['in the desert', 'in the tree', 'in the house'], `${mmqI('fish')} vive na água.`),
    Q('j2', `${mmqI('desert')} é…`, 'deserto', ['floresta', 'oceano', 'fazenda'], `${mmqI('desert')} = deserto.`),
    Q('j3', `${mmqI('forest')} é…`, 'floresta', ['deserto', 'cidade', 'montanha'], `${mmqI('forest')} = floresta.`),
    Q('j4', `Qual animal vive numa fazenda?`, 'cow', ['whale', 'camel', 'penguin'], `${mmqI('cow')} = vaca.`),
    Q('j5', `Qual animal vive no deserto?`, 'camel', ['cow', 'whale', 'frog'], `${mmqI('camel')} = camelo.`),
    Q('j6', `Qual animal voa?`, 'bird', ['fish', 'snake', 'turtle'], `${mmqI('A bird can fly.')}`),
    Q('j7', `${mmqI('The giraffe is tall.')} A girafa é…`, 'alta', ['baixa', 'lenta', 'pequena'], `${mmqI('tall')} = alto.`),
    Q('j8', `${mmqI('I live in cold places. I am white. I eat fish.')} Quem sou eu?`, 'polar bear (urso-polar)', ['camel', 'monkey', 'cow'], 'Frio + branco + peixe.'),
    Q('j9', `${mmqI('swim')} significa…`, 'nadar', ['voar', 'correr', 'pular'], `${mmqI('swim')} = nadar.`),
    Q('j10', `Complete: ${mmqI('Fish live ___ water.')}`, 'in', ['on', 'at', 'under'], `${mmqI('live in')}.`),
    Q('j11', `Se um lago seca, o que acontece com os peixes?`, 'eles perdem o habitat', ['ficam mais felizes', 'nada muda', 'começam a voar'], 'Habitat em perigo.'),
    Q('j12', `${mmqI('Penguins can\'t fly.')}`, 'pinguins não voam', ['pinguins voam', 'pinguins são rápidos no ar', 'pinguins não nadam'], `${mmqI('can\'t')} = não consegue.`),
    Q('j13', `Complete: ${mmqI('A frog lives near ___.')}`, 'water', ['sand', 'snow', 'fire'], 'Sapo vive perto da água.'),
    Q('j14', `${mmqI('wild animals')} são…`, 'animais selvagens', ['animais domésticos', 'animais pequenos', 'animais de brinquedo'], `${mmqI('wild')} = selvagem.`),
  ],
};

MMQ_BANCOS['f08-2'] = {
  titulo: 'Países, nacionalidades e idiomas',
  aprender: [
    { t: 'País, nacionalidade e idioma NÃO são a mesma coisa', ex: 'Brazil · Brazilian · Portuguese' },
    { t: 'Nacionalidade e idioma levam maiúscula', ex: 'She is French. She speaks French.' },
    { t: 'Origem: from · Língua: speak', ex: 'I am from Spain. I speak Spanish.' },
    { t: 'Uma pessoa pode falar mais de um idioma', ex: 'He speaks English and German.' },
  ],
  perguntas: [
    Q('k1', `Nacionalidade de quem é do Brasil:`, 'Brazilian', ['Brazil', 'Portuguese', 'Brasil'], 'País: Brazil. Nacionalidade: Brazilian.'),
    Q('k2', `Idioma falado no Brasil:`, 'Portuguese', ['Brazilian', 'Brazil', 'Brazilish'], `${mmqI('Portuguese')} é o idioma.`),
    Q('k3', `Complete: ${mmqI('I am ___ Mexico.')}`, 'from', ['in', 'at', 'on'], `${mmqI('be from')} = ser de.`),
    Q('k4', `Complete: ${mmqI('She ___ French.')}`, 'speaks', ['speak', 'says', 'tells'], `${mmqI('speak')} + idioma.`),
    Q('k5', `Nacionalidade de quem é da França:`, 'French', ['France', 'Francish', 'Franch'], `${mmqI('France → French')}.`),
    Q('k6', `Idioma da Alemanha:`, 'German', ['Germany', 'Germanic', 'Deutsch'], `${mmqI('Germany → German')}.`),
    Q('k7', `Nacionalidade de quem é do Japão:`, 'Japanese', ['Japan', 'Japanish', 'Japaner'], `${mmqI('Japan → Japanese')}.`),
    Q('k8', `Complete: ${mmqI('He is from Italy. He is ___.')}`, 'Italian', ['Italy', 'Italish', 'Itali'], `${mmqI('Italy → Italian')}.`),
    Q('k9', `${mmqI('He speaks English and Spanish.')} Quantos idiomas?`, '2', ['1', '3', '0'], 'English + Spanish.'),
    Q('k10', `Qual pergunta é sobre origem?`, 'Where are you from?', ['What do you speak?', 'How old are you?', 'Who are you?'], `${mmqI('Where are you from?')}.`),
    Q('k11', `Qual pergunta é sobre idioma?`, 'What languages do you speak?', ['Where are you from?', 'What is your name?', 'How are you?'], 'languages = idiomas.'),
    Q('k12', `Idioma da Espanha:`, 'Spanish', ['Spain', 'Spanian', 'Espanol'], `${mmqI('Spain → Spanish')}.`),
    Q('k13', `Qual frase está certa?`, 'I am Brazilian.', ['I am Brazil.', 'I am brazilian country.', 'I Brazilian.'], 'Nacionalidade = adjetivo com maiúscula.'),
    Q('k14', `Nacionalidade de quem é dos Estados Unidos:`, 'American', ['America', 'Unitedish', 'USA'], `${mmqI('the USA → American')}.`),
  ],
};

MMQ_BANCOS['f08-3'] = {
  titulo: 'Clima, estações e natureza',
  aprender: [
    { t: 'Como está o tempo? It is…', ex: 'It is sunny. · It is raining.' },
    { t: 'Quatro estações', ex: 'spring · summer · autumn · winter' },
    { t: 'Temperatura: hot, warm, cool, cold', ex: 'It is 35 degrees. It is hot.' },
    { t: 'Previsão tem consequência', ex: 'It will rain → take an umbrella.' },
  ],
  perguntas: [
    Q('l1', `${mmqI('It is sunny.')}`, 'está ensolarado', ['está chovendo', 'está nevando', 'está ventando'], `${mmqI('sunny')} = ensolarado.`),
    Q('l2', `${mmqI('It is raining.')}`, 'está chovendo', ['está nevando', 'está quente', 'está nublado'], `${mmqI('rain')} = chuva.`),
    Q('l3', `${mmqI('It is snowing.')}`, 'está nevando', ['está chovendo', 'está ensolarado', 'está seco'], `${mmqI('snow')} = neve.`),
    Q('l4', `Estação mais fria:`, 'winter', ['summer', 'spring', 'autumn'], `${mmqI('winter')} = inverno.`),
    Q('l5', `Estação em que as flores aparecem:`, 'spring', ['winter', 'summer', 'autumn'], `${mmqI('spring')} = primavera.`),
    Q('l6', `Estação em que as folhas caem (EUA: fall):`, 'autumn', ['spring', 'summer', 'winter'], `${mmqI('autumn')} = outono.`),
    Q('l7', `${mmqI('It is 35 degrees.')} Está…`, 'muito quente', ['frio', 'fresco', 'congelando'], '35 graus = hot.'),
    Q('l8', `${mmqI('It is cloudy.')}`, 'está nublado', ['está ensolarado', 'está ventando', 'está seco'], `${mmqI('cloud')} = nuvem.`),
    Q('l9', `Previsão: ${mmqI('It will rain tomorrow.')} O que levar?`, 'umbrella (guarda-chuva)', ['sunglasses', 'sandals', 'a kite'], 'Chuva → guarda-chuva.'),
    Q('l10', `${mmqI('windy')} significa…`, 'ventoso', ['úmido', 'nublado', 'seco'], `${mmqI('wind')} = vento.`),
    Q('l11', `Complete: ${mmqI('It ___ cold in winter.')}`, 'is', ['are', 'am', 'have'], 'It is.'),
    Q('l12', `Pergunta sobre o clima:`, 'What is the weather like?', ['Who is the weather?', 'Where is the weather?', 'How old is the weather?'], `${mmqI('weather')} = clima/tempo.`),
    Q('l13', `${mmqI('Leaves fall in autumn.')}`, 'as folhas caem no outono', ['as folhas nascem no inverno', 'a neve cai no outono', 'as flores caem no verão'], `${mmqI('leaves')} = folhas.`),
    Q('l14', `Qual é o oposto de ${mmqI('hot')}?`, 'cold', ['warm', 'sunny', 'windy'], 'hot ↔ cold.'),
  ],
};

MMQ_BANCOS['f08-4'] = {
  titulo: 'Pronomes objeto e relações',
  aprender: [
    { t: 'Sujeito FAZ a ação; objeto RECEBE', ex: 'Ana helps Tom.', pt: 'Ana faz · Tom recebe' },
    { t: 'Pronomes objeto: me, you, him, her, it, us, them', ex: 'Ana helps him.' },
    { t: 'Eles vêm DEPOIS do verbo ou de uma preposição', ex: 'Call me. · Come with us.' },
    { t: 'Troque pelo pronome que combina com quem foi substituído', ex: 'Tom → him · Mia → her · the dogs → them' },
  ],
  perguntas: [
    Q('m1', `Troque ${mmqI('Tom')} por pronome: ${mmqI('I know Tom.')}`, 'I know him.', ['I know he.', 'I know her.', 'I know them.'], 'Homem → him.'),
    Q('m2', `Troque ${mmqI('Mia')}: ${mmqI('We love Mia.')}`, 'We love her.', ['We love she.', 'We love him.', 'We love it.'], 'Mulher → her.'),
    Q('m3', `Troque ${mmqI('the dogs')}: ${mmqI('She feeds the dogs.')}`, 'She feeds them.', ['She feeds they.', 'She feeds it.', 'She feeds us.'], 'Plural → them.'),
    Q('m4', `Troque ${mmqI('the book')}: ${mmqI('I read the book.')}`, 'I read it.', ['I read him.', 'I read them.', 'I read her.'], 'Coisa singular → it.'),
    Q('m5', `Complete: ${mmqI('Please call ___.')} (a mim)`, 'me', ['I', 'my', 'mine'], 'Objeto: me.'),
    Q('m6', `Complete: ${mmqI('Come with ___!')} (nós)`, 'us', ['we', 'our', 'ours'], 'Objeto: us.'),
    Q('m7', `Qual frase está certa?`, 'He gave it to her.', ['He gave it to she.', 'Him gave it to her.', 'He gave it to they.'], 'Depois de to: her.'),
    Q('m8', `Em ${mmqI('Ana helps Tom')}, quem RECEBE a ajuda?`, 'Tom', ['Ana', 'ninguém', 'os dois'], 'O objeto recebe.'),
    Q('m9', `Em ${mmqI('Ana helps Tom')}, quem FAZ a ação?`, 'Ana', ['Tom', 'ninguém', 'os dois'], 'O sujeito faz.'),
    Q('m10', `Qual é pronome SUJEITO?`, 'she', ['her', 'him', 'them'], 'she → sujeito; her → objeto.'),
    Q('m11', `Corrija: ${mmqI('Give the keys to I.')}`, 'Give the keys to me.', ['Give the keys to my.', 'Give the keys to mine.', 'Give the keys I to.'], 'Depois de preposição: me.'),
    Q('m12', `Corrija: ${mmqI('Her likes pizza.')}`, 'She likes pizza.', ['Her like pizza.', 'Hers likes pizza.', 'She like pizza.'], 'Sujeito: she.'),
    Q('m13', `Qual pronome substitui ${mmqI('you and me')}?`, 'us', ['them', 'her', 'it'], 'Você + eu = nós → us.'),
    Q('m14', `${mmqI('Tell them the truth.')} O que se diz a eles?`, 'a verdade', ['uma história', 'nada', 'o nome'], `${mmqI('truth')} = verdade.`),
  ],
};

MMQ_BANCOS['f08-5'] = {
  titulo: 'Sintomas comuns e situações de saúde',
  aprender: [
    { t: 'Dor: I have a + parte do corpo + ache', ex: 'I have a headache. · I have a stomachache.' },
    { t: 'Também: My + parte do corpo + hurts', ex: 'My throat hurts.' },
    { t: 'Sintomas comuns: fever, cough, cold, sore throat', ex: 'She has a fever.' },
    { t: 'Em consulta: o que dói? desde quando? tome isto', ex: 'Since when? · Take this twice a day.' },
  ],
  perguntas: [
    Q('n1', `${mmqI('I have a headache.')}`, 'estou com dor de cabeça', ['estou com dor de barriga', 'estou com febre', 'estou com tosse'], `${mmqI('head')} = cabeça.`),
    Q('n2', `${mmqI('stomachache')} é…`, 'dor de barriga/estômago', ['dor de cabeça', 'dor de dente', 'dor nas costas'], `${mmqI('stomach')} = estômago.`),
    Q('n3', `${mmqI('She has a fever.')}`, 'ela está com febre', ['ela está com fome', 'ela está com sono', 'ela está com tosse'], `${mmqI('fever')} = febre.`),
    Q('n4', `${mmqI('cough')} é…`, 'tosse', ['espirro', 'febre', 'dor'], `${mmqI('cough')} = tosse.`),
    Q('n5', `${mmqI('My throat hurts.')}`, 'minha garganta dói', ['minha cabeça dói', 'meu pé dói', 'meu braço dói'], `${mmqI('throat')} = garganta.`),
    Q('n6', `Complete: ${mmqI('My feet ___.')}`, 'hurt', ['hurts', 'is hurt', 'hurting'], 'Plural (feet): hurt.'),
    Q('n7', `Complete: ${mmqI('My back ___.')}`, 'hurts', ['hurt', 'hurting', 'are hurt'], 'Singular: hurts.'),
    Q('n8', `Quem trata dentes?`, 'dentist', ['doctor', 'nurse', 'pharmacist'], `${mmqI('dentist')} = dentista.`),
    Q('n9', `Onde se compra remédio?`, 'at the pharmacy', ['at the bakery', 'at the bank', 'at the library'], `${mmqI('pharmacy')} = farmácia.`),
    Q('n10', `Pergunta do médico:`, 'What is the matter?', ['What is your car?', 'Where is the hospital?', 'Who is the doctor?'], 'O que houve?'),
    Q('n11', `${mmqI('Take one pill twice a day.')}`, 'tome um comprimido duas vezes ao dia', ['tome dois comprimidos por dia', 'tome uma vez por semana', 'não tome'], `${mmqI('pill')} = comprimido.`),
    Q('n12', `${mmqI('You should rest and drink water.')} É…`, 'um conselho', ['uma proibição', 'uma pergunta', 'um aviso de preço'], `${mmqI('should')}.`),
    Q('n13', `Quem tem tosse e febre provavelmente está…`, 'doente (sick)', ['feliz', 'rico', 'atrasado'], `${mmqI('sick')} = doente.`),
    Q('n14', `Complete: ${mmqI('He ___ a cold.')}`, 'has', ['have', 'is', 'are'], 'He → has.'),
  ],
};

MMQ_BANCOS['f08-6'] = {
  titulo: 'Grande investigação: conecte tudo',
  aprender: [
    { t: 'Nesta etapa as pistas se cruzam', ex: 'país + idioma + clima + saúde' },
    { t: 'Leia tudo antes de decidir; cada pista elimina algo', ex: 'He is from Spain → Spanish' },
    { t: 'Use os pronomes para não repetir nomes', ex: 'Ana is sick. We help her.' },
    { t: 'Organize os acontecimentos em ordem', ex: 'First · then · after that' },
  ],
  perguntas: [
    Q('o1', `${mmqI('Léa is from France. She speaks French.')} Nacionalidade?`, 'French', ['France', 'Spanish', 'Frenchy'], 'France → French.'),
    Q('o2', `Quem está com tosse deveria…`, 'rest (descansar)', ['swim', 'run fast', 'ignore it'], `${mmqI('rest')} = descansar.`),
    Q('o3', `${mmqI('It is winter, and it is snowing.')} Que roupa?`, 'a warm coat', ['shorts', 'sandals', 'a swimsuit'], 'Neve → casaco quente.'),
    Q('o4', `${mmqI('Tom is a doctor from Japan. He speaks Japanese and English.')} Quantos idiomas?`, '2', ['1', '3', '4'], 'Japanese + English.'),
    Q('o5', `${mmqI('We help them.')} Os pronomes mostram que…`, 'nós ajudamos eles', ['eles nos ajudam', 'eu ajudo você', 'ela nos ajuda'], 'we = sujeito; them = objeto.'),
    Q('o6', `Se um lago seca, os peixes…`, 'perdem o habitat', ['voam', 'ficam mais gordos', 'viram pássaros'], 'Habitat em perigo.'),
    Q('o7', `Ordene: ${mmqI('1) The doctor helps her. 2) She has a fever. 3) She feels better.')}`, '2 → 1 → 3', ['1 → 2 → 3', '3 → 2 → 1', '2 → 3 → 1'], 'Sintoma, ajuda, melhora.'),
    Q('o8', `${mmqI('Ana is Brazilian but she lives in Spain.')} Onde Ana mora?`, 'na Espanha', ['no Brasil', 'na França', 'na Itália'], `${mmqI('live in')} = morar em.`),
    Q('o9', `Qual pista elimina o camelo?`, 'It lives in the ocean.', ['It lives in the desert.', 'It is big.', 'It has legs.'], 'Camelo não vive no oceano.'),
    Q('o10', `Complete: ${mmqI('Give the medicine to ___.')} (ela)`, 'her', ['she', 'hers', 'herself'], 'Objeto: her.'),
    Q('o11', `${mmqI('It is hot and sunny.')} Onde um urso-polar NÃO sobreviveria bem?`, 'neste clima', ['na neve', 'no gelo', 'no frio'], 'Urso-polar vive no frio.'),
    Q('o12', `Quem diz "I'm from Mexico" fala provavelmente…`, 'Spanish', ['French', 'German', 'Japanese'], 'México → espanhol.'),
    Q('o13', 'Para resolver um caso com várias pistas, você…', 'cruza as informações e elimina o que não combina', ['usa só a primeira pista', 'chuta', 'ignora o texto'], 'Cada pista elimina possibilidades.'),
    Q('o14', `${mmqI('The weather changed, so the animals moved.')} Por que se moveram?`, 'porque o tempo mudou', ['porque estavam felizes', 'porque era noite', 'sem motivo'], `${mmqI('so')} = então.`),
  ],
};
