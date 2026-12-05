      // ══════════════════════════════════════════════════════════════════
      // HEAR IT — SISTEMA COMPLETO
      // Treina compreensão auditiva de reduções e connected speech
      // ══════════════════════════════════════════════════════════════════

      const HI_COLOR = '#6b4fa0';
      const HI_COLOR_DIM = 'rgba(107,79,160,0.08)';
      const HI_COLOR_MID = 'rgba(107,79,160,0.18)';

      const HI_SEASONS = [
        { id: 's1', name: 'Core Listening', icon: '🎧', desc: 'Reduções essenciais do inglês falado cotidiano.' },
        { id: 's2', name: 'Everyday English', icon: '💬', desc: 'Conversas naturais entre amigos e colegas.' },
        { id: 's3', name: 'Movies & Series', icon: '🎬', desc: 'Fala de personagens em diálogos reais.' },
        { id: 's4', name: 'Games', icon: '🎮', desc: 'Comunicação rápida entre jogadores.' },
        { id: 's5', name: 'Podcasts', icon: '🎙️', desc: 'Fala espontânea de apresentadores e convidados.' },
      ];

      const HI_CATEGORIES = [
        { id: 'reduction', icon: '🔊', label: 'Reduções' },
        { id: 'vocabulary', icon: '📖', label: 'Vocabulário' },
        { id: 'iconic', icon: '🎬', label: 'Frases Icônicas' },
        { id: 'expression', icon: '🔗', label: 'Expressões' },
        { id: 'connected', icon: '⚡', label: 'Connected Speech' },
      ];

      const HI_REDUCTIONS = [
        {
          id: 'gonna',
          category: 'reduction',
          spoken: 'gonna',
          formal: 'going to',
          season: 0,
          discovery: {
            sentence: "I'm gonna call him later.",
            pt: 'Vou ligar para ele mais tarde.',
            note: 'Muito comum em conversas naturais. Quase nunca aparece na escrita formal.',
          },
          rounds: [
            {
              audio: "I'm gonna call him later.",
              question: 'O que essa pessoa pretende fazer?',
              options: ['Comprar algo', 'Ligar para alguém', 'Dormir', 'Sair de casa'],
              answer: 1,
              recognize_question: 'Qual parte indica uma ação futura?',
              recognize_options: ['call', 'him', 'later', 'gonna'],
              recognize_answer: 3,
              formal: "I'm going to call him later.",
              new_audio: "They're gonna love this.",
              new_question: 'O que essa pessoa acredita?',
              new_options: ['Eles vão amar isso', 'Eles já sabem disso', 'Eles vão rejeitar isso', 'Eles esqueceram disso'],
              new_answer: 0,
              feedback: '"gonna" = going to. Indica ação futura planejada.',
            },
            {
              audio: "We're gonna leave soon.",
              question: 'O que esse grupo planeja fazer?',
              options: ['Chegar em breve', 'Partir em breve', 'Esperar mais', 'Voltar depois'],
              answer: 1,
              recognize_question: 'Qual palavra indica planejamento futuro?',
              recognize_options: ['gonna', 'leave', 'soon', "we're"],
              recognize_answer: 0,
              formal: "We're going to leave soon.",
              new_audio: "She's gonna finish the project tonight.",
              new_question: 'Quando ela pretende terminar?',
              new_options: ['Amanhã cedo', 'Esta noite', 'Semana que vem', 'Agora mesmo'],
              new_answer: 1,
              feedback: 'Mesma função: ação futura. "gonna" substitui "going to" em qualquer contexto falado.',
            },
          ],
        },
        {
          id: 'wanna',
          category: 'reduction',
          spoken: 'wanna',
          formal: 'want to',
          season: 0,
          discovery: {
            sentence: 'Do you wanna grab some food?',
            pt: 'Você quer pegar uma comida?',
            note: 'Redução naturalíssima. Aparece em praticamente toda conversa cotidiana.',
          },
          rounds: [
            {
              audio: 'Do you wanna grab some food?',
              question: 'O que essa pessoa está propondo?',
              options: ['Ir a uma festa', 'Comer algo juntos', 'Comprar mantimentos', 'Cozinhar em casa'],
              answer: 1,
              recognize_question: 'Qual palavra expressa desejo ou vontade?',
              recognize_options: ['grab', 'some', 'wanna', 'food'],
              recognize_answer: 2,
              formal: 'Do you want to grab some food?',
              new_audio: 'I wanna see that movie.',
              new_question: 'O que essa pessoa quer fazer?',
              new_options: ['Assistir a um filme', 'Comprar um ingresso', 'Dirigir ao cinema', 'Ler sobre um filme'],
              new_answer: 0,
              feedback: '"wanna" = want to. Expressa desejo ou vontade.',
            },
            {
              audio: "I don't wanna be late.",
              question: 'Com o que essa pessoa se preocupa?',
              options: ['Perder o ônibus', 'Chegar atrasada', 'Dormir cedo', 'Esquecer algo'],
              answer: 1,
              recognize_question: 'Qual chunk expressa falta de desejo?',
              recognize_options: ["don't wanna", 'be late', "I don't", 'wanna be'],
              recognize_answer: 0,
              formal: "I don't want to be late.",
              new_audio: "She doesn't wanna talk about it.",
              new_question: 'O que ela prefere evitar?',
              new_options: ['Falar sobre o assunto', 'Sair de casa', 'Pedir desculpas', 'Voltar ao trabalho'],
              new_answer: 0,
              feedback: '"don\'t wanna" = don\'t want to. Negação de desejo.',
            },
          ],
        },
        {
          id: 'gotta',
          category: 'reduction',
          spoken: 'gotta',
          formal: 'got to / have to',
          season: 0,
          discovery: {
            sentence: 'I gotta go now.',
            pt: 'Eu tenho que ir agora.',
            note: 'Expressa obrigação ou necessidade urgente. Muito comum em despedidas rápidas.',
          },
          rounds: [
            {
              audio: 'I gotta go now.',
              question: 'O que essa pessoa precisa fazer?',
              options: ['Ficar mais um pouco', 'Ir embora agora', 'Ligar para alguém', 'Comer algo'],
              answer: 1,
              recognize_question: 'Qual palavra indica obrigação ou necessidade?',
              recognize_options: ['now', 'gotta', 'go', 'I'],
              recognize_answer: 1,
              formal: 'I have to go now.',
              new_audio: 'We gotta find a solution fast.',
              new_question: 'O que eles precisam fazer rapidamente?',
              new_options: ['Encontrar uma solução', 'Pedir ajuda', 'Descansar um pouco', 'Cancelar o plano'],
              new_answer: 0,
              feedback: '"gotta" = have got to / have to. Indica obrigação ou necessidade.',
            },
          ],
        },
        {
          id: 'kinda',
          category: 'reduction',
          spoken: 'kinda',
          formal: 'kind of',
          season: 0,
          discovery: {
            sentence: "It's kinda weird, honestly.",
            pt: 'É meio estranho, honestamente.',
            note: 'Suaviza afirmações. Equivale a "meio que", "um pouco" ou "de certa forma".',
          },
          rounds: [
            {
              audio: "It's kinda weird, honestly.",
              question: 'Como essa pessoa descreve a situação?',
              options: ['Completamente normal', 'Um pouco estranha', 'Muito chocante', 'Muito divertida'],
              answer: 1,
              recognize_question: 'Qual palavra suaviza a descrição?',
              recognize_options: ['kinda', "it's", 'weird', 'honestly'],
              recognize_answer: 0,
              formal: "It's kind of weird, honestly.",
              new_audio: "I'm kinda tired today.",
              new_question: 'Como ela está se sentindo?',
              new_options: ['Completamente descansada', 'Um pouco cansada', 'Muito animada', 'Bem feliz'],
              new_answer: 1,
              feedback: '"kinda" = kind of. Suaviza adjetivos e descrições.',
            },
          ],
        },
        {
          id: 'lemme',
          category: 'reduction',
          spoken: 'lemme',
          formal: 'let me',
          season: 0,
          discovery: {
            sentence: 'Lemme check that real quick.',
            pt: 'Deixa eu verificar isso rapidinho.',
            note: 'Muito usado para pedir permissão ou espaço para fazer algo.',
          },
          rounds: [
            {
              audio: 'Lemme check that real quick.',
              question: 'O que essa pessoa quer fazer?',
              options: ['Verificar algo rapidamente', 'Explicar a situação', 'Pedir ajuda', 'Esperar mais um pouco'],
              answer: 0,
              recognize_question: 'Qual chunk pede permissão para agir?',
              recognize_options: ['check that', 'real quick', 'lemme', 'that real'],
              recognize_answer: 2,
              formal: 'Let me check that real quick.',
              new_audio: 'Lemme know if you need anything.',
              new_question: 'O que ela está oferecendo?',
              new_options: ['Avisar caso precise de algo', 'Comprar algo para ela', 'Verificar o pedido', 'Cancelar o plano'],
              new_answer: 0,
              feedback: '"lemme" = let me. Pede espaço ou permissão para agir.',
            },
          ],
        },
        {
          id: 'gimme',
          category: 'reduction',
          spoken: 'gimme',
          formal: 'give me',
          season: 0,
          discovery: {
            sentence: "Gimme a second, I'm almost done.",
            pt: 'Me dá um segundo, já vou terminar.',
            note: 'Pedido casual e direto. Tom informal — nunca use em contextos formais.',
          },
          rounds: [
            {
              audio: "Gimme a second, I'm almost done.",
              question: 'O que essa pessoa está pedindo?',
              options: ['Um favor específico', 'Um momento de espera', 'Uma explicação', 'Uma segunda chance'],
              answer: 1,
              recognize_question: 'Qual chunk faz um pedido direto?',
              recognize_options: ["I'm almost", 'a second', 'gimme', 'almost done'],
              recognize_answer: 2,
              formal: "Give me a second, I'm almost done.",
              new_audio: 'Gimme the remote, please.',
              new_question: 'O que ela quer receber?',
              new_options: ['O controle remoto', 'Um copo de água', 'O telefone', 'As chaves'],
              new_answer: 0,
              feedback: '"gimme" = give me. Pedido direto e casual.',
            },
          ],
        },
        {
          id: 'outta',
          category: 'reduction',
          spoken: 'outta',
          formal: 'out of',
          season: 0,
          discovery: {
            sentence: "We're outta time.",
            pt: 'Estamos sem tempo.',
            note: '"Out of" vira "outta" na fala rápida. Indica ausência ou falta de algo.',
          },
          rounds: [
            {
              audio: "We're outta time.",
              question: 'Qual é o problema?',
              options: ['Chegaram tarde', 'Não têm mais tempo', 'Perderam o prazo', 'Estão atrasados'],
              answer: 1,
              recognize_question: 'Qual chunk indica falta ou ausência?',
              recognize_options: ["we're", 'outta', 'time', 'outta time'],
              recognize_answer: 1,
              formal: "We're out of time.",
              new_audio: "I'm outta here.",
              new_question: 'O que essa pessoa está fazendo?',
              new_options: ['Chegando ao local', 'Indo embora', 'Ficando para ajudar', 'Procurando algo'],
              new_answer: 1,
              feedback: '"outta" = out of. Indica ausência, saída ou falta.',
            },
          ],
        },
        {
          id: 'didja',
          category: 'reduction',
          spoken: 'didja',
          formal: 'did you',
          season: 0,
          discovery: {
            sentence: 'Didja hear what he said?',
            pt: 'Você ouviu o que ele disse?',
            note: 'Fusão rápida de "did you". Aparece muito em perguntas casuais e rápidas.',
          },
          rounds: [
            {
              audio: 'Didja hear what he said?',
              question: 'O que essa pessoa está perguntando?',
              options: ['Se você viu algo', 'Se você ouviu algo', 'Se você entendeu', 'Se você concordou'],
              answer: 1,
              recognize_question: 'Qual chunk inicia uma pergunta no passado?',
              recognize_options: ['hear', 'what', 'didja', 'he said'],
              recognize_answer: 2,
              formal: 'Did you hear what he said?',
              new_audio: 'Didja finish your homework?',
              new_question: 'Sobre o que é a pergunta?',
              new_options: ['Se terminou a tarefa', 'Se entendeu a aula', 'Se foi à escola', 'Se estudou ontem'],
              new_answer: 0,
              feedback: '"didja" = did you. Fusão rápida em perguntas casuais.',
            },
          ],
        },
        {
          id: 'cause',
          category: 'reduction',
          spoken: 'cause',
          formal: 'because',
          season: 0,
          discovery: {
            sentence: 'I left early cause I was tired.',
            pt: 'Saí cedo porque estava cansado.',
            note: 'Encurtamento natural de "because". Aparece constantemente em fala informal.',
          },
          rounds: [
            {
              audio: 'I left early cause I was tired.',
              question: 'Por que essa pessoa foi embora cedo?',
              options: ['Estava com pressa', 'Estava cansada', 'Tinha compromisso', 'Não gostou do lugar'],
              answer: 1,
              recognize_question: 'Qual palavra conecta a causa ao efeito?',
              recognize_options: ['left', 'early', 'cause', 'tired'],
              recognize_answer: 2,
              formal: 'I left early because I was tired.',
              new_audio: 'She is upset cause nobody called her.',
              new_question: 'Por que ela está chateada?',
              new_options: ['Ninguém a chamou', 'Perdeu algo importante', 'Chegou atrasada', 'Esqueceu algo'],
              new_answer: 0,
              feedback: '"cause" = because. Conecta causa e efeito de forma informal.',
            },
          ],
        },
        {
          id: 'dunno',
          category: 'reduction',
          spoken: 'dunno',
          formal: "don't know",
          season: 0,
          discovery: {
            sentence: 'I dunno, maybe tomorrow.',
            pt: 'Não sei, talvez amanhã.',
            note: 'Fusão extremamente comum de "I don\'t know". Muito usado em respostas vagas.',
          },
          rounds: [
            {
              audio: 'I dunno, maybe tomorrow.',
              question: 'Qual é o nível de certeza dessa pessoa?',
              options: ['Muito certa', 'Incerta ou imprecisa', 'Completamente segura', 'Decidida'],
              answer: 1,
              recognize_question: 'Qual chunk expressa incerteza?',
              recognize_options: ['maybe', 'dunno', 'tomorrow', 'I dunno'],
              recognize_answer: 3,
              formal: "I don't know, maybe tomorrow.",
              new_audio: 'Dunno if that is a good idea.',
              new_question: 'Como ela avalia a ideia?',
              new_options: ['Acha ótima', 'Não tem certeza', 'Discorda fortemente', 'Concorda plenamente'],
              new_answer: 1,
              feedback: '"dunno" = don\'t know. Expressa incerteza de forma muito natural.',
            },
          ],
        },
        {
          id: 'find_voc',
          category: 'vocabulary',
          spoken: 'find',
          formal: 'achar / considerar',
          season: 0,
          discovery: {
            sentence: 'I find this movie boring.',
            pt: 'Eu acho esse filme chato.',
            note: '"find" geralmente é traduzido como "encontrar", mas aqui significa "achar/considerar". Brasileiro tende a esperar um sentido de busca e se perde no significado real da frase.',
          },
          rounds: [
            {
              audio: 'I find this movie boring.',
              question: 'O que essa pessoa está expressando?',
              options: ['Que perdeu o filme', 'Sua opinião sobre o filme', 'Que vai procurar o filme', 'Que encontrou o filme'],
              answer: 1,
              recognize_question: 'Qual palavra introduz uma opinião, não uma busca?',
              recognize_options: ['movie', 'boring', 'find', 'this'],
              recognize_answer: 2,
              formal: 'I think this movie is boring.',
              new_audio: 'She finds his jokes annoying.',
              new_question: 'O que ela pensa sobre as piadas dele?',
              new_options: ['Que são divertidas', 'Que são irritantes', 'Que não existem', 'Que são raras'],
              new_answer: 1,
              feedback: '"find" + adjetivo = opinião/julgamento, não busca física.',
            },
          ],
        },
        {
          id: 'lack',
          category: 'vocabulary',
          spoken: 'lack',
          formal: 'falta de',
          season: 0,
          discovery: {
            sentence: 'He has a lack of experience.',
            pt: 'Ele tem uma falta de experiência.',
            note: '"lack" não é um verbo de "falhar" ou "fracassar" como brasileiro pode supor pelo som. É um substantivo/verbo que indica ausência ou falta de algo.',
          },
          rounds: [
            {
              audio: 'He has a lack of experience.',
              question: 'O que esse homem não possui o suficiente?',
              options: ['Dinheiro', 'Experiência', 'Tempo', 'Paciência'],
              answer: 1,
              recognize_question: 'Qual palavra indica ausência de algo?',
              recognize_options: ['has', 'lack', 'experience', 'he'],
              recognize_answer: 1,
              formal: "He doesn't have enough experience.",
              new_audio: "There's a lack of information about this topic.",
              new_question: 'O que está faltando sobre esse assunto?',
              new_options: ['Informação', 'Interesse', 'Dinheiro', 'Tempo'],
              new_answer: 0,
              feedback: '"lack of" = falta de. Indica ausência ou escassez de algo.',
            },
          ],
        },
        {
          id: 'disturbing',
          category: 'vocabulary',
          spoken: 'disturbing',
          formal: 'perturbador',
          season: 0,
          discovery: {
            sentence: 'That news was disturbing.',
            pt: 'Aquela notícia foi perturbadora.',
            note: 'Brasileiro tende a associar "disturbing" a "disturbar/incomodar levemente", mas o sentido real é muito mais forte: algo perturbador, angustiante ou chocante.',
          },
          rounds: [
            {
              audio: 'That news was disturbing.',
              question: 'Como essa pessoa reagiu à notícia?',
              options: ['Ficou indiferente', 'Ficou perturbada', 'Ficou animada', 'Não entendeu'],
              answer: 1,
              recognize_question: 'Qual palavra expressa um impacto emocional forte?',
              recognize_options: ['that', 'news', 'was', 'disturbing'],
              recognize_answer: 3,
              formal: 'That news was upsetting and unsettling.',
              new_audio: 'The movie had some disturbing scenes.',
              new_question: 'Como eram as cenas do filme?',
              new_options: ['Divertidas', 'Perturbadoras', 'Sem importância', 'Engraçadas'],
              new_answer: 1,
              feedback: '"disturbing" = perturbador, angustiante. Sentido muito mais forte do que "incomodar".',
            },
          ],
        },
        {
          id: 'worth',
          category: 'vocabulary',
          spoken: 'worth',
          formal: 'vale a pena',
          season: 0,
          discovery: {
            sentence: 'This movie is worth watching.',
            pt: 'Esse filme vale a pena ver.',
            note: '"worth" não tem tradução direta de uma palavra só em português, o que confunde brasileiros. A estrutura "worth + -ing" expressa "vale a pena fazer algo".',
          },
          rounds: [
            {
              audio: 'This movie is worth watching.',
              question: 'O que essa pessoa recomenda?',
              options: ['Evitar o filme', 'Assistir ao filme', 'Esperar a sequência', 'Ler o livro'],
              answer: 1,
              recognize_question: 'Qual chunk expressa recomendação de valor?',
              recognize_options: ['this movie', 'is worth', 'watching', 'movie is'],
              recognize_answer: 1,
              formal: "This movie deserves to be watched / it's a good use of your time.",
              new_audio: 'Is it worth the price?',
              new_question: 'O que essa pessoa quer saber?',
              new_options: ['Se o preço é justo pelo benefício', 'Se está em promoção', 'Se ainda existe', 'Se é caro de manter'],
              new_answer: 0,
              feedback: '"worth" = vale a pena / tem valor equivalente a. Estrutura comum: worth + -ing ou worth + substantivo.',
            },
          ],
        },
        {
          id: 'deal',
          category: 'vocabulary',
          spoken: 'deal',
          formal: 'lidar com',
          season: 0,
          discovery: {
            sentence: 'I need to deal with this problem.',
            pt: 'Eu preciso lidar com esse problema.',
            note: 'Brasileiro associa "deal" só a "negócio" ou "acordo", mas "deal with" é um phrasal verb muito comum que significa "lidar com, resolver, enfrentar".',
          },
          rounds: [
            {
              audio: 'I need to deal with this problem.',
              question: 'O que essa pessoa precisa fazer?',
              options: ['Ignorar o problema', 'Resolver o problema', 'Vender algo', 'Fechar um negócio'],
              answer: 1,
              recognize_question: 'Qual chunk significa "lidar com / resolver"?',
              recognize_options: ['I need', 'deal with', 'this problem', 'to deal'],
              recognize_answer: 1,
              formal: 'I need to handle / resolve this problem.',
              new_audio: "She doesn't know how to deal with stress.",
              new_question: 'Com o que ela tem dificuldade?',
              new_options: ['Fazer negócios', 'Lidar com estresse', 'Vender produtos', 'Fazer acordos'],
              new_answer: 1,
              feedback: '"deal with" = lidar com, enfrentar, resolver. Não tem relação com "negócio" nesse contexto.',
            },
          ],
        },
        {
          id: 'one_shall_stand',
          category: 'iconic',
          spoken: 'One shall stand, one shall fall',
          formal: 'Um permanecerá de pé, outro cairá',
          season: 0,
          source: {
            character: 'Optimus Prime',
            show: 'Transformers',
            icon: 'Images/Icons/OptimusPrime.ico',
            color: '#1e5aa8',
          },
          discovery: {
            sentence: 'One shall stand, one shall fall.',
            pt: 'Um permanecerá de pé, outro cairá.',
            note: 'Uma das frases mais icônicas de Optimus Prime. É dita antes do confronto decisivo contra Megatron e transmite a ideia de que apenas um dos dois sairá vencedor. O uso de "shall" dá um tom solene e heroico, semelhante ao encontrado em discursos épicos ou textos antigos.',
            gif: 'Images/GIFs/HEARIT/OptimusPrime.gif',
            audio: 'Images/Audio/HEARIT/OptimusPrime.opus',
          },
          rounds: [
            {
              audio_file: 'Images/Audio/HEARIT/OptimusPrime.opus',
              audio: 'One shall stand, one shall fall.',
              question: 'O que a frase transmite?',
              options: ['Que ambos vencerão', 'Que ninguém será derrotado', 'Que apenas um dos lados permanecerá vencedor', 'Que os dois vão trabalhar juntos'],
              answer: 2,

              recognize_question: 'Qual palavra representa a derrota?',
              recognize_options: ['One', 'shall', 'stand', 'fall'],
              recognize_answer: 3,

              formal_file: 'Images/Audio/HEARIT/OptimusPrimeadd.opus',
              formal: 'One side will remain standing while the other will be defeated.',
              new_audio: 'One shall stand, one shall fall.',
              new_audio_file: 'Images/Audio/HEARIT/OptimusPrime.opus',

              new_question: 'Por que a segunda versão parece mais fácil de entender?',
              new_options: ['Porque troca uma linguagem solene por uma linguagem moderna e explícita', 'Porque muda completamente o significado', 'Porque está no passado', 'Porque usa menos palavras'],
              new_answer: 0,
              feedback: `📖 "Shall" é um verbo modal usado para indicar futuro, mas hoje aparece principalmente em contextos formais, literários ou solenes. Na fala cotidiana, "will" quase sempre ocupa seu lugar. 🎯 "Stand" e "fall" são usados literalmente ("ficar de pé" e "cair"), mas aqui funcionam de forma figurada: • stand = permanecer firme, sobreviver, vencer. • fall = ser derrotado, sucumbir. ⚖️ A estrutura "One shall..., one shall..." cria um paralelismo que torna a frase forte e memorável. Esse recurso é muito comum em discursos, profecias e obras épicas. 💬 No inglês moderno, um falante provavelmente diria: "One side will win, and the other will lose." A frase original foi escrita para soar mais nobre e dramática.`,
            },
          ],
        },
        {
          id: 'the_only_one_here',
          category: 'iconic',
          spoken: "Well, I'm the only one here.",
          formal: 'Bem, eu sou o único aqui.',
          season: 0,
          source: {
            character: 'Travis Bickle',
            show: 'Taxi Driver',
            icon: 'Images/Icons/TravisBickle.ico',
            color: '#5b4636',
          },
          discovery: {
            sentence: "Well, I'm the only one here.",
            pt: 'Bem, eu sou o único aqui.',
            note: 'Frase dita por Travis Bickle logo após "You talkin\' to me?". "Well" funciona como um marcador natural de discurso, enquanto "the only one here" significa "a única pessoa presente". É uma construção extremamente comum no inglês falado.',
            gif: 'Images/GIFs/HEARIT/TravisBickle.gif',
            audio: 'Images/Audio/HEARIT/TravisBickle.opus',
          },
          rounds: [
            {
              audio_file: 'Images/Audio/HEARIT/TravisBickle.opus',
              audio: "Well, I'm the only one here.",
              question: 'O que Travis quer dizer com essa frase?',
              options: ['Que há muitas pessoas na sala', 'Que ele é a única pessoa presente', 'Que alguém acabou de chegar', 'Que ele vai embora'],
              answer: 1,
              recognize_question: 'Qual chunk indica exclusividade?',
              recognize_options: ['Well', "I'm", 'the only one', 'here'],
              recognize_answer: 2,
              formal_file: 'Images/Audio/HEARIT/TravisBickleadd.opus',
              formal: 'Well, I am the only person here.',
              new_audio: "Well, I'm the only one here.",
              new_audio_file: 'Images/Audio/HEARIT/TravisBickleadd.opus',
              new_question: 'Qual é a principal diferença entre as duas versões?',
              new_options: ["A segunda usa 'person' em vez de 'one', tornando a frase mais explícita.", 'A primeira está no passado', 'A segunda muda completamente o significado', 'Não há diferença de vocabulário'],
              new_answer: 0,
              feedback: `"Well" é uma interjeição muito comum para iniciar uma resposta. "I'm" é a contração de "I am". "The only one" significa "o único" e pode se referir a uma pessoa, objeto ou qualquer elemento dependendo do contexto. No inglês cotidiano, "the only one" soa mais natural do que repetir "the only person".`,
            },
          ],
        },
        {
          id: 'the_right_man',
          category: 'iconic',
          spoken: 'The right man in the wrong place can make all the difference in the world.',
          formal: 'A pessoa certa, no lugar errado, pode fazer toda a diferença no mundo.',
          season: 0,
          source: {
            character: 'G-Man',
            show: 'Half-Life 2',
            icon: 'Images/Icons/G-Man.ico',
            color: '#244d67',
          },
          discovery: {
            sentence: 'The right man in the wrong place can make all the difference in the world.',
            pt: 'A pessoa certa, no lugar errado, pode fazer toda a diferença no mundo.',
            note: 'Uma das frases mais famosas do G-Man na abertura de Half-Life 2. Ele sugere que uma única pessoa, colocada em circunstâncias incomuns, pode alterar profundamente o destino de muitos. A expressão "make all the difference" é muito comum no inglês e significa causar um impacto decisivo.',
            gif: 'Images/GIFs/HEARIT/G-Man.gif',
            audio: 'Images/Audio/HEARIT/G-Man.opus',
          },
          rounds: [
            {
              audio_file: 'Images/Audio/HEARIT/G-Man.opus',
              audio: 'The right man in the wrong place can make all the difference in the world.',
              question: 'Qual é a principal ideia transmitida pela frase?',
              options: ['Que o lugar é mais importante que a pessoa', 'Que uma pessoa pode mudar completamente uma situação', 'Que todos têm o mesmo impacto', 'Que o destino não pode ser alterado'],
              answer: 1,
              recognize_question: 'Qual expressão significa "causar um grande impacto"?',
              recognize_options: ['right man', 'wrong place', 'make all the difference', 'in the world'],
              recognize_answer: 2,
              formal_file: 'Images/Audio/HEARIT/G-Manadd.opus',
              formal: 'The right person, placed in the wrong situation, can completely change the outcome.',
              new_audio: 'The right man in the wrong place can make all the difference in the world.',
              new_audio_file: 'Images/Audio/HEARIT/GMan.opus',
              new_question: 'Por que a segunda versão é mais fácil de compreender?',
              new_options: ['Porque troca a expressão idiomática por uma explicação mais direta', 'Porque usa palavras mais antigas', 'Porque muda completamente o significado', 'Porque está em outro tempo verbal'],
              new_answer: 0,
              feedback: '"The right man" significa "a pessoa certa", enquanto "the wrong place" representa um contexto inadequado. A expressão "make all the difference" é muito comum no inglês e quer dizer "fazer toda a diferença" ou "ter um impacto decisivo". O verbo modal "can" indica possibilidade: alguém pode mudar completamente o resultado de uma situação.',
            },
          ],
        },
        {
          id: 'who_talks_like_that',
          category: 'iconic',
          spoken: 'Listen to yourself, Kay. Who talks like that?',
          formal: 'Escute o que você está dizendo, Kay. Quem fala desse jeito?',
          season: 0,
          source: {
            character: 'Agent J',
            show: 'Men in Black II',
            icon: 'Images/Icons/AgentJ.ico',
            color: '#1a1a1a',
          },
          discovery: {
            sentence: 'Listen to yourself, Kay. Who talks like that?',
            pt: 'Escute o que você está dizendo, Kay. Quem fala desse jeito?',
            note: 'Frase dita por Agent J em Homens de Preto II. "Listen to yourself" é uma expressão comum usada quando alguém diz algo estranho, exagerado ou contraditório. "Who talks like that?" é uma pergunta retórica que demonstra surpresa ou incredulidade.',
            gif: 'Images/GIFs/HEARIT/AgentJ.gif',
            audio: 'Images/Audio/HEARIT/AgentJ.opus',
          },
          rounds: [
            {
              audio_file: 'Images/Audio/HEARIT/AgentJ.opus',
              audio: 'Listen to yourself, Kay. Who talks like that?',
              question: 'O que Agent J quer dizer com "Listen to yourself"?',
              options: ['Que Kay deve ouvir outra pessoa', 'Que Kay deveria prestar atenção no que acabou de dizer', 'Que Kay deve escutar música', 'Que Kay precisa falar mais alto'],
              answer: 1,
              recognize_question: 'Qual expressão significa "desse jeito"?',
              recognize_options: ['Listen to', 'yourself', 'talks', 'like that'],
              recognize_answer: 3,
              formal_file: 'Images/Audio/HEARIT/AgentJadd.opus',
              formal: 'Listen to what you are saying, Kay. Who speaks that way?',
              new_audio: 'Listen to yourself, Kay. Who talks like that?',
              new_audio_file: 'Images/Audio/HEARIT/AgentJ.opus',
              new_question: 'Por que a segunda versão é mais fácil de entender?',
              new_options: ['Porque explica a expressão idiomática de forma mais direta', 'Porque muda o tempo verbal', 'Porque troca o personagem', 'Porque deixa a frase mais informal'],
              new_answer: 0,
              feedback: '"Listen to yourself" é uma expressão muito comum que significa "preste atenção no que você acabou de dizer". Já "Who talks like that?" é uma pergunta retórica usada para demonstrar estranheza, como se dissesse: "Quem fala desse jeito?".',
            },
          ],
        },
        {
          id: 'wake_me_when_you_need_me',
          category: 'iconic',
          spoken: 'Wake me when you need me.',
          formal: 'Acorde-me quando precisar de mim.',
          season: 0,
          source: {
            character: 'Master Chief',
            show: 'Halo 3',
            icon: 'Images/Icons/MasterChief.ico',
            color: '#556b2f',
          },
          discovery: {
            sentence: 'Wake me when you need me.',
            pt: 'Acorde-me quando precisar de mim.',
            note: 'Última frase de Master Chief em Halo 3 antes de entrar em sono criogênico. A construção "Wake me when..." é extremamente comum no inglês e significa simplesmente "Acorde-me quando...".',
            gif: 'Images/GIFs/HEARIT/MasterChief.gif',
            audio: 'Images/Audio/HEARIT/MasterChief.opus',
          },
          rounds: [
            {
              audio_file: 'Images/Audio/HEARIT/MasterChief.opus',
              audio: 'Wake me when you need me.',
              question: 'O que Master Chief quer dizer com essa frase?',
              options: ['Que ele quer ir embora', 'Que ele deseja dormir para sempre', 'Que ele estará pronto para ajudar quando for necessário', 'Que ele não quer mais lutar'],
              answer: 2,
              recognize_question: 'Qual palavra indica necessidade?',
              recognize_options: ['Wake', 'me', 'when', 'need'],
              recognize_answer: 3,
              formal_file: 'Images/Audio/HEARIT/MasterChiefadd.opus',
              formal: 'Wake me whenever you require my help.',
              new_audio: 'Wake me when you need me.',
              new_audio_file: 'Images/Audio/HEARIT/MasterChief.opus',
              new_question: 'Por que a segunda versão parece mais formal?',
              new_options: ['Porque substitui "need" por "require" e deixa a ideia mais explícita', 'Porque muda o tempo verbal', 'Porque altera o significado', 'Porque usa uma gíria'],
              new_answer: 0,
              feedback: '"Wake me" é uma forma imperativa que significa "Acorde-me". "Need" é um dos verbos mais comuns do inglês ("precisar"), enquanto "when" introduz o momento em que a ação deve acontecer. É uma frase curta, natural e muito usada no dia a dia.',
            },
          ],
        },
        {
          id: 'stomachs_growling',
          category: 'iconic',
          spoken: 'With our stomachs growling?',
          formal: 'Com nossos estômagos roncando?',
          season: 0,
          source: {
            character: 'Michelangelo',
            show: 'Teenage Mutant Ninja Turtles',
            icon: 'Images/Icons/Michelangelo.ico',
            color: '#f28c28',
          },
          discovery: {
            sentence: 'With our stomachs growling?',
            pt: 'Com nossos estômagos roncando?',
            note: 'Frase dita por Michelangelo quando reclama de estar com fome. Em inglês, "my stomach is growling" é uma expressão muito comum para dizer que o estômago está roncando.',
            gif: 'Images/GIFs/HEARIT/Michelangelo.gif',
            audio: 'Images/Audio/HEARIT/Michelangelo.opus',
          },
          rounds: [
            {
              audio_file: 'Images/Audio/HEARIT/Michelangelo.opus',
              audio: 'With our stomachs growling?',
              question: 'O que Michelangelo quer dizer com essa frase?',
              options: ['Que eles estão brigando', 'Que estão com fome', 'Que ouviram um animal', 'Que estão assustados'],
              answer: 1,
              recognize_question: 'Qual palavra indica o som do estômago?',
              recognize_options: ['With', 'our', 'stomachs', 'growling'],
              recognize_answer: 3,
              formal_file: 'Images/Audio/HEARIT/Michelangeloadd.opus',
              formal: 'While our stomachs are growling because we are hungry?',
              new_audio: 'With our stomachs growling?',
              new_audio_file: 'Images/Audio/HEARIT/Michelangelo.opus',
              new_question: 'Por que a segunda versão é mais fácil de entender?',
              new_options: ['Porque explica diretamente que eles estão com fome', 'Porque muda o tempo verbal', 'Porque transforma a frase em uma ordem', 'Porque altera completamente o significado'],
              new_answer: 0,
              feedback: '"Growling" normalmente significa "rosnando", mas, quando usado com "stomach", significa "estômago roncando". É uma expressão muito comum para indicar fome. A estrutura "With + substantivo + verbo em -ing" descreve uma condição ou situação que acompanha outra ação.',
            },
          ],
        },
        {
          id: 'give_up',
          category: 'expression',
          spoken: 'give up',
          formal: 'desistir',
          season: 0,
          discovery: {
            sentence: "Don't give up on your dreams.",
            pt: 'Não desista dos seus sonhos.',
            note: '"give up" não tem relação com "dar" algo "para cima". É um phrasal verb fixo que significa "desistir". Brasileiro tenta traduzir palavra por palavra e se perde.',
          },
          rounds: [
            {
              audio: "Don't give up on your dreams.",
              question: 'O que essa frase está incentivando?',
              options: ['Continuar tentando', 'Mudar de sonho', 'Dar algo a alguém', 'Esperar mais tempo'],
              answer: 0,
              recognize_question: 'Qual chunk significa "desistir"?',
              recognize_options: ['give up', "don't", 'on your', 'dreams'],
              recognize_answer: 0,
              formal: "Don't quit / abandon your dreams.",
              new_audio: 'He gave up smoking last year.',
              new_question: 'O que ele parou de fazer?',
              new_options: ['Fumar', 'Beber', 'Trabalhar', 'Dirigir'],
              new_answer: 0,
              feedback: '"give up" = desistir / abandonar. Phrasal verb fixo, sentido não literal.',
            },
          ],
        },
        {
          id: 'turn_out',
          category: 'expression',
          spoken: 'turn out',
          formal: 'resultar, acontecer',
          season: 0,
          discovery: {
            sentence: 'Everything turned out fine.',
            pt: 'Tudo acabou bem / deu certo.',
            note: '"turn out" não é sobre "virar" algo. Significa "resultar em / revelar-se / acabar sendo". Brasileiro tende a pensar em "apagar" (turn off the light) e se confunde.',
          },
          rounds: [
            {
              audio: 'Everything turned out fine.',
              question: 'Como a situação terminou?',
              options: ['Mal', 'Bem', 'Sem solução', 'De forma confusa'],
              answer: 1,
              recognize_question: 'Qual chunk indica o resultado final de algo?',
              recognize_options: ['everything', 'turned out', 'fine', 'turned'],
              recognize_answer: 1,
              formal: 'Everything ended up being fine.',
              new_audio: 'It turned out he was right all along.',
              new_question: 'O que se revelou no final?',
              new_options: ['Que ele estava certo', 'Que ele mentiu', 'Que ele desistiu', 'Que ele se mudou'],
              new_answer: 0,
              feedback: '"turn out" = resultar em, revelar-se, acabar sendo. Não tem relação com "virar/desligar".',
            },
          ],
        },
        {
          id: 'look_forward',
          category: 'expression',
          spoken: 'look forward to',
          formal: 'estar ansioso por',
          season: 0,
          discovery: {
            sentence: "I'm looking forward to the weekend.",
            pt: 'Estou ansioso pelo fim de semana.',
            note: '"look forward to" é seguido por substantivo ou verbo + ing, nunca infinitivo. Brasileiro costuma errar tentando usar "to + verbo no infinitivo" como em português.',
          },
          rounds: [
            {
              audio: "I'm looking forward to the weekend.",
              question: 'Como essa pessoa se sente em relação ao fim de semana?',
              options: ['Indiferente', 'Ansiosa, no sentido positivo', 'Preocupada', 'Triste'],
              answer: 1,
              recognize_question: 'Qual chunk expressa expectativa positiva?',
              recognize_options: ['looking forward to', "I'm", 'the weekend', 'forward'],
              recognize_answer: 0,
              formal: "I'm excited about / eagerly anticipating the weekend.",
              new_audio: "We're looking forward to seeing you.",
              new_question: 'O que esse grupo está esperando com expectativa?',
              new_options: ['Ver essa pessoa', 'Receber uma encomenda', 'Terminar um projeto', 'Viajar sozinhos'],
              new_answer: 0,
              feedback: '"look forward to" + substantivo/-ing = estar ansioso, animado por algo que vai acontecer.',
            },
          ],
        },
        {
          id: 'put_up_with',
          category: 'expression',
          spoken: 'put up with',
          formal: 'aguentar, tolerar',
          season: 0,
          discovery: {
            sentence: "I can't put up with this noise anymore.",
            pt: 'Eu não consigo mais aguentar esse ruído.',
            note: '"put up with" é um phrasal verb de três palavras, comum em reclamações. Brasileiro tenta entender "put up" e "with" separadamente e perde o sentido de "tolerar/aguentar".',
          },
          rounds: [
            {
              audio: "I can't put up with this noise anymore.",
              question: 'O que essa pessoa não consegue mais fazer?',
              options: ['Ouvir música', 'Tolerar o ruído', 'Dormir cedo', 'Sair de casa'],
              answer: 1,
              recognize_question: 'Qual chunk significa "tolerar/aguentar"?',
              recognize_options: ['put up with', "can't", 'this noise', 'anymore'],
              recognize_answer: 0,
              formal: "I can't tolerate / stand this noise anymore.",
              new_audio: "She won't put up with his excuses any longer.",
              new_question: 'O que ela não vai mais aceitar?',
              new_options: ['As desculpas dele', 'Os atrasos dela', 'O salário', 'A viagem'],
              new_answer: 0,
              feedback: '"put up with" = aguentar, tolerar algo desagradável. Sentido idiomático, não literal.',
            },
          ],
        },
        {
          id: 'did_you',
          category: 'connected',
          spoken: 'didja',
          formal: 'did you',
          season: 0,
          discovery: {
            sentence: 'Didja eat?',
            pt: 'Você comeu?',
            note: 'Em fala rápida, "did you" gruda e some quase todo o som de "you", virando "didja". Brasileiro acostumado com "did" + "you" separados não reconhece a fusão.',
          },
          rounds: [
            {
              audio: 'Didja eat?',
              question: 'O que essa pessoa está perguntando?',
              options: ['Se a pessoa dormiu', 'Se a pessoa comeu', 'Se a pessoa chegou', 'Se a pessoa saiu'],
              answer: 1,
              recognize_question: 'Qual som corresponde a "did you" na fala rápida?',
              recognize_options: ['eat', 'didja', 'did', 'you'],
              recognize_answer: 1,
              formal: 'Did you eat?',
              new_audio: 'Didja see that?',
              new_question: 'O que essa pessoa está perguntando?',
              new_options: ['Se a pessoa viu algo', 'Se a pessoa ouviu algo', 'Se a pessoa fez algo', 'Se a pessoa foi a algum lugar'],
              new_answer: 0,
              feedback: '"didja" = did you, fundidos na fala rápida (connected speech).',
            },
          ],
        },
        {
          id: 'what_are_you',
          category: 'connected',
          spoken: 'whatcha',
          formal: 'what are you',
          season: 0,
          discovery: {
            sentence: "Whatcha doin'?",
            pt: 'O que você está fazendo?',
            note: '"what are you" colapsa em "whatcha" na fala rápida, e "doing" perde o "g" final virando "doin". Duas reduções empilhadas que somem do som esperado por um brasileiro.',
          },
          rounds: [
            {
              audio: "Whatcha doin'?",
              question: 'O que essa pessoa está perguntando?',
              options: ['Onde você está', 'O que você está fazendo', 'Quem é você', 'Por que você está aqui'],
              answer: 1,
              recognize_question: 'Qual som corresponde a "what are you" na fala rápida?',
              recognize_options: ['doin', 'whatcha', 'are', 'you'],
              recognize_answer: 1,
              formal: 'What are you doing?',
              new_audio: "Whatcha thinkin' about?",
              new_question: 'O que essa pessoa quer saber?',
              new_options: ['No que a pessoa está pensando', 'Onde a pessoa está', 'O que a pessoa comprou', 'Quando a pessoa chega'],
              new_answer: 0,
              feedback: '"whatcha" = what are you. Connected speech típico de perguntas informais.',
            },
          ],
        },
        {
          id: 'going_to',
          category: 'connected',
          spoken: 'you gonna',
          formal: 'are you going to',
          season: 0,
          discovery: {
            sentence: 'You gonna come or not?',
            pt: 'Você vai vir ou não?',
            note: 'Em fala rápida, "are you going to" pode encolher até "you gonna", quase eliminando o verbo "are". Brasileiro espera ouvir "are" claramente e não encontra esse som.',
          },
          rounds: [
            {
              audio: 'You gonna come or not?',
              question: 'O que essa pessoa quer saber?',
              options: ['Se a outra pessoa vai chegar', 'Se a outra pessoa comeu', 'Se a outra pessoa gostou', 'Se a outra pessoa saiu'],
              answer: 0,
              recognize_question: 'Qual chunk substitui "are you going to"?',
              recognize_options: ['come or', 'you gonna', 'or not', 'gonna come'],
              recognize_answer: 1,
              formal: 'Are you going to come or not?',
              new_audio: 'You gonna tell her the truth?',
              new_question: 'O que essa pessoa está perguntando?',
              new_options: ['Se vai contar a verdade a ela', 'Se vai viajar com ela', 'Se vai esperar por ela', 'Se vai ligar para ela'],
              new_answer: 0,
              feedback: '"you gonna" = are you going to. O "are" praticamente desaparece na fala rápida.',
            },
          ],
        },
      ];
      // ── MINIMAL PAIRS DATA (Pares Mínimos) ──────────────────────────
      const HI_MINIMAL_PAIRS = [
        { a: 'ship', b: 'sheep', hint: 'vogal curta /ɪ/ vs. vogal longa /iː/' },
        { a: 'live', b: 'leave', hint: 'vogal curta /ɪ/ vs. vogal longa /iː/' },
        { a: 'full', b: 'fool', hint: 'vogal curta /ʊ/ vs. vogal longa /uː/' },
        { a: 'thin', b: 'tin', hint: '"th" /θ/ (língua entre os dentes) vs. "t" /t/' },
        { a: 'than', b: 'dan', hint: '"th" /ð/ vibrante vs. "d" /d/' },
        { a: 'cat', b: 'cap', hint: 'consoante final /t/ vs. /p/' },
        { a: 'bad', b: 'bat', hint: 'consoante final /d/ vs. /t/' },
        { a: 'bit', b: 'beat', hint: 'vogal curta /ɪ/ vs. vogal longa /iː/' },
        { a: 'sit', b: 'seat', hint: 'vogal curta /ɪ/ vs. vogal longa /iː/' },
        { a: 'pull', b: 'pool', hint: 'vogal curta /ʊ/ vs. vogal longa /uː/' },
        { a: 'think', b: 'sink', hint: '"th" /θ/ vs. "s" /s/' },
        { a: 'bath', b: 'bass', hint: '"th" /θ/ final vs. "s" /s/' },
        { a: 'pen', b: 'pin', hint: 'vogal /e/ vs. vogal /ɪ/' },
        { a: 'bed', b: 'bad', hint: 'vogal /e/ vs. vogal /æ/' },
        { a: 'cup', b: 'cap', hint: 'vogal /ʌ/ vs. vogal /æ/' },
        { a: 'about', b: 'a boat', hint: 'schwa /ə/ átona vs. vogal plena /oʊ/' },
        { a: 'photograph', b: 'photographer', hint: 'vogal plena na sílaba tônica vs. schwa nas átonas' },
        { a: 'wood', b: 'would', hint: 'mesmo som — schwa /ʊ/, treine reconhecer pelo contexto' },
        { a: 'rice', b: 'lice', hint: '"r" americano /r/ vs. "l" /l/' },
        { a: 'right', b: 'light', hint: '"r" americano /r/ vs. "l" /l/' },
        { a: 'very', b: 'belly', hint: '"v" /v/ vs. "b" /b/' },
        { a: 'vest', b: 'best', hint: '"v" /v/ vs. "b" /b/' },
      ];

      // ── SOUND DISCRIMINATION DATA (Dois Sons) ───────────────────────
      // tier 1: single words, tier 2: short phrases, tier 3: full sentences (connected speech)
      const HI_SOUND_PAIRS = {
        tier1: [
          { a: 'ship', b: 'sheep' },
          { a: 'live', b: 'leave' },
          { a: 'full', b: 'fool' },
          { a: 'thin', b: 'tin' },
          { a: 'than', b: 'dan' },
          { a: 'cat', b: 'cap' },
          { a: 'bad', b: 'bat' },
          { a: 'bit', b: 'beat' },
          { a: 'pull', b: 'pool' },
          { a: 'think', b: 'sink' },
          { a: 'pen', b: 'pin' },
          { a: 'rice', b: 'lice' },
        ],
        tier2: [
          { a: "I'll fill it", b: "I'll feel it" },
          { a: 'a thin line', b: 'a tin line' },
          { a: 'the bad news', b: 'the bat news' },
          { a: 'sit right there', b: 'seat right there' },
          { a: 'a full cup', b: 'a fool cup' },
          { a: 'this ship is small', b: 'this sheep is small' },
          { a: 'I bought a cap', b: 'I bought a cat' },
          { a: 'think about it', b: 'sink about it' },
          { a: 'pull it over', b: 'pool it over' },
          { a: 'a very nice day', b: 'a belly nice day' },
          { a: 'turn right here', b: 'turn light here' },
          { a: 'I live here', b: 'I leave here' },
        ],
        tier3: [
          { a: 'I wanna go now.', b: 'I want to go now.' },
          { a: 'What are you doing?', b: "Wha-cha doin'?" },
          { a: 'Did you eat yet?', b: 'Didja eat yet?' },
          { a: "I'm gonna call her later.", b: "I'm going to call her later." },
          { a: 'I kinda like it.', b: 'I kind of like it.' },
          { a: "We're gonna miss the bus.", b: "We're going to miss the bus." },
          { a: 'I dunno what to say.', b: "I don't know what to say." },
          { a: 'Lemme see that.', b: 'Let me see that.' },
          { a: "He's outta here.", b: "He's out of here." },
          { a: 'Gimme a second.', b: 'Give me a second.' },
          { a: 'I gotta finish this.', b: "I've got to finish this." },
          { a: 'Cause I said so.', b: 'Because I said so.' },
        ],
      };

      // ── CONNECTED SPEECH MICRO-DRILL PAIRS (for diagnostic) ─────────
      // maps a "full" form to its reduced/connected-speech counterpart
      const HI_CONNECTED_PAIRS = [
        { full: 'want to', reduced: 'wanna' },
        { full: 'going to', reduced: 'gonna' },
        { full: 'did you', reduced: 'didja' },
        { full: 'kind of', reduced: 'kinda' },
        { full: 'got to', reduced: 'gotta' },
        { full: 'let me', reduced: 'lemme' },
        { full: 'give me', reduced: 'gimme' },
        { full: 'out of', reduced: 'outta' },
        { full: 'because', reduced: "'cause" },
        { full: "don't know", reduced: 'dunno' },
      ];

      function hiFindConnectedPair(word) {
        var w = (word || '').toLowerCase();
        for (var i = 0; i < HI_CONNECTED_PAIRS.length; i++) {
          var p = HI_CONNECTED_PAIRS[i];
          if (w.indexOf(p.reduced.replace("'", '')) !== -1 || w === p.reduced) return p;
        }
        // default fallback
        return HI_CONNECTED_PAIRS[0];
      }

      function hiGetReductionsForSeason(seasonIdx) {
        return HI_REDUCTIONS.filter(function (r) {
          return r.season <= seasonIdx;
        });
      }

      function hiGetFilteredReductions(seasonIdx) {
        var pool = hiGetReductionsForSeason(seasonIdx);
        var filter = ciGameState.hi.categoryFilter;
        if (!filter) return pool;
        return pool.filter(function (r) {
          return r.category === filter;
        });
      }

      function hiSetCategoryFilter(catId) {
        var hi = ciGameState.hi;
        hi.categoryFilter = hi.categoryFilter === catId ? null : catId;
        renderHearIt();
      }

      function hiGetDominio(id) {
        return ciGameState.hi.dominio[id] || 0;
      }

      function hiUpdateDominio(id, correct) {
        var cur = ciGameState.hi.dominio[id] || 0;
        ciGameState.hi.dominio[id] = correct ? Math.min(100, cur + 12) : Math.max(0, cur - 8);
      }

      function hiPickReduction() {
        var pool = hiGetFilteredReductions(ciGameState.hi.season);
        if (!pool.length) pool = hiGetReductionsForSeason(ciGameState.hi.season);
        var weights = pool.map(function (r) {
          return Math.max(5, 100 - hiGetDominio(r.id));
        });
        var total = weights.reduce(function (a, b) {
          return a + b;
        }, 0);
        var rand = Math.random() * total;
        for (var i = 0; i < pool.length; i++) {
          rand -= weights[i];
          if (rand <= 0) return pool[i];
        }
        return pool[pool.length - 1];
      }

      function hiPickRound(reduction) {
        var rounds = reduction.rounds;
        return rounds[Math.floor(Math.random() * rounds.length)];
      }

      function hiShuffleOpts(opts, answerIdx) {
        var correct = opts[answerIdx];
        var shuffled = shuffleArr(opts.slice());
        var newIdx = shuffled.indexOf(correct);
        return { opts: shuffled, answer: newIdx };
      }

      function renderHearIt() {
        var container = document.getElementById('cig-content');
        if (!container) return;
        var hi = ciGameState.hi;
        if (hi.mode === 'minimalpairs') {
          renderHIMinimalPairs(container);
          return;
        }
        if (hi.mode === 'twosounds') {
          renderHITwoSounds(container);
          return;
        }
        if (!hi._currentReduction) {
          renderHIMenu(container);
        } else {
          renderHIRound(container);
        }
      }

      function renderHIMenu(container) {
        var hi = ciGameState.hi;
        var season = HI_SEASONS[hi.season];
        var allReductions = hiGetReductionsForSeason(hi.season);
        var avg = allReductions.length
          ? Math.round(
              allReductions.reduce(function (s, r) {
                return s + hiGetDominio(r.id);
              }, 0) / allReductions.length
            )
          : 0;

        var reductions = hiGetFilteredReductions(hi.season);

        var domCards = reductions
          .map(function (r) {
            var d = hiGetDominio(r.id);
            var bar = '<div style="height:3px;background:var(--border);overflow:hidden;margin-top:5px"><div style="height:100%;background:' + HI_COLOR + ';width:' + d + '%;transition:width 0.4s"></div></div>';
            return (
              '<div style="background:var(--surface);border:1px solid var(--border);padding:10px 12px">' +
              '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:13px;font-weight:700;color:var(--ink)">' +
              r.spoken +
              ' <span style="color:var(--ink4);font-weight:400;font-size:11px">&#8594; ' +
              r.formal +
              '</span></div>' +
              "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:10px;color:" +
              HI_COLOR +
              ';font-weight:700;margin-top:2px">' +
              d +
              '% domínio</div>' +
              bar +
              '</div>'
            );
          })
          .join('');

        var seasonBtns = HI_SEASONS.map(function (s, i) {
          var locked = i > 0 && avg < 60;
          return (
            '<button onclick="' +
            (locked ? '' : 'hiSelectSeason(' + i + ')') +
            '"' +
            ' style="padding:10px 14px;background:' +
            (hi.season === i ? HI_COLOR_MID : 'var(--surface)') +
            ';border:1px solid ' +
            (hi.season === i ? HI_COLOR : 'var(--border)') +
            ';color:' +
            (locked ? 'var(--ink4)' : hi.season === i ? HI_COLOR : 'var(--ink2)') +
            ";font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:0.5px;cursor:" +
            (locked ? 'not-allowed' : 'pointer') +
            ';opacity:' +
            (locked ? '0.5' : '1') +
            ';text-align:left;width:100%">' +
            s.icon +
            ' ' +
            s.name +
            (locked ? ' 🔒' : '') +
            '</button>'
          );
        }).join('');

        var categoryBtns = HI_CATEGORIES.map(function (c) {
          var active = hi.categoryFilter === c.id;
          return '<button onclick="hiSetCategoryFilter(\'' + c.id + '\')"' + ' style="padding:8px 14px;background:' + (active ? HI_COLOR_MID : 'var(--surface)') + ';border:1px solid ' + (active ? HI_COLOR : 'var(--border)') + ';color:' + (active ? HI_COLOR : 'var(--ink2)') + ";font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:0.5px;cursor:pointer;white-space:nowrap\">" + c.icon + ' ' + c.label + '</button>';
        }).join('');

        var modeTabs = [
          { id: 'reductions', label: '🎧 Reduções', desc: 'Padrões do inglês falado' },
          { id: 'minimalpairs', label: '🔤 Pares Mínimos', desc: 'Diferencie sons similares' },
          { id: 'twosounds', label: '👂 Dois Sons', desc: 'Discriminação fonética' },
        ]
          .map(function (m) {
            var active = hi.mode === m.id;
            return (
              '<button onclick="hiSetMode(\'' + m.id + '\')" style="flex:1;padding:10px 8px;background:' + (active ? HI_COLOR : 'var(--surface)') + ';border:1px solid ' + (active ? HI_COLOR : 'var(--border)') + ';color:' + (active ? '#fff' : 'var(--ink2)') + ";font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:0.5px;cursor:pointer;text-align:center\">" + m.label + '<br><span style="font-size:9px;font-weight:400;opacity:0.75">' + m.desc + '</span></button>'
            );
          })
          .join('');

        container.innerHTML =
          '<div style="margin-bottom:20px">' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:20px;font-weight:800;letter-spacing:1px;color:var(--ink);margin-bottom:4px">🎧 Hear It</div>' +
          '<div style="font-size:13px;color:var(--ink3);line-height:1.7;max-width:520px">Treine seu ouvido para compreender inglês falado real. Reduções, vocabulário, frases icônicas, expressões e connected speech — qualquer tipo de dificuldade auditiva, um treino de cada vez.</div>' +
          '</div>' +
          '<div style="display:flex;gap:6px;margin-bottom:20px">' +
          modeTabs +
          '</div>' +
          (hi.mode === 'minimalpairs'
            ? hiMenuMinimalPairs()
            : hi.mode === 'twosounds'
              ? hiMenuTwoSounds()
              : '<div style="background:' +
                HI_COLOR_DIM +
                ';border:1px solid rgba(107,79,160,0.25);border-left:4px solid ' +
                HI_COLOR +
                ';padding:12px 16px;margin-bottom:20px;font-size:13px;color:var(--ink2);line-height:1.8">' +
                '<strong>Regra fundamental:</strong> você nunca será testado em uma redução que ainda não encontrou. A primeira aparição é sempre uma descoberta.</div>' +
                '<div style="margin-bottom:20px">' +
                '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Temporadas</div>' +
                '<div style="display:flex;flex-direction:column;gap:6px">' +
                seasonBtns +
                '</div></div>' +
                '<div style="margin-bottom:20px">' +
                '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Categoria</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
                categoryBtns +
                '</div></div>' +
                '<div style="background:var(--surface);border:1px solid var(--border);padding:16px 18px;margin-bottom:20px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
                "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
                HI_COLOR +
                '">Domínio Auditivo — ' +
                season.icon +
                ' ' +
                season.name +
                '</div>' +
                "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;color:" +
                HI_COLOR +
                '">' +
                avg +
                '%</div></div>' +
                '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px">' +
                domCards +
                '</div></div>' +
                '<button onclick="hiStartRound()" style="width:100%;padding:16px;background:' +
                HI_COLOR +
                ";border:none;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:2px;text-transform:uppercase;cursor:pointer\">🎧 Iniciar Sessão</button>");
      }

      function hiSelectSeason(i) {
        ciGameState.hi.season = i;
        renderHearIt();
      }

      function hiStartRound() {
        var hi = ciGameState.hi;
        var reduction = hiPickReduction();
        var round = hiPickRound(reduction);
        hi._currentReduction = reduction;
        hi._currentRound = round;
        hi._shuffListen = hiShuffleOpts(round.options, round.answer);
        hi._shuffRecog = hiShuffleOpts(round.recognize_options, round.recognize_answer);
        hi._shuffNew = hiShuffleOpts(round.new_options, round.new_answer);
        hi._answered = {};
        hi.step = hi.seen[reduction.id] ? 'listen' : 'discover';
        hi.audioPlayed = false;
        ciGameState.hiDiag = { pending: null, resolved: {}, drillActive: false, drillPair: null, drillRound: 0, drillResult: null };
        renderHearIt();
      }

      function renderHIRound(container) {
        var hi = ciGameState.hi;
        var reduction = hi._currentReduction;
        var round = hi._currentRound;
        var stepLabels = { discover: '🔍 Descoberta', listen: '🎧 Ouvir', recognize: '🎯 Reconhecimento', compare: '📝 Comparação', newctx: '🔄 Novo Contexto', result: '✅ Resultado' };
        var allSteps = ['listen', 'recognize', 'compare', 'newctx'];
        var curIdx = allSteps.indexOf(hi.step);
        var pips = allSteps
          .map(function (s, i) {
            var done = i < curIdx;
            var cur = s === hi.step;
            return '<div style="flex:1;height:3px;border-radius:2px;background:' + (cur ? HI_COLOR : done ? '#2d6a4f' : 'var(--border)') + ';transition:background 0.3s"></div>';
          })
          .join('');
        var body = '';
        if (hi.step === 'discover') body = hiBodyDiscover(reduction, round);
        if (hi.step === 'listen') body = hiBodyListen(reduction, round);
        if (hi.step === 'recognize') body = hiBodyRecognize(reduction, round);
        if (hi.step === 'compare') body = hiBodyCompare(reduction, round);
        if (hi.step === 'newctx') body = hiBodyNewCtx(reduction, round);
        if (hi.step === 'result') body = hiBodyResult(reduction, round);
        container.innerHTML =
          '<div>' +
          '<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap">' +
          "<button onclick=\"hiExit()\" style=\"background:transparent;border:1px solid var(--border);color:var(--ink3);padding:6px 13px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer\" onmouseover=\"this.style.color='var(--ink)';this.style.borderColor='var(--ink)'\" onmouseout=\"this.style.color='var(--ink3)';this.style.borderColor='var(--border)'\">&#8592; Menu</button>" +
          '<div style="flex:1"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:13px;font-weight:800;color:' +
          HI_COLOR +
          '">🎧 Hear It</div>' +
          '<div style="font-size:11px;color:var(--ink4);margin-top:1px">' +
          HI_SEASONS[hi.season].name +
          ' &middot; foco: <strong style="color:' +
          HI_COLOR +
          '">' +
          reduction.spoken +
          '</strong></div></div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;color:var(--ink4)">' +
          (stepLabels[hi.step] || '') +
          '</div></div>' +
          (hi.step !== 'discover' && hi.step !== 'result' ? '<div style="display:flex;gap:3px;margin-bottom:18px">' + pips + '</div>' : '') +
          body +
          '</div>';
      }

      // Avatar circular com personagem/série, exibido quando reduction.source existe.
      function hiSourceBadgeHtml(reduction) {
        var src = reduction.source;
        if (!src) return '';
        var bg = src.color || HI_COLOR;
        return (
          '<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;padding:8px 12px 8px 8px;background:var(--bg2);border:1px solid var(--border);border-radius:999px;width:fit-content">' +
          '<div style="width:36px;height:36px;border-radius:50%;background:' +
          bg +
          ';display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;box-shadow:0 0 0 2px var(--surface),0 0 0 3px ' +
          bg +
          '">' +
          (src.icon ? '<img src="' + src.icon + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover">' : src.emoji || '🎬') +
          '</div>' +
          '<div style="line-height:1.3">' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:800;color:var(--ink)">' +
          src.character +
          '</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:600;letter-spacing:0.5px;color:var(--ink4)">' +
          src.show +
          '</div>' +
          '</div></div>'
        );
      }

      function hiBodyDiscover(reduction, round) {
        var d = reduction.discovery;
        var safe = d.sentence.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var gifHtml = d.gif ? '<div style="text-align:center;margin-bottom:14px"><img src="' + d.gif + '" loading="lazy" style="max-width:460px;width:100%;border-radius:8px"></div>' : '';
        var realAudioSafe = d.audio ? d.audio.replace(/\\/g, '\\\\').replace(/'/g, "\\'") : '';
        var realAudioBtn = d.audio ? '<button onclick="new Audio(\'' + realAudioSafe + '\').play()" style="background:' + HI_COLOR + ";border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1.5px;cursor:pointer;margin-bottom:16px;margin-right:10px\">&#9654; Ouvir</button>" : '';
        return (
          '<div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
          '<div style="background:' +
          HI_COLOR +
          ';padding:13px 20px">' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🔍 Nova Redução Encontrada</div>' +
          '<div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Ouça, veja o padrão e entenda antes de qualquer pergunta.</div></div>' +
          '<div style="padding:22px">' +
          gifHtml +
          hiSourceBadgeHtml(reduction) +
          '<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap">' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:32px;font-weight:900;color:" +
          HI_COLOR +
          '">' +
          reduction.spoken +
          '</div>' +
          '<div style="color:var(--ink4);font-size:18px">&#8594;</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:20px;color:var(--ink2)">' +
          reduction.formal +
          '</div></div>' +
          "<div style=\"font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:19px;color:var(--ink);line-height:1.8;padding:14px 18px;background:var(--bg2);border-left:4px solid " +
          HI_COLOR +
          ';margin-bottom:10px">' +
          d.sentence +
          '</div>' +
          '<div style="font-size:13px;color:var(--ink3);margin-bottom:14px;font-style:italic">PT-BR: ' +
          d.pt +
          '</div>' +
          '<div>' +
          realAudioBtn +
          (d.audio ? '' : '<button onclick="AudioEngine.speak(\'' + safe + '\',function(){})" style="background:transparent;border:1px solid ' + HI_COLOR + ';color:' + HI_COLOR + ";padding:8px 20px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;margin-bottom:16px\">&#9654; Ouvir exemplo</button>") +
          '</div>' +
          '<div style="background:' +
          HI_COLOR_DIM +
          ';border-left:3px solid ' +
          HI_COLOR +
          ';padding:10px 14px;font-size:12px;color:var(--ink2);line-height:1.8">' +
          d.note +
          '</div></div>' +
          '<div style="padding:12px 20px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end">' +
          '<button onclick="hiAdvanceStep(\'listen\')" style="background:' +
          HI_COLOR +
          ";border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer\">Entendido &#8594; Praticar</button></div></div>"
        );
      }

      // Resolve áudio de round: se for um arquivo real (mp3/wav/ogg/m4a), reproduz via <audio>;
      // caso contrário (frase de texto), usa o TTS do AudioEngine como já era feito antes.
      function hiResolveAudio(raw, onEnd) {
        var isRealFile = /\.(mp3|wav|ogg|m4a)(\?.*)?$/i.test(raw);
        if (isRealFile) {
          AudioEngine.stop();
          var realEl = new Audio(raw);
          realEl.onended = function () {
            if (onEnd) onEnd();
          };
          realEl.play();
        } else {
          AudioEngine.speak(raw, onEnd);
        }
      }

      function hiBodyListen(reduction, round) {
        var hi = ciGameState.hi;
        var sl = hi._shuffListen;
        var answered = hi._answered.listen;
        var safe = (round.audio_file || round.audio).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var optBtns = sl.opts
          .map(function (opt, i) {
            var s;
            if (answered !== undefined) {
              if (i === sl.answer) s = "padding:10px 16px;border:1px solid #2d6a4f;background:rgba(45,106,79,0.1);color:#2d6a4f;font-size:13px;font-family:'Barlow',sans-serif;cursor:default;text-align:left;width:100%;";
              else if (i === answered) s = "padding:10px 16px;border:1px solid var(--red);background:rgba(139,26,26,0.08);color:var(--red);font-size:13px;font-family:'Barlow',sans-serif;cursor:default;text-decoration:line-through;text-align:left;width:100%;";
              else s = "padding:10px 16px;border:1px solid var(--border);font-size:13px;color:var(--ink4);cursor:default;font-family:'Barlow',sans-serif;background:var(--bg);text-align:left;width:100%;";
            } else {
              s = "padding:10px 16px;border:1px solid var(--border);font-size:13px;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--bg);transition:all 0.15s;text-align:left;width:100%;";
            }
            return '<button style="' + s + '" onclick="hiAnswerListen(' + i + ')">' + opt + '</button>';
          })
          .join('');
        var fb =
          answered !== undefined
            ? '<div style="margin-top:12px;padding:11px 15px;background:' + (answered === sl.answer ? 'rgba(45,106,79,0.06)' : 'var(--red-dim)') + ';border-left:3px solid ' + (answered === sl.answer ? '#2d6a4f' : 'var(--red)') + ';font-size:13px;color:' + (answered === sl.answer ? '#2d6a4f' : 'var(--red2)') + ';line-height:1.8">' + (answered === sl.answer ? '&#10003; Correto! ' : '&#10007; O foco era: <strong>' + sl.opts[sl.answer] + '</strong>. ') + round.feedback + '</div>'
            : '';
        var missed = answered !== undefined && answered !== sl.answer ? '<div style="margin-top:10px;padding:11px 15px;background:#fffbf0;border-left:3px solid var(--gold);font-size:12px;color:var(--ink2);line-height:1.8"><strong>O que seu ouvido perdeu:</strong><br>Forma falada: <strong style="color:' + HI_COLOR + '">' + reduction.spoken + '</strong> &nbsp;&#8594;&nbsp; Forma completa: <strong>' + reduction.formal + '</strong></div>' : '';
        var diagHtml = answered !== undefined && answered !== sl.answer && !ciGameState.hiDiag.resolved.listen ? hiDiagPanelHtml('listen', ciGameState.hi._currentReduction) : '';
        return (
          '<div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
          '<div style="background:' +
          HI_COLOR +
          ';padding:13px 20px"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🎧 Ouvir</div>' +
          '<div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Ouça o áudio. Nenhuma legenda. Nenhuma dica. Responda em PT-BR.</div></div>' +
          '<div style="padding:22px">' +
          hiSourceBadgeHtml(reduction) +
          '<div style="text-align:center;padding:24px;background:var(--bg2);border:2px dashed var(--border2);margin-bottom:18px">' +
          '<button onclick="hiResolveAudio(\'' +
          safe +
          '\',function(){})" style="background:' +
          HI_COLOR +
          ";border:none;color:#fff;padding:12px 32px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:2px;cursor:pointer\">&#9654; Reproduzir Áudio</button>" +
          '<div style="font-size:11px;color:var(--ink4);margin-top:8px;font-style:italic">Pode ouvir quantas vezes quiser</div></div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);margin-bottom:10px">' +
          round.question +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:6px">' +
          optBtns +
          '</div>' +
          fb +
          missed +
          diagHtml +
          '</div>' +
          (answered !== undefined && (ciGameState.hiDiag.resolved.listen || answered === sl.answer) ? '<div style="padding:12px 20px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end"><button onclick="hiAdvanceStep(\'recognize\')" style="background:' + HI_COLOR + ";border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer\">Próxima &#8594;</button></div>" : '') +
          '</div>'
        );
      }

      function hiAnswerListen(i) {
        if (ciGameState.hi._answered.listen !== undefined) return;
        var correct = ciGameState.hi._shuffListen.answer;
        ciGameState.hi._answered.listen = i;
        hiUpdateDominio(ciGameState.hi._currentReduction.id, i === correct);
        if (i !== correct) {
          ciGameState.hiDiag.pending = 'listen';
          ciGameState.hiDiag.resolved.listen = false;
        }
        renderHearIt();
      }

      function hiBodyRecognize(reduction, round) {
        var hi = ciGameState.hi;
        var sr = hi._shuffRecog;
        var answered = hi._answered.recognize;
        var safe = (round.audio_file || round.audio).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var optBtns = sr.opts
          .map(function (opt, i) {
            var s;
            if (answered !== undefined) {
              if (i === sr.answer) s = "padding:8px 15px;border:1px solid #2d6a4f;background:rgba(45,106,79,0.1);color:#2d6a4f;font-size:13px;font-family:'Barlow',sans-serif;cursor:default;";
              else if (i === answered) s = "padding:8px 15px;border:1px solid var(--red);background:rgba(139,26,26,0.08);color:var(--red);font-size:13px;font-family:'Barlow',sans-serif;cursor:default;text-decoration:line-through;";
              else s = "padding:8px 15px;border:1px solid var(--border);font-size:13px;color:var(--ink4);cursor:default;font-family:'Barlow',sans-serif;background:var(--bg);";
            } else {
              s = "padding:8px 15px;border:1px solid var(--border);font-size:13px;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--bg);transition:all 0.15s;";
            }
            return '<button style="' + s + '" onclick="hiAnswerRecog(' + i + ')">' + opt + '</button>';
          })
          .join('');
        var fb =
          answered !== undefined ? '<div style="margin-top:11px;padding:11px 15px;background:' + (answered === sr.answer ? 'rgba(45,106,79,0.06)' : 'var(--red-dim)') + ';border-left:3px solid ' + (answered === sr.answer ? '#2d6a4f' : 'var(--red)') + ';font-size:13px;color:' + (answered === sr.answer ? '#2d6a4f' : 'var(--red2)') + ';line-height:1.8">' + (answered === sr.answer ? '&#10003; Correto! ' : '&#10007; Era: <strong>' + sr.opts[sr.answer] + '</strong>. ') + round.feedback + '</div>' : '';
        var diagHtml = answered !== undefined && answered !== sr.answer && !ciGameState.hiDiag.resolved.recognize ? hiDiagPanelHtml('recognize', ciGameState.hi._currentReduction) : '';
        return (
          '<div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
          '<div style="background:' +
          HI_COLOR +
          ';padding:13px 20px"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🎯 Reconhecimento</div>' +
          '<div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">A frase aparece escrita. Identifique o chunk auditivo principal.</div></div>' +
          '<div style="padding:22px">' +
          hiSourceBadgeHtml(reduction) +
          "<div style=\"font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:19px;color:var(--ink);line-height:1.8;padding:14px 18px;background:var(--bg2);border-left:4px solid " +
          HI_COLOR +
          ';margin-bottom:10px">' +
          round.audio +
          '</div>' +
          '<button onclick="hiResolveAudio(\'' +
          safe +
          '\',function(){})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:5px 12px;font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;margin-bottom:16px">&#9654; Ouvir</button>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);margin-bottom:10px">' +
          round.recognize_question +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
          optBtns +
          '</div>' +
          fb +
          diagHtml +
          '</div>' +
          (answered !== undefined && (ciGameState.hiDiag.resolved.recognize || answered === sr.answer)
            ? '<div style="padding:12px 20px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end"><button onclick="hiAdvanceStep(\'compare\')" style="background:' + HI_COLOR + ";border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer\">Próxima &#8594;</button></div>"
            : '') +
          '</div>'
        );
      }

      function hiAnswerRecog(i) {
        if (ciGameState.hi._answered.recognize !== undefined) return;
        ciGameState.hi._answered.recognize = i;
        if (i !== ciGameState.hi._shuffRecog.answer) {
          ciGameState.hiDiag.pending = 'recognize';
          ciGameState.hiDiag.resolved.recognize = false;
        }
        renderHearIt();
      }

      function hiBodyCompare(reduction, round) {
        var audioSafe = (round.audio_file || round.audio).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var formalSafe = (round.formal_file || round.formal).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        return (
          '<div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
          '<div style="background:' +
          HI_COLOR +
          ';padding:13px 20px"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">📝 Comparação</div>' +
          '<div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Mesma frase — como soa vs. como é escrita formalmente.</div></div>' +
          '<div style="padding:22px">' +
          hiSourceBadgeHtml(reduction) +
          '<div style="margin-bottom:16px"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:' +
          HI_COLOR +
          ';margin-bottom:6px">Como foi dito (fala natural)</div>' +
          "<div style=\"font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:18px;color:var(--ink);padding:12px 16px;background:" +
          HI_COLOR_DIM +
          ';border-left:4px solid ' +
          HI_COLOR +
          '">' +
          round.audio +
          ' <button onclick="hiResolveAudio(\'' +
          audioSafe +
          '\',function(){})" style="background:transparent;border:none;color:' +
          HI_COLOR +
          ';cursor:pointer;font-size:11px;margin-left:8px">&#9654;</button></div></div>' +
          '<div style="margin-bottom:16px"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:6px">Como seria escrito formalmente</div>' +
          '<div style="font-family:\'Libre Caslon Text\',\'Playfair Display\',serif;font-size:18px;color:var(--ink);padding:12px 16px;background:var(--bg2);border-left:4px solid var(--border2)">' +
          round.formal +
          ' <button onclick="hiResolveAudio(\'' +
          formalSafe +
          '\',function(){})" style="background:transparent;border:none;color:var(--ink4);cursor:pointer;font-size:11px;margin-left:8px">&#9654;</button></div></div>' +
          '<div style="background:var(--bg2);border:1px solid var(--border);padding:10px 14px;font-size:13px;color:var(--ink2);line-height:1.8">Não é uma língua diferente. É a <strong>mesma língua</strong> soando de forma diferente na fala real.</div>' +
          '</div>' +
          '<div style="padding:12px 20px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end">' +
          '<button onclick="hiAdvanceStep(\'newctx\')" style="background:' +
          HI_COLOR +
          ";border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer\">Próxima &#8594;</button></div></div>"
        );
      }

      function hiBodyNewCtx(reduction, round) {
        var hi = ciGameState.hi;
        var sn = hi._shuffNew;
        var answered = hi._answered.newctx;
        var safe = (round.new_audio_file || round.new_audio).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        var optBtns = sn.opts
          .map(function (opt, i) {
            var s;
            if (answered !== undefined) {
              if (i === sn.answer) s = "padding:10px 16px;border:1px solid #2d6a4f;background:rgba(45,106,79,0.1);color:#2d6a4f;font-size:13px;font-family:'Barlow',sans-serif;cursor:default;text-align:left;width:100%;";
              else if (i === answered) s = "padding:10px 16px;border:1px solid var(--red);background:rgba(139,26,26,0.08);color:var(--red);font-size:13px;font-family:'Barlow',sans-serif;cursor:default;text-decoration:line-through;text-align:left;width:100%;";
              else s = "padding:10px 16px;border:1px solid var(--border);font-size:13px;color:var(--ink4);cursor:default;font-family:'Barlow',sans-serif;background:var(--bg);text-align:left;width:100%;";
            } else {
              s = "padding:10px 16px;border:1px solid var(--border);font-size:13px;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--bg);transition:all 0.15s;text-align:left;width:100%;";
            }
            return '<button style="' + s + '" onclick="hiAnswerNewCtx(' + i + ')">' + opt + '</button>';
          })
          .join('');
        var fb =
          answered !== undefined ? '<div style="margin-top:11px;padding:11px 15px;background:' + (answered === sn.answer ? 'rgba(45,106,79,0.06)' : 'var(--red-dim)') + ';border-left:3px solid ' + (answered === sn.answer ? '#2d6a4f' : 'var(--red)') + ';font-size:13px;color:' + (answered === sn.answer ? '#2d6a4f' : 'var(--red2)') + ';line-height:1.8">' + (answered === sn.answer ? '&#10003; Exato! ' : '&#10007; Era: <strong>' + sn.opts[sn.answer] + '</strong>. ') + round.feedback + '</div>' : '';
        var diagHtml = answered !== undefined && answered !== sn.answer && !ciGameState.hiDiag.resolved.newctx ? hiDiagPanelHtml('newctx', ciGameState.hi._currentReduction) : '';
        return (
          '<div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
          '<div style="background:' +
          HI_COLOR +
          ';padding:13px 20px"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🔄 Novo Contexto</div>' +
          '<div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Mesma redução. Nova situação. Comprove que é uma função, não uma frase.</div></div>' +
          '<div style="padding:22px">' +
          '<div style="text-align:center;padding:20px;background:var(--bg2);border:2px dashed var(--border2);margin-bottom:18px">' +
          '<button onclick="hiResolveAudio(\'' +
          safe +
          '\',function(){})" style="background:' +
          HI_COLOR +
          ";border:none;color:#fff;padding:12px 28px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:2px;cursor:pointer\">&#9654; Novo Áudio</button></div>" +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);margin-bottom:10px">' +
          round.new_question +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:6px">' +
          optBtns +
          '</div>' +
          fb +
          diagHtml +
          '</div>' +
          (answered !== undefined && (ciGameState.hiDiag.resolved.newctx || answered === sn.answer)
            ? '<div style="padding:12px 20px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end"><button onclick="hiAdvanceStep(\'result\')" style="background:' + HI_COLOR + ";border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer\">Ver Resultado &#8594;</button></div>"
            : '') +
          '</div>'
        );
      }

      function hiAnswerNewCtx(i) {
        if (ciGameState.hi._answered.newctx !== undefined) return;
        ciGameState.hi._answered.newctx = i;
        if (i !== ciGameState.hi._shuffNew.answer) {
          ciGameState.hiDiag.pending = 'newctx';
          ciGameState.hiDiag.resolved.newctx = false;
        }
        renderHearIt();
      }

      function hiBodyResult(reduction, round) {
        var hi = ciGameState.hi;
        var listenOk = hi._answered.listen === hi._shuffListen.answer;
        var recogOk = hi._answered.recognize === hi._shuffRecog.answer;
        var newctxOk = hi._answered.newctx === hi._shuffNew.answer;
        var score = [listenOk, recogOk, newctxOk].filter(Boolean).length;
        var pct = Math.round((score / 3) * 100);
        var dom = hiGetDominio(reduction.id);
        return (
          '<div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid ' +
          HI_COLOR +
          ';overflow:hidden">' +
          '<div style="padding:28px 24px;text-align:center;border-bottom:1px solid var(--border)">' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:56px;font-weight:900;color:" +
          HI_COLOR +
          ';line-height:1">' +
          pct +
          '%</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:8px">' +
          score +
          '/3 etapas corretas</div>' +
          '<div style="font-family:\'Libre Caslon Text\',\'Playfair Display\',serif;font-size:14px;font-style:italic;color:var(--ink2);line-height:1.7">' +
          (pct === 100 ? 'Perfeito — você reconheceu essa redução em dois contextos diferentes.' : pct >= 67 ? 'Bom. O padrão está se fixando.' : 'Continue. Cada encontro com essa redução aumenta seu domínio auditivo.') +
          '</div></div>' +
          '<div style="padding:20px 24px;border-bottom:1px solid var(--border)">' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
          HI_COLOR +
          ';margin-bottom:12px">📋 Resumo da Rodada</div>' +
          '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<div style="padding:9px 12px;background:' +
          (listenOk ? 'rgba(45,106,79,0.07)' : 'var(--red-dim)') +
          ';border-left:3px solid ' +
          (listenOk ? '#2d6a4f' : 'var(--red)') +
          ';font-size:12px;color:' +
          (listenOk ? '#2d6a4f' : 'var(--red2)') +
          '">' +
          (listenOk ? '&#10003;' : '&#10007;') +
          ' Ouvir &mdash; ' +
          round.question +
          '</div>' +
          '<div style="padding:9px 12px;background:' +
          (recogOk ? 'rgba(45,106,79,0.07)' : 'var(--red-dim)') +
          ';border-left:3px solid ' +
          (recogOk ? '#2d6a4f' : 'var(--red)') +
          ';font-size:12px;color:' +
          (recogOk ? '#2d6a4f' : 'var(--red2)') +
          '">' +
          (recogOk ? '&#10003;' : '&#10007;') +
          ' Reconhecimento &mdash; ' +
          round.recognize_question +
          '</div>' +
          '<div style="padding:9px 12px;background:' +
          (newctxOk ? 'rgba(45,106,79,0.07)' : 'var(--red-dim)') +
          ';border-left:3px solid ' +
          (newctxOk ? '#2d6a4f' : 'var(--red)') +
          ';font-size:12px;color:' +
          (newctxOk ? '#2d6a4f' : 'var(--red2)') +
          '">' +
          (newctxOk ? '&#10003;' : '&#10007;') +
          ' Novo Contexto &mdash; ' +
          round.new_question +
          '</div>' +
          '</div></div>' +
          '<div style="padding:20px 24px;border-bottom:1px solid var(--border)">' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Domínio atual: <strong style="color:' +
          HI_COLOR +
          '">' +
          reduction.spoken +
          '</strong></div>' +
          '<div style="height:6px;background:var(--border);overflow:hidden"><div style="height:100%;background:' +
          HI_COLOR +
          ';width:' +
          dom +
          '%;transition:width 0.5s"></div></div>' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:11px;color:" +
          HI_COLOR +
          ';margin-top:5px;font-weight:700">' +
          dom +
          '%</div>' +
          '</div>' +
          '<div style="padding:16px 24px;background:var(--bg2);display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">' +
          '<button onclick="hiExit()" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:10px 20px;font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;letter-spacing:1.5px;cursor:pointer">Ver Domínio</button>' +
          '<button onclick="hiStartRound()" style="background:' +
          HI_COLOR +
          ";border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer\">🎧 Próxima Rodada</button>" +
          '</div>' +
          (ciGameState.hearItPhoneticLog.length
            ? '<div style="padding:16px 24px;border-top:1px solid var(--border)">' +
              '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:10px">🎙️ Sons ainda confusos esta sessão</div>' +
              '<div style="display:flex;flex-direction:column;gap:6px">' +
              ciGameState.hearItPhoneticLog
                .map(function (entry) {
                  return '<div style="padding:8px 12px;background:#fffbf0;border-left:3px solid var(--gold);font-size:12px;color:var(--ink2);line-height:1.7">' + '<strong style="color:var(--ink)">' + entry.word + '</strong>' + (entry.pair ? ' &nbsp;&#8594;&nbsp; forma natural: <strong style="color:' + HI_COLOR + '">' + entry.pair.reduced + '</strong>' : '') + '</div>';
                })
                .join('') +
              '</div></div>'
            : '') +
          '</div>'
        );
      }

      function hiAdvanceStep(next) {
        var hi = ciGameState.hi;
        if (next === 'listen' && !hi.seen[hi._currentReduction.id]) {
          hi.seen[hi._currentReduction.id] = true;
        }
        hi.step = next;
        renderHearIt();
        scrollToCIContent();
      }

      function hiExit() {
        ciGameState.hi._currentReduction = null;
        ciGameState.hi._currentRound = null;
        renderHearIt();
        scrollToCIContent();
      }

      // ══════════════════════════════════════════════════════════════════
      // HEAR IT — IMPROVEMENT 3A: ERROR DIAGNOSTIC
      // ══════════════════════════════════════════════════════════════════

      function hiSetMode(modeId) {
        ciGameState.hi.mode = modeId;
        ciGameState.hi._currentReduction = null;
        renderHearIt();
      }

      function hiShowToast(msg) {
        var old = document.getElementById('hi-toast');
        if (old) old.remove();
        var el = document.createElement('div');
        el.id = 'hi-toast';
        el.textContent = msg;
        el.style.cssText = 'position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:' + HI_COLOR + ";color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:1px;z-index:9999;pointer-events:none;transition:opacity 0.5s";
        document.body.appendChild(el);
        setTimeout(function () {
          el.style.opacity = '0';
          setTimeout(function () {
            el.remove();
          }, 500);
        }, 2200);
      }

      function hiDiagPanelHtml(step, reduction) {
        var safe = reduction.spoken.replace(/'/g, "\\'");
        var pair = hiFindConnectedPair(reduction.spoken);
        var diag = ciGameState.hiDiag;
        if (diag.drillActive && diag.pending === step) {
          return hiDrillPanelHtml(step, reduction, pair);
        }
        return (
          '<div style="margin-top:14px;background:var(--bg2);border:1px solid var(--border);border-left:4px solid var(--gold);overflow:hidden">' +
          '<div style="padding:10px 16px;background:rgba(180,130,0,0.08)">' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:6px">🔎 Por que errei?</div>' +
          '<div style="font-size:13px;color:var(--ink2);line-height:1.7;margin-bottom:12px">Selecione o que melhor descreve o que aconteceu:</div>' +
          '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<button onclick="hiDiagSRS(\'' +
          step +
          '\')" style="background:var(--surface);border:1px solid var(--border);color:var(--ink2);padding:10px 14px;font-family:\'Barlow\',sans-serif;font-size:13px;text-align:left;cursor:pointer">Não conhecia a palavra <strong style=\"color:' +
          HI_COLOR +
          '\">' +
          reduction.spoken +
          '</strong> →  <span style=\"font-size:11px;color:var(--ink4)\">Adicionar ao SRS</span></button>' +
          '<button onclick="hiDiagDrill(\'' +
          step +
          '\')" style="background:var(--surface);border:1px solid var(--border);color:var(--ink2);padding:10px 14px;font-family:\'Barlow\',sans-serif;font-size:13px;text-align:left;cursor:pointer">Conhecia a palavra mas não reconheci o som → <span style=\"font-size:11px;color:var(--ink4)\">Treino rápido de 60s</span></button>' +
          '</div></div></div>'
        );
      }

      function hiDrillPanelHtml(step, reduction, pair) {
        var safeReduced = pair.reduced.replace(/'/g, "\\'");
        var safeFull = pair.full.replace(/'/g, "\\'");
        var drillRound = ciGameState.hiDiag.drillRound;
        return (
          '<div style="margin-top:14px;background:var(--bg2);border:1px solid var(--border);border-left:4px solid ' +
          HI_COLOR +
          ';overflow:hidden">' +
          '<div style="padding:12px 16px;background:rgba(107,79,160,0.06)">' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
          HI_COLOR +
          ';margin-bottom:8px">🎙️ Micro-drill ' +
          (drillRound + 1) +
          '/2 — 60s</div>' +
          '<div style="display:flex;gap:10px;margin-bottom:12px;flex-wrap:wrap">' +
          '<button onclick="AudioEngine.speak(\'' +
          safeReduced +
          '\',function(){})" style="background:' +
          HI_COLOR +
          ";border:none;color:#fff;padding:9px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;cursor:pointer\">▶ " +
          pair.reduced +
          ' <span style=\"font-size:10px;opacity:0.8\">(fala natural)</span></button>' +
          '<button onclick="AudioEngine.speak(\'' +
          safeFull +
          '\',function(){})" style="background:transparent;border:1px solid ' +
          HI_COLOR +
          ';color:' +
          HI_COLOR +
          ";padding:9px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;cursor:pointer\">▶ " +
          pair.full +
          ' <span style=\"font-size:10px;opacity:0.7\">(forma completa)</span></button>' +
          '</div>' +
          '<div style="font-size:13px;color:var(--ink2);line-height:1.7;margin-bottom:12px">Ouça os dois. Você consegue distinguir a diferença?</div>' +
          '<div style="display:flex;gap:8px">' +
          '<button onclick="hiDrillResult(\'' +
          step +
          "','distinguish')\" style=\"flex:1;background:rgba(45,106,79,0.1);border:1px solid #2d6a4f;color:#2d6a4f;padding:9px 12px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;cursor:pointer\">✓ Agora consigo distinguir</button>" +
          '<button onclick="hiDrillResult(\'' +
          step +
          "','confused')\" style=\"flex:1;background:var(--red-dim);border:1px solid var(--red);color:var(--red2);padding:9px 12px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;cursor:pointer\">✗ Ainda confuso</button>" +
          '</div></div></div>'
        );
      }

      function hiDiagSRS(step) {
        var reduction = ciGameState.hi._currentReduction;
        var term = reduction.spoken;
        var entry = { s: reduction.discovery.sentence, t: term, pt: reduction.discovery.pt };
        if (!srsData[term]) {
          srsData[term] = { term: term, allSentences: [], active: [], known: [], unknown: [], cyclesDone: 0, addedBatches: 0, userSentences: [] };
        }
        var d = srsData[term];
        if (
          !d.allSentences.some(function (x) {
            return x.s === entry.s;
          })
        )
          d.allSentences.push(entry);
        if (!d.active.includes(entry.s)) d.active.push(entry.s);
        srsSaveData(srsData);
        ciGameState.hiDiag.resolved[step] = true;
        ciGameState.hiDiag.pending = null;
        hiShowToast('✓ Adicionado ao SRS.');
        renderHearIt();
      }

      function hiDiagDrill(step) {
        var reduction = ciGameState.hi._currentReduction;
        ciGameState.hiDiag.drillActive = true;
        ciGameState.hiDiag.pending = step;
        ciGameState.hiDiag.drillPair = hiFindConnectedPair(reduction.spoken);
        ciGameState.hiDiag.drillRound = 0;
        ciGameState.hiDiag.drillResult = null;
        renderHearIt();
      }

      function hiDrillResult(step, result) {
        var diag = ciGameState.hiDiag;
        var reduction = ciGameState.hi._currentReduction;
        if (result === 'distinguish' || diag.drillRound >= 1) {
          if (result === 'confused') {
            ciGameState.hearItPhoneticLog.push({ word: reduction.spoken, pair: diag.drillPair });
          }
          diag.drillActive = false;
          diag.drillResult = result;
          diag.resolved[step] = true;
          diag.pending = null;
        } else {
          diag.drillRound = 1;
        }
        renderHearIt();
      }

      // ══════════════════════════════════════════════════════════════════
      // HEAR IT — IMPROVEMENT 3B: MINIMAL PAIRS MODE
      // ══════════════════════════════════════════════════════════════════

      function hiMenuMinimalPairs() {
        var st = ciGameState.hearItMinimalPairsState;
        return (
          '<div style="background:' +
          HI_COLOR_DIM +
          ';border:1px solid rgba(107,79,160,0.25);border-left:4px solid ' +
          HI_COLOR +
          ';padding:12px 16px;margin-bottom:20px;font-size:13px;color:var(--ink2);line-height:1.8">' +
          '🔤 <strong>Pares Mínimos</strong> — Ouça a palavra reproduzida e identifique qual dos dois sons você ouviu. Foco em erros típicos de falantes de português.</div>' +
          '<div style="background:var(--surface);border:1px solid var(--border);padding:14px 18px;margin-bottom:16px">' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
          HI_COLOR +
          ';margin-bottom:6px">Placar da sessão</div>' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:900;color:" +
          HI_COLOR +
          '">' +
          st.score +
          '<span style="font-size:14px;color:var(--ink4);font-weight:400"> / ' +
          st.total +
          '</span></div></div>' +
          '<button onclick="hiStartMinimalPairs()" style="width:100%;padding:16px;background:' +
          HI_COLOR +
          ";border:none;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:2px;text-transform:uppercase;cursor:pointer\">🔤 Iniciar Pares Mínimos</button>"
        );
      }

      function hiStartMinimalPairs() {
        var st = ciGameState.hearItMinimalPairsState;
        var pool = HI_MINIMAL_PAIRS.slice().sort(function () {
          return Math.random() - 0.5;
        });
        st.sessionPairs = pool;
        st.idx = 0;
        st.answered = null;
        st.target = null;
        hiPickMinimalPairItem();
        renderHearIt();
      }

      function hiPickMinimalPairItem() {
        var st = ciGameState.hearItMinimalPairsState;
        if (st.idx >= st.sessionPairs.length) {
          st.idx = 0;
          st.sessionPairs.sort(function () {
            return Math.random() - 0.5;
          });
        }
        st.target = Math.random() < 0.5 ? 'a' : 'b';
        st.answered = null;
      }

      function hiAnswerMinimalPair(choice) {
        var st = ciGameState.hearItMinimalPairsState;
        if (st.answered !== null) return;
        st.answered = choice;
        st.total++;
        if (choice === st.target) st.score++;
        renderHearIt();
      }

      function hiNextMinimalPair() {
        var st = ciGameState.hearItMinimalPairsState;
        st.idx++;
        hiPickMinimalPairItem();
        renderHearIt();
      }

      function renderHIMinimalPairs(container) {
        var hi = ciGameState.hi;
        var st = ciGameState.hearItMinimalPairsState;
        if (!st.sessionPairs.length) {
          renderHIMenu(container);
          return;
        }
        var pair = st.sessionPairs[st.idx % st.sessionPairs.length];
        var targetWord = pair[st.target];
        var safeTarget = targetWord.replace(/'/g, "\\'");
        var answered = st.answered;
        var correct = answered === st.target;

        var optBtns = ['a', 'b']
          .map(function (k) {
            var word = pair[k];
            var bg, border, color;
            if (answered !== null) {
              if (k === st.target) {
                bg = 'rgba(45,106,79,0.08)';
                border = '#2d6a4f';
                color = '#2d6a4f';
              } else if (k === answered) {
                bg = 'var(--red-dim)';
                border = 'var(--red)';
                color = 'var(--red2)';
              } else {
                bg = 'var(--bg)';
                border = 'var(--border)';
                color = 'var(--ink4)';
              }
            } else {
              bg = 'var(--bg)';
              border = 'var(--border)';
              color = 'var(--ink2)';
            }
            return '<button onclick="hiAnswerMinimalPair(\'' + k + '\')" style="flex:1;padding:16px 12px;background:' + bg + ';border:2px solid ' + border + ';color:' + color + ";font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:800;cursor:" + (answered !== null ? 'default' : 'pointer') + ';letter-spacing:1px">' + word + '</button>';
          })
          .join('');

        var fbHtml = answered !== null ? '<div style="margin-top:12px;padding:11px 15px;background:' + (correct ? 'rgba(45,106,79,0.06)' : 'var(--red-dim)') + ';border-left:3px solid ' + (correct ? '#2d6a4f' : 'var(--red)') + ';font-size:13px;color:' + (correct ? '#2d6a4f' : 'var(--red2)') + ';line-height:1.8">' + (correct ? '&#10003; Correto!' : '&#10007; Era <strong>' + pair[st.target] + '</strong>.') + ' <span style="color:var(--ink3);font-size:12px">' + pair.hint + '</span></div>' : '';

        container.innerHTML =
          '<div>' +
          '<div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">' +
          '<button onclick="hiSetMode(\'reductions\')" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:6px 13px;font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">&#8592; Menu</button>' +
          '<div style="flex:1"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:13px;font-weight:800;color:' +
          HI_COLOR +
          '">🔤 Pares Mínimos</div></div>' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:" +
          HI_COLOR +
          '">' +
          st.score +
          ' / ' +
          st.total +
          '</div></div>' +
          '<div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
          '<div style="background:' +
          HI_COLOR +
          ';padding:13px 20px"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🎧 Qual palavra você ouviu?</div>' +
          '<div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Pressione reproduzir, ouça e selecione a palavra correta.</div></div>' +
          '<div style="padding:22px">' +
          '<div style="text-align:center;padding:24px;background:var(--bg2);border:2px dashed var(--border2);margin-bottom:18px">' +
          '<button onclick="AudioEngine.speak(\'' +
          safeTarget +
          '\',function(){})" style="background:' +
          HI_COLOR +
          ";border:none;color:#fff;padding:14px 36px;font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:800;letter-spacing:2px;cursor:pointer\">&#9654; Reproduzir</button>" +
          '<div style="font-size:11px;color:var(--ink4);margin-top:8px;font-style:italic">Ouça quantas vezes precisar</div></div>' +
          '<div style="display:flex;gap:12px;margin-bottom:8px">' +
          optBtns +
          '</div>' +
          fbHtml +
          '</div>' +
          (answered !== null ? '<div style="padding:12px 20px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end"><button onclick="hiNextMinimalPair()" style="background:' + HI_COLOR + ";border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer\">Próximo Par &#8594;</button></div>" : '') +
          '</div></div>';
      }

      // ══════════════════════════════════════════════════════════════════
      // HEAR IT — IMPROVEMENT 3C: SOUND DISCRIMINATION (DOIS SONS)
      // ══════════════════════════════════════════════════════════════════

      function hiMenuTwoSounds() {
        var st = ciGameState.hearItSoundState;
        var tierLabels = { 1: 'Tier 1 — Palavras isoladas', 2: 'Tier 2 — Frases curtas', 3: 'Tier 3 — Frases completas (connected speech)' };
        var tierBtns = [1, 2, 3]
          .map(function (t) {
            var active = st.tier === t;
            return '<button onclick="hiSetSoundTier(' + t + ')" style="flex:1;padding:9px 6px;background:' + (active ? HI_COLOR : 'var(--surface)') + ';border:1px solid ' + (active ? HI_COLOR : 'var(--border)') + ';color:' + (active ? '#fff' : 'var(--ink2)') + ";font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;cursor:pointer\">Tier " + t + '</button>';
          })
          .join('');
        return (
          '<div style="background:' +
          HI_COLOR_DIM +
          ';border:1px solid rgba(107,79,160,0.25);border-left:4px solid ' +
          HI_COLOR +
          ';padding:12px 16px;margin-bottom:16px;font-size:13px;color:var(--ink2);line-height:1.8">' +
          '👂 <strong>Dois Sons</strong> — Ouça o áudio e identifique qual das duas opções escritas foi dita. ' +
          tierLabels[st.tier] +
          '.</div>' +
          '<div style="display:flex;gap:6px;margin-bottom:16px">' +
          tierBtns +
          '</div>' +
          '<div style="background:var(--surface);border:1px solid var(--border);padding:14px 18px;margin-bottom:16px">' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
          HI_COLOR +
          ';margin-bottom:6px">Placar — Tier ' +
          st.tier +
          '</div>' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:900;color:" +
          HI_COLOR +
          '">' +
          st.score +
          '<span style="font-size:14px;color:var(--ink4);font-weight:400"> / ' +
          st.total +
          '</span></div></div>' +
          '<button onclick="hiStartTwoSounds()" style="width:100%;padding:16px;background:' +
          HI_COLOR +
          ";border:none;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:2px;text-transform:uppercase;cursor:pointer\">👂 Iniciar Dois Sons</button>"
        );
      }

      function hiSetSoundTier(t) {
        ciGameState.hearItSoundState.tier = t;
        ciGameState.hearItSoundState.score = 0;
        ciGameState.hearItSoundState.total = 0;
        ciGameState.hearItSoundState.sessionItems = [];
        renderHearIt();
      }

      function hiStartTwoSounds() {
        var st = ciGameState.hearItSoundState;
        var tierKey = 'tier' + st.tier;
        var pool = HI_SOUND_PAIRS[tierKey].slice().sort(function () {
          return Math.random() - 0.5;
        });
        st.sessionItems = pool;
        st.idx = 0;
        st.answered = null;
        st.target = null;
        hiPickTwoSoundsItem();
        renderHearIt();
      }

      function hiPickTwoSoundsItem() {
        var st = ciGameState.hearItSoundState;
        if (st.idx >= st.sessionItems.length) {
          st.idx = 0;
          st.sessionItems.sort(function () {
            return Math.random() - 0.5;
          });
        }
        st.target = Math.random() < 0.5 ? 'a' : 'b';
        st.answered = null;
      }

      function hiAnswerTwoSounds(choice) {
        var st = ciGameState.hearItSoundState;
        if (st.answered !== null) return;
        st.answered = choice;
        st.total++;
        if (choice === st.target) st.score++;
        if (st.score > 0 && st.total >= 5 && st.score / st.total >= 0.8 && st.tier < 3) {
          ciGameState.hearItSoundState._tierUp = true;
        }
        renderHearIt();
      }

      function hiNextTwoSounds() {
        var st = ciGameState.hearItSoundState;
        if (st._tierUp) {
          st._tierUp = false;
          hiSetSoundTier(st.tier + 1);
          return;
        }
        st.idx++;
        hiPickTwoSoundsItem();
        renderHearIt();
      }

      function renderHITwoSounds(container) {
        var st = ciGameState.hearItSoundState;
        if (!st.sessionItems.length) {
          renderHIMenu(container);
          return;
        }
        var item = st.sessionItems[st.idx % st.sessionItems.length];
        var targetText = item[st.target];
        var safeTarget = targetText.replace(/'/g, "\\'").replace(/"/g, '&quot;');
        var answered = st.answered;
        var correct = answered === st.target;
        var tierLabels = { 1: 'Tier 1 — Palavras', 2: 'Tier 2 — Frases', 3: 'Tier 3 — Fala Conectada' };

        var optBtns = ['a', 'b']
          .map(function (k) {
            var text = item[k];
            var bg, border, color;
            if (answered !== null) {
              if (k === st.target) {
                bg = 'rgba(45,106,79,0.08)';
                border = '#2d6a4f';
                color = '#2d6a4f';
              } else if (k === answered) {
                bg = 'var(--red-dim)';
                border = 'var(--red)';
                color = 'var(--red2)';
              } else {
                bg = 'var(--bg)';
                border = 'var(--border)';
                color = 'var(--ink4)';
              }
            } else {
              bg = 'var(--bg)';
              border = 'var(--border)';
              color = 'var(--ink2)';
            }
            return '<button onclick="hiAnswerTwoSounds(\'' + k + '\')" style="flex:1;padding:14px 10px;background:' + bg + ';border:2px solid ' + border + ';color:' + color + ";font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;cursor:" + (answered !== null ? 'default' : 'pointer') + ';line-height:1.5;text-align:center">' + text + '</button>';
          })
          .join('');

        var tierUpBanner = st._tierUp ? '<div style="margin-top:12px;padding:11px 15px;background:rgba(45,106,79,0.06);border-left:3px solid #2d6a4f;font-size:13px;color:#2d6a4f;line-height:1.8">&#127881; Excelente desempenho! Avançando para o próximo tier.</div>' : '';

        var fbHtml = answered !== null ? '<div style="margin-top:12px;padding:11px 15px;background:' + (correct ? 'rgba(45,106,79,0.06)' : 'var(--red-dim)') + ';border-left:3px solid ' + (correct ? '#2d6a4f' : 'var(--red)') + ';font-size:13px;color:' + (correct ? '#2d6a4f' : 'var(--red2)') + ';line-height:1.8">' + (correct ? '&#10003; Correto! Você distinguiu o som.' : '&#10007; Era: <em>' + item[st.target] + '</em>') + '</div>' + tierUpBanner : '';

        container.innerHTML =
          '<div>' +
          '<div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">' +
          '<button onclick="hiSetMode(\'reductions\')" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:6px 13px;font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">&#8592; Menu</button>' +
          '<div style="flex:1"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:13px;font-weight:800;color:' +
          HI_COLOR +
          '">👂 Dois Sons &mdash; ' +
          tierLabels[st.tier] +
          '</div></div>' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:" +
          HI_COLOR +
          '">' +
          st.score +
          ' / ' +
          st.total +
          '</div></div>' +
          '<div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
          '<div style="background:' +
          HI_COLOR +
          ';padding:13px 20px"><div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">👂 O que você ouviu?</div>' +
          '<div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Pressione reproduzir, depois selecione qual das opções foi dita.</div></div>' +
          '<div style="padding:22px">' +
          '<div style="text-align:center;padding:24px;background:var(--bg2);border:2px dashed var(--border2);margin-bottom:18px">' +
          '<button onclick="AudioEngine.speak(\'' +
          safeTarget +
          '\',function(){})" style="background:' +
          HI_COLOR +
          ";border:none;color:#fff;padding:14px 36px;font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:800;letter-spacing:2px;cursor:pointer\">&#9654; Reproduzir</button>" +
          '<div style="font-size:11px;color:var(--ink4);margin-top:8px;font-style:italic">Ouça quantas vezes precisar</div></div>' +
          '<div style="display:flex;gap:12px;margin-bottom:8px">' +
          optBtns +
          '</div>' +
          fbHtml +
          '</div>' +
          (answered !== null ? '<div style="padding:12px 20px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end"><button onclick="hiNextTwoSounds()" style="background:' + HI_COLOR + ";border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer\">Próximo &#8594;</button></div>" : '') +
          '</div></div>';
      }

