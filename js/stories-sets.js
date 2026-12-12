      // ══ CI STORIES GAME ══════════════════════════════════════════════
      // Cada set foca em UMA expressão/ideia e suas variações naturais
      // ao longo de 10 fases (fácil → médio → difícil).
      // A progressão não é de vocabulário mais difícil —
      // é de EXPRESSIVIDADE: a mesma ideia em variações cada vez mais
      // naturais/sofisticadas que falantes nativos realmente usam.
      // ══════════════════════════════════════════════════════════════════

      const STORIES_SETS = [
        // ── SET 1 — WAKE UP (acordar / despertar) ──────────────────────
        {
          id: 'st-wakeup',
          word: 'Wake Up',
          subtitle: 'Como dizer "acordar" como um nativo',
          emoji: '<img src="/Images/CI STORIES GAMES/ICONwakeup.png" class="icon">',
          color: '#1d6fa4',
          description: 'Da expressão mais básica às variações mais expressivas — como nativos realmente dizem "acordar" dependendo do contexto, tom e situação.',
          blindTest: { scenario: 'Seu amigo dormiu no sofá depois de uma noite difícil. São 11h da manhã e ele ainda não levantou. Você precisa que ele te ajude a resolver um problema urgente agora.', modelResponses: ["Dude, wake up! I really need your help with something — it can't wait.", "Hey, rise and shine. Sorry, I know you're tired, but this is urgent."] },
          relatedExpressions: [
            { label: 'Get Up', setId: null },
            { label: 'Snap Out Of It', setId: null },
            { label: 'Come Around', setId: null },
          ],
          phases: [
            // ══════════════════════════════════════════════════════════════
            // FASE 1 — ESTÁGIO 1: WAKE UP & PREPOSIÇÕES (construction game)
            // Mecânica "construction": o jogador toca em palavras soltas
            // (word pool) para montar a frase correta na ordem certa,
            // dentro de uma zona de construção (construction zone).
            // Cada fase deste tipo contém várias "rounds" internas —
            // um mini-currículo de 1 tópico gramatical por rodada.
            // type: 'construction' é lido em renderStoriesPhase() para
            // desviar para renderStoriesConstructionPhase().
            // ══════════════════════════════════════════════════════════════
            {
              phase: 1,
              type: 'construction',
              difficulty: 'fácil',
              stageLabel: 'ESTÁGIO 1 • WAKE UP',
              stageTitle: 'Preposições de Tempo',
              rounds: [
                {
                  emoji: '⏰',
                  tag: '1. Hora Exata',
                  desc: 'Você acorda exatamente às 6 horas da manhã.',
                  targetMeaning: 'Eu acordo às 6 AM',
                  correctTokens: ['I', 'wake', 'up', 'at', '6', 'AM'],
                  distractors: ['on', 'in'],
                  errPT: '"Eu acordo DENTRO / EM CIMA das 6 AM"',
                  okPT: '"Eu acordo às 6 da manhã"',
                  ruleTitle: '💡 PREPOSIÇÃO DE TEMPO EXATO',
                  explErr: 'Para horas específicas do relógio, a preposição padrão em inglês é <b>AT</b>.',
                  goldTip: '🎯 Regra de Ouro: HORA EXATA DO RELÓGIO = AT',
                },
                {
                  emoji: '📅',
                  tag: '2. Dias da Semana',
                  desc: 'Sua rotina de acordar cedo acontece às segundas-feiras.',
                  targetMeaning: 'Eu acordo cedo às segundas',
                  correctTokens: ['I', 'wake', 'up', 'early', 'on', 'Mondays'],
                  distractors: ['at', 'in'],
                  errPT: '"Eu acordo cedo NO PONTO / DENTRO das segundas"',
                  okPT: '"Eu acordo cedo às segundas-feiras"',
                  ruleTitle: '💡 PREPOSIÇÃO PARA DIAS DA SEMANA',
                  explErr: 'Para dias da semana (Mondays, Tuesdays, etc.), usamos a preposição <b>ON</b>.',
                  goldTip: '🗓️ Regra de Ouro: DIAS DA SEMANA = ON',
                },
                {
                  emoji: '🌅',
                  tag: '3. Períodos do Dia',
                  desc: 'Você costuma acordar durante a manhã.',
                  targetMeaning: 'Eu acordo de manhã',
                  correctTokens: ['I', 'wake', 'up', 'in', 'the', 'morning'],
                  distractors: ['at', 'on'],
                  errPT: '"Eu acordo EM CIMA DA / NO PONTO DA manhã"',
                  okPT: '"Eu acordo de manhã"',
                  ruleTitle: '💡 PREPOSIÇÃO DE PERÍODO DO DIA',
                  explErr: "Para períodos estendidos como 'morning', 'afternoon' e 'evening', a estrutura fixa é <b>IN THE</b>.",
                  goldTip: '☀️ Regra de Ouro: PERÍODOS DO DIA = IN THE',
                },
                {
                  emoji: '😴',
                  tag: '4. Ação Concluída no Passado',
                  desc: 'Ontem você perdeu o alarme e acordou tarde.',
                  targetMeaning: 'Eu acordei tarde ontem',
                  correctTokens: ['I', 'woke', 'up', 'late', 'yesterday'],
                  distractors: ['wake', 'early'],
                  errPT: '"Eu ACORDO / ACORDA tarde ontem"',
                  okPT: '"Eu acordei tarde ontem"',
                  ruleTitle: '💡 CONJUGAÇÃO VERBAL NO PASSADO',
                  explErr: 'A palavra <i>yesterday</i> exige o verbo no passado simples: alteramos <b>wake</b> para <b>woke</b>.',
                  goldTip: '⚡ Regra de Ouro: WAKE (Hoje) → WOKE (Ontem)',
                },
                {
                  emoji: '⏰',
                  tag: '5. Passado com Hora Específica',
                  desc: 'Ontem você acordou exatamente às 7 AM.',
                  targetMeaning: 'Eu acordei às 7 AM ontem',
                  correctTokens: ['I', 'woke', 'up', 'at', '7', 'AM', 'yesterday'],
                  distractors: ['wake', 'on'],
                  errPT: '"Eu ACORDO EM CIMA DAS 7 AM ontem"',
                  okPT: '"Eu acordei às 7 AM ontem"',
                  ruleTitle: '💡 UNINDO PASSADO + HORA EXATA',
                  explErr: 'Combinamos o verbo no passado (<b>woke up</b>) com a preposição de hora exata (<b>at</b>).',
                  goldTip: '🧠 Regra de Ouro: WOKE UP + AT + HORA',
                },
              ],
            },
            // ══════════════════════════════════════════════════════════════
            // FASE 2 — ESTÁGIO 2: DESAFIO PURO (aplicação sem apoio visual)
            // Mecânica "scenario": o jogador lê um cenário + uma fala/diálogo
            // e escolhe, entre 3 frases completas, a única gramaticalmente e
            // idiomaticamente correta. Sem opções A/B/C/D genéricas — as 3
            // opções já vêm prontas com um campo `correct: true/false`.
            // type: 'scenario' é lido em renderStoriesPhase() para desviar
            // para renderStoriesScenarioPhase().
            // ══════════════════════════════════════════════════════════════
            {
              phase: 2,
              type: 'scenario',
              difficulty: 'médio',
              stageLabel: 'ESTÁGIO 2 • DESAFIO PURO',
              rounds: [
                {
                  num: 1,
                  scenario: 'Você está no hotel. Seu colega de viagem abriu os olhos às 06:00, mas ficou deitado olhando para o teto até às 07:00 sem se levantar. O guia liga perguntando se vocês já estão prontos para sair.',
                  dialogue: "Guia: 'Is he ready? Did he wake up?'",
                  options: [
                    { sentence: "He woke up at 6:00, but he hasn't gotten up yet.", correct: true },
                    { sentence: "He woke up at 6:00, but he hasn't woken up from bed yet.", correct: false },
                    { sentence: 'He got up his eyes at 6:00, but he is still sleeping.', correct: false },
                  ],
                  expl: '<b>Wake up</b> trata puramente do evento neurológico (abrir os olhos/despertar da mente). O ato físico de mover o corpo para fora da cama é rigidamente reservado para <b>get up</b>.',
                },
                {
                  num: 2,
                  scenario: 'Em uma reunião, um sócio insiste em uma estratégia ultrapassada que está fazendo a empresa perder dinheiro. Você precisa confrontá-lo para que ele enxergue a realidade atual.',
                  dialogue: "Sócio: 'If we just print more flyers, sales will double!'",
                  options: [
                    { sentence: 'You need to wake up your brain and see the numbers.', correct: false },
                    { sentence: 'You need to wake up and smell the coffee.', correct: true },
                    { sentence: 'You need to get up from this idea right now.', correct: false },
                  ],
                  expl: "<b>'Wake up and smell the coffee'</b> é a expressão nativa consagrada para confrontar alguém que está ignorando fatos óbvios e exigir que caia na real.",
                },
                {
                  num: 3,
                  scenario: 'A empresa sofreu um ataque cibernético por falta de investimento em segurança. O susto fez a diretoria mudar a postura imediatamente. Você registra isso no relatório final.',
                  dialogue: "Relatório: 'The data breach was catastrophic, but...'",
                  options: [
                    { sentence: '...it was a big warning to get us up from sleep.', correct: false },
                    { sentence: '...it made everyone wake up their eyes to security.', correct: false },
                    { sentence: '...it served as a crucial wake-up call for our IT protocols.', correct: true },
                  ],
                  expl: 'Um <b>wake-up call</b> é a estrutura exata (usada como substantivo) para descrever um evento assustador ou severo que serve como alerta definitivo para mudança.',
                },
                {
                  num: 4,
                  scenario: 'São 14h e você tomou um remédio que dá sonolência. Seus olhos estão abertos, mas seu raciocínio está lento. Um colega percebe seu olhar vago e pergunta se você está prestando atenção.',
                  dialogue: "Colega: 'Are you listening to the speaker?'",
                  options: [
                    { sentence: "I'm awake, but I haven't really woken up yet.", correct: true },
                    { sentence: "I didn't wake up my eyes completely.", correct: false },
                    { sentence: 'I am fully get up, just tired.', correct: false },
                  ],
                  expl: "Estar <b>awake</b> indica apenas o estado de não estar dormindo. Usar <i>'haven't really woken up yet'</i> descreve a falta de estado de alerta/foco mental.",
                },
                {
                  num: 5,
                  scenario: 'Às 3h da manhã, o alarme do carro do vizinho disparou e interrompeu seu sono de súbito. De manhã, um amigo pergunta por que você está com cara de cansado.',
                  dialogue: "Amigo: 'Why do you look so exhausted today?'",
                  options: [
                    { sentence: 'I woke up myself because the car alarm.', correct: false },
                    { sentence: 'The car alarm woke me up in the middle of the night.', correct: true },
                    { sentence: 'The car alarm got me up from sleep at 3 AM.', correct: false },
                  ],
                  expl: 'Na relação de causa e efeito, a estrutura correta é <b>Wake [someone] up</b>. O barulho é o sujeito ativo que provoca a interrupção do sono de outra pessoa.',
                },
              ],
            },
            // ══════════════════════════════════════════════════════════════
            // FASE 3 — ESTÁGIO 3: CHUNK BUILDER (arquitetura de raciocínio)
            // Mecânica "chunks": cada round ("desafio") tem várias "stages"
            // sequenciais; em cada stage o jogador escolhe UM chunk (bloco de
            // frase pronto) entre 2-3 opções. Os chunks escolhidos, em ordem,
            // formam a frase completa. Valida-se comparando o `correct` de
            // cada chunk escolhido (todos precisam ser true).
            // type: 'chunks' é lido em renderStoriesPhase() para desviar
            // para renderStoriesChunkPhase().
            // ══════════════════════════════════════════════════════════════
            {
              phase: 3,
              type: 'chunks',
              difficulty: 'médio/difícil',
              stageLabel: 'ESTÁGIO 3 • CHUNK BUILDER',
              rounds: [
                {
                  num: '01/04',
                  tag: 'AMIZADE & REALIDADE',
                  targetMeaning: 'Você quer dizer a um amigo que <b>finalmente percebeu que a ex-namorada dele só o estava usando por dinheiro</b>.',
                  stages: [
                    {
                      label: '1. Sujeito / Despertar Mental',
                      chunks: [
                        { text: 'He finally woke up to the fact that', correct: true },
                        { text: 'He finally opened his eyes that', correct: false },
                        { text: 'He woke up his mind because', correct: false },
                      ],
                    },
                    {
                      label: '2. Sujeito Passivo da Ação',
                      chunks: [
                        { text: 'his ex-girlfriend was just using him', correct: true },
                        { text: 'the ex-girlfriend made him used', correct: false },
                      ],
                    },
                    {
                      label: '3. Complemento Final',
                      chunks: [
                        { text: 'for his money.', correct: true },
                        { text: 'by cause of money.', correct: false },
                      ],
                    },
                  ],
                  explanation: "A estrutura <b>'wake up to the fact that...'</b> é o chunk nativo para 'cair na real sobre algo'. Traduzir 'abrir os olhos' como 'open his eyes' soa como um ato físico, não uma percepção mental.",
                },
                {
                  num: '02/04',
                  tag: 'ROTINA DOMÉSTICA',
                  scenario: 'Sua mãe contando como foi difícil a manhã: <b>tentou acordar o filho adolescente às 7h, mas ele não se mexeu da cama até o meio-dia</b>.',
                  targetMeaning: 'Monte a frase que expressa essa tentativa de despertar físico versus a recusa em se levantar.',
                  stages: [
                    {
                      label: '1. Esforço de Acordar Terceiros',
                      chunks: [
                        { text: 'I tried to wake my son up at 7 AM,', correct: true },
                        { text: "I tried to wake up my son's sleep at 7 AM,", correct: false },
                      ],
                    },
                    {
                      label: '2. Oposição de Movimento Corporal',
                      chunks: [
                        { text: "but he didn't actually get out of bed", correct: true },
                        { text: "but he didn't wake up his body", correct: false },
                      ],
                    },
                    {
                      label: '3. Limite de Tempo',
                      chunks: [
                        { text: 'until noon.', correct: true },
                        { text: 'before twelve o\'clock.', correct: false },
                      ],
                    },
                  ],
                  explanation: "Em <b>'wake [someone] up'</b>, a pessoa fica no meio da estrutura. Além disso, 'get out of bed' marca a ação física (motor), enquanto 'wake up' refere-se ao estado de consciência.",
                },
                {
                  num: '03/04',
                  tag: 'SAÚDE & MUDANÇA DE VIDA',
                  targetMeaning: 'Relate que <b>um susto com a saúde no ano passado foi o alerta definitivo que a fez mudar de hábitos</b>.',
                  stages: [
                    {
                      label: '1. O Evento Disparador',
                      chunks: [
                        { text: 'That health scare last year', correct: true },
                        { text: 'The scare of health last year', correct: false },
                      ],
                    },
                    {
                      label: '2. A Metáfora de Alerta',
                      chunks: [
                        { text: 'was a massive wake-up call', correct: true },
                        { text: 'was a big alarm to wake up', correct: false },
                      ],
                    },
                    {
                      label: '3. O Resultado Prático',
                      chunks: [
                        { text: 'to change her lifestyle.', correct: true },
                        { text: 'for she change the life.', correct: false },
                      ],
                    },
                  ],
                  explanation: "<b>'A wake-up call'</b> é usado para choques de realidade na saúde, relacionamentos e vida pessoal, dispensando traduções literais como 'alarme para acordar'.",
                },
                {
                  num: '04/04',
                  tag: 'VIAGEM & IMPREVISTOS',
                  targetMeaning: 'Explique que <b>o barulho da tempestade no hotel te acordou no meio da noite</b>.',
                  stages: [
                    {
                      label: '1. Agente Externo',
                      chunks: [
                        { text: 'The loud thunderstorm', correct: true },
                        { text: 'The noisy storm of rain', correct: false },
                      ],
                    },
                    {
                      label: '2. Ação Transitiva Direta',
                      chunks: [
                        { text: 'woke me up abruptly', correct: true },
                        { text: 'woke up myself with noise', correct: false },
                      ],
                    },
                    {
                      label: '3. Momento da Interrupção',
                      chunks: [
                        { text: 'in the middle of the night.', correct: true },
                        { text: 'at the mid night.', correct: false },
                      ],
                    },
                  ],
                  explanation: "Verbos de ação involuntária não usam pronomes reflexivos em inglês ('myself'). O barulho simplesmente faz a ação em você: <b>'[Thing] woke me up'</b>.",
                },
              ],
            },
            // ══════════════════════════════════════════════════════════════
            // FASE 4 — ESTÁGIO 4: WAKE-UP NUANCE BLITZ (quiz cronometrado)
            // Mecânica "blitz": múltipla escolha com cronômetro de 15s por
            // pergunta (barra visual regressiva). Responder mais rápido gera
            // mais pontos (score += round(timeLeft * 10)). Opções embaralhadas
            // uma vez por pergunta. Se o tempo esgota, conta como erro sem
            // pontuação (isCorrect = null → "TEMPO ESGOTADO").
            // type: 'blitz' é lido em renderStoriesPhase() para desviar
            // para renderStoriesBlitzPhase().
            // ══════════════════════════════════════════════════════════════
            {
              phase: 4,
              type: 'blitz',
              difficulty: 'difícil',
              stageLabel: 'ESTÁGIO 4 • WAKE-UP NUANCE BLITZ',
              rounds: [
                {
                  trapType: '01/07 • O ERRO DO DESPERTADOR',
                  scenario: "Como dizer nativamente: 'Meu despertador não tocou de manhã e eu acabei me atrasando'?",
                  options: [
                    { text: 'My wake-up alarm didn\'t ring this morning...', correct: false },
                    { text: "My alarm didn't go off this morning...", correct: true },
                    { text: "My alarm didn't wake up this morning...", correct: false },
                  ],
                  explanation: "Em inglês, alarmes e despertadores não <i>'tocam'</i> (ring) nem <i>'acordam'</i> (wake up). O phrasal verb padronizado para o disparo de alarmes é <b>'go off'</b>.",
                  examples: [
                    '• <b>The car alarm went off in the middle of the night.</b><br>&nbsp;&nbsp;<i>(O alarme do carro disparou no meio da noite.)</i>',
                    '• <b>Smoke detectors will go off if you burn the toast.</b><br>&nbsp;&nbsp;<i>(Detectores de fumaça vão disparar se você queimar a torrada.)</i>',
                  ],
                },
                {
                  trapType: '02/07 • POSIÇÃO DO PRONOME',
                  scenario: "Como pedir rápido para alguém: 'Por favor, me acorde às 6:00'?",
                  options: [
                    { text: 'Please, wake up me at 6:00.', correct: false },
                    { text: 'Please, wake me up at 6:00.', correct: true },
                    { text: 'Please, wake up myself at 6:00.', correct: false },
                  ],
                  explanation: "Quando o objeto do phrasal verb <i>'wake up'</i> é um pronome (<i>me, him, her, us, them</i>), ele fica <b>obrigatoriamente entre o verbo e a partícula</b>: <b>'wake me up'</b>.",
                  examples: [
                    '• <b>Don\'t wake her up, she is exhausted.</b><br>&nbsp;&nbsp;<i>(Não a acorde, ela está exausta.)</i>',
                    '• <b>Can you wake us up when we get there?</b><br>&nbsp;&nbsp;<i>(Você pode nos acordar quando chegarmos lá?)</i>',
                  ],
                },
                {
                  trapType: '03/07 • WAKE UP TO (USO FIGURADO)',
                  scenario: "A frase 'She finally woke up to the reality of the situation' significa exatamente o quê?",
                  options: [
                    { text: 'Ela finalmente caiu na real sobre a situação.', correct: true },
                    { text: 'Ela acordou assustada ao ver a situação.', correct: false },
                    { text: 'Ela acordou cedo para resolver a situação.', correct: false },
                  ],
                  explanation: "A combinação <b>'wake up to [something]'</b> é um chunk idiomático que significa <i>'cair na real'</i> ou <i>'tomar consciência de um fato'</i>.",
                  examples: [
                    '• <b>Companies need to wake up to the threat of cyberattacks.</b><br>&nbsp;&nbsp;<i>(As empresas precisam cair na real sobre a ameaça de ataques cibernéticos.)</i>',
                    "• <b>He needs to wake up to the fact that he's losing his friends.</b><br>&nbsp;&nbsp;<i>(Ele precisa tomar consciência de que está perdendo seus amigos.)</i>",
                  ],
                },
                {
                  trapType: '04/07 • DESPERTAR NEURAL VS AÇÃO FÍSICA',
                  scenario: 'Qual frase explica que você abriu os olhos às 7h, mas ficou deitado mexendo no celular e só saiu da cama às 7h30?',
                  options: [
                    { text: "I woke up at 7:00, but I didn't get up until 7:30.", correct: true },
                    { text: "I got up at 7:00, but I didn't wake up until 7:30.", correct: false },
                    { text: "I woke up at 7:00, but I stayed awake in bed until 7:30.", correct: false },
                  ],
                  explanation: "<b>'Wake up'</b> é o despertar neurológico (abrir os olhos). <b>'Get up'</b> é o movimento físico de sair do colchão.",
                  examples: [
                    '• <b>I usually wake up at 6 AM, but I get up at 6:30 AM.</b><br>&nbsp;&nbsp;<i>(Eu costumo acordar às 6h, mas me levanto às 6h30.)</i>',
                    '• <b>On Sundays, I wake up early but like to get up late.</b><br>&nbsp;&nbsp;<i>(Aos domingos, acordo cedo, mas gosto de me levantar tarde.)</i>',
                  ],
                },
                {
                  trapType: '05/07 • METÁFORA CORPORATIVA',
                  scenario: "O que significa no contexto profissional: 'The recent security breach was a wake-up call for the IT team'?",
                  options: [
                    { text: 'Foi um choque de realidade que exigiu atitude imediata.', correct: true },
                    { text: 'Foi uma ligação de emergência feita para o time de TI.', correct: false },
                    { text: 'Foi um alarme sonoro que tocou no setor de TI.', correct: false },
                  ],
                  explanation: "O termo <b>'a wake-up call'</b> refere-se a um <i>'alerta definitivo'</i> ou <i>'choque de realidade'</i> provocado por uma falha ou problema.",
                  examples: [
                    '• <b>Losing his job was the wake-up call he needed to innovate.</b><br>&nbsp;&nbsp;<i>(Perder o emprego foi o choque de realidade de que ele precisava para inovar.)</i>',
                    '• <b>The health checkup served as a wake-up call to eat better.</b><br>&nbsp;&nbsp;<i>(O check-up de saúde serviu como um alerta definitivo para comer melhor.)</i>',
                  ],
                },
                {
                  trapType: '06/07 • CAUSA EXTERNA E VOZ PASSIVA',
                  scenario: "Como relatar de forma natural: 'Fui acordado pelo barulho da furadeira do vizinho'?",
                  options: [
                    { text: "I was woken up by the neighbor's drilling sound.", correct: true },
                    { text: "I woke up myself with the neighbor's drilling sound.", correct: false },
                    { text: "The neighbor's drilling sound woke up me.", correct: false },
                  ],
                  explanation: "Para relatar que um fator externo interrompeu seu sono, use a voz passiva: <b>'I was woken up by...'</b>.",
                  examples: [
                    '• <b>We were woken up by a loud crash outside.</b><br>&nbsp;&nbsp;<i>(Fomos acordados por um estrondo forte do lado de fora.)</i>',
                    '• <b>She was woken up by her baby crying in the next room.</b><br>&nbsp;&nbsp;<i>(Ela foi acordada pelo choro do bebê no outro quarto.)</i>',
                  ],
                },
                {
                  trapType: '07/07 • COLLOCATION NATIVA PARA INSÔNIA',
                  scenario: "Como dizer que você está 'completamente acordado e sem um pingo de sono' às 3h da manhã?",
                  options: [
                    { text: "I'm wide awake.", correct: true },
                    { text: "I'm totally woken up.", correct: false },
                    { text: "I'm completely waking.", correct: false },
                  ],
                  explanation: "A combinação exata e natural em inglês para estar 100% desperto e sem sono durante a noite é a expressão fixa <b>'wide awake'</b>.",
                  examples: [
                    '• <b>I drank coffee too late, so I was wide awake at 2 AM.</b><br>&nbsp;&nbsp;<i>(Tomei café muito tarde, então estava totalmente desperto às 2h da manhã.)</i>',
                    '• <b>Even though it\'s 5 AM, the kids are already wide awake.</b><br>&nbsp;&nbsp;<i>(Mesmo sendo 5h da manhã, as crianças já estão completamente acordadas.)</i>',
                  ],
                },
              ],
            },
            // ══════════════════════════════════════════════════════════════
            // FASE 5 — ESTÁGIO 5: SENTENCE DOCTOR (active recall engine)
            // Mecânica "doctor": 3 etapas por round (case).
            //   Etapa 1 — Diagnóstico: toque no token da frase que contém o
            //     vício de tradução (round.errorIndex).
            //   Etapa 2 — Correção: escolha o chunk nativo certo entre as
            //     opções embaralhadas (round.fixOptions[]).
            //   Etapa 3 — Extração/Active Recall: digite, em inglês, a
            //     estrutura aprendida aplicada a um novo contexto
            //     (round.recallPrompt / round.recallAnswer / recallAlt?).
            // Se a Etapa 2 for respondida errado, pula-se a Etapa 3 (igual
            // ao arquivo original) e vai direto para o botão de avançar.
            // type: 'doctor' é lido em renderStoriesPhase() para desviar
            // para renderStoriesDoctorPhase().
            // ══════════════════════════════════════════════════════════════
            {
              phase: 5,
              type: 'doctor',
              difficulty: 'difícil',
              stageLabel: 'ESTÁGIO 5 • SENTENCE DOCTOR',
              rounds: [
                {
                  tokens: ['My', 'wake-up alarm', "didn't", 'ring', 'this morning.'],
                  errorIndex: 3, // "ring"
                  fixOptions: [
                    { text: 'go off (disparar/tocar alarme)', correct: true },
                    { text: 'play sound (tocar som)', correct: false },
                    { text: 'wake up (despertar)', correct: false },
                  ],
                  explanation: "Relógios e alarmes não 'ring' nem 'wake up'. O phrasal verb nativo para disparo de alarmes é <b>go off</b>.",
                  recallPrompt: "Complete em inglês: 'O alarme do carro disparou no meio da noite.' → 'The car alarm ______ in the middle of the night.'",
                  recallAnswer: 'went off',
                  recallAlt: 'go off',
                },
                {
                  tokens: ['Please,', 'wake up me', 'at 6:00', 'tomorrow.'],
                  errorIndex: 1, // "wake up me"
                  fixOptions: [
                    { text: 'wake me up (pronome no meio)', correct: true },
                    { text: 'wake up myself (pronome reflexivo)', correct: false },
                    { text: 'waken me (verbo antigo)', correct: false },
                  ],
                  explanation: 'Como <i>wake up</i> é um phrasal verb separável, o pronome (me, him, her, us) deve ficar <b>obrigatoriamente</b> no meio.',
                  recallPrompt: "Complete em inglês: 'Não a acorde agora, ela está cansada.' → 'Don't ______ now, she is tired.'",
                  recallAnswer: 'wake her up',
                },
                {
                  tokens: ['I woke up', 'at 7:00,', 'but I', 'woke up from bed', 'at 7:30.'],
                  errorIndex: 3, // "woke up from bed"
                  fixOptions: [
                    { text: 'got up (sair fisicamente da cama)', correct: true },
                    { text: 'stood up (ficar em pé na cama)', correct: false },
                    { text: 'exited bed (sair do colchão)', correct: false },
                  ],
                  explanation: '<b>Wake up</b> é abrir os olhos/despertar. A ação física de sair do colchão é <b>get up</b>.',
                  recallPrompt: "Complete em inglês: 'Eu odeio levantar cedo nos domingos.' → 'I hate to ______ early on Sundays.'",
                  recallAnswer: 'get up',
                },
                {
                  tokens: ['He', 'finally', 'woke up his mistakes', 'and apologized.'],
                  errorIndex: 2, // "woke up his mistakes"
                  fixOptions: [
                    { text: 'woke up to his mistakes (cair na real)', correct: true },
                    { text: 'woke his mistakes up (acordar os erros)', correct: false },
                    { text: 'woke up on his mistakes (refletir nos erros)', correct: false },
                  ],
                  explanation: "A expressão idiomática para 'cair na real' ou 'tomar consciência' de algo é <b>wake up to [something]</b>.",
                  recallPrompt: "Complete em inglês: 'Eles precisam cair na real sobre a crise.' → 'They need to ______ the crisis.'",
                  recallAnswer: 'wake up to',
                },
                {
                  tokens: ['I was', 'totally woken up', 'at 3 AM', "and couldn't sleep."],
                  errorIndex: 1, // "totally woken up"
                  fixOptions: [
                    { text: 'wide awake (completamente desperto)', correct: true },
                    { text: 'full awake (cheio de sono)', correct: false },
                    { text: 'open awake (olhos abertos)', correct: false },
                  ],
                  explanation: 'A combinação fixa (collocation) que nativos usam para expressar estar sem pingo de sono à noite é <b>wide awake</b>.',
                  recallPrompt: "Complete em inglês: 'Tomei café muito tarde, então estou 100% desperto.' → 'I had coffee too late, so I am ______.'",
                  recallAnswer: 'wide awake',
                },
              ],
            },
          ],
        },

      ]; // end STORIES_SETS

      // ── Living progression: cross-set recall bank (Improvement 5D) ────────
      // { expression: string, setId: string, timestamp: number }
      // Persistido em store.stRecallBank (localStorage) — antes vivia só
      // numa variável em memória, então qualquer reload de página zerava o
      // registro e o cooldown de 48h (ST_RECALL_COOLDOWN_MS) nunca chegava
      // a valer pra um usuário real. storiesRecallBank é a MESMA referência
      // de array que store.stRecallBank, então mutações (push/forEach) já
      // refletem no objeto salvo — só falta chamar saveStore depois.
      if (!store.stRecallBank) store.stRecallBank = [];
      var storiesRecallBank = store.stRecallBank;

      // ── Stories Game Render Functions ──────────────────────────────────

      function renderCIStoriesGame() {
        // Improvement 5D: check for due cross-set recall before showing the set menu
        if (stCheckRecallDue()) {
          renderStoriesRecallScreen();
          return;
        }
        const container = document.getElementById('cig-content');
        const setCards = STORIES_SETS.map((set, si) => {
          const done = store.done && store.done['stories-' + set.id];
          return `
                  <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;cursor:pointer;transition:all 0.18s"
                    onmouseover="this.style.borderColor='${set.color}';this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 16px rgba(0,0,0,0.1)'"
                    onmouseout="this.style.borderColor='var(--border)';this.style.transform='';this.style.boxShadow=''"
                    onclick="openStoriesSet(${si})">
                    <div style="background:${set.color};padding:14px 18px;display:flex;align-items:center;justify-content:space-between">
                      <span style="font-size:28px">${set.emoji}</span>
                      <span style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.8)">${set.phases.length} FASE${set.phases.length === 1 ? '' : 'S'}</span>
                    </div>
                    <div style="padding:16px 18px">
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:900;color:${set.color};letter-spacing:1px;margin-bottom:3px">${set.word}</div>
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">${set.subtitle}</div>
                      <div style="font-size:12px;color:var(--ink3);line-height:1.6">${set.description}</div>
                    </div>
                    ${done ? `<div style="padding:6px 18px;background:rgba(45,106,79,0.07);border-top:1px solid var(--border);font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;color:#2d6a4f">✓ CONCLUÍDO</div>` : ''}
                  </div>`;
        }).join('');

        container.innerHTML = `
                <div style="margin-bottom:20px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:var(--ink);margin-bottom:4px">🎬 Expressions</div>
                  <div style="font-size:12px;color:var(--ink4);line-height:1.7">Cada set explora uma palavra ou expressão em 10 fases — do uso mais simples ao mais expressivo. Veja como falantes nativos realmente dizem a mesma ideia em contextos, tons e situações diferentes.</div>
                </div>
                <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid var(--red);padding:10px 16px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
                  <strong>Como funciona:</strong> Você vê uma cena (imagem + contexto), lê a pergunta em PT-BR e escolhe a expressão em inglês que melhor encaixa. Fases 1–4 são diretas. Fases 5–6 pedem atenção ao tom. Fases 7–10 testam variações naturais que apenas nativos usariam.
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px">
                  ${setCards}
                </div>`;
      }

      function openStoriesSet(setIdx) {
        ciGameState.stSetIdx = setIdx;
        ciGameState.stPhase = 0;
        ciGameState.stAnswer = null;
        ciGameState.stFeedbackShown = false;
        ciGameState.stVariantIdx = {};
        ciGameState.stWritingInput = '';
        ciGameState.stWritingSubmitted = false;
        ciGameState.stWritingRating = null;
        ciGameState.stBlindInput = '';
        ciGameState.stBlindSubmitted = false;
        ciGameState.stConstellationShown = false;
        ciGameState.stConstructionRound = 0;
        ciGameState.stConstructionPool = null;
        ciGameState.stConstructionSelected = [];
        ciGameState.stConstructionAnswered = false;
        ciGameState.stScenarioRound = 0;
        ciGameState.stScenarioSelected = null;
        ciGameState.stScenarioAnswered = false;
        ciGameState.stChunkRound = 0;
        ciGameState.stChunkShuffled = null;
        ciGameState.stChunkSelections = [];
        ciGameState.stChunkAnswered = false;
        if (ciGameState.stBlitz && ciGameState.stBlitz.timerId) clearInterval(ciGameState.stBlitz.timerId);
        ciGameState.stBlitz = null;
        ciGameState.stDoctorRound = 0;
        ciGameState.stDoctorStep = 1;
        ciGameState.stDoctorScore = 0;
        ciGameState.stDoctorErrorFoundIdx = null;
        ciGameState.stDoctorFlashWrongIdx = null;
        ciGameState.stDoctorFixShuffled = null;
        ciGameState.stDoctorFixAnswered = false;
        ciGameState.stDoctorFixSelectedIdx = null;
        ciGameState.stDoctorFixCorrect = null;
        ciGameState.stDoctorRecallAnswered = false;
        ciGameState.stDoctorRecallCorrect = null;
        ciGameState.stPhaseStats = STORIES_SETS[setIdx].phases.map((p) => ({
          label: p.stageLabel ? p.stageLabel.replace(/^ESTÁGIO \d+ • /, '') : 'Fase ' + p.phase,
          correct: 0,
          total: 0,
        }));
        renderStoriesPhase();
        scrollToCIContent && scrollToCIContent();
      }

      // ── getActiveVariant ─────────────────────────────────────────────────
      // Retorna o objeto de pergunta ativo para a fase atual.
      // Se phase.variants[] existir, sorteia UMA vez por fase por sessão
      // e fixa essa escolha até o set ser reiniciado.
      // Compatível com o formato legado (campos diretos na fase).
      //
      // FORMATO LEGADO (continua funcionando sem mudar nada):
      //   { question_ptbr, options, correct, feedback }
      //
      // FORMATO NOVO (variações por fase):
      //   variants: [
      //     {
      //       source: '🎮 The Last of Us',   // opcional — aparece como badge
      //       question_ptbr: '...',
      //       options: ['...', '...', '...', '...'],
      //       correct: 0,
      //       feedback: { result, function, tone, example, translation }
      //     },
      //     { source: '📺 Breaking Bad', ... },
      //     { source: '📖 Watchmen', ... },
      //   ]
      //
      function getActiveVariant(phase, phaseIdx) {
        if (!phase.variants || phase.variants.length === 0) {
          return {
            question_ptbr: phase.question_ptbr,
            options: phase.options,
            correct: phase.correct,
            feedback: phase.feedback,
            source: null,
            totalVariants: 0,
          };
        }
        const key = ciGameState.stSetIdx + '-' + phaseIdx;
        if (ciGameState.stVariantIdx[key] === undefined) {
          ciGameState.stVariantIdx[key] = Math.floor(Math.random() * phase.variants.length);
        }
        const v = phase.variants[ciGameState.stVariantIdx[key]];
        return {
          question_ptbr: v.question_ptbr,
          options: v.options,
          correct: v.correct,
          feedback: v.feedback,
          source: v.source || null,
          totalVariants: phase.variants.length,
        };
      }

      // ── IMPROVEMENT 5C: WRITING PHASES (replaces MCQ in phases 6, 7, 8) ───
      function renderStoriesWritingPhase(set, phase, phaseIdx, total) {
        const container = document.getElementById('cig-content');
        const v = getActiveVariant(phase, phaseIdx);
        const targetExpr = v.options[v.correct];
        const submitted = ciGameState.stWritingSubmitted;
        const rating = ciGameState.stWritingRating;

        const pips = set.phases
          .map((_, i) => {
            let bg = 'var(--border)';
            if (i <= phaseIdx) bg = set.color;
            return `<div style="flex:1;height:4px;border-radius:2px;background:${bg};opacity:${i <= phaseIdx ? 1 : 0.3};transition:background 0.3s"></div>`;
          })
          .join('');

        const diffColor = phase.difficulty === 'fácil' ? '#2d6a4f' : phase.difficulty === 'fácil/médio' ? '#1d6fa4' : phase.difficulty === 'médio' ? '#7b3fa0' : phase.difficulty === 'médio/difícil' ? '#c4922a' : '#8b1a1a';

        // Build 2 model native responses from the existing fb.example + a light variation
        const fb = v.feedback;
        const model1 = fb.example;
        const model2 = stBuildAltModel(targetExpr, fb.example);

        const modelsHtml = submitted
          ? `<div style="margin-top:16px;background:var(--bg2);border:1px solid var(--border);padding:16px 18px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">2 respostas nativas para comparar</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);font-style:italic;line-height:1.7;margin-bottom:8px;padding-left:10px;border-left:2px solid ${set.color}">${model1}</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);font-style:italic;line-height:1.7;padding-left:10px;border-left:2px solid ${set.color}">${model2}</div>
                  </div>
                  <div style="margin-top:14px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">Como você avalia sua resposta?</div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap">
                      ${['Natural', 'Quase', 'Longe']
                        .map(
                          (r) => `
                        <button onclick="stRateWriting('${r}')" style="padding:9px 18px;border:1px solid ${rating === r ? set.color : 'var(--border)'};background:${rating === r ? set.color : 'var(--surface)'};color:${rating === r ? '#fff' : 'var(--ink2)'};font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;cursor:pointer">${r}</button>
                      `
                        )
                        .join('')}
                    </div>
                  </div>`
          : '';

        const isLast = phaseIdx === total - 1;
        const nextBtn = submitted
          ? `<div style="margin-top:18px;display:flex;justify-content:flex-end">
                    <button onclick="${isLast ? 'finishStoriesSet()' : 'advanceStoriesPhase()'}" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">
                      ${isLast ? 'VER RESULTADO ✓' : 'PRÓXIMA FASE →'}
                    </button>
                  </div>`
          : '';

        container.innerHTML = `
                <button onclick="renderCIStoriesGame()" style="background:transparent;border:none;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;padding:0;margin-bottom:18px">← TODOS OS SETS</button>

                <div style="background:${set.color};padding:14px 20px;display:flex;align-items:center;justify-content:space-between;margin-bottom:0">
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${set.emoji} ${set.word}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">FASE ${phase.phase} DE ${total} — ✏️ ESCRITA</div>
                  </div>
                  <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">${phase.difficulty}</span>
                </div>
                <div style="display:flex;gap:3px;margin-bottom:20px">${pips}</div>

                <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:16px">
                  <div style="background:linear-gradient(135deg,${set.color}18,${set.color}06);border-bottom:1px solid var(--border);padding:0;min-height:160px;display:flex;align-items:stretch;position:relative;overflow:hidden">
                    <img src="${phase.image}" alt="${phase.image_desc}" style="width:100%;object-fit:cover;max-height:260px;display:block" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                    <div style="display:none;align-items:center;justify-content:center;padding:28px 24px;width:100%;min-height:160px;gap:18px">
                      <span style="font-size:52px;opacity:0.6">${set.emoji}</span>
                      <div style="font-size:13px;font-style:italic;color:var(--ink3);line-height:1.7">${phase.image_desc}</div>
                    </div>
                  </div>
                  ${
                    phase.quote
                      ? `<div style="padding:14px 20px;border-bottom:1px solid var(--border);background:var(--bg2)">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);display:block;margin-bottom:4px">CENA</span>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;font-style:italic;color:var(--ink);line-height:1.7">"${phase.quote}"</div>
                  </div>`
                      : ''
                  }
                </div>

                <div style="background:var(--surface);border:1px solid var(--border);padding:20px 20px 24px">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4)">ESCREVA SUA RESPOSTA</span>
                  </div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:17px;font-weight:700;color:var(--ink);margin-bottom:6px;line-height:1.5">${v.question_ptbr}</div>
                  <div style="font-size:12px;color:var(--ink4);margin-bottom:16px">Use <strong style="color:${set.color}">"${targetExpr}"</strong> na sua resposta. Escreva em inglês.</div>
                  <textarea id="st-writing-input" ${submitted ? 'disabled' : ''} placeholder="Type your response in English..." style="width:100%;min-height:80px;background:${submitted ? 'var(--bg2)' : 'var(--bg)'};border:1px solid var(--border);color:var(--ink);padding:12px 14px;font-size:14px;font-family:'Barlow',sans-serif;outline:none;resize:vertical;box-sizing:border-box">${ciGameState.stWritingInput}</textarea>
                  ${
                    !submitted
                      ? `<div style="display:flex;justify-content:flex-end;margin-top:10px">
                    <button onclick="stSubmitWriting()" style="background:${set.color};border:none;color:#fff;padding:10px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">ENVIAR →</button>
                  </div>`
                      : ''
                  }
                  ${modelsHtml}
                  ${nextBtn}
                </div>`;
      }

      function stBuildAltModel(targetExpr, baseExample) {
        // Produces a light second native-style variation so the user sees two different natural phrasings.
        var starters = ['Honestly, ', 'You know, ', 'I mean, ', 'To be fair, '];
        var starter = starters[Math.abs(targetExpr.length * 7) % starters.length];
        var lower = baseExample.charAt(0).toLowerCase() + baseExample.slice(1);
        return starter + lower;
      }

      function stSubmitWriting() {
        const inp = document.getElementById('st-writing-input');
        ciGameState.stWritingInput = inp ? inp.value : ciGameState.stWritingInput;
        ciGameState.stWritingSubmitted = true;
        renderStoriesPhase();
      }

      function stRateWriting(rating) {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phaseIdx = ciGameState.stPhase;
        const isFirstRating = ciGameState.stWritingRating === null;
        ciGameState.stWritingRating = rating;
        if (!ciGameState.stProgress[set.id]) ciGameState.stProgress[set.id] = { writingRatings: {} };
        if (!ciGameState.stProgress[set.id].writingRatings) ciGameState.stProgress[set.id].writingRatings = {};
        ciGameState.stProgress[set.id].writingRatings[phaseIdx] = rating;
        // Só conta 1 tentativa na primeira avaliação desta escrita — se o
        // jogador trocar de nota depois (corrigindo um clique), isso só
        // atualiza o rótulo mostrado, não soma outra tentativa no
        // relatório final. "Natural" conta como acerto; "Quase"/"Longe" não.
        if (isFirstRating) {
          stRecordPhaseAttempt(phaseIdx, rating === 'Natural');
        }
        renderStoriesPhase();
      }

      // Histórico persistido (localStorage) de acertos/erros por fase de
      // cada set — separado de ciGameState.stPhaseStats, que é só da
      // sessão atual e reseta toda vez que o set é reaberto (usado para o
      // badge "✓ X/Y" mostrado durante a jogatina). Este aqui NUNCA
      // reseta: acumula ao longo de todas as tentativas, pra a análise
      // final (finishStoriesSet) refletir o desempenho real ao longo do
      // tempo, não só da última vez que o set foi jogado.
      function stGetPhaseHistory(set) {
        if (!store.stPhaseHistory) store.stPhaseHistory = {};
        let history = store.stPhaseHistory[set.id];
        if (!history) {
          history = set.phases.map(() => ({ correct: 0, total: 0 }));
          store.stPhaseHistory[set.id] = history;
        } else if (history.length < set.phases.length) {
          // O set ganhou mais fases desde a última vez que alguém jogou
          // (conteúdo novo adicionado a um set já existente) — completa o
          // histórico com entradas zeradas pras fases novas, sem perder o
          // que já estava persistido.
          for (let i = history.length; i < set.phases.length; i++) {
            history.push({ correct: 0, total: 0 });
          }
        }
        return history;
      }

      // Registra 1 tentativa (certa ou errada) na fase indicada — alimenta o
      // resumo final (finishStoriesSet) e o badge de acertos no cabeçalho
      // de cada fase. Chamado pelas 5 mecânicas (construction, scenario,
      // chunks, blitz, doctor) no momento em que cada uma valida a resposta,
      // e pela fase de escrita (stRateWriting) na primeira autoavaliação.
      function stRecordPhaseAttempt(phaseIdx, isCorrect) {
        const stats = ciGameState.stPhaseStats && ciGameState.stPhaseStats[phaseIdx];
        if (stats) {
          stats.total += 1;
          if (isCorrect) stats.correct += 1;
        }
        const set = STORIES_SETS[ciGameState.stSetIdx];
        if (!set) return;
        const history = stGetPhaseHistory(set);
        const h = history[phaseIdx];
        if (h) {
          h.total += 1;
          if (isCorrect) h.correct += 1;
          typeof saveStore !== 'undefined' && saveStore(store);
        }
      }

      function renderStoriesPhase() {
        const container = document.getElementById('cig-content');
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phaseIdx = ciGameState.stPhase;
        const phase = set.phases[phaseIdx];
        const total = set.phases.length;

        // Improvement 5C: phases 6, 7, 8 are free-text writing phases instead of multiple choice
        if (phase && [6, 7, 8].includes(phase.phase)) {
          renderStoriesWritingPhase(set, phase, phaseIdx, total);
          return;
        }

        // type: 'construction' — fase de montagem de frase (word-pool + construction-zone)
        if (phase && phase.type === 'construction') {
          renderStoriesConstructionPhase(set, phase, phaseIdx, total);
          return;
        }

        // type: 'scenario' — fase de cenário + diálogo + 3 frases prontas (1 correta)
        if (phase && phase.type === 'scenario') {
          renderStoriesScenarioPhase(set, phase, phaseIdx, total);
          return;
        }

        // type: 'chunks' — fase de chunk builder (várias stages, 1 chunk por stage)
        if (phase && phase.type === 'chunks') {
          renderStoriesChunkPhase(set, phase, phaseIdx, total);
          return;
        }

        // type: 'blitz' — fase de quiz cronometrado com pontuação por velocidade
        if (phase && phase.type === 'blitz') {
          renderStoriesBlitzPhase(set, phase, phaseIdx, total);
          return;
        }

        // type: 'doctor' — fase Sentence Doctor (diagnóstico → correção → recall)
        if (phase && phase.type === 'doctor') {
          renderStoriesDoctorPhase(set, phase, phaseIdx, total);
          return;
        }

        const answered = ciGameState.stAnswer !== null;

        // resolve variante ativa (legado ou nova)
        const v = getActiveVariant(phase, phaseIdx);
        const isCorrect = answered && ciGameState.stAnswer === v.correct;

        // progress pips
        const pips = set.phases
          .map((_, i) => {
            let bg = 'var(--border)';
            if (i < phaseIdx) bg = set.color;
            else if (i === phaseIdx) bg = set.color;
            return `<div style="flex:1;height:4px;border-radius:2px;background:${bg};opacity:${i <= phaseIdx ? 1 : 0.3};transition:background 0.3s"></div>`;
          })
          .join('');

        // difficulty badge color
        const diffColor = phase.difficulty === 'fácil' ? '#2d6a4f' : phase.difficulty === 'fácil/médio' ? '#1d6fa4' : phase.difficulty === 'médio' ? '#7b3fa0' : phase.difficulty === 'médio/difícil' ? '#c4922a' : '#8b1a1a';

        // options HTML
        const optionsHtml = v.options
          .map((opt, oi) => {
            let style = 'width:100%;text-align:left;padding:11px 16px;font-size:14px;font-family:"Barlow",sans-serif;border:1px solid var(--border);background:var(--surface);color:var(--ink);cursor:pointer;transition:all 0.15s;margin-bottom:8px;display:block;border-radius:0;';
            if (answered) {
              if (oi === v.correct) {
                style += 'background:rgba(45,106,79,0.1);border-color:#2d6a4f;color:#2d6a4f;font-weight:600;';
              } else if (oi === ciGameState.stAnswer && oi !== v.correct) {
                style += 'background:rgba(139,26,26,0.07);border-color:var(--red);color:var(--red);text-decoration:line-through;';
              } else {
                style += 'opacity:0.45;';
              }
            } else {
              style += 'cursor:pointer;';
            }
            const letter = ['A', 'B', 'C', 'D'][oi];
            const marker = answered ? (oi === v.correct ? '✅' : oi === ciGameState.stAnswer ? '❌' : `<span style="opacity:0.4">${letter}</span>`) : `<span style="font-family:'Barlow Condensed',sans-serif;font-weight:700;color:var(--ink4)">${letter}</span>`;
            return `<button style="${style}" onclick="selectStoriesAnswer(${oi})">${marker} &nbsp;${opt}</button>`;
          })
          .join('');

        // feedback HTML
        const fb = v.feedback;
        const feedbackHtml = answered
          ? `
                <div style="margin-top:16px;border:1px solid ${isCorrect ? '#2d6a4f44' : 'var(--red2)44'};background:${isCorrect ? 'rgba(45,106,79,0.05)' : 'rgba(139,26,26,0.04)'};padding:18px 20px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;color:${isCorrect ? '#2d6a4f' : 'var(--red2)'};letter-spacing:1px;margin-bottom:14px">${fb.result}</div>
                  <div style="margin-bottom:10px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">Função</span>
                    <div style="font-size:13px;color:var(--ink2);margin-top:3px;line-height:1.6">${fb.function}</div>
                  </div>
                  <div style="margin-bottom:10px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">Tom / Registro</span>
                    <div style="font-size:13px;color:var(--ink2);margin-top:3px;line-height:1.6">${fb.tone}</div>
                  </div>
                  <div style="margin-bottom:10px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">Novo exemplo</span>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);margin-top:4px;line-height:1.7;font-style:italic">${fb.example}</div>
                    <div style="font-size:12px;color:var(--ink4);margin-top:4px">${fb.translation}</div>
                  </div>
                </div>`
          : '';

        // source badge (ex: "🎮 The Last of Us") + contador de variantes
        const sourceBadge = v.source ? `<span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:3px 8px;background:${set.color}18;color:${set.color};border:1px solid ${set.color}33">${v.source}</span>` : '';
        const variantsBadge = v.totalVariants > 1 && !answered ? `<span title="Esta fase tem ${v.totalVariants} contextos diferentes. Cada jogatina sorteia um." style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:3px 8px;background:var(--bg2);color:var(--ink4);border:1px solid var(--border);cursor:default">✦ ${v.totalVariants} contextos</span>` : '';

        // next/finish button
        const isLast = phaseIdx === total - 1;
        const nextBtn = answered
          ? `
                <div style="margin-top:16px;display:flex;justify-content:flex-end">
                  <button onclick="${isLast ? 'finishStoriesSet()' : 'advanceStoriesPhase()'}"
                    style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">
                    ${isLast ? 'VER RESULTADO ✓' : 'PRÓXIMA FASE →'}
                  </button>
                </div>`
          : '';

        container.innerHTML = `
                <button onclick="renderCIStoriesGame()" style="background:transparent;border:none;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;padding:0;margin-bottom:18px">← TODOS OS SETS</button>

                <!-- header -->
                <div style="background:${set.color};padding:14px 20px;display:flex;align-items:center;justify-content:space-between;margin-bottom:0">
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${set.emoji} ${set.word}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">FASE ${phase.phase} DE ${total}</div>
                  </div>
                  <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">${phase.difficulty}</span>
                </div>

                <!-- progress pips -->
                <div style="display:flex;gap:3px;margin-bottom:20px">${pips}</div>

                <!-- scene card -->
                <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:16px">
                  <!-- image area -->
                  <div style="background:linear-gradient(135deg,${set.color}18,${set.color}06);border-bottom:1px solid var(--border);padding:0;min-height:160px;display:flex;align-items:stretch;position:relative;overflow:hidden">
                    <img src="${phase.image}" alt="${phase.image_desc}"
                      style="width:100%;object-fit:cover;max-height:260px;display:block"
                      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                    <div style="display:none;align-items:center;justify-content:center;padding:28px 24px;width:100%;min-height:160px;gap:18px">
                      <span style="font-size:52px;opacity:0.6">${set.emoji}</span>
                      <div style="font-size:13px;font-style:italic;color:var(--ink3);line-height:1.7">${phase.image_desc}</div>
                    </div>
                  </div>
                  ${
                    phase.quote
                      ? `<div style="padding:14px 20px;border-bottom:1px solid var(--border);background:var(--bg2)">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);display:block;margin-bottom:4px">CENA</span>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;font-style:italic;color:var(--ink);line-height:1.7">"${phase.quote}"</div>
                  </div>`
                      : ''
                  }
                </div>

                <!-- question -->
                <div style="background:var(--surface);border:1px solid var(--border);padding:20px 20px 24px">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4)">PERGUNTA</span>
                    ${sourceBadge}
                    ${variantsBadge}
                  </div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:17px;font-weight:700;color:var(--ink);margin-bottom:18px;line-height:1.5">${v.question_ptbr}</div>
                  ${optionsHtml}
                  ${feedbackHtml}
                  ${nextBtn}
                </div>`;
      }

      // ══ FASE TIPO 'construction' — MONTAGEM DE FRASE POR TOQUE ═══════════
      // O jogador toca em palavras soltas (word pool) para montar a frase
      // correta, na ordem certa, dentro da "zona de construção". Cada fase
      // deste tipo tem uma lista phase.rounds[] — um mini-tópico gramatical
      // por rodada (ex: preposição de hora exata, dias da semana, etc.).
      // Campos de cada round: emoji, tag, desc, targetMeaning, correctTokens[],
      // distractors[], errPT, okPT, ruleTitle, explErr, goldTip.
      // ══════════════════════════════════════════════════════════════════

      // Preposições destacadas em dourado quando aparecem na frase-alvo
      const ST_CONSTRUCTION_PREPS = ['at', 'in', 'on'];

      function stStartConstructionRound(round) {
        const words = [...round.correctTokens, ...round.distractors]
          .map((word) => ({ word, used: false }))
          .sort(() => Math.random() - 0.5);
        ciGameState.stConstructionPool = words;
        ciGameState.stConstructionSelected = [];
        ciGameState.stConstructionAnswered = false;
      }

      function renderStoriesConstructionPhase(set, phase, phaseIdx, total) {
        const container = document.getElementById('cig-content');
        const rounds = phase.rounds;
        const roundIdx = ciGameState.stConstructionRound;
        const round = rounds[roundIdx];
        const totalRounds = rounds.length;

        if (!ciGameState.stConstructionPool) {
          stStartConstructionRound(round);
        }

        const pool = ciGameState.stConstructionPool;
        const selected = ciGameState.stConstructionSelected;
        const answered = ciGameState.stConstructionAnswered;
        const stPh = (ciGameState.stPhaseStats && ciGameState.stPhaseStats[phaseIdx]) || { correct: 0, total: 0 };

        // progress pips (fases, no nível do set) — igual às demais fases
        const pips = set.phases
          .map((_, i) => {
            let bg = 'var(--border)';
            if (i <= phaseIdx) bg = set.color;
            return `<div style="flex:1;height:4px;border-radius:2px;background:${bg};opacity:${i <= phaseIdx ? 1 : 0.3};transition:background 0.3s"></div>`;
          })
          .join('');

        // zona de construção (frase sendo montada)
        const zoneHtml =
          selected.length === 0
            ? `<span style="color:var(--ink4);font-size:13px;font-style:italic;text-align:center;width:100%">Toque nas palavras abaixo...</span>`
            : selected
                .map((poolIdx, selIdx) => {
                  const item = pool[poolIdx];
                  return `<button onclick="${answered ? '' : `stRemoveConstructionWord(${selIdx})`}" style="background:var(--surface);border:1.5px solid var(--gold);color:var(--ink);font-size:14px;font-weight:700;min-height:40px;padding:0 14px;border-radius:6px;cursor:${answered ? 'default' : 'pointer'}">${item.word}</button>`;
                })
                .join('');

        // pool de palavras disponíveis
        const poolHtml = pool
          .map((item, idx) => {
            const isUsed = item.used;
            return `<button onclick="${answered || isUsed ? '' : `stSelectConstructionWord(${idx})`}" style="background:var(--surface);border:1px solid var(--border2);color:var(--ink);font-size:14px;font-weight:700;min-height:40px;padding:0 14px;border-radius:6px;cursor:pointer;box-shadow:0 2px 4px rgba(0,0,0,0.04);opacity:${isUsed ? '0.15' : '1'};pointer-events:${isUsed || answered ? 'none' : 'auto'}">${item.word}</button>`;
          })
          .join('');

        // painel de feedback (após validar)
        let feedbackHtml = '';
        let isCorrect = false;
        if (answered) {
          const userStr = selected.map((i) => pool[i].word).join(' ');
          const targetStr = round.correctTokens.join(' ');
          isCorrect = userStr === targetStr;

          const userPills = selected
            .map((poolIdx, i) => {
              const w = pool[poolIdx].word;
              const ok = round.correctTokens[i] === w;
              const style = ok
                ? 'background:var(--green-dim);color:var(--a1);border:1px solid var(--a1)'
                : 'background:var(--red-dim);color:var(--red);border:1px solid var(--red);text-decoration:line-through';
              return `<span style="${style};padding:3px 8px;border-radius:4px;font-weight:700;font-size:12px">${w}</span>`;
            })
            .join(' ');

          const targetPills = round.correctTokens
            .map((w) => {
              const isPrep = ST_CONSTRUCTION_PREPS.includes(w.toLowerCase());
              const style = isPrep
                ? 'background:var(--gold-dim);color:var(--gold);border:1px solid var(--gold)'
                : 'background:var(--bg2);color:var(--ink);border:1px solid var(--border2)';
              return `<span style="${style};padding:3px 8px;border-radius:4px;font-weight:700;font-size:12px">${w}</span>`;
            })
            .join(' ');

          const translationHtml = isCorrect
            ? `<div style="background:var(--green-dim);border-left:4px solid var(--a1);padding:10px 12px;border-radius:6px;margin-bottom:10px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--a1);letter-spacing:0.5px;margin-bottom:2px">🇧🇷 TRADUÇÃO CORRETA EM PORTUGUÊS</div>
                <div style="font-size:14px;font-weight:700;color:var(--ink)">${round.okPT}</div>
              </div>`
            : `<div style="background:var(--red-dim);border-left:4px solid var(--red);padding:10px 12px;border-radius:6px;margin-bottom:10px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--red);letter-spacing:0.5px;margin-bottom:2px">⚠️ TRADUÇÃO LITERAL (COMO UM NATIVO OUVE O ERRO)</div>
                <div style="font-size:14px;font-weight:700;color:var(--ink)">${round.errPT}</div>
              </div>`;

          const isLastRound = roundIdx === totalRounds - 1;
          const isLastPhase = phaseIdx === total - 1;
          const nextLabel = isLastRound ? (isLastPhase ? 'VER RESULTADO ✓' : 'PRÓXIMA FASE →') : 'PRÓXIMA RODADA →';

          feedbackHtml = `
                <div style="margin-top:16px;border:1px solid ${isCorrect ? 'var(--a1)' : 'var(--red2)'};background:${isCorrect ? 'var(--green-dim)' : 'var(--red-dim)'};padding:18px 20px;border-radius:8px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;color:${isCorrect ? 'var(--a1)' : 'var(--red2)'};letter-spacing:1px;margin-bottom:14px">${isCorrect ? '🎯 EXCELENTE! ESTRUTURA NATIVA PERFEITA' : '🚨 ATENÇÃO: TRADUÇÃO DIRETA DETECTADA'}</div>
                  <div style="margin-bottom:10px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">Sua resposta</span>
                    <div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px">${userPills}</div>
                  </div>
                  <div style="margin-bottom:14px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--a1)">Frase nativa correta</span>
                    <div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px">${targetPills}</div>
                  </div>
                  ${translationHtml}
                  <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:10px 12px;margin-bottom:10px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--gold);text-transform:uppercase;margin-bottom:4px">${round.ruleTitle}</div>
                    <div style="font-size:13px;color:var(--ink2);line-height:1.5;margin-bottom:8px">${round.explErr}</div>
                    <div style="background:var(--gold-dim);border:1px dashed var(--gold);padding:6px 8px;border-radius:4px;font-size:13px;font-weight:700;color:var(--ink);text-align:center">${round.goldTip}</div>
                  </div>
                  <div style="display:flex;justify-content:flex-end">
                    <button onclick="stNextConstructionRound()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer;border-radius:6px">${nextLabel}</button>
                  </div>
                </div>`;
        }

        container.innerHTML = `
                <button onclick="renderCIStoriesGame()" style="background:transparent;border:none;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;padding:0;margin-bottom:18px">← TODOS OS SETS</button>

                <!-- header -->
                <div style="background:${set.color};padding:14px 20px;display:flex;align-items:center;justify-content:space-between;margin-bottom:0">
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${phase.stageLabel || set.word}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">FASE ${phase.phase} DE ${total}</div>
                  </div>
                  <div style="display:flex;gap:6px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">${roundIdx + 1} / ${totalRounds}</span>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">✓ ${stPh.correct}/${stPh.total}</span>
                  </div>
                </div>

                <!-- progress pips -->
                <div style="display:flex;gap:3px;margin-bottom:20px">${pips}</div>

                <!-- scene card -->
                <div style="background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:12px 14px;margin-bottom:16px;display:flex;align-items:center;gap:12px">
                  <div style="font-size:28px;background:#fff;width:48px;height:48px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:50%;border:1.5px solid var(--border2)">${round.emoji}</div>
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;text-transform:uppercase;color:var(--gold);letter-spacing:0.5px">${round.tag}</div>
                    <div style="font-size:13px;color:var(--ink);font-weight:600;line-height:1.35;margin-top:2px">${round.desc}</div>
                    <div style="font-size:12px;color:var(--red);font-weight:700;text-transform:uppercase;margin-top:3px">${round.targetMeaning}</div>
                  </div>
                </div>

                <!-- game body -->
                <div style="background:var(--surface);border:1px solid var(--border);padding:20px 20px 24px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">MONTE A FRASE</div>

                  <div style="background:var(--bg);border:2px dashed var(--border2);border-radius:8px;min-height:56px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px">${zoneHtml}</div>

                  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;justify-content:center">${poolHtml}</div>

                  ${
                    !answered
                      ? `<div style="display:flex;gap:8px">
                    <button onclick="stResetConstructionRound()" style="background:transparent;border:1px solid var(--border2);color:var(--ink3);min-height:44px;padding:0 14px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;border-radius:6px;cursor:pointer">Limpar</button>
                    <button onclick="stCheckConstructionSentence()" ${selected.length === 0 ? 'disabled' : ''} style="flex:1;background:${selected.length === 0 ? 'var(--border2)' : 'var(--red)'};color:#fff;border:none;min-height:44px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase;border-radius:6px;cursor:${selected.length === 0 ? 'default' : 'pointer'}">Validar ✓</button>
                  </div>`
                      : ''
                  }

                  ${feedbackHtml}
                </div>`;
      }

      function stSelectConstructionWord(poolIdx) {
        if (ciGameState.stConstructionAnswered) return;
        const item = ciGameState.stConstructionPool[poolIdx];
        if (!item || item.used) return;
        item.used = true;
        ciGameState.stConstructionSelected.push(poolIdx);
        renderStoriesPhase();
      }

      function stRemoveConstructionWord(selectedPos) {
        if (ciGameState.stConstructionAnswered) return;
        const poolIdx = ciGameState.stConstructionSelected.splice(selectedPos, 1)[0];
        if (poolIdx !== undefined && ciGameState.stConstructionPool[poolIdx]) {
          ciGameState.stConstructionPool[poolIdx].used = false;
        }
        renderStoriesPhase();
      }

      function stResetConstructionRound() {
        if (ciGameState.stConstructionAnswered) return;
        ciGameState.stConstructionSelected.forEach((poolIdx) => {
          if (ciGameState.stConstructionPool[poolIdx]) ciGameState.stConstructionPool[poolIdx].used = false;
        });
        ciGameState.stConstructionSelected = [];
        renderStoriesPhase();
      }

      function stCheckConstructionSentence() {
        if (ciGameState.stConstructionSelected.length === 0 || ciGameState.stConstructionAnswered) return;
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const round = phase.rounds[ciGameState.stConstructionRound];
        const pool = ciGameState.stConstructionPool;
        const userStr = ciGameState.stConstructionSelected.map((i) => pool[i].word).join(' ');
        const isCorrect = userStr === round.correctTokens.join(' ');
        if (isCorrect) {
          /* sem áudio de parabéns */
        }
        stRecordPhaseAttempt(ciGameState.stPhase, isCorrect);
        ciGameState.stConstructionAnswered = true;
        renderStoriesPhase();
      }

      function stNextConstructionRound() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const totalRounds = phase.rounds.length;
        const isLastRound = ciGameState.stConstructionRound === totalRounds - 1;

        if (!isLastRound) {
          ciGameState.stConstructionRound++;
          ciGameState.stConstructionPool = null; // força sortear nova pool na próxima renderização
          renderStoriesPhase();
          typeof scrollToCIContent !== 'undefined' && scrollToCIContent();
          return;
        }

        // fim das rounds desta fase — segue para a próxima fase (ou fecha o set)
        const isLastPhase = ciGameState.stPhase === set.phases.length - 1;
        ciGameState.stConstructionRound = 0;
        ciGameState.stConstructionPool = null;
        ciGameState.stConstructionSelected = [];
        ciGameState.stConstructionAnswered = false;
        if (isLastPhase) {
          finishStoriesSet();
        } else {
          advanceStoriesPhase();
        }
      }

      // ══ FASE TIPO 'scenario' — CENÁRIO + DIÁLOGO + 3 FRASES PRONTAS ══════
      // O jogador lê um cenário e uma fala, depois escolhe entre 3 frases
      // completas qual é a única correta (cada uma já vem com correct:true/
      // false — sem índice de gabarito separado). Cada round tem:
      // num, scenario, dialogue, options[{sentence, correct}], expl.
      // ══════════════════════════════════════════════════════════════════

      function renderStoriesScenarioPhase(set, phase, phaseIdx, total) {
        const container = document.getElementById('cig-content');
        const rounds = phase.rounds;
        const roundIdx = ciGameState.stScenarioRound;
        const round = rounds[roundIdx];
        const totalRounds = rounds.length;
        const answered = ciGameState.stScenarioAnswered;
        const selectedIdx = ciGameState.stScenarioSelected;
        const stPh = (ciGameState.stPhaseStats && ciGameState.stPhaseStats[phaseIdx]) || { correct: 0, total: 0 };

        // progress pips (fases, no nível do set)
        const pips = set.phases
          .map((_, i) => {
            let bg = 'var(--border)';
            if (i <= phaseIdx) bg = set.color;
            return `<div style="flex:1;height:4px;border-radius:2px;background:${bg};opacity:${i <= phaseIdx ? 1 : 0.3};transition:background 0.3s"></div>`;
          })
          .join('');

        const optionsHtml = round.options
          .map((opt, oi) => {
            let style = 'width:100%;text-align:left;padding:14px 16px;font-size:14px;font-weight:600;font-family:"Barlow",sans-serif;border:1px solid var(--border);background:var(--surface);color:var(--ink);cursor:pointer;transition:all 0.15s;margin-bottom:10px;display:block;border-radius:8px;';
            if (answered) {
              if (opt.correct) {
                style += 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);';
              } else if (oi === selectedIdx && !opt.correct) {
                style += 'background:var(--red-dim);border-color:var(--red);color:var(--red);text-decoration:line-through;';
              } else {
                style += 'opacity:0.45;';
              }
            } else if (oi === selectedIdx) {
              style += 'border-color:var(--red);background:var(--red-dim);';
            }
            return `<div style="${style}" onclick="${answered ? '' : `stSelectScenarioOption(${oi})`}">"${opt.sentence}"</div>`;
          })
          .join('');

        const isLastRound = roundIdx === totalRounds - 1;
        const isLastPhase = phaseIdx === total - 1;
        const nextLabel = isLastRound ? (isLastPhase ? 'VER RESULTADO ✓' : 'PRÓXIMA FASE →') : 'PRÓXIMA RODADA →';

        let feedbackHtml = '';
        if (answered) {
          const isCorrect = round.options[selectedIdx] && round.options[selectedIdx].correct;
          feedbackHtml = `
                <div style="margin-top:4px;border:1px solid ${isCorrect ? 'var(--a1)' : 'var(--red2)'};background:${isCorrect ? 'var(--green-dim)' : 'var(--red-dim)'};padding:18px 20px;border-radius:8px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;color:${isCorrect ? 'var(--a1)' : 'var(--red2)'};letter-spacing:1px;margin-bottom:10px">${isCorrect ? '✓ PRECISÃO NATIVA CONFIRMADA' : '✕ RESPOSTA INCORRETA OU INADEQUADA'}</div>
                  <div style="font-size:13px;color:var(--ink2);line-height:1.6;margin-bottom:16px">${round.expl}</div>
                  <div style="display:flex;justify-content:flex-end">
                    <button onclick="stNextScenarioRound()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer;border-radius:6px">${nextLabel}</button>
                  </div>
                </div>`;
        }

        container.innerHTML = `
                <button onclick="renderCIStoriesGame()" style="background:transparent;border:none;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;padding:0;margin-bottom:18px">← TODOS OS SETS</button>

                <!-- header -->
                <div style="background:${set.color};padding:14px 20px;display:flex;align-items:center;justify-content:space-between;margin-bottom:0">
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${phase.stageLabel || set.word}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">FASE ${phase.phase} DE ${total}</div>
                  </div>
                  <div style="display:flex;gap:6px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">DESAFIO ${round.num}/${totalRounds}</span>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">✓ ${stPh.correct}/${stPh.total}</span>
                  </div>
                </div>

                <!-- progress pips -->
                <div style="display:flex;gap:3px;margin-bottom:20px">${pips}</div>

                <!-- cenário + diálogo -->
                <div style="background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:14px 16px;margin-bottom:16px">
                  <div style="font-size:14px;color:var(--ink);line-height:1.6;font-weight:500">${round.scenario}</div>
                  <div style="background:var(--bg2);border-left:3px solid var(--gold);padding:10px 12px;margin-top:10px;border-radius:0 6px 6px 0;font-size:13px;color:var(--ink3);font-style:italic">${round.dialogue}</div>
                </div>

                <!-- opções -->
                <div style="background:var(--surface);border:1px solid var(--border);padding:20px 20px 24px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:12px">ESCOLHA A FRASE CORRETA</div>
                  ${optionsHtml}
                  ${
                    !answered
                      ? `<button onclick="stCheckScenarioAnswer()" ${selectedIdx === null ? 'disabled' : ''} style="width:100%;background:${selectedIdx === null ? 'var(--border2)' : 'var(--red)'};color:#fff;border:none;min-height:46px;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:1px;text-transform:uppercase;border-radius:8px;cursor:${selectedIdx === null ? 'default' : 'pointer'}">Confirmar Resposta 🧠</button>`
                      : ''
                  }
                  ${feedbackHtml}
                </div>`;
      }

      function stSelectScenarioOption(idx) {
        if (ciGameState.stScenarioAnswered) return;
        ciGameState.stScenarioSelected = idx;
        renderStoriesPhase();
      }

      function stCheckScenarioAnswer() {
        if (ciGameState.stScenarioSelected === null || ciGameState.stScenarioAnswered) return;
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const round = phase.rounds[ciGameState.stScenarioRound];
        const opt = round.options[ciGameState.stScenarioSelected];
        if (opt && opt.correct) {
          /* sem áudio de parabéns */
        }
        stRecordPhaseAttempt(ciGameState.stPhase, !!(opt && opt.correct));
        ciGameState.stScenarioAnswered = true;
        renderStoriesPhase();
      }

      function stNextScenarioRound() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const totalRounds = phase.rounds.length;
        const isLastRound = ciGameState.stScenarioRound === totalRounds - 1;

        if (!isLastRound) {
          ciGameState.stScenarioRound++;
          ciGameState.stScenarioSelected = null;
          ciGameState.stScenarioAnswered = false;
          renderStoriesPhase();
          typeof scrollToCIContent !== 'undefined' && scrollToCIContent();
          return;
        }

        // fim das rounds desta fase — segue para a próxima fase (ou fecha o set)
        const isLastPhase = ciGameState.stPhase === set.phases.length - 1;
        ciGameState.stScenarioRound = 0;
        ciGameState.stScenarioSelected = null;
        ciGameState.stScenarioAnswered = false;
        if (isLastPhase) {
          finishStoriesSet();
        } else {
          advanceStoriesPhase();
        }
      }

      // ══ FASE TIPO 'chunks' — CHUNK BUILDER (várias stages, 1 chunk cada) ══
      // Cada round ("desafio") tem várias stages sequenciais; em cada stage o
      // jogador escolhe 1 chunk (bloco de frase pronto) entre 2-3 opções.
      // Os chunks escolhidos, em ordem, formam a frase completa. Valida-se
      // conferindo se TODOS os chunks escolhidos têm correct:true.
      // Campos de cada round: num, tag, scenario? (opcional), targetMeaning,
      // stages[{label, chunks[{text, correct}]}], explanation.
      // ══════════════════════════════════════════════════════════════════

      function stStartChunkRound(round) {
        ciGameState.stChunkShuffled = round.stages.map((stage) => shuffleArr(stage.chunks));
        ciGameState.stChunkSelections = new Array(round.stages.length).fill(null);
        ciGameState.stChunkAnswered = false;
      }

      function renderStoriesChunkPhase(set, phase, phaseIdx, total) {
        const container = document.getElementById('cig-content');
        const rounds = phase.rounds;
        const roundIdx = ciGameState.stChunkRound;
        const round = rounds[roundIdx];
        const totalRounds = rounds.length;

        if (!ciGameState.stChunkShuffled) {
          stStartChunkRound(round);
        }

        const shuffled = ciGameState.stChunkShuffled;
        const selections = ciGameState.stChunkSelections;
        const answered = ciGameState.stChunkAnswered;
        const allSelected = selections.every((s) => s !== null);
        const stPh = (ciGameState.stPhaseStats && ciGameState.stPhaseStats[phaseIdx]) || { correct: 0, total: 0 };

        // progress pips (fases, no nível do set)
        const pips = set.phases
          .map((_, i) => {
            let bg = 'var(--border)';
            if (i <= phaseIdx) bg = set.color;
            return `<div style="flex:1;height:4px;border-radius:2px;background:${bg};opacity:${i <= phaseIdx ? 1 : 0.3};transition:background 0.3s"></div>`;
          })
          .join('');

        // zona de montagem (chunks escolhidos, em ordem das stages)
        const chosenChunks = selections
          .map((selIdx, stageIdx) => (selIdx === null ? null : shuffled[stageIdx][selIdx]))
          .filter((c) => c !== null);
        const zoneHtml =
          chosenChunks.length === 0
            ? `<span style="color:var(--ink4);font-size:13px;font-style:italic;text-align:center;width:100%">Toque nos blocos abaixo para construir a frase...</span>`
            : chosenChunks
                .map((c) => `<span style="background:var(--gold-dim);border:1px solid var(--gold);color:var(--gold);font-size:13px;font-weight:700;padding:6px 10px;border-radius:4px">${c.text}</span>`)
                .join('');

        // grades de stages
        const stagesHtml = round.stages
          .map((stage, stageIdx) => {
            const optsHtml = shuffled[stageIdx]
              .map((chunk, ci) => {
                const isSelected = selections[stageIdx] === ci;
                let style = 'background:var(--surface2);border:1px solid var(--border);color:var(--ink);padding:12px 14px;min-height:48px;border-radius:8px;font-size:14px;font-weight:600;text-align:left;cursor:pointer;display:flex;align-items:center;line-height:1.3;width:100%;margin-bottom:6px;';
                if (answered) {
                  if (chunk.correct) {
                    style += 'border-color:var(--a1);background:var(--green-strong);color:#fff;font-weight:700;';
                  } else if (isSelected) {
                    style += 'border-color:var(--red);background:var(--red-dim);text-decoration:line-through;';
                  } else {
                    style += 'opacity:0.4;';
                  }
                } else if (isSelected) {
                  style += 'border-color:var(--a1);background:var(--green-strong);color:#fff;font-weight:700;';
                }
                return `<button onclick="${answered ? '' : `stSelectChunk(${stageIdx},${ci})`}" style="${style}">${chunk.text}</button>`;
              })
              .join('');
            return `
                <div style="margin-bottom:12px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--ink4);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">${stage.label}</div>
                  <div style="display:flex;flex-direction:column">${optsHtml}</div>
                </div>`;
          })
          .join('');

        const isLastRound = roundIdx === totalRounds - 1;
        const isLastPhase = phaseIdx === total - 1;
        const nextLabel = isLastRound ? (isLastPhase ? 'VER RESULTADO ✓' : 'PRÓXIMA FASE →') : 'PRÓXIMO DESAFIO →';

        let feedbackHtml = '';
        if (answered) {
          const isCorrect = selections.every((selIdx, stageIdx) => shuffled[stageIdx][selIdx] && shuffled[stageIdx][selIdx].correct);
          feedbackHtml = `
                <div style="margin-top:4px;border:1px solid ${isCorrect ? 'var(--a1)' : 'var(--red2)'};background:${isCorrect ? 'var(--green-dim)' : 'var(--red-dim)'};padding:18px 20px;border-radius:8px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;color:${isCorrect ? 'var(--a1)' : 'var(--red2)'};letter-spacing:1px;margin-bottom:12px">${isCorrect ? '✓ ESTRUTURA NATIVA CORRETA' : '✕ ESTRUTURA COM VÍCIO DE TRADUÇÃO'}</div>
                  <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:10px 12px;margin-bottom:14px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:800;color:var(--gold);text-transform:uppercase;margin-bottom:4px">Engrenagem Nativa &amp; Erro de Tradução</div>
                    <div style="font-size:13px;color:var(--ink2);line-height:1.6">${round.explanation}</div>
                  </div>
                  <div style="display:flex;justify-content:flex-end">
                    <button onclick="stNextChunkRound()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer;border-radius:6px">${nextLabel}</button>
                  </div>
                </div>`;
        }

        container.innerHTML = `
                <button onclick="renderCIStoriesGame()" style="background:transparent;border:none;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;padding:0;margin-bottom:18px">← TODOS OS SETS</button>

                <!-- header -->
                <div style="background:${set.color};padding:14px 20px;display:flex;align-items:center;justify-content:space-between;margin-bottom:0">
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${phase.stageLabel || set.word}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">FASE ${phase.phase} DE ${total}</div>
                  </div>
                  <div style="display:flex;gap:6px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">DESAFIO ${round.num}</span>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">✓ ${stPh.correct}/${stPh.total}</span>
                  </div>
                </div>

                <!-- progress pips -->
                <div style="display:flex;gap:3px;margin-bottom:20px">${pips}</div>

                <!-- contexto -->
                <div style="background:var(--surface);border:1px solid var(--border);padding:20px 20px 24px">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">${round.tag}</span>
                  </div>
                  ${
                    round.scenario
                      ? `<div style="background:var(--bg2);border-left:3px solid var(--gold);padding:10px 12px;border-radius:0 6px 6px 0;margin-bottom:12px;font-size:13px;color:var(--ink2);line-height:1.6">${round.scenario}</div>`
                      : ''
                  }
                  <div style="background:var(--bg2);border-left:3px solid var(--gold);padding:10px 12px;border-radius:0 6px 6px 0;margin-bottom:16px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:800;color:var(--gold);text-transform:uppercase;margin-bottom:2px">Intenção Comunicativa</div>
                    <div style="font-size:14px;color:var(--ink);line-height:1.5;font-weight:600">${round.targetMeaning}</div>
                  </div>

                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">SUA ESTRUTURA MONTADA</div>
                  <div style="background:var(--bg);border:1px dashed var(--border2);border-radius:8px;padding:10px;min-height:56px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:16px">${zoneHtml}</div>

                  ${stagesHtml}

                  ${
                    !answered
                      ? `<button onclick="stValidateChunkBuild()" ${allSelected ? '' : 'disabled'} style="width:100%;background:${allSelected ? 'var(--red)' : 'var(--border2)'};color:#fff;border:none;min-height:48px;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:1px;text-transform:uppercase;border-radius:8px;cursor:${allSelected ? 'pointer' : 'default'};margin-top:4px">Validar Raciocínio 🧠</button>`
                      : ''
                  }

                  ${feedbackHtml}
                </div>`;
      }

      function stSelectChunk(stageIdx, chunkIdx) {
        if (ciGameState.stChunkAnswered) return;
        ciGameState.stChunkSelections[stageIdx] = chunkIdx;
        renderStoriesPhase();
      }

      function stValidateChunkBuild() {
        if (ciGameState.stChunkAnswered) return;
        const selections = ciGameState.stChunkSelections;
        if (!selections.every((s) => s !== null)) return;
        ciGameState.stChunkAnswered = true;
        const shuffled = ciGameState.stChunkShuffled;
        const isCorrect = selections.every((selIdx, stageIdx) => shuffled[stageIdx][selIdx] && shuffled[stageIdx][selIdx].correct);
        if (isCorrect) {
          /* sem áudio de parabéns */
        }
        stRecordPhaseAttempt(ciGameState.stPhase, isCorrect);
        renderStoriesPhase();
      }

      function stNextChunkRound() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const totalRounds = phase.rounds.length;
        const isLastRound = ciGameState.stChunkRound === totalRounds - 1;

        if (!isLastRound) {
          ciGameState.stChunkRound++;
          ciGameState.stChunkShuffled = null; // força reembaralhar na próxima renderização
          ciGameState.stChunkSelections = [];
          ciGameState.stChunkAnswered = false;
          renderStoriesPhase();
          typeof scrollToCIContent !== 'undefined' && scrollToCIContent();
          return;
        }

        // fim das rounds desta fase — segue para a próxima fase (ou fecha o set)
        const isLastPhase = ciGameState.stPhase === set.phases.length - 1;
        ciGameState.stChunkRound = 0;
        ciGameState.stChunkShuffled = null;
        ciGameState.stChunkSelections = [];
        ciGameState.stChunkAnswered = false;
        if (isLastPhase) {
          finishStoriesSet();
        } else {
          advanceStoriesPhase();
        }
      }

      // ══ FASE TIPO 'blitz' — QUIZ CRONOMETRADO COM PONTUAÇÃO ═════════════
      // Múltipla escolha com 15s por pergunta (barra regressiva). Responder
      // mais rápido rende mais pontos (score += round(timeLeft * 10)). Se o
      // tempo esgotar, conta como erro sem pontuação (timeout). Campos de
      // cada round: trapType, scenario, options[{text, correct}],
      // explanation, examples[].
      // ══════════════════════════════════════════════════════════════════

      function stInitBlitzPhase() {
        ciGameState.stBlitz = {
          roundIdx: 0,
          score: 0,
          timeLeft: 15,
          timerId: null,
          shuffled: null,
          answered: false,
          selectedIdx: null,
          isCorrect: null, // true | false | null(tempo esgotado)
        };
        stStartBlitzRound();
      }

      function stStartBlitzRound() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const b = ciGameState.stBlitz;
        const round = phase.rounds[b.roundIdx];
        b.shuffled = shuffleArr(round.options);
        b.answered = false;
        b.selectedIdx = null;
        b.isCorrect = null;
        b.timeLeft = 15;
        renderStoriesPhase();
        stRunBlitzTimer();
      }

      function stRunBlitzTimer() {
        const b = ciGameState.stBlitz;
        if (!b) return;
        if (b.timerId) clearInterval(b.timerId);
        b.timerId = setInterval(() => {
          b.timeLeft = Math.max(0, b.timeLeft - 0.1);
          const bar = document.getElementById('st-blitz-timerbar');
          if (bar) {
            bar.style.width = (b.timeLeft / 15) * 100 + '%';
            bar.style.background = b.timeLeft <= 5 ? 'var(--red)' : 'var(--a1)';
          }
          if (b.timeLeft <= 0) {
            clearInterval(b.timerId);
            b.timerId = null;
            stBlitzTimeout();
          }
        }, 100);
      }

      function stSelectBlitzOption(idx) {
        const b = ciGameState.stBlitz;
        if (!b || b.answered) return;
        if (b.timerId) {
          clearInterval(b.timerId);
          b.timerId = null;
        }
        const opt = b.shuffled[idx];
        b.answered = true;
        b.selectedIdx = idx;
        b.isCorrect = opt.correct;
        if (opt.correct) {
          b.score += Math.round(b.timeLeft * 10);
          /* sem áudio de parabéns */
        }
        stRecordPhaseAttempt(ciGameState.stPhase, opt.correct);
        renderStoriesPhase();
      }

      function stBlitzTimeout() {
        const b = ciGameState.stBlitz;
        if (!b || b.answered) return;
        b.answered = true;
        b.selectedIdx = null;
        b.isCorrect = null;
        stRecordPhaseAttempt(ciGameState.stPhase, false);
        renderStoriesPhase();
      }

      function renderStoriesBlitzPhase(set, phase, phaseIdx, total) {
        if (!ciGameState.stBlitz) {
          stInitBlitzPhase();
          return;
        }
        const container = document.getElementById('cig-content');
        const b = ciGameState.stBlitz;
        const rounds = phase.rounds;
        const round = rounds[b.roundIdx];
        const totalRounds = rounds.length;
        const stPh = (ciGameState.stPhaseStats && ciGameState.stPhaseStats[phaseIdx]) || { correct: 0, total: 0 };

        const pips = set.phases
          .map((_, i) => {
            let bg = 'var(--border)';
            if (i <= phaseIdx) bg = set.color;
            return `<div style="flex:1;height:4px;border-radius:2px;background:${bg};opacity:${i <= phaseIdx ? 1 : 0.3};transition:background 0.3s"></div>`;
          })
          .join('');

        const optionsHtml = b.shuffled
          .map((opt, oi) => {
            let style = 'width:100%;text-align:left;padding:14px 16px;min-height:52px;font-size:14px;font-weight:600;font-family:"Barlow",sans-serif;border:1px solid var(--border);background:var(--surface2);color:var(--ink);cursor:pointer;transition:all 0.15s;margin-bottom:8px;display:flex;align-items:center;border-radius:8px;line-height:1.3;';
            if (b.answered) {
              if (opt.correct) {
                style += 'background:var(--green-strong);border-color:var(--a1);color:#fff;font-weight:700;';
              } else if (oi === b.selectedIdx) {
                style += 'background:var(--red-strong);border-color:var(--red);color:#fff;';
              } else {
                style += 'opacity:0.5;';
              }
            }
            return `<button onclick="${b.answered ? '' : `stSelectBlitzOption(${oi})`}" style="${style}">${opt.text}</button>`;
          })
          .join('');

        const isLastRound = b.roundIdx === totalRounds - 1;
        const isLastPhase = phaseIdx === total - 1;
        const nextLabel = isLastRound ? (isLastPhase ? 'VER RESULTADO ✓' : 'PRÓXIMA FASE →') : 'PRÓXIMO DESAFIO →';

        let feedbackHtml = '';
        if (b.answered) {
          const titleText = b.isCorrect === true ? '✓ PENSOU COMO NATIVO!' : b.isCorrect === false ? '✕ VÍCIO DE TRADUÇÃO DETECTADO' : '⏱️ TEMPO ESGOTADO!';
          const titleColor = b.isCorrect === true ? 'var(--a1)' : b.isCorrect === false ? 'var(--red)' : 'var(--gold)';
          const panelBorder = b.isCorrect === true ? 'var(--a1)' : b.isCorrect === false ? 'var(--red2)' : 'var(--gold)';
          const panelBg = b.isCorrect === true ? 'var(--green-dim)' : b.isCorrect === false ? 'var(--red-dim)' : 'var(--gold-dim)';
          const examplesHtml =
            round.examples && round.examples.length
              ? `<div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--border)">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:800;color:var(--gold);text-transform:uppercase;margin-bottom:6px">Outros exemplos com a mesma estrutura</div>
                    ${round.examples.map((ex) => `<div style="font-size:13px;color:var(--ink2);line-height:1.5;margin-bottom:6px">${ex}</div>`).join('')}
                  </div>`
              : '';
          feedbackHtml = `
                <div style="margin-top:14px;border:1px solid ${panelBorder};background:${panelBg};padding:16px 18px;border-radius:8px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;color:${titleColor};letter-spacing:1px;margin-bottom:8px">${titleText}</div>
                  <div style="font-size:13px;color:var(--ink2);line-height:1.6">${round.explanation}</div>
                  ${examplesHtml}
                  <div style="display:flex;justify-content:flex-end;margin-top:14px">
                    <button onclick="stNextBlitzRound()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer;border-radius:6px">${nextLabel}</button>
                  </div>
                </div>`;
        }

        container.innerHTML = `
                <button onclick="stExitBlitz()" style="background:transparent;border:none;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;padding:0;margin-bottom:18px">← TODOS OS SETS</button>

                <!-- header -->
                <div style="background:${set.color};padding:14px 20px;display:flex;align-items:center;justify-content:space-between;margin-bottom:0">
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${phase.stageLabel || set.word}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">FASE ${phase.phase} DE ${total}</div>
                  </div>
                  <div style="display:flex;gap:6px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">✓ ${stPh.correct}/${stPh.total}</span>
                  </div>
                </div>

                <!-- progress pips -->
                <div style="display:flex;gap:3px;margin-bottom:20px">${pips}</div>

                <!-- barra de tempo -->
                <div style="width:100%;height:6px;background:var(--bg2);border-radius:3px;overflow:hidden;margin-bottom:14px">
                  <div id="st-blitz-timerbar" style="height:100%;width:${(b.timeLeft / 15) * 100}%;background:${b.timeLeft <= 5 ? 'var(--red)' : 'var(--a1)'};transition:width 0.1s linear,background-color 0.3s"></div>
                </div>

                <!-- cenário -->
                <div style="background:var(--surface2);border-left:3px solid var(--red);padding:12px 14px;border-radius:0 8px 8px 0;margin-bottom:16px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:800;color:var(--red);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:3px">${round.trapType}</div>
                  <div style="font-size:14px;color:var(--ink);font-weight:600;line-height:1.35">${round.scenario}</div>
                </div>

                <!-- opções -->
                <div style="background:var(--surface);border:1px solid var(--border);padding:20px 20px 24px">
                  ${optionsHtml}
                  ${feedbackHtml}
                </div>`;
      }

      function stExitBlitz() {
        if (ciGameState.stBlitz && ciGameState.stBlitz.timerId) clearInterval(ciGameState.stBlitz.timerId);
        ciGameState.stBlitz = null;
        renderCIStoriesGame();
      }

      function stNextBlitzRound() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const b = ciGameState.stBlitz;
        const totalRounds = phase.rounds.length;
        const isLastRound = b.roundIdx === totalRounds - 1;

        if (!isLastRound) {
          b.roundIdx++;
          stStartBlitzRound();
          typeof scrollToCIContent !== 'undefined' && scrollToCIContent();
          return;
        }

        // fim das rounds desta fase — segue para a próxima fase (ou fecha o set)
        const isLastPhase = ciGameState.stPhase === set.phases.length - 1;
        if (b.timerId) clearInterval(b.timerId);
        ciGameState.stBlitz = null;
        if (isLastPhase) {
          finishStoriesSet();
        } else {
          advanceStoriesPhase();
        }
      }

      // ══ FASE TIPO 'doctor' — SENTENCE DOCTOR (diagnóstico→correção→recall) ══
      // 3 etapas por round (case):
      //  1) Diagnóstico: tocar no token que contém o vício de tradução
      //     (round.errorIndex). Cliques errados só piscam vermelho e somem.
      //  2) Correção: escolher o chunk nativo certo entre fixOptions[]
      //     embaralhadas. Se errar, pula a etapa 3 (igual ao arquivo
      //     original) e mostra o botão de avançar direto.
      //  3) Active recall: digitar em inglês a estrutura aprendida aplicada
      //     a um novo contexto (recallPrompt/recallAnswer/recallAlt?).
      // ══════════════════════════════════════════════════════════════════

      function stStartDoctorRound() {
        ciGameState.stDoctorStep = 1;
        ciGameState.stDoctorErrorFoundIdx = null;
        ciGameState.stDoctorFlashWrongIdx = null;
        ciGameState.stDoctorFixShuffled = null;
        ciGameState.stDoctorFixAnswered = false;
        ciGameState.stDoctorFixSelectedIdx = null;
        ciGameState.stDoctorFixCorrect = null;
        ciGameState.stDoctorRecallAnswered = false;
        ciGameState.stDoctorRecallCorrect = null;
      }

      function stDoctorClickToken(idx) {
        if (ciGameState.stDoctorStep !== 1) return;
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const round = phase.rounds[ciGameState.stDoctorRound];

        if (idx === round.errorIndex) {
          ciGameState.stDoctorErrorFoundIdx = idx;
          // Limpa qualquer flash vermelho de clique errado anterior: se o
          // acerto vier menos de 500ms depois de um clique errado, o
          // setTimeout que limparia o flash não dispara (ele só limpa
          // quando stDoctorStep ainda é 1), e o token errado ficava
          // destacado em vermelho pro resto do round.
          ciGameState.stDoctorFlashWrongIdx = null;
          ciGameState.stDoctorScore += 20;
          ciGameState.stDoctorStep = 2;
          ciGameState.stDoctorFixShuffled = shuffleArr(round.fixOptions);
          renderStoriesPhase();
        } else {
          ciGameState.stDoctorFlashWrongIdx = idx;
          renderStoriesPhase();
          setTimeout(() => {
            // só limpa o flash se ainda estivermos no mesmo round/etapa
            if (ciGameState.stDoctorStep === 1 && ciGameState.stDoctorFlashWrongIdx === idx) {
              ciGameState.stDoctorFlashWrongIdx = null;
              renderStoriesPhase();
            }
          }, 500);
        }
      }

      function stDoctorSelectFix(shuffledIdx) {
        if (ciGameState.stDoctorStep !== 2 || ciGameState.stDoctorFixAnswered) return;
        const opt = ciGameState.stDoctorFixShuffled[shuffledIdx];
        ciGameState.stDoctorFixAnswered = true;
        ciGameState.stDoctorFixSelectedIdx = shuffledIdx;
        ciGameState.stDoctorFixCorrect = opt.correct;

        if (opt.correct) {
          ciGameState.stDoctorScore += 30;
          ciGameState.stDoctorStep = 3;
          /* sem áudio de parabéns */
        }
        renderStoriesPhase();
      }

      function stSubmitDoctorRecall() {
        if (ciGameState.stDoctorStep !== 3 || ciGameState.stDoctorRecallAnswered) return;
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const round = phase.rounds[ciGameState.stDoctorRound];
        const input = document.getElementById('st-doctor-recall-input');
        const val = (input ? input.value : '').trim().toLowerCase();
        const target = round.recallAnswer.toLowerCase();
        const alt = round.recallAlt ? round.recallAlt.toLowerCase() : null;
        const isCorrect = val === target || (alt && val === alt);

        ciGameState.stDoctorRecallAnswered = true;
        ciGameState.stDoctorRecallCorrect = isCorrect;
        if (isCorrect) {
          ciGameState.stDoctorScore += 50;
          /* sem áudio de parabéns */
        }
        renderStoriesPhase();
      }

      function renderStoriesDoctorPhase(set, phase, phaseIdx, total) {
        const container = document.getElementById('cig-content');
        const rounds = phase.rounds;
        const roundIdx = ciGameState.stDoctorRound;
        const round = rounds[roundIdx];
        const totalRounds = rounds.length;
        const step = ciGameState.stDoctorStep;
        const stPh = (ciGameState.stPhaseStats && ciGameState.stPhaseStats[phaseIdx]) || { correct: 0, total: 0 };

        const pips = set.phases
          .map((_, i) => {
            let bg = 'var(--border)';
            if (i <= phaseIdx) bg = set.color;
            return `<div style="flex:1;height:4px;border-radius:2px;background:${bg};opacity:${i <= phaseIdx ? 1 : 0.3};transition:background 0.3s"></div>`;
          })
          .join('');

        const stepLabels = { 1: 'ETAPA 1 • DIAGNÓSTICO DE ERRO', 2: 'ETAPA 2 • CORREÇÃO NATIVA', 3: 'ETAPA 3 • EXTRAÇÃO & ACTIVE RECALL' };
        const stepInstructions = {
          1: 'Toque na palavra ou trecho abaixo que contém o erro / vício de tradução:',
          2: 'Excelente diagnóstico! Agora escolha o chunk nativo correto para substituir o erro:',
          3: 'Para consolidar na memória, aplique a estrutura aprendida neste novo contexto:',
        };

        // Etapa 1 — tokens clicáveis da frase
        const tokensHtml = round.tokens
          .map((tok, idx) => {
            let style = 'background:rgba(255,255,255,0.03);border:1px solid var(--border2);color:var(--ink);padding:8px 12px;border-radius:6px;font-size:14px;font-weight:600;cursor:pointer;';
            if (ciGameState.stDoctorErrorFoundIdx === idx) {
              style = 'background:var(--green-strong);border:1px solid var(--a1);color:var(--ink);padding:8px 12px;border-radius:6px;font-size:14px;font-weight:700;cursor:default;';
            } else if (ciGameState.stDoctorFlashWrongIdx === idx) {
              style = 'background:var(--red-strong);border:1px solid var(--red);color:var(--ink);padding:8px 12px;border-radius:6px;font-size:14px;font-weight:700;cursor:pointer;';
            } else if (step !== 1) {
              style += 'opacity:0.5;cursor:default;';
            }
            return `<span onclick="${step === 1 && ciGameState.stDoctorErrorFoundIdx === null ? `stDoctorClickToken(${idx})` : ''}" style="${style}">${tok}</span>`;
          })
          .join('');

        // Etapa 2 — opções de correção (fixOptions embaralhadas)
        let fixHtml = '';
        if (step >= 2 && ciGameState.stDoctorFixShuffled) {
          fixHtml = ciGameState.stDoctorFixShuffled
            .map((opt, oi) => {
              let style = 'width:100%;text-align:left;padding:12px 14px;min-height:48px;font-size:14px;font-weight:600;font-family:"Barlow",sans-serif;border:1px solid var(--border);background:var(--surface2);color:var(--ink);cursor:pointer;margin-bottom:8px;display:block;border-radius:8px;';
              if (ciGameState.stDoctorFixAnswered) {
                if (opt.correct) {
                  style += 'background:var(--green-strong);border-color:var(--a1);color:#fff;font-weight:700;';
                } else if (oi === ciGameState.stDoctorFixSelectedIdx) {
                  style += 'background:var(--red-strong);border-color:var(--red);color:#fff;';
                } else {
                  style += 'opacity:0.4;';
                }
              }
              return `<button onclick="${ciGameState.stDoctorFixAnswered ? '' : `stDoctorSelectFix(${oi})`}" style="${style}">${opt.text}</button>`;
            })
            .join('');
        }

        const isLastRound = roundIdx === totalRounds - 1;
        const isLastPhase = phaseIdx === total - 1;
        const nextLabel = isLastRound ? (isLastPhase ? 'VER RESULTADO ✓' : 'PRÓXIMA FASE →') : 'PRÓXIMO CASO →';

        // Etapa 2 errada → feedback de correção + botão avançar (pula etapa 3)
        let step2FeedbackHtml = '';
        if (step === 2 && ciGameState.stDoctorFixAnswered && !ciGameState.stDoctorFixCorrect) {
          step2FeedbackHtml = `
                <div style="margin-top:14px;border:1px solid var(--red2);background:var(--red-dim);padding:16px 18px;border-radius:8px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;color:var(--red2);letter-spacing:1px;margin-bottom:8px">✕ NECESSITA REVISÃO</div>
                  <div style="font-size:13px;color:var(--ink2);line-height:1.6">${round.explanation}</div>
                  <div style="display:flex;justify-content:flex-end;margin-top:14px">
                    <button onclick="stNextDoctorRound()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer;border-radius:6px">${nextLabel}</button>
                  </div>
                </div>`;
        }

        // Etapa 3 — active recall
        let recallHtml = '';
        if (step === 3) {
          if (!ciGameState.stDoctorRecallAnswered) {
            recallHtml = `
                <div style="background:var(--surface2);border:1px solid var(--gold);border-radius:8px;padding:14px;margin-top:14px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--gold);text-transform:uppercase;margin-bottom:6px">Etapa 3 • Extração &amp; Aplicação Prática</div>
                  <div style="font-size:14px;font-weight:600;color:var(--ink);line-height:1.4;margin-bottom:10px">${round.recallPrompt}</div>
                  <div style="display:flex;gap:8px">
                    <input type="text" id="st-doctor-recall-input" placeholder="Digite o termo em inglês..." autocomplete="off" style="flex:1;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:10px 12px;border-radius:6px;font-family:'Barlow',sans-serif;font-size:14px;outline:none">
                    <button onclick="stSubmitDoctorRecall()" style="background:var(--gold);color:#1a1410;border:none;padding:0 18px;border-radius:6px;font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;cursor:pointer">Validar</button>
                  </div>
                </div>`;
          } else {
            const isCorrect = ciGameState.stDoctorRecallCorrect;
            const feedbackBody = isCorrect ? `<b>Perfeito!</b> Você extraiu e aplicou a estrutura corretamente.<br><br>${round.explanation}` : `<b>Resposta esperada:</b> '${round.recallAnswer}'<br><br>${round.explanation}`;
            recallHtml = `
                <div style="margin-top:14px;border:1px solid ${isCorrect ? 'var(--a1)' : 'var(--red2)'};background:${isCorrect ? 'var(--green-dim)' : 'var(--red-dim)'};padding:16px 18px;border-radius:8px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;color:${isCorrect ? 'var(--a1)' : 'var(--red2)'};letter-spacing:1px;margin-bottom:8px">${isCorrect ? '✓ DOMÍNIO CONCLUÍDO' : '✕ NECESSITA REVISÃO'}</div>
                  <div style="font-size:13px;color:var(--ink2);line-height:1.6">${feedbackBody}</div>
                  <div style="display:flex;justify-content:flex-end;margin-top:14px">
                    <button onclick="stNextDoctorRound()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer;border-radius:6px">${nextLabel}</button>
                  </div>
                </div>`;
          }
        }

        container.innerHTML = `
                <button onclick="stExitDoctor()" style="background:transparent;border:none;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;padding:0;margin-bottom:18px">← TODOS OS SETS</button>

                <!-- header -->
                <div style="background:${set.color};padding:14px 20px;display:flex;align-items:center;justify-content:space-between;margin-bottom:0">
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${phase.stageLabel || set.word}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">FASE ${phase.phase} DE ${total}</div>
                  </div>
                  <div style="display:flex;gap:6px">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">✓ ${stPh.correct}/${stPh.total}</span>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;padding:4px 10px;background:rgba(255,255,255,0.2);color:#fff;letter-spacing:1.5px;text-transform:uppercase">${roundIdx + 1}/${totalRounds}</span>
                  </div>
                </div>

                <!-- progress pips -->
                <div style="display:flex;gap:3px;margin-bottom:20px">${pips}</div>

                <!-- corpo -->
                <div style="background:var(--surface);border:1px solid var(--border);padding:20px 20px 24px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--gold);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">${stepLabels[step]}</div>
                  <div style="font-size:13px;color:var(--ink3);line-height:1.5;margin-bottom:14px">${stepInstructions[step]}</div>

                  <div style="background:var(--bg2);border:1px solid var(--border);border-radius:8px;padding:16px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin-bottom:16px;min-height:60px">${tokensHtml}</div>

                  ${fixHtml}
                  ${step2FeedbackHtml}
                  ${recallHtml}
                </div>`;
      }

      function stExitDoctor() {
        // neutraliza qualquer setTimeout de "flash" de token errado ainda pendente
        ciGameState.stDoctorFlashWrongIdx = null;
        renderCIStoriesGame();
      }

      function stNextDoctorRound() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const phase = set.phases[ciGameState.stPhase];
        const totalRounds = phase.rounds.length;
        const isLastRound = ciGameState.stDoctorRound === totalRounds - 1;

        // 1 case = 1 tentativa; só conta como acerto se corrigiu E recordou certo
        const roundSuccess = ciGameState.stDoctorFixCorrect === true && ciGameState.stDoctorRecallCorrect === true;
        stRecordPhaseAttempt(ciGameState.stPhase, roundSuccess);

        if (!isLastRound) {
          ciGameState.stDoctorRound++;
          stStartDoctorRound();
          renderStoriesPhase();
          typeof scrollToCIContent !== 'undefined' && scrollToCIContent();
          return;
        }

        // fim das rounds desta fase — segue para a próxima fase (ou fecha o set)
        const isLastPhase = ciGameState.stPhase === set.phases.length - 1;
        ciGameState.stDoctorRound = 0;
        stStartDoctorRound();
        ciGameState.stDoctorScore = 0;
        if (isLastPhase) {
          finishStoriesSet();
        } else {
          advanceStoriesPhase();
        }
      }

      // ── IMPROVEMENT 5G: "NOS TRÊS TEMPOS" — TIMED PHASE ──────────────────
      const ST_TENSE_LABELS = ['Passado', 'Presente', 'Futuro'];

      function renderStoriesTimedPhaseIntro() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const container = document.getElementById('cig-content');
        const word = set.word;

        // Build 3 example sentences (past/present/future) from existing feedback example as a base, with light tense markers
        const examples = [`Yesterday, I finally understood what "${word.toLowerCase()}" really meant in that conversation.`, `Right now, this is exactly what "${word.toLowerCase()}" feels like for me.`, `Next time this happens, I'll know exactly how to use "${word.toLowerCase()}".`];

        container.innerHTML = `
                <div style="background:${set.color};padding:14px 20px;margin-bottom:0">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${set.emoji} ${set.word}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">⏱️ NOS TRÊS TEMPOS</div>
                </div>
                <div style="background:var(--surface);border:1px solid var(--border);padding:22px 20px">
                  <div style="font-size:13px;color:var(--ink3);line-height:1.7;margin-bottom:16px">Veja "<strong style="color:${set.color}">${word}</strong>" em três tempos verbais. Depois, você terá <strong>25 segundos por tempo</strong> para escrever sua própria frase usando a expressão nesse tempo.</div>
                  ${examples.map((ex, i) => `<div style="background:var(--bg2);border-left:3px solid ${set.color};padding:10px 14px;margin-bottom:8px"><span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">${ST_TENSE_LABELS[i]}</span><div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:14px;font-style:italic;color:var(--ink2);margin-top:3px">${ex}</div></div>`).join('')}
                  <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px">
                    <button onclick="stSkipTimedPhase()" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">PULAR</button>
                    <button onclick="stStartTimedPhase()" style="background:${set.color};border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">COMEÇAR ⏱️</button>
                  </div>
                </div>`;
        scrollToCIContent && scrollToCIContent();
      }

      function stSkipTimedPhase() {
        renderCIStoriesGame();
      }

      function stStartTimedPhase() {
        ciGameState.stTimed = { active: true, tenseIdx: 0, inputs: ['', '', ''], timeLeft: 25, timerId: null, submitted: [false, false, false], aiFeedback: [null, null, null], aiLoading: false };
        stRunTimedTimer();
        renderStoriesTimedPhase();
      }

      function stRunTimedTimer() {
        const st = ciGameState.stTimed;
        if (st.timerId) clearInterval(st.timerId);
        st.timerId = setInterval(() => {
          st.timeLeft -= 1;
          if (st.timeLeft <= 0) {
            clearInterval(st.timerId);
            st.timerId = null;
            stSubmitTimedSlot(true);
            return;
          }
          // update only the timer display to avoid full re-render flicker
          const el = document.getElementById('st-timed-countdown');
          if (el) el.textContent = st.timeLeft + 's';
        }, 1000);
      }

      function renderStoriesTimedPhase() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const container = document.getElementById('cig-content');
        const st = ciGameState.stTimed;
        const i = st.tenseIdx;
        const word = set.word;

        const pips = [0, 1, 2].map((idx) => `<div style="flex:1;height:4px;border-radius:2px;background:${idx <= i ? set.color : 'var(--border)'};opacity:${idx <= i ? 1 : 0.3}"></div>`).join('');

        container.innerHTML = `
                <div style="background:${set.color};padding:14px 20px;margin-bottom:0">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${set.emoji} ${word}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">⏱️ ${ST_TENSE_LABELS[i].toUpperCase()} (${i + 1}/3)</div>
                </div>
                <div style="display:flex;gap:3px;margin:14px 0 20px">${pips}</div>
                <div style="background:var(--surface);border:1px solid var(--border);padding:22px 20px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
                    <div style="font-size:13px;color:var(--ink3)">Escreva uma frase no <strong>${ST_TENSE_LABELS[i].toLowerCase()}</strong> usando "<strong style="color:${set.color}">${word}</strong>".</div>
                    <div id="st-timed-countdown" style="font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:900;color:${set.color}">${st.timeLeft}s</div>
                  </div>
                  <textarea id="st-timed-input" placeholder="Type your sentence in English..." style="width:100%;min-height:70px;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:12px 14px;font-size:14px;font-family:'Barlow',sans-serif;outline:none;resize:vertical;box-sizing:border-box">${st.inputs[i]}</textarea>
                  <div style="display:flex;justify-content:flex-end;margin-top:10px">
                    <button onclick="stSubmitTimedSlot(false)" style="background:${set.color};border:none;color:#fff;padding:10px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">ENVIAR →</button>
                  </div>
                </div>`;
        scrollToCIContent && scrollToCIContent();
      }

      function stSubmitTimedSlot(expired) {
        const st = ciGameState.stTimed;
        if (st.timerId) {
          clearInterval(st.timerId);
          st.timerId = null;
        }
        const inp = document.getElementById('st-timed-input');
        st.inputs[st.tenseIdx] = inp ? inp.value : st.inputs[st.tenseIdx];
        st.submitted[st.tenseIdx] = true;
        if (st.tenseIdx < 2) {
          st.tenseIdx += 1;
          st.timeLeft = 25;
          stRunTimedTimer();
          renderStoriesTimedPhase();
        } else {
          stEvaluateTimedSentences();
        }
      }

      async function stEvaluateTimedSentences() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const st = ciGameState.stTimed;
        st.aiLoading = true;
        renderStoriesTimedSummary();
        try {
          const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: 'claude-sonnet-4-6',
              max_tokens: 1000,
              system: 'You are an English fluency evaluator. The user is a Brazilian Portuguese speaker learning English. They wrote 3 sentences using a target expression — one in past tense, one in present, one in future. Evaluate the naturalness of each of the 3 sentences separately and briefly. Respond in Brazilian Portuguese, clearly separating feedback for sentence 1 (past), 2 (present), and 3 (future).',
              messages: [{ role: 'user', content: `Target expression: "${set.word}"\nPast: "${st.inputs[0]}"\nPresent: "${st.inputs[1]}"\nFuture: "${st.inputs[2]}"` }],
            }),
          });
          const data = await response.json();
          const text = (data.content || [])
            .map((b) => b.text || '')
            .join('\n')
            .trim();
          st.aiFeedback = text || 'Não foi possível obter a avaliação agora.';
        } catch (e) {
          st.aiFeedback = 'Não foi possível obter a avaliação agora.';
        }
        st.aiLoading = false;
        if (!ciGameState.stProgress[set.id]) ciGameState.stProgress[set.id] = {};
        ciGameState.stProgress[set.id].timedDone = true;
        renderStoriesTimedSummary();
      }

      function renderStoriesTimedSummary() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const container = document.getElementById('cig-content');
        const st = ciGameState.stTimed;

        const sentencesHtml = [0, 1, 2]
          .map(
            (i) => `
                <div style="background:var(--bg2);border-left:3px solid ${set.color};padding:10px 14px;margin-bottom:8px">
                  <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">${ST_TENSE_LABELS[i]}</span>
                  <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:14px;font-style:italic;color:var(--ink);margin-top:3px">${st.inputs[i] || '(em branco)'}</div>
                </div>`
          )
          .join('');

        const fbBlock = st.aiLoading
          ? `<div style="margin-top:14px;padding:14px 15px;background:var(--surface);border:1px solid var(--border);border-left:3px solid ${set.color};font-size:13px;color:var(--ink3)">⏳ Avaliando suas 3 frases...</div>`
          : `<div style="margin-top:14px;padding:14px 15px;background:var(--surface);border:1px solid var(--border);border-left:3px solid ${set.color};font-size:13px;color:var(--ink2);line-height:1.8">${String(st.aiFeedback || '').replace(/\n/g, '<br>')}</div>`;

        container.innerHTML = `
                <div style="background:${set.color};padding:14px 20px;margin-bottom:0">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${set.emoji} ${set.word}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">📋 RESUMO — NOS TRÊS TEMPOS</div>
                </div>
                <div style="background:var(--surface);border:1px solid var(--border);padding:22px 20px">
                  ${sentencesHtml}
                  ${fbBlock}
                  <div style="display:flex;justify-content:flex-end;margin-top:18px">
                    <button onclick="renderCIStoriesGame()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">← TODOS OS SETS</button>
                  </div>
                </div>`;
        scrollToCIContent && scrollToCIContent();
      }

      function selectStoriesAnswer(optionIdx) {
        if (ciGameState.stAnswer !== null) return;
        ciGameState.stAnswer = optionIdx;
        const phase = STORIES_SETS[ciGameState.stSetIdx].phases[ciGameState.stPhase];
        const v = getActiveVariant(phase, ciGameState.stPhase);
        if (optionIdx === v.correct) {
          /* sem áudio de parabéns */
        }
        // Fase genérica de múltipla escolha: registra a tentativa no
        // resumo final, igual às outras 5 mecânicas (construction,
        // scenario, chunks, blitz, doctor) já fazem. Sem isso, uma fase
        // desse tipo simplesmente não aparece no relatório de fim de set.
        stRecordPhaseAttempt(ciGameState.stPhase, optionIdx === v.correct);
        renderStoriesPhase();
      }

      function advanceStoriesPhase() {
        ciGameState.stPhase++;
        ciGameState.stAnswer = null;
        ciGameState.stFeedbackShown = false;
        ciGameState.stWritingInput = '';
        ciGameState.stWritingSubmitted = false;
        ciGameState.stWritingRating = null;
        renderStoriesPhase();
        typeof scrollToCIContent !== 'undefined' && scrollToCIContent();
      }

      // ── IMPROVEMENT 5D: LIVING PROGRESSION — RANDOM RECALL ───────────────
      const ST_RECALL_COOLDOWN_MS = 48 * 60 * 60 * 1000; // 48h

      function stCheckRecallDue() {
        if (ciGameState.stRecallActive) return false; // avoid re-trigger loop after answering
        const now = Date.now();
        const due = storiesRecallBank.filter((r) => now - r.timestamp > ST_RECALL_COOLDOWN_MS);
        if (due.length === 0) return false;
        ciGameState.stRecallItems = stBuildRecallItems(due);
        if (ciGameState.stRecallItems.length === 0) return false;
        ciGameState.stRecallIdx = 0;
        ciGameState.stRecallInput = '';
        ciGameState.stRecallAnswered = false;
        return true;
      }

      function stBuildRecallItems(dueEntries) {
        // Pull sentences from existing phase data of the corresponding sets, blanking out the target expression.
        const items = [];
        dueEntries.forEach((entry) => {
          const set = STORIES_SETS.find((s) => s.id === entry.setId);
          if (!set) return;
          // find a phase with a usable example sentence
          const candidatePhases = set.phases.filter((p) => p.feedback && p.feedback.example);
          if (candidatePhases.length === 0) return;
          const phase = candidatePhases[Math.floor(Math.random() * candidatePhases.length)];
          const example = phase.feedback.example;
          const target = phase.feedback.result.replace('✅', '').trim();
          // Try to blank the target text inside the example (case-insensitive); fallback to set.word
          const blankWord = example.toLowerCase().includes(target.toLowerCase()) ? target : set.word;
          const re = new RegExp(blankWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
          if (re.test(example)) {
            items.push({
              setId: set.id,
              color: set.color,
              sentence: example.replace(re, '_____'),
              answer: blankWord,
              translation: phase.feedback.translation || '',
            });
          }
        });
        // limit to 3–5 items
        const shuffled = shuffleArr(items);
        return shuffled.slice(0, Math.min(5, Math.max(3, shuffled.length)));
      }

      function renderStoriesRecallScreen() {
        ciGameState.stRecallActive = true;
        const container = document.getElementById('cig-content');
        const items = ciGameState.stRecallItems;
        const idx = ciGameState.stRecallIdx;

        if (!items.length || idx >= items.length) {
          // finished
          container.innerHTML = `
                  <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid var(--gold);padding:40px 28px;text-align:center">
                    <div style="font-size:40px;margin-bottom:10px">⚡</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;color:var(--ink);margin-bottom:8px">Revisão Relâmpago concluída!</div>
                    <div style="font-size:13px;color:var(--ink3);margin-bottom:22px">Você revisou expressões de sets anteriores. Hora de continuar.</div>
                    <button onclick="ciGameState.stRecallActive=false;renderCIStoriesGame()" style="background:var(--gold);border:none;color:#2a1c00;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">VER SETS →</button>
                  </div>`;
          scrollToCIContent && scrollToCIContent();
          return;
        }

        const item = items[idx];
        const answered = ciGameState.stRecallAnswered;
        const isCorrect = answered && ciGameState.stRecallInput.trim().toLowerCase() === item.answer.toLowerCase();

        container.innerHTML = `
                <div style="background:var(--gold);padding:14px 20px;margin-bottom:0">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(0,0,0,0.55);margin-bottom:2px">⚡ REVISÃO RELÂMPAGO</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#2a1c00;letter-spacing:1px">${idx + 1} / ${items.length}</div>
                </div>
                <div style="background:var(--surface);border:1px solid var(--border);padding:22px 20px">
                  <div style="font-size:12px;color:var(--ink4);margin-bottom:14px">Complete a frase com a expressão que falta:</div>
                  <div style="background:var(--bg2);border-left:3px solid ${item.color};padding:14px 16px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink);line-height:1.8;margin-bottom:16px">${item.sentence}</div>
                  <input type="text" id="st-recall-input" value="${ciGameState.stRecallInput}" ${answered ? 'disabled' : ''} placeholder="type the missing expression..." style="width:100%;background:${answered ? 'var(--bg2)' : 'var(--bg)'};border:1px solid var(--border);color:var(--ink);padding:11px 14px;font-size:14px;font-family:'Barlow',sans-serif;outline:none;box-sizing:border-box" oninput="ciGameState.stRecallInput=this.value" onkeydown="if(event.key==='Enter')stSubmitRecall()">
                  ${!answered ? `<div style="display:flex;justify-content:flex-end;margin-top:10px"><button onclick="stSubmitRecall()" style="background:${item.color};border:none;color:#fff;padding:9px 22px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">VERIFICAR →</button></div>` : ''}
                  ${
                    answered
                      ? `<div style="margin-top:14px;padding:11px 15px;background:${isCorrect ? 'rgba(45,106,79,0.06)' : 'var(--red-dim)'};border-left:3px solid ${isCorrect ? '#2d6a4f' : 'var(--red)'};font-size:13px;color:${isCorrect ? '#2d6a4f' : 'var(--red2)'};line-height:1.8">${isCorrect ? '✓ Correto!' : '✗ Resposta: <strong>' + item.answer + '</strong>'}${item.translation ? '<div style="font-size:12px;color:var(--ink4);margin-top:4px">' + item.translation + '</div>' : ''}</div>
                    <div style="display:flex;justify-content:flex-end;margin-top:14px"><button onclick="stNextRecall()" style="background:${item.color};color:#fff;border:none;padding:9px 24px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">PRÓXIMA →</button></div>`
                      : ''
                  }
                </div>`;
        scrollToCIContent && scrollToCIContent();
      }

      function stSubmitRecall() {
        if (ciGameState.stRecallAnswered) return;
        const inp = document.getElementById('st-recall-input');
        ciGameState.stRecallInput = inp ? inp.value : ciGameState.stRecallInput;
        ciGameState.stRecallAnswered = true;
        renderStoriesRecallScreen();
      }

      function stNextRecall() {
        ciGameState.stRecallIdx += 1;
        ciGameState.stRecallInput = '';
        ciGameState.stRecallAnswered = false;
        // mark recalled items as freshly seen
        const item = ciGameState.stRecallItems[ciGameState.stRecallIdx - 1];
        if (item) {
          storiesRecallBank.forEach((r) => {
            if (r.setId === item.setId) r.timestamp = Date.now();
          });
          typeof saveStore !== 'undefined' && saveStore(store);
        }
        renderStoriesRecallScreen();
      }

      // Conselho breve por fase, mostrado quando ela é a "que mais precisa de
      // atenção" no resumo final. Indexado por TIPO de fase (não por
      // posição no array) — assim continua correto mesmo se um set futuro
      // tiver as fases em outra ordem ou não usar todos os 5 tipos.
      const ST_PHASE_ADVICE = {
        construction: 'revise a ordem das palavras e as preposições de tempo (at / on / in the) antes de validar.',
        scenario: 'releia o cenário e a fala com calma — a frase certa soa natural, não é tradução literal.',
        chunks: 'preste atenção no chunk de cada etapa — a estrutura nativa raramente é a tradução palavra por palavra.',
        blitz: 'não tente adivinhar rápido demais — leia a frase toda antes de escolher, mesmo com o tempo correndo.',
        doctor: 'releia a frase e ache o vício de tradução com calma antes de corrigir e aplicar a estrutura num novo contexto.',
      };

      // Agrega as fases pra tela de resultado: acertos totais, erros
      // totais, taxa de acerto geral, detalhe por fase, e qual fase teve
      // a PIOR TAXA de erro (não erro absoluto — fases com mais rounds,
      // como blitz, não devem ser injustamente apontadas só por terem
      // mais chances de errar). Espelha o mesmo formato usado no resumo
      // do Central Music (mjBuildJourneySummary).
      // Fonte dos números: store.stPhaseHistory (persistido, acumula de
      // TODAS as tentativas já feitas nesse set) — não o contador da
      // sessão atual, que reseta a cada vez que o set é reaberto.
      function stBuildStoriesSummary(set) {
        const history = stGetPhaseHistory(set);
        const sessionLabels = ciGameState.stPhaseStats || [];
        const phases = set.phases.map((p, idx) => {
          const h = history[idx] || { correct: 0, total: 0 };
          const label = (sessionLabels[idx] && sessionLabels[idx].label) || (p.stageLabel ? p.stageLabel.replace(/^ESTÁGIO \d+ • /, '') : 'Fase ' + p.phase);
          return {
            idx,
            type: p.type,
            label,
            correct: h.correct,
            total: h.total,
            errors: h.total - h.correct,
          };
        });
        const totalCorrect = phases.reduce((sum, p) => sum + p.correct, 0);
        const totalAttempts = phases.reduce((sum, p) => sum + p.total, 0);
        const totalErrors = totalAttempts - totalCorrect;
        const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 100;
        let worst = null;
        let worstRate = -1;
        phases.forEach((p) => {
          if (p.total === 0 || p.errors === 0) return;
          const rate = p.errors / p.total;
          if (rate > worstRate) {
            worst = p;
            worstRate = rate;
          }
        });
        const hasErrors = totalErrors > 0;
        return { phases, totalCorrect, totalAttempts, totalErrors, accuracy, worst, hasErrors, advice: worst ? ST_PHASE_ADVICE[worst.type] || '' : '' };
      }

      function finishStoriesSet() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const container = document.getElementById('cig-content');

        if (store.done) store.done['stories-' + set.id] = true;
        typeof saveStore !== 'undefined' && saveStore(store);
        typeof updateStats !== 'undefined' && updateStats();

        // Improvement 5D: register this set's target expression in the living recall bank
        const alreadyLogged = storiesRecallBank.some((r) => r.setId === set.id);
        if (!alreadyLogged) {
          storiesRecallBank.push({ expression: set.word, setId: set.id, timestamp: Date.now() });
        } else {
          storiesRecallBank.forEach((r) => {
            if (r.setId === set.id) r.timestamp = Date.now();
          });
        }
        typeof saveStore !== 'undefined' && saveStore(store);

        const summary = stBuildStoriesSummary(set);
        const totalPhases = set.phases.length;
        const phaseRows = summary.phases
          .map((p) => {
            const pct2 = p.total ? Math.round((p.correct / p.total) * 100) : 0;
            const fillClass = !p.total ? '' : pct2 >= 80 ? '' : pct2 >= 50 ? ' warn' : ' bad';
            return `<div class="mjres-phase-row">
                      <div class="mjres-phase-top">
                        <span class="mjres-phase-name">${p.label}</span>
                        <span class="mjres-phase-frac">${p.correct}/${p.total}</span>
                      </div>
                      <div class="mjres-phase-track"><div class="mjres-phase-fill${fillClass}" style="width:${pct2}%"></div></div>
                    </div>`;
          })
          .join('');
        const attentionHtml = summary.hasErrors
          ? `<div class="mjres-attention">
               <span class="mjres-attention-label">⚠️ Fase que mais precisa de atenção</span>
               <strong>${summary.worst.label}</strong> — ${summary.worst.errors} erro(s) de ${summary.worst.total}. ${summary.advice}
             </div>`
          : `<div class="mjres-attention ok">
               <span class="mjres-attention-label">✓ Sem erros nesta jornada</span>
               <strong>${set.word}</strong> dominado em todas as fases — nenhum erro registrado. Excelente!
             </div>`;

        container.innerHTML = `
                <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid ${set.color};padding:40px 28px 32px;text-align:center">
                  <div style="font-size:52px;margin-bottom:12px">${set.emoji}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:20px">${totalPhases}/${totalPhases} FASES COMPLETAS · ${set.word}</div>

                  <div class="mjres-stat-grid">
                    <div class="mjres-stat"><div class="mjres-stat-value">${summary.totalCorrect}/${summary.totalAttempts}</div><div class="mjres-stat-label">Acertos Totais</div></div>
                    <div class="mjres-stat"><div class="mjres-stat-value">${summary.totalErrors}</div><div class="mjres-stat-label">Erros Totais</div></div>
                    <div class="mjres-stat"><div class="mjres-stat-value">${summary.accuracy}%</div><div class="mjres-stat-label">Taxa de Acerto</div></div>
                  </div>

                  <div class="mjres-phase-list">${phaseRows}</div>

                  ${attentionHtml}

                  <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);max-width:440px;margin:0 auto 24px;line-height:1.7">
                    Você explorou todas as variações de <strong>${set.word}</strong> — do uso mais básico ao mais expressivo. É assim que nativos realmente falam.
                  </div>
                  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                    <button onclick="openStoriesSet(${ciGameState.stSetIdx})"
                      style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">
                      JOGAR NOVAMENTE
                    </button>
                    ${
                      set.blindTest
                        ? `<button onclick="renderStoriesBlindTest()"
                      style="background:${set.color};border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">
                      CONTINUAR → FASE ${totalPhases + 1}
                    </button>`
                        : `<button onclick="renderCIStoriesGame()"
                      style="background:${set.color};border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">
                      ← TODOS OS SETS
                    </button>`
                    }
                  </div>
                </div>`;
        typeof scrollToCIContent !== 'undefined' && scrollToCIContent();
      }

      // ── IMPROVEMENT 5E: PHASE 11 — BLIND TEST ────────────────────────────
      function renderStoriesBlindTest() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const container = document.getElementById('cig-content');
        const bt = set.blindTest;
        const submitted = ciGameState.stBlindSubmitted;

        const modelsHtml = submitted
          ? `<div style="margin-top:16px;background:var(--bg2);border:1px solid var(--border);padding:16px 18px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">2 respostas nativas pré-escritas</div>
                    ${bt.modelResponses.map((m) => `<div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);font-style:italic;line-height:1.7;margin-bottom:8px;padding-left:10px;border-left:2px solid ${set.color}">${m}</div>`).join('')}
                  </div>`
          : '';

        const nextBtn = submitted
          ? `<div style="margin-top:18px;display:flex;justify-content:flex-end">
                    <button onclick="renderStoriesConstellation()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">CONTINUAR →</button>
                  </div>`
          : '';

        container.innerHTML = `
                <div style="background:${set.color};padding:14px 20px;margin-bottom:0">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${set.emoji} ${set.word}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">FASE ${set.phases.length + 1} — 🕶️ TESTE CEGO</div>
                </div>
                <div style="background:var(--surface);border:1px solid var(--border);padding:22px 20px">
                  <div style="font-size:12px;color:var(--ink4);margin-bottom:14px;font-family:'Barlow Condensed',sans-serif;letter-spacing:1px;text-transform:uppercase">Cenário nunca visto · sem opções, sem dicas</div>
                  <div style="background:var(--bg2);border-left:3px solid ${set.color};padding:14px 16px;font-size:14px;color:var(--ink2);line-height:1.8;margin-bottom:18px">${bt.scenario}</div>
                  <div style="font-size:12px;color:var(--ink4);margin-bottom:8px">Escreva como você responderia naturalmente, usando <strong style="color:${set.color}">"${set.word}"</strong>.</div>
                  <textarea id="st-blind-input" ${submitted ? 'disabled' : ''} placeholder="Type your response in English..." style="width:100%;min-height:90px;background:${submitted ? 'var(--bg2)' : 'var(--bg)'};border:1px solid var(--border);color:var(--ink);padding:12px 14px;font-size:14px;font-family:'Barlow',sans-serif;outline:none;resize:vertical;box-sizing:border-box">${ciGameState.stBlindInput}</textarea>
                  ${
                    !submitted
                      ? `<div style="display:flex;justify-content:flex-end;margin-top:10px">
                    <button onclick="stSubmitBlindTest()" style="background:${set.color};border:none;color:#fff;padding:10px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">ENVIAR →</button>
                  </div>`
                      : ''
                  }
                  ${modelsHtml}
                  ${nextBtn}
                </div>`;
        scrollToCIContent && scrollToCIContent();
      }

      function stSubmitBlindTest() {
        const inp = document.getElementById('st-blind-input');
        ciGameState.stBlindInput = inp ? inp.value : ciGameState.stBlindInput;
        ciGameState.stBlindSubmitted = true;
        const set = STORIES_SETS[ciGameState.stSetIdx];
        if (!ciGameState.stProgress[set.id]) ciGameState.stProgress[set.id] = {};
        ciGameState.stProgress[set.id].blindTestDone = true;
        ciGameState.stProgress[set.id].blindTestAnswer = ciGameState.stBlindInput;
        renderStoriesBlindTest();
      }

      // ── IMPROVEMENT 5F: CONSTELLATION SCREEN ─────────────────────────────
      function renderStoriesConstellation() {
        const set = STORIES_SETS[ciGameState.stSetIdx];
        const container = document.getElementById('cig-content');
        const rel = set.relatedExpressions || [];

        const cards = rel
          .map((r) => {
            const targetIdx = r.setId ? STORIES_SETS.findIndex((s) => s.id === r.setId) : -1;
            const available = targetIdx !== -1;
            return `<div onclick="${available ? `openStoriesSet(${targetIdx})` : ''}" style="background:var(--surface);border:1px solid ${available ? set.color : 'var(--border)'};padding:18px 16px;text-align:center;cursor:${available ? 'pointer' : 'default'};opacity:${available ? 1 : 0.55};transition:transform 0.15s" ${available ? `onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform=''"` : ''}>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:${available ? set.color : 'var(--ink4)'};margin-bottom:6px">${r.label}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">${available ? 'Abrir Set →' : 'Em breve'}</div>
                </div>`;
          })
          .join('');

        container.innerHTML = `
                <div style="background:${set.color};padding:14px 20px;margin-bottom:0">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:2px">${set.emoji} ${set.word}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:900;color:#fff;letter-spacing:1px">✨ CONSTELAÇÃO</div>
                </div>
                <div style="background:var(--surface);border:1px solid var(--border);padding:22px 20px">
                  <div style="font-size:13px;color:var(--ink3);line-height:1.7;margin-bottom:18px">"<strong style="color:${set.color}">${set.word}</strong>" faz parte de uma constelação de expressões relacionadas. Explore o território semântico ao redor.</div>
                  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:18px">${cards}</div>
                  <div style="display:flex;justify-content:flex-end">
                    <button onclick="renderStoriesTimedPhaseIntro()" style="background:${set.color};color:#fff;border:none;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;cursor:pointer">CONTINUAR →</button>
                  </div>
                </div>`;
        scrollToCIContent && scrollToCIContent();
      }

      // ── shuffle helper ──
      function shuffleArr(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      }

      // ── CI Game 1: Context Choice (sistema completo, baseado em CC_CONCEPTS) ──
      function renderCIContext() {
        const el = document.getElementById('cig-content');
        if (!el) return;
        const v = ciGameState.cc.view;
        v === 'menu' ? renderCCMenuCI(el) : v === 'summary' ? renderCCSummaryCI(el) : renderCCPhaseCI(el);
      }

      function ciCCTop() {
        const el = document.getElementById('cig-content');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // ── Cards de início do Context Choice: cor, palavra forte e ilustração de cada expressão ──
      var CI_CC_ACCENT = { 'looking-forward': '#b5483a', 'cant-help': '#c4922a', 'used-to': '#52796f', 'end-up': '#1d6fa4' };
      var CI_CC_STRONG = { 'looking-forward': 'forward', 'cant-help': 'help', 'used-to': 'used', 'end-up': 'end' };
      function ciCCAccent(id) {
        return CI_CC_ACCENT[id] || '#1d6fa4';
      }
      function ciCCChunkHtml(concept) {
        var words = String(concept.chunk || '').split(' ');
        var strong = CI_CC_STRONG[concept.id];
        if (!strong) {
          strong = words.slice().sort(function (a, b) { return b.length - a.length; })[0];
        }
        return words
          .map(function (w) {
            var clean = w.replace(/[^A-Za-z']/g, '').toLowerCase();
            return clean === strong ? '<b class="cc-strong">' + w + '</b>' : '<span class="cc-weak">' + w + '</span>';
          })
          .join(' ');
      }
      function ciCCArt(concept) {
        var c = ciCCAccent(concept.id);
        var head = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="' + c + '" fill-opacity="0.13"/>';
        var body;
        if (concept.id === 'looking-forward') {
          body =
            '<rect x="22" y="28" width="56" height="50" rx="7" fill="var(--surface)" stroke="' + c + '" stroke-width="3"/>' +
            '<path d="M22 40V35a7 7 0 0 1 7-7h42a7 7 0 0 1 7 7v5z" fill="' + c + '"/>' +
            '<path d="M36 22v11M64 22v11" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' +
            '<g fill="' + c + '" fill-opacity="0.35"><circle cx="34" cy="52" r="2.6"/><circle cx="46" cy="52" r="2.6"/><circle cx="58" cy="52" r="2.6"/><circle cx="34" cy="64" r="2.6"/><circle cx="46" cy="64" r="2.6"/></g>' +
            '<circle cx="62" cy="64" r="9" fill="none" stroke="' + c + '" stroke-width="3.4"/><circle cx="62" cy="64" r="3.4" fill="' + c + '"/>' +
            '<path d="M80 18l2.2 5.6 5.6 2.2-5.6 2.2L80 33.6l-2.2-5.6-5.6-2.2 5.6-2.2z" fill="#e0ab4a"/>';
        } else if (concept.id === 'cant-help') {
          body =
            '<circle cx="50" cy="52" r="27" fill="#f6d56b" stroke="' + c + '" stroke-width="3"/>' +
            '<path d="M36 46q5-7 10 0M54 46q5-7 10 0" fill="none" stroke="#5a3a12" stroke-width="3" stroke-linecap="round"/>' +
            '<path d="M35 56q15 22 30 0z" fill="#7a2e2e" stroke="#5a3a12" stroke-width="2.4" stroke-linejoin="round"/>' +
            '<path d="M41 62q9 7 18 0q-9-3-18 0z" fill="#e8807a"/>' +
            '<path d="M22 50q-6 8-2 12q6-3 2-12zM78 50q6 8 2 12q-6-3-2-12z" fill="#6ec1e4"/>';
        } else if (concept.id === 'used-to') {
          body =
            '<circle cx="50" cy="52" r="24" fill="var(--surface)" stroke="' + c + '" stroke-width="3.4"/>' +
            '<path d="M50 52V37M50 52l10 6" stroke="' + c + '" stroke-width="3.6" stroke-linecap="round"/>' +
            '<circle cx="50" cy="52" r="2.6" fill="' + c + '"/>' +
            '<g stroke="' + c + '" stroke-opacity="0.45" stroke-width="2.4" stroke-linecap="round"><path d="M50 31v3M50 70v3M29 52h3M68 52h3"/></g>' +
            '<path d="M24 36A33 33 0 0 1 70 22" fill="none" stroke="#e0ab4a" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 7"/>' +
            '<path d="M24 36l-1.5-11M24 36l11-2" fill="none" stroke="#e0ab4a" stroke-width="4" stroke-linecap="round"/>';
        } else if (concept.id === 'end-up') {
          body =
            '<path d="M26 82L26 36" stroke="' + c + '" stroke-opacity="0.35" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round" fill="none"/>' +
            '<path d="M21 26l10 10M31 26l-10 10" stroke="' + c + '" stroke-opacity="0.45" stroke-width="3.4" stroke-linecap="round"/>' +
            '<path d="M26 84C26 64 66 70 56 52C50 42 72 40 70 28" fill="none" stroke="' + c + '" stroke-width="4.5" stroke-linecap="round"/>' +
            '<circle cx="26" cy="84" r="4.4" fill="' + c + '"/>' +
            '<path d="M70 28V12" stroke="' + c + '" stroke-width="3.4" stroke-linecap="round"/><path d="M70 12h16l-4 6 4 6H70z" fill="#e0ab4a" stroke="#a67820" stroke-width="1.6" stroke-linejoin="round"/>';
        } else {
          body = '<text x="50" y="62" text-anchor="middle" font-size="40">' + concept.icon + '</text>';
        }
        return head + body + '</svg>';
      }

      // ── Context Choice: perguntas que se alternam a cada clique na expressão ──
      // As variantes ficam em dados/context-choice-variantes.js (CC_VARIANTS). A cada clique
      // no card, cada fase com variantes ainda não respondida passa para a próxima da fila
      // sorteada ao acaso (sem repetir a anterior). Fases já respondidas não mudam, para a
      // revisão continuar mostrando a pergunta que a pessoa realmente respondeu.
      function ciCCScene(concept, idx) {
        var base = concept.phases[idx];
        if (typeof CC_VARIANTS === 'undefined' || !CC_VARIANTS[concept.id]) return base;
        var vs = CC_VARIANTS[concept.id][idx];
        var pick = ciGameState.cc.variantPick && ciGameState.cc.variantPick[concept.id];
        var n = pick ? pick[idx] : 0;
        return vs && n > 0 && vs[n - 1] ? vs[n - 1] : base;
      }
      function ciCCRotate(concept) {
        if (typeof CC_VARIANTS === 'undefined' || !CC_VARIANTS[concept.id]) return;
        var V = CC_VARIANTS[concept.id];
        var cc = ciGameState.cc;
        if (!cc.variantPick) cc.variantPick = {};
        if (!cc.variantPick[concept.id]) cc.variantPick[concept.id] = {};
        var pick = cc.variantPick[concept.id];
        // Guarda a última versão sorteada de cada fase, para não repetir a mesma
        // pergunta duas vezes seguidas (0 = pergunta original, 1..N = variantes).
        var last = {};
        try {
          last = JSON.parse(localStorage.getItem('lingua_cc_last') || '{}') || {};
        } catch (e) {}
        var lc = last[concept.id] || (last[concept.id] = {});
        var finished =
          concept.phases.length > 0 &&
          concept.phases.every(function (_, i) {
            return cc.answered[concept.id + '-' + i] !== undefined;
          });
        Object.keys(V).forEach(function (k) {
          var i = +k;
          var key = concept.id + '-' + i;
          if (finished) delete cc.answered[key];
          if (cc.answered[key] === undefined) {
            var total = V[k].length + 1;
            // Sorteia só entre as versões ainda não vistas neste ciclo (e nunca a última jogada).
            // Quando todas já apareceram, o ciclo recomeça. Assim a pessoa vê TODAS as alternativas.
            var seenAll = last[concept.id + ':vistas'] || (last[concept.id + ':vistas'] = {});
            var seen = seenAll[i] || (seenAll[i] = []);
            var pool = [];
            for (var t = 0; t < total; t++) if (seen.indexOf(t) < 0 && t !== lc[i]) pool.push(t);
            if (!pool.length) {
              seen.length = 0;
              for (var u = 0; u < total; u++) if (u !== lc[i]) pool.push(u);
            }
            var n = total > 1 ? pool[Math.floor(Math.random() * pool.length)] : 0;
            seen.push(n);
            pick[i] = n;
            lc[i] = n;
          }
        });
        try {
          localStorage.setItem('lingua_cc_last', JSON.stringify(last));
        } catch (e) {}
      }

      function renderCCMenuCI(el) {
        const cc = ciGameState.cc;
        const cards = CC_CONCEPTS.map((concept) => {
          const total = concept.phases.length;
          const done = concept.phases.filter((_, i) => cc.answered[concept.id + '-' + i] !== undefined).length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          const comingSoon = total === 0;
          const accent = ciCCAccent(concept.id);
          const full = done >= total && total > 0;
          return (
            '<div class="cc-card' + (comingSoon ? ' cc-card--soon' : '') + (full ? ' cc-card--done' : '') + '" role="button" tabindex="0"' +
            ' onclick="ciCCOpen(\'' + concept.id + '\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();ciCCOpen(\'' + concept.id + '\')}"' +
            ' style="--cc:' + accent + ';--pct:' + pct + '">' +
            (full ? '<div class="cc-tag cc-tag--done">✓ DONE</div>' : '') +
            (comingSoon ? '<div class="cc-tag cc-tag--soon">EM BREVE</div>' : '') +
            '<div class="cc-medal"><div class="cc-ring"><div class="cc-art">' + ciCCArt(concept) + '</div></div><div class="cc-pct">' + pct + '%</div></div>' +
            '<div class="cc-name">' + concept.name + '</div>' +
            '<div class="cc-chunk">' + ciCCChunkHtml(concept) + '</div>' +
            '<div class="cc-desc">' + concept.desc + '</div>' +
            '<div class="cc-prog"><div class="cc-prog-top"><span>Progresso</span><span>' + done + '/' + total + '</span></div>' +
            '<div class="cc-bar"><i style="width:' + pct + '%"></i></div></div>' +
            '</div>'
          );
        }).join('');
        el.innerHTML = `
                <div style="margin-bottom:16px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:17px;font-weight:800;letter-spacing:1px;color:var(--ink);margin-bottom:3px">💬 Context Choice</div>
                  <div style="font-size:13px;color:var(--ink3);line-height:1.7;max-width:600px">Aprenda expressões pelo contexto, não pela tradução. Em cada fase você lê uma situação real (e-mail, chat, pensamento, linha do tempo) e escolhe ou monta a frase que um nativo usaria. Quando erra, o jogo mostra qual foi o erro e por quê. Cada expressão é uma trilha de fases que vai do reconhecimento até a resposta rápida, cronometrada, e termina numa revisão de tudo o que você viu.</div>
                </div>
                <div style="background:var(--surface2);border:1px solid var(--border);border-left:3px solid var(--b1);padding:10px 15px;margin-bottom:12px;font-size:13px;color:var(--ink2);line-height:1.8"><strong>Regra fundamental:</strong> você nunca é testado em algo que ainda não viu. Cada fase só usa o que as anteriores já apresentaram: primeiro você reconhece o sentido, depois monta a estrutura, em seguida aplica em situações reais e só no fim produz a resposta sozinho, contra o relógio. Nada de adivinhar.</div>
                <div style="background:var(--surface2);border:1px solid var(--border);border-left:3px solid var(--a1);padding:10px 15px;margin-bottom:20px;font-size:13px;color:var(--ink2);line-height:1.8"><strong>Nunca é a mesma pergunta:</strong> cada fase tem várias versões, com outras situações, frases e armadilhas. Você responde apenas uma versão por fase e segue em frente, sem ficar preso esperando as outras. O jogo sorteia qual aparece a cada jogada, então as demais surgem quando você repete a trilha, o que treina a expressão de verdade em vez de decorar a resposta.</div>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px">${cards}</div>`;
      }

      function ciCCOpen(id) {
        const concept = CC_CONCEPTS.find((c) => c.id === id);
        if (!concept) return;
        ciGameState.cc.conceptId = id;
        ciGameState.cc.view = 'concept';
        ciCCRotate(concept);
        let idx = 0;
        for (let i = 0; i < concept.phases.length; i++) {
          if (ciGameState.cc.answered[id + '-' + i] !== undefined) idx = i + 1;
          else break;
        }
        ciGameState.cc.phaseIdx = Math.min(idx, Math.max(concept.phases.length - 1, 0));
        ciCCResetSceneState();
        renderCIContext();
        ciCCTop();
      }

      // Reseta todo o estado transitório de uma cena (chamado ao abrir um
      // conceito, trocar de cena, ou sair no meio de uma cena com timer
      // ativo). Mantém `answered` (progresso permanente) intocado.
      function ciCCResetSceneState() {
        const cc = ciGameState.cc;
        if (cc.timerId) {
          clearInterval(cc.timerId);
          cc.timerId = null;
        }
        cc.shuffledOptions = null;
        cc.blockPool = null;
        cc.multiSel = [];
        cc.trPicks = [];
        cc.trShuffled = null;
        cc.dtIdx = 0;
        cc.dtPicks = [];
        cc.dtShuffled = null;
        cc.dtDraw = null;
        cc.selectedBlocks = [];
        cc.rpDraw = null;
        cc.rpIdx = 0;
        cc.rpPicks = [];
        cc.rpShuffled = null;
        cc.matchRightShuffled = null;
        cc.mysDraw = null;
        cc.mysIdx = 0;
        cc.mysPicks = {};
        cc.mysShuffled = null;
        cc.matchedIds = [];
        cc.stDraw = null;
        cc.stIdx = 0;
        cc.stPicks = {};
        cc.stShuffled = null;
        cc.matchSelectedLeftId = null;
        cc.matchWrongFlashId = null;
        cc.matchMsg = null;
        cc.matchMiss = 0;
        cc.matchConfused = [];
        cc.timerActive = false;
        cc.timeLeft = 0;
        // Leitura relâmpago: cancela o relógio do texto que some e volta ao estágio 0
        if (cc.flashTimer) {
          clearTimeout(cc.flashTimer);
          cc.flashTimer = null;
        }
        cc.flashStage = 0;
      }

      function ciCCExit() {
        ciCCResetSceneState();
        ciGameState.cc.view = 'menu';
        renderCIContext();
        ciCCTop();
      }

      // ── Resumo no fim da expressão ─────────────────────────
      // Lê o que o jogador respondeu (cc.answered) usando a mesma variante
      // da rodada (ciCCScene), então o resumo bate com o que ele viu.
      function ciCCFinish() {
        ciCCResetSceneState();
        ciGameState.cc.view = 'summary';
        renderCIContext();
        ciCCTop();
      }

      function ciCCSummaryData(concept) {
        const cc = ciGameState.cc;
        const rows = [];
        concept.phases.forEach((_, i) => {
          const scene = ciCCScene(concept, i);
          const a = cc.answered[cc.conceptId + '-' + i];
          if (a === undefined) return;
          const row = { idx: i, tag: scene.tag || 'Fase ' + (i + 1), ok: true, formula: scene.formula || '', anchor: (scene.feedback && scene.feedback.anchor) || '' };
          if (scene.type === 'choice') {
            const right = scene.options.find((o) => o.correct);
            row.right = right ? right.text : '';
            if (a === -1) {
              row.ok = false;
              row.timeout = true;
              row.kind = CC_ERR_TIPOS.tempo_esgotado.icon + ' ' + CC_ERR_TIPOS.tempo_esgotado.title;
              row.why = ciCCDiagnose(scene, a).why;
            } else {
              const o = scene.options[a];
              row.ok = !!o.correct;
              if (!row.ok) {
                row.mine = o.text;
                const dg = ciCCDiagnose(scene, a);
                const kd = CC_ERR_TIPOS[dg.kind] || CC_ERR_TIPOS.geral;
                row.kind = kd.icon + ' ' + kd.title;
                row.delta = dg.delta;
                row.why = dg.why;
              }
            }
          } else if (scene.type === 'investigate') {
            const rightsI = scene.options.filter((o) => o.correct);
            row.ok = !!(a && a.correct);
            row.right = rightsI.map((o) => o.text).join(' + ');
            if (!row.ok) {
              row.mine = ((a && a.picks) || []).map((i) => scene.options[i] && scene.options[i].text).filter(Boolean).join(' + ') || '(vazio)';
              const dgi = ciCCDiagnose(scene, a);
              const ki = CC_ERR_TIPOS[dgi.kind] || CC_ERR_TIPOS.geral;
              row.kind = ki.icon + ' ' + ki.title;
              row.delta = dgi.delta;
              row.why = dgi.why;
            }
          } else if (scene.type === 'transfer') {
            row.ok = !!(a && a.correct);
            row.right = scene.steps.map((s) => s.env + ': ' + (s.options.find((o) => o.correct) || {}).text).join(' | ');
            if (!row.ok) {
              row.mine = scene.steps.map((s, i) => s.env + ': ' + ((s.options[(a && a.picks && a.picks[i])] || {}).text || '—')).join(' | ');
              const dgt = ciCCDiagnose(scene, a);
              const kt = CC_ERR_TIPOS[dgt.kind] || CC_ERR_TIPOS.geral;
              row.kind = kt.icon + ' ' + kt.title;
              row.delta = dgt.delta;
              row.why = dgt.why;
            }
          } else if (scene.type === 'detective') {
            row.ok = !!(a && a.correct);
            row.right = 'Meta: ' + Math.round((scene.passRate || 0.8) * 100) + '% de acertos nos ' + ((a && a.total) || (scene.drawPerBlock ? scene.blocks.length * scene.drawPerBlock : scene.challenges.length)) + ' desafios';
            if (!row.ok) {
              row.mine = 'Acertou ' + ((a && a.hits) || 0) + ' de ' + ((a && a.total) || scene.challenges.length);
              const dgd = ciCCDiagnose(scene, a);
              const kd = CC_ERR_TIPOS[dgd.kind] || CC_ERR_TIPOS.geral;
              row.kind = kd.icon + ' ' + kd.title;
              row.delta = dgd.delta;
              row.why = dgd.why;
            }
          } else if (scene.type === 'rephrase') {
            row.ok = !!(a && a.correct);
            row.right = 'Meta: ' + Math.round((scene.passRate || 0.7) * 100) + '% dos pontos (exata = 1, aproximada = 0,5)';
            if (!row.ok) {
              row.mine = 'Somou ' + ciCCRpNum((a && a.pts) || 0) + ' de ' + ((a && a.total) || 5) + ' pontos';
              const dgr = ciCCDiagnose(scene, a);
              const kr = CC_ERR_TIPOS[dgr.kind] || CC_ERR_TIPOS.geral;
              row.kind = kr.icon + ' ' + kr.title;
              row.delta = dgr.delta;
              row.why = dgr.why;
            }
          } else if (scene.type === 'mystery') {
            row.ok = !!(a && a.correct);
            row.right = 'Meta: ' + Math.round((scene.passRate || 0.7) * 100) + '% dos pontos (conclusão 0,5 + prova 0,5 por investigação)';
            if (!row.ok) {
              row.mine = 'Somou ' + ciCCRpNum((a && a.pts) || 0) + ' de ' + ((a && a.total) || 0) + ' pontos';
              const dgm = ciCCDiagnose(scene, a);
              const km = CC_ERR_TIPOS[dgm.kind] || CC_ERR_TIPOS.geral;
              row.kind = km.icon + ' ' + km.title;
              row.delta = dgm.delta;
              row.why = dgm.why;
            }
          } else if (scene.type === 'situation') {
            row.ok = !!(a && a.correct);
            row.right = 'Meta: ' + Math.round((scene.passRate || 0.75) * 100) + '% das lacunas certas';
            if (!row.ok) {
              row.mine = 'Acertou ' + ((a && a.pts) || 0) + ' de ' + ((a && a.total) || 0) + ' lacunas';
              const dgs = ciCCDiagnose(scene, a);
              const ks = CC_ERR_TIPOS[dgs.kind] || CC_ERR_TIPOS.geral;
              row.kind = ks.icon + ' ' + ks.title;
              row.delta = dgs.delta;
              row.why = dgs.why;
            }
          } else if (scene.type === 'blocks' || scene.type === 'sentence') {
            row.ok = !!(a && a.correct);
            row.right = scene.targetBlocks.join(' ');
            if (!row.ok) {
              row.mine = ((a && a.chosen) || []).join(' ') || '(vazio)';
              const dgb = ciCCDiagnose(scene, a);
              const kb = CC_ERR_TIPOS[dgb.kind] || CC_ERR_TIPOS.geral;
              row.kind = kb.icon + ' ' + kb.title;
              row.delta = dgb.delta;
              row.why = dgb.why;
            }
          }
          rows.push(row);
        });
        return rows;
      }

      function renderCCSummaryCI(el) {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        if (!concept) {
          cc.view = 'menu';
          renderCIContext();
          return;
        }
        const rows = ciCCSummaryData(concept);
        const miss = rows.filter((r) => !r.ok);
        const hit = rows.length - miss.length;
        const pct = rows.length ? Math.round((hit / rows.length) * 100) : 0;
        const msg = miss.length === 0
          ? 'Perfeito — você acertou todas as fases desta expressão.'
          : pct >= 75 ? 'Quase lá. Revise só os pontos abaixo.' : 'Vale rever os pontos abaixo antes de jogar de novo.';
        // Início × Fim: compara a Fase 1 com a prova final (concept.beforeAfter = [índice início, índice fim])
        let baHtml = '';
        if (concept.beforeAfter) {
          const ra = rows.find((r) => r.idx === concept.beforeAfter[0]);
          const rz = rows.find((r) => r.idx === concept.beforeAfter[1]);
          if (ra && rz) {
            const chip = (ok, label) => `<div style="flex:1;min-width:140px;padding:10px 12px;border-radius:8px;border:1px solid ${ok ? 'var(--a1)' : 'var(--red)'};background:${ok ? 'var(--green-dim)' : 'var(--red-dim)'};font-size:13px;color:var(--ink2);line-height:1.4"><div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;color:${ok ? 'var(--a1)' : 'var(--red)'};margin-bottom:2px">${label}</div>${ok ? '✓ Acertou' : '✗ Errou'}</div>`;
            const verdict = !ra.ok && rz.ok ? 'Você começou errando e terminou acertando: dá para ver que aprendeu.'
              : ra.ok && rz.ok ? 'Você acertou no início e no fim: já dominava e manteve.'
              : ra.ok && !rz.ok ? 'Você acertou no início, mas errou no fim: vale rever a Fase 10.'
              : 'Ainda não fixou: jogue de novo, as fases trocam de versão.';
            baHtml = `<div style="margin:0 0 16px;padding:14px;border:1px solid var(--border);border-radius:10px;background:var(--surface)">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;color:var(--ink3);margin-bottom:8px">Início × Fim</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">${chip(ra.ok, 'Início · achar a expressão')}${chip(rz.ok, 'Fim · entender num texto novo')}</div>
                <div style="font-size:13px;color:var(--ink2);line-height:1.5">${verdict}</div>
              </div>`;
          }
        }
        const missHtml = miss.map((r) => `
            <div class="cc-resumo-item">
              <div class="cc-resumo-tag">${r.tag}</div>
              ${r.mine ? `<div class="cc-resumo-linha cc-resumo-erro"><span>Você</span><b>${r.mine}</b></div>` : `<div class="cc-resumo-linha cc-resumo-erro"><span>Você</span><b>⏰ tempo esgotado</b></div>`}
              <div class="cc-resumo-linha cc-resumo-certo"><span>Certo</span><b>${r.right}</b></div>
              ${r.kind ? `<div class="cc-resumo-why"><em>${r.kind}</em>${r.delta ? ' — ' + r.delta : ''}</div>` : ''}
              ${r.why ? `<div class="cc-resumo-why"><em>Por quê:</em> ${r.why}</div>` : ''}
              ${r.formula ? `<div class="cc-resumo-rev"><em>Revisar:</em> ${r.formula}</div>` : ''}
              <button class="cc-resumo-btn" onclick="ciCCGoPhase(${r.idx})">Rever esta fase</button>
            </div>`).join('');
        el.innerHTML = `<div class="cc-resumo">
            <div class="cc-resumo-topo">
              <div class="cc-resumo-pct">${hit}/${rows.length}</div>
              <div class="cc-resumo-sub">${concept.name || concept.id} · ${pct}% de acerto</div>
              <div class="cc-resumo-msg">${msg}</div>
            </div>
            ${baHtml}
            ${miss.length ? `<div class="cc-resumo-lista">${missHtml}</div>` : ''}
            <div class="cc-resumo-acoes">
              <button class="cc-resumo-btn" onclick="ciCCGoPhase(${concept.phases.length - 1})">← Voltar às fases</button>
              <button class="cc-resumo-btn cc-resumo-prim" onclick="ciCCExit()">✓ Concluir → Conceitos</button>
            </div>
          </div>`;
      }

      function ciCCGoPhase(idx) {
        const concept = CC_CONCEPTS.find((c) => c.id === ciGameState.cc.conceptId);
        if (!concept || idx < 0 || idx >= concept.phases.length) return;
        ciGameState.cc.phaseIdx = idx;
        if (ciGameState.cc.view === 'summary') ciGameState.cc.view = 'concept';
        ciCCResetSceneState();
        renderCIContext();
        ciCCTop();
      }

      function renderCCPhaseCI(el) {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        if (!concept) {
          cc.view = 'menu';
          renderCIContext();
          return;
        }
        const total = concept.phases.length;

        if (total === 0) {
          el.innerHTML = `<div>
                <button onclick="ciCCExit()" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:6px 13px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;margin-bottom:16px">← Conceitos</button>
                <div style="background:var(--surface);border:1px solid var(--border);padding:40px 24px;text-align:center">
                  <div style="font-size:32px;margin-bottom:10px">${concept.icon}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:var(--ink);margin-bottom:6px">${concept.name}</div>
                  <div style="font-size:13px;color:var(--ink3)">Este conceito ainda está em construção. Volte em breve!</div>
                </div>
              </div>`;
          return;
        }

        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        const answered = cc.answered[key];
        const isAnswered = answered !== undefined;
        const color = 'var(--b1)';

        const pips = concept.phases
          .map((_, i) => {
            const d = cc.answered[cc.conceptId + '-' + i] !== undefined;
            const cur = i === cc.phaseIdx;
            return `<div style="flex:1;height:3px;border-radius:2px;background:${cur ? color : d ? 'var(--a1)' : 'var(--border)'};transition:background 0.3s"></div>`;
          })
          .join('');

        const isLast = cc.phaseIdx === total - 1;
        const allDone = concept.phases.every((_, i) => cc.answered[cc.conceptId + '-' + i] !== undefined);

        // ── blocos visuais opcionais (imagem, linha do tempo, pensamento,
        // chat, e-mail, decomposição conceitual) ──
        // Fase 1: toda pergunta ganha uma caixa de imagem. Com url preenchida mostra a
        // imagem; sem url mostra o placeholder com a descrição (tabela CC_IMAGENS_FASE1).
        const imgSlot =
          cc.phaseIdx === 0 && typeof CC_IMAGENS_FASE1 !== 'undefined' && CC_IMAGENS_FASE1[concept.id]
            ? CC_IMAGENS_FASE1[concept.id][(cc.variantPick && cc.variantPick[concept.id] && cc.variantPick[concept.id][0]) || 0]
            : null;
        const imgUrl = scene.imageUrl || (imgSlot && imgSlot.url) || '';
        const imageHtml = imgUrl
          ? `<div style="width:100%;height:160px;border-radius:8px;border:1px solid var(--border);overflow:hidden;margin-bottom:14px;background:var(--bg2)"><img src="${imgUrl}" alt="" style="width:100%;height:100%;object-fit:cover"></div>`
          : imgSlot
            ? `<div title="Imagem da cena (fase 1)" style="width:100%;min-height:160px;border-radius:8px;border:1.5px dashed var(--border2);margin-bottom:14px;background:var(--bg2);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box"><div class="scene-image-placeholder"><span style="font-size:34px;line-height:1;max-width:none;letter-spacing:0">🖼️</span><span style="max-width:min(460px,100%)"><strong>Imagem da cena</strong><br>${ciCCEsc(imgSlot.desc)}</span></div></div>`
            : '';
        const timelineHtml = scene.showTimeline
          ? `<div style="background:var(--surface2);border:1px solid var(--b1);border-radius:8px;padding:12px 14px;margin-bottom:14px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--b1);text-transform:uppercase;letter-spacing:0.5px;display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:4px">⏳ FOCO DO TEMPO / MODELO MENTAL: <span style="background:var(--b1);color:#fff;padding:2px 6px;border-radius:4px;font-weight:800;font-size:10px">${scene.timelineBadge || ''}</span></div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:14px;font-style:italic;color:var(--ink2)">${scene.timelineText || ''}</div>
              </div>`
          : '';
        const thoughtHtml = scene.showThoughtBubble
          ? `<div style="background:var(--gold-dim);border:2px dashed var(--gold);border-radius:8px;padding:12px 14px;margin-bottom:14px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--gold);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">🧠 Frase Alvo em Inglês (Foco da Mente):</div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink)">"${scene.thoughtText || ''}"</div>
              </div>`
          : '';
        const chatHtml = scene.showChat
          ? `<div style="background:var(--surface2);border:1px solid var(--b1);border-radius:8px;padding:12px 14px;margin-bottom:14px">
                <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);padding-bottom:6px;margin-bottom:8px">
                  <span style="font-family:'Barlow Condensed',sans-serif;font-weight:700;color:var(--b1);letter-spacing:0.5px;font-size:13px">💬 ${scene.chatSender || ''}</span>
                  <span style="font-size:10px;color:var(--ink4)">Agora mesmo</span>
                </div>
                <div style="background:var(--bg2);border-left:3px solid var(--b1);padding:8px 10px;border-radius:0 6px 6px 6px;font-size:13px;line-height:1.4;color:var(--ink)">${scene.chatMessage || ''}</div>
              </div>`
          : '';
        // Leitura relâmpago: depois de responder, o texto volta para a pessoa conferir
        const flashReviewHtml =
          scene.isFlash && isAnswered
            ? `<div style="background:var(--gold-dim);border:2px dashed var(--gold);border-radius:8px;padding:12px 14px;margin-bottom:14px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--gold);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">👀 O texto era</div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink)">${scene.flashText || ''}</div>
              </div>`
            : '';
        const emailHtml = scene.showEmailMockup
          ? `<div style="background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:14px;font-family:monospace;font-size:12px;color:var(--ink2)">
                <div style="border-bottom:1px solid var(--border);padding-bottom:4px;margin-bottom:6px"><strong style="color:var(--b1)">To:</strong> ${scene.emailTo || ''}</div>
                <div style="border-bottom:1px solid var(--border);padding-bottom:4px;margin-bottom:6px"><strong style="color:var(--b1)">Subject:</strong> ${scene.emailSubject || ''}</div>
                <div style="font-family:'Barlow',sans-serif;color:var(--ink);line-height:1.45">${scene.emailBody || ''}</div>
              </div>`
          : '';
        const breakdownHtml =
          scene.showBreakdown && concept.breakdown
            ? `<div style="display:grid;grid-template-columns:repeat(${concept.breakdown.length},1fr);gap:8px;margin-bottom:14px">${concept.breakdown
                .map(
                  (b) =>
                    `<div style="background:var(--surface2);border:1px solid var(--b1);border-radius:6px;padding:8px 6px;text-align:center">
                        <span style="font-size:18px;display:block;margin-bottom:2px">${b.icon}</span>
                        <div style="font-family:'Barlow Condensed',sans-serif;color:var(--b1);font-weight:800;font-size:14px;text-transform:uppercase">${b.word}</div>
                        <div style="font-size:10px;color:var(--ink3);margin-top:2px;line-height:1.2">${b.meaning}</div>
                      </div>`
                )
                .join('')}</div>`
            : '';

        let bodyHtml = '';
        if (scene.type === 'choice') {
          if (scene.isFlash && !isAnswered && cc.flashStage !== 2) {
            bodyHtml = ciCCFlashHtml(scene, cc);
          } else if (scene.isResponseBuilder && !cc.timerActive && !isAnswered) {
            bodyHtml = `<button onclick="ciCCActivateTimer()" style="background:var(--gold);color:#2a1c00;border:none;padding:12px 16px;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;text-transform:uppercase;border-radius:8px;cursor:pointer;width:100%;letter-spacing:1px">💬 Responder (Ativar Timer de 5s)</button>`;
          } else {
            const timerHtml =
              scene.isResponseBuilder && !isAnswered
                ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;background:var(--red-dim);border:1px solid var(--red);padding:8px 10px;border-radius:8px">
                      <span id="ci-cc-timer-badge" style="font-family:'Barlow Condensed',sans-serif;font-weight:800;color:var(--red);font-size:15px;min-width:36px">5.0s</span>
                      <div style="flex:1;height:6px;background:var(--bg2);border-radius:3px;overflow:hidden"><div id="ci-cc-timer-fill" style="height:100%;background:var(--red);width:100%;transition:width 0.1s linear"></div></div>
                    </div>`
                : '';
            const flashHiddenHtml =
              scene.isFlash && !isAnswered
                ? `<div style="background:var(--bg2);border:1px dashed var(--border2);border-radius:8px;padding:10px 12px;margin-bottom:12px;font-size:12px;color:var(--ink3);text-align:center">🙈 O texto sumiu. Responda pelo que você leu.</div>`
                : '';
            bodyHtml = flashHiddenHtml + timerHtml + ciCCRenderChoiceOptions(scene, key, answered);
          }
        } else if (scene.type === 'investigate') {
          bodyHtml = ciCCRenderInvestigate(scene, key, answered);
        } else if (scene.type === 'transfer') {
          bodyHtml = ciCCRenderTransfer(scene, key, answered);
        } else if (scene.type === 'detective') {
          bodyHtml = ciCCRenderDetective(scene, key, answered);
        } else if (scene.type === 'sentence') {
          bodyHtml = ciCCRenderSentence(scene, key, isAnswered);
        } else if (scene.type === 'rephrase') {
          bodyHtml = ciCCRenderRephrase(scene, key, answered);
        } else if (scene.type === 'mystery') {
          bodyHtml = ciCCRenderMystery(scene, key, answered);
        } else if (scene.type === 'situation') {
          bodyHtml = ciCCRenderSituation(scene, key, answered);
        } else if (scene.type === 'blocks') {
          bodyHtml = ciCCRenderBlocks(scene, key, isAnswered);
        } else if (scene.type === 'matching') {
          bodyHtml = ciCCRenderMatching(scene, key, isAnswered);
        }

        const feedbackHtml = isAnswered ? ciCCRenderFeedback(scene, key, answered, isLast) : '';

        el.innerHTML = `<div>
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;flex-wrap:wrap">
                  <button onclick="ciCCExit()" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:6px 13px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer" onmouseover="this.style.color='var(--ink)';this.style.borderColor='var(--ink)'" onmouseout="this.style.color='var(--ink3)';this.style.borderColor='var(--border)'">← Conceitos</button>
                  <div style="flex:1"><div style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;color:var(--ink)">${concept.icon} ${concept.name}</div><div style="font-size:11px;color:var(--ink4);margin-top:1px">chunk: <strong style="color:var(--b1)">${concept.chunk}</strong></div></div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:var(--ink4)">${cc.phaseIdx + 1} / ${total}</div>
                </div>
                <div style="display:flex;gap:3px;margin-bottom:14px">${pips}</div>
                <div style="background:var(--surface);border:1px solid var(--border);padding:16px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:${color};text-transform:uppercase;letter-spacing:0.5px;margin-bottom:10px">${scene.tag || ''}</div>
                  ${imageHtml}
                  ${timelineHtml}
                  ${thoughtHtml}
                  ${chatHtml}
                  ${emailHtml}
                  ${flashReviewHtml}
                  ${breakdownHtml}
                  <div style="background:var(--surface2);border:1px solid var(--border);border-left:3px solid ${color};border-radius:0 8px 8px 0;padding:10px 12px;margin-bottom:14px;font-size:13px;color:var(--ink2);line-height:1.5;font-style:italic">${scene.context || ''}</div>
                  <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-weight:700;color:var(--ink);margin-bottom:14px;line-height:1.4">${scene.question || ''}</div>
                  ${bodyHtml}
                  ${feedbackHtml}
                </div>
                ${
                  isAnswered
                    ? `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:13px;flex-wrap:wrap;gap:8px">
                  <button onclick="ciCCGoPhase(${cc.phaseIdx - 1})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 16px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;${cc.phaseIdx === 0 ? 'opacity:0.3;cursor:not-allowed' : ''}" ${cc.phaseIdx === 0 ? 'disabled' : ''}>← Anterior</button>
                  ${
                    allDone && isLast
                      ? `<button onclick="ciCCFinish()" style="background:var(--a1);border:none;color:#fff;padding:8px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer">✓ Concluído → Ver resumo</button>`
                      : `<button onclick="ciCCGoPhase(${cc.phaseIdx + 1})" style="background:${color};border:none;color:#fff;padding:8px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer">${isLast ? 'Finalizar →' : 'Próxima →'}</button>`
                  }
                </div>`
                    : ''
                }
              </div>`;
      }

      // ── TIPO 'choice' ─────────────────────────────────────────────────
      function ciCCRenderChoiceOptions(scene, key, answered) {
        if (!ciGameState.cc.shuffledOptions) {
          ciGameState.cc.shuffledOptions = shuffleArr(scene.options.map((opt, i) => ({ ...opt, _origIdx: i })));
        }
        const shuffled = ciGameState.cc.shuffledOptions;
        const opts = shuffled
          .map((opt) => {
            let style =
              "width:100%;text-align:left;padding:12px 14px;min-height:48px;font-size:14px;font-weight:500;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--surface2);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;display:block;transition:all 0.15s;line-height:1.4;";
            if (answered !== undefined) {
              if (opt._origIdx === answered) {
                style += opt.correct
                  ? 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;'
                  : 'background:var(--red-dim);border-color:var(--red);color:var(--red);text-decoration:line-through;';
              } else if (opt.correct) {
                style += 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;';
              } else {
                style += 'opacity:0.55;';
              }
            }
            return `<button onclick="${answered === undefined ? `ciCCSelectChoice(${opt._origIdx})` : ''}" style="${style}">${opt.text}</button>`;
          })
          .join('');
        return `<div>${opts}</div>`;
      }

      function ciCCSelectChoice(origIdx) {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        if (scene.isResponseBuilder && cc.timerActive) {
          if (!cc.speed) cc.speed = {};
          cc.speed[key] = Math.max(0, +(5 - cc.timeLeft).toFixed(1));
        }
        if (cc.timerId) {
          clearInterval(cc.timerId);
          cc.timerId = null;
        }
        const opt = scene.options[origIdx];
        if (opt.correct) {
          /* sem áudio de parabéns */
        }
        cc.answered[key] = origIdx;
        renderCIContext();
      }

      // ── TIPO 'detective' (Detetive do Significado) ────────────────────
      // Uma fase com vários desafios (scene.challenges) agrupados em blocos (scene.blocks).
      // Um desafio por vez: situação/falas em inglês, pergunta, 4 alternativas, feedback na hora
      // (explicação da certa + por que as outras não são as melhores) e botão "Próximo".
      // No fim vira UMA resposta: cc.answered[key] = { detective:true, picks, hits, total, correct }
      // (correct = acertos/total >= scene.passRate). O relatório por bloco é ciCCDetectiveReport.
      // Para acrescentar desafios: some objetos em scene.challenges com "block" apontando para um id de scene.blocks.
      // Os textos de feedback começam com um elogio ("Muito bem!", "Correto!"); quando a pessoa erra, o elogio sai.
      // Sorteio da fase 'detective': se a cena tem scene.drawPerBlock, cada jogada sorteia esse número de
      // desafios de CADA bloco (scene.challenges é a biblioteca). cc.dtDraw guarda os índices sorteados
      // e a resposta final guarda 'draw'. Sem drawPerBlock, todos os desafios entram (comportamento antigo).
      function ciCCDtList(scene, answered) {
        if (answered && answered.draw) return answered.draw.map((i) => scene.challenges[i]);
        if (answered || !scene.drawPerBlock) return scene.challenges;
        const cc = ciGameState.cc;
        if (!cc.dtDraw) {
          cc.dtDraw = [];
          scene.blocks.forEach((b) => {
            const idxs = [];
            scene.challenges.forEach((c, k) => { if (c.block === b.id) idxs.push(k); });
            shuffleArr(idxs).slice(0, scene.drawPerBlock).forEach((k) => cc.dtDraw.push(k));
          });
        }
        return cc.dtDraw.map((i) => scene.challenges[i]);
      }
      function ciCCDtFb(c, right) {
        return right ? c.feedback : 'A leitura certa: ' + c.feedback.replace(/^(Muito bem|Correto|Isso mesmo|Excelente)[!.]\s*/, '');
      }
      function ciCCRenderDetective(scene, key, answered) {
        const cc = ciGameState.cc;
        const list = ciCCDtList(scene, answered);
        if (answered !== undefined) {
          return `<div style="padding:12px 14px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;font-size:13px;color:var(--ink2)">🕵️ Investigação concluída. Veja o relatório abaixo.</div>`;
        }
        if (!cc.dtPicks) cc.dtPicks = [];
        if (!cc.dtIdx) cc.dtIdx = 0;
        if (!cc.dtShuffled) cc.dtShuffled = {};
        const i = cc.dtIdx;
        const c = list[i];
        if (!cc.dtShuffled[i]) cc.dtShuffled[i] = shuffleArr(c.options.map((o, k) => ({ ...o, _origIdx: k })));
        const picked = cc.dtPicks[i];
        const block = scene.blocks.find((b) => b.id === c.block) || { title: '', goal: '' };
        const bNum = scene.blocks.indexOf(block) + 1;
        const pips = list
          .map((x, k) => {
            const p = cc.dtPicks[k];
            const col = p !== undefined ? (x.options[p].correct ? 'var(--a1)' : 'var(--red)') : k === i ? 'var(--b1)' : 'var(--border)';
            return `<div style="flex:1;height:5px;border-radius:3px;background:${col}"></div>`;
          })
          .join('');
        const lines = (c.lines || [])
          .map((l) => `<div style="margin:4px 0;line-height:1.5"><b style="color:var(--b1);font-family:'Barlow Condensed',sans-serif;letter-spacing:0.5px">${ciCCEsc(l.who)}</b><br><span style="font-family:'Libre Caslon Text','Playfair Display',serif;font-size:16px;color:var(--ink)">“${ciCCEsc(l.text)}”</span></div>`)
          .join('');
        const letters = 'ABCD';
        const opts = cc.dtShuffled[i]
          .map((opt, pos) => {
            let style = "width:100%;text-align:left;padding:11px 13px;min-height:44px;font-size:14px;font-weight:500;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--surface2);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;display:block;line-height:1.4;";
            if (picked !== undefined) {
              style += 'cursor:default;';
              if (opt.correct) style += 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;';
              else if (opt._origIdx === picked) style += 'background:var(--red-dim);border-color:var(--red);color:var(--red);';
              else style += 'opacity:0.55;';
            }
            const click = picked === undefined ? `ciCCDtPick(${opt._origIdx})` : '';
            return `<button type="button" onclick="${click}" style="${style}"><b style="margin-right:8px">${letters[pos]})</b>${ciCCEsc(opt.text)}</button>`;
          })
          .join('');
        let verdict = '';
        if (picked !== undefined) {
          const right = c.options[picked].correct;
          const whys = cc.dtShuffled[i]
            .map((opt, pos) => (opt.correct ? '' : `<li style="margin:3px 0"><b>${letters[pos]})</b> ${ciCCEsc(opt.why || '')}${opt._origIdx === picked ? ' <em>(sua escolha)</em>' : ''}</li>`))
            .join('');
          const last = i === list.length - 1;
          verdict = `<div style="margin-top:6px;padding:12px 14px;border-radius:8px;border-left:3px solid ${right ? 'var(--a1)' : 'var(--red)'};background:${right ? 'var(--green-dim)' : 'var(--red-dim)'}">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${right ? 'var(--a1)' : 'var(--red)'}">${right ? '✓ Resposta certa' : '✗ Ainda não foi esta'}</div>
              <div style="font-size:13px;color:var(--ink2);line-height:1.55;margin:6px 0">${ciCCEsc(ciCCDtFb(c, right))}</div>
              <div style="font-size:12px;color:var(--ink3);margin-top:6px"><b>Por que as outras não são as melhores:</b></div>
              <ul style="margin:4px 0 0 0;padding-left:18px;font-size:12px;color:var(--ink3);line-height:1.5">${whys}</ul>
              <div style="font-size:11px;color:var(--ink3);margin-top:8px"><b>Habilidade trabalhada:</b> ${ciCCEsc(c.skill)}</div>
            </div>
            <div style="text-align:right;margin-top:10px"><button type="button" onclick="ciCCDtNext()" style="background:var(--b1);color:#fff;border:none;padding:10px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;border-radius:8px;cursor:pointer">${last ? '📋 Ver relatório' : 'Próximo desafio →'}</button></div>`;
        }
        return `<div>
            <div style="display:flex;gap:3px;margin-bottom:10px">${pips}</div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink3)">Bloco ${bNum} · ${ciCCEsc(block.title)} — Desafio ${String(i + 1).padStart(2, '0')} de ${list.length}</div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;color:var(--ink);margin:2px 0 8px">${ciCCEsc(c.title)}</div>
            ${c.situation ? `<div style="font-size:12px;color:var(--ink3);font-style:italic;margin-bottom:8px;line-height:1.5">${ciCCEsc(c.situation)}</div>` : ''}
            ${lines ? `<div style="background:var(--surface2);border:1px solid var(--border);border-left:3px solid var(--b1);border-radius:8px;padding:10px 14px;margin-bottom:12px">${lines}</div>` : ''}
            <div style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:10px;line-height:1.45">${ciCCEsc(c.question)}</div>
            ${opts}${verdict}
          </div>`;
      }

      function ciCCDtPick(origIdx) {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((x) => x.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        if (!cc.dtPicks) cc.dtPicks = [];
        if (cc.dtPicks[cc.dtIdx || 0] !== undefined) return;
        cc.dtPicks[cc.dtIdx || 0] = origIdx;
        renderCIContext();
      }

      function ciCCDtNext() {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((x) => x.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        const i = cc.dtIdx || 0;
        if (cc.answered[key] !== undefined || !cc.dtPicks || cc.dtPicks[i] === undefined) return;
        const dlist = ciCCDtList(scene);
        if (i < dlist.length - 1) {
          cc.dtIdx = i + 1;
          renderCIContext();
          return;
        }
        const total = dlist.length;
        const hits = dlist.filter((c, k) => c.options[cc.dtPicks[k]] && c.options[cc.dtPicks[k]].correct).length;
        cc.answered[key] = { detective: true, draw: cc.dtDraw ? cc.dtDraw.slice() : null, picks: cc.dtPicks.slice(), hits: hits, total: total, correct: hits / total >= (scene.passRate || 0.8) };
        cc.dtPicks = [];
        cc.dtIdx = 0;
        cc.dtShuffled = null;
        cc.dtDraw = null;
        renderCIContext();
      }

      // Relatório final da fase 'detective': placar por bloco + revisão de cada desafio.
      function ciCCDetectiveReport(scene, answered) {
        const picks = (answered && answered.picks) || [];
        const dl = ciCCDtList(scene, answered);
        const total = dl.length;
        const hits = (answered && answered.hits) || 0;
        const pct = Math.round((scene.passRate || 0.8) * 100);
        const good = !!(answered && answered.correct);
        const col = good ? 'var(--a1)' : 'var(--red)';
        const blocks = scene.blocks
          .map((b, bi) => {
            const cs = dl.map((c, k) => ({ c: c, k: k })).filter((x) => x.c.block === b.id);
            const h = cs.filter((x) => x.c.options[picks[x.k]] && x.c.options[picks[x.k]].correct).length;
            return `<div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid var(--border);font-size:13px;color:var(--ink2)"><span>Bloco ${bi + 1} · ${ciCCEsc(b.title)}</span><b style="color:${h === cs.length ? 'var(--a1)' : 'var(--ink)'}">${h}/${cs.length}</b></div>`;
          })
          .join('');
        const review = dl
          .map((c, k) => {
            const o = c.options[picks[k]] || { text: '—', correct: false };
            const right = c.options.find((x) => x.correct);
            return `<details style="margin:6px 0;padding:8px 10px;background:var(--surface2);border:1px solid var(--border);border-radius:6px;font-size:12px;color:var(--ink2)">
                <summary style="cursor:pointer;font-weight:700">${o.correct ? '✓' : '✗'} ${String(k + 1).padStart(2, '0')} · ${ciCCEsc(c.title)}</summary>
                <div style="margin-top:6px;line-height:1.55">${o.correct ? '' : `<div><b>Sua resposta:</b> ${ciCCEsc(o.text)}</div><div style="color:var(--red)">${ciCCEsc(o.why || '')}</div>`}<div><b>Resposta certa:</b> ${ciCCEsc(right.text)}</div><div style="margin-top:4px">${ciCCEsc(ciCCDtFb(c, o.correct))}</div></div>
              </details>`;
          })
          .join('');
        return `<div style="margin-top:16px;border:1px solid ${col};border-radius:10px;overflow:hidden">
            <div style="background:${col};color:#fff;padding:10px 14px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase">${good ? '🕵️ Caso resolvido!' : '🕵️ Quase lá, detetive'} · ${hits}/${total} acertos</div>
            <div style="padding:12px 14px;background:var(--surface)">
              <div style="font-size:13px;color:var(--ink2);margin-bottom:8px">${good ? 'Você leu as pistas e distinguiu o sentido da expressão.' : 'A meta é ' + pct + '% de acertos. Revise os desafios marcados com ✗ abaixo e tente de novo depois.'}</div>
              ${blocks}
              <div style="margin-top:10px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink3)">Revisar desafios</div>
              ${review}
            </div>
          </div>`;
      }

      // ── TIPO 'transfer' (Mesma expressão, outro lugar) ────────────────
      // Situação 1 (scene.learn) ensina a expressão. As situações seguintes (scene.steps)
      // trazem a MESMA expressão em ambientes diferentes; a pessoa responde uma por vez
      // (a próxima só abre depois da anterior) escolhendo o que a expressão quer dizer ali.
      // A resposta fica em cc.answered[key] = { transfer:true, picks:[índices originais], correct }.
      // Dados da cena: type:'transfer', learn{env,sentence,expr,situation}, steps[{env,sentence,expr,situation,options[]}].
      function ciCCMark(sentence, expr) {
        const s = ciCCEsc(sentence);
        const at = s.toLowerCase().indexOf(String(expr || '').toLowerCase());
        if (!expr || at < 0) return s;
        return s.slice(0, at) + '<mark style="background:var(--gold-dim);color:var(--ink);padding:0 4px;border-radius:3px;font-weight:800">' + s.slice(at, at + expr.length) + '</mark>' + s.slice(at + expr.length);
      }
      function ciCCRenderTransfer(scene, key, answered) {
        const cc = ciGameState.cc;
        const done = answered !== undefined;
        if (!cc.trPicks) cc.trPicks = [];
        if (!cc.trShuffled) cc.trShuffled = scene.steps.map((s) => shuffleArr(s.options.map((o, i) => ({ ...o, _origIdx: i }))));
        const picks = done ? (answered && answered.picks) || [] : cc.trPicks;
        const badge = (txt, bg) => `<span style="display:inline-block;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:0.5px;text-transform:uppercase;background:${bg};color:#fff;padding:2px 8px;border-radius:10px">${txt}</span>`;
        const cardBase = 'background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:12px 14px;margin-bottom:12px;';
        const sitLine = (t) => `<div style="font-size:12px;color:var(--ink3);font-style:italic;margin:6px 0 8px;line-height:1.5">${ciCCEsc(t)}</div>`;
        const L = scene.learn;
        let html = `<div style="${cardBase}border-left:3px solid var(--a1)">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${badge('Situação 1 · aprenda', 'var(--a1)')}<span style="font-size:12px;font-weight:700;color:var(--ink3)">${ciCCEsc(L.env)}</span></div>
            ${sitLine(L.situation)}
            <div style="font-family:'Libre Caslon Text','Playfair Display',serif;font-size:16px;color:var(--ink);line-height:1.5">${ciCCMark(L.sentence, L.expr)}</div>
          </div>`;
        scene.steps.forEach((s, si) => {
          const unlocked = si === 0 || picks[si - 1] !== undefined;
          const picked = picks[si];
          const label = 'Situação ' + (si + 2) + ' · reconheça';
          if (!unlocked) {
            html += `<div style="${cardBase}opacity:0.55">${badge(label, 'var(--ink4)')} <span style="font-size:12px;color:var(--ink3);margin-left:6px">🔒 Responda a situação anterior para abrir esta.</span></div>`;
            return;
          }
          const opts = cc.trShuffled[si]
            .map((opt) => {
              let style = "width:100%;text-align:left;padding:11px 13px;min-height:44px;font-size:13px;font-weight:500;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--surface);border:1px solid var(--border);border-radius:8px;margin-bottom:6px;display:block;line-height:1.4;";
              if (picked !== undefined) {
                style += 'cursor:default;';
                if (opt._origIdx === picked) style += opt.correct ? 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;' : 'background:var(--red-dim);border-color:var(--red);color:var(--red);text-decoration:line-through;';
                else if (opt.correct) style += 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;';
                else style += 'opacity:0.55;';
              }
              const click = picked === undefined ? `ciCCPickTransfer(${si},${opt._origIdx})` : '';
              return `<button type="button" onclick="${click}" style="${style}">${ciCCEsc(opt.text)}</button>`;
            })
            .join('');
          const wrongPick = picked !== undefined && s.options[picked] && !s.options[picked].correct ? s.options[picked] : null;
          const verdict =
            picked === undefined
              ? ''
              : wrongPick
                ? `<div style="font-size:12px;color:var(--ink2);line-height:1.5;margin-top:4px;padding:8px 10px;border-left:3px solid var(--red);background:var(--red-dim);border-radius:0 6px 6px 0">${wrongPick.diffReason || ''}</div>`
                : `<div style="font-size:12px;color:var(--ink2);line-height:1.5;margin-top:4px;padding:8px 10px;border-left:3px solid var(--a1);background:var(--green-dim);border-radius:0 6px 6px 0">✓ É a mesma expressão, agora em outro ambiente.</div>`;
          html += `<div style="${cardBase}border-left:3px solid var(--b1)">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${badge(label, 'var(--b1)')}<span style="font-size:12px;font-weight:700;color:var(--ink3)">${ciCCEsc(s.env)}</span></div>
              ${sitLine(s.situation)}
              <div style="font-family:'Libre Caslon Text','Playfair Display',serif;font-size:16px;color:var(--ink);line-height:1.5;margin-bottom:10px">${picked === undefined ? ciCCEsc(s.sentence) : ciCCMark(s.sentence, s.expr)}</div>
              ${opts}${verdict}
            </div>`;
        });
        return `<div>${html}</div>`;
      }

      function ciCCPickTransfer(stepIdx, origIdx) {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        if (!cc.trPicks) cc.trPicks = [];
        if (stepIdx !== cc.trPicks.length) return; // só a próxima situação em aberto
        cc.trPicks.push(origIdx);
        if (cc.trPicks.length === scene.steps.length) {
          const correct = scene.steps.every((s, i) => s.options[cc.trPicks[i]] && s.options[cc.trPicks[i]].correct);
          cc.answered[key] = { transfer: true, picks: cc.trPicks.slice(), correct: correct };
          cc.trPicks = [];
        }
        renderCIContext();
      }

      // ── TIPO 'investigate' (Context Investigation) ────────────────────
      // Mostra várias pistas (opções) e a pessoa marca exatamente scene.pickCount (2).
      // Só acerta se marcar TODAS as opções com "correct": true (as pistas que se conectam).
      // A resposta fica em cc.answered[key] = { multi:true, picks:[índices originais], hits, correct }.
      // Dados da cena: type:'investigate', pickCount:2, options[] com correct/ptMeaning/diffReason/errType.
      function ciCCRenderInvestigate(scene, key, answered) {
        const cc = ciGameState.cc;
        if (!cc.shuffledOptions) {
          cc.shuffledOptions = shuffleArr(scene.options.map((opt, i) => ({ ...opt, _origIdx: i })));
        }
        if (!cc.multiSel) cc.multiSel = [];
        const need = scene.pickCount || 2;
        const done = answered !== undefined;
        const picks = done ? (answered && answered.picks) || [] : cc.multiSel;
        const opts = cc.shuffledOptions
          .map((opt) => {
            const picked = picks.indexOf(opt._origIdx) >= 0;
            let style =
              "width:100%;text-align:left;padding:12px 14px;min-height:48px;font-size:14px;font-weight:500;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--surface2);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;display:block;transition:all 0.15s;line-height:1.4;";
            let mark = '';
            if (done) {
              style += 'cursor:default;';
              if (opt.correct && picked) {
                style += 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;';
                mark = '✓ pista certa';
              } else if (opt.correct) {
                style += 'background:var(--green-dim);border:1px dashed var(--a1);color:var(--a1);font-weight:700;';
                mark = 'faltou esta';
              } else if (picked) {
                style += 'background:var(--red-dim);border-color:var(--red);color:var(--red);';
                mark = '✗ pegadinha';
              } else {
                style += 'opacity:0.55;';
              }
            } else if (picked) {
              style += 'background:var(--surface);border-color:var(--b1);color:var(--ink);font-weight:700;box-shadow:inset 0 0 0 1px var(--b1);';
              mark = '● marcada';
            }
            const click = done ? '' : `ciCCToggleInv(${opt._origIdx})`;
            return `<button type="button" onclick="${click}" style="${style}"><span style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span>“${ciCCEsc(opt.text)}”</span>${mark ? `<span style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:0.5px;text-transform:uppercase;white-space:nowrap">${mark}</span>` : ''}</span></button>`;
          })
          .join('');
        const ready = !done && cc.multiSel.length === need;
        const footer = done
          ? ''
          : `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:4px">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:0.5px;color:var(--ink3);text-transform:uppercase">Pistas marcadas: ${cc.multiSel.length} / ${need}</span>
                <button type="button" onclick="${ready ? 'ciCCConfirmInv()' : ''}" style="background:${ready ? 'var(--b1)' : 'var(--bg2)'};color:${ready ? '#fff' : 'var(--ink4)'};border:none;padding:10px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;border-radius:8px;cursor:${ready ? 'pointer' : 'not-allowed'}">🔎 Confirmar investigação</button>
              </div>`;
        return `<div>${opts}${footer}</div>`;
      }

      function ciCCToggleInv(origIdx) {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        const need = scene.pickCount || 2;
        if (!cc.multiSel) cc.multiSel = [];
        const at = cc.multiSel.indexOf(origIdx);
        if (at >= 0) cc.multiSel.splice(at, 1);
        else {
          if (cc.multiSel.length >= need) cc.multiSel.shift();
          cc.multiSel.push(origIdx);
        }
        renderCIContext();
      }

      function ciCCConfirmInv() {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        const need = scene.pickCount || 2;
        const sel = (cc.multiSel || []).slice();
        if (sel.length !== need) return;
        const total = scene.options.filter((o) => o.correct).length;
        const hits = sel.filter((i) => scene.options[i] && scene.options[i].correct).length;
        cc.answered[key] = { multi: true, picks: sel, hits: hits, correct: hits === total && sel.length === total };
        cc.multiSel = [];
        renderCIContext();
      }

      // ── Leitura relâmpago ─────────────────────────────────────────────
      // Estágio 0 = botão "Ler"; 1 = texto visível com contagem; 2 = texto escondido + opções.
      // Dados da cena: isFlash:true, flashSeconds (padrão 4) e flashText (o texto que aparece).
      function ciCCFlashHtml(scene, cc) {
        if (cc.flashStage === 1) {
          const secs = scene.flashSeconds || 4;
          return `<div style="background:var(--gold-dim);border:2px solid var(--gold);border-radius:8px;padding:14px;margin-bottom:6px">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
                  <span id="ci-cc-flash-badge" style="font-family:'Barlow Condensed',sans-serif;font-weight:800;color:var(--gold);font-size:15px;min-width:36px">${(cc.flashLeft || secs).toFixed(1)}s</span>
                  <div style="flex:1;height:6px;background:var(--bg2);border-radius:3px;overflow:hidden"><div id="ci-cc-flash-fill" style="height:100%;background:var(--gold);width:${((cc.flashLeft || secs) / secs) * 100}%"></div></div>
                </div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;font-style:italic;color:var(--ink);line-height:1.6">${scene.flashText || ''}</div>
              </div>`;
        }
        return `<button onclick="ciCCStartFlash()" style="width:100%;background:var(--gold);color:#2a1c00;border:none;padding:14px 16px;font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:800;text-transform:uppercase;letter-spacing:1px;cursor:pointer;border-radius:8px;min-height:48px">👁️ Ler agora (${scene.flashSeconds || 4} segundos)</button>`;
      }

      function ciCCStartFlash() {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        if (!concept) return;
        const scene = ciCCScene(concept, cc.phaseIdx);
        const secs = scene.flashSeconds || 4;
        if (cc.flashTimer) clearTimeout(cc.flashTimer);
        cc.flashStage = 1;
        cc.flashLeft = secs;
        renderCIContext();
        const tick = () => {
          cc.flashLeft = Math.max(0, cc.flashLeft - 0.1);
          const badge = document.getElementById('ci-cc-flash-badge');
          const fill = document.getElementById('ci-cc-flash-fill');
          if (badge) badge.innerText = cc.flashLeft.toFixed(1) + 's';
          if (fill) fill.style.width = (cc.flashLeft / secs) * 100 + '%';
          if (cc.flashLeft <= 0.05) {
            cc.flashTimer = null;
            cc.flashStage = 2;
            renderCIContext();
          } else {
            cc.flashTimer = setTimeout(tick, 100);
          }
        };
        cc.flashTimer = setTimeout(tick, 100);
      }

      function ciCCActivateTimer() {
        ciGameState.cc.timerActive = true;
        renderCIContext();
        ciCCRunTimer();
      }

      function ciCCRunTimer() {
        const cc = ciGameState.cc;
        cc.timeLeft = 5.0;
        if (cc.timerId) clearInterval(cc.timerId);
        cc.timerId = setInterval(() => {
          cc.timeLeft = Math.max(0, cc.timeLeft - 0.1);
          const badge = document.getElementById('ci-cc-timer-badge');
          const fill = document.getElementById('ci-cc-timer-fill');
          if (badge) badge.innerText = cc.timeLeft.toFixed(1) + 's';
          if (fill) fill.style.width = (cc.timeLeft / 5) * 100 + '%';
          if (cc.timeLeft <= 0) {
            clearInterval(cc.timerId);
            cc.timerId = null;
            ciCCTimerTimeout();
          }
        }, 100);
      }

      function ciCCTimerTimeout() {
        const cc = ciGameState.cc;
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        cc.answered[key] = -1; // -1 = tempo esgotado, nunca bate com nenhum _origIdx real
        renderCIContext();
      }

      // ── TIPO 'situation' (Fase "Complete a situação") ─────────────────
      // A pessoa lê uma situação com lacunas ({1}, {2} no texto) e escolhe, para cada lacuna,
      // a expressão que completa melhor o que aconteceu. Sem regra pronta: a cena é que pede a expressão.
      // scene.items é a biblioteca; cada item tem tier ('A' simples, 'B' quase certa, 'C' duas lacunas).
      // A cada jogada sorteia scene.drawPerTier[tier] itens de cada nível (cc.stDraw) e as opções
      // de cada lacuna são embaralhadas (cc.stShuffled). 1 ponto por lacuna certa; passa com passRate.
      // Resposta final: cc.answered[key] = { situation:true, draw, picks:{'slot.gap':índice}, pts, total, byTier, correct }.
      function ciCCStSteps(draw, scene) {
        const steps = [];
        draw.forEach((ii, slot) => {
          scene.items[ii].gaps.forEach((g, k) => steps.push({ slot: slot, gap: k, id: slot + '.' + k }));
        });
        return steps;
      }
      // Monta o texto da cena: lacunas já respondidas mostram a resposta certa (verde/vermelho), a atual é um traço dourado.
      function ciCCStText(item, slot, picks, curGap) {
        return ciCCEsc(item.text).replace(/\{(\d)\}/g, (m, n) => {
          const k = Number(n) - 1;
          const g = item.gaps[k];
          const p = picks[slot + '.' + k];
          if (g && p !== undefined) {
            const ok = g.options[p].correct;
            const right = g.options.find((o) => o.correct).text;
            return `<span style="font-weight:700;color:${ok ? 'var(--a1)' : 'var(--red)'};border-bottom:2px solid ${ok ? 'var(--a1)' : 'var(--red)'};padding:0 2px">${ciCCEsc(right)}</span>`;
          }
          if (k === curGap) return '<span style="display:inline-block;min-width:70px;border-bottom:2px solid var(--gold);color:var(--gold);font-weight:800;text-align:center">&nbsp;?&nbsp;</span>';
          return '<span style="display:inline-block;min-width:50px;border-bottom:2px dashed var(--border);color:var(--ink3);text-align:center">&nbsp;…&nbsp;</span>';
        });
      }
      function ciCCRenderSituation(scene, key, answered) {
        const cc = ciGameState.cc;
        if (answered !== undefined) {
          return `<div style="padding:12px 14px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;font-size:13px;color:var(--ink2)">🎬 Prova encerrada. Veja o relatório abaixo.</div>`;
        }
        if (!cc.stDraw) {
          cc.stDraw = [];
          ['A', 'B', 'C'].forEach((t) => {
            const idxs = [];
            scene.items.forEach((it, i) => { if (it.tier === t) idxs.push(i); });
            shuffleArr(idxs).slice(0, (scene.drawPerTier && scene.drawPerTier[t]) || 2).forEach((i) => cc.stDraw.push(i));
          });
        }
        if (!cc.stPicks) cc.stPicks = {};
        if (!cc.stIdx) cc.stIdx = 0;
        if (!cc.stShuffled) cc.stShuffled = {};
        const steps = ciCCStSteps(cc.stDraw, scene);
        const st = steps[cc.stIdx];
        const item = scene.items[cc.stDraw[st.slot]];
        const gap = item.gaps[st.gap];
        if (!cc.stShuffled[st.id]) cc.stShuffled[st.id] = shuffleArr(gap.options.map((o, k) => ({ ...o, _origIdx: k })));
        const picked = cc.stPicks[st.id];
        const tier = scene.tiers[item.tier];
        const pips = steps
          .map((s, k) => {
            const p = cc.stPicks[s.id];
            const g = scene.items[cc.stDraw[s.slot]].gaps[s.gap];
            const col = p !== undefined ? (g.options[p].correct ? 'var(--a1)' : 'var(--red)') : k === cc.stIdx ? 'var(--b1)' : 'var(--border)';
            return `<div style="flex:1;height:5px;border-radius:3px;background:${col}"></div>`;
          })
          .join('');
        const lbl = "font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink3)";
        const letters = 'ABCD';
        const opts = cc.stShuffled[st.id]
          .map((opt, pos) => {
            let style = "width:100%;text-align:left;padding:11px 13px;min-height:44px;font-size:14px;font-weight:500;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--surface2);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;display:block;line-height:1.4;";
            if (picked !== undefined) {
              style += 'cursor:default;';
              if (opt.correct) style += 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;';
              else if (opt._origIdx === picked) style += 'background:var(--red-dim);border-color:var(--red);color:var(--red);';
              else style += 'opacity:0.55;';
            }
            const click = picked === undefined ? `ciCCStPick(${opt._origIdx})` : '';
            return `<button type="button" onclick="${click}" style="${style}"><b style="margin-right:8px">${letters[pos]})</b>${ciCCEsc(opt.text)}</button>`;
          })
          .join('');
        let verdict = '';
        if (picked !== undefined) {
          const right = gap.options[picked].correct;
          const good = gap.options.find((o) => o.correct);
          const whys = cc.stShuffled[st.id]
            .map((opt, pos) => (opt.correct || !opt.why || opt._origIdx === picked ? '' : `<li style="margin:3px 0"><b>${letters[pos]})</b> ${ciCCEsc(opt.why)}</li>`))
            .join('');
          const msg = (right ? '' : ciCCEsc(gap.options[picked].why || '') + ' <b>O certo era: </b>' + ciCCEsc(good.text) + '. ') + ciCCEsc(gap.reveal || '') + (gap.clue ? ' <b>Pista no texto:</b> ' + ciCCEsc(gap.clue) : '');
          const last = cc.stIdx === steps.length - 1;
          const col = right ? 'var(--a1)' : 'var(--red)';
          verdict = `<div style="margin-top:6px;padding:12px 14px;border-radius:8px;border-left:3px solid ${col};background:${right ? 'var(--green-dim)' : 'var(--red-dim)'}">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${col}">${right ? '✓ Combina com a cena · +1' : '✗ Não combina com a cena · 0'}</div>
              <div style="font-size:13px;color:var(--ink2);line-height:1.55;margin:6px 0">${msg}</div>
              ${whys ? `<div style="font-size:12px;color:var(--ink3);margin-top:6px"><b>Sobre as outras opções:</b></div><ul style="margin:4px 0 0 0;padding-left:18px;font-size:12px;color:var(--ink3);line-height:1.5">${whys}</ul>` : ''}
            </div>
            <div style="text-align:right;margin-top:10px"><button type="button" onclick="ciCCStNext()" style="background:var(--b1);color:#fff;border:none;padding:10px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;border-radius:8px;cursor:pointer">${last ? '📋 Ver relatório' : 'Próxima →'}</button></div>`;
        }
        return `<div>
            <div style="display:flex;gap:3px;margin-bottom:10px">${pips}</div>
            <div style="${lbl}">${tier.icon} Nível ${item.tier}: ${ciCCEsc(tier.title)} · Cena ${st.slot + 1} de ${cc.stDraw.length}${item.gaps.length > 1 ? ' · Lacuna ' + (st.gap + 1) + ' de ' + item.gaps.length : ''}</div>
            <div style="font-size:12px;color:var(--ink3);margin:4px 0 8px">${ciCCEsc(tier.goal)}</div>
            <div style="background:var(--surface2);border:1px solid var(--border);border-left:3px solid var(--b1);border-radius:8px;padding:12px 14px;margin-bottom:12px">
              <div style="${lbl}">🎬 ${ciCCEsc(item.title)}</div>
              <div style="margin-top:6px;font-size:15px;line-height:1.7;color:var(--ink)">${ciCCStText(item, st.slot, cc.stPicks, st.gap)}</div>
            </div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:8px">Qual expressão completa melhor a situação?</div>
            ${opts}${verdict}
          </div>`;
      }

      function ciCCStPick(origIdx) {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((x) => x.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined || !cc.stDraw) return;
        const st = ciCCStSteps(cc.stDraw, scene)[cc.stIdx || 0];
        if (!cc.stPicks) cc.stPicks = {};
        if (cc.stPicks[st.id] !== undefined) return;
        cc.stPicks[st.id] = origIdx;
        renderCIContext();
      }

      function ciCCStNext() {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((x) => x.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined || !cc.stDraw) return;
        const steps = ciCCStSteps(cc.stDraw, scene);
        const i = cc.stIdx || 0;
        if (cc.stPicks[steps[i].id] === undefined) return;
        if (i < steps.length - 1) {
          cc.stIdx = i + 1;
          renderCIContext();
          return;
        }
        let pts = 0;
        const byTier = {};
        steps.forEach((s) => {
          const it = scene.items[cc.stDraw[s.slot]];
          const ok = it.gaps[s.gap].options[cc.stPicks[s.id]].correct;
          if (!byTier[it.tier]) byTier[it.tier] = [0, 0];
          byTier[it.tier][1]++;
          if (ok) { pts++; byTier[it.tier][0]++; }
        });
        cc.answered[key] = { situation: true, draw: cc.stDraw.slice(), picks: Object.assign({}, cc.stPicks), pts: pts, total: steps.length, byTier: byTier, correct: pts / steps.length >= (scene.passRate || 0.75) };
        cc.stDraw = null;
        cc.stPicks = {};
        cc.stIdx = 0;
        cc.stShuffled = null;
        renderCIContext();
      }

      // Relatório final: pontos por nível e cada cena com a resposta certa preenchida.
      function ciCCSituationReport(scene, answered) {
        const draw = (answered && answered.draw) || [];
        const picks = (answered && answered.picks) || {};
        const total = (answered && answered.total) || 0;
        const good = !!(answered && answered.correct);
        const col = good ? 'var(--a1)' : 'var(--red)';
        const pct = Math.round((scene.passRate || 0.75) * 100);
        const bt = (answered && answered.byTier) || {};
        const tiers = ['A', 'B', 'C']
          .filter((t) => bt[t])
          .map((t) => `<div style="flex:1;min-width:110px;padding:8px 10px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;text-align:center"><div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink3)">${scene.tiers[t].icon} ${ciCCEsc(scene.tiers[t].title)}</div><div style="font-size:16px;font-weight:800;color:var(--ink)">${bt[t][0]} / ${bt[t][1]}</div></div>`)
          .join('');
        const cases = draw
          .map((ii, slot) => {
            const it = scene.items[ii];
            const marks = it.gaps.map((g, k) => (g.options[picks[slot + '.' + k]] && g.options[picks[slot + '.' + k]].correct ? '✓' : '✗')).join(' ');
            const rows = it.gaps
              .map((g, k) => {
                const p = g.options[picks[slot + '.' + k]];
                const ok = !!(p && p.correct);
                return `<div style="padding:6px 0;border-bottom:1px solid var(--border);font-size:12px;color:var(--ink2);line-height:1.5"><b style="color:${ok ? 'var(--a1)' : 'var(--red)'}">${ok ? '✓' : '✗'} Lacuna ${k + 1}</b>: ${ciCCEsc(g.options.find((o) => o.correct).text)}${ok ? '' : ' <span style="color:var(--ink3)">(você escolheu: ' + ciCCEsc(p ? p.text : '—') + ')</span>'}<br><span style="color:var(--ink3)">${ciCCEsc(g.reveal || '')}</span></div>`;
              })
              .join('');
            const full = ciCCEsc(it.text).replace(/\{(\d)\}/g, (m, n) => `<b style="color:var(--a1)">${ciCCEsc(it.gaps[Number(n) - 1].options.find((o) => o.correct).text)}</b>`);
            return `<details style="margin:6px 0;padding:8px 10px;background:var(--surface2);border:1px solid var(--border);border-radius:6px">
                <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--ink2)">${marks} ${ciCCEsc(it.title)}</summary>
                <div style="margin-top:8px;font-size:13px;line-height:1.65;color:var(--ink)">${full}</div>${rows}
              </details>`;
          })
          .join('');
        return `<div style="margin-top:16px;border:1px solid ${col};border-radius:10px;overflow:hidden">
            <div style="background:${col};color:#fff;padding:10px 14px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase">${good ? '🎬 Situações completadas!' : '🎬 Algumas cenas pediam outra expressão'} · ${(answered && answered.pts) || 0} de ${total} lacunas</div>
            <div style="padding:12px 14px;background:var(--surface)">
              <div style="font-size:13px;color:var(--ink2);margin-bottom:8px">${good ? 'Você leu a cena inteira e escolheu a expressão que ela pedia.' : 'A meta é ' + pct + '% das lacunas. Abra as cenas abaixo e veja qual pista do texto decidia a resposta.'}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">${tiers}</div>
              ${cases}
            </div>
          </div>`;
      }

      // ── TIPO 'mystery' (Fase "Investigue o texto") ────────────────────
      // A pessoa lê um texto (conversa, e-mail, recado, diário, post) e resolve
      // INVESTIGAÇÕES de dois passos: 1) tirar uma conclusão; 2) provar a conclusão
      // escolhendo o trecho do texto que a comprova (os outros trechos são pistas falsas).
      // Pontos por investigação: conclusão certa 0,5 + prova certa 0,5.
      // scene.cases é a biblioteca; a cada jogada sorteia scene.drawCount casos (cc.mysDraw).
      // Cada caso: title, kind, setting, lines[{who,text}], investigations[{ask, conclusions[], evidenceAsk, evidence[], reveal}].
      // Toda prova ('evidence[].text') é um trecho LITERAL de uma das lines.
      // Resposta final: cc.answered[key] = { mystery:true, draw, picks, pts, total, proved, guess, correct }.
      const CC_MYS_KIND = { chat: '💬', email: '✉️', voicemail: '🎙️', notes: '📝', post: '📣' };
      function ciCCMysSteps(draw, scene) {
        const steps = [];
        draw.forEach((ci, slot) => {
          scene.cases[ci].investigations.forEach((v, j) => {
            steps.push({ slot: slot, inv: j, phase: 'c', id: slot + '.' + j + '.c' });
            steps.push({ slot: slot, inv: j, phase: 'e', id: slot + '.' + j + '.e' });
          });
        });
        return steps;
      }
      // Escreve a linha do texto marcando os trechos de prova (quotes) em destaque.
      function ciCCMysLine(text, quotes) {
        const spans = [];
        (quotes || []).forEach((q) => {
          const at = text.indexOf(q);
          if (at >= 0) spans.push([at, at + q.length]);
        });
        spans.sort((a, b) => a[0] - b[0]);
        let out = '';
        let pos = 0;
        spans.forEach((s) => {
          if (s[0] < pos) return;
          out += ciCCEsc(text.slice(pos, s[0])) + '<mark style="background:var(--gold-dim);color:var(--ink);padding:0 3px;border-radius:3px;font-weight:700">' + ciCCEsc(text.slice(s[0], s[1])) + '</mark>';
          pos = s[1];
        });
        return out + ciCCEsc(text.slice(pos));
      }
      function ciCCMysTranscript(c, quotes) {
        const lines = c.lines
          .map((l) => `<div style="margin:5px 0;line-height:1.5;font-size:14px;color:var(--ink)"><b style="color:var(--b1);font-family:'Barlow Condensed',sans-serif;letter-spacing:0.5px">${ciCCEsc(l.who)}:</b> ${ciCCMysLine(l.text, quotes)}</div>`)
          .join('');
        return `<div style="background:var(--surface2);border:1px solid var(--border);border-left:3px solid var(--b1);border-radius:8px;padding:10px 14px;margin-bottom:12px">
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink3)">${CC_MYS_KIND[c.kind] || '📄'} ${ciCCEsc(c.title)}${c.setting ? ' · ' + ciCCEsc(c.setting) : ''}</div>
            ${lines}
          </div>`;
      }
      function ciCCRenderMystery(scene, key, answered) {
        const cc = ciGameState.cc;
        if (answered !== undefined) {
          return `<div style="padding:12px 14px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;font-size:13px;color:var(--ink2)">🕵️ Casos encerrados. Veja o dossiê abaixo.</div>`;
        }
        if (!cc.mysDraw) {
          const idxs = scene.cases.map((c, i) => i);
          cc.mysDraw = shuffleArr(idxs).slice(0, Math.min(scene.drawCount || 2, idxs.length));
        }
        if (!cc.mysPicks) cc.mysPicks = {};
        if (!cc.mysIdx) cc.mysIdx = 0;
        if (!cc.mysShuffled) cc.mysShuffled = {};
        const steps = ciCCMysSteps(cc.mysDraw, scene);
        const st = steps[cc.mysIdx];
        const c = scene.cases[cc.mysDraw[st.slot]];
        const v = c.investigations[st.inv];
        const isC = st.phase === 'c';
        const list = isC ? v.conclusions : v.evidence;
        if (!cc.mysShuffled[st.id]) cc.mysShuffled[st.id] = shuffleArr(list.map((o, k) => ({ ...o, _origIdx: k })));
        const picked = cc.mysPicks[st.id];
        const pips = steps
          .map((s, k) => {
            const p = cc.mysPicks[s.id];
            const cs = scene.cases[cc.mysDraw[s.slot]].investigations[s.inv];
            const o = p !== undefined ? (s.phase === 'c' ? cs.conclusions : cs.evidence)[p] : null;
            const col = o ? (o.correct ? 'var(--a1)' : 'var(--red)') : k === cc.mysIdx ? 'var(--b1)' : 'var(--border)';
            return `<div style="flex:1;height:5px;border-radius:3px;background:${col}"></div>`;
          })
          .join('');
        const lbl = "font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink3)";
        // trecho de prova só é destacado no texto depois de responder a etapa de prova
        const showProof = !isC && picked !== undefined;
        const proofQuotes = showProof ? [v.evidence.find((e) => e.correct).text] : [];
        const letters = 'ABCD';
        const opts = cc.mysShuffled[st.id]
          .map((opt, pos) => {
            let style = "width:100%;text-align:left;padding:11px 13px;min-height:44px;font-size:14px;font-weight:500;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--surface2);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;display:block;line-height:1.4;";
            if (picked !== undefined) {
              style += 'cursor:default;';
              if (opt.correct) style += 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;';
              else if (opt._origIdx === picked) style += 'background:var(--red-dim);border-color:var(--red);color:var(--red);';
              else style += 'opacity:0.55;';
            }
            const click = picked === undefined ? `ciCCMysPick(${opt._origIdx})` : '';
            const shown = isC ? ciCCEsc(opt.text) : '“' + ciCCEsc(opt.text) + '”';
            return `<button type="button" onclick="${click}" style="${style}"><b style="margin-right:8px">${letters[pos]})</b>${shown}</button>`;
          })
          .join('');
        let verdict = '';
        if (picked !== undefined) {
          const right = list[picked].correct;
          const whys = cc.mysShuffled[st.id]
            .map((opt, pos) => (opt.correct || !opt.why || opt._origIdx === picked ? '' : `<li style="margin:3px 0"><b>${letters[pos]})</b> ${ciCCEsc(opt.why)}</li>`))
            .join('');
          const good = list.find((o) => o.correct);
          let msg;
          if (right) msg = isC ? ciCCEsc(v.reveal || '') : 'Esse é o trecho que prova a conclusão. ' + ciCCEsc(good.why || '');
          else msg = ciCCEsc(list[picked].why || '') + ' <b>' + (isC ? 'A conclusão certa era: ' : 'A prova era: ') + '</b>' + (isC ? ciCCEsc(good.text) : '“' + ciCCEsc(good.text) + '”') + (isC ? '. ' + ciCCEsc(v.reveal || '') : '');
          const last = cc.mysIdx === steps.length - 1;
          const head = isC ? (right ? '✓ Conclusão certa · +0,5' : '✗ Conclusão errada · 0') : right ? '✓ Prova encontrada · +0,5' : '✗ Pista falsa · 0';
          const col = right ? 'var(--a1)' : 'var(--red)';
          verdict = `<div style="margin-top:6px;padding:12px 14px;border-radius:8px;border-left:3px solid ${col};background:${right ? 'var(--green-dim)' : 'var(--red-dim)'}">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${col}">${head}</div>
              <div style="font-size:13px;color:var(--ink2);line-height:1.55;margin:6px 0">${msg}</div>
              ${whys ? `<div style="font-size:12px;color:var(--ink3);margin-top:6px"><b>Sobre as outras opções:</b></div><ul style="margin:4px 0 0 0;padding-left:18px;font-size:12px;color:var(--ink3);line-height:1.5">${whys}</ul>` : ''}
            </div>
            <div style="text-align:right;margin-top:10px"><button type="button" onclick="ciCCMysNext()" style="background:var(--b1);color:#fff;border:none;padding:10px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;border-radius:8px;cursor:pointer">${last ? '📋 Ver dossiê' : isC ? 'Agora, a prova →' : 'Próxima investigação →'}</button></div>`;
        }
        // na etapa de prova, lembra a conclusão certa (a do jogador, se acertou)
        let concl = '';
        if (!isC) {
          const cp = cc.mysPicks[st.slot + '.' + st.inv + '.c'];
          const rightC = v.conclusions.find((o) => o.correct);
          const ok = cp !== undefined && v.conclusions[cp].correct;
          concl = `<div style="font-size:13px;color:var(--ink2);margin-bottom:10px;line-height:1.5"><b>${ok ? 'Sua conclusão' : 'A conclusão certa'}:</b> ${ciCCEsc(rightC.text)}</div>`;
        }
        return `<div>
            <div style="display:flex;gap:3px;margin-bottom:10px">${pips}</div>
            <div style="${lbl}">Caso ${st.slot + 1} de ${cc.mysDraw.length} · Investigação ${st.inv + 1} de ${c.investigations.length} · ${isC ? 'Conclusão' : 'Prova'}</div>
            <div style="margin:8px 0">${ciCCMysTranscript(c, proofQuotes)}</div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:6px;line-height:1.45">${isC ? '🔎 ' + ciCCEsc(v.ask) : '🧾 ' + ciCCEsc(v.evidenceAsk || 'Qual trecho comprova sua conclusão?')}</div>
            ${isC ? '' : `<div style="font-size:12px;color:var(--ink3);margin-bottom:6px">${ciCCEsc(v.ask)}</div>`}
            ${concl}${opts}${verdict}
          </div>`;
      }

      function ciCCMysPick(origIdx) {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((x) => x.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined || !cc.mysDraw) return;
        const st = ciCCMysSteps(cc.mysDraw, scene)[cc.mysIdx || 0];
        if (!cc.mysPicks) cc.mysPicks = {};
        if (cc.mysPicks[st.id] !== undefined) return;
        cc.mysPicks[st.id] = origIdx;
        renderCIContext();
      }

      function ciCCMysNext() {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((x) => x.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined || !cc.mysDraw) return;
        const steps = ciCCMysSteps(cc.mysDraw, scene);
        const i = cc.mysIdx || 0;
        if (cc.mysPicks[steps[i].id] === undefined) return;
        if (i < steps.length - 1) {
          cc.mysIdx = i + 1;
          renderCIContext();
          return;
        }
        let pts = 0;
        let total = 0;
        let proved = 0;
        let guess = 0;
        cc.mysDraw.forEach((ci, slot) => {
          scene.cases[ci].investigations.forEach((v, j) => {
            total++;
            const c = v.conclusions[cc.mysPicks[slot + '.' + j + '.c']];
            const e = v.evidence[cc.mysPicks[slot + '.' + j + '.e']];
            if (c && c.correct) pts += 0.5;
            if (e && e.correct) pts += 0.5;
            if (c && c.correct && e && e.correct) proved++;
            if (c && c.correct && !(e && e.correct)) guess++;
          });
        });
        cc.answered[key] = { mystery: true, draw: cc.mysDraw.slice(), picks: Object.assign({}, cc.mysPicks), pts: pts, total: total, proved: proved, guess: guess, correct: pts / total >= (scene.passRate || 0.7) };
        cc.mysDraw = null;
        cc.mysPicks = {};
        cc.mysIdx = 0;
        cc.mysShuffled = null;
        renderCIContext();
      }

      // Dossiê final: pontos, situação de cada investigação e o texto com as provas destacadas.
      function ciCCMysteryReport(scene, answered) {
        const draw = (answered && answered.draw) || [];
        const picks = (answered && answered.picks) || {};
        const total = (answered && answered.total) || 0;
        const good = !!(answered && answered.correct);
        const col = good ? 'var(--a1)' : 'var(--red)';
        const pct = Math.round((scene.passRate || 0.7) * 100);
        const cases = draw
          .map((ci, slot) => {
            const c = scene.cases[ci];
            const quotes = [];
            const rows = c.investigations
              .map((v, j) => {
                const cp = v.conclusions[picks[slot + '.' + j + '.c']];
                const ep = v.evidence[picks[slot + '.' + j + '.e']];
                const okC = !!(cp && cp.correct);
                const okE = !!(ep && ep.correct);
                quotes.push(v.evidence.find((e) => e.correct).text);
                const st = okC && okE ? ['✓ Provado', 'var(--a1)'] : okC ? ['◐ Palpite certo, sem prova', 'var(--gold)'] : okE ? ['◑ Achou a prova, errou a conclusão', 'var(--gold)'] : ['✗ Não resolvido', 'var(--red)'];
                return `<div style="padding:6px 0;border-bottom:1px solid var(--border);font-size:12px;color:var(--ink2);line-height:1.5"><b style="color:${st[1] === 'var(--gold)' ? 'var(--ink)' : st[1]}">${st[0]}</b> · ${ciCCEsc(v.ask)}<br><span style="color:var(--ink3)">Conclusão: ${ciCCEsc(v.conclusions.find((o) => o.correct).text)} · Prova: “${ciCCEsc(v.evidence.find((o) => o.correct).text)}”</span></div>`;
              })
              .join('');
            return `<details style="margin:6px 0;padding:8px 10px;background:var(--surface2);border:1px solid var(--border);border-radius:6px">
                <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--ink2)">${CC_MYS_KIND[c.kind] || '📄'} ${ciCCEsc(c.title)}</summary>
                <div style="margin-top:8px">${ciCCMysTranscript(c, quotes)}${rows}</div>
              </details>`;
          })
          .join('');
        return `<div style="margin-top:16px;border:1px solid ${col};border-radius:10px;overflow:hidden">
            <div style="background:${col};color:#fff;padding:10px 14px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase">${good ? '🕵️ Casos resolvidos!' : '🕵️ Faltaram provas'} · ${ciCCRpNum((answered && answered.pts) || 0)} de ${total} pontos</div>
            <div style="padding:12px 14px;background:var(--surface)">
              <div style="font-size:13px;color:var(--ink2);margin-bottom:8px">${good ? 'Você tirou conclusões e soube apontar onde estava a prova.' : 'A meta é ' + pct + '% dos pontos. Conclusão vale 0,5 e prova vale 0,5: ' + (answered && answered.guess ? 'em ' + answered.guess + ' investigação(ões) você acertou sem achar a prova. ' : '') + 'Abra os casos abaixo para ver as provas destacadas.'}</div>
              <div style="font-size:12px;color:var(--ink3);margin-bottom:6px">Provas completas: <b>${(answered && answered.proved) || 0}</b> de ${total}</div>
              ${cases}
            </div>
          </div>`;
      }

      // ── TIPO 'rephrase' (Fase "Mesma ideia") ──────────────────────────
      // A pessoa recebe uma ideia (originalMeaning) e uma frase de partida
      // (originalSentence) e escolhe a alternativa que PRESERVA a intenção.
      // São 5 modalidades (scene.modes): reformule, corrija, intrusa, duas, contexto.
      // scene.rounds é a biblioteca: vários desafios por modalidade; a cada jogada o jogo
      // sorteia UM de cada modalidade (cc.rpDraw guarda os índices sorteados).
      // Cada desafio traz: originalMeaning, originalSentence, acceptedAnswers (reformulações
      // naturais aceitas) e opções com nível: fit 'E' = equivalência exata (1 ponto),
      // fit 'P' = aproximada: parecida, mas muda alguma nuance (0,5 ponto), '' = muda a ideia (0).
      // Resposta final: cc.answered[key] = { rephrase:true, draw, picks, pts, total, exact, correct }.
      function ciCCRpNum(n) {
        return String(n).replace('.', ',');
      }
      function ciCCRpPts(opt) {
        return opt && opt.fit === 'E' ? 1 : opt && opt.fit === 'P' ? 0.5 : 0;
      }
      function ciCCRpTag(opt, mode) {
        if (mode === 'intrusa') return opt.fit === 'E' ? ['✓ Era a intrusa', 'var(--a1)'] : ['= Mesma ideia', 'var(--ink3)'];
        if (opt.fit === 'E') return ['✓ Exata', 'var(--a1)'];
        if (opt.fit === 'P') return ['≈ Aproximada', 'var(--gold)'];
        return ['✗ Muda a ideia', 'var(--red)'];
      }
      function ciCCRenderRephrase(scene, key, answered) {
        const cc = ciGameState.cc;
        if (answered !== undefined) {
          return `<div style="padding:12px 14px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;font-size:13px;color:var(--ink2)">🔁 Fase concluída. Veja o resultado abaixo.</div>`;
        }
        if (!cc.rpDraw) {
          cc.rpDraw = Object.keys(scene.modes)
            .map((m) => {
              const idxs = [];
              scene.rounds.forEach((r, i) => { if (r.mode === m) idxs.push(i); });
              return idxs.length ? idxs[Math.floor(Math.random() * idxs.length)] : -1;
            })
            .filter((i) => i >= 0);
        }
        if (!cc.rpPicks) cc.rpPicks = [];
        if (!cc.rpIdx) cc.rpIdx = 0;
        if (!cc.rpShuffled) cc.rpShuffled = {};
        const i = cc.rpIdx;
        const total = cc.rpDraw.length;
        const r = scene.rounds[cc.rpDraw[i]];
        const mode = scene.modes[r.mode];
        if (!cc.rpShuffled[i]) cc.rpShuffled[i] = shuffleArr(r.options.map((o, k) => ({ ...o, _origIdx: k })));
        const picked = cc.rpPicks[i];
        const pips = cc.rpDraw
          .map((ri, k) => {
            const p = cc.rpPicks[k];
            const o = p !== undefined ? scene.rounds[ri].options[p] : null;
            const col = o ? (o.fit === 'E' ? 'var(--a1)' : o.fit === 'P' ? 'var(--gold)' : 'var(--red)') : k === i ? 'var(--b1)' : 'var(--border)';
            return `<div style="flex:1;height:5px;border-radius:3px;background:${col}"></div>`;
          })
          .join('');
        const lbl = "font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink3)";
        const letters = 'ABCD';
        const opts = cc.rpShuffled[i]
          .map((opt, pos) => {
            let style = "width:100%;text-align:left;padding:11px 13px;min-height:44px;font-size:14px;font-weight:500;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--surface2);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;display:block;line-height:1.4;";
            let tag = '';
            if (picked !== undefined) {
              style += 'cursor:default;';
              const t = ciCCRpTag(opt, r.mode);
              if (opt.fit === 'E') style += 'background:var(--green-dim);border-color:var(--a1);color:var(--a1);font-weight:700;';
              else if (opt.fit === 'P') style += 'background:var(--gold-dim);border-color:var(--gold);color:var(--ink);';
              else if (opt._origIdx === picked) style += 'background:var(--red-dim);border-color:var(--red);color:var(--red);';
              else style += 'opacity:0.55;';
              tag = ` <span style="float:right;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:0.5px;color:${t[1]}">${t[0]}${opt._origIdx === picked ? ' · sua escolha' : ''}</span>`;
            }
            const click = picked === undefined ? `ciCCRpPick(${opt._origIdx})` : '';
            return `<button type="button" onclick="${click}" style="${style}"><b style="margin-right:8px">${letters[pos]})</b>${ciCCEsc(opt.text)}${tag}</button>`;
          })
          .join('');
        let verdict = '';
        if (picked !== undefined) {
          const po = r.options[picked];
          const exact = r.options.find((o) => o.fit === 'E');
          const col = po.fit === 'E' ? 'var(--a1)' : po.fit === 'P' ? 'var(--gold)' : 'var(--red)';
          const bg = po.fit === 'E' ? 'var(--green-dim)' : po.fit === 'P' ? 'var(--gold-dim)' : 'var(--red-dim)';
          const head = r.mode === 'intrusa' ? (po.fit === 'E' ? '✓ Você achou a intrusa' : '✗ Esta não era a intrusa') : po.fit === 'E' ? '✓ Equivalência exata' : po.fit === 'P' ? '≈ Aproximada: próxima, mas não idêntica' : '✗ A ideia mudou';
          const whys = cc.rpShuffled[i]
            .map((opt, pos) => (opt.fit === 'E' || !opt.why || opt._origIdx === picked ? '' : `<li style="margin:3px 0"><b>${letters[pos]})</b> ${ciCCEsc(opt.why)}</li>`))
            .join('');
          const accepted = (r.acceptedAnswers || []).map((s) => `<span style="display:inline-block;margin:2px 6px 2px 0;padding:1px 8px;border:1px solid var(--a1);border-radius:10px;font-size:12px;color:var(--ink)">${ciCCEsc(s)}</span>`).join('');
          const last = i === total - 1;
          verdict = `<div style="margin-top:6px;padding:12px 14px;border-radius:8px;border-left:3px solid ${col};background:${bg}">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${col === 'var(--gold)' ? 'var(--ink)' : col}">${head} · ${ciCCRpNum(ciCCRpPts(po))} ponto${ciCCRpPts(po) === 1 ? '' : 's'}</div>
              <div style="font-size:13px;color:var(--ink2);line-height:1.55;margin:6px 0">${po.fit === 'E' ? ciCCEsc(r.note || '') : ciCCEsc(po.why || '') + ' <b>' + (r.mode === 'intrusa' ? 'A intrusa era: ' : 'A exata era: ') + '</b>' + ciCCEsc(exact.text) + ' ' + ciCCEsc(r.note || '')}</div>
              ${whys ? `<div style="font-size:12px;color:var(--ink3);margin-top:6px"><b>Sobre as outras opções:</b></div><ul style="margin:4px 0 0 0;padding-left:18px;font-size:12px;color:var(--ink3);line-height:1.5">${whys}</ul>` : ''}
              ${accepted ? `<div style="font-size:12px;color:var(--ink3);margin-top:8px"><b>Também funcionam:</b><br>${accepted}</div>` : ''}
              <div style="font-size:11px;color:var(--ink3);margin-top:8px"><b>Habilidade trabalhada:</b> ${ciCCEsc(r.skill || mode.goal)}</div>
            </div>
            <div style="text-align:right;margin-top:10px"><button type="button" onclick="ciCCRpNext()" style="background:var(--b1);color:#fff;border:none;padding:10px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;border-radius:8px;cursor:pointer">${last ? '📋 Ver resultado' : 'Próximo desafio →'}</button></div>`;
        }
        return `<div>
            <div style="display:flex;gap:3px;margin-bottom:10px">${pips}</div>
            <div style="${lbl}">Desafio ${i + 1} de ${total}</div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;color:var(--ink);margin:2px 0 8px">${mode.icon} ${ciCCEsc(mode.title)}</div>
            <div style="background:var(--surface2);border:1px solid var(--border);border-left:3px solid var(--b1);border-radius:8px;padding:10px 14px;margin-bottom:12px">
              <div style="${lbl}">Ideia a preservar</div>
              <div style="font-size:14px;color:var(--ink);margin:2px 0 6px;line-height:1.45">${ciCCEsc(r.originalMeaning)}</div>
              ${r.context ? `<div style="font-size:12px;color:var(--ink3);font-style:italic;margin-bottom:6px;line-height:1.5">${ciCCEsc(r.context)}</div>` : ''}
              ${r.originalSentence ? `<div style="font-family:'Libre Caslon Text','Playfair Display',serif;font-size:16px;color:var(--ink);line-height:1.5">“${ciCCEsc(r.originalSentence)}”</div>` : ''}
            </div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:10px;line-height:1.45">${ciCCEsc(mode.prompt)}</div>
            ${opts}${verdict}
          </div>`;
      }

      function ciCCRpPick(origIdx) {
        const cc = ciGameState.cc;
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        if (!cc.rpPicks) cc.rpPicks = [];
        if (cc.rpPicks[cc.rpIdx || 0] !== undefined) return;
        cc.rpPicks[cc.rpIdx || 0] = origIdx;
        renderCIContext();
      }

      function ciCCRpNext() {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((x) => x.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        const i = cc.rpIdx || 0;
        if (cc.answered[key] !== undefined || !cc.rpPicks || cc.rpPicks[i] === undefined) return;
        if (i < cc.rpDraw.length - 1) {
          cc.rpIdx = i + 1;
          renderCIContext();
          return;
        }
        const total = cc.rpDraw.length;
        let pts = 0;
        let exact = 0;
        cc.rpDraw.forEach((ri, k) => {
          const o = scene.rounds[ri].options[cc.rpPicks[k]];
          pts += ciCCRpPts(o);
          if (o && o.fit === 'E') exact++;
        });
        cc.answered[key] = { rephrase: true, draw: cc.rpDraw.slice(), picks: cc.rpPicks.slice(), pts: pts, total: total, exact: exact, correct: pts / total >= (scene.passRate || 0.7) };
        cc.rpDraw = null;
        cc.rpPicks = [];
        cc.rpIdx = 0;
        cc.rpShuffled = null;
        renderCIContext();
      }

      // Resultado final: pontos, quadro por modalidade e revisão de cada desafio.
      function ciCCRephraseReport(scene, answered) {
        const draw = (answered && answered.draw) || [];
        const picks = (answered && answered.picks) || [];
        const total = (answered && answered.total) || draw.length;
        const good = !!(answered && answered.correct);
        const col = good ? 'var(--a1)' : 'var(--red)';
        const pct = Math.round((scene.passRate || 0.7) * 100);
        const rows = draw
          .map((ri, k) => {
            const r = scene.rounds[ri];
            const o = r.options[picks[k]] || { text: '—', fit: '', why: '' };
            const t = ciCCRpTag(o, r.mode);
            const exact = r.options.find((x) => x.fit === 'E');
            return `<details style="margin:6px 0;padding:8px 10px;background:var(--surface2);border:1px solid var(--border);border-radius:6px;font-size:12px;color:var(--ink2)">
                <summary style="cursor:pointer;font-weight:700"><span style="color:${t[1] === 'var(--gold)' ? 'var(--ink)' : t[1]}">${t[0]}</span> · ${scene.modes[r.mode].icon} ${ciCCEsc(scene.modes[r.mode].title)}</summary>
                <div style="margin-top:6px;line-height:1.55"><div><b>Ideia:</b> ${ciCCEsc(r.originalMeaning)}</div>${o.fit === 'E' ? '' : `<div><b>Sua resposta:</b> ${ciCCEsc(o.text)}</div><div style="color:${o.fit === 'P' ? 'var(--ink3)' : 'var(--red)'}">${ciCCEsc(o.why || '')}</div>`}<div><b>${r.mode === 'intrusa' ? 'A intrusa' : 'A exata'}:</b> ${ciCCEsc(exact.text)}</div><div style="margin-top:4px">${ciCCEsc(r.note || '')}</div></div>
              </details>`;
          })
          .join('');
        return `<div style="margin-top:16px;border:1px solid ${col};border-radius:10px;overflow:hidden">
            <div style="background:${col};color:#fff;padding:10px 14px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase">${good ? '🔁 Ideia preservada!' : '🔁 Quase: revise as nuances'} · ${ciCCRpNum((answered && answered.pts) || 0)} de ${total} pontos</div>
            <div style="padding:12px 14px;background:var(--surface)">
              <div style="font-size:13px;color:var(--ink2);margin-bottom:8px">${good ? 'Você manteve a intenção das frases e percebeu quando uma opção só se aproxima.' : 'A meta é ' + pct + '% dos pontos. Equivalência exata vale 1 ponto; aproximada vale 0,5. Revise os desafios abaixo e tente de novo depois.'}</div>
              <div style="margin-top:6px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink3)">Revisar desafios</div>
              ${rows}
            </div>
          </div>`;
      }

      // ── TIPO 'sentence' (Fase "Construa a frase") ─────────────────────
      // Reaproveita a mecânica de blocos (cc.blockPool / cc.selectedBlocks e as
      // funções ciCCSelectBlock, ciCCRemoveBlock, ciCCClearBlocks e
      // ciCCVerifyBlocks, que servem a qualquer cena com targetBlocks).
      // O que é novo aqui: mostra a frase em português, perguntas-guia que
      // NÃO entregam a resposta (scene.thinkQs) e, depois de responder, o
      // painel "Por que cada peça fica ali" (scene.explain).
      function ciCCRenderSentence(scene, key, isAnswered) {
        const cc = ciGameState.cc;
        const lbl = `font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:var(--ink3);margin-bottom:6px`;
        const think = (scene.thinkQs || []).length && !isAnswered
          ? `<div style="background:var(--surface2);border-left:3px solid var(--b1);padding:8px 12px;border-radius:0 6px 6px 0;margin-bottom:14px">
               <div style="${lbl};color:var(--b1)">🧠 Antes de montar, pense</div>
               <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--ink2);line-height:1.6">${scene.thinkQs.map((q) => `<li>${ciCCEsc(q)}</li>`).join('')}</ul>
             </div>`
          : '';

        if (isAnswered) {
          const record = cc.answered[key];
          const chosen = (record && record.chosen) || [];
          const zoneHtml = chosen.length
            ? chosen.map((w) => `<button style="background:var(--surface);border:1.5px solid var(--gold);color:var(--ink);font-size:14px;font-weight:700;min-height:40px;padding:0 14px;border-radius:6px;cursor:default">${ciCCEsc(w)}</button>`).join('')
            : `<span style="color:var(--ink4);font-size:13px;font-style:italic;text-align:center;width:100%">(nenhuma peça foi selecionada)</span>`;
          return `<div style="margin-bottom:14px">
                    <div style="${lbl}">Sua frase</div>
                    <div style="min-height:52px;background:var(--bg2);border:2px dashed var(--b1);border-radius:8px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px">${zoneHtml}</div>
                  </div>`;
        }

        if (!cc.blockPool) {
          cc.blockPool = shuffleArr(scene.availableBlocks).map((word) => ({ word, used: false }));
        }
        const pool = cc.blockPool;
        const selected = cc.selectedBlocks;
        const zoneHtml = selected.length === 0
          ? `<span style="color:var(--ink4);font-size:13px;font-style:italic;text-align:center;width:100%">Toque nas peças abaixo para construir a frase</span>`
          : selected.map((poolIdx, selIdx) => `<button onclick="ciCCRemoveBlock(${selIdx})" style="background:var(--surface);border:1.5px solid var(--gold);color:var(--ink);font-size:14px;font-weight:700;min-height:40px;padding:0 14px;border-radius:6px;cursor:pointer">${ciCCEsc(pool[poolIdx].word)}</button>`).join('');
        const poolHtml = pool
          .map((item, idx) => `<button onclick="${item.used ? '' : `ciCCSelectBlock(${idx})`}" style="background:var(--surface2);border:1px solid var(--b1);color:var(--b1);min-height:44px;padding:0 14px;border-radius:6px;font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:700;cursor:pointer;opacity:${item.used ? '0.3' : '1'};pointer-events:${item.used ? 'none' : 'auto'}">${ciCCEsc(item.word)}</button>`)
          .join('');

        return `${think}<div style="margin-bottom:14px">
                  <div style="${lbl}">Monte sua frase</div>
                  <div style="min-height:52px;background:var(--bg2);border:2px dashed var(--b1);border-radius:8px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px">${zoneHtml}</div>
                  <div style="${lbl}">Peças disponíveis</div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:12px">${poolHtml}</div>
                  <div style="display:flex;gap:8px">
                    <button onclick="ciCCClearBlocks()" style="flex:1;background:var(--surface2);color:var(--ink2);border:1px solid var(--border);padding:10px;border-radius:6px;font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;font-size:12px;cursor:pointer">Limpar</button>
                    <button onclick="ciCCVerifyBlocks()" style="flex:1;background:var(--b1);color:#fff;border:none;padding:10px;border-radius:6px;font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;font-size:12px;cursor:pointer">Verificar frase</button>
                  </div>
                </div>`;
      }

      // Painel "Por que cada peça fica ali" (aparece depois de responder, certo ou errado)
      function ciCCSentenceExplain(scene) {
        const rows = (scene.explain || [])
          .map((e) => `<li style="margin-bottom:8px"><span style="font-family:monospace;font-weight:800;color:var(--b1)">${ciCCEsc(e.pieces)}</span> — ${e.why}</li>`)
          .join('');
        const notes = Object.keys(scene.pieceNotes || {})
          .map((w) => `<li style="margin-bottom:8px">${scene.pieceNotes[w]}</li>`)
          .join('');
        return `<div style="margin-top:12px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:12px 14px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:var(--b1);margin-bottom:8px">🧩 Por que cada peça fica ali</div>
                  <ol style="margin:0;padding-left:20px;font-size:12px;color:var(--ink2);line-height:1.55">${rows}</ol>
                  ${notes ? `<div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:var(--red);margin:12px 0 6px">Peças que sobraram (armadilhas)</div><ul style="margin:0;padding-left:18px;font-size:12px;color:var(--ink2);line-height:1.55">${notes}</ul>` : ''}
                </div>`;
      }

      // ── TIPO 'blocks' ─────────────────────────────────────────────────
      function ciCCRenderBlocks(scene, key, isAnswered) {
        const cc = ciGameState.cc;

        // Fase já respondida: `blockPool`/`selectedBlocks` já foram
        // zerados por ciCCResetSceneState ao sair da fase, então usamos a
        // montagem persistida em cc.answered[key].chosen (ver
        // ciCCVerifyBlocks) em vez do estado ao vivo — senão a zona de
        // montagem reaparece vazia numa revisita.
        if (isAnswered) {
          const record = cc.answered[key];
          const chosen = (record && record.chosen) || [];
          const zoneHtml = chosen.length
            ? chosen
                .map(
                  (word) =>
                    `<button style="background:var(--surface);border:1.5px solid var(--gold);color:var(--ink);font-size:14px;font-weight:700;min-height:40px;padding:0 14px;border-radius:6px;cursor:default">${word}</button>`
                )
                .join('')
            : `<span style="color:var(--ink4);font-size:13px;font-style:italic;text-align:center;width:100%">(nenhuma palavra foi selecionada)</span>`;
          return `<div style="margin-bottom:14px">
                  <div style="min-height:52px;background:var(--bg2);border:2px dashed var(--b1);border-radius:8px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px">${zoneHtml}</div>
                </div>`;
        }

        if (!cc.blockPool) {
          cc.blockPool = shuffleArr(scene.availableBlocks).map((word) => ({ word, used: false }));
        }
        const pool = cc.blockPool;
        const selected = cc.selectedBlocks;

        const zoneHtml =
          selected.length === 0
            ? `<span style="color:var(--ink4);font-size:13px;font-style:italic;text-align:center;width:100%">Toque nos blocos abaixo para montar a expressão</span>`
            : selected
                .map((poolIdx, selIdx) => {
                  const item = pool[poolIdx];
                  return `<button onclick="ciCCRemoveBlock(${selIdx})" style="background:var(--surface);border:1.5px solid var(--gold);color:var(--ink);font-size:14px;font-weight:700;min-height:40px;padding:0 14px;border-radius:6px;cursor:pointer">${item.word}</button>`;
                })
                .join('');

        const poolHtml = pool
          .map((item, idx) => {
            const disabled = item.used;
            return `<button onclick="${disabled ? '' : `ciCCSelectBlock(${idx})`}" style="background:var(--surface2);border:1px solid var(--b1);color:var(--b1);min-height:44px;padding:0 14px;border-radius:6px;font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:700;cursor:pointer;opacity:${item.used ? '0.3' : '1'};pointer-events:${disabled ? 'none' : 'auto'}">${item.word}</button>`;
          })
          .join('');

        return `<div style="margin-bottom:14px">
                  <div style="min-height:52px;background:var(--bg2);border:2px dashed var(--b1);border-radius:8px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px">${zoneHtml}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:12px">${poolHtml}</div>
                  <div style="display:flex;gap:8px">
                    <button onclick="ciCCClearBlocks()" style="flex:1;background:var(--surface2);color:var(--ink2);border:1px solid var(--border);padding:10px;border-radius:6px;font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;font-size:12px;cursor:pointer">Limpar</button>
                    <button onclick="ciCCVerifyBlocks()" style="flex:1;background:var(--b1);color:#fff;border:none;padding:10px;border-radius:6px;font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;font-size:12px;cursor:pointer">Verificar Expressão</button>
                  </div>
                </div>`;
      }

      function ciCCSelectBlock(idx) {
        const cc = ciGameState.cc;
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        const item = cc.blockPool[idx];
        if (!item || item.used) return;
        item.used = true;
        cc.selectedBlocks.push(idx);
        renderCIContext();
      }

      function ciCCRemoveBlock(selIdx) {
        const cc = ciGameState.cc;
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        const poolIdx = cc.selectedBlocks.splice(selIdx, 1)[0];
        if (poolIdx !== undefined && cc.blockPool[poolIdx]) cc.blockPool[poolIdx].used = false;
        renderCIContext();
      }

      function ciCCClearBlocks() {
        const cc = ciGameState.cc;
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined) return;
        cc.selectedBlocks.forEach((poolIdx) => {
          if (cc.blockPool[poolIdx]) cc.blockPool[poolIdx].used = false;
        });
        cc.selectedBlocks = [];
        renderCIContext();
      }

      function ciCCVerifyBlocks() {
        const cc = ciGameState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        if (cc.answered[key] !== undefined || cc.selectedBlocks.length === 0) return;
        const chosenWords = cc.selectedBlocks.map((i) => cc.blockPool[i].word);
        const userPhrase = chosenWords.join(' ');
        const isCorrect = userPhrase === scene.targetBlocks.join(' ');
        if (isCorrect) {
          /* sem áudio de parabéns */
        }
        // Guarda as palavras escolhidas, não só true/false: `blockPool` e
        // `selectedBlocks` são zerados sempre que se sai da fase
        // (ciCCResetSceneState), então sem isso a resposta do jogador
        // sumia ao voltar pra revisar (zona de montagem aparecia vazia e
        // o feedback mostrava "(vazio)" mesmo tendo respondido algo).
        cc.answered[key] = { correct: isCorrect, chosen: chosenWords };
        renderCIContext();
      }

      // ── TIPO 'matching' ───────────────────────────────────────────────
      function ciCCRenderMatching(scene, key, isAnswered) {
        const cc = ciGameState.cc;

        // Fase já concluída: `matchedIds`/`matchRightShuffled` já foram
        // zerados por ciCCResetSceneState ao sair da fase. Como só se
        // chega a `isAnswered=true` aqui depois de TODOS os pares terem
        // sido casados corretamente (ver ciCCSelectMatchRight), é seguro
        // mostrar o resultado final congelado direto — sem isso, voltar
        // pra essa fase reabria o quebra-cabeça em branco e clicável de
        // novo, junto com o banner de "resposta excelente".
        if (isAnswered) {
          const doneStyle =
            'background:var(--green-dim);border:1px solid var(--a1);color:var(--a1);padding:10px 12px;border-radius:8px;font-size:13px;cursor:default;min-height:46px;display:flex;align-items:center;line-height:1.3;margin-bottom:8px;opacity:0.85;';
          const leftDone = scene.pairs.map((p) => `<div style="${doneStyle}">${p.eng}</div>`).join('');
          const rightDone = scene.pairs.map((p) => `<div style="${doneStyle}">${p.pt}</div>`).join('');
          return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px">
                    <div>
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--b1);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;text-align:center">🇬🇧 English</div>
                      ${leftDone}
                    </div>
                    <div>
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--b1);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;text-align:center">🇧🇷 Tradução</div>
                      ${rightDone}
                    </div>
                  </div>`;
        }

        if (!cc.matchRightShuffled) {
          cc.matchRightShuffled = shuffleArr(scene.pairs.map((p) => ({ id: p.id, text: p.pt })));
        }
        const leftHtml = scene.pairs
          .map((p) => {
            const matched = cc.matchedIds.includes(p.id);
            const selected = cc.matchSelectedLeftId === p.id;
            let style = 'background:var(--surface2);border:1px solid var(--border);color:var(--ink2);padding:10px 12px;border-radius:8px;font-size:13px;cursor:pointer;min-height:46px;display:flex;align-items:center;line-height:1.3;margin-bottom:8px;';
            if (matched) style += 'border-color:var(--a1);background:var(--green-dim);color:var(--a1);opacity:0.85;cursor:default;';
            else if (selected) style += 'border-color:var(--gold);background:var(--gold-dim);color:var(--gold);';
            return `<div onclick="${matched ? '' : `ciCCSelectMatchLeft(${p.id})`}" style="${style}">${p.eng}</div>`;
          })
          .join('');
        const rightHtml = cc.matchRightShuffled
          .map((item) => {
            const matched = cc.matchedIds.includes(item.id);
            const wrongFlash = cc.matchWrongFlashId === item.id;
            let style = 'background:var(--surface2);border:1px solid var(--border);color:var(--ink2);padding:10px 12px;border-radius:8px;font-size:13px;cursor:pointer;min-height:46px;display:flex;align-items:center;line-height:1.3;margin-bottom:8px;';
            if (matched) style += 'border-color:var(--a1);background:var(--green-dim);color:var(--a1);opacity:0.85;cursor:default;';
            else if (wrongFlash) style += 'border-color:var(--red);background:var(--red-dim);color:var(--red);';
            return `<div onclick="${matched ? '' : `ciCCSelectMatchRight(${item.id})`}" style="${style}">${item.text}</div>`;
          })
          .join('');
        const msgHtml = cc.matchMsg
          ? `<div style="margin-bottom:12px;padding:10px 12px;border-radius:8px;font-size:13px;line-height:1.5;color:var(--ink);background:${cc.matchMsg.ok ? 'var(--green-dim)' : 'var(--red-dim)'};border:1px solid ${cc.matchMsg.ok ? 'var(--a1)' : 'var(--red)'}">${cc.matchMsg.html}</div>`
          : '';
        return `${msgHtml}<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px">
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--b1);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;text-align:center">🇬🇧 English</div>
                    ${leftHtml}
                  </div>
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:var(--b1);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;text-align:center">🇧🇷 Tradução</div>
                    ${rightHtml}
                  </div>
                </div>`;
      }

      function ciCCSelectMatchLeft(id) {
        const cc = ciGameState.cc;
        if (cc.matchedIds.includes(id)) return;
        cc.matchSelectedLeftId = id;
        renderCIContext();
      }

      function ciCCSelectMatchRight(id) {
        const cc = ciGameState.cc;
        if (cc.matchedIds.includes(id)) return;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        const scene = ciCCScene(concept, cc.phaseIdx);
        const key = cc.conceptId + '-' + cc.phaseIdx;
        const eng = (pid) => {
          const p = scene.pairs.find((x) => x.id === pid);
          return p ? p.eng.replace(/^\d+\.\s*/, '') : '';
        };
        const pt = (pid) => {
          const p = scene.pairs.find((x) => x.id === pid);
          return p ? p.pt : '';
        };
        if (!cc.matchSelectedLeftId) {
          cc.matchMsg = { ok: false, html: 'Toque primeiro numa frase em <strong>inglês</strong> (coluna da esquerda) e depois na tradução dela.' };
          renderCIContext();
          return;
        }

        if (cc.matchSelectedLeftId === id) {
          cc.matchedIds.push(id);
          cc.matchMsg = { ok: true, html: '✅ <strong>“' + ciCCEsc(eng(id)) + '”</strong> = ' + ciCCEsc(pt(id)) };
          cc.matchSelectedLeftId = null;
          if (cc.matchedIds.length === scene.pairs.length) {
            /* sem áudio de parabéns */
            const confused = (cc.matchConfused || []).map(eng);
            cc.answered[key] = { correct: true, misses: cc.matchMiss || 0, confused: confused.filter((t, i) => confused.indexOf(t) === i).slice(0, 3) };
          }
          renderCIContext();
        } else {
          const picked = cc.matchSelectedLeftId;
          cc.matchMiss = (cc.matchMiss || 0) + 1;
          if (!cc.matchConfused) cc.matchConfused = [];
          cc.matchConfused.push(picked);
          cc.matchMsg = {
            ok: false,
            html:
              '❌ <strong>“' + ciCCEsc(eng(picked)) + '”</strong> não significa “' + ciCCEsc(pt(id)) + '”. ' +
              'Essa tradução pertence a <strong>“' + ciCCEsc(eng(id)) + '”</strong>. Releia o inglês, pense na intenção da frase e procure outra tradução.'
          };
          cc.matchWrongFlashId = id;
          renderCIContext();
          setTimeout(() => {
            if (cc.matchWrongFlashId === id) {
              cc.matchWrongFlashId = null;
              renderCIContext();
            }
          }, 500);
        }
      }

      // ── DIAGNÓSTICO DE ERRO E ACERTO (Context Choice) ─────────────────
      // Um único lugar decide o que dizer sobre cada resposta. O card de
      // feedback e o resumo final usam a mesma função (ciCCDiagnose), então
      // sempre falam a mesma coisa. Para cada erro ele devolve:
      //   - o TIPO do erro (regência, concordância, pronome, tradução literal,
      //     tom, tempo, sentido, peça fora do lugar...);
      //   - o que EXATAMENTE mudou entre a sua resposta e a certa (palavra
      //     trocada, faltando ou sobrando), com destaque nas duas frases;
      //   - a explicação escrita na própria opção (diffReason) e a regra de
      //     ouro da fase (formula).
      // Para dar um tipo novo a uma opção específica, basta escrever
      // "errType": "regencia" (ou outro id de CC_ERR_TIPOS) na opção, no
      // dado da fase; sem isso o tipo é deduzido do texto da explicação.
      const CC_ERR_TIPOS = {
        regencia: { icon: '🔧', title: 'ERRO DE REGÊNCIA', tip: 'Depois dessa expressão, o verbo pede uma forma específica.' },
        concordancia: { icon: '🔧', title: 'ERRO DE CONCORDÂNCIA', tip: 'O verbo precisa combinar com quem faz a ação.' },
        pessoa: { icon: '👥', title: 'PESSOA ERRADA (I / WE)', tip: 'Escolha o pronome pelo QUEM está falando: você sozinho ou o grupo.' },
        literal: { icon: '🔤', title: 'TRADUÇÃO LITERAL', tip: 'Não traduza palavra por palavra: pense no bloco inteiro.' },
        tom: { icon: '🎭', title: 'TOM / REGISTRO', tip: 'Funciona na gramática, mas o tom não combina com a situação.' },
        tempo: { icon: '⏱️', title: 'TEMPO / HÁBITO', tip: 'Confira se a ideia é passado, presente ou hábito.' },
        sentido: { icon: '🧭', title: 'SENTIDO DIFERENTE', tip: 'Essa opção diz outra coisa; releia o contexto.' },
        pegadinha: { icon: '🪤', title: 'CAIU NA PEGADINHA', tip: 'Palavras parecidas não bastam: confira se o SENTIDO bate com a cena.' },
        parcial: { icon: '🔎', title: 'ACHOU SÓ UMA PISTA', tip: 'Uma pista sozinha engana: a certa se conecta com a expressão.' },
        quase: { icon: '⚠️', title: 'FUNCIONA, MAS NÃO É A MELHOR', tip: 'Não está errada, só perde para a opção mais natural.' },
        forma: { icon: '🔧', title: 'FORMA DO VERBO', tip: 'Confira a forma do verbo: base, -s, -ing ou passado.' },
        geral: { icon: '❌', title: 'ESCOLHA INCORRETA', tip: '' },
        tempo_esgotado: { icon: '⏰', title: 'TEMPO ESGOTADO', tip: 'Nesta fase vale a resposta automática, sem traduzir.' },
        peca_fora: { icon: '🧱', title: 'PEÇA QUE NÃO PERTENCE', tip: 'Alguns blocos são armadilhas de propósito.' },
        peca_falta: { icon: '🧱', title: 'PEÇA FALTANDO', tip: 'A expressão está incompleta.' },
        ordem: { icon: '🔀', title: 'ORDEM TROCADA', tip: 'As peças estão certas; a ordem é que define o sentido.' }
      };

      function ciCCEsc(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      }
      function ciCCPlain(s) {
        return String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
      }

      // Tipo do erro. Primeiro olha o que mudou de verdade entre a frase do
      // jogador e a certa (palavra a palavra); só depois lê o texto da explicação.
      function ciCCErrKind(opt, ops) {
        if (opt && opt.errType && CC_ERR_TIPOS[opt.errType]) return opt.errType;
        const t = ciCCPlain((opt && opt.diffReason) || '') + ' ' + ciCCPlain((opt && opt.ptMeaning) || '');
        if (/SUBÓTIMO|LIGEIRAMENTE|não é errad|menos natural|menos comum/i.test(t)) return 'quase';
        if (ops) {
          const ch = ops.filter((o) => o.t !== '=');
          const lw = (w) => String(w || '').toLowerCase().replace(/[^a-z']/g, '');
          if (ch.length === 1) {
            const o = ch[0];
            const A = lw(o.a), B = lw(o.b);
            if (o.t === '~') {
              if ((A === 'i' && B === 'we') || (A === 'we' && B === 'i')) return 'pessoa';
              if (B === A + 's' || A === B + 's' || (A === 'were' && B === 'was')) return 'concordancia';
              if (B === A + 'ing' || B.replace(/ing$/, '') === A || B.replace(/ing$/, 'e') === A || A.replace(/ing$/, '') === B) return 'regencia';
              if ((A === 'for' || A === 'at' || A === 'on' || A === 'in') && B === 'to') return 'regencia';
              if (B === A + 'd' || A === B + 'd' || B === A + 'ed' || A === B + 'ed') return 'tempo';
              if (A.length > 2 && B.length > 2 && A.slice(0, 3) === B.slice(0, 3)) return 'forma';
            }
            if (o.t === '-' && /^(to|for|of)$/.test(lw(o.a))) return 'regencia';
            if (o.t === '+' && /^(to|for|of)$/.test(lw(o.b))) return 'regencia';
          }
        }
        if (/3ª pessoa|concord|recebe -s|she\/he/i.test(t)) return 'concordancia';
        if (/gerúndio|-ing|v-ing|regência|preposição|infinitivo|terminação/i.test(t)) return 'regencia';
        if (/\bUse We\b|\bUse I\b|use o pronome|em nome d|do grupo|da equipe|individualiza|assunto pessoal/i.test(t)) return 'pessoa';
        if (/literal|calque|robótic|artificial|palavra por palavra|não existe|inventad/i.test(t)) return 'literal';
        if (/\btom\b|formal demais|informal|registro|polid|dissonân|cobrança/i.test(t)) return 'tom';
        if (/used to|hábito|passado|tempo verbal|didn't|did you/i.test(t)) return 'tempo';
        if (/sentido|significa|oposto|contrário|emoção|sentimento|expectativa|medo|pânico|ansiedade/i.test(t)) return 'sentido';
        if (opt && /\(/.test(opt.text || '')) return 'sentido';
        return 'geral';
      }

      // Diferença palavra a palavra entre duas frases (maior subsequência comum).
      // Devolve null quando as frases são diferentes demais para comparar.
      function ciCCWordDiff(mine, right) {
        const tok = (s) => String(s).trim().split(/\s+/).filter(Boolean);
        const norm = (w) => w.toLowerCase().replace(/[^a-z0-9'’áéíóúâêôãõç-]/gi, '');
        const a = tok(mine), b = tok(right);
        if (a.length < 3 || b.length < 3) return null;
        const n = a.length, m = b.length;
        const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
        for (let i = n - 1; i >= 0; i--)
          for (let j = m - 1; j >= 0; j--)
            L[i][j] = norm(a[i]) === norm(b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
        if (L[0][0] / Math.max(n, m) < 0.5) return null;
        const ops = [];
        let i = 0, j = 0;
        while (i < n && j < m) {
          if (norm(a[i]) === norm(b[j])) { ops.push({ t: '=', a: a[i], b: b[j] }); i++; j++; }
          else if (L[i + 1][j] >= L[i][j + 1]) { ops.push({ t: '-', a: a[i] }); i++; }
          else { ops.push({ t: '+', b: b[j] }); j++; }
        }
        while (i < n) ops.push({ t: '-', a: a[i++] });
        while (j < m) ops.push({ t: '+', b: b[j++] });
        // junta "- x" seguido de "+ y" em uma troca
        const out = [];
        for (let k = 0; k < ops.length; k++) {
          if (ops[k].t === '-' && ops[k + 1] && ops[k + 1].t === '+') { out.push({ t: '~', a: ops[k].a, b: ops[k + 1].b }); k++; }
          else out.push(ops[k]);
        }
        return out;
      }
      function ciCCDiffHtml(ops, side) {
        const bad = 'background:var(--red-dim);color:var(--red);border-bottom:2px solid var(--red);border-radius:3px;padding:0 3px;font-weight:800;';
        const good = 'background:var(--green-dim);color:var(--a1);border-bottom:2px solid var(--a1);border-radius:3px;padding:0 3px;font-weight:800;';
        return ops
          .map((o) => {
            if (o.t === '=') return ciCCEsc(o.a);
            if (side === 'mine') {
              if (o.t === '~' || o.t === '-') return `<span style="${bad}">${ciCCEsc(o.a)}</span>`;
              return `<span style="${bad}">⟨faltou⟩</span>`;
            }
            if (o.t === '~' || o.t === '+') return `<span style="${good}">${ciCCEsc(o.b)}</span>`;
            return '';
          })
          .filter(Boolean)
          .join(' ');
      }
      // Frase curta dizendo o que mudou: “meet” → “meeting”, faltou “to”, sobrou “for”.
      function ciCCDeltaText(ops) {
        const q = (s) => '“' + ciCCEsc(s.replace(/[.,!?;:]+$/, '')) + '”';
        const parts = [];
        ops.forEach((o) => {
          if (o.t === '~') parts.push(`você escreveu ${q(o.a)} e o certo é ${q(o.b)}`);
          else if (o.t === '-') parts.push(`sobrou ${q(o.a)}`);
          else if (o.t === '+') parts.push(`faltou ${q(o.b)}`);
        });
        if (!parts.length || parts.length > 3) return '';
        const s = parts.join('; ');
        return s.charAt(0).toUpperCase() + s.slice(1) + '.';
      }

      // Devolve tudo o que o card e o resumo precisam saber sobre a resposta.
      function ciCCDiagnose(scene, answered) {
        const d = { ok: false, kind: 'geral', delta: '', mineHtml: '', rightHtml: '', mineNote: '', rightNote: '', why: '', rule: scene.formula || '', traps: [] };
        if (scene.type === 'choice') {
          const right = scene.options.find((o) => o.correct) || { text: '', ptMeaning: '' };
          d.rightHtml = ciCCEsc(right.text);
          d.rightNote = right.ptMeaning || '';
          d.traps = scene.options
            .filter((o) => !o.correct)
            .map((o) => ({ text: o.text, kind: ciCCErrKind(o, ciCCWordDiff(o.text, right.text)), why: o.diffReason || '' }));
          if (answered === -1) {
            d.kind = 'tempo_esgotado';
            d.mineHtml = '⏰ nenhuma opção marcada';
            d.mineNote = 'Os 5 segundos acabaram antes da escolha.';
            d.delta = 'Você sabia a resposta? Então o problema foi a velocidade, não o conhecimento.';
            d.why = 'Nesta fase a resposta precisa sair sozinha. O gatilho que você devia procurar era <strong>' + ciCCEsc(scene.formula || '') + '</strong>.';
            return d;
          }
          const opt = scene.options[answered];
          d.ok = !!opt.correct;
          d.mineHtml = ciCCEsc(opt.text);
          d.mineNote = opt.ptMeaning || '';
          if (d.ok) return d;
          d.why = opt.diffReason || (scene.feedback && scene.feedback.error) || '';
          const ops = ciCCWordDiff(opt.text, right.text);
          d.kind = ciCCErrKind(opt, ops);
          if (ops && ops.some((o) => o.t !== '=')) {
            d.mineHtml = ciCCDiffHtml(ops, 'mine');
            d.rightHtml = ciCCDiffHtml(ops, 'right');
            d.delta = ciCCDeltaText(ops);
          }
          if (!d.delta && !/\n/.test(opt.text + right.text)) {
            const cut = (t) => t.replace(/\s*\(.*$/, '');
            d.delta = 'Você marcou “' + ciCCEsc(cut(opt.text)) + '”, mas a resposta certa era “' + ciCCEsc(cut(right.text)) + '”.';
          }
          return d;
        }
        if (scene.type === 'investigate') {
          const rights = scene.options.filter((o) => o.correct);
          const picks = (answered && answered.picks) || [];
          const mine = picks.map((i) => scene.options[i]).filter(Boolean);
          const chip = 'border-radius:3px;padding:0 3px;font-weight:800;border-bottom:2px solid ';
          const q = (s) => '“' + ciCCEsc(s) + '”';
          d.ok = !!(answered && answered.correct);
          d.rightHtml = rights.map((o) => `<span style="${chip}var(--a1);background:var(--green-dim);color:var(--a1)">${ciCCEsc(o.text)}</span>`).join(' + ');
          d.rightNote = rights.map((o) => o.ptMeaning).filter(Boolean).join(' · ') + ' — as duas pistas se conectam: uma é a expressão, a outra confirma o sentido dela.';
          d.traps = scene.options
            .filter((o) => !o.correct)
            .map((o) => ({ text: o.text, kind: o.errType && CC_ERR_TIPOS[o.errType] ? o.errType : 'pegadinha', why: o.diffReason || '' }));
          if (d.ok) return d;
          const hit = mine.filter((o) => o.correct);
          const bad = mine.filter((o) => !o.correct);
          const miss = rights.filter((o) => mine.indexOf(o) < 0);
          d.mineHtml = mine
            .map((o) => (o.correct ? `<span style="${chip}var(--a1);background:var(--green-dim);color:var(--a1)">${ciCCEsc(o.text)}</span>` : `<span style="${chip}var(--red);background:var(--red-dim);color:var(--red)">${ciCCEsc(o.text)}</span>`))
            .join(' + ') || '(nenhuma pista marcada)';
          d.mineNote = 'Verde = pista que se conecta · vermelho = pegadinha.';
          d.kind = hit.length === 1 ? 'parcial' : bad[0] && bad[0].errType && CC_ERR_TIPOS[bad[0].errType] ? bad[0].errType : 'pegadinha';
          d.delta = hit.length === 1
            ? 'Você achou ' + q(hit[0].text) + ', mas ' + q(bad[0].text) + ' não se conecta a ela' + (miss.length ? '; a pista que faltou era ' + q(miss[0].text) + '.' : '.')
            : 'As pistas marcadas não se conectam. As certas eram ' + rights.map((o) => q(o.text)).join(' e ') + '.';
          d.why = bad.map((o) => q(o.text) + ': ' + (o.diffReason || 'não prova o sentido da expressão.')).join('<br><br>');
          return d;
        }
        if (scene.type === 'transfer') {
          const picks = (answered && answered.picks) || [];
          const rights = scene.steps.map((s) => s.options.find((o) => o.correct) || { text: '' });
          d.ok = !!(answered && answered.correct);
          d.rightHtml = scene.steps.map((s, i) => `<div><b>${ciCCEsc(s.env)}:</b> ${ciCCEsc(rights[i].text)}</div>`).join('');
          d.rightNote = 'A expressão é a mesma em todas as situações; só o ambiente muda.';
          d.traps = [];
          if (d.ok) return d;
          const wrongs = scene.steps.map((s, i) => ({ s: s, o: s.options[picks[i]] })).filter((x) => x.o && !x.o.correct);
          d.mineHtml = scene.steps
            .map((s, i) => {
              const o = s.options[picks[i]] || { text: '—', correct: false };
              const c = o.correct ? 'var(--a1)' : 'var(--red)';
              return `<div><b>${ciCCEsc(s.env)}:</b> <span style="color:${c};font-weight:800">${ciCCEsc(o.text)}</span></div>`;
            })
            .join('');
          d.mineNote = 'Verde = reconheceu · vermelho = errou naquela situação.';
          d.kind = wrongs[0] && wrongs[0].o.errType && CC_ERR_TIPOS[wrongs[0].o.errType] ? wrongs[0].o.errType : 'sentido';
          d.delta = 'Você errou ' + (wrongs.length === 1 ? 'a situação ' : 'as situações ') + wrongs.map((w) => '“' + ciCCEsc(w.s.env) + '”').join(' e ') + ': a expressão é a mesma, mesmo com o ambiente diferente.';
          d.why = wrongs.map((w) => '<strong>' + ciCCEsc(w.s.env) + '</strong> — “' + ciCCEsc(w.s.sentence) + '”: ' + (w.o.diffReason || '')).join('<br><br>');
          return d;
        }
        if (scene.type === 'detective') {
          const picks = (answered && answered.picks) || [];
          const pct = Math.round((scene.passRate || 0.8) * 100);
          d.ok = !!(answered && answered.correct);
          d.rightHtml = 'Meta: ' + pct + '% de acertos';
          d.mineHtml = 'Você acertou ' + ((answered && answered.hits) || 0) + ' de ' + ciCCDtList(scene, answered).length;
          d.traps = [];
          if (d.ok) return d;
          const missed = ciCCDtList(scene, answered).filter((c, k) => !(c.options[picks[k]] && c.options[picks[k]].correct));
          d.kind = 'sentido';
          d.delta = d.mineHtml + '; a meta era ' + pct + '%.';
          d.why = 'Revise: ' + missed.map((c) => '“' + ciCCEsc(c.title) + '”').join(', ');
          return d;
        }
        if (scene.type === 'situation') {
          const pctS = Math.round((scene.passRate || 0.75) * 100);
          d.ok = !!(answered && answered.correct);
          d.rightHtml = 'Meta: ' + pctS + '% das lacunas';
          d.mineHtml = 'Você acertou ' + ((answered && answered.pts) || 0) + ' de ' + ((answered && answered.total) || 0) + ' lacunas';
          d.traps = [];
          if (d.ok) return d;
          d.kind = 'sentido';
          d.delta = d.mineHtml + '; a meta era ' + pctS + '%.';
          d.why = 'Cada situação pede uma ideia: expectativa do que vem, reação que escapa, hábito que acabou ou desfecho. Antes de escolher, descubra qual delas a cena mostra.';
          return d;
        }
        if (scene.type === 'mystery') {
          const pctM = Math.round((scene.passRate || 0.7) * 100);
          d.ok = !!(answered && answered.correct);
          d.rightHtml = 'Meta: ' + pctM + '% dos pontos';
          d.mineHtml = 'Você somou ' + ciCCRpNum((answered && answered.pts) || 0) + ' de ' + ((answered && answered.total) || 0) + ' pontos';
          d.traps = [];
          if (d.ok) return d;
          const intu = (answered && answered.guess) || 0;
          d.kind = 'parcial';
          d.delta = d.mineHtml + '; a meta era ' + pctM + '%.' + (intu ? ' Em ' + intu + (intu === 1 ? ' investigação' : ' investigações') + ' você acertou a conclusão sem achar a prova.' : '');
          d.why = 'Conclusão sem prova vale só metade. Releia o texto e aponte o trecho que diz a coisa com todas as letras.';
          return d;
        }
        if (scene.type === 'rephrase') {
          const pctR = Math.round((scene.passRate || 0.7) * 100);
          const drawR = (answered && answered.draw) || [];
          const picksR = (answered && answered.picks) || [];
          d.ok = !!(answered && answered.correct);
          d.rightHtml = 'Meta: ' + pctR + '% dos pontos';
          d.mineHtml = 'Você somou ' + ciCCRpNum((answered && answered.pts) || 0) + ' de ' + ((answered && answered.total) || drawR.length) + ' pontos';
          d.traps = [];
          if (d.ok) return d;
          const missedR = drawR.filter((ri, k) => {
            const o = scene.rounds[ri].options[picksR[k]];
            return !(o && o.fit === 'E');
          });
          d.kind = 'sentido';
          d.delta = d.mineHtml + '; a meta era ' + pctR + '%.';
          d.why = 'Revise: ' + missedR.map((ri) => '“' + ciCCEsc(scene.modes[scene.rounds[ri].mode].title) + '”').join(', ');
          return d;
        }
        if (scene.type === 'sentence') {
          // Mesma conferência dos blocos (peça fora / peça faltando / ordem),
          // com a explicação específica de cada peça-armadilha (scene.pieceNotes).
          const ds = ciCCDiagnose(Object.assign({}, scene, { type: 'blocks' }), answered);
          if (ds.ok) return ds;
          const chosenS = (answered && answered.chosen) || [];
          const poolS = scene.targetBlocks.slice();
          const extrasS = [];
          chosenS.forEach((w) => {
            const k = poolS.indexOf(w);
            if (k >= 0) poolS.splice(k, 1);
            else extrasS.push(w);
          });
          const notesS = extrasS.filter((w) => scene.pieceNotes && scene.pieceNotes[w]).map((w) => '<li style="margin-bottom:4px">' + scene.pieceNotes[w] + '</li>');
          if (ds.delta) ds.delta = ds.delta.replace(/que não faz(em)? parte da expressão/, 'que não faz$1 parte desta frase');
          if (notesS.length) ds.why = '<ul style="margin:0;padding-left:18px">' + notesS.join('') + '</ul>';
          else if (ds.why) ds.why = ds.why.replace('a expressão real só usa as peças da fórmula', 'a frase só usa as peças que a estrutura pede');
          ds.mineNote = (ds.mineNote || '').replace('não pertence', 'não entra na frase');
          return ds;
        }
        if (scene.type === 'blocks') {
          const target = scene.targetBlocks.slice();
          const chosen = (answered && answered.chosen) || [];
          d.ok = !!(answered && answered.correct);
          d.rightHtml = ciCCEsc(target.join(' '));
          d.rightNote = 'Montagem e ordem corretas.';
          if (d.ok) return d;
          const pool = target.slice();
          const extras = [];
          chosen.forEach((w) => {
            const k = pool.indexOf(w);
            if (k >= 0) pool.splice(k, 1);
            else extras.push(w);
          });
          const missing = pool; // o que sobrou do alvo
          const chipBase = 'display:inline-block;border-radius:5px;padding:1px 8px;margin:0 3px 3px 0;font-weight:800;border:1.5px solid ';
          const chips = chosen
            .map((w, i) => {
              if (extras.indexOf(w) >= 0 && target.indexOf(w) < 0) return `<span style="${chipBase}var(--red);background:var(--red-dim);color:var(--red);text-decoration:line-through">${ciCCEsc(w)}</span>`;
              if (target[i] === w) return `<span style="${chipBase}var(--a1);background:var(--green-dim);color:var(--a1)">${ciCCEsc(w)}</span>`;
              return `<span style="${chipBase}var(--gold);background:var(--gold-dim);color:var(--gold)">${ciCCEsc(w)}</span>`;
            })
            .join('');
          const gaps = missing.slice(0, 2).map((w) => `<span style="${chipBase}var(--red);border-style:dashed;color:var(--red)">faltou: ${ciCCEsc(w)}</span>`).join('') + (missing.length > 2 ? `<span style="${chipBase}var(--red);border-style:dashed;color:var(--red)">+${missing.length - 2} peças</span>` : '');
          d.mineHtml = chips + gaps || '(vazio)';
          d.mineNote = 'Verde = no lugar certo · amarelo = peça certa, lugar errado · vermelho = não pertence.';
          const q = (s) => '“' + ciCCEsc(s) + '”';
          const faltas = missing.length > 3 ? missing.length + ' peças (a próxima era ' + q(missing[0]) + ')' : missing.map(q).join(', ');
          if (extras.length) {
            d.kind = 'peca_fora';
            d.delta = (extras.length === 1 ? 'Você usou ' + q(extras[0]) + ', que não faz parte da expressão' : 'Você usou ' + extras.map(q).join(', ') + ', que não fazem parte da expressão') + (missing.length ? '; e faltou ' + faltas + '.' : '.');
            d.why = 'Os blocos extras são armadilhas: parecem plausíveis, mas a expressão real só usa as peças da fórmula.';
          } else if (missing.length) {
            d.kind = 'peca_falta';
            d.delta = 'Faltou ' + faltas + '. Sem isso a expressão fica incompleta.';
            d.why = 'Conte as peças da fórmula: ela mostra exatamente quantos blocos formam a expressão.';
          } else {
            d.kind = 'ordem';
            const firstBad = chosen.findIndex((w, i) => w !== target[i]);
            d.delta = 'As peças estão certas, mas a ordem não: na posição ' + (firstBad + 1) + ' entrou ' + q(chosen[firstBad]) + ' e devia ser ' + q(target[firstBad]) + '.';
            d.why = 'Em inglês a ordem carrega o sentido. A sequência natural é <strong>' + ciCCEsc(target.join(' ')) + '</strong>.';
          }
          return d;
        }
        d.ok = true;
        return d;
      }

      // ── PAINEL DE FEEDBACK (comum às 3 mecânicas) ─────────────────────
      // Tudo o que aparece aqui vem de ciCCDiagnose (ver acima): o tipo do erro,
      // o que mudou entre a sua resposta e a certa, o porquê e a regra a fixar.
      function ciCCTrapsHtml(traps, skipText, title) {
        const list = (traps || []).filter((t) => t.text !== skipText);
        if (!list.length) return '';
        const items = list
          .map((t) => {
            const k = CC_ERR_TIPOS[t.kind] || CC_ERR_TIPOS.geral;
            return `<li style="margin-bottom:8px"><span style="font-family:monospace;font-weight:700;color:var(--ink)">${ciCCEsc(t.text)}</span><br><span style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:800;letter-spacing:0.5px;color:var(--ink3)">${k.icon} ${k.title}</span> — ${t.why}</li>`;
          })
          .join('');
        return `<details style="margin-top:10px;background:var(--surface2);border:1px solid var(--border);border-radius:6px;padding:8px 10px">
                  <summary style="cursor:pointer;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;color:var(--ink3)">${title} (${list.length})</summary>
                  <ul style="margin:8px 0 0;padding-left:18px;font-size:12px;color:var(--ink2);line-height:1.5">${items}</ul>
                </details>`;
      }

      function ciCCRenderFeedback(scene, key, answered, isLast) {
        if (scene.type === 'situation') return ciCCSituationReport(scene, answered);
        if (scene.type === 'mystery') return ciCCMysteryReport(scene, answered);
        if (scene.type === 'rephrase') return ciCCRephraseReport(scene, answered);
        // Fase "Construa a frase": feedback padrão + painel de explicação peça a peça
        if (scene.type === 'sentence' && !arguments[4]) {
          return ciCCRenderFeedback(scene, key, answered, isLast, true) + ciCCSentenceExplain(scene);
        }
        if (scene.type === 'detective') return ciCCDetectiveReport(scene, answered);
        const diag = ciCCDiagnose(scene, answered);
        const cc = ciGameState.cc;

        if (diag.ok) {
          const speed = scene.isResponseBuilder && cc.speed && cc.speed[key] != null ? cc.speed[key] : null;
          let extra = '';
          if (scene.type === 'matching') {
            const rec = answered && typeof answered === 'object' ? answered : null;
            const miss = rec && rec.misses ? rec.misses : 0;
            extra = miss === 0
              ? `<div style="background:var(--green-dim);border-left:3px solid var(--a1);padding:8px 10px;border-radius:0 6px 6px 0;margin-top:10px;font-size:12px;color:var(--ink2);line-height:1.5"><strong>Sem nenhum erro:</strong> todas as ligações de primeira.</div>`
              : `<div style="background:var(--gold-dim);border-left:3px solid var(--gold);padding:8px 10px;border-radius:0 6px 6px 0;margin-top:10px;font-size:12px;color:var(--ink2);line-height:1.5"><strong>${miss} ${miss === 1 ? 'ligação errada' : 'ligações erradas'} no caminho.</strong> ${rec.confused && rec.confused.length ? 'As frases que mais pediram revisão: ' + rec.confused.map((t) => '“' + ciCCEsc(t) + '”').join('; ') + '.' : ''}</div>`;
          }
          return `<div style="margin-top:14px;border:1px solid var(--a1);background:var(--green-dim);border-radius:8px;overflow:hidden">
                    <div style="background:var(--green-strong);color:#fff;padding:10px 14px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;display:flex;justify-content:space-between;gap:8px"><span>🎯 RESPOSTA EXCELENTE!</span>${speed !== null ? `<span>⚡ ${speed.toFixed(1)}s</span>` : ''}</div>
                    <div style="padding:14px">
                      <div style="background:var(--bg2);border:1px dashed var(--border2);border-radius:6px;padding:8px 10px;font-family:'Barlow Condensed',sans-serif;font-size:12px;color:var(--ink2);margin-bottom:10px">Conceito Chave: <strong style="color:var(--b1)">${scene.formula || ''}</strong></div>
                      <div style="font-size:13px;color:var(--ink2);line-height:1.6">${(scene.feedback && scene.feedback.anchor) || ''}</div>
                      ${
                        scene.feedback && scene.feedback.usageDetail
                          ? `<div style="background:var(--green-dim);border-left:3px solid var(--a1);padding:8px 10px;border-radius:0 6px 6px 0;margin-top:10px;font-size:12px;color:var(--ink2);line-height:1.5">
                              <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;text-transform:uppercase;color:var(--a1);font-weight:800;margin-bottom:3px">💡 Aplicação Prática</div>
                              ${scene.feedback.usageDetail}
                            </div>`
                          : ''
                      }
                      ${extra}
                      ${ciCCTrapsHtml(diag.traps, null, 'Por que as outras opções não servem')}
                    </div>
                  </div>`;
        }

        const kind = CC_ERR_TIPOS[diag.kind] || CC_ERR_TIPOS.geral;
        const soft = diag.kind === 'quase';
        const mineLabel = soft ? '⚠️ ACEITÁVEL' : diag.kind === 'tempo_esgotado' ? '⏰ SEM RESPOSTA' : '❌ INCORRETO';
        const mineTitle = diag.kind === 'tempo_esgotado' ? 'Sua Resposta' : 'Sua Escolha';
        const mineColor = soft ? 'var(--gold)' : 'var(--red)';
        const mineBg = soft ? 'var(--gold-dim)' : 'var(--red-dim)';
        const headBg = soft ? 'var(--gold)' : 'var(--red-strong)';
        const headFg = soft ? '#2a1c00' : '#fff';
        const lead = diag.delta || kind.tip;
        return `<div style="margin-top:14px;border:1px solid ${mineColor};background:${mineBg};border-radius:8px;overflow:hidden">
                  <div style="background:${headBg};color:${headFg};padding:10px 14px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:0.5px">${kind.icon} ${kind.title}</div>
                  <div style="padding:14px">
                    ${lead ? `<div style="font-size:14px;font-weight:700;color:var(--ink);line-height:1.5;margin-bottom:12px">${lead}</div>` : ''}
                    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px">
                      <div style="border-radius:6px;padding:10px;background:${mineBg};border:1px solid ${mineColor}">
                        <div style="font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;font-size:11px;margin-bottom:4px;display:flex;justify-content:space-between;color:${mineColor}"><span>${mineTitle}</span><span>${mineLabel}</span></div>
                        <div style="font-weight:700;color:var(--ink);margin-bottom:4px;font-family:monospace;font-size:13px;line-height:1.7">${diag.mineHtml}</div>
                        <div style="color:var(--ink2);font-size:12px;font-style:italic">${diag.mineNote || ''}</div>
                      </div>
                      <div style="border-radius:6px;padding:10px;background:var(--green-dim);border:1px solid var(--a1)">
                        <div style="font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;font-size:11px;margin-bottom:4px;display:flex;justify-content:space-between;color:var(--a1)"><span>Resposta Correta</span><span>✅ CORRETO</span></div>
                        <div style="font-weight:700;color:var(--ink);margin-bottom:4px;font-family:monospace;font-size:13px;line-height:1.7">${diag.rightHtml}</div>
                        <div style="color:var(--ink2);font-size:12px;font-style:italic">${diag.rightNote || ''}</div>
                      </div>
                    </div>
                    ${diag.why ? `<div style="background:var(--surface2);border-left:3px solid ${mineColor};padding:8px 10px;border-radius:0 6px 6px 0">
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;text-transform:uppercase;color:${mineColor};font-weight:800;margin-bottom:3px">🔍 Por que isso não funciona</div>
                      <div style="font-size:12px;color:var(--ink2);line-height:1.5">${diag.why}</div>
                    </div>` : ''}
                    <div style="background:var(--bg2);border:1px dashed var(--border);border-radius:6px;padding:8px 10px;margin-top:10px">
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;text-transform:uppercase;color:var(--b1);font-weight:800;margin-bottom:3px">📌 Para acertar da próxima vez</div>
                      <div style="font-size:12px;color:var(--ink2);line-height:1.5">${kind.tip ? kind.tip + ' ' : ''}Estrutura-alvo: <strong style="color:var(--b1)">${scene.formula || ''}</strong></div>
                    </div>
                    ${ciCCTrapsHtml(diag.traps, scene.type === 'choice' && scene.options[answered] ? scene.options[answered].text : null, 'As outras armadilhas desta pergunta')}
                  </div>
                </div>`;
      }

      // ── CI Game 1 (old simple version — kept for data only, replaced above) ──
      function renderCIContextChoice() {
        const container = document.getElementById('cig-content');
        const idx = ciGameState.ccIdx;
        const total = CI_CONTEXT_CHOICE.length;

        if (idx >= total) {
          const correct = Object.values(ciGameState.ccAnswers).filter(Boolean).length;
          const pct = Math.round((correct / total) * 100);
          container.innerHTML = `
                  <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid #1d6fa4;padding:40px 32px;text-align:center">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:64px;font-weight:900;color:#1d6fa4;line-height:1">${pct}%</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:16px">${correct}/${total} corretas</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:380px;margin:0 auto 24px;line-height:1.7">
                      ${pct === 100 ? 'Perfeito — você usou o contexto para entender cada frase.' : pct >= 75 ? 'Bom trabalho. O contexto está guiando sua compreensão.' : 'Continue. Cada frase que você encontra em contexto real fica mais clara.'}
                    </div>
                    <button class="btn-check" style="background:#1d6fa4;border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                      onclick="ciGameState.ccIdx=0;ciGameState.ccAnswers={};ciGameState.ccShuffled=null;renderCIContextChoice()">Tentar novamente</button>
                  </div>`;
          return;
        }

        const item = CI_CONTEXT_CHOICE[idx];
        if (!ciGameState.ccShuffled) ciGameState.ccShuffled = {};
        if (!ciGameState.ccShuffled[idx]) {
          ciGameState.ccShuffled[idx] = shuffleArr([item.correct, ...item.wrong]);
        }
        const options = ciGameState.ccShuffled[idx];
        const answered = ciGameState.ccAnswers[idx];

        const optHtml = options
          .map((opt) => {
            let extra = '';
            if (answered !== undefined) {
              if (opt === item.correct) extra = 'background:rgba(45,106,79,0.1);border-color:#2d6a4f;color:#2d6a4f;';
              else if (opt === answered) extra = 'background:rgba(139,26,26,0.08);border-color:var(--red);color:var(--red);text-decoration:line-through;';
            }
            return `<button class="quiz-option" style="${extra}font-size:14px;padding:10px 16px;" onclick="selectCICC(${idx},'${opt.replace(/'/g, "\\'")}','${item.correct.replace(/'/g, "\\'")}')">
                  ${opt}
                </button>`;
          })
          .join('');

        const feedbackHtml =
          answered !== undefined
            ? `
                <div style="margin-top:12px;font-size:13px;padding:10px 14px;background:var(--bg2);border-left:3px solid ${answered === item.correct ? '#2d6a4f' : 'var(--red)'};color:${answered === item.correct ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                  ${answered === item.correct ? '✓ ' : '✗ '}${item.hint}
                </div>`
            : '';

        container.innerHTML = `
                <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
                  <div style="background:#1d6fa4;padding:14px 24px;display:flex;align-items:center;justify-content:space-between">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🖼️ Context Choice</span>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;color:rgba(255,255,255,0.7)">${idx + 1} / ${total}</span>
                  </div>
                  <div style="padding:24px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Qual é o significado desta frase em contexto?</div>
                    <div style="background:var(--bg2);border-left:4px solid #1d6fa4;padding:18px 22px;margin-bottom:20px;display:flex;align-items:center;gap:14px">
                      <span style="font-size:28px;flex-shrink:0">🖼️</span>
                      <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:22px;color:var(--ink);line-height:1.5">${item.sentence}</div>
                    </div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3);margin-bottom:10px">Escolha a tradução correta:</div>
                    <div style="display:flex;flex-direction:column;gap:8px">${optHtml}</div>
                    ${feedbackHtml}
                  </div>
                  <div style="padding:12px 24px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end">
                    <button class="btn-check" style="background:#1d6fa4;border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer;${answered === undefined ? 'opacity:0.4;cursor:not-allowed' : ''}"
                      ${answered === undefined ? 'disabled' : ''} onclick="ciGameState.ccIdx++;renderCIContextChoice();scrollToCIContent()">
                      ${idx + 1 < total ? 'Próxima →' : 'Ver resultado →'}
                    </button>
                  </div>
                </div>`;
      }

      function selectCICC(idx, chosen, correct) {
        if (ciGameState.ccAnswers[idx] !== undefined) return;
        ciGameState.ccAnswers[idx] = chosen;
        AudioEngine.speak(CI_CONTEXT_CHOICE[idx].sentence, () => {});
        renderCIContextChoice();
      }

