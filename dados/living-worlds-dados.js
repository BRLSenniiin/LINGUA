      // ═══════════════════════════════════
      // LIVING WORLDS — MINIJOGO
      // Estrutura: Mundo (World) → Área (Area) → Situação (Situation) →
      // Cena (Scene) → Frases Naturais (Fase 1 com círculos de objetos,
      // Fase 2 sem eles) → Progresso.
      // Conteúdo completo (textos, glossário, perguntas) está pronto só
      // para Forest → Picnic Area → "Fazer um piquenique" → cena "A
      // Sunday picnic". As demais áreas/situações já existem no mapa
      // navegável, mas mostram "Em breve" — basta adicionar novos itens
      // nos arrays abaixo, seguindo o mesmo formato, pra expandir.
      // ═══════════════════════════════════

      const LW_WORLDS = [
        { id: 'forest', name: 'Forest', icon: '🌲', desc: 'Trilhas, fogueiras e piqueniques em um cenário natural. Cada área guarda situações e cenas diferentes.' },
        { id: 'school', name: 'School', icon: '🏫', desc: 'Salas de aula, corredores e pátio em um ambiente escolar. Cada área guarda situações e cenas diferentes.' },
        { id: 'asylum', name: 'Hospício', icon: '🏥', desc: 'Corredores, alas e salas de um ambiente institucional isolado. Cada área guarda situações e cenas diferentes.' },
      ];

      const LW_AREAS = [
        { id: 'picnic-area', worldId: 'forest', icon: '🧺', name: 'Picnic Area', intro: `Um gramado aberto à sombra de árvores altas, com mesas de madeira espalhadas pelo espaço. É aqui que famílias e grupos de amigos param para comer, conversar e descansar antes de seguir explorando a floresta. As situações desta área giram em torno de comida, objetos do dia a dia e conversas casuais.` },
        { id: 'river', worldId: 'forest', icon: '🏞️', name: 'River', intro: `Uma correnteza calma que corta a floresta, com pedras lisas nas margens. Boa parte do vocabulário aqui vem de atividades na água e ao redor dela.` },
        { id: 'campfire', worldId: 'forest', icon: '🔥', name: 'Campfire', intro: `Um círculo de pedras enegrecidas pelo fogo, cercado por troncos usados como bancos. Situações típicas envolvem preparar o acampamento e passar a noite ao ar livre.` },
        { id: 'trail', worldId: 'forest', icon: '🥾', name: 'Trail', intro: `Uma trilha de terra batida que serpenteia entre as árvores. Aqui o foco está em caminhadas, orientação e observações ao longo do percurso.` },
        { id: 'wildlife', worldId: 'forest', icon: '🦌', name: 'Wildlife', intro: `Uma área mais densa da floresta, onde animais aparecem com frequência. Situações aqui envolvem observação, fotografia e cuidado com a natureza.` },
        { id: 'lumber-camp', worldId: 'forest', icon: '🪓', name: 'Lumber Camp', intro: `Um pequeno acampamento de trabalho, com troncos empilhados e ferramentas apoiadas contra as árvores. O vocabulário aqui é mais técnico e ligado a trabalho manual.` },
        { id: 'cabin', worldId: 'forest', icon: '🏚️', name: 'Cabin', intro: `Uma cabana de madeira isolada, usada por quem passa mais tempo na floresta. Situações domésticas dentro de um cenário rústico.` },
        { id: 'ranger-station', worldId: 'forest', icon: '🚩', name: 'Ranger Station', intro: `Um pequeno posto onde guardas florestais organizam informações sobre a área. Vocabulário ligado a regras, avisos e orientação de visitantes.` },
        { id: 'observation-point', worldId: 'forest', icon: '🔭', name: 'Observation Point', intro: `Um mirante elevado com vista para toda a floresta. Boa parte das situações aqui envolve descrever paisagens e observações à distância.` },
        { id: 'classroom', worldId: 'school', icon: '📚', name: 'Classroom', intro: `Uma sala de aula com carteiras enfileiradas, um quadro à frente e a mesa do professor. É aqui que acontecem as aulas, provas e trabalhos em grupo. As situações desta área giram em torno de matérias, materiais escolares e interações entre alunos e professor.` },
        { id: 'hallway', worldId: 'school', icon: '🚪', name: 'Hallway', intro: `Um corredor comprido com armários enfileirados nas paredes e portas de salas de aula dos dois lados. Aqui os alunos se cruzam entre uma aula e outra, pegam materiais nos armários e trocam algumas palavras rápidas antes do sinal tocar.` },
        { id: 'rooftop', worldId: 'school', icon: '🏙️', name: 'Rooftop', intro: `O terraço da escola, um lugar tranquilo com vista para a cidade, geralmente vazio fora do horário de aula. É onde alunos vêm para conversas mais sérias, para pensar ou simplesmente descansar longe do movimento.` },
        { id: 'courtyard', worldId: 'school', icon: '🌳', name: 'Courtyard', intro: `Um pátio aberto com bancos e algumas árvores, movimentado durante o intervalo. Situações aqui envolvem encontros casuais, lanches rápidos e conversas entre colegas ao ar livre.` },
        { id: 'gymnasium', worldId: 'school', icon: '🏀', name: 'Gymnasium', intro: `Um ginásio amplo usado para aulas de educação física e treinos de times esportivos. O vocabulário aqui é ligado a esportes, equipamentos e competições escolares.` },
        { id: 'library', worldId: 'school', icon: '📖', name: 'Library', intro: `Uma biblioteca silenciosa com estantes altas de livros e mesas de estudo. Aqui os alunos pesquisam, estudam para provas ou simplesmente procuram um lugar quieto para se concentrar.` },
        { id: 'cafeteria', worldId: 'school', icon: '🍱', name: 'Cafeteria', intro: `O refeitório da escola, com mesas compridas e uma fila para pegar comida. É o ponto de encontro na hora do almoço, onde as situações giram em torno de comida, escolhas de cardápio e conversas de mesa.` },
        { id: 'student-council-room', worldId: 'school', icon: '🗳️', name: 'Student Council Room', intro: `Uma sala menor reservada para o grêmio estudantil, com uma mesa de reuniões e cartazes de eventos na parede. Situações aqui envolvem organização de atividades escolares, votações e planejamento de eventos.` },
        { id: 'faculty-office', worldId: 'school', icon: '🧑‍🏫', name: 'Faculty Office', intro: `A sala dos professores, cheia de mesas de trabalho e pilhas de provas para corrigir. É aqui que os alunos vêm para conversar com professores sobre notas, avisos ou orientação escolar.` },
        { id: 'restroom', worldId: 'school', icon: '🚻', name: 'Restroom', intro: `O banheiro da escola, geralmente próximo aos corredores principais. Um lugar de passagem rápida entre aulas, mas também onde acontecem pequenas pausas e encontros inesperados entre alunos.` },
        { id: 'school-entrance', worldId: 'school', icon: '🚸', name: 'School Entrance', intro: `O portão e a entrada principal da escola, onde os alunos trocam os sapatos de rua pelos sapatos internos antes de entrar. Situações aqui giram em torno de chegadas, saídas e cumprimentos entre colegas.` },
        { id: 'principals-office', worldId: 'school', icon: '🧑‍💼', name: "Principal's Office", intro: `A sala do diretor, decorada de forma mais formal que o resto da escola. É reservada para conversas sérias, advertências e assuntos administrativos que envolvem pais e responsáveis.` },
        { id: 'nurses-office', worldId: 'school', icon: '🩹', name: "Nurse's Office", intro: `A enfermaria da escola, com uma cama de descanso e um armário de primeiros socorros. Alunos vêm aqui quando passam mal ou se machucam, e o ambiente calmo também favorece conversas mais íntimas.` },
        { id: 'club-room', worldId: 'school', icon: '🎭', name: 'Club Room', intro: `Uma sala reservada para atividades extracurriculares, com materiais e cartazes do clube espalhados pelas paredes. Situações aqui envolvem ensaios, reuniões e projetos em grupo fora do horário normal de aula.` },
        { id: 'music-room', worldId: 'school', icon: '🎵', name: 'Music Room', intro: `Uma sala equipada com instrumentos musicais e partituras organizadas em estantes. Aqui acontecem aulas de música, ensaios de coral e práticas individuais de instrumento.` },
        { id: 'locker-room', worldId: 'school', icon: '👕', name: 'Locker Room', intro: `Um vestiário com fileiras de armários usados antes e depois das aulas de educação física. O vocabulário aqui é ligado a roupas, equipamentos esportivos e a rotina de trocar de roupa.` },
        { id: 'shoe-locker-area', worldId: 'school', icon: '👟', name: 'Shoe Locker Area', intro: `Um corredor com escaninhos individuais onde cada aluno guarda seus sapatos externos. É um ponto de passagem obrigatório todos os dias, e também onde bilhetes e recados costumam ser deixados entre colegas.` },
        { id: 'counseling-office', worldId: 'school', icon: '🛋️', name: 'Counseling Office', intro: `A sala de orientação psicológica da escola, com um ambiente mais reservado e acolhedor que o resto do prédio. É aqui que alunos conversam com o orientador ou psicólogo escolar sobre dificuldades pessoais, escolhas de carreira ou problemas do dia a dia.` },
        { id: 'reception', worldId: 'asylum', icon: '🛎️', name: 'Reception', intro: `A recepção do hospício, com uma mesa de atendimento e uma sala de espera simples. É o primeiro ponto de contato para visitantes, pacientes e familiares, ligado a cadastros, horários de visita e orientações iniciais.` },
        { id: 'patient-ward', worldId: 'asylum', icon: '🛏️', name: 'Patient Ward', intro: `A ala onde ficam os quartos dos pacientes, com camas simples e um corredor central. Situações aqui giram em torno da rotina diária, descanso e interações entre pacientes e equipe de enfermagem.` },
        { id: 'therapy-room', worldId: 'asylum', icon: '🗣️', name: 'Therapy Room', intro: `Uma sala reservada para sessões de terapia individual, com poltronas confortáveis e iluminação suave. Aqui acontecem conversas mais pessoais entre paciente e terapeuta sobre sentimentos e progresso do tratamento.` },
        { id: 'common-room', worldId: 'asylum', icon: '🛋️', name: 'Common Room', intro: `Uma sala de convivência com sofás, jogos de mesa e uma televisão. É onde os pacientes passam o tempo livre, socializam e participam de atividades em grupo organizadas pela equipe.` },
        { id: 'cafeteria-asylum', worldId: 'asylum', icon: '🍽️', name: 'Cafeteria', intro: `O refeitório do hospício, com mesas compartilhadas e horários fixos de refeição. Situações aqui envolvem comida, rotina alimentar e conversas entre pacientes durante as refeições.` },
        { id: 'medical-office', worldId: 'asylum', icon: '🩺', name: 'Medical Office', intro: `O consultório médico, equipado para exames de rotina e acompanhamento de medicação. Aqui acontecem consultas, avaliações periódicas e conversas sobre tratamento com médicos e enfermeiros.` },
        { id: 'garden', worldId: 'asylum', icon: '🌿', name: 'Garden', intro: `Um jardim externo com bancos e caminhos entre canteiros, usado para momentos ao ar livre. É um espaço mais tranquilo, ligado a passeios supervisionados e pausas fora dos ambientes internos.` },
        { id: 'staff-office', worldId: 'asylum', icon: '🗂️', name: 'Staff Office', intro: `A sala administrativa da equipe, com mesas de trabalho e arquivos de prontuários. Situações aqui envolvem organização de horários, reuniões da equipe e registro de informações sobre os pacientes.` },
      ];

      const LW_SITUATIONS = [
        { id: 'having-a-picnic', areaId: 'picnic-area', icon: '🧺', label: 'Fazer um piquenique' },
        { id: 'setting-up-tent', areaId: 'campfire', icon: '⛺', label: 'Montar uma barraca' },
        { id: 'lighting-a-fire', areaId: 'campfire', icon: '🔥', label: 'Acender uma fogueira' },
        { id: 'swimming-river', areaId: 'river', icon: '🏊', label: 'Tomar banho no rio' },
        { id: 'bird-photos', areaId: 'wildlife', icon: '📷', label: 'Tirar fotos de pássaros' },
        { id: 'chopping-wood', areaId: 'lumber-camp', icon: '🪵', label: 'Cortar lenha' },
        { id: 'hiking-trail', areaId: 'trail', icon: '🥾', label: 'Caminhar por uma trilha' },
        { id: 'called-to-office', areaId: 'principals-office', icon: '📋', label: 'Ser chamado à sala do diretor' },
      ];

      const LW_SCENES = [
        { id: 'wind-willows-river-picnic', situationId: 'having-a-picnic', title: 'A picnic by the river', subtitle: 'Baseada no clássico "The Wind in the Willows" (1908): Rat leva o recém-conhecido Mole pra conhecer o rio, e o piquenique vira um desfile de comida exagerada, visitas inesperadas e um mergulho acidental.' },
        { id: 'test-day-mixup', situationId: 'called-to-office', title: 'Called to the office', subtitle: 'Cena original, inspirada na situação de "Diary of a Wimpy Kid: Hard Luck" (2013): uma aluna é flagrada com um bilhete de respostas escondido durante uma prova e precisa explicar o ocorrido ao vice-diretor.' },
      ];

      const LW_SCENE_CONTENT = {
        'wind-willows-river-picnic': {
          phase1: {
            textPart1: `Before they set off, Rat disappears for a moment and comes back staggering under a fat, wicker luncheon-basket. "What's inside it?" asks Mole, wriggling with curiosity. "There's cold chicken inside it," replies the Rat, and rattles off a list so long — cold ham, cold beef, pickled gherkins, salad, French rolls, cress sandwiches, ginger beer — that Mole begs him to stop. "This is too much!" he cries, in ecstasies. Rat just shrugs; the other animals, he says, are always telling him he's a mean beast who cuts it very fine.

As they drift along the river, Rat can't stop praising the simple pleasure of boats. "There is nothing — absolute nothing — half so much worth doing as simply messing about in boats," he says dreamily, and he's so lost in the thought that he doesn't notice the boat is about to hit the bank until Mole shouts a warning. It's too late: Rat tips backward with his heels in the air, laughing the whole time.`,
            image: 'Images/WORLDS/Scene/Thewindinthewillows.webp',
            imageDesc: 'Mole and Rat unpacking a wicker picnic basket and spreading a tablecloth on the grass by a quiet river',
            textPart2: `They finally stop at a quiet backwater to eat. Mole insists on unpacking everything himself, laying out the tablecloth and every mysterious package while Rat stretches out on the grass. Halfway through the meal, a streak of bubbles on the water gives away a visitor: the Otter surfaces, already eyeing the food. "Greedy beggars!" he says. "Why didn't you invite me?" "This was an impromptu affair," Rat explains, introducing his new friend.

A little later, a striped head pokes out from a hedge — old Badger, come to see who's about. But the moment he spots company, he grunts "H'm! Company," turns around, and vanishes without another word. "That's just the sort of fellow he is," Rat says. "Simply hates Society!" They spend the rest of the meal gossiping about Toad, who keeps changing hobbies and is currently obsessed with a brand-new rowing boat — new clothes and all.`,
            glossary: [
              { term: 'they set off', explain: '"Set off" é phrasal verb pra "partir", "sair de viagem" — usado bem no início da cena, antes de qualquer outra coisa acontecer.' },
              { term: 'staggering under a fat', explain: '"Stagger" = cambalear, andar sem firmeza (geralmente por causa de peso ou tontura). Aqui descreve o Rat mal conseguindo carregar o volume da cesta.' },
              { term: 'replies', explain: 'Ordem invertida comum em textos literários pra marcar fala: em vez de "the Rat replies", o narrador escreve "replies the Rat" — o verbo vem antes do sujeito.' },
              { term: 'drift along', explain: '"Drift" = deixar-se levar pela correnteza, sem remar ativamente. "Drift along" reforça o clima tranquilo e sem pressa do passeio de barco.' },
              { term: 'tips backward', explain: '"Tip" = inclinar, virar de lado. "Tips backward" = ele se inclina/cai pra trás — descreve a queda cômica do Rat, distraído demais pra perceber a batida.' },
              { term: 'rowing', explain: '"Row" = remar. "Rowing boat" = barco a remo — o tipo de embarcação nova que o Toad está obcecado em comprar agora, segundo a fofoca do fim da cena.' },
              { term: 'just shrugs', explain: '"Shrug" = dar de ombros, gesto de indiferença ou "tanto faz". "Just shrugs" reforça que ele nem se abala com o comentário.' },
              { term: 'mean beast', explain: '"Mean" aqui é "mesquinho", "sovina" — não "malvado". "Beast" (fera/bicho) é usado de forma afetuosa e brincalhona entre os animais do livro, não como ofensa de verdade.' },
              { term: 'simple pleasure', explain: '"Simple pleasure" = prazer simples, satisfação que vem de algo pequeno e despretensioso — no caso, o próprio ato de andar de barco.' },
              { term: 'half so', explain: '"Half so much" é forma enfática de comparação, algo como "nem de longe tão" — reforça uma afirmação forte de um jeito meio antiquado e literário.' },
              { term: 'simply messing', explain: '"Simply" aqui reforça "messing about" (passar o tempo sem compromisso nem objetivo sério) — "simplesmente perder tempo", sem nenhuma outra intenção além do prazer da coisa em si.' },
              { term: 'thought that', explain: 'Estrutura "lost in the thought that..." = perdido no pensamento de que... — introduz uma ideia completa logo em seguida, como uma oração subordinada.' },
              { term: 'bank until', explain: '"Bank" aqui é "margem" (do rio), não "banco". "Until" marca o momento exato em que algo muda — ele só percebe a margem quando o Mole grita.' },
              { term: 'whole time', explain: '"The whole time" = o tempo todo, durante toda a ação descrita antes. Aqui reforça que ele riu do início ao fim da queda.' },
              { term: 'laying out', explain: '"Lay out" = estender, arrumar algo no chão ou numa superfície. Aqui, Mole "laying out the tablecloth" = estendendo a toalha de mesa.' },
              { term: 'unpack', explain: '"Unpack" = desembrulhar, tirar as coisas de dentro de algo (o oposto de "pack"). Descreve o Mole tirando tudo da cesta.' },
              { term: 'stretches out', explain: '"Stretch out" = espreguiçar-se, esticar o corpo de forma relaxada. Descreve o Rat se deitando confortável na grama.' },
              { term: 'eyeing', explain: '"Eye" como verbo = olhar fixamente pra algo, geralmente com interesse ou cobiça. "Eyeing the food" = de olho na comida.' },
              { term: 'pokes out', explain: '"Poke out" = espiar, aparecer de repente por uma abertura pequena — como uma cabeça saindo de dentro de uma moita.' },
              { term: 'gossiping', explain: '"Gossip" = fofocar, comentar a vida alheia de forma informal e despretensiosa — geralmente sobre alguém que não está presente.' },
              { term: 'hedge', explain: '"Hedge" = cerca viva, fileira de arbustos usada como divisória natural — bem comum em cenários rurais britânicos.' },
              { term: 'spots', explain: '"Spot" como verbo = notar, avistar algo rapidamente. "He spots company" = ele percebe que tem visita.' },
              { term: 'vanishes', explain: '"Vanish" = desaparecer de forma repentina e completa, quase como em mágica — mais dramático do que simplesmente "leave" (ir embora).' },
              { term: 'grunts', explain: '"Grunt" = grunhir, som curto e rude, típico de quem está incomodado ou não quer se alongar numa resposta.' },
            ],
            // ── FASE 1 JOGO 1 — Flash-Context Blitz ──
            blitzData: [
              {
                id: 'luncheon-basket',
                sentence: 'Rat comes back staggering under a fat, wicker <span class="target-highlight">luncheon-basket</span>.',
                options: [
                  { 
                    text: 'Cesta de Piquenique de Vime', 
                    icon: '🧺', 
                    correct: true,
                    whyWrong: '' 
                  },
                  { 
                    text: 'Caixa de Madeira para Peixes', 
                    icon: '📦', 
                    correct: false,
                    whyWrong: 'Você confundiu <strong>"basket"</strong> (cesta) com "box" (caixa). Além disso, não há referência a peixes ("fish"), mas sim ao almoço ("luncheon").' 
                  },
                  { 
                    text: 'Mesa Dobrável de Acampamento', 
                    icon: '🪑', 
                    correct: false,
                    whyWrong: 'Mesa dobrável em inglês seria <em>"folding table"</em>. O termo refere-se a um recipiente de transporte trançado, não a um móvel.' 
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Luncheon</strong> = Almoço (termo clássico/formal) | <strong>Basket</strong> = Cesta | <strong>Wicker</strong> = Vime trançado.',
                  combined: '<strong>Wicker luncheon-basket</strong>: Quando juntas, formam a tradicional <em>cesta de vime estruturada com divisórias para transporte de refeições festivas</em> ao ar livre.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> Associe <u>LUNCH</u> (almoço) + <u>BASKET</u> (cesta de basquete / cesta trançada). Cesta de Almoço = Cesta de Piquenique!',
                contextAnalysis: 'O Rato emerge da sua toca cambaleando sob o peso de uma abarrotada cesta trançada, simbolizando a generosidade e o amor britânico pelos banquetes bucólicos.',
                examples: [
                  {
                    en: 'We packed a wicker luncheon-basket with fresh fruits and cheese for the afternoon.',
                    pt: 'Embalamos uma cesta de vime para almoço com frutas frescas e queijo para a tarde.'
                  },
                  {
                    en: 'The traditional wicker basket kept the food cool under the shade of the oak tree.',
                    pt: 'A cesta de vime tradicional manteve a comida fresca sob a sombra do carvalho.'
                  }
                ]
              },
              {
                id: 'cress-sandwiches',
                sentence: 'There is cold chicken, pickled gherkins, and <span class="target-highlight">cress sandwiches</span> inside.',
                options: [
                  { 
                    text: 'Sanduíches de Presunto', 
                    icon: '🥓', 
                    correct: false,
                    whyWrong: 'Presunto em inglês é <strong>"ham"</strong> (presente em <em>cold ham</em> no texto). <strong>"Cress"</strong> é um vegetal folhoso, não uma carne.' 
                  },
                  { 
                    text: 'Sanduíches de Agrião', 
                    icon: '🥬', 
                    correct: true,
                    whyWrong: '' 
                  },
                  { 
                    text: 'Torradas com Geleia', 
                    icon: '🍞', 
                    correct: false,
                    whyWrong: 'Torrada é <em>"toast"</em> e geleia é <em>"jam"</em>. O termo fala de sanduíches leves com uma erva picante fresca.' 
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Cress</strong> = Agrião (planta de sabor levemente picante) | <strong>Sandwich</strong> = Sanduíche.',
                  combined: '<strong>Cress sandwiches</strong>: Refere-se ao clássico lanche inglês de folhas frescas de agrião temperadas com manteiga ou ovo cozido.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> Lembre que <u>CRESS</u> lembra vegetação que <u>CRES</u>ce na água (Agrião d\'água). Cress = Agrião!',
                contextAnalysis: 'Enquanto o Rato desfia a lista infindável de guloseimas, a Toupeira entra em puro êxtase. Os sanduíches de agrião representam o ápice do chá da tarde britânico.',
                examples: [
                  {
                    en: 'She prepared delicate egg and cress sandwiches for the garden party.',
                    pt: 'Ela preparou delicados sanduíches de ovo com agrião para a festa no jardim.'
                  },
                  {
                    en: 'Fresh cress adds a crisp, slightly peppery flavor to any picnic sandwich.',
                    pt: 'Agrião fresco adiciona um sabor crocante e levemente apimentado a qualquer sanduíche.'
                  }
                ]
              },
              {
                id: 'cuts-it-fine',
                sentence: 'Rat is always telling him he is a mean beast who <span class="target-highlight">cuts it very fine</span>.',
                options: [
                  { 
                    text: 'Calcula tudo no limite / Pão-duro', 
                    icon: '📐', 
                    correct: true,
                    whyWrong: '' 
                  },
                  { 
                    text: 'Corta o pão em fatias finas', 
                    icon: '🔪', 
                    correct: false,
                    whyWrong: 'Esta é a <strong>pegadinha literal</strong>! Embora <em>cut</em> seja cortar e <em>fine</em> seja fino, quando usados juntos nesta estrutura formam uma <u>expressão idiomática</u> sobre limite e economia.' 
                  },
                  { 
                    text: 'Cozinha com grande perfeição', 
                    icon: '🍳', 
                    correct: false,
                    whyWrong: 'Você associou <em>fine</em> a algo "sofisticado", mas a expressão completa trata de restrição de margem, não de habilidade culinária.' 
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Cut</strong> = Cortar | <strong>Fine</strong> = Fino, preciso, delicado.',
                  combined: '<strong>To cut it fine / cut it very fine</strong>: Expressão idiomática que significa <em>agir no limite exato de tempo ou recursos, sem deixar margem de segurança ou sobra</em>.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> Imagine cortar um tecido <u>exatamente na linha</u>, sem margem de erro. "Cut it fine" = Cortar à risca / Ficar no limite apertado!',
                contextAnalysis: 'O Rato revela que os amigos da floresta o acusam de ser "pão-duro" e calcular as provisões sem qualquer folga.',
                examples: [
                  {
                    en: 'If we leave at 8:00, we are cutting it very fine to catch the morning train.',
                    pt: 'Se sairmos às 8h, estaremos no limite do tempo para pegar o trem da manhã.'
                  },
                  {
                    en: 'Don\'t cut it so fine with your budget; always leave room for surprises.',
                    pt: 'Não seja tão apertado ao extremo com o seu orçamento; deixe sempre margem para surpresas.'
                  }
                ]
              },
              {
                id: 'messing-about',
                sentence: 'Rat dreamily states: "There is nothing half so much worth doing as simply <span class="target-highlight">messing about in boats</span>."',
                options: [
                  { 
                    text: 'Construir barcos de madeira', 
                    icon: '🔨', 
                    correct: false,
                    whyWrong: 'Construir em inglês é <em>"building"</em>. O Rato não está falando de trabalho braçal ou marcenaria.' 
                  },
                  { 
                    text: 'Passear sem pressa em barcos', 
                    icon: '🛶', 
                    correct: true,
                    whyWrong: '' 
                  },
                  { 
                    text: 'Remar em competições velozes', 
                    icon: '🏆', 
                    correct: false,
                    whyWrong: 'Competição envolve pressa e regras. O termo fala exatamente do <strong>oposto</strong>: desacelerar e perder tempo gostosamente.' 
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Mess</strong> = Bagunça / <strong>About</strong> = Por aí, ao redor | <strong>Boats</strong> = Barcos.',
                  combined: '<strong>Messing about</strong>: Phrasal Verb muito comum que significa <em>"passar o tempo à toa, brincar sem rumo fixo ou meta"</em>.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> <u>MESS</u> é bagunçar. "Messing about" é "bagunçar o tempo" de forma agradável, sem relógio nem compromisso!',
                contextAnalysis: 'A grande filosofia de vida do Rato D\'água! Ele fica tão hipnotizado pela calma do rio que esquece de remar e quase bate o barco no barranco.',
                examples: [
                  {
                    en: 'On warm summer weekends, we love simply messing about in boats along the canal.',
                    pt: 'Nos fins de semana quentes de verão, adoramos simplesmente passar o tempo sem rumo navegando em barcos pelo canal.'
                  },
                  {
                    en: 'Forget your busy schedule and come mess about in boats with us today!',
                    pt: 'Esqueça a sua agenda lotada e venha curtir um passeio despretensioso de barco conosco hoje!'
                  }
                ]
              },
              {
                id: 'impromptu-affair',
                sentence: 'Otter surfaces from the water and says: "Why didn\'t you invite me?" — "This was an <span class="target-highlight">impromptu affair</span>," Rat explains.',
                options: [
                  { 
                    text: 'Um evento planejado há meses', 
                    icon: '📅', 
                    correct: false,
                    whyWrong: 'Este é o <strong>antónimo</strong>! Algo planejado seria <em>"planned"</em> ou <em>"scheduled"</em>. O passeio foi decidido na hora.' 
                  },
                  { 
                    text: 'Um encontro improvisado / De última hora', 
                    icon: '⚡', 
                    correct: true,
                    whyWrong: '' 
                  },
                  { 
                    text: 'Uma festa oficial e formal', 
                    icon: '👑', 
                    correct: false,
                    whyWrong: 'Festas oficiais exigem convites prévios. Rato usou o termo para explicar justamente por que NÃO enviou convites.' 
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Impromptu</strong> = Sem ensaio / De improviso / Espontâneo | <strong>Affair</strong> = Evento, ocasião, assunto.',
                  combined: '<strong>Impromptu affair</strong>: Um acontecimento ou reunião que surge <em>de repente, sem qualquer planejamento prévio ou organização adiantada</em>.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> <u>IMPROMPT</u> soa como <u>IMPROVISO</u>! Impromptu Affair = Evento Improvisado de última hora.',
                contextAnalysis: 'A Lontra surge do rio gotejando e reclama por não ter sido convidada. Rato justifica que não houve convites formais porque o passeio nasceu no impulso.',
                examples: [
                  {
                    en: 'We didn\'t organize a formal dinner; it was just an impromptu gathering of old friends.',
                    pt: 'Não organizamos um jantar formal; foi apenas um encontro improvisado de velhos amigos.'
                  },
                  {
                    en: 'His impromptu speech at the wedding made everyone laugh and cry.',
                    pt: 'O seu discurso improvisado de última hora no casamento fez todos rirem e chorarem.'
                  }
                ]
              },
              {
                id: 'hates-society',
                sentence: 'Old Badger pokes his head out, spots company, grunts and vanishes. "That\'s just him," Rat says. "Simply <span class="target-highlight">hates Society</span>!"',
                options: [
                  { 
                    text: 'Odeia a vida em grupo / Socializar', 
                    icon: '🦊', 
                    correct: true,
                    whyWrong: '' 
                  },
                  { 
                    text: 'Detesta as regras da cidade', 
                    icon: '🏙️', 
                    correct: false,
                    whyWrong: 'O termo não se refere a leis urbanas ou cidades (que seria <em>"city rules"</em>), mas sim à presença de pessoas e aglomerações.' 
                  },
                  { 
                    text: 'Rejeita comida de piquenique', 
                    icon: '🍎', 
                    correct: false,
                    whyWrong: 'O Teixugo fugiu por causa das <em>pessoas</em> (company), não da comida. <em>Society</em> refere-se a convívio social.' 
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Hates</strong> = Odeia, detesta | <strong>Society</strong> = Sociedade / Convívio social / Reuniões de pessoas.',
                  combined: '<strong>Hates Society</strong>: Na literatura clássica britânica, ter aversão à "Society" significa <em>ser um eremita, detestar aglomerações, visitas e conversas sociais</em>.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> <u>SOCIETY</u> aqui vem de <u>SOCIALIZAR</u>. Quem "hates society" odeia ter que socializar e fazer sala para visitas!',
                contextAnalysis: 'O velho e recluso Teixugo põe o focinho para fora da sebe, mas ao notar que há mais pessoas no banquete, resmunga e desaparece.',
                examples: [
                  {
                    en: 'He prefers living in his quiet cabin because he simply hates society.',
                    pt: 'Ele prefere morar na sua cabana tranquila porque simplesmente odeia socializar.'
                  },
                  {
                    en: 'Don\'t take his silence personally; the author hates society and avoids public events.',
                    pt: 'Não leve o silêncio dele para o lado pessoal; o autor detesta convívio social e evita eventos públicos.'
                  }
                ]
              }
            ],
            // ── FASE 1 JOGO 2 — Sentence Repair: Manuscript Edition ──
            srScenes: [
              {
                id: 1,
                before: 'Mole sat in the warm grass, ',
                after: ' with the enchantment of the water as Rat prepared the boat.',
                placeholder: '[ Absorvendo a Cena ]',
                imgTitle: 'Taking it all in with the enchantment',
                image: '',
                meaningType: {
                  isMultiple: true,
                  title: '🔄 Significado Múltiplo (Phrasal Verb Polissêmico)',
                  baseDescription: "<strong>A Base ('Take in'):</strong> Significa absorver/compreender (paisagens, ideias), mas também apertar uma roupa ('take in a dress'), acolher alguém ('take in a stray cat') ou enganar ('don't be taken in').",
                  formDescription: "<strong>A Forma Aplicada ('taking it all in'):</strong> Na frase, o verbo aparece no gerúndio contínuo (<i>taking</i>) com o pronome 'it' e a palavra 'all' intercalados (<i>taking <b>it all</b> in</i>).",
                },
                options: [
                  { word: 'taking it all in', correct: true, whyWrong: '' },
                  { word: 'drinking it all down', correct: false, whyWrong: "<strong>Tradução exagerada:</strong> <em>'Drinking down'</em> refere-se a engolir um líquido fisicamente. A frase fala de apreciação contemplativa da paisagem." },
                  { word: 'taking it all away', correct: false, whyWrong: "<strong>Confusão de Phrasal Verb:</strong> <em>'Take away'</em> significa remover ou levar algo embora (como comida para viagem)." },
                ],
                mindTrap:
                  "🧠 <strong>O Atalho Perigoso do Cérebro:</strong> Tentativa de tradução literal do tipo <em>'pegar tudo para dentro'</em>. O cérebro busca um objeto físico que possa ser carregado.<br><br>⚡ <strong>O Choque de Realidade:</strong> Em inglês, verbos de movimento ganham dimensões psicológicas. <em>'Take in'</em> é o exato oposto de expulsar; significa deixar a realidade externa entrar e inundar os seus sentidos.<br><br>⚓ <strong>Âncora Mnemônica:</strong> <span style=\"color:var(--sr-red);font-weight:700\">\"Não pegue a cena com as mãos; use os olhos como uma esponja e beba a atmosfera.\"</span>",
                breakdown: {
                  analysis: "<strong>Take in (Phrasal Verb):</strong> Expressa o ato imersivo de processar e absorver impressões visuais, auditivas ou emocionais do ambiente. Na literatura clássica, difere do simples <em>'look'</em> ou <em>'see'</em> porque envolve contemplação profunda.",
                  examples: [
                    { tag: 'Cotidiano', eng: 'We sat on the balcony, taking it all in over coffee.', pt: 'Sentamos na varanda, absorvendo cada detalhe do momento enquanto tomávamos café.' },
                    { tag: 'Narrativo', eng: 'She stood at the mountain peak, taking in the vast horizon below.', pt: 'Ela parou no topo da montanha, contemplando o vasto horizonte que se estendia abaixo.' },
                    { tag: 'Formal', eng: 'The researchers spent hours observing the ecosystem, taking in every detail.', pt: 'Os pesquisadores passaram horas observando o ecossistema, registrando e absorvendo minuciosamente cada detalhe.' },
                  ],
                },
              },
              {
                id: 2,
                before: 'Mole sat on the bank, ',
                after: ' as Rat unrolled the yellow tablecloth.',
                placeholder: '[ De Olho na Comida ]',
                imgTitle: 'Already eyeing the food on the yellow tablecloth',
                image: '',
                meaningType: {
                  isMultiple: true,
                  title: '🔄 Significado Múltiplo (Substantivo que vira Verbo)',
                  baseDescription: "<strong>A Base ('Eye'):</strong> Pode ser o substantivo 'olho' ou o verbo transitivo 'olhar com desejo/avaliar'. Expressões derivadas: <i>'keep an eye on'</i> (vigiar) e <i>'have an eye for'</i> (ter bom gosto).",
                  formDescription: "<strong>A Forma Aplicada ('already eyeing'):</strong> O uso do gerúndio (<i>eyeing</i>) transforma o órgão físico em uma ação contínua de cobiça visual sobre os alimentos.",
                },
                options: [
                  { word: 'already eyeing the food', correct: true, whyWrong: '' },
                  { word: 'already optics on food', correct: false, whyWrong: "<strong>Fora de contexto:</strong> <em>'Optics'</em> é um termo científico para lentes. Descaracteriza o tom poético da história." },
                  { word: 'already seeing the food', correct: false, whyWrong: "<strong>Sem expressividade:</strong> <em>'Seeing'</em> apenas afirma que ele enxergava. <em>'Eyeing'</em> transmite o desejo do olhar fixo e guloso." },
                ],
                mindTrap:
                  "🧠 <strong>O Atalho Perigoso do Cérebro:</strong> Visto que <em>'Eye'</em> na escola sempre foi ensinado como substantivo ('olho'), o cérebro trava e acha estranho ver uma parte do corpo agindo como verbo.<br><br>⚡ <strong>O Choque de Realidade:</strong> No inglês dinâmico, qualquer substantivo pode virar ação. <em>'To eye'</em> significa focar os olhos com intenção de cobiça ou desejo antecipado.<br><br>⚓ <strong>Âncora Mnemônica:</strong> <span style=\"color:var(--sr-red);font-weight:700\">\"Quando o olho vira verbo, ele morde antes da boca.\"</span>",
                breakdown: {
                  analysis: "<strong>To Eye (Verb):</strong> O uso de <em>'eye'</em> como verbo transitivo adiciona uma intenção de desejo, apetite ou avaliação crítica.",
                  examples: [
                    { tag: 'Cotidiano', eng: 'Stop eyeing my slice of pizza and order your own!', pt: 'Pára de namorar a minha fatia de pizza com o olhar e pede a sua!' },
                    { tag: 'Narrativo', eng: 'The stray cat sat near the kitchen table, eyeing the roast chicken.', pt: 'O gato de rua sentou-se perto da mesa, secando o frango assado com o olhar.' },
                    { tag: 'Mercadológico', eng: 'Investors are currently eyeing the tech market with great interest.', pt: 'Investidores estão atualmente de olho no mercado de tecnologia com imenso interesse.' },
                  ],
                },
              },
              {
                id: 3,
                before: 'Rat stepped onto the grass and ',
                after: ' before setting down the heavy picnic basket.',
                placeholder: '[ Desenrolou a Toalha ]',
                imgTitle: 'Unrolled the yellow tablecloth before setting down the basket',
                image: '',
                meaningType: {
                  isMultiple: false,
                  title: '📌 Significado Único / Focado (Ação Física Específica)',
                  baseDescription: "<strong>A Base ('Unroll'):</strong> Ação física e pontual de desfazer o formato cilíndrico de um objeto (tapetes, mapas, toalhas em rolo).",
                  formDescription: "<strong>A Forma Aplicada ('unrolled'):</strong> O sufixo no passado (<i>-ed</i>) descreve o movimento mecânico e fluido de Rat estendendo o tecido circularmente sobre a grama.",
                },
                options: [
                  { word: 'unrolled the yellow tablecloth', correct: true, whyWrong: '' },
                  { word: 'unpacked the yellow tablecloth', correct: false, whyWrong: "<strong>Diferença de ação física:</strong> <em>'Unpack'</em> é tirar da mala/bolsa. O texto enfatiza o ato de <u>desenrolar o pano</u> sobre a relva." },
                  { word: 'unfolded the yellow cover', correct: false, whyWrong: "<strong>Incoerência de vocabulário:</strong> Embora parecido, a obra clássica usa especificamente <em>'tablecloth'</em> e o verbo de rotação <em>'unroll'</em>." },
                ],
                mindTrap:
                  "🧠 <strong>O Atalho Perigoso do Cérebro:</strong> Confundir a abertura mecânica de uma caixa ou pano dobrado ao meio (<em>unfold</em>) com o movimento circular e contínuo de um cilindro.<br><br>⚡ <strong>O Choque de Realidade:</strong> Toalhas de campo clássicas guardadas em cestas de piquenique eram mantidas em formato de rolo para otimizar espaço. O verbo correto exige a raiz <em>'roll'</em>.<br><br>⚓ <strong>Âncora Mnemônica:</strong> <span style=\"color:var(--sr-red);font-weight:700\">\"O que vem enrolado num tubo de tecido nunca se desdobra em cruz; ele rola para fora.\"</span>",
                breakdown: {
                  analysis: '<strong>Unroll (Verb) + Tablecloth (Noun):</strong> Esta combinação retrata a precisão do gesto de Rat. No contexto rural britânico da obra, toalhas de piquenique eram mantidas em rolos para não amassarem.',
                  examples: [
                    { tag: 'Cotidiano', eng: 'She unrolled her yoga mat as soon as she arrived at the park.', pt: 'Ela desenrolou seu tapete de yoga assim que chegou ao parque.' },
                    { tag: 'Narrativo', eng: 'The servants unrolled the long crimson carpet across the hallway.', pt: 'Os servos desenrolaram o longo tapete carmesim ao longo de todo o corredor.' },
                    { tag: 'Formal', eng: 'The architect unrolled the original blueprints onto the conference table.', pt: 'Os arquitetos desenrolaram as plantas originais sobre a mesa de conferência.' },
                  ],
                },
              },
              {
                id: 4,
                before: 'As Rat dived into the river, Mole watched ',
                after: ' mark his path underwater.',
                placeholder: '[ Rastro de Bolhas ]',
                imgTitle: 'A streak of bubbles marking his path underwater',
                image: '',
                meaningType: {
                  isMultiple: true,
                  title: '🔄 Significado Múltiplo (Físico, Comportamental e Gamer)',
                  baseDescription: "<strong>A Base ('Streak'):</strong> 1) Linha/rastro visual; 2) Sequência ininterrupta (<i>win streak</i>); 3) Traço de personalidade (<i>rebellious streak</i>); 4) Ação de correr nu.",
                  formDescription: "<strong>A Forma Aplicada ('a streak of bubbles'):</strong> O substantivo aqui funciona como metáfora visual, descrevendo a linha contínua de espuma e bolhas sob a água.",
                },
                options: [
                  { word: 'a streak of bubbles', correct: true, whyWrong: '' },
                  { word: 'a strike of bubbles', correct: false, whyWrong: "<strong>Troca de palavras:</strong> <em>'Strike'</em> é um golpe ou raio. Não passa a ideia de rastro contínuo." },
                  { word: 'a score of bubbles', correct: false, whyWrong: "<strong>Incoerência semântica:</strong> <em>'Score'</em> indica contagem/pontuação. Fará parecer que ele contava bolhas." },
                ],
                mindTrap:
                  "🧠 <strong>O Atalho Perigoso do Cérebro:</strong> Importar o significado gamer de <em>'Streak'</em> (sequência de vitórias seguidas) e achar que não tem relação com o mundo físico da natureza.<br><br>⚡ <strong>O Choque de Realidade:</strong> Originalmente, <em>'Streak'</em> é qualquer linha fina, traço ou risco contínuo visível contra um fundo estático.<br><br>⚓ <strong>Âncora Mnemônica:</strong> <span style=\"color:var(--sr-red);font-weight:700\">\"As bolhas debaixo d'água não pontuam; elas desenham um risco branco e contínuo (streak).\"</span>",
                breakdown: {
                  analysis: "<strong>Streak of bubbles:</strong> O substantivo <em>'Streak'</em> denota uma linha longa, fina e veloz que se contrasta contra um fundo.",
                  examples: [
                    { tag: 'Cotidiano', eng: 'Look at that streak of light across the night sky!', pt: 'Olha aquele rastro de luz cruzando o céu noturno!' },
                    { tag: 'Narrativo', eng: 'A streak of silver bubbles marked the path of the diving otter.', pt: 'Um rastro de bolhas prateadas marcava o trajeto da lontra mergulhadora.' },
                    { tag: 'Esportivo', eng: 'The swimmer left a streak of white foam as he sprinted to the finish line.', pt: 'O nadador deixou uma esteira de espuma branca enquanto disparava rumo à linha de chegada.' },
                  ],
                },
              },
              {
                id: 5,
                before: 'Rat told Mole that their sudden river picnic was an ',
                after: ' with no formal invitations sent out.',
                placeholder: '[ Encontro Improvisado ]',
                imgTitle: 'An impromptu affair with no formal invitations',
                image: '',
                meaningType: {
                  isMultiple: true,
                  title: '🔄 Significado Múltiplo (Social, Político e Romântico)',
                  baseDescription: "<strong>A Base ('Affair'):</strong> 1) Ocasião/Evento social; 2) Assuntos públicos/negócios (<i>foreign affairs</i>); 3) Relacionamento amoroso extraconjugal.",
                  formDescription: "<strong>A Forma Aplicada ('impromptu affair'):</strong> A combinação do adjetivo 'impromptu' (improvisado) com 'affair' eleva o tom da narrativa, chamando um simples lanche no rio de 'um evento espontâneo'.",
                },
                options: [
                  { word: 'impromptu affair', correct: true, whyWrong: '' },
                  { word: 'unplanned affection', correct: false, whyWrong: "<strong>Vocabulário incorreto:</strong> <em>'Affection'</em> é carinho/afeto. A palavra para evento é <em>'Affair'</em>." },
                  { word: 'important attempt', correct: false, whyWrong: "<strong>Mudança de sentido:</strong> Significa 'tentativa importante', totalmente fora do sentido de piquenique espontâneo." },
                ],
                mindTrap:
                  "🧠 <strong>O Atalho Perigoso do Cérebro:</strong> Associar automaticamente a palavra <em>'Affair'</em> apenas a escândalos amorosos ou casos extraconjugais da cultura pop moderna.<br><br>⚡ <strong>O Choque de Realidade:</strong> No inglês clássico, <em>'Affair'</em> significa simplesmente um acontecimento, uma ocasião social ou um evento de qualquer tipo.<br><br>⚓ <strong>Âncora Mnemônica:</strong> <span style=\"color:var(--sr-red);font-weight:700\">\"Esqueça a fofoca; 'affair' na literatura clássica é apenas um evento que aconteceu.\"</span>",
                breakdown: {
                  analysis: "<strong>Impromptu Affair:</strong> A fusão de <em>'Impromptu'</em> (improvisado) com <em>'Affair'</em> (evento) é típica da fala polida do personagem Rat.",
                  examples: [
                    { tag: 'Cotidiano', eng: 'We hosted an impromptu affair with pizza when friends stopped by.', pt: 'Organizamos um encontro improvisado com pizza quando os amigos apareceram de surpresa.' },
                    { tag: 'Narrativo', eng: 'The celebration in the village square became a joyful, impromptu affair.', pt: 'A comemoração na praça da vila transformou-se em um evento festivo e totalmente espontâneo.' },
                    { tag: 'Formal', eng: 'The press conference was an impromptu affair called by the director.', pt: 'A coletiva de imprensa foi uma ocasião de última hora convocada pelo diretor.' },
                  ],
                },
              },
              {
                id: 6,
                before: 'Mole relaxed on the bank and ',
                after: ' after a long morning of exploring the riverbank.',
                placeholder: '[ Banhou-se de Sol ]',
                imgTitle: 'Basked in the sun after exploring the riverbank',
                image: '',
                meaningType: {
                  isMultiple: true,
                  title: '🔄 Significado Múltiplo (Físico e Figurativo)',
                  baseDescription: "<strong>A Base ('Bask'):</strong> 1) Aquecer-se passivamente ao sol; 2) Receber e desfrutar metaforicamente de glória, atenção ou elogios (<i>bask in glory</i>).",
                  formDescription: "<strong>A Forma Aplicada ('basked in the sun'):</strong> Verbo no passado indicando que Mole deitou confortavelmente aproveitando o calor dos raios solares.",
                },
                options: [
                  { word: 'basked in the sun', correct: true, whyWrong: '' },
                  { word: 'bathed under the light', correct: false, whyWrong: "<strong>Tradução literal:</strong> Embora faça sentido em português, a colocação natural em inglês para 'tomar sol confortavelmente' é <em>'bask in the sun'</em>." },
                  { word: 'baked in the heat', correct: false, whyWrong: "<strong>Conotação negativa:</strong> <em>'Baked'</em> dá a ideia de assar/queimar desconfortavelmente sob calor sufocante." },
                ],
                mindTrap:
                  "🧠 <strong>O Atalho Perigoso do Cérebro:</strong> Confundir a ação de esquentar-se prazerosamente ao sol (<em>bask</em>) com o ato de se banhar na água líquida (<em>bathe</em>) ou assar no forno (<em>bake</em>).<br><br>⚡ <strong>O Choque de Realidade:</strong> <em>'Bask'</em> é exclusivo para absorver calor passivamente com satisfação total.<br><br>⚓ <strong>Âncora Mnemônica:</strong> <span style=\"color:var(--sr-red);font-weight:700\">\"O lagarto na pedra não nada nem assa; ele *baskeia*, aproveitando o calor solar deitado.\"</span>",
                breakdown: {
                  analysis: '<strong>To Bask in the sun:</strong> Um verbo de rica carga sensorial que significa expor-se ao calor do sol experimentando agradável sensação de relaxamento.',
                  examples: [
                    { tag: 'Cotidiano', eng: 'Cats love to lie on the windowsill and bask in the sun.', pt: 'Gatos adoram deitar no parapeito da janela e se esquentar no sol.' },
                    { tag: 'Narrativo', eng: 'The travellers sat on the riverbank, basking in the afternoon warmth.', pt: 'Os viajantes sentaram-se na beira do rio, desfrutando do agradável calor da tarde.' },
                    { tag: 'Figurativo', eng: 'The team basked in the glory of their victorious campaign.', pt: 'A equipe banhou-se na glória de sua campanha vitoriosa.' },
                  ],
                },
              },
            ],
            // ── FASE 1 JOGO 3 — Picnic Sorter ──
            sorterItems: [
              { 
                id: 'item-1', 
                en: 'cold chicken', 
                pt: 'frango frio', 
                category: 'FOOD',
                context: '“They unpacked cold chicken, ham, and salads from the basket.”'
              },
              { 
                id: 'item-2', 
                en: 'yellow tablecloth', 
                pt: 'toalha amarela', 
                category: 'FOOD',
                context: '“Rat unrolled the yellow tablecloth over the soft grass.”'
              },
              { 
                id: 'item-3', 
                en: 'unrolled', 
                pt: 'desenrolou', 
                category: 'ACTION',
                context: '“He unrolled the cloth with smooth, practiced ease.”'
              },
              { 
                id: 'item-4', 
                en: 'basked in the sun', 
                pt: 'banhou-se de sol', 
                category: 'ACTION',
                context: '“Mole lay back and basked in the warm afternoon sun.”'
              },
              { 
                id: 'item-5', 
                en: 'Water Rat', 
                pt: 'Rato d\'Água', 
                category: 'CHARACTER',
                context: '“The Water Rat rowed gracefully along the sparkling river.”'
              },
              { 
                id: 'item-6', 
                en: 'Mole', 
                pt: 'Toupeira', 
                category: 'CHARACTER',
                context: '“Mole was captivated by the enchantment of the riverbank.”'
              },
              { 
                id: 'item-7', 
                en: 'taking it all in', 
                pt: 'absorvendo tudo', 
                category: 'EXPRESSION',
                context: '“Mole sat quietly, taking it all in with complete delight.”'
              },
              { 
                id: 'item-8', 
                en: 'streak of bubbles', 
                pt: 'rastro de bolhas', 
                category: 'EXPRESSION',
                context: '“A streak of bubbles marked Rat\'s path underwater.”'
              }
            ],
            // ── FASE 1 JOGO 4 — Mole & Rat Literary Scene Matcher ──
            matcherData: [
              {
                id: 1,
                defaultImg: 'https://images.unsplash.com/photo-1517457210348-703079e57d4b?auto=format&fit=crop&w=800&q=80',
                beforeText: 'Rat disappears for a moment and comes back ',
                afterText: ' a fat, wicker luncheon-basket.',
                correctPhrase: 'staggering under',
                literal: '❌ Tradução Literal: "escalando/cambaleando debaixo de".',
                meaning: '📖 Sentido no Livro: Caminhar de forma curvada e vacilante por causa do peso da cesta de piquenique.',
                hook: '💡 Macete de Memória: Associe "stagger" com alguém dando passos tortos e bambos carregando uma caixa pesada.',
                wrongDetails: {
                  'wriggling with': {
                    meaning: 'se contorcendo de',
                    absurdity: 'Rat não vem se contorcendo para carregar a cesta; "wriggle" é a ação do Mole mexendo o corpo de ansiedade.',
                    hint: 'Procure uma expressão de ESFORÇO FÍSICO e PESO, não de agitação corporal.'
                  },
                  'stretching out on': {
                    meaning: 'se esticando / deitando em',
                    absurdity: 'Rat não está deitado na grama ainda; ele está caminhando de volta trazendo a comida.',
                    hint: 'A cena mostra transporte de carga pesada, não descanso.'
                  }
                }
              },
              {
                id: 2,
                defaultImg: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
                beforeText: '“What’s inside it?” asks Mole, ',
                afterText: ' curiosity as Rat prepares the picnic.',
                correctPhrase: 'wriggling with',
                literal: '❌ Tradução Literal: "se contorcendo com".',
                meaning: '📖 Sentido no Livro: Agitar-se e mexer o corpo todo sem conseguir ficar parado de tanta ansiedade.',
                hook: '💡 Macete de Memória: Pense em uma minhoca ("worm/wriggle") se contorcendo de agitação!',
                wrongDetails: {
                  'eyeing the food': {
                    meaning: 'de olho na comida / cobiçando a comida',
                    absurdity: 'Neste ponto a cesta ainda está fechada! Mole não está olhando para a comida, mas sim ansioso para ver o que tem dentro.',
                    hint: 'Quem fica "de olho na comida" (eyeing the food) é a Lontra (Otter) quando surge do rio!'
                  },
                  'rattling off': {
                    meaning: 'recitando rapidamente',
                    absurdity: '"Rattle off" é falar uma lista de cor rapidamente, mas quem faz isso é o Rat ao listar o cardápio.',
                    hint: 'Mole está fazendo um MOVIMENTO CORPORAL de ansiedade.'
                  }
                }
              },
              {
                id: 3,
                defaultImg: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
                beforeText: 'Rat ',
                afterText: ' a list so long — cold chicken, cold ham, salad, ginger beer — that Mole begs him to stop.',
                correctPhrase: 'rattles off',
                literal: '❌ Tradução Literal: "chacoalhar para fora".',
                meaning: '📖 Sentido no Livro: Desfiar/recitar uma lista enorme sem fazer pausas para respirar.',
                hook: '💡 Macete de Memória: "Rattle" lembra o barulho rápido de uma metralhadora ou catraca disparando palavras.',
                wrongDetails: {
                  'gives away': {
                    meaning: 'revela / denuncia',
                    absurdity: '"Gives away" no texto é usado para o rastro de bolhas que DENUNCIA a chegada da Lontra.',
                    hint: 'Rat está FALANDO e citando alimentos sem parar.'
                  },
                  'spots company': {
                    meaning: 'percebe companhia / nota pessoas',
                    absurdity: '"Spots company" é a ação do Texugo (Badger) ao ver o grupo no piquenique e fugir.',
                    hint: 'Procure a expressão que significa falar uma lista em ritmo veloz.'
                  }
                }
              },
              {
                id: 4,
                defaultImg: 'https://images.unsplash.com/photo-1517457210348-703079e57d4b?auto=format&fit=crop&w=800&q=80',
                beforeText: '“This is too much!” Mole cries, ',
                afterText: ' as he hears all the delicious food packed in the basket.',
                correctPhrase: 'in ecstasies',
                literal: '❌ Tradução Literal: "em êxtases".',
                meaning: '📖 Sentido no Livro: Estar radiante, explodindo de alegria e encanto com tanta comida boa.',
                hook: '💡 Macete de Memória: Estar "em êxtase" total de felicidade ao ouvir a lista do piquenique!',
                wrongDetails: {
                  'cutting it fine': {
                    meaning: 'economizando / sendo pão-duro',
                    absurdity: 'Mole não está sendo pão-duro; ele está maravilhado e emocionado com a generosidade do Rat.',
                    hint: 'Procure uma expressão que descreva ALEGRIA INTENSA e deslumbre.'
                  },
                  'hating Society': {
                    meaning: 'odiando a sociedade / antissocial',
                    absurdity: 'Esta é a marca do Texugo (Badger), não do empolgado Mole no seu primeiro piquenique.',
                    hint: 'Mole está comemorando a abundância do piquenique.'
                  }
                }
              },
              {
                id: 5,
                defaultImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
                beforeText: 'Rat just shrugs; the other animals, he says, are always telling him he’s a mean beast who ',
                afterText: '.',
                correctPhrase: 'cuts it very fine',
                literal: '❌ Tradução Literal: "corta isso muito fino".',
                meaning: '📖 Sentido no Livro: Ser extremamente pão-duro, economizar ao máximo ou ser sovina com os amigos.',
                hook: '💡 Macete de Memória: Cortar a comida tão fino que não sobra quase nada para os convidados!',
                wrongDetails: {
                  'vanishes without a word': {
                    meaning: 'desaparece sem dizer nada',
                    absurdity: 'Isso é o que o Badger faz ao ver pessoas. A queixa dos animais sobre o Rat é sobre COMIDA e mesquinharia.',
                    hint: 'A acusação contra Rat é sobre ele ser mão-de-vaca.'
                  },
                  'hates Society': {
                    meaning: 'odeia reuniões / a sociedade',
                    absurdity: 'Rat adora companhia e navegar com amigos! Quem odeia a sociedade é o recluso Badger.',
                    hint: 'Foque na ideia de economizar/mão-de-vaca.'
                  }
                }
              },
              {
                id: 6,
                defaultImg: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
                beforeText: '“There is nothing — absolute nothing — half so much worth doing as simply ',
                afterText: ',” he says dreamily.',
                correctPhrase: 'messing about in boats',
                literal: '❌ Tradução Literal: "fazer bagunça em barcos".',
                meaning: '📖 Sentido no Livro: Passar o tempo flutuando e relaxando no rio sem rumo, prazos ou preocupações.',
                hook: '💡 Macete de Memória: É a frase mais famosa do livro! Navegar no rio por puro lazer sem pressa.',
                wrongDetails: {
                  'poking out from hedges': {
                    meaning: 'espiar por entre as sebes',
                    absurdity: 'Isso descreve a cabeça do Badger aparecendo na cerca viva, não o amor do Rat pela água.',
                    hint: 'Trata-se do amor incondicional do Rat pelo rio e pelos barcos.'
                  },
                  'changing hobbies': {
                    meaning: 'mudar de hobby / mania',
                    absurdity: 'Quem muda de hobby toda hora é o Toad (Sapo)! Rat é fiel ao seu amor por barcos.',
                    hint: 'Lembre-se da clássica frase do Rat sobre passear de barco.'
                  }
                }
              },
              {
                id: 7,
                defaultImg: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
                beforeText: 'Rat gets so lost in his thoughts about the river that he ',
                afterText: ' laughingly as the boat bumps the bank.',
                correctPhrase: 'tips backward with his heels in the air',
                literal: '❌ Tradução Literal: "tombar para trás com os calcanhares no ar".',
                meaning: '📖 Sentido no Livro: Capotar de costas comicamente de pernas para o ar ao bater no barranco do rio.',
                hook: '💡 Macete de Memória: Imagine as patas e calcanhares do Rato apontando direto para o céu no tombo!',
                wrongDetails: {
                  'stretches out on the grass': {
                    meaning: 'se estica / deita na grama',
                    absurdity: 'Rat não se deitou calmamente; ele sofreu um tombo cômico porque não viu a margem do rio!',
                    hint: 'A cena mostra uma queda engraçada de pernas para o ar.'
                  },
                  'shouts a warning': {
                    meaning: 'grita um aviso / alerta',
                    absurdity: 'Quem grita o aviso é o Mole! Rat estava distraído demais e acabou caindo de costas.',
                    hint: 'Procure a expressão que descreve a QUEDA com as pernas para cima.'
                  }
                }
              },
              {
                id: 8,
                defaultImg: 'https://images.unsplash.com/photo-1517457210348-703079e57d4b?auto=format&fit=crop&w=800&q=80',
                beforeText: 'Mole insists on unpacking the basket himself, while Rat comfortably ',
                afterText: ' near the water.',
                correctPhrase: 'stretches out on the grass',
                literal: '❌ Tradução Literal: "se estica sobre a grama".',
                meaning: '📖 Sentido no Livro: Deitar-se confortavelmente na grama para descansar enquanto o amigo arruma o piquenique.',
                hook: '💡 Macete de Memória: "Stretch" = esticar o corpo todo para relaxar no sol.',
                wrongDetails: {
                  'staggering under the basket': {
                    meaning: 'cambaleando sob a cesta',
                    absurdity: 'A cesta já chegou ao local! Rat não está mais carregando peso, agora ele está descansando.',
                    hint: 'O momento é de descanso e descanso na relva.'
                  },
                  'poking out from hedges': {
                    meaning: 'colocando a cabeça para fora da cerca',
                    absurdity: 'Essa é a ação do Texugo espiando o grupo de longe no mato.',
                    hint: 'Rat está deitado e relaxando perto da água.'
                  }
                }
              },
              {
                id: 9,
                defaultImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
                beforeText: 'Halfway through the meal, a ',
                afterText: ' on the water gives away a visitor approaching underneath.',
                correctPhrase: 'streak of bubbles',
                literal: '❌ Tradução Literal: "um risco / faixa de bolhas".',
                meaning: '📖 Sentido no Livro: O rastro contínuo de bolhas na superfície do rio que entrega a chegada submersa da Lontra.',
                hook: '💡 Macete de Memória: Pense num risco/linha ("streak") desenhado na água por bolhas de ar.',
                wrongDetails: {
                  'quiet backwater': {
                    meaning: 'remanso calmo do rio',
                    absurdity: 'O remanso é o local onde eles estão comendo, mas o que DENUNCIA o visitante é o rastro de bolhas.',
                    hint: 'Procure o rastro de ar na água provocado pela Lontra nadando.'
                  },
                  'cress sandwich': {
                    meaning: 'sanduíche de agrião',
                    absurdity: 'Sanduíche de agrião é comida! Não surge na água para avisar que alguém está chegando.',
                    hint: 'É uma PISTA VISUAL na água do rio.'
                  }
                }
              },
              {
                id: 10,
                defaultImg: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
                beforeText: 'The Otter surfaces from the river, already ',
                afterText: ' before saying hello to his friends.',
                correctPhrase: 'eyeing the food',
                literal: '❌ Tradução Literal: "olhando com os olhos / secando a comida".',
                meaning: '📖 Sentido no Livro: Ficar encarando ou cobiçando a comida alheia com intenção de comer.',
                hook: '💡 Macete de Memória: Botar o olho ("eye") fixo nos sanduíches e frangos do piquenique!',
                wrongDetails: {
                  'cutting it fine': {
                    meaning: 'sendo sovina / pão-duro',
                    absurdity: 'A Lontra é comilona e penetra no piquenique, não está economizando suprimentos.',
                    hint: 'Procure a atitude de quem está morrendo de fome olhando a mesa pronta.'
                  },
                  'shouting a warning': {
                    meaning: 'gritando um aviso',
                    absurdity: 'A Lontra surge faminta de surpresa; ela não grita avisos para ninguém.',
                    hint: 'A Lontra está com o olhar fixo no banquete.'
                  }
                }
              },
              {
                id: 11,
                defaultImg: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
                beforeText: '“Why didn’t you invite me?” asks Otter. “This was an ',
                afterText: ',” Rat explains.',
                correctPhrase: 'impromptu affair',
                literal: '❌ Tradução Literal: "assunto sem ensaio".',
                meaning: '📖 Sentido no Livro: Um piquenique ou evento de última hora, decidido no improviso do momento.',
                hook: '💡 Macete de Memória: "Impromptu" = Sem "prompt"/aviso prévio. Algo feito no estalo do momento!',
                wrongDetails: {
                  'ecstasy affair': {
                    meaning: 'evento de êxtase',
                    absurdity: 'A expressão original usada pelo Rat para explicar a falta de convite prévio é "impromptu".',
                    hint: 'A palavra significa "de improviso / sem planejamento".'
                  },
                  'wicker basket': {
                    meaning: 'cesta de vime',
                    absurdity: 'Cesta de vime é o objeto que carrega a comida, não uma justificativa de falta de convite.',
                    hint: 'Procure o termo que indica um evento improvisado.'
                  }
                }
              },
              {
                id: 12,
                defaultImg: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
                beforeText: 'They spend the rest of the meal gossiping about Toad, who keeps ',
                afterText: ' and is currently obsessed with a brand-new boat.',
                correctPhrase: 'changing hobbies',
                literal: '❌ Tradução Literal: "mudando de hobbies/passatempos".',
                meaning: '📖 Sentido no Livro: Trocar de mania ou obsessão o tempo todo sem parar em nenhuma.',
                hook: '💡 Macete de Memória: O Sapo (Toad) enjoa de tudo em 5 minutos e corre para comprar o próximo brinquedo!',
                wrongDetails: {
                  'hating Society': {
                    meaning: 'odiando a sociedade',
                    absurdity: 'Toad ama atenção e exibir suas manias! Quem odeia a sociedade é o Badger.',
                    hint: 'A conversa é sobre as manias efêmeras do Sapo.'
                  },
                  'giving away visitors': {
                    meaning: 'denunciando visitantes',
                    absurdity: 'Essa expressão não se aplica ao comportamento impulsivo do Sapo.',
                    hint: 'Foque na troca constante de manias e esportes do Sapo.'
                  }
                }
              }
            ],
            // ── FASE 1 JOGO 5 — Verb Context Matcher ──
            vcmVerbs: [
              { id: 1, verbEn: 'disappears', category: 'Action Verb', originalEn: 'Before they set off, Rat disappears for a moment and comes back with the basket.', correctSentence: 'Antes de partirem para o passeio, o Rato desaparece por um instante e volta trazendo a cesta.', translation: 'desaparece', anchor: '💡 <strong>Gatilho Mental:</strong> Prefixo <em>dis-</em> (remoção) + <em>appear</em> (aparecer) = deixar de ser visto instantaneamente. Indica uma ação rápida do Rat antes de buscar o lanche.', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "My keys always <em>disappear</em> when I need them!" (Minhas chaves sempre desaparecem quando preciso!).', distractors: [
                { sentence: 'O Rato capota para trás com as pernas para o ar e caindo na risada.', verbRepresented: 'tips backward', reason: "Esta frase traduz 'tips backward' (capotar para trás)." },
                { sentence: 'O Texugo dá meia-volta e sume sem dizer nada assim que vê companhia.', verbRepresented: 'vanishes without another word', reason: "Esta frase descreve o Texugo fugindo ('vanishes without another word')." },
              ] },
              { id: 2, verbEn: 'staggering under', category: 'Phrasal Verb / Verb Phrase', originalEn: '...Rat comes back staggering under a fat, wicker luncheon-basket.', correctSentence: 'O Rato volta caminhando curvado e vacilante sob o peso de uma pesada cesta de vime.', translation: 'caminhando curvado / vacilante sob o peso', anchor: '💡 <strong>Gatilho Mental:</strong> <em>Stagger</em> é o andar tropeço de quem perde o equilíbrio. Crie a imagem visual: andar balançando sob o peso de algo esmagador!', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "He was <em>staggering under</em> the heavy boxes." (Ele estava vacilando sob o peso das caixas pesadas).', distractors: [
                { sentence: 'O Mole fica se contorcendo todo de pura ansiedade para ver as comidas.', verbRepresented: 'wriggling with', reason: "Esta frase traduz 'wriggling with' (se contorcer)." },
                { sentence: 'O Rato se deita confortavelmente na grama enquanto o amigo arruma os pratos.', verbRepresented: 'stretches out on', reason: "Esta frase traduz 'stretches out on' (esticar-se/deitar-se)." },
              ] },
              { id: 3, verbEn: 'wriggling with', category: 'Verb Phrase', originalEn: '"What\'s inside it?" asks Mole, wriggling with curiosity.', correctSentence: 'O Mole não para quieto e fica se contorcendo todo de pura curiosidade.', translation: 'se contorcendo de (curiosidade)', anchor: '💡 <strong>Gatilho Mental:</strong> Lembra de <em>worm</em> (minhoca)? <em>Wriggle</em> é o movimento de se torcer todo! Descreve quem não consegue ficar parado de tão ansioso.', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "The kids were <em>wriggling with</em> excitement." (As crianças estavam se contorcendo de empolgação).', distractors: [
                { sentence: 'A Lontra aparece e fica secando e cobiçando com os olhos toda a refeição.', verbRepresented: 'eyeing the food', reason: "Esta frase traduz 'eyeing the food' (cobiçar a comida com os olhos)." },
                { sentence: 'O Mole implora para que o amigo pare de recitar a lista gigantesca de pratos.', verbRepresented: 'begs him to stop', reason: "Esta frase traduz 'begs him to stop' (implora para ele parar)." },
              ] },
              { id: 4, verbEn: 'rattles off', category: 'Phrasal Verb', originalEn: '...replies the Rat, and rattles off a list so long — cold ham, cold beef, pickled gherkins...', correctSentence: 'O Rato recita em alta velocidade uma lista enorme de pratos sem tomar fôlego.', translation: 'recita / desfia em alta velocidade', anchor: '💡 <strong>Gatilho Mental:</strong> <em>Rattle</em> é o som seco e rápido de um chocalho (tac-tac-tac!). O Phrasal Verb <em>rattle off</em> significa metralhar palavras ou recitar algo super rápido de cor.', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "She <em>rattled off</em> all the answers in ten seconds." (Ela desfiava todas as respostas em dez segundos).', distractors: [
                { sentence: 'O Mole grita um aviso de alerta ao ver o barco prestes a colidir.', verbRepresented: 'shouts a warning', reason: "Esta frase traduz 'shouts a warning' (gritar um aviso)." },
                { sentence: 'Eles passam o resto da refeição fofocando sobre o Sapo e suas manias.', verbRepresented: 'gossiping about', reason: "Esta frase traduz 'gossiping about' (fofocar sobre)." },
              ] },
              { id: 5, verbEn: 'begs him to stop', category: 'Verb Phrase', originalEn: '...rattles off a list so long that Mole begs him to stop.', correctSentence: 'O Mole implora para que o Rato pare de citar tantas comidas, pois é bom demais.', translation: 'implora para que ele pare', anchor: "💡 <strong>Gatilho Mental:</strong> <em>Beg</em> é pedir desesperadamente ou implorar (a palavra 'beggar' [mendigo] vem daqui). A estrutura é: <em>beg [someone] to [do something]</em>.", dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "I <em>beg you to stop</em> making that terrible noise!" (Eu te imploro para parar de fazer esse barulho!).', distractors: [
                { sentence: 'O Rato dá de ombros com indiferença perante as críticas dos outros animais.', verbRepresented: 'shrugs', reason: "Esta frase traduz 'shrugs' (dar de ombros)." },
                { sentence: 'A Lontra reclama perguntando por que eles não a convidaram para o piquenique.', verbRepresented: "didn't invite", reason: "Esta frase traduz 'didn't invite' (não convidou)." },
              ] },
              { id: 6, verbEn: 'cuts it very fine', category: 'Idiomatic Expression', originalEn: '...the other animals, he says, are always telling him he\'s a mean beast who cuts it very fine.', correctSentence: 'Os outros animais dizem que o Rato é um pão-duro que economiza tudo até o último limite.', translation: 'economiza até o último limite / é sovina', anchor: '💡 <strong>Expressão de Ouro:</strong> Vem da alfaiataria (cortar o tecido na medida exata, sem sobra). Significa economizar de forma extrema ou não deixar margem de sobra.', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "We made it to the airport, but we <em>cut it very fine</em>!" (Chegamos ao aeroporto, mas no limite!).', distractors: [
                { sentence: 'O Rato não percebe que o barco está prestes a bater no barranco do rio.', verbRepresented: "doesn't notice", reason: "Esta frase traduz 'doesn't notice' (não percebe)." },
                { sentence: 'O Sapo continua trocando de mania e agora está obcecado por um barco novo.', verbRepresented: 'keeps changing hobbies', reason: "Esta frase traduz 'keeps changing hobbies' (continua trocando de hobby)." },
              ] },
              { id: 7, verbEn: 'messing about in boats', category: 'Phrasal Verb / Idiom', originalEn: '"There is nothing half so much worth doing as simply messing about in boats," says Rat.', correctSentence: 'O Rato declara que a melhor coisa do mundo é passar o tempo navegando e relaxando em barcos.', translation: 'passar o tempo navegando e relaxando sem pressa', anchor: "💡 <strong>Gatilho Mental:</strong> <em>Mess about</em> significa 'ficar de bobeira, enrolando ou fazendo algo relaxado sem objetivo sério'. É a filosofia de andar de barco sem rumo.", dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "Stop <em>messing about</em> and focus on your work!" (Para de enrolar e foca no trabalho!).', distractors: [
                { sentence: 'O Mole insiste em desempacotar tudo sozinho e organizar a mesa do piquenique.', verbRepresented: 'unpacking', reason: "Esta frase traduz 'unpacking' (desempacotar)." },
                { sentence: 'Um rastro de bolhas na água denuncia a aproximação de um visitante misterioso.', verbRepresented: 'gives away', reason: "Esta frase traduz 'gives away' (denuncia / revela)." },
              ] },
              { id: 8, verbEn: "doesn't notice", category: 'State / Perception Verb', originalEn: "...he's so lost in the thought that he doesn't notice the boat is about to hit the bank...", correctSentence: 'O Rato fica tão perdido em seus pensamentos que não percebe que o barco vai bater no barranco.', translation: 'não percebe / não nota', anchor: "💡 <strong>Gatilho Mental:</strong> <em>Notice</em> é perceber com os sentidos. Com o auxiliar negativo <em>doesn't</em> (3ª pessoa), retrata distração total: o cérebro dele estava 'no mundo da lua'.", dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "Sorry, I <em>didn\'t notice</em> you were waiting for me." (Desculpe, não percebi que você me esperava).', distractors: [
                { sentence: 'O Rato não consegue parar de elogiar o simples prazer da navegação.', verbRepresented: "can't stop praising", reason: "Esta frase traduz 'can't stop praising' (não consegue parar de elogiar)." },
                { sentence: 'O Texugo odeia interagir em sociedade e evita qualquer reunião.', verbRepresented: 'hates Society', reason: "Esta frase traduz 'hates Society' (odeia a sociedade)." },
              ] },
              { id: 9, verbEn: 'shouts a warning', category: 'Verb Phrase', originalEn: "...he doesn't notice the boat is about to hit the bank until Mole shouts a warning.", correctSentence: 'O Mole grita um aviso de alerta assim que vê a colisão iminente com a margem.', translation: 'grita um aviso de alerta', anchor: '💡 <strong>Combinação Perfeita:</strong> <em>Shout</em> (gritar) + <em>a warning</em> (um aviso). Em situações de perigo urgente, você não "fala" um alerta, você "dispara um grito de aviso"!', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "The lifeguard <em>shouted a warning</em> to the swimmer." (O salva-vidas gritou um aviso ao nadador).', distractors: [
                { sentence: 'O Rato explica que aquele piquenique foi um evento improvisado de última hora.', verbRepresented: 'explains', reason: "Esta frase traduz 'explains' (explica)." },
                { sentence: 'A Lontra emerge da superfície da água encarando os pratos da mesa.', verbRepresented: 'surfaces', reason: "Esta frase traduz 'surfaces' (emerge à superfície)." },
              ] },
              { id: 10, verbEn: 'tips backward', category: 'Action Verb / Phrasal', originalEn: "It's too late: Rat tips backward with his heels in the air, laughing the whole time.", correctSentence: 'O Rato capota para trás com os calcanhares para o ar e caindo na risada.', translation: 'capota / tomba para trás', anchor: '💡 <strong>Gatilho Mental:</strong> <em>Tip</em> é inclinar algo até tombar! Somado a <em>backward</em> (para trás), a cena é cômica: o corpo inclinando e caindo de costas com pernas para o ar!', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "Be careful, that chair might <em>tip backward</em>!" (Cuidado, essa cadeira pode tombar para trás!).', distractors: [
                { sentence: 'O Rato volta caminhando curvado pelo peso da enorme cesta de vime.', verbRepresented: 'staggering under', reason: "Esta frase traduz 'staggering under' (caminhar curvado sob o peso)." },
                { sentence: 'O Rato desaparece por um instante antes de pegar a cesta do piquenique.', verbRepresented: 'disappears', reason: "Esta frase traduz 'disappears' (desaparecer)." },
              ] },
              { id: 11, verbEn: 'unpacking', category: 'Action Verb (Gerund)', originalEn: 'Mole insists on unpacking everything himself, laying out the tablecloth...', correctSentence: 'O Mole insiste em desempacotar tudo sozinho e organizar os pacotes na toalha.', translation: 'desempacotar tudo', anchor: '💡 <strong>Gatilho Mental:</strong> O prefixo <em>un-</em> desfaz a ação! <em>Pack</em> = empacotar/fazer as malas. <em>Unpack</em> = tirar tudo do pacote/mala.', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "I love <em>unpacking</em> my suitcase after arriving at a hotel." (Adoro desempacotar minha mala ao chegar no hotel).', distractors: [
                { sentence: 'O Mole se contorce todo de ansiedade para ver o conteúdo da cesta.', verbRepresented: 'wriggling with', reason: "Esta frase traduz 'wriggling with' (se contorcer)." },
                { sentence: 'Uma cabeça com listras coloca o focinho para fora no meio do mato.', verbRepresented: 'pokes out from', reason: "Esta frase traduz 'pokes out from' (botar o focinho para fora)." },
              ] },
              { id: 12, verbEn: 'stretches out on', category: 'Phrasal Verb', originalEn: '...laying out every mysterious package while Rat stretches out on the grass.', correctSentence: 'Enquanto o amigo arruma os pratos, o Rato se estica e se deita confortavelmente na grama.', translation: 'se estica e se deita em', anchor: '💡 <strong>Gatilho Mental:</strong> <em>Stretch</em> é esticar. <em>Stretch out on [surface]</em> significa espalhar o corpo confortavelmente em cima de uma superfície para relaxar.', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "After a long day, I just want to <em>stretch out on</em> the couch." (Depois de um longo dia, só quero me esticar no sofá).', distractors: [
                { sentence: 'O Rato recita rapidamente a lista de saladas, frango e pães.', verbRepresented: 'rattles off', reason: "Esta frase traduz 'rattles off' (recitar rapidamente)." },
                { sentence: 'O Texugo dá meia-volta e desaparece sem dizer uma palavra.', verbRepresented: 'vanishes without another word', reason: "Esta frase traduz 'vanishes without another word' (desaparecer sem dizer nada)." },
              ] },
              { id: 13, verbEn: 'gives away', category: 'Phrasal Verb', originalEn: 'Halfway through the meal, a streak of bubbles on the water gives away a visitor...', correctSentence: 'Um rastro contínuo de bolhas na água denuncia e revela a chegada do visitante.', translation: 'denuncia / revela a presença de', anchor: "💡 <strong>Phrasal Verb:</strong> Significa 'dar de presente' OU 'entregar/denunciar um segredo'. As bolhas na água entregaram a presença secreta da Lontra!", dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "His nervous smile <em>gave away</em> his secret." (O sorriso nervoso dele entregou o segredo dele).', distractors: [
                { sentence: 'O Rato dá de ombros quando é chamado de sovina pelos vizinhos.', verbRepresented: 'shrugs', reason: "Esta frase traduz 'shrugs' (dar de ombros)." },
                { sentence: 'O Rato declara o seu amor incondicional pela vida nos barcos.', verbRepresented: 'praising', reason: "Esta frase traduz 'praising' (elogiar)." },
              ] },
              { id: 14, verbEn: 'surfaces', category: 'Action Verb', originalEn: '...the Otter surfaces, already eyeing the food.', correctSentence: 'A Lontra emerge à superfície do rio já olhando fixamente para a comida do piquenique.', translation: 'emerge à superfície', anchor: '💡 <strong>Substantivo que virou Verbo:</strong> <em>Surface</em> é a superfície. <em>To surface</em> é a ação física de quebrar a linha da água e emergir.', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "The submarine <em>surfaced</em> near the shore." (O submarino emergiu à superfície perto da costa).', distractors: [
                { sentence: 'A Lontra coloca o focinho para fora de dentro da cerca viva para espiar.', verbRepresented: 'pokes out from', reason: "Esta frase traduz 'pokes out from' (botar a cabeça para fora do mato)." },
                { sentence: 'O Rato capota de costas para o ar ao bater no barranco do rio.', verbRepresented: 'tips backward', reason: "Esta frase traduz 'tips backward' (capotar para trás)." },
              ] },
              { id: 15, verbEn: 'eyeing the food', category: 'Action Verb (Gerund)', originalEn: '...the Otter surfaces, already eyeing the food.', correctSentence: 'A Lontra surge da água e fica secando e cobiçando com os olhos toda a refeição.', translation: 'secando e cobiçando com os olhos a comida', anchor: '💡 <strong>Gatilho Mental:</strong> <em>Eye</em> (olho) virou verbo! <em>To eye something</em> é encarar fixamente algo com desejo ou fome. Você quase vê as pupilas da Lontra focadas no frango!', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "The dog is <em>eyeing</em> my sandwich!" (O cachorro está secando meu sanduíche com os olhos!).', distractors: [
                { sentence: 'O Mole exclama em absoluto êxtase ao ver tanta comida reunida.', verbRepresented: 'in ecstasies', reason: "Esta frase traduz 'in ecstasies' (em êxtase)." },
                { sentence: 'O Rato não percebe o perigo da margem por estar distraído.', verbRepresented: "doesn't notice", reason: "Esta frase traduz 'doesn't notice' (não percebe)." },
              ] },
              { id: 16, verbEn: 'pokes out from', category: 'Phrasal Verb', originalEn: 'A little later, a striped head pokes out from a hedge — old Badger...', correctSentence: 'Uma cabeça com listras pretas e brancas coloca o focinho para fora do meio da cerca viva.', translation: 'coloca o focinho / cabeça para fora de', anchor: '💡 <strong>Gatilho Mental:</strong> <em>Poke</em> é dar uma cutucada. <em>Poke out</em> é empurrar algo levemente para fora de um esconderijo. O Texugo só colocou o focinho para fora!', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "The cat <em>poked its head out from</em> under the bed." (O gato colocou a cabeça para fora de debaixo da cama).', distractors: [
                { sentence: 'A Lontra emerge da água do rio para cumprimentar os amigos.', verbRepresented: 'surfaces', reason: "Esta frase traduz 'surfaces' (emergir à superfície)." },
                { sentence: 'O Mole grita um aviso de perigo quando o barco se aproxima do barranco.', verbRepresented: 'shouts a warning', reason: "Esta frase traduz 'shouts a warning' (gritar um aviso)." },
              ] },
              { id: 17, verbEn: 'vanishes without another word', category: 'Verb Phrase', originalEn: '...the moment he spots company, he grunts, turns around, and vanishes without another word.', correctSentence: 'Assim que percebe a presença de pessoas, o Texugo dá meia-volta e sume sem dizer nada.', translation: 'sume / desaparece sem dizer outra palavra', anchor: '💡 <strong>Gatilho Mental:</strong> <em>Vanish</em> é um sumiço instantâneo. Junto de <em>without another word</em>, monta o perfil do personagem antissocial: piscou, sumiu!', dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "He paid the bill and <em>vanished without another word</em>." (Ele pagou a conta e sumiu sem dizer mais nada).', distractors: [
                { sentence: 'O Rato desaparece por um instante antes de pegar a cesta do piquenique.', verbRepresented: 'disappears', reason: "Esta frase traduz 'disappears' (desaparecer brevemente)." },
                { sentence: 'O Rato economiza cada centavo na hora de comprar os mantimentos.', verbRepresented: 'cuts it very fine', reason: "Esta frase traduz 'cuts it very fine' (economizar ao máximo)." },
              ] },
              { id: 18, verbEn: 'keeps changing hobbies', category: 'Verb Phrase', originalEn: 'They spend the rest of the meal gossiping about Toad, who keeps changing hobbies...', correctSentence: 'Eles passam o tempo fofocando sobre o Sapo, que continua trocando de mania toda hora.', translation: 'continua trocando de manias / passatempos', anchor: "💡 <strong>Estrutura do Hábito:</strong> <em>Keep</em> + verbo no <em>-ing</em> significa 'fazer algo repetidamente sem parar, como um vício'. O Sapo VIVE trocando de hobby!", dailyUse: '🗣️ <strong>Uso no Dia a Dia:</strong> "Why do you <em>keep changing</em> your mind?" (Por que você continua mudando de ideia toda hora?).', distractors: [
                { sentence: 'Os outros animais estão sempre dizendo que o Rato é um bicho sovina.', verbRepresented: 'are always telling', reason: "Esta frase traduz 'are always telling' (estão sempre dizendo)." },
                { sentence: 'O Rato afirma que o Texugo simplesmente odeia a sociedade.', verbRepresented: 'hates Society', reason: "Esta frase traduz 'hates Society' (odeia a sociedade)." },
              ] },
            ],
          },
          // ═══════════════════════════════════
          // FASE 2 — a cena da remada. Esse objeto tinha sumido (o "phase2: {"
          // nunca chegou a existir de verdade — tudo que vinha depois de
          // q1Pool, inclusive questions/flashTerms/connectorTerms, estava
          // caindo dentro de phase1 por engano). Reconstituído aqui com o
          // texto e o glossário originais da cena, recuperados de sessões
          // anteriores antes da estrutura quebrar.
          // ═══════════════════════════════════
          phase2: {
            // ── FASE 2 JOGO 1 — Combine os Verbos ──
            vmVerbs: [
              { id: 1, pt: 'Partir / Iniciar viagem', ptSent: 'Antes de iniciarem a viagem, Rat desaparece por um momento.', base: 'Set off', t: 'set off / set off / setting off', enSent: 'Before they set off, Rat disappears for a moment.' },
              { id: 2, pt: 'Cambalear / Vacilar com peso', ptSent: 'Rat volta cambaleando sob o peso de uma cesta de piquenique.', base: 'Stagger', t: 'stagger / staggered / staggering', enSent: '...comes back staggering under a fat, wicker luncheon-basket.' },
              { id: 3, pt: 'Contorcer-se / Agitar-se', ptSent: 'Mole perguntou o que havia dentro, contorcendo-se de curiosidade.', base: 'Wriggle', t: 'wriggle / wriggled / wriggling', enSent: "'What's inside it?' asks Mole, wriggling with curiosity." },
              { id: 4, pt: 'Recitar rápido / Descarregar lista', ptSent: 'Rat recitou rapidamente uma enorme lista de iguarias deliciosas.', base: 'Rattle off', t: 'rattle off / rattled off / rattling off', enSent: 'Rat replies and rattles off a list so long of cold food.' },
              { id: 5, pt: 'Implorar / Pedir com fervor', ptSent: 'A lista era tão longa que Mole implorou para ele parar.', base: 'Beg', t: 'beg / begged / begging', enSent: '...a list so long that Mole begs him to stop.' },
              { id: 6, pt: 'Deslizar à deriva / Flutuar', ptSent: 'Enquanto eles deslizam à deriva pelo curso suave do rio.', base: 'Drift', t: 'drift / drifted / drifting', enSent: 'As they drift along the river, Rat praises boats.' },
              { id: 7, pt: 'Gritar / Dar um alarme', ptSent: 'Rat não percebe a margem até Mole gritar um aviso.', base: 'Shout', t: 'shout / shouted / shouting', enSent: "...he doesn't notice until Mole shouts a warning." },
              { id: 8, pt: 'Virar-se / Tombar para trás', ptSent: 'Rat tomba para trás com os calcanhares para o ar.', base: 'Tip', t: 'tip / tipped / tipping', enSent: 'Rat tips backward with his heels in the air.' },
              { id: 9, pt: 'Vir à tona / Emergir', ptSent: 'A Lontra surge à tona na água, de olho na comida do piquenique.', base: 'Surface', t: 'surface / surfaced / surfacing', enSent: '...a streak of bubbles gives away: Otter surfaces.' },
              { id: 10, pt: 'Desaparecer / Sumir', ptSent: 'O velho Teixo vira-se e desaparece sem dizer mais nada.', base: 'Vanish', t: 'vanish / vanished / vanishing', enSent: 'Badger grunts, turns around, and vanishes without a word.' },
            ],
            // ── FASE 2 JOGO 2 — Teatrinho de Intenção ──
            tiData: [
              {
                id: "wriggle",
                sceneAvatar: "🐀🧺🦔",
                correctAvatar: "🐀🧺✨",
                wrongAvatar: "🐀🧺❓",
                sceneContext: "O Rato abre o cesto de piquenique na beira do rio. O Toupeira não consegue ficar parado e estica o pescoço tentando espiar o que tem dentro.",
                characterQuote: "Look at Mole! He is absolutely __________ to see the food!",
                targetIdiom: "wriggling with curiosity",
                m1Options: [
                  { text: "wriggling with curiosity", correct: true },
                  { text: "cutting it very fine", correct: false },
                  { text: "messing about in boats", correct: false }
                ],
                intent: "O Toupeira não está apenas curioso, o corpo dele 'fala'! O movimento é tão físico que ele se contorce de ansiedade.",
                commonExpr: "❌ Expressão Comum: <strong>He is very curious.</strong><span class='pt-sub'>👉 Ele está muito curioso.</span>",
                vividExpr: "🌟 Expressão Viva: <strong>He is wriggling with curiosity!</strong><span class='pt-sub'>👉 Ele está se contorcendo de curiosidade!</span>",
                sensory: "Pense num filhote de cachorro abanando o corpo todo ou numa criança que não consegue parar quieta na cadeira antes de abrir um presente!",
                naturalTalk: '💬 Vida Real: <strong>"He´s dying to see what´s inside!"</strong><span class="pt-sub">👉 "Ele está morrendo para ver o que está lá dentro!"</span>',
                humanTag: "🌐 Uso Humano: 'Wriggle' é muito comum no dia a dia como verbo ('Stop wriggling!'). A frase completa dá um toque caloroso e expressivo."
              },
              {
                id: "messing",
                sceneAvatar: "🚣‍♂️🍃",
                correctAvatar: "🚣‍♂️✨",
                wrongAvatar: "🚣‍♂️😅",
                sceneContext: "O Toupeira pergunta ao Rato qual é a melhor coisa de se fazer no mundo inteiro enquanto flutuam suavemente na água.",
                characterQuote: "Believe me, my young friend, there is NOTHING half so much worth doing as simply __________.",
                targetIdiom: "messing about in boats",
                m1Options: [
                  { text: "messing about in boats", correct: true },
                  { text: "rattling off a list", correct: false },
                  { text: "making heavy weather of it", correct: false }
                ],
                intent: "Expressa a paz pura de aproveitar o tempo sem pressa ou obrigação. O foco não é navegar com rumo, mas estar na água.",
                commonExpr: "❌ Expressão Comum: <strong>Relaxing on a boat.</strong><span class='pt-sub'>👉 Relaxando num barco.</span>",
                vividExpr: "🌟 Expressão Viva: <strong>Messing about in boats!</strong><span class='pt-sub'>👉 Andar de bobeira/na vadiagem pelos barcos!</span>",
                sensory: "Imagine flutuar num dia de sol sem olhar para o relógio, jogando pedrinhas na água e deixando o vento guiar.",
                naturalTalk: '💬 Vida Real: <strong>"Just chilling on a boat."</strong><span class="pt-sub">👉 "Só relaxando num barco."</span>',
                humanTag: "🌐 Uso Humano: 100% natural! O phrasal verb 'messing about' é usado por nativos diariamente para dizer que estão passando o tempo sem rumo."
              },
              {
                id: "heavy_weather",
                sceneAvatar: "🌧️🛶",
                correctAvatar: "🌧️🌿",
                wrongAvatar: "🌧️🤷‍♂️",
                sceneContext: "O Toupeira fica hiper-preocupado com a organização dos remos antes mesmo do barco encostar na água.",
                characterQuote: "Don't start __________ over a simple boat ride, my dear Mole!",
                targetIdiom: "making heavy weather of it",
                m1Options: [
                  { text: "making heavy weather of it", correct: true },
                  { text: "clearing the decks", correct: false },
                  { text: "taking French leave", correct: false }
                ],
                intent: "Criar tempestade e complicação desnecessária em torno de uma tarefa leve e simples.",
                commonExpr: "❌ Expressão Comum: <strong>Overcomplicating the task.</strong><span class='pt-sub'>👉 Complicando demais a tarefa.</span>",
                vividExpr: "🌟 Expressão Viva: <strong>Making heavy weather of it!</strong><span class='pt-sub'>👉 Fazer tempestade em copo d'água!</span>",
                sensory: "Veja a cena de alguém lavando um copo como se estivesse escalando o Everest, reclamando e fazendo drama.",
                naturalTalk: '💬 Vida Real: <strong>"Dont make a big deal out of it!"</strong><span class="pt-sub">👉 "Não faças um bicho de sete cabeças por causa disso!"</span>',
                humanTag: "🌐 Uso Humano: Muito usado na fala real britânica/australiana quando alguém dificulta algo que era simples."
              },
              {
                id: "cuts_fine",
                sceneAvatar: "🦡💰",
                correctAvatar: "🦡👍",
                wrongAvatar: "🦡🤔",
                sceneContext: "O Rato fala sobre como os outros animais do bosque veem a forma rigorosa com que o Badger gerencia suas economias no inverno.",
                characterQuote: "They say he __________ when it comes to spending, but we know he is always generous.",
                targetIdiom: "cuts it very fine",
                m1Options: [
                  { text: "cuts it very fine", correct: true },
                  { text: "wriggling with curiosity", correct: false },
                  { text: "rattling off a list", correct: false }
                ],
                intent: "Calcular o dinheiro ou tempo no limite exato, sem deixar nenhuma margem de sobra ou desperdício.",
                commonExpr: "❌ Expressão Comum: <strong>He spends very carefully.</strong><span class='pt-sub'>👉 Ele gasta com muito cuidado.</span>",
                vividExpr: "🌟 Expressão Viva: <strong>He cuts it very fine!</strong><span class='pt-sub'>👉 Ele age no limite exato / à risca!</span>",
                sensory: "Visualize um alfaiate cortando o tecido exatamente no milímetro da linha, sem errar um único ponto.",
                naturalTalk: '💬 Vida Real: <strong>"Hes cutting it close with his money."</strong><span class="pt-sub">👉 "Ele está contando cada centavo à risca."</span>',
                humanTag: "🌐 Uso Humano: Essencial no dia a dia! Nativos usam 'cutting it close/fine' constantemente para prazos, voos e orçamentos."
              },
              {
                id: "rattling",
                sceneAvatar: "🐸🚗",
                correctAvatar: "🐸✨",
                wrongAvatar: "🐸❓",
                sceneContext: "O Sapo (Toad) começa a falar sem parar sobre todas as suas novas compras extravagantes, uma atrás da outra sem nem respirar.",
                characterQuote: "Toad didn't even pause for breath, __________ of expensive motor-cars he wanted!",
                targetIdiom: "rattling off a list",
                m1Options: [
                  { text: "rattling off a list", correct: true },
                  { text: "messing about in boats", correct: false },
                  { text: "taking French leave", correct: false }
                ],
                intent: "Falar ou recitar uma sequência de itens em velocidade máxima, como uma metralhadora de palavras.",
                commonExpr: "❌ Expressão Comum: <strong>Reading a list very quickly.</strong><span class='pt-sub'>👉 Lendo uma lista muito rápido.</span>",
                vividExpr: "🌟 Expressão Viva: <strong>Rattling off a list!</strong><span class='pt-sub'>👉 Despejando / metralhando uma lista!</span>",
                sensory: "Ouça o som rápido de pedrinhas chacoalhando dentro de uma lata (rat-tat-tat-tat-tat).",
                naturalTalk: '💬 Vida Real: <strong>"He just spewed out a whole list!"</strong><span class="pt-sub">👉 "Ele simplesmente despejou uma lista inteira!"</span>',
                humanTag: "🌐 Uso Humano: Totalmente natural! 'To rattle off' é usado em reuniões ou conversas quando alguém recita dados rapidamente."
              },
              {
                id: "french_leave",
                sceneAvatar: "🏃‍♂️💨",
                correctAvatar: "🏃‍♂️💨",
                wrongAvatar: "🏃‍♂️❓",
                sceneContext: "Ninguém sabia onde o Sapo estava na hora de organizar a casa. Ele sumira sem dar nenhuma satisfação.",
                characterQuote: "Typical Toad! He simply decided to __________ right before it was his turn to clean.",
                targetIdiom: "take French leave",
                m1Options: [
                  { text: "clearing the decks", correct: false },
                  { text: "take French leave", correct: true },
                  { text: "cuts it very fine", correct: false }
                ],
                intent: "Desaparecer de mansinho de um local ou dever sem avisar ninguém e sem pedir licença.",
                commonExpr: "❌ Expressão Comum: <strong>Leaving without permission.</strong><span class='pt-sub'>👉 Saindo sem permissão.</span>",
                vividExpr: "🌟 Expressão Viva: <strong>Taking French leave!</strong><span class='pt-sub'>👉 Saindo à francesa / sumindo de fininho!</span>",
                sensory: "Olhar para o lado numa festa e ver apenas a porta se fechando devagar com a pessoa já na rua.",
                naturalTalk: '💬 Vida Real: <strong>"He ghosted us" / "He pulled an Irish exit."</strong><span class="pt-sub">👉 "Ele nos deu um ghosting" / "Ele esgueirou-se sem dizer tchau."</span>',
                humanTag: "🌐 Uso Humano: Na fala jovem informal usa-se 'ghosted' ou 'Irish exit'. 'French leave' é o termo literário elegante e clássico."
              },
              {
                id: "clearing_decks",
                sceneAvatar: "🧹🏡",
                correctAvatar: "🧹✨",
                wrongAvatar: "🧹📦",
                sceneContext: "Com o inverno chegando, os animais precisavam arrumar a toca e tirar todos os entulhos da frente.",
                characterQuote: "Before winter settles in, we must start __________ and prepare our home.",
                targetIdiom: "clearing the decks",
                m1Options: [
                  { text: "clearing the decks", correct: true },
                  { text: "making heavy weather of it", correct: false },
                  { text: "rattling off a list", correct: false }
                ],
                intent: "Limpar a área e tirar todos os obstáculos da frente antes de focar num grande objetivo.",
                commonExpr: "❌ Expressão Comum: <strong>Cleaning the room.</strong><span class='pt-sub'>👉 Limpando a sala.</span>",
                vividExpr: "🌟 Expressão Viva: <strong>Clearing the decks!</strong><span class='pt-sub'>👉 Limpar o terreno / arrumar a casa para a batalha!</span>",
                sensory: "Imagine marinheiros varrendo e retirando todas as caixas e cordas do convés antes da navegação principal.",
                naturalTalk: '💬 Vida Real: <strong>"Lets clear out all the clutter first."</strong><span class="pt-sub">👉 "Vamos eliminar a bagunça toda primeiro."</span>',
                humanTag: "🌐 Uso Humano: Muito comum no trabalho e tarefas diárias ('Let's clear the decks before starting the project')."
              },
              {
                id: "face_music",
                sceneAvatar: "🏛️⚖️",
                correctAvatar: "🏛️⚖️",
                wrongAvatar: "🏛️🏃‍♂️",
                sceneContext: "Depois de causar tantos acidentes com os carros, Toad finalmente teria que responder ao juiz.",
                characterQuote: "Toad caused all this chaos, and now he has no choice but to __________.",
                targetIdiom: "face the music",
                m1Options: [
                  { text: "take French leave", correct: false },
                  { text: "face the music", correct: true },
                  { text: "wriggle with curiosity", correct: false }
                ],
                intent: "Encarar de frente as consequências desagradáveis dos próprios atos sem ter como fugir.",
                commonExpr: "❌ Expressão Comum: <strong>Accept the punishment.</strong><span class='pt-sub'>👉 Aceitar a punição.</span>",
                vividExpr: "🌟 Expressão Viva: <strong>Face the music!</strong><span class='pt-sub'>👉 Encarar as consequências / arcar com as consequências!</span>",
                sensory: "Caminhar até ao centro do palco sob as luzes brilhantes para ouvir a melodia dos seus próprios erros.",
                naturalTalk: '💬 Vida Real: <strong>"He has to deal with the consequences."</strong><span class="pt-sub">👉 "Ele tem de lidar com as consequências."</span>',
                humanTag: "🌐 Uso Humano: 100% universal! Falado por humanos no trabalho, em filmes, músicas e no dia a dia."
              }
            ],
            // ── FASE 2 JOGO 5 — Edição Master (leitura+glossário / quiz express / dial de irregulares) ──
            j5Extractions: [
              { t: "set off", cat: "Presente / Verbo Irregular", en: "Before they set off...", pt: "Antes de eles partirem...", r: "<strong>Verbo Irregular Invariável (Set - Set - Set):</strong> Significa iniciar uma jornada. Em narrativas no presente, mantém a forma base." },
              { t: "disappears", cat: "Presente Regular", en: "Rat disappears for a moment...", pt: "O Rato desaparece por um momento...", r: "<strong>Present Simple Regular:</strong> Como o sujeito é singular (Rat - 3ª pessoa), adiciona-se o sufixo <i>-s</i> ao verbo base <i>disappear</i>." },
              { t: "comes back", cat: "Presente / Irregular", en: "...and comes back staggering...", pt: "...e volta cambaleando...", r: "<strong>Phrasal Verb Irregular (Come - Came - Come):</strong> No presente narrativo com 3ª pessoa, o verbo auxiliar <i>come</i> ganha o sufixo <i>-s</i>." },
              { t: "What's", cat: "Contração", en: "What's inside it?", pt: "O que há dentro disso?", r: "<strong>Contração Interrogativa (What + is):</strong> Funde o pronome interrogativo ao verbo To Be no presente para dar fluidez ao diálogo falado." },
              { t: "asks", cat: "Presente Regular", en: "...asks Mole.", pt: "...pergunta a Toupeira.", r: "<strong>Verbo de Elocução Regular:</strong> Usado no Present Simple para introduzir a fala dos personagens da história." },
              { t: "There's", cat: "Contração", en: "There's cold chicken inside it...", pt: "Há frango frio dentro dela...", r: "<strong>Contração de Existência (There + is):</strong> Aponta a presença de um item no singular (cold chicken)." },
              { t: "replies", cat: "Presente Regular", en: "...replies the Rat.", pt: "...responde o Rato.", r: "<strong>Regra Ortográfica do -IES:</strong> Verbos terminados em consoante + 'y' (reply) trocam o 'y' por <i>-ies</i> na 3ª pessoa do singular." },
              { t: "begs", cat: "Presente Regular", en: "...Mole begs him to stop.", pt: "...a Toupeira implora para ele parar.", r: "<strong>Present Simple Regular:</strong> Beg (implorar) ganha <i>-s</i> para concordar com Mole." },
              { t: "cries", cat: "Presente Regular", en: "...he cries, in ecstasies.", pt: "...ele exclama, em êxtase.", r: "<strong>Mudança Ortográfica (Cry ➔ Cries):</strong> O verbo 'cry' (exclamar/chorar) segue a regra de troca do 'y' por <i>-ies</i>." },
              { t: "shrugs", cat: "Presente Regular", en: "Rat just shrugs...", pt: "O Rato apenas dá de ombros...", r: "<strong>Present Simple Regular:</strong> Shrug (dar de ombros) adiciona <i>-s</i> na 3ª pessoa do presente." },
              { t: "says", cat: "Presente / Irregular", en: "...the other animals, he says...", pt: "...os outros animais, diz ele...", r: "<strong>Verbo Irregular (Say - Said - Said):</strong> No presente simples de 3ª pessoa, a grafia é <i>says</i> (pronuncia-se /sez/)." },
              { t: "are always telling", cat: "Presente Contínuo Especial", en: "...are always telling him he's mean...", pt: "...estão sempre dizendo a ele que ele é maldoso...", r: "<strong>Estrutura de Incômodo/Hábito:</strong> Present Continuous + <i>always</i> expressa uma reclamação frequente e irritante feita pelos outros animais." },
              { t: "he's", cat: "Contração", en: "...he's a mean beast...", pt: "...ele é uma besta maldosa...", r: "<strong>Contração Pronominal (He + is):</strong> Junção do pronome masculino com o verbo To Be." },
              { t: "cuts", cat: "Presente / Irregular", en: "...who cuts it very fine.", pt: "...que economiza até o último centavo / exagera nos limites.", r: "<strong>Verbo Irregular Invariável (Cut - Cut - Cut):</strong> Expressão 'cut it fine' significa agir no limite do aceitável." },
              { t: "can't stop", cat: "Contração Modal", en: "Rat can't stop praising...", pt: "O Rato não consegue parar de elogiar...", r: "<strong>Contração Modal Negativa (Cannot ➔ Can't):</strong> Indica um impulso incontrolável de continuar elogiando os barcos." },
              { t: "he's", cat: "Contração", en: "...and he's so lost...", pt: "...e ele está tão perdido...", r: "<strong>Contração (He + is):</strong> Conecta o sujeito ao estado/adjetivo <i>lost</i>." },
              { t: "lost", cat: "Passado / Irregular (Particípio Adjetivado)", en: "...lost in the thought...", pt: "...perdido no pensamento...", r: "<strong>Verbo Irregular (Lose - Lost - Lost):</strong> Aqui a forma de particípio/passado atua como um adjetivo para descrever a distração de Rat." },
              { t: "doesn't notice", cat: "Contração Negativa", en: "...he doesn't notice the boat...", pt: "...ele não percebe o barco...", r: "<strong>Auxiliar Negativo (Does not ➔ Doesn't):</strong> No presente negativo, o auxiliar absorve a 3ª pessoa e o verbo principal (notice) fica na forma base." },
              { t: "is about to hit", cat: "Futuro Imediato", en: "...is about to hit the bank!", pt: "...está prestes a bater na margem!", r: "<strong>Estrutura de Futuro Imediato (Be + about to + Verb):</strong> Indica que um evento crítico ocorrerá em questão de segundos." },
              { t: "It's", cat: "Contração", en: "It's too late!", pt: "É tarde demais!", r: "<strong>Contração Neutra (It + is):</strong> Usada para expressar estado ou situação impessoal." },
              { t: "tips", cat: "Presente Regular", en: "Rat tips backward...", pt: "O Rato tomba para trás...", r: "<strong>Present Simple Regular:</strong> Tip (tombar/virar) recebe o sufixo <i>-s</i>." },
              { t: "insists on unpacking", cat: "Regência Preposicional", en: "Mole insists on unpacking everything...", pt: "A Toupeira insiste em desempacotar tudo...", r: "<strong>Regra de Regência Preposicional:</strong> Qualquer verbo posicionado após a preposição <i>ON</i> obrigatoriamente assume a terminação <i>-ING</i>." },
              { t: "stretches out", cat: "Presente Regular", en: "...while Rat stretches out...", pt: "...enquanto o Rato se estica...", r: "<strong>Sufixo -ES no Presente:</strong> Verbos terminados em <i>-ch</i> (stretch) exigem a adição de <i>-es</i> na 3ª pessoa do presente." },
              { t: "gives away", cat: "Presente / Irregular", en: "...a streak of bubbles gives away a visitor...", pt: "...uma trilha de bolhas revela um visitante...", r: "<strong>Phrasal Verb Irregular (Give - Gave - Given):</strong> 'Give away' aqui tem o sentido de 'revelar/denunciar' a presença de Otter." },
              { t: "didn't you invite", cat: "Passado Interrogativo Negativo", en: "Why didn't you invite me?", pt: "Por que você não me convidou?", r: "<strong>Auxiliar de Passado Negativo (Did not ➔ Didn't):</strong> Por conta do uso do auxiliar DID, o verbo principal (invite) permanece na forma base." },
              { t: "was", cat: "Passado Irregular", en: "This was an impromptu affair...", pt: "Isso foi um evento de última hora...", r: "<strong>Passado Irregular do Verbo To Be:</strong> O verbo <i>is</i> no presente transforma-se em <i>was</i> no passado simples singular." },
              { t: "vanishes", cat: "Presente Regular", en: "...and vanishes without another word.", pt: "...e desaparece sem dizer mais nenhuma palavra.", r: "<strong>Sufixo -ES no Presente:</strong> Verbos terminados no som sibilante <i>-sh</i> (vanish) exigem <i>-es</i> na 3ª pessoa." },
              { t: "That's", cat: "Contração Demonstrativa", en: "That's just the sort of fellow he is...", pt: "Esse é exatamente o tipo de sujeito que ele é...", r: "<strong>Contração (That + is):</strong> Utilizada para apontar e resumir o comportamento de Badger." },
              { t: "spend", cat: "Presente / Irregular", en: "They spend the rest of the meal...", pt: "Eles passam o restante da refeição...", r: "<strong>Verbo Irregular (Spend - Spent - Spent):</strong> No presente com sujeito no plural (They), utiliza-se a forma base com 'd' final." },
              { t: "keeps changing", cat: "Presente / Hábito Irregular", en: "...who keeps changing hobbies...", pt: "...que vive mudando de hobbies...", r: "<strong>Verbo Irregular (Keep - Kept - Kept) + Gerúndio:</strong> A combinação do verbo <i>keep</i> com outro verbo em <i>-ING</i> indica um hábito repetitivo e contínuo." }
            ],

            // FASE 2 JOGO 5 (parte 2/3) — banco de perguntas do Quiz Express
            j5Quiz: [
              { 
                q: "Qual verbo irregular no texto significa 'dar de presente / revelar' no presente?", 
                opts: ["comes back", "gives away", "stretches out", "keeps changing"], 
                ans: 1,
                fbCorrect: "<strong>Excelente!</strong> 'Gives away' é o phrasal verb irregular (Give - Gave - Given) usado no texto para indicar que a trilha de bolhas revelou a presença do Otter.",
                fbWrong: "<strong>Incorreto!</strong> A resposta certa é <i>gives away</i>. 'Comes back' significa retornar, 'stretches out' significa esticar-se e 'keeps changing' significa continuar mudando."
              },
              { 
                q: "Como fica o verbo irregular SPEND no passado em 'They spend the rest'?", 
                opts: ["spended", "spenting", "spent", "spends"], 
                ans: 2,
                fbCorrect: "<strong>Exato!</strong> O verbo <i>spend</i> é irregular e altera sua consoante final de 'd' para 't' no passado simples (Spend ➔ Spent).",
                fbWrong: "<strong>Não foi desta vez!</strong> Verbos irregulares como <i>spend</i> não recebem '-ed' (spended é incorreto). A forma correta do passado é <i>spent</i>."
              },
              { 
                q: "Em 'Rat is so lost in thought', de qual verbo irregular vem a palavra 'LOST'?", 
                opts: ["Loose", "Lose", "Loss", "Losted"], 
                ans: 1,
                fbCorrect: "<strong>Perfeito!</strong> <i>Lost</i> é a forma de passado e particípio do verbo irregular <i>Lose</i> (perder).",
                fbWrong: "<strong>Atenção!</strong> A forma base do verbo é <i>Lose</i> (com um 'o'). Loose é um adjetivo (frouxo) e Loss é um substantivo (perda)."
              },
              { 
                q: "O verbo CUT em 'cuts it very fine' é irregular. Qual é a sua forma no passado?", 
                opts: ["cutted", "cut", "cats", "cot"], 
                ans: 1,
                fbCorrect: "<strong>Resposta Correta!</strong> <i>Cut</i> pertence ao grupo dos verbos irregulares invariáveis (Cut - Cut - Cut). As três formas são exatamente idênticas!",
                fbWrong: "<strong>Cuidado!</strong> O verbo <i>cut</i> nunca recebe '-ed'. Por ser invariável, sua forma no passado permanece exatamente <i>cut</i>."
              },
              { 
                q: "Em 'Why didn't you invite me?', por que o verbo INVITE está no infinitivo?", 
                opts: ["Por ser um verbo regular", "Porque o auxiliar DIDN'T já marca o passado", "Erro sintático no texto", "Está expressando futuro"], 
                ans: 1,
                fbCorrect: "<strong>Regra de Ouro!</strong> Em frases negativas ou interrogativas no passado, o auxiliar <i>did / didn't</i> já carrega a marcação temporal, exigindo que o verbo principal permaneça na forma base.",
                fbWrong: "<strong>Incorreto!</strong> Sempre que usamos o auxiliar <i>didn't</i>, o verbo principal deve ficar no infinitivo/forma base (invite), independente de ser regular ou irregular."
              },
              { 
                q: "Qual a forma contraída de 'There is' usada ao anunciar a comida no conto?", 
                opts: ["Their's", "There's", "They're", "There'is"], 
                ans: 1,
                fbCorrect: "<strong>Correto!</strong> <i>There's</i> é a contração padrão de 'There is' usada pelo Rat para indicar a existência do frango frio.",
                fbWrong: "<strong>Atenção à grafia!</strong> A fusão correta é <i>There's</i>. 'They're' significa 'eles são/estão' e 'Their's' é um pronome possessivo."
              },
              { 
                q: "Qual estrutura indica que a colisão do barco era IMINENTE?", 
                opts: ["doesn't notice", "is about to hit", "can't stop", "tips backward"], 
                ans: 1,
                fbCorrect: "<strong>Ótimo olho!</strong> A estrutura <i>Be + about to + Verbo Base</i> expressa um futuro imediato (prestes a acontecer a qualquer segundo).",
                fbWrong: "<strong>Incorreto!</strong> A expressão de iminência é <i>is about to hit</i>. 'Doesn't notice' é a negação de perceber e 'tips backward' é a consequência do tombo."
              },
              { 
                q: "Em 'Mole insists ON unpacking', por que usamos a terminação -ING em UNPACKING?", 
                opts: ["Porque é tempo contínuo", "Por vir imediatamente após a preposição ON", "É o passado de unpack", "É um verbo irregular"], 
                ans: 1,
                fbCorrect: "<strong>Regência Perfeita!</strong> Em inglês, qualquer verbo posicionado após uma preposição (neste caso, <i>on</i>) obrigatoriamente assume a forma <i>-ING</i>.",
                fbWrong: "<strong>Incorreto!</strong> Não se trata de tempo contínuo. Trata-se da regra de regência preposicional: Preposição + Verbo obriga o uso de <i>-ING</i>."
              },
              { 
                q: "Qual a contração equivalente a 'cannot stop' presente no conto?", 
                opts: ["couldn't stop", "can't stop", "ca'not stop", "don't stop"], 
                ans: 1,
                fbCorrect: "<strong>Correto!</strong> <i>Can't</i> é a fusão contraída de <i>cannot</i> (can + not).",
                fbWrong: "<strong>Incorreto!</strong> A contração exata de 'cannot' é <i>can't</i>. 'Couldn't' é a negação no passado (não podia/conseguia)."
              },
              { 
                q: "Qual expressão do conto utiliza 'always' no Present Continuous para indicar irritação?", 
                opts: ["are always telling", "keeps changing", "is about to hit", "stretches out"], 
                ans: 0,
                fbCorrect: "<strong>Excelente percepção!</strong> Usar <i>always</i> com Present Continuous (<i>are always telling</i>) altera o tom do texto de neutro para uma reclamação de hábito irritante.",
                fbWrong: "<strong>Incorreto!</strong> A estrutura que transmite o tom de reclamação repetitiva do Rat é <i>are always telling</i>."
              }
            ],

            // FASE 2 JOGO 5 (parte 3/3) — verbos irregulares do Dial Temporal
            j5Verbs: [
              { 
                base: "come", 
                pres: "Rat comes back staggering.", 
                past: "Rat came back staggering.", 
                part: "Rat has come back staggering.", 
                title: "Mutação Vocálica (O ➔ A ➔ O)",
                expPres: "<strong>Presente (Come/Comes):</strong> Utilizado na 3ª pessoa do singular (Rat). Exige o sufixo <i>-s</i>.",
                expPast: "<strong>Passado Simples (Came):</strong> Troca a vogal temática <i>'o'</i> por <i>'a'</i>. Não aceita sufixo '-ed'.",
                expPart: "<strong>Particípio Passado (Come):</strong> Curiosamente, volta a ter a mesma grafia da forma base (Infinitive)! Usado em tempos compostos (<i>has come</i>)."
              },
              { 
                base: "give", 
                pres: "A streak of bubbles gives away a visitor.", 
                past: "A streak of bubbles gave away a visitor.", 
                part: "A streak of bubbles has given away a visitor.", 
                title: "Mutação Tripla (Give ➔ Gave ➔ Given)",
                expPres: "<strong>Presente (Give/Gives):</strong> Forma base com <i>-s</i> para concordar com a trilha de bolhas (3ª pessoa).",
                expPast: "<strong>Passado Simples (Gave):</strong> Altera a vogal interna <i>'i'</i> para <i>'a'</i>.",
                expPart: "<strong>Particípio Passado (Given):</strong> Mantém a raiz original e ganha o sufixo irregular <i>-en</i>."
              },
              { 
                base: "spend", 
                pres: "They spend the meal gossiping.", 
                past: "They spent the meal gossiping.", 
                part: "They have spent the meal gossiping.", 
                title: "Troca Consonantal Terminal (D ➔ T)",
                expPres: "<strong>Presente (Spend):</strong> Utilizado para sujeitos no plural (They) sem alterações.",
                expPast: "<strong>Passado Simples (Spent):</strong> Substitui o <i>'d'</i> final por <i>'t'</i>. Essa regra aplica-se a verbos como <i>build/built</i> e <i>send/sent</i>.",
                expPart: "<strong>Particípio Passado (Spent):</strong> Idêntico ao passado simples. Mantém a consoante <i>'t'</i> final."
              },
              { 
                base: "lose", 
                pres: "He loses himself in thought.", 
                past: "He lost himself in thought (he's lost).", 
                part: "He has lost himself in thought.", 
                title: "Contração Vocálica + T (Lose ➔ Lost)",
                expPres: "<strong>Presente (Lose/Loses):</strong> Significa perder. Ganha <i>-s</i> na 3ª pessoa do singular.",
                expPast: "<strong>Passado Simples (Lost):</strong> Perde o 'e' final, encurta o som da vogal e adiciona a consoante <i>'t'</i>.",
                expPart: "<strong>Particípio Passado (Lost):</strong> Idêntico ao passado simples. No conto, é usado como adjetivo (<i>he's so lost</i>)."
              },
              { 
                base: "keep", 
                pres: "Toad keeps changing hobbies.", 
                past: "Toad kept changing hobbies.", 
                part: "Toad has kept changing hobbies.", 
                title: "Encurtamento Vocálico (EE ➔ E...T)",
                expPres: "<strong>Presente (Keep/Keeps):</strong> Significa manter/continuar. Exige verbo seguinte em <i>-ING</i>.",
                expPast: "<strong>Passado Simples (Kept):</strong> O som longo de 'ee' reduz-se para um 'e' curto seguido de <i>'t'</i>.",
                expPart: "<strong>Particípio Passado (Kept):</strong> Idêntico ao passado simples. Verbos como <i>sleep/slept</i> seguem exatamente este padrão."
              },
              { 
                base: "cut", 
                pres: "Rat cuts it very fine.", 
                past: "Rat cut it very fine.", 
                part: "Rat has cut it very fine.", 
                title: "Verbo Invariável (Cut ➔ Cut ➔ Cut)",
                expPres: "<strong>Presente (Cut/Cuts):</strong> Recebe o sufixo <i>-s</i> normalmente na 3ª pessoa do singular.",
                expPast: "<strong>Passado Simples (Cut):</strong> Não sofre NENHUMA alteração de grafia ou som no passado!",
                expPart: "<strong>Particípio Passado (Cut):</strong> Permanece 100% idêntico à forma base. Outros exemplos: <i>put/put/put</i> e <i>hit/hit/hit</i>."
              }
            ],
            textPart1: `After the food's gone and the gossip about Toad has run its course, Rat announces it's time to pack up. Packing a picnic, it turns out, is never quite as much fun as unpacking one — plates keep turning up in the grass, forks go missing, and Mole realizes, with some embarrassment, that he's been sitting on the mustard pot the whole time.

On the way home, full of lunch and pride, Mole starts feeling restless. He's spent the whole afternoon watching Rat scull with total ease, and figures it can't be that hard. "Ratty! Please, I want to row, now!" he announces. Rat just shakes his head — "it's not so easy as it looks" — but by then, Mole isn't really listening anymore.`,
            image: 'Images/WORLDS/Scene/Thewindinthewillows.webp',
            imageDesc: 'Mole eagerly reaching for the sculls while Rat shakes his head, still moored by the riverbank after the picnic',
            textPart2: `Mole doesn't wait for permission. He jumps up, grabs the sculls, and Rat — caught completely off guard — tumbles backward with his legs in the air for the second time that day. Mole takes his place, thrilled and overconfident, and swings hard at the water.

He misses completely. His legs fly up, he lands on top of Rat, and a moment later — sploosh — the whole boat goes over. Mole finds himself in the river, cold, terrified, and sinking, until a firm paw grabs him by the neck. It's Rat, laughing even as he hauls his friend to shore.

Once Mole's dry again — and thoroughly ashamed of himself — he apologizes properly. Rat brushes it off without a second thought: "What's a little wet to a Water Rat?" he says, already inviting Mole to come stay with him and learn to row for real.`,
            glossary: [
              { term: 'run its course', explain: '"Run its course" = seguir seu curso natural até o fim, sem interferência — aqui, a fofoca sobre o Toad se esgota sozinha na conversa, sem ninguém precisar mudar de assunto à força.' },
              { term: 'never quite as much fun as', explain: 'Comparação atenuada: "never quite as much fun as X" = nunca chega a ser tão divertido quanto X. O "quite" suaviza a afirmação, evitando um contraste absoluto demais.' },
              { term: 'with some embarrassment', explain: '"With + substantivo abstrato" descreve o estado emocional que acompanha uma ação — aqui, o Mole percebe o próprio erro (sentar no pote de mostarda) sentindo vergonha.' },
              { term: "it's not so easy as it looks", explain: 'Expressão fixa de advertência: avisa que uma tarefa parece simples só de olhar, mas esconde dificuldade na prática — o aviso do Rat que o Mole ignora, poucas linhas antes de cair no rio.' },
              { term: 'caught completely off guard', explain: '"Catch someone off guard" = pegar alguém desprevenido, de surpresa; "completely" reforça que não houve nenhum aviso — o Rat é pego de surpresa quando o Mole agarra os remos sem esperar permissão.' },
              { term: 'brushes it off without a second thought', explain: '"Brush something off" = não dar importância a algo, tratar como se não fosse nada; "without a second thought" reforça que não houve nem hesitação — o Rat perdoa o Mole na hora, sem pensar duas vezes.' },
            ],
            actionScenes: [
              { desc: 'Mole suddenly grabbing the oars while an unsuspecting Rat sits distracted in the boat', options: ['Mole is grabbing the oars.', 'Mole is jumping into the water.', 'Mole is falling asleep.'], answer: 0, feedback: '"Grabbing" (presente contínuo, -ing) descreve a ação acontecendo na hora — Mole agarra os remos de repente, sem esperar o Rat concordar. É esse gesto impulsivo que causa a queda logo depois.' },
              { desc: 'A small rowboat tipping over as two animals fall into the river', options: ['The boat is capsizing.', 'The boat is sinking slowly at the dock.', 'The boat is being repaired on the grass.'], answer: 0, feedback: '"Capsizing" = virando de cabeça pra baixo, perdendo o equilíbrio completamente na água — exatamente o que acontece com o barco quando Mole erra a remada e os dois caem no rio.' },
              { desc: 'A water rat firmly holding a soaked, exhausted mole by the neck and swimming him to shore', options: ['He is rescuing his friend.', 'He is racing his friend.', 'He is teaching his friend to fish.'], answer: 0, feedback: '"Rescuing" = resgatando — mesmo rindo da situação, Rat age rápido pra tirar Mole do rio, segurando-o firme pelo pescoço até a margem.' },
            ],
            // ── FASE 2 JOGO 3 — Reação Rápida (Flash) ──
            flashTerms: [
              { id: 0, type: "Phrasal Verb", term: "set off", context: "Before they set off, Rat disappears for a moment and comes back staggering under a fat, wicker luncheon-basket.", meaning: "Iniciar uma jornada ou pegar a estrada.", wrong: "Desligar algo", wrong2: "Adiar um compromisso", wrong3: "Cancelar uma viagem", particleLogic: "Set (posicionar) + Off (descolamento): a ideia de se descolar do ponto zero pra começar um trajeto — como em \"we need to set off early to avoid traffic\" (precisamos pegar a estrada cedo pra evitar trânsito). Nativos preferem \"set off\" ou \"head out\" a um simples \"go\" quando o foco é o início da viagem." },
              { id: 1, type: "Tempo Verbal", term: "comes back", context: "Before they set off, Rat disappears for a moment and comes back staggering under a fat, wicker luncheon-basket.", meaning: "Ação pontual no presente para dar dinamismo à história.", wrong: "Passado distante", wrong2: "Futuro planejado", wrong3: "Ordem no imperativo", particleLogic: "Presente Histórico: narrar no presente faz a cena parecer que está acontecendo ao vivo — é o tempo verbal padrão de piadas, fofocas e resumos de filme, pra dar ritmo rápido à história." },
              { id: 2, type: "Gerúndio (-ING)", term: "staggering", context: "Before they set off, Rat disappears for a moment and comes back staggering under a fat, wicker luncheon-basket.", meaning: "O estado físico simultâneo enquanto ele voltava (cambaleando).", wrong: "Ação futura", wrong2: "Verbo no infinitivo", wrong3: "Substantivo comum", particleLogic: "-ING sem verbo auxiliar descreve o modo de ação: a postura física de quem caminha (aqui, cambaleando sob o peso da cesta) — funciona do mesmo jeito pra qualquer jeito de andar: walking, running, staggering." },
              { id: 3, type: "Gerúndio (-ING)", term: "wriggling", context: "\"What's inside it?\" asks Mole, wriggling with curiosity.", meaning: "A toupeira se mexendo/contorcendo de curiosidade.", wrong: "Parada total", wrong2: "Um substantivo, não verbo", wrong3: "Ação já concluída", particleLogic: "-ING como expressão corporal instantânea: transmite a imagem visual da agitação física de quem não para quieto — a mesma ideia de \"the baby was wriggling in her arms\" (o bebê se contorcia nos braços dela), perfeita pra inquietude de curiosidade ou ansiedade." },
              { id: 4, type: "Phrasal Verb", term: "rattles off", context: "\"There's cold chicken inside it,\" replies the Rat, and rattles off a list so long... that Mole begs him to stop.", meaning: "Recitar ou falar uma lista gigante de cabeça rapidamente.", wrong: "Escrever devagar", wrong2: "Ler em voz alta pausadamente", wrong3: "Esquecer completamente", particleLogic: "\"Rattle\" é o som de algo chacoalhando; \"rattle off\" é soltar uma sequência de palavras sem gaguejar — nosso \"desembuchar\" ou \"falar de cor e salteado\" numa velocidade recorde." },
              { id: 5, type: "Tempo Verbal / Reclamação", term: "are always telling", context: "Rat just shrugs; the other animals, he says, are always telling him he's a mean beast who cuts it very fine.", meaning: "Uma reclamação sobre um hábito irritante e repetitivo.", wrong: "Um fato único", wrong2: "Uma promessa futura", wrong3: "Um pedido educado", particleLogic: "Present Continuous + ALWAYS é reclamação: colocar \"always\" no meio da ação contínua muda o tom pra bronca — \"he tells me\" é neutro, mas \"he is ALWAYS telling me\" já é queixa de algo repetitivo e chato." },
              { id: 6, type: "Expressão Idiomática", term: "cuts it very fine", context: "Rat just shrugs; the other animals, he says, are always telling him he's a mean beast who cuts it very fine.", meaning: "Fazer algo no limite exato do tempo ou dos recursos.", wrong: "Ter muito dinheiro sobrando", wrong2: "Cortar algo com precisão cirúrgica", wrong3: "Fazer economia no longo prazo", particleLogic: "Metáfora de corte cirúrgico: operar tão perto da margem de erro que quase não sobra tempo ou espaço — equivalente a \"cutting it close\", pra quando algo fica no fio da navalha." },
              { id: 7, type: "Phrasal Verb", term: "messing about", context: "\"There is nothing... as simply messing about in boats,\" he says dreamily, and he's so lost in the thought that he doesn't notice the boat is about to hit the bank until Mole shouts a warning.", meaning: "Ficar de bobeira / curtir o tempo sem compromisso.", wrong: "Trabalhar pesado", wrong2: "Organizar tudo com cuidado", wrong3: "Discutir com alguém", particleLogic: "\"Messing about/around\" é a vadiagem boa: passar o tempo relaxando sem objetivo produtivo — parecido com \"chilling\" ou \"hanging out\", mas com foco em fazer besteirinhas de boa." },
              { id: 8, type: "Dinâmica Temporal", term: "is about to hit", context: "\"There is nothing... as simply messing about in boats,\" he says dreamily, and he's so lost in the thought that he doesn't notice the boat is about to hit the bank until Mole shouts a warning.", meaning: "O barco está prestes a bater na margem nos próximos segundos.", wrong: "Já bateu há horas", wrong2: "Bate regularmente todo dia", wrong3: "Nunca vai bater", particleLogic: "BE ABOUT TO marca que algo está prestes a acontecer em instantes — o gatilho direto pra avisos de iminência, tipo \"hurry up, the movie is about to start!\" (rápido, o filme já vai começar)." },
              { id: 9, type: "Gerúndio (-ING)", term: "laughing", context: "It's too late: Rat tips backward with his heels in the air, laughing the whole time.", meaning: "Ação simultânea: ele caía e ria ao mesmo tempo.", wrong: "Ele chorou antes de cair", wrong2: "Ele riu depois de se levantar", wrong3: "Uma ação que ele evitou fazer", particleLogic: "-ING conectando ações simultâneas: uma ação principal (cair) acontecendo acompanhada de outra em paralelo (rindo) — a estrutura é [ação principal] + [verbo-ING], como em \"he fell down laughing\"." },
              { id: 10, type: "Phrasal Verb", term: "laying out", context: "Mole insists on unpacking everything himself, laying out the tablecloth while Rat stretches out on the grass.", meaning: "Estender ou arrumar a toalha aberta na grama.", wrong: "Dobrar e guardar", wrong2: "Jogar fora", wrong3: "Comprar uma nova", particleLogic: "Lay (deitar/posicionar plano) + Out (pra fora): o ato de espalhar ou estender algo sobre uma superfície — serve tanto pra estender uma toalha na grama quanto pra apresentar um plano (\"lay out the plan\")." },
              { id: 11, type: "Regra de Preposição (-ING)", term: "insists on unpacking", context: "Mole insists on unpacking everything himself, laying out the tablecloth while Rat stretches out on the grass.", meaning: "Porque após a preposição ON, o verbo exige obrigatoriamente -ING.", wrong: "Erro gramatical", wrong2: "Regra válida só com verbos irregulares", wrong3: "Depende do sotaque do falante", particleLogic: "Regra universal: depois de preposição (on, in, for, about, after, before, by), o verbo tem que vir com -ING — nunca \"insists on unpack\" ou \"thank you for come\". Encaixou preposição, encaixa o -ING." },
              { id: 12, type: "Phrasal Verb", term: "stretches out", context: "Mole insists on unpacking everything himself, laying out the tablecloth while Rat stretches out on the grass.", meaning: "Deitar-se e espichar o corpo confortavelmente no chão.", wrong: "Ficar em pé", wrong2: "Correr rapidamente", wrong3: "Encolher-se de frio", particleLogic: "Stretch (esticar) + Out (longitudinalmente): espichar braços e pernas pra relaxar por completo — a sensação de descompressão física depois de um dia cansativo." },
              { id: 13, type: "Phrasal Verb", term: "gives away", context: "Halfway through the meal, a streak of bubbles on the water gives away a visitor: the Otter surfaces, already eyeing the food.", meaning: "Revelar ou entregar a presença de alguém antes da hora.", wrong: "Esconder", wrong2: "Comprar algo caro", wrong3: "Consertar um objeto quebrado", particleLogic: "\"Give away\" é entregar o jogo — denunciar um disfarce ou dar spoiler de algo secreto, como em \"his nervous smile gave him away\" (o sorriso nervoso o entregou)." },
              { id: 14, type: "Tempo Verbal Passado", term: "didn't invite", context: "\"Why didn't you invite me?\"", meaning: "Questionar uma ação que deixou de ser feita no passado.", wrong: "Fazer um convite agora", wrong2: "Um convite que ainda vai acontecer", wrong3: "Uma recusa educada", particleLogic: "DIDN'T + verbo base: o auxiliar do passado já carrega todo o tempo verbal, então o verbo principal fica neutro — nunca \"didn't invited\", o \"didn't\" já fez esse trabalho sozinho." },
              { id: 15, type: "Phrasal Verb", term: "pokes out", context: "A little later, a striped head pokes out from a hedge — old Badger, come to see who's about.", meaning: "Botar a cabeça ou projetar-se ligeiramente para fora.", wrong: "Entrar na toca", wrong2: "Ficar completamente escondido", wrong3: "Correr em disparada", particleLogic: "Poke (cutucar/empurrar a ponta) + Out: projetar a cabeça ou a ponta de algo pra fora de um esconderijo — equivalente a \"peek out\", dar uma espiadinha." },
              { id: 16, type: "Phrasal Verb", term: "turns around", context: "But the moment he spots company, he grunts, turns around, and vanishes without another word.", meaning: "Dar meia-volta e mudar de direção.", wrong: "Sentar-se", wrong2: "Continuar reto sem desviar", wrong3: "Parar completamente", particleLogic: "Turn (virar) + Around (em volta): fazer um giro de 180° e ir na direção contrária — também usado de forma figurada pra \"virar o jogo\" de um projeto ou empresa (turn the business around)." },
              { id: 17, type: "Preposição + Palavra", term: "without another word", context: "But the moment he spots company, he grunts, turns around, and vanishes without another word.", meaning: "Em silêncio absoluto, sem falar mais nada.", wrong: "Gritando muito", wrong2: "Repetindo a mesma frase", wrong3: "Fazendo várias perguntas", particleLogic: "\"Without\" + substantivo indica ausência total de algo — aqui, de qualquer comentário ou resposta falada; uma forma elegante de descrever alguém que se retira em silêncio absoluto." },
              { id: 18, type: "Repetição de Ação", term: "keeps changing", context: "They spend the rest of the meal gossiping about Toad, who keeps changing hobbies and is currently obsessed with a brand-new rowing boat.", meaning: "Continuar fazendo algo repetidamente sem parar.", wrong: "Mudar uma única vez", wrong2: "Nunca ter mudado", wrong3: "Prometer mudar no futuro", particleLogic: "KEEP + verbo-ING marca ação contínua e insistentemente repetitiva — \"why do you keep changing your mind?\" (por que você fica mudando de ideia?). Pra incentivar alguém a continuar, é só usar \"keep going!\"." },
            ],
            // ── FASE 2 JOGO 4 — Conectores ──
            connectorTerms: [
              { id: 0, before: "", blank: "Before", after: "they set off, Rat disappears for a moment and comes back staggering under a fat, wicker luncheon-basket.", distractors: ["Because", "Unless", "Whereas"], hint: "Indica ordem temporal: uma ação acontece antes da outra.", translation: "Antes de partirem, o Rato desaparece por um momento e volta cambaleando sob uma gorda cesta de piquenique de vime.", logic: "<b>BEFORE (Antes que / Antes de):</b><br>• <b>Início da frase:</b> exige vírgula pra separar as orações (\"Before they set off, Rat disappears...\").<br>• <b>Meio da frase:</b> \"Rat disappears before they set off.\" (dispensa vírgula).<br>• <b>Sentido:</b> mantém o sentido idêntico de anterioridade temporal em qualquer posição.", exampleEn: "Início: Before they set off... | Meio: Rat disappears before they set off.", examplePt: "O sentido permanece exatamente o mesmo, alterando apenas a ordem de leitura." },
              { id: 1, before: "...replies the Rat,", blank: "and", after: "rattles off a list so long that Mole begs him to stop.", distractors: ["but", "until", "although"], hint: "Qual conjunção serve pra SOMAR ou ADICIONAR uma nova ação?", translation: "...responde o Rato, e desfia uma lista tão longa que a Toupeira lhe pede para parar.", logic: "<b>AND (E / Adição):</b><br>• <b>Meio da frase:</b> conecta duas ações consecutivas do mesmo sujeito.<br>• <b>Início da frase:</b> usado narrativamente pra dar sequência fluida (\"And he rattles off...\").<br>• <b>Sentido:</b> adiciona informações sem mudar o significado original.", exampleEn: "Meio: ...replies the Rat, and rattles off... | Início: And Rat rattles off a list...", examplePt: "Mantém a ideia aditiva em todas as posições." },
              { id: 2, before: "Rat rattles off a list", blank: "so", after: "long — cold ham, cold beef — that Mole begs him to stop.", distractors: ["but", "while", "unless"], hint: "Usado com \"that\" pra indicar INTENSIDADE e CONSEQUÊNCIA (tão... que).", translation: "O Rato desfia uma lista tão longa... que a Toupeira implora pra ele parar.", logic: "<b>SO... THAT (Tão... Que):</b><br>• <b>Meio da frase:</b> funciona como intensificador antes do adjetivo (\"so long that...\").<br>• <b>Início:</b> pode ser invertido em estruturas formais (\"So long was the list that...\").<br>• <b>Sentido:</b> expressa causa e consequência contínua.", exampleEn: "Meio: ...a list so long that Mole begs him to stop.", examplePt: "Indica intensidade levando a um resultado." },
              { id: 3, before: "", blank: "As", after: "they drift along the river, Rat can't stop praising the simple pleasure of boats.", distractors: ["Unless", "Until", "Whereas"], hint: "Significa \"Enquanto\" ou \"À medida que\" (simultaneidade temporal).", translation: "À medida que/Enquanto eles flutuam pelo rio, o Rato não consegue parar de elogiar o simples prazer dos barcos.", logic: "<b>AS (Enquanto / À medida que):</b><br>• <b>Início da frase:</b> conecta duas ações simultâneas, exigindo vírgula (\"As they drift..., Rat praises...\").<br>• <b>Meio da frase:</b> \"Rat praises boats as they drift along the river.\" (dispensa vírgula).<br>• <b>Sentido:</b> o valor temporal de simultaneidade fica mantido.", exampleEn: "Início: As they drift along... | Meio: Rat praises boats as they drift...", examplePt: "Posicionar no início ou no meio não altera o sentido de tempo." },
              { id: 4, before: "...he doesn't notice the boat is about to hit the bank", blank: "until", after: "Mole shouts a warning.", distractors: ["although", "because", "so that"], hint: "Marca o limite temporal (até o momento exato em que algo ocorre).", translation: "...ele não percebe que o barco está prestes a bater na margem até que a Toupeira grite um aviso.", logic: "<b>UNTIL (Até que):</b><br>• <b>Meio da frase:</b> posição natural pra marcar o limite da ação principal.<br>• <b>Início da frase:</b> \"Until Mole shouts a warning, Rat doesn't notice...\" (exige vírgula).<br>• <b>Sentido:</b> o sentido temporal de ponto limite é idêntico em ambas as formas.", exampleEn: "Meio: ...hit the bank until Mole shouts. | Início: Until Mole shouts, he doesn't notice.", examplePt: "A mudança de posição apenas exige adequação de pontuação." },
              { id: 5, before: "...laying out the tablecloth and every mysterious package", blank: "while", after: "Rat stretches out on the grass.", distractors: ["because", "unless", "therefore"], hint: "Indica simultaneidade: duas coisas acontecendo ao mesmo tempo.", translation: "...estendendo a toalha e cada pacote misterioso enquanto o Rato se estica na grama.", logic: "<b>WHILE (Enquanto):</b><br>• <b>Meio da frase:</b> une duas ações paralelas de sujeitos diferentes.<br>• <b>Início da frase:</b> \"While Rat stretches out on the grass, Mole lays out...\" (exige vírgula).<br>• <b>Sentido:</b> mantém perfeitamente a noção de duas ações acontecendo ao mesmo tempo.", exampleEn: "Meio: ...package while Rat stretches. | Início: While Rat stretches, Mole lays out...", examplePt: "Mesmo sentido exato em ambas as posições." },
              { id: 6, before: "Old Badger comes to see who's about.", blank: "But", after: "the moment he spots company, he grunts \"H'm! Company,\" turns around, and vanishes.", distractors: ["Because", "So that", "Until"], hint: "Conjunção adversativa que cria uma quebra de expectativa ou contraste.", translation: "O velho Texugo vem ver quem está por perto. Mas no momento em que avista companhia, ele resmunga e desaparece.", logic: "<b>BUT (Mas / Porém):</b><br>• <b>Início de frase narrativa:</b> dá tom dramático à virada de atitude do personagem.<br>• <b>Meio da frase:</b> \"Badger comes to see, but he turns around and vanishes.\" (separa com vírgula).<br>• <b>Sentido:</b> o contraste adverso é preservado integralmente.", exampleEn: "Início: But the moment he spots... | Meio: He came to see, but vanished.", examplePt: "Usado no início pra impacto estilístico ou no meio pra ligar orações." },
              { id: 7, before: "They spend the rest of the meal gossiping about Toad,", blank: "who", after: "keeps changing hobbies and is currently obsessed with a brand-new rowing boat.", distractors: ["until", "whereas", "as"], hint: "Conector relativo usado exclusivamente pra se referir a PESSOAS/PERSONAGENS.", translation: "Eles passam o resto da refeição fofocando sobre o Sapo, que vive mudando de hobbies e atualmente está obcecado por um barco novo.", logic: "<b>WHO (Que / O qual):</b><br>• <b>Meio da frase (Relativo):</b> liga o sujeito (\"Toad\") à explicação de suas ações.<br>• <b>Início da frase (Interrogativo):</b> \"Who keeps changing hobbies?\"<br>• <b>Sentido:</b> como conector explicativo, adiciona características do personagem diretamente.", exampleEn: "Meio: ...about Toad, who keeps changing... | Início: Who is Toad?", examplePt: "No meio da frase descritiva conecta o nome à sua ação." },
            ],
          },
        },
        'test-day-mixup': {
          phase1: {
            textPart1: `Jamie stares at the test sheet, and the words seem to blur together no matter how hard she squints at them. She'd meant to study all weekend, but between soccer practice and her sister's birthday party, the chapter on fractions never got opened. Two rows over, Mrs. Alden paces slowly between the desks, her heels clicking softly against the tile floor.

Jamie's hand drifts toward her pencil case, where a tiny slip of paper is folded between two erasers — a list of formulas she scribbled the night before, just in case. She tells herself it's only a backup, that she probably won't even need it. But when question six stumps her completely, her fingers find the paper before her brain has time to stop them.`,
            image: 'Images/WORLDS/Scene/PrincipalsOffice.webp',
            imageDesc: 'A student sitting outside a school office door, waiting nervously on a wooden bench in a quiet hallway',
            textPart2: `Mrs. Alden's hand appears on the corner of Jamie's desk before she can hide the paper. She doesn't say anything at first — she doesn't have to. She just holds out her palm and waits, while the rest of the class pretends not to notice. Jamie's face goes hot as she unfolds the note and hands it over.

By the time the bell rings, Jamie is already sitting outside a door with a small brass plaque that reads VICE PRINCIPAL — MR. DAVENPORT. She's never been inside this office before, and the quiet hallway suddenly feels much longer than usual. When the door finally opens, Mr. Davenport waves her in and gestures toward the chair across from a mountain of files stacked on his desk.`,
            glossary: [
              { term: 'Two rows over', explain: '"Row" = fileira (de carteiras). "Two rows over" = duas fileiras à frente/ao lado — indica posição relativa dentro da sala de aula.' },
              { term: 'blur together', explain: '"Blur" = ficar embaçado/borrado. "Blur together" = as palavras se misturam visualmente, ficando impossível distinguir uma da outra — descreve a dificuldade de concentração de Jamie.' },
              { term: 'squints at them', explain: '"Squint" = franzir os olhos, apertar a vista pra tentar enxergar melhor algo difícil de ler.' },
              { term: "She'd meant to", explain: 'Contração de "She had meant to" = ela tinha a intenção de (fazer algo, mas acabou não fazendo) — indica um plano que não se concretizou.' },
              { term: 'paces slowly', explain: '"Pace" = andar de um lado pro outro em ritmo constante, geralmente por tensão ou vigilância — descreve a professora circulando pela sala.' },
              { term: 'clicking softly', explain: '"Click" = som seco e curto, como o de saltos batendo no chão. "Softly" = suavemente, reforçando que o som é discreto mas perceptível.' },
              { term: 'drifts toward', explain: '"Drift" = mover-se devagar e quase sem querer, sem decisão firme — a mão de Jamie vai em direção ao estojo quase no automático.' },
              { term: 'slip of paper', explain: '"Slip" = tira ou pedaço pequeno e fino de algo. "A slip of paper" = um pedacinho de papel — tamanho reduzido, fácil de esconder.' },
              { term: 'scribbled', explain: '"Scribble" = rabiscar, escrever rápido e sem capricho — sugere que Jamie fez a lista às pressas, sem cuidado.' },
              { term: 'just in case', explain: 'Expressão idiomática = "só por precaução", "para o caso de precisar" — muito usada no dia a dia em inglês.' },
              { term: 'stumps her', explain: '"Stump" (verbo) = deixar alguém sem resposta, "travar" o raciocínio de alguém completamente diante de uma pergunta difícil.' },
              { term: 'holds out her palm', explain: '"Hold out" = estender algo à frente do corpo. "Palm" = palma da mão. Juntos, descrevem o gesto de pedir algo em silêncio, sem precisar falar.' },
              { term: 'pretends not to notice', explain: '"Pretend" = fingir. A expressão descreve a turma toda fingindo que não está prestando atenção na cena, por educação ou desconforto.' },
              { term: 'goes hot', explain: '"Her face goes hot" é expressão idiomática pra descrever o rosto esquentando de vergonha ou constrangimento — equivalente a "ficar vermelho(a)".' },
              { term: 'unfolds', explain: '"Unfold" = desdobrar algo que estava dobrado — o oposto de "fold" (dobrar).' },
              { term: 'hands it over', explain: '"Hand over" = entregar algo, geralmente de forma relutante ou forçada — diferente de um simples "give".' },
              { term: 'By the time', explain: 'Conjunção temporal = "até quando", "quando finalmente" — marca que uma ação já havia acontecido no momento em que outra ocorre.' },
              { term: 'brass plaque', explain: '"Brass" = latão (metal dourado usado em placas e maçanetas). "Plaque" = placa fixada numa parede ou porta, geralmente com um nome ou título.' },
              { term: 'never been inside', explain: '"Have never been inside" = nunca ter estado dentro de um lugar — presente perfeito indicando experiência (ou falta dela) até o momento atual.' },
              { term: 'much longer than usual', explain: '"Much" intensifica a comparação (bem mais). "Longer than usual" = mais longo/comprido do que o normal — descreve a sensação de o corredor parecer maior por causa da ansiedade.' },
              { term: 'gestures toward', explain: '"Gesture" (verbo) = fazer um gesto indicando algo ou alguém, sem precisar de palavras.' },
              { term: 'mountain of files', explain: 'Expressão exagerada (hipérbole) = "uma pilha enorme de arquivos/papéis" — usada pra enfatizar o tamanho da bagunça na mesa.' },
            ],
            blitzData: [
              {
                id: 'blur-together',
                sentence: 'Jamie stares at the test sheet, and the words seem to <span class="target-highlight">blur together</span> no matter how hard she squints.',
                options: [
                  {
                    text: 'Ficar Embaçado, Difícil de Distinguir',
                    icon: '🌫️',
                    correct: true,
                    whyWrong: ''
                  },
                  {
                    text: 'Sumir Completamente da Página',
                    icon: '💨',
                    correct: false,
                    whyWrong: '"Blur" é sobre ficar embaçado/indistinto, não sobre desaparecer. As palavras continuam lá, só ficam difíceis de ler.'
                  },
                  {
                    text: 'Ficar Mais Coloridas',
                    icon: '🌈',
                    correct: false,
                    whyWrong: '"Blur" não tem relação com cor — é sobre nitidez visual, quando os contornos se misturam uns nos outros.'
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Blur</strong> = borrão, embaçamento (substantivo) ou "ficar embaçado/misturar-se" (verbo).',
                  combined: '<strong>Blur together</strong>: quando duas ou mais coisas se misturam visualmente até ficarem indistinguíveis uma da outra.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> Pense numa foto tirada com a câmera tremendo — os detalhes "blur together" (se misturam) e você não consegue mais separar as formas.',
                contextAnalysis: 'Jamie está tão nervosa e despreparada pra prova que literalmente não consegue focar visualmente no texto — um sintoma físico da ansiedade antes da avaliação.',
                examples: [
                  { en: 'After hours of studying, all the dates and names started to blur together in his mind.', pt: 'Depois de horas estudando, todas as datas e nomes começaram a se misturar na cabeça dele.' },
                  { en: 'The city lights blurred together as the train picked up speed.', pt: 'As luzes da cidade se misturaram enquanto o trem ganhava velocidade.' }
                ]
              },
              {
                id: 'stumps-her',
                sentence: 'But when question six <span class="target-highlight">stumps her</span> completely, her fingers find the paper before her brain has time to stop them.',
                options: [
                  {
                    text: 'Deixa Ela Sem Resposta, Trava o Raciocínio',
                    icon: '🤷',
                    correct: true,
                    whyWrong: ''
                  },
                  {
                    text: 'Deixa Ela com Raiva',
                    icon: '😠',
                    correct: false,
                    whyWrong: '"Stump" não é sobre raiva — é sobre não conseguir encontrar a resposta, ficar travado(a) diante de uma pergunta difícil.'
                  },
                  {
                    text: 'Machuca o Pé Dela',
                    icon: '🦶',
                    correct: false,
                    whyWrong: 'Como verbo, "stump" não tem relação com pés. Esse sentido (toco de árvore) é só quando "stump" é substantivo.'
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Stump</strong> (verbo) = confundir, deixar sem saída, "emperrar" o raciocínio de alguém diante de algo difícil.',
                  combined: '<strong>Stumps her</strong>: a questão a deixa completamente sem resposta, incapaz de continuar.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> Imagine tropeçar num "stump" (toco de árvore) no meio do caminho — de repente você trava e não consegue seguir em frente. É exatamente essa sensação de travar diante da pergunta.',
                contextAnalysis: 'É o momento decisivo da cena: sem saber a resposta, Jamie cede à tentação de usar o bilhete escondido — a pergunta que "trava" o raciocínio dela é o gatilho de toda a situação.',
                examples: [
                  { en: 'The interview question about failure completely stumped him.', pt: 'A pergunta da entrevista sobre fracasso o deixou completamente sem resposta.' },
                  { en: 'Even the teacher was stumped by the student\'s question.', pt: 'Até a professora ficou sem resposta com a pergunta do aluno.' }
                ]
              },
              {
                id: 'holds-out-palm',
                sentence: 'She just <span class="target-highlight">holds out her palm</span> and waits, while the rest of the class pretends not to notice.',
                options: [
                  {
                    text: 'Estende a Mão Aberta, Pedindo Algo',
                    icon: '🤲',
                    correct: true,
                    whyWrong: ''
                  },
                  {
                    text: 'Bate Palmas',
                    icon: '👏',
                    correct: false,
                    whyWrong: '"Palm" sozinho é a palma da mão, não tem relação com bater palmas ("clap"). Aqui o gesto é de esperar algo ser colocado na mão.'
                  },
                  {
                    text: 'Aponta o Dedo em Acusação',
                    icon: '👉',
                    correct: false,
                    whyWrong: 'Apontar seria "point". "Hold out her palm" descreve a mão aberta e estendida, esperando, não um dedo apontando.'
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Hold out</strong> = estender algo à frente do corpo | <strong>Palm</strong> = palma da mão.',
                  combined: '<strong>Holds out her palm</strong>: o gesto silencioso de estender a mão aberta esperando que algo seja entregue nela.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> É o gesto universal de "me dá isso aqui" sem precisar falar — a mão vira uma bandeja esperando o objeto.',
                contextAnalysis: 'Mrs. Alden não precisa dizer nada: o gesto de estender a palma da mão já comunica toda a autoridade da situação, e o silêncio constrangedor da turma reforça a tensão.',
                examples: [
                  { en: 'The security guard held out his palm, asking for my ticket.', pt: 'O segurança estendeu a mão, pedindo meu ingresso.' },
                  { en: 'She held out her palm and the coin dropped into it.', pt: 'Ela estendeu a palma da mão e a moeda caiu nela.' }
                ]
              },
              {
                id: 'goes-hot',
                sentence: 'Jamie\'s face <span class="target-highlight">goes hot</span> as she unfolds the note and hands it over.',
                options: [
                  {
                    text: 'Fica Vermelho(a) de Vergonha',
                    icon: '😳',
                    correct: true,
                    whyWrong: ''
                  },
                  {
                    text: 'Fica com Febre',
                    icon: '🤒',
                    correct: false,
                    whyWrong: '"Goes hot" aqui é uma expressão idiomática de vergonha/constrangimento, não um sintoma médico literal.'
                  },
                  {
                    text: 'Fica Bronzeada de Sol',
                    icon: '☀️',
                    correct: false,
                    whyWrong: 'Não há nenhuma referência a exposição ao sol na cena — o "hot" aqui é sobre a sensação repentina de calor no rosto por vergonha.'
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Go</strong> + adjetivo = "ficar" (mudança de estado) | <strong>Hot</strong> = quente.',
                  combined: '<strong>Her face goes hot</strong>: expressão idiomática comum em inglês pra descrever o rosto esquentando repentinamente por vergonha ou constrangimento.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> Em português a gente diz "ficar vermelho(a)"; em inglês, o foco é na sensação de calor no rosto: "face goes hot".',
                contextAnalysis: 'O corpo de Jamie reage antes mesmo dela processar o que está acontecendo — o calor no rosto é o primeiro sinal físico do constrangimento de ser flagrada.',
                examples: [
                  { en: 'His face went hot when he realized everyone was staring at him.', pt: 'O rosto dele ficou quente quando ele percebeu que todos estavam olhando pra ele.' },
                  { en: 'My face goes hot every time I have to speak in public.', pt: 'Meu rosto esquenta toda vez que eu preciso falar em público.' }
                ]
              },
              {
                id: 'mountain-of-files',
                sentence: 'Mr. Davenport waves her in and gestures toward the chair across from a <span class="target-highlight">mountain of files</span> stacked on his desk.',
                options: [
                  {
                    text: 'Uma Pilha Enorme de Papéis/Arquivos',
                    icon: '🗂️',
                    correct: true,
                    whyWrong: ''
                  },
                  {
                    text: 'Uma Cordilheira de Verdade',
                    icon: '🏔️',
                    correct: false,
                    whyWrong: '"Mountain" aqui é usado de forma figurada (hipérbole) pra exagerar o tamanho da pilha de papéis — não é uma montanha literal.'
                  },
                  {
                    text: 'Uma Pasta Vazia',
                    icon: '📁',
                    correct: false,
                    whyWrong: 'O sentido é exatamente o oposto: "mountain of files" indica uma quantidade grande e desorganizada, não algo vazio.'
                  }
                ],
                linguisticBreakdown: {
                  isolated: '<strong>Mountain</strong> = montanha (aqui, usado de forma exagerada/figurada) | <strong>Files</strong> = arquivos, pastas, documentos.',
                  combined: '<strong>A mountain of files</strong>: expressão hiperbólica pra descrever uma quantidade visualmente enorme de papéis empilhados.'
                },
                memoryHook: '💡 <strong>Para fixar na mente:</strong> "A mountain of..." é um padrão comum em inglês pra exagerar quantidade — "a mountain of work", "a mountain of laundry", "a mountain of files".',
                contextAnalysis: 'A imagem da mesa lotada de arquivos reforça o peso burocrático e a seriedade do ambiente da sala do vice-diretor, em contraste com o nervosismo de Jamie.',
                examples: [
                  { en: 'She came back from vacation to a mountain of emails.', pt: 'Ela voltou das férias com uma pilha enorme de e-mails.' },
                  { en: 'There\'s a mountain of laundry waiting for me at home.', pt: 'Tem uma pilha enorme de roupa suja me esperando em casa.' }
                ]
              }
            ],
            srScenes: [
              {
                before: "Jamie's hand drifts toward her pencil case, where a tiny slip of paper is folded between two erasers, while two rows over, Mrs. Alden ",
                placeholder: '_______',
                after: ' between the desks, her heels clicking softly against the tile floor.',
                options: [
                  { word: 'paces slowly', correct: true },
                  {
                    word: 'runs quickly',
                    correct: false,
                    whyWrong: '"Run" implica pressa e velocidade — o contexto pede alguém andando devagar e repetidamente de um lado pro outro, o típico "vigiar a sala" durante uma prova, não uma corrida.',
                  },
                  {
                    word: 'sits quietly',
                    correct: false,
                    whyWrong: '"Sits" contradiz a cena: a professora está em movimento entre as carteiras — é justamente o som dos passos se aproximando que deixa Jamie tensa, não alguém sentada e parada.',
                  },
                ],
                meaningType: {
                  isMultiple: false,
                  title: '📍 Sentido único',
                  baseDescription: '"Pace" descreve o ato de andar de um lado pro outro em ritmo constante, geralmente por tensão, impaciência ou vigilância.',
                  formDescription: 'Aqui aparece no Presente Simples ("paces"), retratando uma ação habitual/repetida da professora durante a prova — não um evento único.',
                },
                image: null,
                breakdown: {
                  analysis: '"Pace" não é só "andar" (walk) — carrega a ideia de um trajeto repetido, de um lado pro outro, como alguém que não consegue ficar parado. É o verbo certo pra descrever uma professora circulando entre as fileiras enquanto observa os alunos durante uma avaliação.',
                  examples: [
                    { tag: 'Ansiedade', eng: 'He paced back and forth in the waiting room.', pt: 'Ele andava de um lado pro outro na sala de espera.' },
                    { tag: 'Vigilância', eng: 'The guard paces the same hallway every night.', pt: 'O segurança percorre o mesmo corredor todas as noites.' },
                  ],
                },
                mindTrap: 'Muita gente tenta traduzir "pace" direto como "andar" (walk) e perde a nuance de repetição/tensão. "Walk" é neutro; "pace" sempre sugere inquietação ou vigilância por trás do movimento.',
              },
              {
                before: "Jamie's hand ",
                placeholder: '_______',
                after: ' her pencil case, where a tiny slip of paper is folded between two erasers — a list of formulas she scribbled the night before, just in case.',
                options: [
                  { word: 'drifts toward', correct: true },
                  {
                    word: 'jumps into',
                    correct: false,
                    whyWrong: '"Jump" sugere um movimento brusco e decidido — o oposto do que a frase quer comunicar: a mão de Jamie se move quase sem ela perceber, devagar e sem decisão firme.',
                  },
                  {
                    word: 'stays away from',
                    correct: false,
                    whyWrong: 'Isso inverteria completamente o sentido da cena — a mão está se aproximando do estojo (onde está o bilhete), não se afastando dele.',
                  },
                ],
                meaningType: {
                  isMultiple: false,
                  title: '📍 Sentido único',
                  baseDescription: '"Drift" descreve um movimento lento e quase involuntário, sem uma decisão firme por trás — como flutuar sem rumo definido.',
                  formDescription: 'Combinado com "toward" (em direção a), forma o phrasal verb "drift toward" = ir se aproximando de algo devagar, quase no automático.',
                },
                image: null,
                breakdown: {
                  analysis: '"Drift" é frequentemente usado com barcos e nuvens (coisas que se movem sem controle próprio) — aplicado à mão de Jamie, sugere que a decisão de pegar o bilhete não é totalmente consciente: o corpo age antes da razão intervir.',
                  examples: [
                    { tag: 'Movimento involuntário', eng: 'His eyes drifted toward the door every few minutes.', pt: 'Os olhos dele iam se voltando pra porta a cada poucos minutos.' },
                    { tag: 'Literal', eng: 'The boat drifted toward the shore.', pt: 'O barco foi flutuando em direção à margem.' },
                  ],
                },
                mindTrap: 'Não confunda com "drive toward" (dirigir em direção a) — "drift" não tem controle ativo por trás; é sobre deixar-se levar, não conduzir.',
              },
              {
                before: 'A slip of paper is folded between two erasers — a list of formulas she scribbled the night before, ',
                placeholder: '_______',
                after: '. She tells herself it\'s only a backup, that she probably won\'t even need it.',
                options: [
                  { word: 'just in case', correct: true },
                  {
                    word: 'in every case',
                    correct: false,
                    whyWrong: '"In every case" significa "em todos os casos/sempre" — não tem nada a ver com precaução. A frase original é sobre se preparar pra uma possibilidade, não sobre algo que sempre acontece.',
                  },
                  {
                    word: 'just this once',
                    correct: false,
                    whyWrong: '"Just this once" (só dessa vez) é sobre frequência/exceção, não sobre precaução. Muda completamente o motivo de Jamie ter escrito a lista.',
                  },
                ],
                meaningType: {
                  isMultiple: false,
                  title: '📍 Sentido único',
                  baseDescription: 'Expressão idiomática fixa = "só por precaução", "para o caso de precisar" — uma das expressões mais usadas no inglês do dia a dia.',
                  formDescription: 'Não tem tempo verbal próprio (é uma locução fixa), mas costuma fechar a frase, como um adendo de segurança ao que foi dito antes.',
                },
                image: null,
                breakdown: {
                  analysis: '"Just in case" é a forma mais natural em inglês de justificar uma precaução sem soar dramático. Jamie usa exatamente essa expressão pra minimizar, pra si mesma, o real motivo de ter levado a cola — como se fosse só um "seguro", não um plano.',
                  examples: [
                    { tag: 'Cotidiano', eng: "I'll bring an umbrella, just in case.", pt: 'Vou levar um guarda-chuva, só por precaução.' },
                    { tag: 'Justificativa', eng: 'She saved a copy just in case the file got lost.', pt: 'Ela salvou uma cópia só pro caso do arquivo se perder.' },
                  ],
                },
                mindTrap: 'Repare que "just in case" NÃO significa "apenas nesse caso" — é uma armadilha de tradução literal comum. O sentido real é sempre sobre se prevenir contra algo que pode ou não acontecer.',
              },
              {
                before: "She just holds out her palm and waits, while the rest of the class ",
                placeholder: '_______',
                after: '.',
                options: [
                  { word: 'pretends not to notice', correct: true },
                  {
                    word: 'starts laughing loudly',
                    correct: false,
                    whyWrong: 'Não há nada no texto sugerindo riso — pelo contrário, a cena é de constrangimento silencioso e desconfortável, não de zombaria escancarada.',
                  },
                  {
                    word: 'asks a lot of questions',
                    correct: false,
                    whyWrong: 'A turma está evitando reagir, não interrogando a situação. "Pretends not to notice" é sobre fingir indiferença, o oposto de fazer perguntas.',
                  },
                ],
                meaningType: {
                  isMultiple: false,
                  title: '📍 Sentido único',
                  baseDescription: '"Pretend" = fingir. A expressão descreve alguém agindo como se não tivesse percebido algo, geralmente por educação ou desconforto.',
                  formDescription: 'Estrutura fixa: pretend + to + infinitivo negativo ("pretend not to notice") — o "not" vai antes do "to", não depois do "pretend".',
                },
                image: null,
                breakdown: {
                  analysis: 'Essa construção ("pretend not to [verbo]") é super comum em inglês pra descrever reações sociais de desconforto — quando todo mundo percebe algo constrangedor, mas ninguém quer admitir que viu.',
                  examples: [
                    { tag: 'Constrangimento social', eng: 'Everyone pretended not to notice the awkward silence.', pt: 'Todo mundo fingiu não perceber o silêncio constrangedor.' },
                    { tag: 'Educação', eng: 'He pretended not to hear the rude comment.', pt: 'Ele fingiu não ouvir o comentário grosseiro.' },
                  ],
                },
                mindTrap: 'Cuidado com a ordem: é "pretend NOT TO notice", nunca "pretend to not notice" — o "not" sempre fica entre "pretend" e o "to".',
              },
              {
                before: 'Jamie is already sitting outside a door with a small brass plaque ',
                placeholder: '_______',
                after: ' the bell rings.',
                options: [
                  { word: 'by the time', correct: true },
                  {
                    word: 'during the time',
                    correct: false,
                    whyWrong: '"During the time" pede um período contínuo ("durante o tempo em que..."), mas a frase descreve um resultado já consumado NO MOMENTO em que o sinal toca — é isso que "by the time" marca.',
                  },
                  {
                    word: 'since the time',
                    correct: false,
                    whyWrong: '"Since" marca um ponto de partida no passado ("desde que") — mas a frase não é sobre desde quando algo começou, e sim sobre o que já tinha acontecido até um certo momento.',
                  },
                ],
                meaningType: {
                  isMultiple: false,
                  title: '📍 Sentido único',
                  baseDescription: 'Conjunção temporal = "até quando", "quando finalmente" — marca que uma ação já havia acontecido no momento em que outra ocorre.',
                  formDescription: 'Costuma vir seguida de Past Perfect ou, como aqui, de um Presente com valor de resultado já consolidado: "by the time X, Y já tinha/já estava acontecendo".',
                },
                image: null,
                breakdown: {
                  analysis: '"By the time" é uma das conjunções mais úteis pra marcar sequência de eventos no passado — ela deixa claro que o segundo evento (o sinal tocar) encontra o primeiro (Jamie já sentada esperando) já em andamento ou concluído.',
                  examples: [
                    { tag: 'Sequência de eventos', eng: 'By the time we arrived, the movie had already started.', pt: 'Quando chegamos, o filme já tinha começado.' },
                    { tag: 'Resultado consolidado', eng: "By the time she finished, it was midnight.", pt: 'Quando ela terminou, já era meia-noite.' },
                  ],
                },
                mindTrap: 'Não confunda com "until" — "until" marca um limite ("até tal momento, algo continua"), enquanto "by the time" marca um ponto em que algo já aconteceu ou estava em curso.',
              },
            ],
            // ── FASE 1 JOGO 3 — Sorter ──
            sorterTitle: 'Office Sorter',
            sorterWinTitle: 'Vocabulário Organizado!',
            sorterCategories: [
              { key: 'OBJECT', icon: '📎', label: 'OBJECT (Objetos da cena)' },
              { key: 'ACTION', icon: '⚡', label: 'ACTION (Ações & Verbos)' },
              { key: 'REACTION', icon: '😳', label: 'REACTION (Reações & Emoções)' },
              { key: 'EXPRESSION', icon: '💬', label: 'EXPRESSION (Expressões)' },
            ],
            sorterItems: [
              {
                id: 'item-1',
                en: 'slip of paper',
                pt: 'pedacinho de papel',
                category: 'OBJECT',
                context: '"A tiny slip of paper is folded between two erasers."',
              },
              {
                id: 'item-2',
                en: 'brass plaque',
                pt: 'placa de latão',
                category: 'OBJECT',
                context: '"A door with a small brass plaque."',
              },
              {
                id: 'item-3',
                en: 'unfolds',
                pt: 'desdobra',
                category: 'ACTION',
                context: '"He unfolds the tiny slip of paper without a word."',
              },
              {
                id: 'item-4',
                en: 'hands it over',
                pt: 'entrega (a contragosto)',
                category: 'ACTION',
                context: '"She hands it over, her face already burning."',
              },
              {
                id: 'item-5',
                en: 'squints at them',
                pt: 'aperta os olhos pra elas',
                category: 'REACTION',
                context: '"Jamie squints at them, but the numbers still won\'t hold still."',
              },
              {
                id: 'item-6',
                en: "she'd meant to",
                pt: 'ela tinha a intenção de',
                category: 'REACTION',
                context: '"She\'d meant to study every formula twice."',
              },
              {
                id: 'item-7',
                en: 'never been inside',
                pt: 'nunca tinha entrado',
                category: 'EXPRESSION',
                context: '"She has never been inside the principal\'s office before."',
              },
              {
                id: 'item-8',
                en: 'much longer than usual',
                pt: 'bem mais longo que o normal',
                category: 'EXPRESSION',
                context: '"The hallway seems much longer than usual."',
              },
            ],
          },
        },
      };
