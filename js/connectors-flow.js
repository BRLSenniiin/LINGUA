      // ═══════════════════════════════════
      // CONNECTORS & FLOW SYSTEM
      // ═══════════════════════════════════

      // ── CF DATA ──

      const CF_LOGIC_DETECTOR = [
        {
          partA: 'I was exhausted.',
          partB: 'I kept working.',
          options: ['because', 'but', 'therefore'],
          answer: 1,
          feedback: 'A segunda ideia vai contra a expectativa — estava exausto, mas continuou. Isso é contraste → "but".',
        },
        {
          partA: 'She studied every day.',
          partB: 'she passed the exam.',
          options: ['Although', 'Therefore', 'Besides'],
          answer: 1,
          feedback: '"Therefore" introduz uma consequência lógica — estudou muito, logo passou. Causa → efeito.',
        },
        {
          partA: 'I love jazz.',
          partB: 'I enjoy classical music.',
          options: ['however', 'also', 'although'],
          answer: 1,
          feedback: '"Also" adiciona uma nova preferência sem contradizer a anterior. Isso é adição.',
        },
        {
          partA: 'The meeting was long.',
          partB: 'it was productive.',
          options: ['because', 'also', 'Nevertheless'],
          answer: 2,
          feedback: '"Nevertheless" sinaliza que algo positivo aconteceu apesar da expectativa negativa (reunião longa). Contraste formal.',
        },
        {
          partA: "He didn't sleep well.",
          partB: 'he felt tired all day.',
          options: ['As a result', 'Although', 'Furthermore'],
          answer: 0,
          feedback: '"As a result" introduz a consequência de não ter dormido bem. Causa → efeito.',
        },
        {
          partA: 'The price is high.',
          partB: 'the quality is excellent.',
          options: ['so', 'however', 'since'],
          answer: 1,
          feedback: '"However" marca uma quebra de expectativa — preço alto, mas a qualidade compensa. Contraste.',
        },
        {
          partA: 'It was raining.',
          partB: 'we went for a walk.',
          options: ['even though', 'therefore', 'also'],
          answer: 0,
          feedback: '"Even though" conecta uma ideia inesperada — foi caminhar mesmo com chuva. Contraste.',
        },
        {
          partA: 'I was hungry.',
          partB: 'I ordered pizza.',
          options: ['however', 'but', 'so'],
          answer: 2,
          feedback: '"So" conecta causa (fome) ao resultado (pedir pizza) de forma natural e informal.',
        },
      ];

      const CF_FLOW_BUILDER = [
        {
          sentence_a: 'I studied a lot.',
          sentence_b: 'I passed the exam.',
          blank_position: 'start_b',
          answer: 'Therefore',
          options: ['However', 'Therefore', 'Although', 'Besides'],
          explain: '"Therefore" introduz o resultado lógico de ter estudado muito.',
        },
        {
          sentence_a: 'She is talented.',
          sentence_b: 'she needs practice.',
          blank_position: 'start_b',
          answer: 'However',
          options: ['Therefore', 'However', 'Since', 'Also'],
          explain: '"However" marca a virada — talentosa, mas ainda precisa praticar.',
        },
        {
          sentence_a: 'I was late.',
          sentence_b: 'I took a taxi.',
          blank_position: 'start_b',
          answer: 'So',
          options: ['Although', 'So', 'Furthermore', 'Nevertheless'],
          explain: '"So" conecta a causa (estar atrasado) ao resultado (pegar táxi).',
        },
        {
          sentence_a: "He didn't apologise.",
          sentence_b: 'she forgave him.',
          blank_position: 'start_b',
          answer: 'Nevertheless',
          options: ['Because', 'Nevertheless', 'Also', 'Since'],
          explain: '"Nevertheless" mostra que ela perdoou apesar de ele não ter pedido desculpas — inesperado.',
        },
        {
          sentence_a: 'The food was cold.',
          sentence_b: 'I was hungry, I ate everything.',
          blank_position: 'start_b',
          answer: 'Although',
          options: ['Therefore', 'So', 'Although', 'Moreover'],
          explain: '"Although" introduz a condição que contrasta com o que veio depois — frio, mas comeu tudo.',
        },
        {
          sentence_a: 'She works full-time.',
          sentence_b: 'she volunteers on weekends.',
          blank_position: 'start_b',
          answer: 'Moreover',
          options: ['However', 'Moreover', 'Because', 'Overall'],
          explain: '"Moreover" acrescenta uma informação que reforça a impressão anterior — trabalha muito E ainda faz voluntariado.',
        },
      ];

      const CF_SORT_CONNECTORS = [
        { word: 'however', correct: 'contrast' },
        { word: 'because', correct: 'cause' },
        { word: 'furthermore', correct: 'addition' },
        { word: 'in conclusion', correct: 'conclusion' },
        { word: 'but', correct: 'contrast' },
        { word: 'therefore', correct: 'cause' },
        { word: 'also', correct: 'addition' },
        { word: 'to sum up', correct: 'conclusion' },
        { word: 'although', correct: 'contrast' },
        { word: 'as a result', correct: 'cause' },
        { word: 'moreover', correct: 'addition' },
        { word: 'finally', correct: 'conclusion' },
        { word: 'nevertheless', correct: 'contrast' },
        { word: 'since', correct: 'cause' },
        { word: 'in addition', correct: 'addition' },
        { word: 'overall', correct: 'conclusion' },
      ];

      const CF_MERGE_ITEMS = [
        {
          a: 'I was hungry.',
          b: 'I ordered pizza.',
          suggested: 'so',
          result: 'I was hungry, so I ordered pizza.',
          explain: '"So" une causa e efeito numa frase só — conversacional e natural.',
        },
        {
          a: 'She was tired.',
          b: 'She finished the report.',
          suggested: 'but',
          result: 'She was tired, but she finished the report.',
          explain: '"But" mostra o contraste — cansada, porém terminou mesmo assim.',
        },
        {
          a: "He didn't study.",
          b: 'He failed the test.',
          suggested: 'therefore',
          result: "He didn't study; therefore, he failed the test.",
          explain: '"Therefore" conecta causa e consequência de forma mais formal e enfática.',
        },
        {
          a: 'The hotel was expensive.',
          b: 'The view was amazing.',
          suggested: 'although',
          result: 'Although the hotel was expensive, the view was amazing.',
          explain: '"Although" começa a frase com a condição (preço alto) antes de revelar a parte positiva.',
        },
        {
          a: 'I enjoy cooking.',
          b: 'I love eating out.',
          suggested: 'also',
          result: 'I enjoy cooking. I also love eating out.',
          explain: '"Also" adiciona mais informação sobre gostos sem contradizer o primeiro.',
        },
        {
          a: 'The project was complex.',
          b: 'The team delivered on time.',
          suggested: 'despite this',
          result: 'The project was complex. Despite this, the team delivered on time.',
          explain: '"Despite this" retoma o obstáculo mencionado antes de revelar o resultado positivo inesperado.',
        },
      ];

      // ── CONTEXT CHOICE — COMPREHENSIBLE INPUT ──
      // 4 conceitos × 10 fases: discovery→recognition→missing→new_context→production
      const CC_CONCEPTS = [
        {
          id: 'looking-forward',
          icon: '🗓️',
          name: 'Showing Anticipation',
          desc: 'Expressar que você está animado esperando algo',
          chunk: 'looking forward to',
          breakdown: [
            { icon: '👁️', word: 'LOOK', meaning: 'Olhar / direcionar atenção' },
            { icon: '⏩', word: 'FORWARD', meaning: 'Para a frente (rumo ao futuro)' },
            { icon: '🎯', word: 'TO', meaning: 'Em direção a algo/alguém' },
          ],
          beforeAfter: [0, 9], // Fase 1 (início) × Fase 10 (fim): o resumo compara as duas
          phases: [
            {
              "type": "investigate",
              "tag": "🔎 FASE 1: CONTEXT INVESTIGATION",
              "pickCount": 2,
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Dani",
              "chatMessage": "Okay, the results come out at 6 and I keep checking my phone. Sam, please forward me the link when it's up. Honestly, I'm looking forward to finding out, even if I'm a little nervous. I've been counting down the days since March.",
              "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
              "question": "Marque as 2 pistas que se conectam e provam que a pessoa espera algo com vontade.",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
              "options": [
                {
                  "text": "looking forward to finding out",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Esperar com vontade para descobrir."
                },
                {
                  "text": "counting down the days since March",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Contando os dias desde março."
                },
                {
                  "text": "forward me the link",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Me encaminhe o link.",
                  "diffReason": "<strong>PEGADINHA DA PALAVRA.</strong> Aqui <i>forward</i> é verbo (encaminhar). Repete a palavra, mas não tem relação com esperar algo.",
                  "errType": "pegadinha"
                },
                {
                  "text": "I keep checking my phone",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Continuo olhando o celular.",
                  "diffReason": "<strong>É só um comportamento.</strong> Quem está com medo também fica olhando o celular; sozinho, isso não prova que ela espera com vontade.",
                  "errType": "sentido"
                },
                {
                  "text": "a little nervous",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Um pouco nervosa.",
                  "diffReason": "<strong>É outro sentimento.</strong> O nervosismo convive com a expectativa, mas não é a expressão nem prova que ela quer saber.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "As duas pistas se conectam: <strong>looking forward to finding out</strong> é a expressão e <strong>counting down the days</strong> confirma o sentido, porque quem conta os dias espera com vontade. Em \"forward me the link\", <i>forward</i> é outro verbo (encaminhar).",
                "usageDetail": "Depois de <b>to</b> vem substantivo ou verbo com <b>-ing</b>: looking forward to <b>finding</b> out. Se vier verbo sem -ing, a frase fica errada."
              }
            },
            {
              "type": "choice",
              "tag": "🎯 FASE 2: SÓ UMA ENCAIXA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Hana · equipe",
              "chatMessage": "Are you coming to the team dinner on Friday?",
              "context": "Intenção: dizer que sim, com entusiasmo sincero e tom caloroso. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
              "question": "Qual resposta combina com a intenção?",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
              "options": [
                {
                  "text": "Definitely! I'm looking forward to it.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Com certeza! Estou esperando com vontade."
                },
                {
                  "text": "Yes. I'm waiting for it.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Sim. Estou aguardando.",
                  "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> <i>Wait for</i> é só aguardar, sem emoção. Soa seco para quem quer mostrar entusiasmo.",
                  "errType": "quase"
                },
                {
                  "text": "Yes. I'm expecting it.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Sim. Estou prevendo isso.",
                  "diffReason": "<strong>SENTIDO DIFERENTE.</strong> <i>Expect</i> é achar que algo vai acontecer, sem vontade nem animação.",
                  "errType": "sentido"
                },
                {
                  "text": "Yes. I'm anxious about it.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Sim. Estou ansiosa com isso.",
                  "diffReason": "<strong>ARMADILHA DA ANSIEDADE.</strong> Em inglês, <i>anxious about</i> é preocupação, o oposto de entusiasmo.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "A intenção era <strong>entusiasmo sincero</strong>: só <strong>looking forward to</strong> carrega vontade. Wait for = aguardar, expect = prever, anxious about = preocupação.",
                "usageDetail": "Depois de <b>to</b> vem substantivo ou verbo com <b>-ing</b>: looking forward to <b>finding</b> out. Se vier verbo sem -ing, a frase fica errada."
              }
            },
            {
              "type": "transfer",
              "tag": "🌍 FASE 3: MESMA EXPRESSÃO, OUTRO LUGAR",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Veja a expressão na situação 1. Depois ela reaparece em ambientes bem diferentes: a forma pode mudar um pouco, mas a expressão continua a mesma.",
              "question": "Para cada nova situação, escolha o que a expressão quer dizer ali.",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
              "learn": {
                "env": "🤝 Pessoal · amigos",
                "sentence": "I'm looking forward to seeing you.",
                "expr": "looking forward to",
                "situation": "Uma pessoa está ansiosa, no bom sentido, para encontrar um amigo."
              },
              "steps": [
                {
                  "env": "🏢 Profissional",
                  "sentence": "We look forward to working with your company.",
                  "expr": "look forward to",
                  "situation": "Uma empresa escreve a um possível parceiro de negócios.",
                  "options": [
                    {
                      "text": "Espera com vontade a parceria, em tom educado e profissional",
                      "correct": true,
                      "engMeaning": "",
                      "ptMeaning": ""
                    },
                    {
                      "text": "Olha para a frente, na direção da empresa",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ninguém olha para a frente de verdade: o bloco inteiro virou \"esperar com vontade\".",
                      "errType": "literal"
                    },
                    {
                      "text": "Tem receio de trabalhar com a empresa",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO OPOSTO.</strong> O clima da situação é positivo; receio seria <i>dreading</i> ou <i>worried about</i>.",
                      "errType": "sentido"
                    },
                    {
                      "text": "Só prevê que vai trabalhar com a empresa",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso seria <i>expect</i> ou <i>wait for</i>, sem a vontade que a expressão carrega.",
                      "errType": "sentido"
                    }
                  ]
                },
                {
                  "env": "🎓 Pessoal · conquista",
                  "sentence": "She's looking forward to her graduation.",
                  "expr": "looking forward to",
                  "situation": "Uma família comenta a formatura da filha.",
                  "options": [
                    {
                      "text": "Espera com vontade pela formatura, algo pessoal e importante",
                      "correct": true,
                      "engMeaning": "",
                      "ptMeaning": ""
                    },
                    {
                      "text": "Olha para a frente da sala durante a formatura",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ninguém olha para a frente de verdade: o bloco inteiro virou \"esperar com vontade\".",
                      "errType": "literal"
                    },
                    {
                      "text": "Tem medo de se formar",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO OPOSTO.</strong> O clima da situação é positivo; receio seria <i>dreading</i> ou <i>worried about</i>.",
                      "errType": "sentido"
                    },
                    {
                      "text": "Só acha que a formatura vai acontecer",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso seria <i>expect</i> ou <i>wait for</i>, sem a vontade que a expressão carrega.",
                      "errType": "sentido"
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Mesma expressão em 3 lugares: entre amigos, num e-mail de empresa e numa conquista pessoal. A forma mudou (<b>looking</b>, <b>look</b>, <b>'s looking</b>), o sentido de esperar com vontade ficou.",
                "usageDetail": "O núcleo é sempre <b>look forward to</b>; muda só a forma (look / looks / 's looking). Depois de <b>to</b>, substantivo ou verbo com <b>-ing</b>."
              }
            },
            {
              "type": "detective",
              "tag": "🕵️ FASE 4: DETETIVE DO SIGNIFICADO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Você é o detetive: leia cada situação, ache as pistas e escolha a melhor interpretação. São 5 blocos de desafios. A cada jogada, 2 desafios de cada bloco são sorteados de uma biblioteca maior.",
              "question": "Resolva um desafio por vez. Cada resposta traz o raciocínio e o porquê das outras opções.",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE (EXPECTATIVA POSITIVA)",
              "passRate": 0.8,
              "blocks": [
                {
                  "id": "b1",
                  "title": "IDENTIFIQUE O SENTIMENTO",
                  "goal": "Identifique o sentimento ou a atitude da fala."
                },
                {
                  "id": "b2",
                  "title": "INVESTIGUE O CONTEXTO",
                  "goal": "Use as pistas da situação para interpretar a expressão."
                },
                {
                  "id": "b3",
                  "title": "DIFERENCIE OS SIGNIFICADOS",
                  "goal": "Compare a expressão com ideias parecidas, mas diferentes."
                },
                {
                  "id": "b4",
                  "title": "ENCONTRE A PISTA",
                  "goal": "Escolha o trecho que justifica a interpretação."
                },
                {
                  "id": "b5",
                  "title": "DESAFIO DE INTERPRETAÇÃO",
                  "goal": "Interprete uma situação mais longa, sem dica explícita."
                }
              ],
              "challenges": [
                {
                  "block": "b1",
                  "id": "lf-01",
                  "title": "AS FÉRIAS DE ALICE",
                  "level": 1,
                  "tags": [
                    "viagem"
                  ],
                  "situation": "Alice está conversando com uma amiga sobre suas próximas férias.",
                  "lines": [
                    {
                      "who": "Alice",
                      "text": "I can't wait for my vacation. I'm really looking forward to it!"
                    }
                  ],
                  "question": "O que Alice está expressando?",
                  "options": [
                    {
                      "text": "Ela está preocupada com as férias.",
                      "correct": false,
                      "why": "A frase não apresenta sinais de preocupação."
                    },
                    {
                      "text": "Ela está animada e espera pelas férias com entusiasmo.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ela não tem interesse nas férias.",
                      "correct": false,
                      "why": "\"I can't wait\" indica justamente o contrário de desinteresse."
                    },
                    {
                      "text": "Ela está arrependida de ter planejado a viagem.",
                      "correct": false,
                      "why": "Não há nenhuma pista de arrependimento."
                    }
                  ],
                  "feedback": "Muito bem! Alice demonstra expectativa positiva. A expressão \"I can't wait\" reforça que ela está empolgada, e \"I'm really looking forward to it\" mostra que ela espera pelas férias com prazer.",
                  "skill": "Reconhecer expectativa positiva por meio de pistas contextuais."
                },
                {
                  "block": "b1",
                  "id": "lf-02",
                  "title": "O PRIMEIRO DIA",
                  "level": 1,
                  "tags": [
                    "escola",
                    "família"
                  ],
                  "situation": "Marina acabou de ser aceita em um curso de desenho. Ela conta a novidade ao irmão.",
                  "lines": [
                    {
                      "who": "Marina",
                      "text": "My art classes start next Monday. I'm looking forward to learning new techniques!"
                    }
                  ],
                  "question": "Qual é a melhor interpretação da fala de Marina?",
                  "options": [
                    {
                      "text": "Ela está receosa de começar o curso.",
                      "correct": false,
                      "why": "Não há indicação de medo ou preocupação."
                    },
                    {
                      "text": "Ela gostaria de cancelar as aulas.",
                      "correct": false,
                      "why": "Ela fala sobre o que espera aprender, não sobre cancelar."
                    },
                    {
                      "text": "Ela está contente com a possibilidade de aprender coisas novas.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ela já terminou o curso e está relembrando as aulas.",
                      "correct": false,
                      "why": "\"Start next Monday\" indica que as aulas ainda vão começar."
                    }
                  ],
                  "feedback": "Correto! Marina demonstra uma expectativa positiva em relação ao aprendizado. A pista principal é \"learning new techniques\", que revela o que ela espera fazer com entusiasmo.",
                  "skill": "Relacionar a expressão ao acontecimento esperado."
                },
                {
                  "block": "b2",
                  "id": "lf-03",
                  "title": "A ENTREVISTA",
                  "level": 2,
                  "tags": [
                    "trabalho"
                  ],
                  "situation": "Daniel tem uma entrevista de emprego amanhã. Ele está conversando com um amigo.",
                  "lines": [
                    {
                      "who": "Daniel",
                      "text": "I'm anxious about my job interview tomorrow. I hope everything goes well."
                    }
                  ],
                  "question": "O que a palavra \"anxious\" indica principalmente nesta situação?",
                  "options": [
                    {
                      "text": "Uma preocupação ou apreensão com a entrevista.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Uma certeza de que a entrevista será divertida.",
                      "correct": false,
                      "why": "A frase não fala de diversão."
                    },
                    {
                      "text": "Uma falta completa de interesse na entrevista.",
                      "correct": false,
                      "why": "Daniel demonstra interesse no resultado."
                    },
                    {
                      "text": "Uma expectativa positiva e tranquila, sem qualquer preocupação.",
                      "correct": false,
                      "why": "\"I hope everything goes well\" e o contexto da entrevista sugerem preocupação."
                    }
                  ],
                  "feedback": "Isso mesmo. Neste contexto, \"anxious about\" indica preocupação ou apreensão. É importante observar que \"anxious\" pode ter nuances diferentes em outros contextos. Não significa sempre uma condição clínica nem é sinônimo automático de \"looking forward to\".",
                  "skill": "Perceber que palavras próximas podem expressar atitudes diferentes dependendo do contexto."
                },
                {
                  "block": "b2",
                  "id": "lf-04",
                  "title": "UMA REAÇÃO NEUTRA",
                  "level": 2,
                  "tags": [
                    "trabalho"
                  ],
                  "situation": "Dois colegas conversam sobre uma reunião que acontecerá no dia seguinte.",
                  "lines": [
                    {
                      "who": "Colega 1",
                      "text": "Are you excited about tomorrow's meeting?"
                    },
                    {
                      "who": "Colega 2",
                      "text": "Not really. It's just another regular meeting."
                    }
                  ],
                  "question": "Qual interpretação combina melhor com a resposta do segundo colega?",
                  "options": [
                    {
                      "text": "Ele está extremamente empolgado.",
                      "correct": false,
                      "why": "A resposta nega que ele esteja empolgado."
                    },
                    {
                      "text": "Ele está com medo da reunião.",
                      "correct": false,
                      "why": "Não há indicação de medo."
                    },
                    {
                      "text": "Ele demonstra uma atitude neutra, sem expectativa especial.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele está ansioso para que a reunião comece imediatamente.",
                      "correct": false,
                      "why": "Não há indicação de que ele esteja esperando ansiosamente pelo início."
                    }
                  ],
                  "feedback": "Correto! \"Not really\" e \"just another regular meeting\" são pistas de que a reunião não desperta entusiasmo especial nele.",
                  "skill": "Identificar indiferença ou neutralidade sem confundi-las com expectativa positiva."
                },
                {
                  "block": "b3",
                  "id": "lf-05",
                  "title": "QUAL FRASE MOSTRA EXPECTATIVA POSITIVA?",
                  "level": 1,
                  "tags": [
                    "lazer"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Em qual alternativa a pessoa demonstra claramente que espera algo com entusiasmo?",
                  "options": [
                    {
                      "text": "\"I'm worried about the test tomorrow.\"",
                      "correct": false,
                      "why": "Expressa preocupação."
                    },
                    {
                      "text": "\"I'm looking forward to the concert this weekend.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I don't care about the concert.\"",
                      "correct": false,
                      "why": "Expressa falta de interesse."
                    },
                    {
                      "text": "\"I'm afraid the concert will be canceled.\"",
                      "correct": false,
                      "why": "Expressa receio de que algo aconteça."
                    }
                  ],
                  "feedback": "Muito bem! A alternativa B apresenta \"looking forward to\" em um contexto de expectativa positiva.",
                  "skill": "Distinguir expectativa positiva, preocupação, indiferença e medo."
                },
                {
                  "block": "b3",
                  "id": "lf-06",
                  "title": "ESCOLHA A MELHOR INTERPRETAÇÃO",
                  "level": 2,
                  "tags": [
                    "lazer"
                  ],
                  "situation": "Sofia comprou ingressos para um espetáculo que deseja assistir há meses.",
                  "lines": [
                    {
                      "who": "Sofia",
                      "text": "I've wanted to see this show for a long time. I'm really looking forward to Saturday!"
                    }
                  ],
                  "question": "Qual pista reforça a expectativa positiva de Sofia?",
                  "options": [
                    {
                      "text": "Ela deseja ver o espetáculo há muito tempo.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ela não sabe quando será o espetáculo.",
                      "correct": false,
                      "why": "Ela cita \"Saturday\": a data é conhecida."
                    },
                    {
                      "text": "Ela está tentando devolver os ingressos.",
                      "correct": false,
                      "why": "Ela comprou os ingressos porque quer ver o espetáculo."
                    },
                    {
                      "text": "Ela não gosta de apresentações.",
                      "correct": false,
                      "why": "Ela diz que quer ver este show há muito tempo."
                    }
                  ],
                  "feedback": "Correto! O desejo antigo de assistir ao espetáculo, combinado com \"I'm really looking forward to Saturday\", mostra que Sofia espera o evento com entusiasmo.",
                  "skill": "Usar mais de uma pista para construir uma interpretação."
                },
                {
                  "block": "b4",
                  "id": "lf-07",
                  "title": "O TRECHO REVELADOR",
                  "level": 2,
                  "tags": [
                    "viagem",
                    "amigos"
                  ],
                  "situation": "Leo está falando sobre uma viagem que fará com os amigos.",
                  "lines": [
                    {
                      "who": "Leo",
                      "text": "We've planned this trip for months. I'm looking forward to exploring the city and trying its food."
                    }
                  ],
                  "question": "Qual trecho é a pista mais forte de que Leo está animado com a viagem?",
                  "options": [
                    {
                      "text": "\"We've planned this trip for months.\"",
                      "correct": false,
                      "why": "É um fato sobre o planejamento: mostra preparo, mas não diz o que ele sente."
                    },
                    {
                      "text": "\"I'm looking forward to exploring the city and trying its food.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"the city\"",
                      "correct": false,
                      "why": "É só o lugar; sozinho, não mostra sentimento."
                    },
                    {
                      "text": "\"its food\"",
                      "correct": false,
                      "why": "É só um detalhe do que ele vai fazer; sozinho, não mostra sentimento."
                    }
                  ],
                  "feedback": "Isso mesmo! O trecho B contém diretamente a expressão que indica expectativa positiva. O restante da frase também mostra atividades que Leo espera realizar.",
                  "skill": "Localizar evidências textuais que sustentam uma interpretação."
                },
                {
                  "block": "b4",
                  "id": "lf-08",
                  "title": "A PISTA ESTÁ NO DIÁLOGO",
                  "level": 2,
                  "tags": [
                    "família"
                  ],
                  "situation": "Nina pergunta a Pedro sobre um encontro de família.",
                  "lines": [
                    {
                      "who": "Nina",
                      "text": "Are you looking forward to seeing everyone?"
                    },
                    {
                      "who": "Pedro",
                      "text": "Yes! I haven't seen my cousins in years."
                    }
                  ],
                  "question": "Qual informação ajuda a entender a resposta positiva de Pedro?",
                  "options": [
                    {
                      "text": "Ele não conhece os primos.",
                      "correct": false,
                      "why": "Ele fala de \"my cousins\": ele os conhece, só não os vê há anos."
                    },
                    {
                      "text": "Ele não quer participar do encontro.",
                      "correct": false,
                      "why": "Ele responde \"Yes!\", que é uma resposta positiva."
                    },
                    {
                      "text": "Faz anos que ele não vê os primos.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "O encontro já aconteceu.",
                      "correct": false,
                      "why": "A pergunta fala de \"seeing everyone\", algo que ainda vai acontecer."
                    }
                  ],
                  "feedback": "Correto! A informação sobre o tempo que passou desde o último encontro explica por que Pedro está feliz e espera rever os primos.",
                  "skill": "Relacionar uma fala à informação anterior ou posterior no diálogo."
                },
                {
                  "block": "b5",
                  "id": "lf-09",
                  "title": "UMA MENSAGEM",
                  "level": 2,
                  "tags": [
                    "escola"
                  ],
                  "situation": "Uma mensagem de texto sobre uma excursão escolar.",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Hi, Emma! The school trip is finally happening next week. We've been talking about it all semester, and I can't wait to visit the science museum. I'm looking forward to the experiments!"
                    }
                  ],
                  "question": "Qual resumo representa melhor o sentimento de quem escreveu a mensagem?",
                  "options": [
                    {
                      "text": "A pessoa está frustrada porque a viagem foi cancelada.",
                      "correct": false,
                      "why": "O texto diz \"finally happening next week\": a viagem vai acontecer."
                    },
                    {
                      "text": "A pessoa está animada com a excursão e com as atividades que fará.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "A pessoa está preocupada com as experiências científicas.",
                      "correct": false,
                      "why": "Não há preocupação: \"I can't wait\" e \"looking forward to\" são positivos."
                    },
                    {
                      "text": "A pessoa não demonstra interesse pela excursão.",
                      "correct": false,
                      "why": "Há várias pistas de interesse, como \"all semester\" e \"I can't wait\"."
                    }
                  ],
                  "feedback": "Excelente! O texto apresenta várias pistas de expectativa positiva: \"finally happening\", \"I can't wait\" e \"I'm looking forward to\". A pessoa está empolgada com a excursão e com as experiências.",
                  "skill": "Interpretar uma mensagem completa, reunindo diferentes pistas."
                },
                {
                  "block": "b5",
                  "id": "lf-10",
                  "title": "INTERPRETE SEM UMA PISTA ÓBVIA",
                  "level": 3,
                  "tags": [
                    "trabalho",
                    "convite"
                  ],
                  "situation": "Uma pessoa recebeu um convite para participar de um projeto de fotografia. Ela responde:",
                  "lines": [
                    {
                      "who": "Resposta",
                      "text": "That sounds wonderful. I've always wanted to work with a team of photographers. Count me in!"
                    }
                  ],
                  "question": "Mesmo sem usar \"looking forward to\", qual atitude a pessoa demonstra?",
                  "options": [
                    {
                      "text": "Aceitação entusiasmada e expectativa positiva.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Desinteresse pelo projeto.",
                      "correct": false,
                      "why": "\"That sounds wonderful\" e \"Count me in\" mostram o contrário."
                    },
                    {
                      "text": "Medo de conhecer outras pessoas.",
                      "correct": false,
                      "why": "Ela diz que sempre quis trabalhar com uma equipe de fotógrafos."
                    },
                    {
                      "text": "Arrependimento por ter recebido o convite.",
                      "correct": false,
                      "why": "Ela aceita o convite com alegria; não há arrependimento."
                    }
                  ],
                  "feedback": "Correto! A pessoa aceita o convite com entusiasmo. \"That sounds wonderful\" e \"Count me in\" são pistas de uma reação positiva. Este desafio verifica se você consegue interpretar o sentido sem depender da expressão estudada.",
                  "skill": "Transferir a compreensão do significado para uma situação em que a expressão-alvo não aparece."
                },
                {
                  "block": "b1",
                  "id": "lf-11",
                  "title": "A CONTAGEM REGRESSIVA",
                  "level": 1,
                  "tags": [
                    "festa"
                  ],
                  "situation": "Bia fala com a mãe sobre o aniversário dela.",
                  "lines": [
                    {
                      "who": "Bia",
                      "text": "Only three more days until my birthday party! I'm looking forward to seeing all my friends."
                    }
                  ],
                  "question": "O que Bia está expressando?",
                  "options": [
                    {
                      "text": "Ela espera com alegria a festa e o encontro com os amigos.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ela está com medo de encontrar os amigos.",
                      "correct": false,
                      "why": "Não há pistas de medo: contar os dias mostra ansiedade positiva."
                    },
                    {
                      "text": "Ela quer cancelar a festa.",
                      "correct": false,
                      "why": "Nada indica cancelamento; ela conta os dias para a festa."
                    },
                    {
                      "text": "Ela já foi à festa e gostou.",
                      "correct": false,
                      "why": "\"Looking forward to\" fala do futuro, e a festa ainda vai acontecer."
                    }
                  ],
                  "feedback": "Muito bem! \"Only three more days\" mostra que Bia conta os dias, e \"I'm looking forward to seeing\" confirma a expectativa positiva.",
                  "skill": "Reconhecer expectativa positiva em uma fala curta."
                },
                {
                  "block": "b1",
                  "id": "lf-12",
                  "title": "O E-MAIL DO NOVO CHEFE",
                  "level": 1,
                  "tags": [
                    "trabalho"
                  ],
                  "situation": "Rafael responde ao e-mail de boas-vindas do novo emprego.",
                  "lines": [
                    {
                      "who": "Rafael",
                      "text": "Thank you for the warm welcome. I look forward to joining the team on Monday."
                    }
                  ],
                  "question": "Qual é a atitude de Rafael?",
                  "options": [
                    {
                      "text": "Ele espera com interesse começar a trabalhar na equipe.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele está pensando em recusar a vaga.",
                      "correct": false,
                      "why": "Ele agradece e já confirma a segunda-feira."
                    },
                    {
                      "text": "Ele está reclamando da equipe.",
                      "correct": false,
                      "why": "O tom é de agradecimento, não de reclamação."
                    },
                    {
                      "text": "Ele já trabalha lá há anos.",
                      "correct": false,
                      "why": "\"Joining ... on Monday\" é futuro: ele ainda vai começar."
                    }
                  ],
                  "feedback": "Muito bem! \"I look forward to\" é a forma educada e profissional de dizer que espera algo com vontade.",
                  "skill": "Reconhecer expectativa positiva em tom profissional."
                },
                {
                  "block": "b1",
                  "id": "lf-13",
                  "title": "A CARTA DO AVÔ",
                  "level": 1,
                  "tags": [
                    "família"
                  ],
                  "situation": "Lúcia lê a carta que o avô escreveu para o neto.",
                  "lines": [
                    {
                      "who": "Avô",
                      "text": "Your grandmother and I are looking forward to your visit this summer. The garden is waiting for you!"
                    }
                  ],
                  "question": "O que os avós expressam?",
                  "options": [
                    {
                      "text": "Eles esperam com carinho a visita do neto.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Eles estão pedindo que o neto não venha.",
                      "correct": false,
                      "why": "A carta convida o neto: \"The garden is waiting for you\"."
                    },
                    {
                      "text": "Eles estão irritados com a visita.",
                      "correct": false,
                      "why": "Não há sinal de irritação, e sim de carinho."
                    },
                    {
                      "text": "Eles visitaram o neto no verão passado.",
                      "correct": false,
                      "why": "\"This summer\" e \"looking forward to\" apontam para o futuro."
                    }
                  ],
                  "feedback": "Muito bem! \"Are looking forward to your visit\" mostra que eles esperam a visita com prazer.",
                  "skill": "Reconhecer expectativa positiva em uma carta."
                },
                {
                  "block": "b2",
                  "id": "lf-14",
                  "title": "ESPERAR, MAS NÃO COM VONTADE",
                  "level": 2,
                  "tags": [
                    "saúde"
                  ],
                  "situation": "Dois amigos falam sobre os planos do dia seguinte.",
                  "lines": [
                    {
                      "who": "Ivo",
                      "text": "Do you have any plans for tomorrow?"
                    },
                    {
                      "who": "Gil",
                      "text": "I have a dentist appointment. I'm not looking forward to it at all."
                    }
                  ],
                  "question": "O que \"not looking forward to it\" indica?",
                  "options": [
                    {
                      "text": "Gil não está animado; sente desânimo ou receio.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Gil espera ansiosamente a consulta.",
                      "correct": false,
                      "why": "O \"not\" inverte a expressão."
                    },
                    {
                      "text": "Gil já foi ao dentista.",
                      "correct": false,
                      "why": "A consulta é amanhã, ainda vai acontecer."
                    },
                    {
                      "text": "Gil está indiferente, sem sentimento algum.",
                      "correct": false,
                      "why": "\"At all\" reforça uma rejeição clara, não indiferença."
                    }
                  ],
                  "feedback": "Correto! Com \"not\", a expressão passa a dizer que a pessoa não quer que aquilo aconteça.",
                  "skill": "Perceber como a negação inverte a expectativa."
                },
                {
                  "block": "b2",
                  "id": "lf-15",
                  "title": "O PASSADO DA EXPECTATIVA",
                  "level": 2,
                  "tags": [
                    "evento"
                  ],
                  "situation": "Duas colegas falam da conferência que terminou ontem.",
                  "lines": [
                    {
                      "who": "Dora",
                      "text": "How was the conference?"
                    },
                    {
                      "who": "Eva",
                      "text": "It was great! I was looking forward to it for months, and it was worth it."
                    }
                  ],
                  "question": "O que \"was looking forward to it\" mostra?",
                  "options": [
                    {
                      "text": "Ela esperou a conferência com ansiedade antes de ela acontecer.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ela ainda espera a conferência acontecer.",
                      "correct": false,
                      "why": "\"It was great\" mostra que já aconteceu."
                    },
                    {
                      "text": "Ela não queria ir.",
                      "correct": false,
                      "why": "\"It was worth it\" mostra que valeu a pena."
                    },
                    {
                      "text": "Ela perdeu a conferência.",
                      "correct": false,
                      "why": "Ela descreve o evento, então foi."
                    }
                  ],
                  "feedback": "Muito bem! \"Was looking forward to\" coloca a expectativa no passado, antes do evento.",
                  "skill": "Perceber o tempo verbal na expressão."
                },
                {
                  "block": "b2",
                  "id": "lf-16",
                  "title": "PREPARADO E ANSIOSO",
                  "level": 2,
                  "tags": [
                    "prova"
                  ],
                  "situation": "Léo conversa com o irmão antes do exame de direção.",
                  "lines": [
                    {
                      "who": "Léo",
                      "text": "I'm really looking forward to the driving test. I've practiced for weeks and I feel ready!"
                    }
                  ],
                  "question": "Por que \"looking forward to\" funciona aqui como expectativa positiva?",
                  "options": [
                    {
                      "text": "Porque ele se sente preparado e quer que o dia chegue.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Porque ele tem medo de reprovar.",
                      "correct": false,
                      "why": "Ele diz que \"feels ready\", o oposto de medo."
                    },
                    {
                      "text": "Porque ele desistiu da prova.",
                      "correct": false,
                      "why": "Ele continua falando da prova com ânimo."
                    },
                    {
                      "text": "Porque ele não praticou.",
                      "correct": false,
                      "why": "Ele diz que praticou por semanas."
                    }
                  ],
                  "feedback": "Muito bem! O contexto (\"practiced for weeks\", \"feel ready\") reforça o sentimento positivo.",
                  "skill": "Usar o contexto para confirmar a expectativa positiva."
                },
                {
                  "block": "b3",
                  "id": "lf-17",
                  "title": "QUAL FRASE É A MAIS PARECIDA?",
                  "level": 1,
                  "tags": [
                    "festa"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Qual frase tem sentido mais próximo de \"I'm looking forward to the party\"?",
                  "options": [
                    {
                      "text": "\"I can't wait for the party.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I'm sorry I missed the party.\"",
                      "correct": false,
                      "why": "Fala de uma festa que já passou."
                    },
                    {
                      "text": "\"I'm dreading the party.\"",
                      "correct": false,
                      "why": "\"Dread\" é o oposto: temer o que vem."
                    },
                    {
                      "text": "\"I used to go to parties.\"",
                      "correct": false,
                      "why": "É um hábito antigo, não expectativa."
                    }
                  ],
                  "feedback": "Muito bem! \"I can't wait for\" e \"I'm looking forward to\" expressam a mesma expectativa positiva.",
                  "skill": "Distinguir expectativa positiva de ideias parecidas."
                },
                {
                  "block": "b3",
                  "id": "lf-18",
                  "title": "ESPERAR X ESPERAR COM VONTADE",
                  "level": 2,
                  "tags": [
                    "viagem"
                  ],
                  "situation": "Carlos fala da viagem enquanto espera o ônibus.",
                  "lines": [
                    {
                      "who": "Carlos",
                      "text": "I'm waiting for the bus to the airport, and I'm looking forward to the trip."
                    }
                  ],
                  "question": "O que a diferença entre \"waiting for\" e \"looking forward to\" mostra?",
                  "options": [
                    {
                      "text": "\"Waiting for\" é só esperar; \"looking forward to\" é esperar com vontade.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Os dois dizem exatamente a mesma coisa.",
                      "correct": false,
                      "why": "Ambos envolvem espera, mas só o segundo traz entusiasmo."
                    },
                    {
                      "text": "\"Looking forward to\" é sempre sobre o passado.",
                      "correct": false,
                      "why": "Ele fala do futuro."
                    },
                    {
                      "text": "\"Waiting for\" mostra mais entusiasmo.",
                      "correct": false,
                      "why": "É o contrário: o entusiasmo está em \"looking forward to\"."
                    }
                  ],
                  "feedback": "Muito bem! \"Wait for\" é esperar; \"look forward to\" é esperar com expectativa positiva.",
                  "skill": "Diferenciar esperar de esperar com vontade."
                },
                {
                  "block": "b3",
                  "id": "lf-19",
                  "title": "QUAL NÃO MOSTRA EXPECTATIVA POSITIVA?",
                  "level": 2,
                  "tags": [
                    "trabalho"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Qual frase NÃO mostra expectativa positiva?",
                  "options": [
                    {
                      "text": "\"I'm dreading Monday's meeting.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I'm looking forward to Monday's meeting.\"",
                      "correct": false,
                      "why": "Mostra expectativa positiva, então não é a resposta."
                    },
                    {
                      "text": "\"I can't wait for Monday's meeting.\"",
                      "correct": false,
                      "why": "Também mostra expectativa positiva."
                    },
                    {
                      "text": "\"I'm excited about Monday's meeting.\"",
                      "correct": false,
                      "why": "Também mostra expectativa positiva."
                    }
                  ],
                  "feedback": "Muito bem! \"Dread\" é temer o que vem, o oposto de \"look forward to\".",
                  "skill": "Distinguir expectativa positiva de receio."
                },
                {
                  "block": "b4",
                  "id": "lf-20",
                  "title": "O RECADO DE TÂNIA",
                  "level": 2,
                  "tags": [
                    "viagem"
                  ],
                  "situation": "Tânia deixa um recado para a amiga.",
                  "lines": [
                    {
                      "who": "Tânia",
                      "text": "I booked the tickets last night, and I've already packed my bag. I'm looking forward to Friday!"
                    }
                  ],
                  "question": "Qual trecho expressa diretamente o sentimento dela?",
                  "options": [
                    {
                      "text": "\"I'm looking forward to Friday!\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I booked the tickets last night\"",
                      "correct": false,
                      "why": "Descreve uma ação, não um sentimento."
                    },
                    {
                      "text": "\"I've already packed my bag\"",
                      "correct": false,
                      "why": "Também é uma ação: mostra preparo, mas o sentimento está na outra frase."
                    },
                    {
                      "text": "\"last night\"",
                      "correct": false,
                      "why": "Só informa quando."
                    }
                  ],
                  "feedback": "Muito bem! Os outros trechos mostram o que ela fez; o sentimento está em \"I'm looking forward to Friday\".",
                  "skill": "Separar ação de sentimento."
                },
                {
                  "block": "b4",
                  "id": "lf-21",
                  "title": "O PIQUENIQUE",
                  "level": 2,
                  "tags": [
                    "bairro"
                  ],
                  "situation": "Marta pergunta ao vizinho sobre o piquenique do bairro.",
                  "lines": [
                    {
                      "who": "Marta",
                      "text": "Are you going to the neighborhood picnic?"
                    },
                    {
                      "who": "Joel",
                      "text": "Of course! I've been baking cookies all week. I'm looking forward to it."
                    }
                  ],
                  "question": "Qual informação reforça que Joel espera o piquenique com animação?",
                  "options": [
                    {
                      "text": "Ele vem assando biscoitos a semana toda.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Marta pergunta sobre o piquenique.",
                      "correct": false,
                      "why": "É a pergunta, não a prova do entusiasmo."
                    },
                    {
                      "text": "O piquenique é no bairro.",
                      "correct": false,
                      "why": "Só informa onde."
                    },
                    {
                      "text": "Marta fala primeiro.",
                      "correct": false,
                      "why": "Quem fala primeiro não mostra animação."
                    }
                  ],
                  "feedback": "Muito bem! Assar biscoitos a semana toda é um comportamento que confirma a expectativa dele.",
                  "skill": "Achar uma pista de comportamento."
                },
                {
                  "block": "b4",
                  "id": "lf-22",
                  "title": "CONTANDO OS DIAS",
                  "level": 3,
                  "tags": [
                    "família"
                  ],
                  "situation": "Sana fala de rever a irmã.",
                  "lines": [
                    {
                      "who": "Sana",
                      "text": "Two more weeks and I finally get to see my sister after three years. I'm counting the days, honestly."
                    }
                  ],
                  "question": "Qual trecho é a pista mais forte de expectativa?",
                  "options": [
                    {
                      "text": "\"I'm counting the days\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"after three years\"",
                      "correct": false,
                      "why": "Explica a saudade, mas não mostra a ansiedade em si."
                    },
                    {
                      "text": "\"Two more weeks\"",
                      "correct": false,
                      "why": "Só marca o tempo."
                    },
                    {
                      "text": "\"my sister\"",
                      "correct": false,
                      "why": "Só diz quem é."
                    }
                  ],
                  "feedback": "Muito bem! \"Counting the days\" mostra a ansiedade pela data, sem usar \"looking forward to\".",
                  "skill": "Reconhecer expectativa sem a expressão."
                },
                {
                  "block": "b5",
                  "id": "lf-23",
                  "title": "O E-MAIL DA TURMA",
                  "level": 2,
                  "tags": [
                    "escola"
                  ],
                  "situation": "Uma mensagem para ex-colegas de turma.",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Hi everyone! Next Friday is our class reunion. I booked a restaurant, and I've already ordered the cake. Honestly, I'm looking forward to catching up with all of you. It's been ten years since graduation, and I hope nobody is late!"
                    }
                  ],
                  "question": "Qual resumo representa melhor a mensagem?",
                  "options": [
                    {
                      "text": "A pessoa organizou o encontro e espera com alegria rever os colegas.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "A pessoa cancelou a reunião.",
                      "correct": false,
                      "why": "Ela reservou o restaurante e encomendou o bolo."
                    },
                    {
                      "text": "A pessoa não quer ver os colegas.",
                      "correct": false,
                      "why": "\"I'm looking forward to catching up\" mostra o contrário."
                    },
                    {
                      "text": "A pessoa está nervosa por esquecer o bolo.",
                      "correct": false,
                      "why": "O bolo já foi encomendado."
                    }
                  ],
                  "feedback": "Muito bem! As ações (reservar, encomendar) e a expressão formam um quadro de expectativa positiva.",
                  "skill": "Reunir pistas em uma mensagem."
                },
                {
                  "block": "b5",
                  "id": "lf-24",
                  "title": "SEM A EXPRESSÃO: A ESTREIA",
                  "level": 3,
                  "tags": [
                    "série"
                  ],
                  "situation": "Uma pessoa responde ao convite de um amigo para ver a estreia de uma série:",
                  "lines": [
                    {
                      "who": "Resposta",
                      "text": "Finally! The new season starts on Friday. I've been refreshing the trailer page all week. Save me a seat!"
                    }
                  ],
                  "question": "Mesmo sem usar \"looking forward to\", qual atitude a pessoa demonstra?",
                  "options": [
                    {
                      "text": "Muita expectativa positiva pela estreia.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Desinteresse pela série.",
                      "correct": false,
                      "why": "\"Finally!\" e \"save me a seat\" mostram interesse."
                    },
                    {
                      "text": "Medo do que vai acontecer.",
                      "correct": false,
                      "why": "Não há sinal de medo."
                    },
                    {
                      "text": "Irritação com o amigo.",
                      "correct": false,
                      "why": "Ela aceita o convite com entusiasmo."
                    }
                  ],
                  "feedback": "Muito bem! \"Finally!\" e atualizar a página todo dia mostram uma expectativa enorme, mesmo sem a expressão.",
                  "skill": "Inferir expectativa sem a expressão."
                },
                {
                  "block": "b5",
                  "id": "lf-25",
                  "title": "UMA ARMADILHA DE TOM",
                  "level": 3,
                  "tags": [
                    "trabalho"
                  ],
                  "situation": "Uma mensagem de um gerente à equipe.",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Team, please remember that the audit starts on Monday. I'm not looking forward to it, and I suspect you aren't either. But if we prepare together, we'll get through it."
                    }
                  ],
                  "question": "Qual resumo representa melhor a mensagem?",
                  "options": [
                    {
                      "text": "O gerente reconhece que a auditoria é incômoda, mas propõe se preparar em equipe.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "O gerente está empolgado com a auditoria.",
                      "correct": false,
                      "why": "\"Not looking forward to\" inverte a expectativa."
                    },
                    {
                      "text": "O gerente cancelou a auditoria.",
                      "correct": false,
                      "why": "Ele diz que ela começa na segunda."
                    },
                    {
                      "text": "O gerente culpa a equipe.",
                      "correct": false,
                      "why": "Ele usa \"we\" e propõe preparar juntos."
                    }
                  ],
                  "feedback": "Muito bem! O \"not\" muda o sentido, e a mensagem termina com um chamado ao trabalho em equipe.",
                  "skill": "Interpretar tom e negação em um texto."
                }
              ],
              "drawPerBlock": 2
            },
            {
              "type": "sentence",
              "tag": "🧩 FASE 5: CONSTRUA A FRASE",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Monte a frase tocando nas peças. Atenção: há peças a mais, nem todas entram. O objetivo não é só acertar a ordem, é entender por que cada peça fica no lugar dela.",
              "question": "Construa a frase: “Estou ansioso para conhecer você.”",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
              "thinkQs": [
                "Quem sente a expectativa? Que peça abre a frase?",
                "Onde entra o verbo auxiliar: antes ou depois de “looking”?",
                "As três palavras da expressão ficam juntas? Em que ordem?",
                "Depois de “to”, entra “meeting” ou “meet”? Por quê?"
              ],
              "targetBlocks": [
                "I",
                "am",
                "looking",
                "forward",
                "to",
                "meeting",
                "you"
              ],
              "availableBlocks": [
                "I",
                "looking",
                "forward",
                "to",
                "meeting",
                "you",
                "meet",
                "am"
              ],
              "pieceNotes": {
                "meet": "<strong>meet</strong> não entra: nesta expressão o “to” é preposição, e depois de preposição o verbo vai para -ing (meeting)."
              },
              "explain": [
                {
                  "pieces": "I",
                  "why": "O sujeito abre a frase: é quem está ansioso."
                },
                {
                  "pieces": "am",
                  "why": "É o verbo auxiliar. “Looking forward to” funciona no presente contínuo (am + -ing), então o “am” vem logo depois do sujeito e antes de “looking”."
                },
                {
                  "pieces": "looking forward to",
                  "why": "É um bloco fixo, sempre nessa ordem. As três peças ficam coladas: nada entra no meio."
                },
                {
                  "pieces": "meeting",
                  "why": "O “to” aqui é preposição, não o “to” do infinitivo. Depois de preposição, o verbo vai para -ing: meeting, não meet."
                },
                {
                  "pieces": "you",
                  "why": "É o objeto: quem será conhecido. Fecha a frase."
                }
              ],
              "feedback": {
                "anchor": "Montagem: <strong>I am looking forward to meeting you</strong>. Cada peça tem uma função: sujeito, auxiliar, expressão fixa, verbo em -ing e objeto.",
                "usageDetail": "Estrutura: <b>sujeito + am/is/are + looking forward to + substantivo ou verbo com -ing</b>. Truque: se cabe um substantivo no lugar (looking forward to <b>the party</b>), o verbo depois do <b>to</b> precisa de <b>-ing</b>."
              }
            },
            {
              "type": "choice",
              "tag": "💬 FASE 6: COMPLETE A CONVERSA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Bruno · grupo de games",
              "chatMessage": "Friday is the day!<br>You've been talking about it for months.<br><b>Você:</b> [ ... ]",
              "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
              "question": "Qual resposta completa a conversa do jeito mais natural?",
              "formula": "I'M LOOKING FORWARD TO + IT",
              "options": [
                {
                  "text": "I know! I'm really looking forward to it.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Eu sei! Estou mesmo ansioso por isso."
                },
                {
                  "text": "I know! I'm really looking forward it.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Faltou o \"to\".",
                  "diffReason": "<strong>FALTOU O \"TO\".</strong> O bloco é \"look forward to\", com os três pedaços.",
                  "errType": "regencia"
                },
                {
                  "text": "I know! I'm really worried about it.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Estou muito preocupado.",
                  "diffReason": "<strong>SENTIDO OPOSTO.</strong> Bruno diz que você fala disso há meses: o clima é de empolgação.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "A pista é \"talking about it for months\": só quem espera com vontade fala há meses. Resposta natural: <strong>I'm really looking forward to it.</strong>",
                "usageDetail": "Em conversa informal, \"it\" substitui o evento depois do \"to\"."
              }
            },
            {
              "type": "choice",
              "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": true,
              "chatSender": "💬 recruiter@techcorp.com",
              "chatMessage": "Hi! We've scheduled your interview for tomorrow at 10 AM.",
              "context": "O recrutador enviou o horário da entrevista. Você precisa responder em menos de 5 segundos para demonstrar prontidão profissional.",
              "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
              "formula": "I LOOK FORWARD TO + MEETING / SPEAKING",
              "options": [
                {
                  "text": "I look forward to speaking with you tomorrow.",
                  "correct": true,
                  "engMeaning": "I look forward to speaking...",
                  "ptMeaning": "Fico no aguardo de falar com você amanhã."
                },
                {
                  "text": "I look forward to speak with you tomorrow.",
                  "correct": false,
                  "engMeaning": "I look forward to speak...",
                  "ptMeaning": "Faltou -ING no verbo speak.",
                  "diffReason": "<strong>Erro de Velocidade e Regência:</strong> Lembre-se: 'to' + verbo com <strong>-ING</strong>!"
                },
                {
                  "text": "I'm looking forward to speak with you.",
                  "correct": false,
                  "engMeaning": "I'm looking forward to speak...",
                  "ptMeaning": "Faltou -ING no verbo speak.",
                  "diffReason": "<strong>Incompleto:</strong> Faltou aplicar o gerúndio (speaking)."
                }
              ],
              "feedback": {
                "anchor": "⚡ <strong>EXCELENTE VELOCIDADE DE REAÇÃO!</strong> Resposta pronta e automática sem hesitação.",
                "usageDetail": "Sob pressão de tempo, automatizar <em>\"look forward to + -ING\"</em> evita erros comuns de hesitação em e-mails e chats corporativos."
              }
            },
            {
              "type": "rephrase",
              "tag": "🔁 FASE 8: MESMA IDEIA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Não basta a frase estar correta: ela precisa continuar dizendo o que se queria dizer. São 5 desafios, um de cada tipo. Atenção: algumas respostas são parecidas, mas só uma é exata.",
              "question": "Preserve a ideia.",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
              "passRate": 0.7,
              "modes": {
                "reformule": {
                  "title": "Reformule sem mudar",
                  "icon": "🔁",
                  "prompt": "Qual alternativa preserva a ideia original?",
                  "goal": "Escolher uma frase equivalente em significado."
                },
                "corrija": {
                  "title": "Corrija sem alterar a intenção",
                  "icon": "🛠️",
                  "prompt": "Qual versão corrige o erro e continua dizendo o que a pessoa quis dizer?",
                  "goal": "Reparar a gramática mantendo a intenção."
                },
                "intrusa": {
                  "title": "Encontre a intrusa",
                  "icon": "🕵️",
                  "prompt": "Três frases dizem a mesma coisa. Qual delas muda o sentido?",
                  "goal": "Identificar a opção que muda sutilmente o significado."
                },
                "duas": {
                  "title": "Duas formas, mesma ideia",
                  "icon": "↔️",
                  "prompt": "Qual frase comunica a mesma ideia de outro jeito?",
                  "goal": "Reconhecer formas diferentes que comunicam uma ideia semelhante."
                },
                "contexto": {
                  "title": "Preservação contextual",
                  "icon": "🎭",
                  "prompt": "Qual reescrita mantém a intenção e se encaixa no tom pedido?",
                  "goal": "Reescrever uma fala sem perder o tom nem a intenção."
                }
              },
              "rounds": [
                {
                  "mode": "reformule",
                  "originalMeaning": "Estou ansioso para viajar.",
                  "originalSentence": "I'm looking forward to traveling.",
                  "acceptedAnswers": [
                    "I can't wait to travel.",
                    "I'm eager to travel.",
                    "I'm really looking forward to the trip."
                  ],
                  "options": [
                    {
                      "text": "I can't wait to travel.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I'm excited about the trip.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: mantém a emoção positiva, mas fala da viagem (um substantivo) e não da espera pela viagem. A estrutura e a nuance mudam."
                    },
                    {
                      "text": "I traveled yesterday.",
                      "fit": "",
                      "correct": false,
                      "why": "Passado: a viagem já aconteceu, não há expectativa."
                    },
                    {
                      "text": "I am used to traveling.",
                      "fit": "",
                      "correct": false,
                      "why": "Hábito: estar acostumado a viajar, não ansioso por uma viagem."
                    }
                  ],
                  "note": "“Can't wait to” carrega a mesma expectativa de “looking forward to”. Já “excited about the trip” só mostra animação, sem a ideia de esperar.",
                  "skill": "Separar equivalência exata de aproximada."
                },
                {
                  "mode": "reformule",
                  "originalMeaning": "Estamos ansiosos para trabalhar com a sua empresa.",
                  "originalSentence": "We look forward to working with your company.",
                  "acceptedAnswers": [
                    "We're eager to work with your company.",
                    "We can't wait to work with your company.",
                    "We're keen to work with your company."
                  ],
                  "options": [
                    {
                      "text": "We're eager to work with your company.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We're pleased to be working with your company.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: expressa satisfação, mas com a parceria já em andamento, não a expectativa do que vem."
                    },
                    {
                      "text": "We worked with your company before.",
                      "fit": "",
                      "correct": false,
                      "why": "Passado: fala de uma experiência anterior."
                    },
                    {
                      "text": "We are used to working with your company.",
                      "fit": "",
                      "correct": false,
                      "why": "Hábito: já estão acostumados; não é ansiedade pelo futuro."
                    }
                  ],
                  "note": "“Eager to” mantém a expectativa e o tom profissional.",
                  "skill": "Manter tempo e tom ao reformular."
                },
                {
                  "mode": "reformule",
                  "originalMeaning": "Ela está ansiosa pela formatura.",
                  "originalSentence": "She's looking forward to her graduation.",
                  "acceptedAnswers": [
                    "She can't wait for her graduation.",
                    "She's eagerly awaiting her graduation."
                  ],
                  "options": [
                    {
                      "text": "She can't wait for her graduation.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "She's excited about her graduation.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: tem animação, mas não diz que ela está esperando o dia chegar."
                    },
                    {
                      "text": "She's dreading her graduation.",
                      "fit": "",
                      "correct": false,
                      "why": "Sentido oposto: dread é ter pavor do que vem."
                    },
                    {
                      "text": "She graduated last year.",
                      "fit": "",
                      "correct": false,
                      "why": "Passado: a formatura já aconteceu."
                    }
                  ],
                  "note": "“Can't wait for” e “looking forward to” são equivalentes em expectativa.",
                  "skill": "Separar equivalência exata de aproximada."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Estou ansioso para ver você.",
                  "originalSentence": "I'm looking forward to see you.",
                  "acceptedAnswers": [
                    "I'm looking forward to seeing you.",
                    "I look forward to seeing you."
                  ],
                  "options": [
                    {
                      "text": "I'm looking forward to seeing you.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I hope to see you soon.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: “hope” é só esperança; perde a ansiedade de “looking forward to”. Além disso, reescreve em vez de corrigir."
                    },
                    {
                      "text": "I looked forward to seeing you.",
                      "fit": "",
                      "correct": false,
                      "why": "Corrige o -ing, mas passa a frase para o passado e muda a intenção."
                    },
                    {
                      "text": "I'm not looking forward to seeing you.",
                      "fit": "",
                      "correct": false,
                      "why": "A gramática fica certa, mas o sentido vira o oposto."
                    }
                  ],
                  "note": "O erro é o verbo depois de “to”: preposição pede -ing.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Estamos ansiosos pelo seu retorno.",
                  "originalSentence": "We looks forward to your return.",
                  "acceptedAnswers": [
                    "We look forward to your return.",
                    "We look forward to you returning.",
                    "We're looking forward to your return."
                  ],
                  "options": [
                    {
                      "text": "We look forward to your return.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We hope you return.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: perde a ansiedade e troca a estrutura da frase."
                    },
                    {
                      "text": "We look forward for your return.",
                      "fit": "",
                      "correct": false,
                      "why": "Troca a preposição: a expressão pede “to”, nunca “for”."
                    },
                    {
                      "text": "We looked forward to your return.",
                      "fit": "",
                      "correct": false,
                      "why": "Arruma a concordância, mas muda para o passado."
                    }
                  ],
                  "note": "O erro é a concordância: com “we” o verbo não leva -s.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Ele está ansioso para começar o novo emprego.",
                  "originalSentence": "He is looking forward to start his new job.",
                  "acceptedAnswers": [
                    "He is looking forward to starting his new job.",
                    "He's looking forward to beginning his new job."
                  ],
                  "options": [
                    {
                      "text": "He is looking forward to starting his new job.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "He is excited to start his new job.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: gramática certa e emoção positiva, mas trocou a expressão e perdeu a ideia de espera."
                    },
                    {
                      "text": "He isn't looking forward to starting his new job.",
                      "fit": "",
                      "correct": false,
                      "why": "Corrige o verbo, mas inverte o sentido."
                    },
                    {
                      "text": "He is looking forward to starts his new job.",
                      "fit": "",
                      "correct": false,
                      "why": "Continua errada: depois de “to” o verbo vai para -ing, não para -s."
                    }
                  ],
                  "note": "Depois de “looking forward to”, o verbo vai para -ing.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Estar ansioso para ver alguém.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "I'm looking forward to seeing you.",
                    "I can't wait to see you.",
                    "I'm eager to see you."
                  ],
                  "options": [
                    {
                      "text": "I'm supposed to see you.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: diz que está combinado ou esperado, não que há vontade."
                    },
                    {
                      "text": "I'm looking forward to seeing you.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I can't wait to see you.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I'm eager to see you.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "“Supposed to” indica obrigação ou plano, sem emoção.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Estar ansioso pelo fim de semana.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "I'm looking forward to the weekend.",
                    "I can't wait for the weekend.",
                    "I'm excited for the weekend."
                  ],
                  "options": [
                    {
                      "text": "I'm not working this weekend.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: é só um fato; não mostra expectativa."
                    },
                    {
                      "text": "I'm looking forward to the weekend.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I can't wait for the weekend.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I'm excited for the weekend.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "Um fato neutro não carrega a emoção das outras três.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Estar ansioso pela reunião de amanhã.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "We're looking forward to tomorrow's meeting.",
                    "We can't wait for tomorrow's meeting.",
                    "We're eager for tomorrow's meeting."
                  ],
                  "options": [
                    {
                      "text": "We're prepared for tomorrow's meeting.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: “preparados” fala de preparo, não de ansiedade positiva."
                    },
                    {
                      "text": "We're looking forward to tomorrow's meeting.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "We can't wait for tomorrow's meeting.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "We're eager for tomorrow's meeting.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "Estar pronto não é o mesmo que estar ansioso.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Espero ansiosamente receber notícias suas (tom formal).",
                  "originalSentence": "I look forward to hearing from you.",
                  "acceptedAnswers": [
                    "I'm eager to hear from you.",
                    "I'm keen to hear from you."
                  ],
                  "options": [
                    {
                      "text": "I'm eager to hear from you.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I can't wait to hear from you.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: mesma expectativa, mas o tom é bem mais informal. Num e-mail formal destoa."
                    },
                    {
                      "text": "I used to hear from you.",
                      "fit": "",
                      "correct": false,
                      "why": "Passado habitual: dizia que recebia notícias antes, não que espera agora."
                    },
                    {
                      "text": "I heard from you yesterday.",
                      "fit": "",
                      "correct": false,
                      "why": "Passado pontual: já recebeu."
                    }
                  ],
                  "note": "Mesma ideia e mesmo registro. “Can't wait” serve para amigos, mas não é idêntica.",
                  "skill": "Diferenciar equivalência exata de aproximada."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Ela mal pode esperar pelo show.",
                  "originalSentence": "She can't wait for the concert.",
                  "acceptedAnswers": [
                    "She's looking forward to the concert.",
                    "She's eagerly awaiting the concert."
                  ],
                  "options": [
                    {
                      "text": "She's looking forward to the concert.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "She's excited about the concert.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: tem animação, mas não destaca a espera."
                    },
                    {
                      "text": "She went to the concert.",
                      "fit": "",
                      "correct": false,
                      "why": "Passado: já foi ao show."
                    },
                    {
                      "text": "She's afraid of the concert.",
                      "fit": "",
                      "correct": false,
                      "why": "Sentimento oposto: medo, não expectativa."
                    }
                  ],
                  "note": "As duas formas dizem a mesma coisa: expectativa pelo que vem.",
                  "skill": "Reconhecer a mesma ideia em outra forma."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Estamos ansiosos para conhecer a sua equipe.",
                  "originalSentence": "We're eager to meet your team.",
                  "acceptedAnswers": [
                    "We look forward to meeting your team.",
                    "We can't wait to meet your team."
                  ],
                  "options": [
                    {
                      "text": "We look forward to meeting your team.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We're happy to meet your team.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: expressa alegria, mas no momento do encontro, não a expectativa antes dele."
                    },
                    {
                      "text": "We met your team.",
                      "fit": "",
                      "correct": false,
                      "why": "Passado: o encontro já ocorreu."
                    },
                    {
                      "text": "We're used to meeting your team.",
                      "fit": "",
                      "correct": false,
                      "why": "Hábito: já estão acostumados."
                    }
                  ],
                  "note": "Depois de “looking forward to”, o verbo vai para -ing.",
                  "skill": "Reconhecer a mesma ideia em outra forma."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Mostrar expectativa pela reunião de forma profissional.",
                  "originalSentence": "Can't wait for our meeting!",
                  "acceptedAnswers": [
                    "We look forward to our meeting.",
                    "I look forward to meeting with you."
                  ],
                  "options": [
                    {
                      "text": "We look forward to our meeting.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I'm excited about our meeting!",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: mantém o entusiasmo, mas o tom continua informal demais para um cliente importante."
                    },
                    {
                      "text": "Our meeting is on Monday.",
                      "fit": "",
                      "correct": false,
                      "why": "Só informa a data; perdeu a expectativa."
                    },
                    {
                      "text": "I guess I'll see you at the meeting.",
                      "fit": "",
                      "correct": false,
                      "why": "Sem entusiasmo e informal."
                    }
                  ],
                  "note": "Mantém a intenção (expectativa) e troca o tom para o formal.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "Você escreve para um cliente importante e quer soar profissional."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Mostrar expectativa pela visita, em tom descontraído.",
                  "originalSentence": "We look forward to welcoming you to our home.",
                  "acceptedAnswers": [
                    "Can't wait to have you over!",
                    "So excited to have you over!"
                  ],
                  "options": [
                    {
                      "text": "Can't wait to have you over!",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We look forward to your visit.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: mesma intenção, mas continua formal demais para um amigo."
                    },
                    {
                      "text": "Please confirm your visit.",
                      "fit": "",
                      "correct": false,
                      "why": "Vira um pedido; perdeu o calor da frase."
                    },
                    {
                      "text": "We used to have you over.",
                      "fit": "",
                      "correct": false,
                      "why": "Passado: fala de uma época que acabou."
                    }
                  ],
                  "note": "Aqui a intenção é a mesma, mas o tom precisa baixar.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "Mensagem para um amigo próximo, tom descontraído."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Confirmar presença com carinho.",
                  "originalSentence": "I'll be there.",
                  "acceptedAnswers": [
                    "We're so looking forward to celebrating with you!",
                    "We can't wait to celebrate with you!"
                  ],
                  "options": [
                    {
                      "text": "We're so looking forward to celebrating with you!",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We'll attend.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: confirma a presença, mas é seca e perde o calor."
                    },
                    {
                      "text": "We might come if we have time.",
                      "fit": "",
                      "correct": false,
                      "why": "Não confirma e soa indiferente."
                    },
                    {
                      "text": "We're not looking forward to the wedding.",
                      "fit": "",
                      "correct": false,
                      "why": "Inverte o sentido."
                    }
                  ],
                  "note": "Confirma e demonstra carinho: as duas intenções continuam.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "Resposta a um convite de casamento, tom caloroso e educado."
                }
              ],
              "feedback": {
                "anchor": "Reformular é trocar a forma sem trocar a intenção. Equivalência <b>exata</b> mantém sentido, tempo e tom; <b>aproximada</b> mantém a ideia geral, mas muda alguma nuance.",
                "usageDetail": "Antes de escolher, pergunte: o tempo é o mesmo? a emoção é a mesma? o tom combina com a situação?"
              }
            },
            {
              "type": "mystery",
              "tag": "🕵️ FASE 9: INVESTIGUE O TEXTO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Aqui você é o investigador. Leia o texto, tire uma conclusão e depois PROVE com um trecho. Acertar por palpite só vale metade: a prova vale a outra metade.",
              "question": "Resolva os casos.",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
              "passRate": 0.7,
              "drawCount": 2,
              "cases": [
                {
                  "title": "O fim de semana de Lucas",
                  "kind": "chat",
                  "setting": "Mensagens, sexta-feira à tarde",
                  "lines": [
                    {
                      "who": "Emma",
                      "text": "Hey, are you ready for the weekend?"
                    },
                    {
                      "who": "Lucas",
                      "text": "Absolutely! I'm really looking forward to seeing my cousins."
                    },
                    {
                      "who": "Emma",
                      "text": "That's great! I hope you have a wonderful time."
                    },
                    {
                      "who": "Lucas",
                      "text": "Thanks! I haven't seen them since last summer."
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "O que Lucas está esperando?",
                      "conclusions": [
                        {
                          "text": "Encontrar os primos.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Trabalhar durante o fim de semana.",
                          "correct": false,
                          "why": "Ninguém falou em trabalho: Lucas fala de ver os primos."
                        },
                        {
                          "text": "Cancelar seus planos.",
                          "correct": false,
                          "why": "Pelo contrário: ele está ansioso pelos planos."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I'm really looking forward to seeing my cousins.",
                          "correct": true,
                          "why": "Diz com todas as letras o que ele espera: ver os primos."
                        },
                        {
                          "text": "are you ready for the weekend?",
                          "correct": false,
                          "why": "É só a pergunta da Emma; não diz o que Lucas espera."
                        },
                        {
                          "text": "I hope you have a wonderful time.",
                          "correct": false,
                          "why": "É o desejo da Emma, não a expectativa do Lucas."
                        },
                        {
                          "text": "Absolutely!",
                          "correct": false,
                          "why": "Mostra que ele está pronto, mas não diz pelo quê."
                        }
                      ],
                      "reveal": "Lucas está animado para encontrar os primos: “looking forward to + -ing” (seeing)."
                    },
                    {
                      "ask": "Por que esse reencontro é especial para o Lucas?",
                      "conclusions": [
                        {
                          "text": "Faz tempo que ele não os vê.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Os primos vão visitá-lo pela primeira vez.",
                          "correct": false,
                          "why": "O texto fala de rever, não de uma primeira visita."
                        },
                        {
                          "text": "Ele deve dinheiro aos primos.",
                          "correct": false,
                          "why": "Nada no texto sugere isso."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I haven't seen them since last summer.",
                          "correct": true,
                          "why": "Mostra o intervalo longo sem ver os primos."
                        },
                        {
                          "text": "That's great!",
                          "correct": false,
                          "why": "É a reação da Emma, não explica por que o reencontro é especial."
                        },
                        {
                          "text": "Thanks!",
                          "correct": false,
                          "why": "É só agradecimento."
                        },
                        {
                          "text": "Hey, are you ready for the weekend?",
                          "correct": false,
                          "why": "Pergunta de abertura; não fala dos primos."
                        }
                      ],
                      "reveal": "A saudade vem do tempo sem ver os primos: desde o verão passado."
                    },
                    {
                      "ask": "Com que intenção Emma abre a conversa?",
                      "conclusions": [
                        {
                          "text": "Puxar assunto sobre os planos do fim de semana.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Cobrar uma tarefa atrasada.",
                          "correct": false,
                          "why": "Nada de tarefa: ela pergunta se ele está pronto para o fim de semana."
                        },
                        {
                          "text": "Convidar Lucas para trabalhar.",
                          "correct": false,
                          "why": "Ela não propõe trabalho."
                        }
                      ],
                      "evidenceAsk": "Qual trecho mostra a intenção dela?",
                      "evidence": [
                        {
                          "text": "Hey, are you ready for the weekend?",
                          "correct": true,
                          "why": "É a pergunta que abre o assunto dos planos."
                        },
                        {
                          "text": "That's great! I hope you have a wonderful time.",
                          "correct": false,
                          "why": "É a reação dela depois de ouvir os planos."
                        },
                        {
                          "text": "Thanks! I haven't seen them since last summer.",
                          "correct": false,
                          "why": "É fala do Lucas."
                        },
                        {
                          "text": "Absolutely!",
                          "correct": false,
                          "why": "É a resposta do Lucas."
                        }
                      ],
                      "reveal": "A primeira fala puxa o assunto; o resto da conversa reage a ele."
                    }
                  ]
                },
                {
                  "title": "Proposta para a Dra. Alves",
                  "kind": "email",
                  "setting": "E-mail profissional, quarta-feira de manhã",
                  "lines": [
                    {
                      "who": "Assunto",
                      "text": "Next steps"
                    },
                    {
                      "who": "Marina",
                      "text": "Dear Dr. Alves,"
                    },
                    {
                      "who": "Marina",
                      "text": "Thank you for meeting with us on Tuesday. We were impressed by your team's work and we look forward to working with you."
                    },
                    {
                      "who": "Marina",
                      "text": "Please find the contract attached. If you have any questions, I'm happy to help."
                    },
                    {
                      "who": "Marina",
                      "text": "Best regards, Marina Costa"
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "O que a empresa de Marina espera?",
                      "conclusions": [
                        {
                          "text": "Começar a trabalhar com a equipe da Dra. Alves.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Cancelar a reunião de terça.",
                          "correct": false,
                          "why": "A reunião já aconteceu e foi elogiada."
                        },
                        {
                          "text": "Contratar outra equipe.",
                          "correct": false,
                          "why": "É justamente com esta equipe que querem trabalhar."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "we look forward to working with you",
                          "correct": true,
                          "why": "Diz com todas as letras: esperam ansiosamente trabalhar juntos."
                        },
                        {
                          "text": "Thank you for meeting with us on Tuesday.",
                          "correct": false,
                          "why": "Fala de algo que já aconteceu, não do que esperam."
                        },
                        {
                          "text": "Please find the contract attached.",
                          "correct": false,
                          "why": "Informa o anexo, não a expectativa."
                        },
                        {
                          "text": "If you have any questions, I'm happy to help.",
                          "correct": false,
                          "why": "Oferece ajuda; não diz o que esperam."
                        }
                      ],
                      "reveal": "“Look forward to + -ing” em tom formal: working with you."
                    },
                    {
                      "ask": "Por que Marina escreve de forma tão positiva?",
                      "conclusions": [
                        {
                          "text": "Ela gostou do trabalho da equipe.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ela está insatisfeita e quer reclamar.",
                          "correct": false,
                          "why": "O tom é elogioso."
                        },
                        {
                          "text": "Ela quer adiar o contrato.",
                          "correct": false,
                          "why": "Ela envia o contrato para assinar."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "We were impressed by your team's work",
                          "correct": true,
                          "why": "Mostra o motivo: a equipe a impressionou."
                        },
                        {
                          "text": "Thank you for meeting with us on Tuesday.",
                          "correct": false,
                          "why": "É agradecimento pela reunião; não diz o que achou do trabalho."
                        },
                        {
                          "text": "Best regards, Marina Costa",
                          "correct": false,
                          "why": "É só a despedida."
                        },
                        {
                          "text": "Please find the contract attached.",
                          "correct": false,
                          "why": "Fala do anexo, não da opinião dela."
                        }
                      ],
                      "reveal": "O elogio (“impressed”) explica a atitude positiva."
                    },
                    {
                      "ask": "O que Marina espera que a Dra. Alves faça agora?",
                      "conclusions": [
                        {
                          "text": "Analisar o contrato anexado.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ligar para o cliente na terça.",
                          "correct": false,
                          "why": "Terça é a reunião que já passou."
                        },
                        {
                          "text": "Cancelar o contrato.",
                          "correct": false,
                          "why": "O contrato é o próximo passo, não algo a cancelar."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "Please find the contract attached.",
                          "correct": true,
                          "why": "O anexo é o próximo passo concreto."
                        },
                        {
                          "text": "If you have any questions, I'm happy to help.",
                          "correct": false,
                          "why": "Oferece ajuda, mas não diz o que fazer com o contrato."
                        },
                        {
                          "text": "Dear Dr. Alves,",
                          "correct": false,
                          "why": "É só o cumprimento."
                        },
                        {
                          "text": "Thank you for meeting with us on Tuesday.",
                          "correct": false,
                          "why": "Fala do passado."
                        }
                      ],
                      "reveal": "Em e-mails formais, o último passo costuma vir no anexo ou no pedido final."
                    }
                  ]
                },
                {
                  "title": "Recado do Sam",
                  "kind": "voicemail",
                  "setting": "Caixa postal, quinta-feira à noite",
                  "lines": [
                    {
                      "who": "Sam",
                      "text": "Hey Jo, it's Sam."
                    },
                    {
                      "who": "Sam",
                      "text": "So, my dentist appointment is tomorrow at nine. Honestly, I'm not looking forward to it. Last time it took two hours!"
                    },
                    {
                      "who": "Sam",
                      "text": "Anyway, call me after and I'll tell you everything. Bye!"
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "Como Sam se sente sobre a consulta?",
                      "conclusions": [
                        {
                          "text": "Com receio.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Animado.",
                          "correct": false,
                          "why": "O “not” inverte: ele não está animado."
                        },
                        {
                          "text": "Indiferente.",
                          "correct": false,
                          "why": "“Honestly” mostra que há sentimento, e não é neutro."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I'm not looking forward to it.",
                          "correct": true,
                          "why": "Diz com todas as letras que ele não quer que o dia chegue."
                        },
                        {
                          "text": "my dentist appointment is tomorrow at nine",
                          "correct": false,
                          "why": "Informa data e hora, não o sentimento."
                        },
                        {
                          "text": "call me after and I'll tell you everything",
                          "correct": false,
                          "why": "Combina o pós-consulta; não diz como ele se sente."
                        },
                        {
                          "text": "Hey Jo, it's Sam.",
                          "correct": false,
                          "why": "É só a identificação."
                        }
                      ],
                      "reveal": "“Not looking forward to” = não quer que chegue."
                    },
                    {
                      "ask": "Por que ele sente isso?",
                      "conclusions": [
                        {
                          "text": "Da última vez a consulta demorou muito.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ele esqueceu o horário.",
                          "correct": false,
                          "why": "Ele sabe o horário: amanhã às nove."
                        },
                        {
                          "text": "Ele não tem dentista.",
                          "correct": false,
                          "why": "Ele tem consulta marcada."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "Last time it took two hours!",
                          "correct": true,
                          "why": "É a razão: a experiência anterior foi longa."
                        },
                        {
                          "text": "my dentist appointment is tomorrow at nine",
                          "correct": false,
                          "why": "Diz quando é, não por que ele teme."
                        },
                        {
                          "text": "Honestly, I'm not looking forward to it.",
                          "correct": false,
                          "why": "Mostra o sentimento, mas não o motivo."
                        },
                        {
                          "text": "Bye!",
                          "correct": false,
                          "why": "É a despedida."
                        }
                      ],
                      "reveal": "O motivo vem na frase seguinte: a última consulta levou duas horas."
                    },
                    {
                      "ask": "O que Sam pede ao Jo?",
                      "conclusions": [
                        {
                          "text": "Que ligue depois da consulta.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Que o acompanhe ao dentista.",
                          "correct": false,
                          "why": "Ele não pede companhia."
                        },
                        {
                          "text": "Que cancele a consulta dele.",
                          "correct": false,
                          "why": "Ele não pede isso."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "call me after and I'll tell you everything",
                          "correct": true,
                          "why": "É o pedido: ligar depois."
                        },
                        {
                          "text": "So, my dentist appointment is tomorrow at nine.",
                          "correct": false,
                          "why": "Só informa a consulta."
                        },
                        {
                          "text": "Last time it took two hours!",
                          "correct": false,
                          "why": "É o motivo do receio."
                        },
                        {
                          "text": "Hey Jo, it's Sam.",
                          "correct": false,
                          "why": "Identificação."
                        }
                      ],
                      "reveal": "O pedido vem no final do recado."
                    }
                  ]
                },
                {
                  "title": "A viagem cancelada",
                  "kind": "chat",
                  "setting": "Grupo da turma, segunda-feira",
                  "lines": [
                    {
                      "who": "Ms. Reed",
                      "text": "Class, I have some bad news. The trip to the science museum is cancelled because of the storm."
                    },
                    {
                      "who": "Mia",
                      "text": "Oh no! We were all looking forward to it."
                    },
                    {
                      "who": "Ms. Reed",
                      "text": "I know. I'm sorry. We'll try to reschedule for next month."
                    },
                    {
                      "who": "Noah",
                      "text": "Really? Then I'm looking forward to next month already!"
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "Por que a viagem foi cancelada?",
                      "conclusions": [
                        {
                          "text": "Por causa da tempestade.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Porque ninguém queria ir.",
                          "correct": false,
                          "why": "Pelo contrário: todos queriam."
                        },
                        {
                          "text": "Porque o museu fechou para sempre.",
                          "correct": false,
                          "why": "Nada disso no texto; só falam em remarcar."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "cancelled because of the storm",
                          "correct": true,
                          "why": "Diz o motivo com todas as letras."
                        },
                        {
                          "text": "We'll try to reschedule for next month.",
                          "correct": false,
                          "why": "É a proposta para depois, não o motivo."
                        },
                        {
                          "text": "We were all looking forward to it.",
                          "correct": false,
                          "why": "Fala da vontade dos alunos, não do motivo."
                        },
                        {
                          "text": "I know. I'm sorry.",
                          "correct": false,
                          "why": "É um pedido de desculpas."
                        }
                      ],
                      "reveal": "“Because of” introduz o motivo."
                    },
                    {
                      "ask": "O que os alunos sentiam antes do aviso?",
                      "conclusions": [
                        {
                          "text": "Expectativa pela viagem.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Medo da viagem.",
                          "correct": false,
                          "why": "Eles queriam ir."
                        },
                        {
                          "text": "Desinteresse.",
                          "correct": false,
                          "why": "A frase mostra o contrário."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "We were all looking forward to it.",
                          "correct": true,
                          "why": "Diz que todos esperavam a viagem; o “were” marca o passado."
                        },
                        {
                          "text": "Oh no!",
                          "correct": false,
                          "why": "É a reação ao aviso, que veio depois."
                        },
                        {
                          "text": "I'm sorry.",
                          "correct": false,
                          "why": "Fala da professora."
                        },
                        {
                          "text": "Class, I have some bad news.",
                          "correct": false,
                          "why": "É o aviso, não o sentimento dos alunos."
                        }
                      ],
                      "reveal": "“Were looking forward to” = esperavam (antes do aviso)."
                    },
                    {
                      "ask": "O que Noah faz de diferente dos colegas?",
                      "conclusions": [
                        {
                          "text": "Já se anima com a nova data.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Reclama da professora.",
                          "correct": false,
                          "why": "Ele não reclama."
                        },
                        {
                          "text": "Desiste da viagem.",
                          "correct": false,
                          "why": "Ele se anima, não desiste."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I'm looking forward to next month already!",
                          "correct": true,
                          "why": "Ele já espera a nova data."
                        },
                        {
                          "text": "We'll try to reschedule for next month.",
                          "correct": false,
                          "why": "É a proposta da professora."
                        },
                        {
                          "text": "Really?",
                          "correct": false,
                          "why": "É só surpresa."
                        },
                        {
                          "text": "Oh no!",
                          "correct": false,
                          "why": "É a reação da Mia."
                        }
                      ],
                      "reveal": "Noah usa o presente (“I'm looking forward”) porque a expectativa agora é pela nova data."
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Uma boa leitura tem conclusão e prova. Quando você sabe apontar o trecho, para de adivinhar e passa a ler de verdade.",
                "usageDetail": "Dica de detetive: o trecho que prova é o que diz a coisa com todas as letras. Trechos que só estão por perto, ou usam a mesma palavra com outro sentido, são pistas falsas."
              }
            },
            {
              "type": "situation",
              "tag": "🎬 FASE 10: COMPLETE A SITUAÇÃO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Prova final. Nada de regra pronta: você recebe uma situação incompleta e decide qual expressão completa melhor o que aconteceu. No começo as pistas são claras; depois várias opções parecem servir. Leia a cena inteira antes de escolher.",
              "question": "Complete a situação.",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
              "passRate": 0.75,
              "drawPerTier": {
                "A": 2,
                "B": 2,
                "C": 2
              },
              "tiers": {
                "A": {
                  "title": "Complete a situação",
                  "icon": "🎬",
                  "goal": "Ler a cena e perceber qual expressão combina com o que aconteceu."
                },
                "B": {
                  "title": "Quase certa",
                  "icon": "⚖️",
                  "goal": "Várias opções parecem servir. Só uma combina com o tempo, a forma e a intenção."
                },
                "C": {
                  "title": "História em duas lacunas",
                  "icon": "🧩",
                  "goal": "Uma história, duas decisões: cada lacuna pede uma ideia diferente."
                }
              },
              "items": [
                {
                  "tier": "A",
                  "title": "O show de sábado",
                  "text": "Tom sonha em ver a banda favorita há anos. Os ingressos chegaram hoje de manhã, e o show é no sábado. Quando o amigo pergunta como ele se sente, Tom responde: “{1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "I'm really looking forward to Saturday",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "I used to love Saturdays",
                          "correct": false,
                          "why": "Fala de um gosto antigo; a cena é sobre o que vem aí."
                        },
                        {
                          "text": "I ended up buying the tickets",
                          "correct": false,
                          "why": "\"Ended up\" é um desfecho (muitas vezes inesperado). Aqui ele queria comprar, e a pergunta é sobre como se sente."
                        },
                        {
                          "text": "I'm used to Saturday concerts",
                          "correct": false,
                          "why": "Fala de costume; o show de sábado é uma novidade esperada."
                        }
                      ],
                      "clue": "O show ainda vai acontecer e ele esperou anos por isso.",
                      "reveal": "Expectativa positiva por algo futuro: \"looking forward to\"."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "A resposta da Dra. Moreira",
                  "text": "A Dra. Moreira acabou de receber o contrato de um novo cliente. A reunião é na quarta-feira, e ela se preparou a semana toda. Na resposta por e-mail, ela escreve: “Thank you for the contract. {1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "I look forward to meeting your team on Wednesday",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "I used to meet your team on Wednesday",
                          "correct": false,
                          "why": "Fala de um hábito antigo, mas a reunião ainda vai acontecer."
                        },
                        {
                          "text": "I ended up meeting your team on Wednesday",
                          "correct": false,
                          "why": "Descreve um desfecho que já ocorreu; a reunião é futura."
                        },
                        {
                          "text": "I can't help meeting your team on Wednesday",
                          "correct": false,
                          "why": "Soa como uma reação involuntária, e não como um e-mail profissional de expectativa."
                        }
                      ],
                      "clue": "E-mail profissional, reunião futura, preparação feita.",
                      "reveal": "\"I look forward to + -ing\" é a forma educada de mostrar expectativa."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "Meses de espera",
                  "text": "Lia espera o casamento da prima há meses. Ela já comprou o vestido, reservou o hotel e treinou a dança. Uma amiga pergunta se ela está nervosa. Lia sorri: “Nem um pouco! {1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "I've been looking forward to it for months",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "I used to look forward to it for months",
                          "correct": false,
                          "why": "\"Used to\" fala de algo que já não é mais assim; o casamento ainda está por vir."
                        },
                        {
                          "text": "I'm waiting it for months",
                          "correct": false,
                          "why": "Falta o \"for\" depois de waiting, e a frase não traz a vontade da expectativa."
                        },
                        {
                          "text": "I ended up going to it for months",
                          "correct": false,
                          "why": "Não faz sentido: \"ended up\" é um desfecho único, não uma espera de meses."
                        }
                      ],
                      "clue": "Ela conta os meses, já se preparou e ainda não foi ao casamento.",
                      "reveal": "\"Have been looking forward to ... for months\" mostra uma espera longa e animada."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "O voo de amanhã",
                  "text": "O voo de Nora para ver os avós sai amanhã. Ela não os vê há dois anos e fez as malas na semana passada. O irmão pergunta se ela está animada. Nora responde: “Claro! {1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "I'm looking forward to hugging them",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "I used to hug them",
                          "correct": false,
                          "why": "É um hábito do passado, mas ela fala do reencontro que vem."
                        },
                        {
                          "text": "I ended up hugging them",
                          "correct": false,
                          "why": "É um desfecho já ocorrido; o voo é amanhã."
                        },
                        {
                          "text": "I'm used to hugging them",
                          "correct": false,
                          "why": "Estar acostumada não expressa a vontade pelo reencontro."
                        }
                      ],
                      "clue": "Dois anos sem ver os avós, malas prontas, voo amanhã.",
                      "reveal": "Depois de \"looking forward to\" vem -ing: hugging."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "O emprego em Lisboa",
                  "text": "Rui recebeu uma oferta de emprego em Lisboa. Ainda não se mudou, mas já pesquisou apartamentos e contou a novidade a todos. Ele diz: “O novo trabalho começa em março, e {1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "I'm looking forward to starting it",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "I'm looking forward to start it",
                          "correct": false,
                          "why": "Depois de \"looking forward to\" o verbo vai para -ing, porque \"to\" é preposição."
                        },
                        {
                          "text": "I was looking forward to starting it",
                          "correct": false,
                          "why": "O passado não combina: ele ainda não começou e continua animado agora."
                        },
                        {
                          "text": "I'm used to starting it",
                          "correct": false,
                          "why": "É hábito, e ele ainda nem começou."
                        }
                      ],
                      "clue": "\"The new job starts in March\" e \"has already searched for apartments\".",
                      "reveal": "A forma correta é \"looking forward to + -ing\", no presente."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "O e-mail ao cliente",
                  "text": "Dana escreve para um cliente que ainda não conhece. Ela termina assim: “Thank you for your time. We look forward to {1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "working with you",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "work with you",
                          "correct": false,
                          "why": "Depois de \"look forward to\" vem -ing, não o verbo base."
                        },
                        {
                          "text": "having worked with you",
                          "correct": false,
                          "why": "O perfeito indica que já trabalharam juntos, e eles ainda nem se conhecem."
                        },
                        {
                          "text": "to working with you",
                          "correct": false,
                          "why": "O \"to\" já aparece antes da lacuna; repeti-lo duplica a preposição."
                        }
                      ],
                      "clue": "Cliente novo e e-mail profissional.",
                      "reveal": "\"Look forward to + -ing\": working."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "A viagem cancelada",
                  "text": "A viagem da família foi cancelada ontem. As crianças tinham feito as malas e falavam dela havia semanas. A mãe diz com carinho: “Eu sei que vocês {1} a viagem.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "were looking forward to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "are looking forward to",
                          "correct": false,
                          "why": "Depois do cancelamento, a expectativa já não vale no presente."
                        },
                        {
                          "text": "used to look forward to",
                          "correct": false,
                          "why": "\"Used to\" sugere um hábito antigo; aqui é uma expectativa pontual que acabou de ser frustrada."
                        },
                        {
                          "text": "looked forward for",
                          "correct": false,
                          "why": "A preposição da expressão é \"to\", nunca \"for\"."
                        }
                      ],
                      "clue": "\"Foi cancelada ontem\": a expectativa pertence ao passado recente.",
                      "reveal": "\"Were looking forward to\" coloca a expectativa antes do cancelamento."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "A consulta de amanhã",
                  "text": "Marcos tem consulta no dentista amanhã. Da última vez, foi dolorido, e ele evita falar disso. A irmã pergunta se ele está animado. Ele responde: “De jeito nenhum. Eu {1} it.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "am not looking forward to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "am looking forward to",
                          "correct": false,
                          "why": "Ele diz \"de jeito nenhum\": a resposta é negativa."
                        },
                        {
                          "text": "am not used to",
                          "correct": false,
                          "why": "Falaria de falta de costume, e não de ansiedade pelo futuro."
                        },
                        {
                          "text": "didn't use to look forward to",
                          "correct": false,
                          "why": "É passado, e a consulta é amanhã."
                        }
                      ],
                      "clue": "\"De jeito nenhum\" e \"da última vez foi doloroso\".",
                      "reveal": "A negação inverte a expressão: não quer que aquilo chegue."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "A reunião de turma",
                  "text": "É quinta-feira, e Ana conta as horas para a reunião de turma. Ela diz aos colegas de trabalho: “{1}.” No sábado, o antigo professor entrou com o mesmo chapéu feio de 2010, e ela {2}.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "I'm looking forward to seeing my classmates",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "I used to see my classmates",
                          "correct": false,
                          "why": "É hábito passado, e a reunião ainda vai acontecer."
                        },
                        {
                          "text": "I ended up seeing my classmates",
                          "correct": false,
                          "why": "É um desfecho já ocorrido, e ela ainda está esperando."
                        },
                        {
                          "text": "I can't help seeing my classmates",
                          "correct": false,
                          "why": "Soa como uma reação involuntária, e não como expectativa."
                        }
                      ],
                      "clue": "É quinta e a reunião é sábado: a expectativa vem antes.",
                      "reveal": "Expectativa positiva por algo futuro."
                    },
                    {
                      "options": [
                        {
                          "text": "couldn't help laughing",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "was looking forward to laugh",
                          "correct": false,
                          "why": "A estrutura não combina e a cena é uma reação, não uma expectativa."
                        },
                        {
                          "text": "used to laughing",
                          "correct": false,
                          "why": "Mistura duas estruturas e não faz sentido."
                        },
                        {
                          "text": "ended up to laugh",
                          "correct": false,
                          "why": "Depois de \"ended up\" vem -ing, e aqui a ideia é de reação."
                        }
                      ],
                      "clue": "O chapéu feio provoca uma reação que escapa.",
                      "reveal": "A reação involuntária pede \"couldn't help + -ing\"."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "A volta para casa",
                  "text": "Marco mora no exterior desde 2018 e não vê a família desde então. Este ano comprou a passagem de Natal, e {1}. Quando a mãe abriu a porta, ele {2}.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "he is really looking forward to going home",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "he used to go home",
                          "correct": false,
                          "why": "É hábito passado, e ele acabou de comprar a passagem."
                        },
                        {
                          "text": "he ended up going home",
                          "correct": false,
                          "why": "Foi planejado, e ainda não viajou."
                        },
                        {
                          "text": "he can't help going home",
                          "correct": false,
                          "why": "Não é uma reação involuntária, e sim uma expectativa planejada."
                        }
                      ],
                      "clue": "A passagem está comprada, mas a viagem ainda não aconteceu.",
                      "reveal": "Expectativa positiva do que vem."
                    },
                    {
                      "options": [
                        {
                          "text": "couldn't help crying",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "was looking forward to cry",
                          "correct": false,
                          "why": "A forma está errada e o momento já chegou."
                        },
                        {
                          "text": "ended up to cry",
                          "correct": false,
                          "why": "A forma está errada: \"ended up\" pede -ing."
                        },
                        {
                          "text": "used to cry",
                          "correct": false,
                          "why": "Fala de hábito, e a cena é uma reação do momento."
                        }
                      ],
                      "clue": "O momento da emoção: a mãe abre a porta.",
                      "reveal": "A emoção que escapa: \"couldn't help crying\"."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "A fazenda da vovó",
                  "text": "Sofia adorava a fazenda da avó. Quando criança, ela {1} todos os verões lá. Hoje mora numa metrópole, mas em julho vai finalmente voltar, e por isso ela {2}.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to spend",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "was used to spend",
                          "correct": false,
                          "why": "A forma está errada: \"was used to\" pede -ing e tem outro sentido."
                        },
                        {
                          "text": "ended up spending",
                          "correct": false,
                          "why": "Descreve um desfecho, e a cena fala de um costume repetido."
                        },
                        {
                          "text": "is looking forward to spending",
                          "correct": false,
                          "why": "É expectativa do futuro, e a frase fala da infância."
                        }
                      ],
                      "clue": "\"Quando criança\" e \"todos os verões\": costume que acabou.",
                      "reveal": "\"Used to + verbo\" para um hábito antigo."
                    },
                    {
                      "options": [
                        {
                          "text": "is looking forward to going back",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to going back",
                          "correct": false,
                          "why": "A forma está incompleta e o sentido não combina."
                        },
                        {
                          "text": "ended up going back",
                          "correct": false,
                          "why": "A viagem ainda vai acontecer."
                        },
                        {
                          "text": "can't help to go back",
                          "correct": false,
                          "why": "Depois de \"can't help\" vem -ing, e a ideia aqui é expectativa, não reação."
                        }
                      ],
                      "clue": "\"Em julho vai finalmente voltar\": a viagem está no futuro.",
                      "reveal": "Expectativa positiva pelo reencontro."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "Trabalho em casa",
                  "text": "Antes da pandemia, Jun {1} trabalhar em casa e detestava a ideia. Hoje está acostumado, e no mês que vem, quando o escritório reabrir, ele {2}.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "didn't use to like",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "didn't used to like",
                          "correct": false,
                          "why": "Na negativa o \"d\" sai de used: didn't use to."
                        },
                        {
                          "text": "isn't used to liking",
                          "correct": false,
                          "why": "É presente, e a frase fala de antes da pandemia."
                        },
                        {
                          "text": "wasn't looking forward to like",
                          "correct": false,
                          "why": "A forma está errada e muda a ideia."
                        }
                      ],
                      "clue": "\"Antes da pandemia\" e \"hoje\": um contraste de tempo.",
                      "reveal": "Passado que mudou: \"didn't use to like\"."
                    },
                    {
                      "options": [
                        {
                          "text": "is not looking forward to going back",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "is not used to go back",
                          "correct": false,
                          "why": "A forma está errada e muda o sentido."
                        },
                        {
                          "text": "is not ending up going back",
                          "correct": false,
                          "why": "Não expressa o sentimento sobre o futuro."
                        },
                        {
                          "text": "is not looking forward to go back",
                          "correct": false,
                          "why": "Depois de \"to\", o verbo vai para -ing."
                        }
                      ],
                      "clue": "Ele já se acostumou com casa e não quer voltar ao escritório.",
                      "reveal": "A negação com looking forward to: não quer que chegue."
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Na vida real ninguém pergunta qual é a regra: a situação é que pede a expressão. Quem lê a cena inteira (tempo, intenção e consequência) escolhe sem precisar adivinhar.",
                "usageDetail": "Antes de escolher, pergunte: já aconteceu ou vai acontecer? foi planejado ou escapou? é um costume antigo ou uma reação do momento?"
              }
            }
          ],
        },
        {
          id: 'cant-help',
          icon: '😅',
          name: 'Involuntary Reaction',
          desc: 'Dizer que você não consegue evitar fazer algo',
          chunk: "can't help",
          breakdown: [
            { icon: '🚫', word: "CAN'T", meaning: 'Não consigo / é impossível' },
            { icon: '🤝', word: 'HELP', meaning: 'Evitar / conter-se de' },
            { icon: '😅', word: '+ ING', meaning: 'A ação que você não controla' },
          ],
          beforeAfter: [0, 9], // Fase 1 (início) × Fase 10 (fim): o resumo compara as duas
          phases: [
            {
              "type": "investigate",
              "tag": "🔎 FASE 1: CONTEXT INVESTIGATION",
              "pickCount": 2,
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Nina",
              "chatMessage": "Dave is telling the goat story again. I'm trying to stay serious, I swear, but I can't help laughing every single time. Sorry, I can't help you with the slides tonight.",
              "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
              "question": "Marque as 2 pistas que se conectam e provam que a reação escapa do controle da pessoa.",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "options": [
                {
                  "text": "can't help laughing",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Não consegue evitar rir."
                },
                {
                  "text": "I'm trying to stay serious",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Estou tentando ficar séria."
                },
                {
                  "text": "can't help you with the slides",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Não posso te ajudar com os slides.",
                  "diffReason": "<strong>PEGADINHA DAS MESMAS PALAVRAS.</strong> Aqui <i>help</i> é ajudar alguém com uma tarefa. Não há reação involuntária.",
                  "errType": "pegadinha"
                },
                {
                  "text": "telling the goat story again",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Contando a história da cabra de novo.",
                  "diffReason": "<strong>É o que provoca a reação</strong>, não a expressão nem a prova de que ela não controla.",
                  "errType": "sentido"
                },
                {
                  "text": "every single time",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Toda vez.",
                  "diffReason": "<strong>Mostra repetição, não falta de controle.</strong> Alguém pode rir de propósito toda vez.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "<strong>Can't help laughing</strong> é a expressão e <strong>I'm trying to stay serious</strong> prova o sentido: ela tenta se controlar e não consegue. Em \"can't help you\", o verbo é ajudar outra pessoa.",
                "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: can't help <b>laughing</b>. Se vier uma pessoa (can't help <b>you</b>), o sentido muda para \"não posso te ajudar\"."
              }
            },
            {
              "type": "choice",
              "tag": "🎯 FASE 2: SÓ UMA ENCAIXA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Marta",
              "chatMessage": "Why are you crying at a commercial? 😂",
              "context": "Intenção: explicar que é uma reação que você não consegue controlar. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
              "question": "Qual resposta combina com a intenção?",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "options": [
                {
                  "text": "I can't help crying. It gets me every time.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Não consigo evitar chorar. Isso me pega sempre."
                },
                {
                  "text": "I can't stop crying. It gets me every time.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Não consigo parar de chorar. Isso me pega sempre.",
                  "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> <i>Can't stop</i> é não conseguir parar algo que já está acontecendo. <i>Can't help</i> é a reação que escapa, que é o que \"gets me every time\" mostra.",
                  "errType": "quase"
                },
                {
                  "text": "I can't stop to cry. It gets me every time.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Não consigo parar para chorar.",
                  "diffReason": "<strong>ERRO DE REGÊNCIA.</strong> <i>Stop to cry</i> = parar o que fazia para chorar. O sentido muda totalmente.",
                  "errType": "regencia"
                },
                {
                  "text": "I don't help crying. It gets me every time.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Eu não ajudo chorar.",
                  "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Não ajudo\" não existe nesse sentido; o bloco é <i>can't help + -ing</i>.",
                  "errType": "literal"
                }
              ],
              "feedback": {
                "anchor": "A intenção era mostrar uma reação <strong>involuntária</strong>: <strong>can't help crying</strong>. <i>Can't stop</i> serve quando você já está fazendo e não consegue parar.",
                "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: can't help <b>laughing</b>. Se vier uma pessoa (can't help <b>you</b>), o sentido muda para \"não posso te ajudar\"."
              }
            },
            {
              "type": "transfer",
              "tag": "🌍 FASE 3: MESMA EXPRESSÃO, OUTRO LUGAR",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Veja a expressão na situação 1. Depois ela reaparece em ambientes bem diferentes: a forma pode mudar um pouco, mas a expressão continua a mesma.",
              "question": "Para cada nova situação, escolha o que a expressão quer dizer ali.",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "learn": {
                "env": "😂 Amigos",
                "sentence": "I can't help laughing at his jokes.",
                "expr": "can't help laughing",
                "situation": "Um amigo conta piadas e a pessoa ri sem conseguir se segurar."
              },
              "steps": [
                {
                  "env": "🏢 Profissional",
                  "sentence": "I can't help noticing that the numbers don't add up.",
                  "expr": "can't help noticing",
                  "situation": "Alguém repara num erro na planilha durante a reunião.",
                  "options": [
                    {
                      "text": "Não consegue deixar de notar: a percepção escapa, mesmo no trabalho",
                      "correct": true,
                      "engMeaning": "",
                      "ptMeaning": ""
                    },
                    {
                      "text": "Não pode ajudar ninguém com os números",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> \"Não posso ajudar\" é o sentido de <i>help</i> + pessoa. Aqui o bloco é <i>can't help + -ing</i>: a reação escapa.",
                      "errType": "literal"
                    },
                    {
                      "text": "Faz questão de não notar nada",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO OPOSTO.</strong> A expressão diz que a pessoa NÃO escolhe: a reação vem sozinha.",
                      "errType": "sentido"
                    },
                    {
                      "text": "Notou porque decidiu conferir com calma",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso descreve uma decisão da pessoa; a expressão fala de algo que escapa do controle.",
                      "errType": "sentido"
                    }
                  ]
                },
                {
                  "env": "💒 Emoção",
                  "sentence": "She can't help crying at weddings.",
                  "expr": "can't help crying",
                  "situation": "Uma tia que sempre chora em casamentos.",
                  "options": [
                    {
                      "text": "Chora sem conseguir evitar",
                      "correct": true,
                      "engMeaning": "",
                      "ptMeaning": ""
                    },
                    {
                      "text": "Não pode ajudar o casamento chorando",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> \"Não posso ajudar\" é o sentido de <i>help</i> + pessoa. Aqui o bloco é <i>can't help + -ing</i>: a reação escapa.",
                      "errType": "literal"
                    },
                    {
                      "text": "Chora de propósito, para chamar atenção",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO OPOSTO.</strong> A expressão diz que a pessoa NÃO escolhe: a reação vem sozinha.",
                      "errType": "sentido"
                    },
                    {
                      "text": "Chora porque decidiu emocionar os noivos",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso descreve uma decisão da pessoa; a expressão fala de algo que escapa do controle.",
                      "errType": "sentido"
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Entre amigos, no trabalho e numa emoção, é sempre <b>can't help + -ing</b>: a reação escapa do controle.",
                "usageDetail": "O núcleo é sempre <b>can't help + -ing</b> (ou couldn't, no passado). Com uma pessoa no meio (can't help <b>you</b>), o sentido muda."
              }
            },
            {
              "type": "detective",
              "tag": "🕵️ FASE 4: DETETIVE DO SIGNIFICADO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Você é o detetive: leia cada situação, ache as pistas e escolha a melhor interpretação. São 5 blocos de desafios. A cada jogada, 2 desafios de cada bloco são sorteados de uma biblioteca maior.",
              "question": "Resolva um desafio por vez. Cada resposta traz o raciocínio e o porquê das outras opções.",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR (REAÇÃO INVOLUNTÁRIA)",
              "passRate": 0.8,
              "blocks": [
                {
                  "id": "b1",
                  "title": "IDENTIFIQUE O SENTIMENTO",
                  "goal": "Identifique o sentimento ou a atitude da fala."
                },
                {
                  "id": "b2",
                  "title": "INVESTIGUE O CONTEXTO",
                  "goal": "Use as pistas da situação para interpretar a expressão."
                },
                {
                  "id": "b3",
                  "title": "DIFERENCIE OS SIGNIFICADOS",
                  "goal": "Compare a expressão com ideias parecidas, mas diferentes."
                },
                {
                  "id": "b4",
                  "title": "ENCONTRE A PISTA",
                  "goal": "Escolha o trecho que justifica a interpretação."
                },
                {
                  "id": "b5",
                  "title": "DESAFIO DE INTERPRETAÇÃO",
                  "goal": "Interprete uma situação mais longa, sem dica explícita."
                }
              ],
              "challenges": [
                {
                  "block": "b1",
                  "id": "ch-01",
                  "title": "O DISCURSO DO PAI",
                  "level": 1,
                  "tags": [
                    "família"
                  ],
                  "situation": "Marcos assiste ao discurso do pai na formatura da irmã.",
                  "lines": [
                    {
                      "who": "Marcos",
                      "text": "I told myself I wouldn't cry, but I can't help crying every time Dad talks about her."
                    }
                  ],
                  "question": "O que Marcos está expressando?",
                  "options": [
                    {
                      "text": "Ele escolheu chorar para chamar atenção.",
                      "correct": false,
                      "why": "Ele disse a si mesmo que não ia chorar: não é uma escolha."
                    },
                    {
                      "text": "Ele tentou se conter, mas a emoção escapa e ele chora mesmo assim.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele está pedindo ajuda ao pai.",
                      "correct": false,
                      "why": "Aqui \"help\" não é pedir ajuda: faz parte de \"can't help + -ing\"."
                    },
                    {
                      "text": "Ele não sente nada durante o discurso.",
                      "correct": false,
                      "why": "Ele chora toda vez que o pai fala dela: sente muito."
                    }
                  ],
                  "feedback": "Muito bem! \"I told myself I wouldn't cry, but...\" mostra o esforço que falhou. \"Can't help crying\" é a reação que escapa do controle.",
                  "skill": "Reconhecer uma reação involuntária por meio de pistas contextuais."
                },
                {
                  "block": "b1",
                  "id": "ch-02",
                  "title": "A PIADA DO TIO",
                  "level": 1,
                  "tags": [
                    "família"
                  ],
                  "situation": "Carol escuta o tio contar a mesma piada pela décima vez.",
                  "lines": [
                    {
                      "who": "Carol",
                      "text": "It's not even funny anymore, but I can't help smiling when he gets to the punchline."
                    }
                  ],
                  "question": "Qual é a melhor interpretação da fala de Carol?",
                  "options": [
                    {
                      "text": "Carol sorri sem querer, mesmo que a piada já tenha perdido a graça.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Carol decidiu sorrir por educação.",
                      "correct": false,
                      "why": "Se fosse decisão, o inglês usaria algo como \"I smile politely\". A expressão diz que o sorriso escapa."
                    },
                    {
                      "text": "Carol não pode ajudar o tio a contar a piada.",
                      "correct": false,
                      "why": "Sem uma pessoa depois de \"help\" e com -ing (smiling), o bloco é \"não conseguir evitar\"."
                    },
                    {
                      "text": "Carol está brava com o tio.",
                      "correct": false,
                      "why": "Ela sorri: não há sinal de raiva."
                    }
                  ],
                  "feedback": "Correto! O contraste \"not even funny anymore, but...\" mostra que o sorriso vem sozinho.",
                  "skill": "Relacionar a expressão à reação que acontece apesar da vontade."
                },
                {
                  "block": "b2",
                  "id": "ch-03",
                  "title": "AJUDAR OU NÃO CONSEGUIR EVITAR?",
                  "level": 2,
                  "tags": [
                    "amigos"
                  ],
                  "situation": "Duas amigas combinam a mudança de uma delas.",
                  "lines": [
                    {
                      "who": "Bruna",
                      "text": "Can you help me move on Saturday?"
                    },
                    {
                      "who": "Lia",
                      "text": "I can't help you on Saturday. I have a shift at the hospital."
                    }
                  ],
                  "question": "O que \"can't help you\" indica na fala de Lia?",
                  "options": [
                    {
                      "text": "Lia não consegue evitar ajudar a Bruna.",
                      "correct": false,
                      "why": "O contexto é de recusa por causa do plantão, não de reação involuntária."
                    },
                    {
                      "text": "Lia não pode ajudar a Bruna no sábado.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Lia reage sem querer à pergunta da Bruna.",
                      "correct": false,
                      "why": "Não há reação emocional na fala dela."
                    },
                    {
                      "text": "Lia está ansiosa para ajudar.",
                      "correct": false,
                      "why": "Ela diz que tem plantão: está recusando."
                    }
                  ],
                  "feedback": "Isso mesmo. Com uma pessoa depois (\"can't help you\"), o verbo help é ajudar alguém. Já \"can't help + -ing\" (can't help laughing) é a reação que escapa.",
                  "skill": "Diferenciar \"can't help + pessoa\" (ajudar) de \"can't help + -ing\" (não conseguir evitar)."
                },
                {
                  "block": "b2",
                  "id": "ch-04",
                  "title": "O CHEIRO DA PADARIA",
                  "level": 2,
                  "tags": [
                    "dia a dia"
                  ],
                  "situation": "Rafa passa todo dia em frente a uma padaria enquanto faz dieta.",
                  "lines": [
                    {
                      "who": "Rafa",
                      "text": "I'm on a diet, but I can't help going in every time I smell the fresh bread."
                    }
                  ],
                  "question": "Qual é a melhor interpretação?",
                  "options": [
                    {
                      "text": "Rafa entra na padaria porque trabalha lá.",
                      "correct": false,
                      "why": "Não há pista de trabalho: ele faz dieta e entra pelo cheiro."
                    },
                    {
                      "text": "Rafa quer evitar a padaria, mas acaba entrando toda vez.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Rafa não pode ajudar na padaria.",
                      "correct": false,
                      "why": "\"Can't help going\" é não conseguir evitar ir; não tem a ver com ajudar alguém."
                    },
                    {
                      "text": "Rafa nunca entra na padaria.",
                      "correct": false,
                      "why": "Ele diz \"every time\": ele entra sempre."
                    }
                  ],
                  "feedback": "Correto! \"I'm on a diet, but...\" cria o contraste: ele sabe que deveria evitar, mas o cheiro vence.",
                  "skill": "Perceber o contraste entre o que a pessoa quer e o que acontece."
                },
                {
                  "block": "b3",
                  "id": "ch-05",
                  "title": "QUAL FRASE MOSTRA UMA REAÇÃO INVOLUNTÁRIA?",
                  "level": 1,
                  "tags": [
                    "amigos"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Em qual alternativa a reação acontece sem a pessoa conseguir evitar?",
                  "options": [
                    {
                      "text": "\"I can't help you with the homework tonight.\"",
                      "correct": false,
                      "why": "Aqui é não poder ajudar alguém com a tarefa."
                    },
                    {
                      "text": "\"I can't help laughing at that video.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I don't want to laugh at that video.\"",
                      "correct": false,
                      "why": "Fala do que a pessoa quer, não de algo que escapa."
                    },
                    {
                      "text": "\"I can stop laughing whenever I want.\"",
                      "correct": false,
                      "why": "Diz que a pessoa controla a reação: o oposto."
                    }
                  ],
                  "feedback": "Muito bem! \"Can't help laughing\" descreve a risada que escapa do controle.",
                  "skill": "Distinguir reação involuntária, recusa de ajuda, desejo e controle."
                },
                {
                  "block": "b3",
                  "id": "ch-06",
                  "title": "PARECIDAS, MAS DIFERENTES",
                  "level": 2,
                  "tags": [
                    "vizinhos"
                  ],
                  "situation": "Ana sabe que os vizinhos dormem, mas ouve a música favorita.",
                  "lines": [
                    {
                      "who": "Ana",
                      "text": "I know the neighbors are sleeping, but I can't help singing along."
                    }
                  ],
                  "question": "Qual frase combina com o que Ana diz?",
                  "options": [
                    {
                      "text": "\"I decided to sing along on purpose.\"",
                      "correct": false,
                      "why": "Ela diz que sabe que não deveria: não foi decisão."
                    },
                    {
                      "text": "\"I can't stop myself from singing along.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I'm not able to help the singer.\"",
                      "correct": false,
                      "why": "Isso é ajudar o cantor; a frase de Ana é sobre a reação dela."
                    },
                    {
                      "text": "\"I'm trying to sing, but I can't.\"",
                      "correct": false,
                      "why": "Fala de não conseguir cantar, o oposto: ela canta sem querer."
                    }
                  ],
                  "feedback": "Correto! \"Can't help singing\" equivale a \"não consigo me impedir de cantar\".",
                  "skill": "Reformular a expressão com outras palavras mantendo o sentido."
                },
                {
                  "block": "b4",
                  "id": "ch-07",
                  "title": "O TRECHO REVELADOR",
                  "level": 2,
                  "tags": [
                    "casa"
                  ],
                  "situation": "Dudu fala do cachorro novo da família.",
                  "lines": [
                    {
                      "who": "Dudu",
                      "text": "Mom said no more treats on the sofa. But when he looks at me like that, I can't help giving him one."
                    }
                  ],
                  "question": "Qual trecho é a pista mais forte de que Dudu não consegue se controlar?",
                  "options": [
                    {
                      "text": "\"Mom said no more treats on the sofa.\"",
                      "correct": false,
                      "why": "É a regra; mostra o contraste, mas não é a reação em si."
                    },
                    {
                      "text": "\"I can't help giving him one.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"on the sofa\"",
                      "correct": false,
                      "why": "É só o lugar."
                    },
                    {
                      "text": "\"when he looks at me like that\"",
                      "correct": false,
                      "why": "É o gatilho; a pista direta da falta de controle é a expressão."
                    }
                  ],
                  "feedback": "Isso mesmo! A expressão está em \"I can't help giving him one\". O gatilho (o olhar do cachorro) explica o porquê.",
                  "skill": "Localizar evidências textuais que sustentam uma interpretação."
                },
                {
                  "block": "b4",
                  "id": "ch-08",
                  "title": "A PISTA ESTÁ NO DIÁLOGO",
                  "level": 2,
                  "tags": [
                    "amigos"
                  ],
                  "situation": "Nina e Pedro estão numa sala quando alguém cai da cadeira.",
                  "lines": [
                    {
                      "who": "Nina",
                      "text": "Why are you laughing? Tom just fell off his chair!"
                    },
                    {
                      "who": "Pedro",
                      "text": "I know, I'm sorry! I can't help it. It's just so funny."
                    }
                  ],
                  "question": "Qual informação mostra que Pedro não está rindo de propósito?",
                  "options": [
                    {
                      "text": "Ele diz que Tom caiu da cadeira.",
                      "correct": false,
                      "why": "Quem diz isso é a Nina."
                    },
                    {
                      "text": "Ele pede desculpa e diz \"I can't help it\".",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele diz que Tom já está bem.",
                      "correct": false,
                      "why": "Essa informação não aparece no diálogo."
                    },
                    {
                      "text": "Ele conta que vai ajudar Tom.",
                      "correct": false,
                      "why": "Ele não fala de ajudar Tom."
                    }
                  ],
                  "feedback": "Correto! O pedido de desculpa mostra que Pedro sabe que não deveria rir. \"I can't help it\" quer dizer que a reação escapa.",
                  "skill": "Relacionar uma fala à informação anterior ou posterior no diálogo."
                },
                {
                  "block": "b5",
                  "id": "ch-09",
                  "title": "UMA MENSAGEM",
                  "level": 2,
                  "tags": [
                    "casamento"
                  ],
                  "situation": "Uma mensagem sobre o vídeo de um casamento.",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Hi, Lu! I watched the wedding video last night. When the groom saw his bride walking in, he started to cry. I tried to stay calm, but I couldn't help crying too. My sister laughed at me, and then she couldn't help crying either!"
                    }
                  ],
                  "question": "Qual resumo representa melhor a mensagem?",
                  "options": [
                    {
                      "text": "A pessoa e a irmã se emocionaram com o vídeo e choraram sem conseguir evitar.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "A pessoa não gostou do casamento.",
                      "correct": false,
                      "why": "O texto fala de emoção, não de desgosto."
                    },
                    {
                      "text": "A pessoa não pôde ajudar no casamento.",
                      "correct": false,
                      "why": "\"Couldn't help crying\" é não conseguir evitar chorar, não ajudar em algo."
                    },
                    {
                      "text": "A pessoa decidiu não chorar e conseguiu.",
                      "correct": false,
                      "why": "Ela tentou ficar calma, mas chorou."
                    }
                  ],
                  "feedback": "Excelente! \"I tried to stay calm, but I couldn't help crying\" e \"she couldn't help crying either\" mostram a emoção que escapa duas vezes.",
                  "skill": "Interpretar uma mensagem completa, reunindo diferentes pistas."
                },
                {
                  "block": "b5",
                  "id": "ch-10",
                  "title": "INTERPRETE SEM A EXPRESSÃO",
                  "level": 3,
                  "tags": [
                    "casa"
                  ],
                  "situation": "Uma pessoa conta como reage quando chega em casa:",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "I'm supposed to be strict and ignore him when I get home. But he runs to the door, wags his tail, and, well, I just smile and pick him up every single time."
                    }
                  ],
                  "question": "Mesmo sem usar \"can't help\", qual atitude a pessoa demonstra?",
                  "options": [
                    {
                      "text": "Age por impulso, contra o que sabe que deveria fazer.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Segue o plano com disciplina.",
                      "correct": false,
                      "why": "Ela diz \"I'm supposed to\", mas faz o contrário."
                    },
                    {
                      "text": "Não gosta do cachorro.",
                      "correct": false,
                      "why": "Ela sorri e pega o cachorro no colo."
                    },
                    {
                      "text": "Decidiu mudar a regra com calma.",
                      "correct": false,
                      "why": "Não há decisão: ela cede \"every single time\"."
                    }
                  ],
                  "feedback": "Correto! O contraste entre \"I'm supposed to\" e \"I just smile and pick him up\" mostra o mesmo sentido de \"can't help smiling\" sem usar a expressão.",
                  "skill": "Transferir a compreensão do significado para uma situação em que a expressão-alvo não aparece."
                },
                {
                  "block": "b1",
                  "id": "ch-11",
                  "title": "A FESTA-SURPRESA",
                  "level": 1,
                  "tags": [
                    "festa"
                  ],
                  "situation": "Paula conta como reagiu à festa-surpresa.",
                  "lines": [
                    {
                      "who": "Paula",
                      "text": "When everyone shouted \"Surprise!\", I couldn't help screaming. I almost dropped the cake!"
                    }
                  ],
                  "question": "O que Paula expressa?",
                  "options": [
                    {
                      "text": "Ela gritou por reflexo, sem conseguir evitar.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ela gritou de propósito para chamar atenção.",
                      "correct": false,
                      "why": "Nada indica propósito: foi reação ao susto."
                    },
                    {
                      "text": "Ela pediu que a ajudassem a gritar.",
                      "correct": false,
                      "why": "\"Couldn't help screaming\" não é pedir ajuda; é não conseguir evitar."
                    },
                    {
                      "text": "Ela não reagiu.",
                      "correct": false,
                      "why": "Ela diz que gritou."
                    }
                  ],
                  "feedback": "Muito bem! \"Couldn't help + -ing\" descreve uma reação que escapa sem controle.",
                  "skill": "Reconhecer reação involuntária."
                },
                {
                  "block": "b1",
                  "id": "ch-12",
                  "title": "A MÚSICA NO RÁDIO",
                  "level": 1,
                  "tags": [
                    "música"
                  ],
                  "situation": "Teo está dirigindo com um amigo.",
                  "lines": [
                    {
                      "who": "Teo",
                      "text": "Sorry, every time this song comes on, I can't help dancing in my seat."
                    }
                  ],
                  "question": "Qual é a melhor interpretação?",
                  "options": [
                    {
                      "text": "A música o faz dançar sem que ele consiga se controlar.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele não pode ajudar o amigo a dançar.",
                      "correct": false,
                      "why": "\"Can't help dancing\" não é sobre ajudar alguém."
                    },
                    {
                      "text": "Ele decidiu dançar para treinar.",
                      "correct": false,
                      "why": "Não há ideia de treino: é impulso."
                    },
                    {
                      "text": "Ele odeia dançar.",
                      "correct": false,
                      "why": "A reação mostra o contrário."
                    }
                  ],
                  "feedback": "Muito bem! \"Can't help dancing\" mostra um impulso que o corpo segue sozinho.",
                  "skill": "Reconhecer reação involuntária."
                },
                {
                  "block": "b1",
                  "id": "ch-13",
                  "title": "O BEBÊ DA VIZINHA",
                  "level": 1,
                  "tags": [
                    "família"
                  ],
                  "situation": "Lia e a mãe olham o bebê da vizinha.",
                  "lines": [
                    {
                      "who": "Lia",
                      "text": "Look at those little hands! I can't help smiling at him."
                    }
                  ],
                  "question": "O que Lia expressa?",
                  "options": [
                    {
                      "text": "O sorriso vem sem que ela consiga evitar.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ela não consegue ajudar o bebê.",
                      "correct": false,
                      "why": "Aqui o verbo depois de \"help\" é -ing: não é ajudar alguém."
                    },
                    {
                      "text": "Ela está forçando um sorriso educado.",
                      "correct": false,
                      "why": "\"Can't help\" indica o involuntário, o oposto de forçar."
                    },
                    {
                      "text": "Ela está proibida de sorrir.",
                      "correct": false,
                      "why": "Não há proibição no texto."
                    }
                  ],
                  "feedback": "Muito bem! O sorriso é espontâneo: ela não consegue evitá-lo.",
                  "skill": "Reconhecer reação involuntária."
                },
                {
                  "block": "b2",
                  "id": "ch-14",
                  "title": "RIR DO DESENHO",
                  "level": 2,
                  "tags": [
                    "amigos"
                  ],
                  "situation": "Dois amigos olham um desenho.",
                  "lines": [
                    {
                      "who": "Nora",
                      "text": "Why are you laughing at my drawing?"
                    },
                    {
                      "who": "Sam",
                      "text": "I'm sorry! I can't help laughing. Your cat looks like a potato."
                    }
                  ],
                  "question": "O que \"can't help laughing\" indica?",
                  "options": [
                    {
                      "text": "Sam ri sem conseguir se controlar.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Sam não pode ajudar Nora a rir.",
                      "correct": false,
                      "why": "O verbo depois de \"help\" está em -ing: é reação, não ajuda."
                    },
                    {
                      "text": "Sam ri porque Nora pediu.",
                      "correct": false,
                      "why": "Nora pergunta por que ele ri; ela não pediu."
                    },
                    {
                      "text": "Sam nunca ri.",
                      "correct": false,
                      "why": "Ele está rindo agora."
                    }
                  ],
                  "feedback": "Correto! A risada escapou, e ele pede desculpas por isso.",
                  "skill": "Diferenciar reação involuntária de ajuda."
                },
                {
                  "block": "b2",
                  "id": "ch-15",
                  "title": "O BOLO SUMIU",
                  "level": 2,
                  "tags": [
                    "casa"
                  ],
                  "situation": "Ana descobre que o bolo acabou.",
                  "lines": [
                    {
                      "who": "Ana",
                      "text": "Did you eat the whole cake?"
                    },
                    {
                      "who": "Caio",
                      "text": "Yes... I couldn't help it. It smelled so good."
                    }
                  ],
                  "question": "O que \"I couldn't help it\" mostra?",
                  "options": [
                    {
                      "text": "Ele comeu sem conseguir resistir e se desculpa.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele não quis ajudar a comer o bolo.",
                      "correct": false,
                      "why": "\"Couldn't help it\" é não ter conseguido evitar."
                    },
                    {
                      "text": "Ele planejou comer tudo.",
                      "correct": false,
                      "why": "Ele diz que não conseguiu evitar, ou seja, não foi planejado."
                    },
                    {
                      "text": "Ele não comeu o bolo.",
                      "correct": false,
                      "why": "Ele confirma que comeu."
                    }
                  ],
                  "feedback": "Muito bem! \"I couldn't help it\" é a forma curta de dizer que não deu para evitar.",
                  "skill": "Entender a forma curta \"can't help it\"."
                },
                {
                  "block": "b2",
                  "id": "ch-16",
                  "title": "AS MEIAS DIFERENTES",
                  "level": 2,
                  "tags": [
                    "casa"
                  ],
                  "situation": "Mia nota um detalhe no amigo.",
                  "lines": [
                    {
                      "who": "Mia",
                      "text": "I can't help but notice you're wearing two different socks."
                    },
                    {
                      "who": "Zé",
                      "text": "Oh no! I got dressed in the dark."
                    }
                  ],
                  "question": "O que \"I can't help but notice\" indica?",
                  "options": [
                    {
                      "text": "Mia não conseguiu deixar de notar; foi natural.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Mia quer ajudar a escolher meias.",
                      "correct": false,
                      "why": "\"Can't help but + verbo\" é outra forma de dizer que não deu para evitar."
                    },
                    {
                      "text": "Mia não notou nada.",
                      "correct": false,
                      "why": "Ela notou e comentou."
                    },
                    {
                      "text": "Mia está proibida de notar.",
                      "correct": false,
                      "why": "Não há proibição."
                    }
                  ],
                  "feedback": "Muito bem! \"Can't help but + verbo\" tem o mesmo sentido de \"can't help + -ing\".",
                  "skill": "Reconhecer uma variação da expressão."
                },
                {
                  "block": "b3",
                  "id": "ch-17",
                  "title": "REAÇÃO INVOLUNTÁRIA?",
                  "level": 1,
                  "tags": [
                    "dia a dia"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Qual frase mostra uma reação que a pessoa não consegue evitar?",
                  "options": [
                    {
                      "text": "\"I can't help yawning when I see someone else yawn.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I decided to yawn so he would leave.\"",
                      "correct": false,
                      "why": "É escolha, não reação."
                    },
                    {
                      "text": "\"I can't help you with the yawning exercise.\"",
                      "correct": false,
                      "why": "Aqui \"help you\" é ajudar alguém."
                    },
                    {
                      "text": "\"I never yawn in meetings.\"",
                      "correct": false,
                      "why": "Nega o bocejo."
                    }
                  ],
                  "feedback": "Muito bem! \"Can't help yawning\" descreve o bocejo que escapa.",
                  "skill": "Distinguir reação involuntária de escolha e de ajuda."
                },
                {
                  "block": "b3",
                  "id": "ch-18",
                  "title": "CAN'T HELP X CAN'T STOP",
                  "level": 3,
                  "tags": [
                    "comida"
                  ],
                  "situation": "Rui fala sobre chocolate.",
                  "lines": [
                    {
                      "who": "Rui",
                      "text": "I can't help eating chocolate when I see it. Once I start, I can't stop eating it."
                    }
                  ],
                  "question": "Qual a diferença entre \"can't help\" e \"can't stop\" aqui?",
                  "options": [
                    {
                      "text": "\"Can't help\" é o impulso de começar; \"can't stop\" é não conseguir parar depois de começar.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Os dois significam exatamente o mesmo.",
                      "correct": false,
                      "why": "Parecidos, mas um fala do impulso inicial e o outro de continuar."
                    },
                    {
                      "text": "\"Can't stop\" é sobre ajudar alguém.",
                      "correct": false,
                      "why": "Não: é sobre continuar fazendo algo."
                    },
                    {
                      "text": "\"Can't help\" fala do passado.",
                      "correct": false,
                      "why": "Aqui os dois estão no presente."
                    }
                  ],
                  "feedback": "Muito bem! A nuance: começar sem conseguir evitar x continuar sem conseguir parar.",
                  "skill": "Diferenciar expressões parecidas."
                },
                {
                  "block": "b3",
                  "id": "ch-19",
                  "title": "NEGAÇÃO ENGANOSA",
                  "level": 2,
                  "tags": [
                    "dia a dia"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Em qual frase a pessoa NÃO fala de uma reação involuntária?",
                  "options": [
                    {
                      "text": "\"I can't help my sister with her math homework tonight.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I can't help crying at sad movies.\"",
                      "correct": false,
                      "why": "É reação involuntária."
                    },
                    {
                      "text": "\"She can't help yawning in class.\"",
                      "correct": false,
                      "why": "É reação involuntária."
                    },
                    {
                      "text": "\"We can't help laughing at his jokes.\"",
                      "correct": false,
                      "why": "É reação involuntária."
                    }
                  ],
                  "feedback": "Muito bem! Quando depois de \"help\" vem uma pessoa, o sentido é ajudar, não evitar.",
                  "skill": "Distinguir os dois sentidos de can't help."
                },
                {
                  "block": "b4",
                  "id": "ch-20",
                  "title": "A PADARIA, DE NOVO",
                  "level": 2,
                  "tags": [
                    "comida"
                  ],
                  "situation": "Vi fala da dieta.",
                  "lines": [
                    {
                      "who": "Vi",
                      "text": "I'm on a strict diet, so I don't keep sweets at home. But yesterday I walked past the bakery and I couldn't help buying two donuts."
                    }
                  ],
                  "question": "Qual trecho cria o contraste que mostra a falta de controle?",
                  "options": [
                    {
                      "text": "\"I'm on a strict diet\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I walked past the bakery\"",
                      "correct": false,
                      "why": "Explica como aconteceu, mas o contraste está na dieta."
                    },
                    {
                      "text": "\"two donuts\"",
                      "correct": false,
                      "why": "Só diz a quantidade."
                    },
                    {
                      "text": "\"yesterday\"",
                      "correct": false,
                      "why": "Só informa quando."
                    }
                  ],
                  "feedback": "Muito bem! A dieta rígida contra os donuts mostra que ela agiu contra a própria vontade.",
                  "skill": "Achar o contraste que revela o involuntário."
                },
                {
                  "block": "b4",
                  "id": "ch-21",
                  "title": "CHORAR POR UM DESENHO",
                  "level": 2,
                  "tags": [
                    "cinema"
                  ],
                  "situation": "Dois amigos saem do cinema.",
                  "lines": [
                    {
                      "who": "Gui",
                      "text": "Why did you cry at the end? It was just a cartoon!"
                    },
                    {
                      "who": "Lu",
                      "text": "I know, I know. The dog waited for him for years. I couldn't help it."
                    }
                  ],
                  "question": "Qual informação explica por que Lu não conseguiu evitar chorar?",
                  "options": [
                    {
                      "text": "O cachorro esperou por ele durante anos.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Era um desenho animado.",
                      "correct": false,
                      "why": "Gui usa isso para estranhar o choro; não é a causa."
                    },
                    {
                      "text": "Gui fez uma pergunta.",
                      "correct": false,
                      "why": "É só a pergunta."
                    },
                    {
                      "text": "O filme acabou.",
                      "correct": false,
                      "why": "Só informa o momento."
                    }
                  ],
                  "feedback": "Muito bem! A causa emocional está na história do cachorro.",
                  "skill": "Achar a causa da reação."
                },
                {
                  "block": "b4",
                  "id": "ch-22",
                  "title": "O BILHETE DO PROFESSOR",
                  "level": 3,
                  "tags": [
                    "escola"
                  ],
                  "situation": "Um professor escreve aos pais de um aluno.",
                  "lines": [
                    {
                      "who": "Professor",
                      "text": "Dear parents, Tomás is a bright student, but he talks all the time. I ask him to be quiet, and he agrees, but a minute later he can't help whispering to his neighbor again."
                    }
                  ],
                  "question": "Qual trecho é a pista mais forte de que ele não faz isso de propósito?",
                  "options": [
                    {
                      "text": "\"he agrees, but a minute later\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"he talks all the time\"",
                      "correct": false,
                      "why": "Descreve o hábito, mas não mostra que é involuntário."
                    },
                    {
                      "text": "\"Tomás is a bright student\"",
                      "correct": false,
                      "why": "É um elogio, não uma pista."
                    },
                    {
                      "text": "\"Dear parents\"",
                      "correct": false,
                      "why": "É só o cumprimento."
                    }
                  ],
                  "feedback": "Muito bem! Ele concorda em ficar quieto e logo volta a cochichar: a falta de controle fica clara.",
                  "skill": "Inferir o involuntário pelo comportamento."
                },
                {
                  "block": "b5",
                  "id": "ch-23",
                  "title": "O SHOW",
                  "level": 2,
                  "tags": [
                    "música"
                  ],
                  "situation": "Uma mensagem sobre um show.",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Hi, Bia! Remember the concert? When the band played our old favorite, I couldn't help singing at the top of my lungs. The guy next to me gave me a look, but my friends couldn't help joining in. We probably ruined his night!"
                    }
                  ],
                  "question": "Qual resumo representa melhor a mensagem?",
                  "options": [
                    {
                      "text": "A pessoa cantou sem conseguir se segurar, e os amigos também entraram na cantoria.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "A pessoa foi proibida de cantar.",
                      "correct": false,
                      "why": "Ninguém a proibiu: só um vizinho olhou torto."
                    },
                    {
                      "text": "A pessoa não pôde ajudar os amigos a cantar.",
                      "correct": false,
                      "why": "O verbo depois de \"help\" é -ing: reação, não ajuda."
                    },
                    {
                      "text": "A pessoa ficou em silêncio o show inteiro.",
                      "correct": false,
                      "why": "Ela diz que cantou."
                    }
                  ],
                  "feedback": "Muito bem! Duas vezes \"couldn't help\": a pessoa e os amigos cantaram por impulso.",
                  "skill": "Interpretar uma mensagem com a expressão repetida."
                },
                {
                  "block": "b5",
                  "id": "ch-24",
                  "title": "SEM A EXPRESSÃO: A NOITE DO CELULAR",
                  "level": 3,
                  "tags": [
                    "rotina"
                  ],
                  "situation": "Uma pessoa conta sobre as noites dela:",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "I tell myself every night I'll go to bed early. Then I open my phone \"just to check one thing\", and suddenly it's 2 a.m. and I'm watching videos of ducks."
                    }
                  ],
                  "question": "Mesmo sem usar \"can't help\", qual atitude a pessoa demonstra?",
                  "options": [
                    {
                      "text": "Faz o que não pretendia, sem conseguir se controlar.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Dorme cedo todos os dias.",
                      "correct": false,
                      "why": "Ela diz que promete dormir cedo, mas não consegue."
                    },
                    {
                      "text": "Planeja ficar acordada até tarde.",
                      "correct": false,
                      "why": "O plano dela era dormir cedo."
                    },
                    {
                      "text": "Não tem celular.",
                      "correct": false,
                      "why": "O celular é o centro da história."
                    }
                  ],
                  "feedback": "Muito bem! O texto mostra o ciclo de intenção e impulso que \"can't help\" descreve.",
                  "skill": "Inferir a ideia sem a expressão."
                },
                {
                  "block": "b5",
                  "id": "ch-25",
                  "title": "DOIS SENTIDOS NA MESMA CONVERSA",
                  "level": 3,
                  "tags": [
                    "casa"
                  ],
                  "situation": "Uma conversa entre irmãos.",
                  "lines": [
                    {
                      "who": "Jo",
                      "text": "Mom asked me to help Grandpa with his phone, but I can't help you two at the same time."
                    },
                    {
                      "who": "Ben",
                      "text": "Fine, help him first. I can wait."
                    },
                    {
                      "who": "Jo",
                      "text": "Thanks. Honestly, I can't help laughing every time he says \"the internet is broken\" when the Wi-Fi is off."
                    }
                  ],
                  "question": "Qual resumo representa melhor a conversa?",
                  "options": [
                    {
                      "text": "Jo não pode ajudar os dois ao mesmo tempo e ri, sem conseguir evitar, das frases do avô.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Jo não consegue evitar ajudar os dois.",
                      "correct": false,
                      "why": "\"Can't help you two\" é não poder ajudar, porque depois de help vêm as pessoas."
                    },
                    {
                      "text": "Jo nunca ri do avô.",
                      "correct": false,
                      "why": "Ele admite que ri toda vez."
                    },
                    {
                      "text": "Ben se recusa a esperar.",
                      "correct": false,
                      "why": "Ben diz que pode esperar."
                    }
                  ],
                  "feedback": "Muito bem! Na mesma conversa a expressão aparece com dois sentidos: \"can't help you\" (ajudar) e \"can't help laughing\" (evitar).",
                  "skill": "Distinguir os dois sentidos na mesma conversa."
                }
              ],
              "drawPerBlock": 2
            },
            {
              "type": "sentence",
              "tag": "🧩 FASE 5: CONSTRUA A FRASE",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Monte a frase tocando nas peças. Atenção: há peças a mais, nem todas entram. O objetivo não é só acertar a ordem, é entender por que cada peça fica no lugar dela.",
              "question": "Construa a frase: “Não consigo evitar rir.”",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "thinkQs": [
                "Quem reage? Que peça abre a frase?",
                "“Can't” é verbo auxiliar: onde ele entra e ele recebe -s?",
                "Que duas peças formam o bloco da expressão?",
                "Depois de “can't help” entra “laughing” ou “laugh”? E o que muda se aparecer “you”?"
              ],
              "targetBlocks": [
                "I",
                "can't",
                "help",
                "laughing"
              ],
              "availableBlocks": [
                "I",
                "can't",
                "help",
                "laughing",
                "laugh",
                "you"
              ],
              "pieceNotes": {
                "laugh": "<strong>laugh</strong> não entra: depois de can't help o verbo vai para -ing (laughing).",
                "you": "<strong>you</strong> muda o sentido: “can't help you” é “não posso te ajudar”. Aqui a ideia é a reação que escapa, então não há pessoa depois de help."
              },
              "explain": [
                {
                  "pieces": "I",
                  "why": "O sujeito abre a frase: quem não consegue se segurar."
                },
                {
                  "pieces": "can't",
                  "why": "É um auxiliar (modal) negativo. Vem logo depois do sujeito e nunca recebe -s."
                },
                {
                  "pieces": "help",
                  "why": "Cola em “can't”: o bloco é can't help. Aqui help não é ajudar, é evitar."
                },
                {
                  "pieces": "laughing",
                  "why": "Depois de can't help vem o verbo em -ing: é a reação que escapa."
                }
              ],
              "feedback": {
                "anchor": "Montagem: <strong>I can't help laughing</strong>. O bloco <b>can't help</b> pede um verbo em -ing logo depois.",
                "usageDetail": "Estrutura: <b>sujeito + can't/couldn't + help + verbo com -ing</b>. Sem pessoa depois de help: com uma pessoa (can't help <b>you</b>), o sentido vira \"não posso te ajudar\"."
              }
            },
            {
              "type": "choice",
              "tag": "💬 FASE 6: COMPLETE A CONVERSA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Bia",
              "chatMessage": "Your cat just fell off the sofa. Again. 😂<br><b>Você:</b> I know, [ ... ]",
              "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
              "question": "Qual resposta completa a conversa do jeito mais natural?",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "options": [
                {
                  "text": "I can't help laughing.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Não consigo evitar rir."
                },
                {
                  "text": "I can't help to laugh.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Faltou o -ing.",
                  "diffReason": "<strong>FALTOU O -ING.</strong> O verbo depois de \"can't help\" leva -ing.",
                  "errType": "regencia"
                },
                {
                  "text": "I can't help you laughing.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Não posso te ajudar rindo.",
                  "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Com \"you\", \"help\" vira ajudar: a frase muda de sentido.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "A cena é de graça involuntária: <strong>I can't help laughing</strong>.",
                "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: é uma reação que escapa do controle."
              }
            },
            {
              "type": "choice",
              "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
              "isResponseBuilder": true,
              "showThoughtBubble": true,
              "thoughtText": "Every time I see old photos, I get emotional.",
              "context": "Uma amiga te mostra fotos antigas da faculdade. Você sente um nó na garganta, sem conseguir evitar — é automático toda vez que vê fotos assim.",
              "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
              "formula": "can't help + V-ing",
              "options": [
                {
                  "text": "I can't help getting emotional when I see old photos.",
                  "correct": true,
                  "ptMeaning": "Não consigo evitar ficar emotivo(a) quando vejo fotos antigas."
                },
                {
                  "text": "I can't help to get emotional when I see old photos.",
                  "correct": false,
                  "diffReason": "O erro do \"to\" sob pressão de tempo é o mais comum — respire e lembre: sempre V-ing."
                },
                {
                  "text": "I don't can help getting emotional when I see old photos.",
                  "correct": false,
                  "diffReason": "\"Can't\" já é a forma negativa completa — nunca se usa \"don't can\". A negação de \"can\" é sempre \"can't\"/\"cannot\", nunca com \"do-support\"."
                }
              ],
              "feedback": {
                "anchor": "Sob pressão de tempo, o erro mais comum é inserir \"to\". Reforce: NUNCA \"to\" depois de can't help — sempre V-ing."
              }
            },
            {
              "type": "rephrase",
              "tag": "🔁 FASE 8: MESMA IDEIA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Não basta a frase estar correta: ela precisa continuar dizendo o que se queria dizer. São 5 desafios, um de cada tipo. Atenção: algumas respostas são parecidas, mas só uma é exata.",
              "question": "Preserve a ideia.",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "passRate": 0.7,
              "modes": {
                "reformule": {
                  "title": "Reformule sem mudar",
                  "icon": "🔁",
                  "prompt": "Qual alternativa preserva a ideia original?",
                  "goal": "Escolher uma frase equivalente em significado."
                },
                "corrija": {
                  "title": "Corrija sem alterar a intenção",
                  "icon": "🛠️",
                  "prompt": "Qual versão corrige o erro e continua dizendo o que a pessoa quis dizer?",
                  "goal": "Reparar a gramática mantendo a intenção."
                },
                "intrusa": {
                  "title": "Encontre a intrusa",
                  "icon": "🕵️",
                  "prompt": "Três frases dizem a mesma coisa. Qual delas muda o sentido?",
                  "goal": "Identificar a opção que muda sutilmente o significado."
                },
                "duas": {
                  "title": "Duas formas, mesma ideia",
                  "icon": "↔️",
                  "prompt": "Qual frase comunica a mesma ideia de outro jeito?",
                  "goal": "Reconhecer formas diferentes que comunicam uma ideia semelhante."
                },
                "contexto": {
                  "title": "Preservação contextual",
                  "icon": "🎭",
                  "prompt": "Qual reescrita mantém a intenção e se encaixa no tom pedido?",
                  "goal": "Reescrever uma fala sem perder o tom nem a intenção."
                }
              },
              "rounds": [
                {
                  "mode": "reformule",
                  "originalMeaning": "Não consigo evitar rir.",
                  "originalSentence": "I can't help laughing.",
                  "acceptedAnswers": [
                    "I can't stop myself from laughing.",
                    "I can't keep from laughing.",
                    "I can't hold back my laughter."
                  ],
                  "options": [
                    {
                      "text": "I can't stop myself from laughing.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I can't stop laughing.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: “can't stop” fala de não conseguir parar de rir, enquanto “can't help” é o impulso que escapa. A nuance muda."
                    },
                    {
                      "text": "I can't help you with that.",
                      "fit": "",
                      "correct": false,
                      "why": "Aqui “help” vira ajudar alguém: o sentido muda por completo."
                    },
                    {
                      "text": "I don't laugh at all.",
                      "fit": "",
                      "correct": false,
                      "why": "Nega a risada; a frase original diz que ela escapa."
                    }
                  ],
                  "note": "O que importa é a reação involuntária.",
                  "skill": "Separar equivalência exata de aproximada."
                },
                {
                  "mode": "reformule",
                  "originalMeaning": "Ela não conseguiu evitar chorar.",
                  "originalSentence": "She couldn't help crying.",
                  "acceptedAnswers": [
                    "She couldn't keep herself from crying.",
                    "She couldn't hold back her tears."
                  ],
                  "options": [
                    {
                      "text": "She couldn't keep herself from crying.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "She couldn't stop crying.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: fala de continuar chorando, não de não conseguir se segurar."
                    },
                    {
                      "text": "She cried because she wanted to.",
                      "fit": "",
                      "correct": false,
                      "why": "Inverte a ideia: aqui foi escolha, não impulso."
                    },
                    {
                      "text": "She never cries.",
                      "fit": "",
                      "correct": false,
                      "why": "Contradiz a cena."
                    }
                  ],
                  "note": "Mesma ideia: foi mais forte do que ela.",
                  "skill": "Separar equivalência exata de aproximada."
                },
                {
                  "mode": "reformule",
                  "originalMeaning": "Não consigo evitar me preocupar.",
                  "originalSentence": "I can't help worrying.",
                  "acceptedAnswers": [
                    "I can't stop myself from worrying.",
                    "I can't keep from worrying."
                  ],
                  "options": [
                    {
                      "text": "I can't stop myself from worrying.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I worry all the time.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: fala de frequência, mas não diz que não há controle sobre isso."
                    },
                    {
                      "text": "I'm not worried at all.",
                      "fit": "",
                      "correct": false,
                      "why": "Nega a preocupação."
                    },
                    {
                      "text": "I decided to worry.",
                      "fit": "",
                      "correct": false,
                      "why": "Inverte a ideia: é escolha, não impulso."
                    }
                  ],
                  "note": "A chave é a falta de controle.",
                  "skill": "Separar equivalência exata de aproximada."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Não consigo evitar sorrir.",
                  "originalSentence": "I can't help to smile.",
                  "acceptedAnswers": [
                    "I can't help smiling.",
                    "I can't help but smile."
                  ],
                  "options": [
                    {
                      "text": "I can't help smiling.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I can't stop smiling.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: gramática certa, mas o sentido muda de impulso para continuar sorrindo."
                    },
                    {
                      "text": "I couldn't help smiling.",
                      "fit": "",
                      "correct": false,
                      "why": "Corrige a forma, mas passa para o passado."
                    },
                    {
                      "text": "I can't help you smile.",
                      "fit": "",
                      "correct": false,
                      "why": "Com uma pessoa depois de help, vira “não posso te ajudar a sorrir”."
                    }
                  ],
                  "note": "Depois de can't help vem -ing, sem “to”.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Ele não conseguiu evitar encarar.",
                  "originalSentence": "He couldn't helped staring.",
                  "acceptedAnswers": [
                    "He couldn't help staring.",
                    "He couldn't help but stare."
                  ],
                  "options": [
                    {
                      "text": "He couldn't help staring.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "He couldn't stop staring.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: gramática certa, mas muda a nuance para continuar encarando."
                    },
                    {
                      "text": "He can't help staring.",
                      "fit": "",
                      "correct": false,
                      "why": "Troca o passado pelo presente."
                    },
                    {
                      "text": "He couldn't help to stare.",
                      "fit": "",
                      "correct": false,
                      "why": "Continua errada: depois de help vem -ing."
                    }
                  ],
                  "note": "Depois de um modal (couldn't), o verbo fica na forma base: help.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Nós não conseguimos evitar comentar.",
                  "originalSentence": "We can't help comment.",
                  "acceptedAnswers": [
                    "We can't help commenting.",
                    "We can't help but comment."
                  ],
                  "options": [
                    {
                      "text": "We can't help commenting.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We can't stop commenting.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: gramática certa, mas a nuance muda."
                    },
                    {
                      "text": "We can't help you comment.",
                      "fit": "",
                      "correct": false,
                      "why": "Com uma pessoa depois de help, vira “não podemos te ajudar a comentar”."
                    },
                    {
                      "text": "We don't help commenting.",
                      "fit": "",
                      "correct": false,
                      "why": "Troca o sentido e a forma continua errada."
                    }
                  ],
                  "note": "O verbo depois de can't help precisa de -ing.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Não conseguir evitar rir.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "I can't help laughing.",
                    "I can't stop myself from laughing.",
                    "I can't keep from laughing."
                  ],
                  "options": [
                    {
                      "text": "I don't mind laughing.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: “não me importo” é sobre aceitar, não sobre não conseguir evitar."
                    },
                    {
                      "text": "I can't help laughing.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I can't stop myself from laughing.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I can't keep from laughing.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "Aceitar rir não é o mesmo que não conseguir evitar.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Reação involuntária ao filme.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "I couldn't help crying at the movie.",
                    "I couldn't stop myself from crying at the movie.",
                    "I couldn't hold back my tears at the movie."
                  ],
                  "options": [
                    {
                      "text": "I felt like crying at the movie.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: “felt like” é vontade; não garante que chorou."
                    },
                    {
                      "text": "I couldn't help crying at the movie.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I couldn't stop myself from crying at the movie.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I couldn't hold back my tears at the movie.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "Vontade de chorar e chorar sem controle são coisas diferentes.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Não conseguir deixar de comentar.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "He can't help commenting.",
                    "He can't keep himself from commenting.",
                    "He can't resist commenting."
                  ],
                  "options": [
                    {
                      "text": "He can't help us comment.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: com “us” depois de help, vira “ele não pode nos ajudar a comentar”."
                    },
                    {
                      "text": "He can't help commenting.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "He can't keep himself from commenting.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "He can't resist commenting.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "Uma pessoa depois de help muda o sentido do verbo.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Eu sorrio sem querer quando a vejo.",
                  "originalSentence": "I can't help smiling when I see her.",
                  "acceptedAnswers": [
                    "I smile automatically whenever I see her.",
                    "I always end up smiling when I see her."
                  ],
                  "options": [
                    {
                      "text": "I smile automatically whenever I see her.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I like smiling when I see her.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: mostra que sorrir é bom, mas não que é involuntário."
                    },
                    {
                      "text": "I can't help her when I see her.",
                      "fit": "",
                      "correct": false,
                      "why": "Troca o sentido: agora é ajudar."
                    },
                    {
                      "text": "I don't smile when I see her.",
                      "fit": "",
                      "correct": false,
                      "why": "Nega a reação."
                    }
                  ],
                  "note": "A ideia central é a reação sem controle.",
                  "skill": "Reconhecer a mesma ideia em outra forma."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Ela interrompeu porque não se segurou.",
                  "originalSentence": "She couldn't help interrupting.",
                  "acceptedAnswers": [
                    "She just had to interrupt.",
                    "She couldn't resist interrupting."
                  ],
                  "options": [
                    {
                      "text": "She just had to interrupt.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "She wanted to interrupt.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: tem vontade, mas não a força de quem não consegue se segurar."
                    },
                    {
                      "text": "She wasn't allowed to interrupt.",
                      "fit": "",
                      "correct": false,
                      "why": "Fala de permissão, não de impulso."
                    },
                    {
                      "text": "She couldn't help me interrupt.",
                      "fit": "",
                      "correct": false,
                      "why": "Com “me” depois de help, vira ajudar alguém."
                    }
                  ],
                  "note": "“Just had to” traduz a necessidade de agir.",
                  "skill": "Reconhecer a mesma ideia em outra forma."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Ficamos nervosos e não controlamos isso.",
                  "originalSentence": "We can't help feeling nervous.",
                  "acceptedAnswers": [
                    "We feel nervous and can't control it.",
                    "We just can't stop ourselves from feeling nervous."
                  ],
                  "options": [
                    {
                      "text": "We feel nervous and can't control it.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We often feel nervous.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: fala de frequência; perde a ideia de falta de controle."
                    },
                    {
                      "text": "We can help with feeling nervous.",
                      "fit": "",
                      "correct": false,
                      "why": "Troca o sentido: agora é poder ajudar."
                    },
                    {
                      "text": "We refuse to feel nervous.",
                      "fit": "",
                      "correct": false,
                      "why": "Inverte a ideia."
                    }
                  ],
                  "note": "O foco é a falta de controle.",
                  "skill": "Reconhecer a mesma ideia em outra forma."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Pedir desculpa por rir, sem soar debochado.",
                  "originalSentence": "Sorry, I laughed at your idea.",
                  "acceptedAnswers": [
                    "Sorry, I couldn't help laughing. It wasn't personal.",
                    "Sorry, I just couldn't help myself."
                  ],
                  "options": [
                    {
                      "text": "Sorry, I couldn't help laughing. It wasn't personal.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Sorry, I think your idea was funny.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: explica a risada, mas soa debochado."
                    },
                    {
                      "text": "I laughed because I wanted to.",
                      "fit": "",
                      "correct": false,
                      "why": "Assume que foi escolha; piora a situação."
                    },
                    {
                      "text": "Sorry, I can't help you with your idea.",
                      "fit": "",
                      "correct": false,
                      "why": "Troca o sentido: agora é não poder ajudar."
                    }
                  ],
                  "note": "Mostra que foi involuntário e mantém o tom cordial.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "Colega, tom leve: você riu numa reunião séria."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Explicar que reagiu por impulso, em tom formal.",
                  "originalSentence": "I just blurted it out.",
                  "acceptedAnswers": [
                    "I apologize; I couldn't help speaking up.",
                    "I apologize; I spoke on impulse."
                  ],
                  "options": [
                    {
                      "text": "I apologize; I couldn't help speaking up.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I apologize for speaking up.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: pede desculpa, mas não diz que foi impulso."
                    },
                    {
                      "text": "I spoke because it was my decision.",
                      "fit": "",
                      "correct": false,
                      "why": "Inverte a ideia: foi escolha."
                    },
                    {
                      "text": "I can't help you with that matter.",
                      "fit": "",
                      "correct": false,
                      "why": "Troca o sentido: ajudar alguém."
                    }
                  ],
                  "note": "Mantém a ideia de impulso num registro formal.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "E-mail formal a um gerente."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Dizer que chorou de emoção, com carinho.",
                  "originalSentence": "I cried at your wedding.",
                  "acceptedAnswers": [
                    "I couldn't help crying. I was so happy for you!",
                    "I couldn't hold back my tears. I was so happy for you!"
                  ],
                  "options": [
                    {
                      "text": "I couldn't help crying. I was so happy for you!",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I cried because I was happy.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: explica o choro, mas sem a ideia de emoção que escapa."
                    },
                    {
                      "text": "I cried because I had to.",
                      "fit": "",
                      "correct": false,
                      "why": "Muda o sentido: obrigação."
                    },
                    {
                      "text": "I didn't cry at your wedding.",
                      "fit": "",
                      "correct": false,
                      "why": "Nega o fato."
                    }
                  ],
                  "note": "Soma o impulso à emoção, que é o que a amiga quer ouvir.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "Mensagem calorosa a uma amiga."
                }
              ],
              "feedback": {
                "anchor": "Reformular é trocar a forma sem trocar a intenção. Equivalência <b>exata</b> mantém sentido, tempo e tom; <b>aproximada</b> mantém a ideia geral, mas muda alguma nuance.",
                "usageDetail": "Antes de escolher, pergunte: o tempo é o mesmo? a emoção é a mesma? o tom combina com a situação?"
              }
            },
            {
              "type": "mystery",
              "tag": "🕵️ FASE 9: INVESTIGUE O TEXTO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Aqui você é o investigador. Leia o texto, tire uma conclusão e depois PROVE com um trecho. Acertar por palpite só vale metade: a prova vale a outra metade.",
              "question": "Resolva os casos.",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "passRate": 0.7,
              "drawCount": 2,
              "cases": [
                {
                  "title": "A gravata do Sr. Silva",
                  "kind": "chat",
                  "setting": "Mensagens de trabalho, depois da reunião",
                  "lines": [
                    {
                      "who": "Ana",
                      "text": "Did you see Mr. Silva's tie in the meeting?"
                    },
                    {
                      "who": "Leo",
                      "text": "Yes! I couldn't help laughing. It was bright orange."
                    },
                    {
                      "who": "Ana",
                      "text": "Same! I had to stare at my notes."
                    },
                    {
                      "who": "Ana",
                      "text": "Speaking of notes, can you help me find them?"
                    },
                    {
                      "who": "Leo",
                      "text": "Sorry, I can't help you right now. I'm on a call."
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "Por que o Leo riu na reunião?",
                      "conclusions": [
                        {
                          "text": "Não conseguiu se segurar.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Riu de propósito para zombar.",
                          "correct": false,
                          "why": "Nada indica propósito: foi involuntário."
                        },
                        {
                          "text": "Riu porque a Ana mandou.",
                          "correct": false,
                          "why": "A Ana não pediu nada."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I couldn't help laughing.",
                          "correct": true,
                          "why": "Diz que a risada escapou, sem controle."
                        },
                        {
                          "text": "It was bright orange.",
                          "correct": false,
                          "why": "É a causa da graça, mas não diz que foi involuntário."
                        },
                        {
                          "text": "I had to stare at my notes.",
                          "correct": false,
                          "why": "É a Ana disfarçando."
                        },
                        {
                          "text": "Did you see Mr. Silva's tie in the meeting?",
                          "correct": false,
                          "why": "É a pergunta que abre o assunto."
                        }
                      ],
                      "reveal": "“Couldn't help + -ing” = não conseguiu evitar."
                    },
                    {
                      "ask": "O que Ana fez para disfarçar a vontade de rir?",
                      "conclusions": [
                        {
                          "text": "Olhou fixo para as anotações.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Saiu da sala.",
                          "correct": false,
                          "why": "Ela não diz isso."
                        },
                        {
                          "text": "Contou uma piada.",
                          "correct": false,
                          "why": "Ela não diz isso."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I had to stare at my notes.",
                          "correct": true,
                          "why": "Mostra como ela disfarçou."
                        },
                        {
                          "text": "Same!",
                          "correct": false,
                          "why": "Mostra que ela também achou graça, mas não como disfarçou."
                        },
                        {
                          "text": "It was bright orange.",
                          "correct": false,
                          "why": "Descreve a gravata."
                        },
                        {
                          "text": "Speaking of notes, can you help me find them?",
                          "correct": false,
                          "why": "É um pedido posterior."
                        }
                      ],
                      "reveal": "O disfarce foi encarar as anotações."
                    },
                    {
                      "ask": "Neste caso, o que significa “I can't help you right now”?",
                      "conclusions": [
                        {
                          "text": "Leo não pode ajudar agora.",
                          "correct": true,
                          "why": "Correto: aqui help é ajudar."
                        },
                        {
                          "text": "Leo não consegue evitar ajudar.",
                          "correct": false,
                          "why": "Com “you” depois de help, vira ajudar alguém."
                        },
                        {
                          "text": "Leo ri quando ajuda.",
                          "correct": false,
                          "why": "Nada a ver com rir."
                        }
                      ],
                      "evidenceAsk": "Qual trecho mostra que “help” aqui é ajudar?",
                      "evidence": [
                        {
                          "text": "can you help me find them?",
                          "correct": true,
                          "why": "O pedido de ajuda da Ana mostra que help é ajudar."
                        },
                        {
                          "text": "I couldn't help laughing.",
                          "correct": false,
                          "why": "Mesma palavra, mas aqui é a expressão de não evitar."
                        },
                        {
                          "text": "I had to stare at my notes.",
                          "correct": false,
                          "why": "Não fala de ajuda."
                        },
                        {
                          "text": "It was bright orange.",
                          "correct": false,
                          "why": "Descreve a gravata."
                        }
                      ],
                      "reveal": "Com uma pessoa depois de help (“help you”), o sentido é ajudar. Com -ing (“help laughing”), é não evitar."
                    }
                  ]
                },
                {
                  "title": "Desculpa pela interrupção",
                  "kind": "email",
                  "setting": "E-mail a um gerente, segunda de manhã",
                  "lines": [
                    {
                      "who": "Assunto",
                      "text": "About yesterday"
                    },
                    {
                      "who": "Priya",
                      "text": "Dear Mr. Grant,"
                    },
                    {
                      "who": "Priya",
                      "text": "I want to apologize for interrupting your presentation. I was so excited about the results that I couldn't help speaking up."
                    },
                    {
                      "who": "Priya",
                      "text": "It won't happen again. I'm also sorry I didn't send the report on time; I can't help you with the next steps until I finish it."
                    },
                    {
                      "who": "Priya",
                      "text": "Kind regards, Priya"
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "Como Priya explica a interrupção?",
                      "conclusions": [
                        {
                          "text": "Foi um impulso causado pela empolgação.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ela quis desafiar o gerente.",
                          "correct": false,
                          "why": "Ela se desculpa e fala de empolgação."
                        },
                        {
                          "text": "Ela não percebeu a apresentação.",
                          "correct": false,
                          "why": "Ela sabe que interrompeu."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I was so excited about the results that I couldn't help speaking up.",
                          "correct": true,
                          "why": "Junta a causa (empolgação) e o impulso (couldn't help)."
                        },
                        {
                          "text": "I want to apologize for interrupting your presentation.",
                          "correct": false,
                          "why": "Diz que interrompeu, mas não por quê."
                        },
                        {
                          "text": "It won't happen again.",
                          "correct": false,
                          "why": "É a promessa, não a explicação."
                        },
                        {
                          "text": "Kind regards, Priya",
                          "correct": false,
                          "why": "É a despedida."
                        }
                      ],
                      "reveal": "Empolgação + “couldn't help speaking up” = não se segurou."
                    },
                    {
                      "ask": "O que Priya promete?",
                      "conclusions": [
                        {
                          "text": "Que não vai se repetir.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Que vai interromper de novo.",
                          "correct": false,
                          "why": "O oposto."
                        },
                        {
                          "text": "Que vai pedir demissão.",
                          "correct": false,
                          "why": "Nada disso."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "It won't happen again.",
                          "correct": true,
                          "why": "É a promessa."
                        },
                        {
                          "text": "I want to apologize for interrupting your presentation.",
                          "correct": false,
                          "why": "É o pedido de desculpas."
                        },
                        {
                          "text": "I can't help you with the next steps",
                          "correct": false,
                          "why": "É sobre o relatório, não a promessa."
                        },
                        {
                          "text": "Dear Mr. Grant,",
                          "correct": false,
                          "why": "É o cumprimento."
                        }
                      ],
                      "reveal": "“Won't happen again” é a promessa."
                    },
                    {
                      "ask": "Por que ela não pode ajudar nos próximos passos?",
                      "conclusions": [
                        {
                          "text": "O relatório ainda não está pronto.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ela está de férias.",
                          "correct": false,
                          "why": "Nada indica férias."
                        },
                        {
                          "text": "Ela não gosta do projeto.",
                          "correct": false,
                          "why": "Nada indica isso."
                        }
                      ],
                      "evidenceAsk": "Qual trecho prova que o relatório ainda está pendente?",
                      "evidence": [
                        {
                          "text": "until I finish it",
                          "correct": true,
                          "why": "“Até eu terminá-lo” mostra que ainda não terminou."
                        },
                        {
                          "text": "I didn't send the report on time",
                          "correct": false,
                          "why": "Diz que atrasou, mas não que continua pendente."
                        },
                        {
                          "text": "I can't help you with the next steps",
                          "correct": false,
                          "why": "Diz que não pode ajudar, mas não o motivo."
                        },
                        {
                          "text": "I couldn't help speaking up.",
                          "correct": false,
                          "why": "É sobre a interrupção."
                        }
                      ],
                      "reveal": "Aqui “can't help you” é não poder ajudar (alguém), e o motivo vem depois."
                    }
                  ]
                },
                {
                  "title": "Diário do casamento",
                  "kind": "notes",
                  "setting": "Anotações de domingo à noite",
                  "lines": [
                    {
                      "who": "Diário",
                      "text": "Sunday. Sofia's wedding was beautiful. When she walked in, I couldn't help crying."
                    },
                    {
                      "who": "Diário",
                      "text": "Even Dad, who never cries, couldn't help smiling the whole time."
                    },
                    {
                      "who": "Diário",
                      "text": "Mom kept saying she wasn't going to cry — and then she cried first."
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "O que aconteceu quando a noiva entrou?",
                      "conclusions": [
                        {
                          "text": "Quem escreve chorou sem se segurar.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Quem escreve saiu da festa.",
                          "correct": false,
                          "why": "Ele ficou e chorou."
                        },
                        {
                          "text": "Quem escreve riu da noiva.",
                          "correct": false,
                          "why": "Foi choro, não risada."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "When she walked in, I couldn't help crying.",
                          "correct": true,
                          "why": "Une o momento (quando ela entrou) e a reação involuntária."
                        },
                        {
                          "text": "Sofia's wedding was beautiful.",
                          "correct": false,
                          "why": "É uma opinião geral sobre o casamento."
                        },
                        {
                          "text": "Even Dad, who never cries",
                          "correct": false,
                          "why": "É sobre o pai."
                        },
                        {
                          "text": "Mom kept saying",
                          "correct": false,
                          "why": "É sobre a mãe."
                        }
                      ],
                      "reveal": "“Couldn't help crying” = chorou sem conseguir evitar."
                    },
                    {
                      "ask": "O que mostra que o pai estava emocionado?",
                      "conclusions": [
                        {
                          "text": "Ele sorriu o tempo todo sem querer.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ele chorou muito.",
                          "correct": false,
                          "why": "O texto diz que ele nunca chora."
                        },
                        {
                          "text": "Ele saiu da igreja.",
                          "correct": false,
                          "why": "Nada disso."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "couldn't help smiling the whole time",
                          "correct": true,
                          "why": "Diz que o sorriso era involuntário e constante."
                        },
                        {
                          "text": "who never cries",
                          "correct": false,
                          "why": "Diz que ele não chora, mas não prova o sorriso."
                        },
                        {
                          "text": "Even Dad",
                          "correct": false,
                          "why": "Só apresenta quem é."
                        },
                        {
                          "text": "Sunday.",
                          "correct": false,
                          "why": "É o dia."
                        }
                      ],
                      "reveal": "O pai não chorou, mas não conseguiu parar de sorrir."
                    },
                    {
                      "ask": "Qual é a ironia sobre a mãe?",
                      "conclusions": [
                        {
                          "text": "Disse que não ia chorar, mas foi a primeira a chorar.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Chorou mas escondeu.",
                          "correct": false,
                          "why": "O texto diz que ela chorou primeiro."
                        },
                        {
                          "text": "Riu da família.",
                          "correct": false,
                          "why": "Não aparece."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "she wasn't going to cry — and then she cried first",
                          "correct": true,
                          "why": "Mostra a promessa quebrada."
                        },
                        {
                          "text": "Mom kept saying",
                          "correct": false,
                          "why": "Só começa a frase; não mostra o desfecho."
                        },
                        {
                          "text": "Even Dad, who never cries",
                          "correct": false,
                          "why": "Fala do pai."
                        },
                        {
                          "text": "When she walked in",
                          "correct": false,
                          "why": "Fala da noiva."
                        }
                      ],
                      "reveal": "A ironia é o contraste entre o que ela dizia e o que fez."
                    }
                  ]
                },
                {
                  "title": "O vídeo do gato",
                  "kind": "post",
                  "setting": "Comentários em uma rede social",
                  "lines": [
                    {
                      "who": "Rita",
                      "text": "Posted a video of my cat trying to catch a laser dot. I can't help watching it again and again!"
                    },
                    {
                      "who": "Marco",
                      "text": "Same! I've watched it ten times. I couldn't help sharing it with my whole family."
                    },
                    {
                      "who": "Bia",
                      "text": "I can't help you find the video, sorry — the link is broken."
                    },
                    {
                      "who": "Rita",
                      "text": "Oops! I'll fix the link now."
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "O que a Rita faz com o vídeo?",
                      "conclusions": [
                        {
                          "text": "Assiste várias vezes, sem conseguir parar de querer ver.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Apaga o vídeo.",
                          "correct": false,
                          "why": "Ela corrige o link, não apaga."
                        },
                        {
                          "text": "Recusa-se a assisti-lo.",
                          "correct": false,
                          "why": "O oposto."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I can't help watching it again and again!",
                          "correct": true,
                          "why": "Diz que ela vê de novo e de novo, sem conseguir evitar."
                        },
                        {
                          "text": "Posted a video of my cat",
                          "correct": false,
                          "why": "Diz que postou, não que assiste repetidamente."
                        },
                        {
                          "text": "I'll fix the link now.",
                          "correct": false,
                          "why": "É sobre o link."
                        },
                        {
                          "text": "Oops!",
                          "correct": false,
                          "why": "É só exclamação."
                        }
                      ],
                      "reveal": "“Can't help watching” = não consegue deixar de assistir."
                    },
                    {
                      "ask": "O que o Marco fez depois de ver?",
                      "conclusions": [
                        {
                          "text": "Compartilhou com a família.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Mandou o vídeo para a Bia.",
                          "correct": false,
                          "why": "Não aparece."
                        },
                        {
                          "text": "Apagou o link.",
                          "correct": false,
                          "why": "Não aparece."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I couldn't help sharing it with my whole family.",
                          "correct": true,
                          "why": "Diz que compartilhou, e não conseguiu evitar."
                        },
                        {
                          "text": "I've watched it ten times.",
                          "correct": false,
                          "why": "Diz quantas vezes assistiu, não que compartilhou."
                        },
                        {
                          "text": "Same!",
                          "correct": false,
                          "why": "Só concorda com a Rita."
                        },
                        {
                          "text": "Oops! I'll fix the link now.",
                          "correct": false,
                          "why": "É sobre o link, não sobre compartilhar."
                        }
                      ],
                      "reveal": "O Marco assistiu e também compartilhou."
                    },
                    {
                      "ask": "Por que a Bia não pode ajudar a achar o vídeo?",
                      "conclusions": [
                        {
                          "text": "O link está quebrado.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ela não gosta de gatos.",
                          "correct": false,
                          "why": "Nada indica isso."
                        },
                        {
                          "text": "Ela está ocupada com outra tarefa.",
                          "correct": false,
                          "why": "Não aparece."
                        }
                      ],
                      "evidenceAsk": "Qual trecho dá o motivo?",
                      "evidence": [
                        {
                          "text": "the link is broken",
                          "correct": true,
                          "why": "É o motivo dado."
                        },
                        {
                          "text": "I can't help you find the video, sorry",
                          "correct": false,
                          "why": "Diz que não pode ajudar, mas o motivo vem depois."
                        },
                        {
                          "text": "I can't help watching it again and again!",
                          "correct": false,
                          "why": "É da Rita e tem outro sentido: não consegue evitar."
                        },
                        {
                          "text": "Oops! I'll fix the link now.",
                          "correct": false,
                          "why": "É a reação da Rita, depois."
                        }
                      ],
                      "reveal": "“Can't help you + verbo” é não poder ajudar. O motivo costuma vir a seguir."
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Uma boa leitura tem conclusão e prova. Quando você sabe apontar o trecho, para de adivinhar e passa a ler de verdade.",
                "usageDetail": "Dica de detetive: o trecho que prova é o que diz a coisa com todas as letras. Trechos que só estão por perto, ou usam a mesma palavra com outro sentido, são pistas falsas."
              }
            },
            {
              "type": "situation",
              "tag": "🎬 FASE 10: COMPLETE A SITUAÇÃO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Prova final. Nada de regra pronta: você recebe uma situação incompleta e decide qual expressão completa melhor o que aconteceu. No começo as pistas são claras; depois várias opções parecem servir. Leia a cena inteira antes de escolher.",
              "question": "Complete a situação.",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "passRate": 0.75,
              "drawPerTier": {
                "A": 2,
                "B": 2,
                "C": 2
              },
              "tiers": {
                "A": {
                  "title": "Complete a situação",
                  "icon": "🎬",
                  "goal": "Ler a cena e perceber qual expressão combina com o que aconteceu."
                },
                "B": {
                  "title": "Quase certa",
                  "icon": "⚖️",
                  "goal": "Várias opções parecem servir. Só uma combina com o tempo, a forma e a intenção."
                },
                "C": {
                  "title": "História em duas lacunas",
                  "icon": "🧩",
                  "goal": "Uma história, duas decisões: cada lacuna pede uma ideia diferente."
                }
              },
              "items": [
                {
                  "tier": "A",
                  "title": "O primo e o espaguete",
                  "text": "Maya vê o priminho tentando comer espaguete com as mãos. Tem molho no nariz, no cabelo, até no cachorro. A tia pergunta por que ela está rindo. Maya responde: “Eu {1}!”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "can't help laughing",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "am looking forward to laughing",
                          "correct": false,
                          "why": "A risada está acontecendo agora, não é uma expectativa."
                        },
                        {
                          "text": "used to laugh",
                          "correct": false,
                          "why": "É um hábito antigo, e a cena é do momento."
                        },
                        {
                          "text": "ended up to laugh",
                          "correct": false,
                          "why": "A forma está errada e a ideia é de reação."
                        }
                      ],
                      "clue": "A cena é engraçada demais, e a risada escapa agora.",
                      "reveal": "Reação involuntária: \"can't help + -ing\"."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "O celular no jantar",
                  "text": "Bruno prometeu que não olharia o celular durante o jantar. Mas toda vez que ele vibra, a mão se mexe sozinha. A esposa suspira. Bruno diz: “Desculpa, eu {1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "can't help checking it",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to check it",
                          "correct": false,
                          "why": "É um hábito antigo, e a cena é do momento."
                        },
                        {
                          "text": "am looking forward to checking it",
                          "correct": false,
                          "why": "Não é ansiedade pelo futuro, é impulso."
                        },
                        {
                          "text": "ended up to check it",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "\"A mão se mexe sozinha\": o impulso escapa ao controle.",
                      "reveal": "Impulso: \"can't help + -ing\"."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "O cheiro dos biscoitos",
                  "text": "A casa está em silêncio e as crianças dormem. Lena faz uma dieta rígida, mas os biscoitos no balcão cheiram maravilhosamente. Ela se diz que não, e de repente está mastigando um. Ela ri: “Eu {1} quando cheira tão bem.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "can't help eating them",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to eat them",
                          "correct": false,
                          "why": "Fala de um costume antigo, e a cena mostra o que acontece agora sem controle."
                        },
                        {
                          "text": "am looking forward to eating them",
                          "correct": false,
                          "why": "Ela já está comendo; não é uma expectativa."
                        },
                        {
                          "text": "ended up to eat them",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "\"De repente está mastigando\" depois de tentar resistir.",
                      "reveal": "Impulso mais forte que a vontade."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "A peça da escola",
                  "text": "Na peça da escola, um menino esquece as falas e começa a dançar. A plateia inteira sorri. Um pai sussurra: “Ele é tão fofo que eu {1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "can't help smiling",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to smile",
                          "correct": false,
                          "why": "É hábito passado, e a cena é do momento."
                        },
                        {
                          "text": "am looking forward to smile",
                          "correct": false,
                          "why": "A forma está errada e a ideia não é de expectativa."
                        },
                        {
                          "text": "ended up to smile",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "O sorriso vem diante do menino dançando.",
                      "reveal": "Reação espontânea: \"can't help smiling\"."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "A cadeira do chefe",
                  "text": "Todos na reunião estavam sérios, mas quando a cadeira do chefe quebrou, Pedro {1}.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "couldn't help laughing",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "couldn't help to laugh",
                          "correct": false,
                          "why": "Depois de \"help\" vem -ing, sem \"to\"."
                        },
                        {
                          "text": "couldn't help you laugh",
                          "correct": false,
                          "why": "Com \"you\", o sentido muda: não pôde ajudar alguém a rir."
                        },
                        {
                          "text": "could help laughing",
                          "correct": false,
                          "why": "Perde a negação: o sentido vira \"conseguiu se segurar\"."
                        }
                      ],
                      "clue": "A cadeira quebra e a risada escapa, no passado.",
                      "reveal": "\"Couldn't help + -ing\" no passado."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "A prova da vizinha",
                  "text": "A vizinha pergunta se Nina pode ajudar a carregar um sofá. Nina responde: “Desculpa, eu {1} agora. Estou no meio de uma prova.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "can't help you",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "can't help laughing",
                          "correct": false,
                          "why": "Aqui o pedido é de ajuda, e não uma reação."
                        },
                        {
                          "text": "can't help to you",
                          "correct": false,
                          "why": "A forma está errada."
                        },
                        {
                          "text": "can't helping you",
                          "correct": false,
                          "why": "A forma está errada: depois de modal usa-se o verbo base."
                        }
                      ],
                      "clue": "O pedido da vizinha era de ajuda: \"pode ajudar a carregar\".",
                      "reveal": "\"Can't help you\" significa não poder ajudar alguém."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "A sirene e o cachorro",
                  "text": "Jade tentava ficar séria quando o cachorro dela começou a uivar junto com a sirene. Ela conta depois: “Eu {1}.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "couldn't help but laugh",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "couldn't help but laughing",
                          "correct": false,
                          "why": "Depois de \"help but\" vem o verbo base."
                        },
                        {
                          "text": "couldn't help laugh",
                          "correct": false,
                          "why": "Depois de \"help\" vem -ing, ou \"but + verbo base\"."
                        },
                        {
                          "text": "couldn't stop to laugh",
                          "correct": false,
                          "why": "Muda o sentido: parar para rir."
                        }
                      ],
                      "clue": "Variação com \"but\": help but + verbo base.",
                      "reveal": "\"Can't help but + verbo\" equivale a \"can't help + -ing\"."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "O casamento",
                  "text": "Ontem, no casamento, Camila {1} quando o noivo começou a cantar.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "couldn't help crying",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "can't help crying",
                          "correct": false,
                          "why": "O tempo está errado: foi ontem."
                        },
                        {
                          "text": "wasn't looking forward to crying",
                          "correct": false,
                          "why": "A cena é de reação, e não de expectativa."
                        },
                        {
                          "text": "didn't use to cry",
                          "correct": false,
                          "why": "Fala de um costume antigo, e não de um momento específico."
                        }
                      ],
                      "clue": "\"Ontem\" e \"quando o noivo começou\": uma reação pontual no passado.",
                      "reveal": "\"Couldn't\" porque a cena é passada."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "O gato na reunião",
                  "text": "A reunião semanal era séria até o gato do CEO pular na mesa. Todos {1}. A Marta, que antes {2} a séria do time, teve de morder o lábio.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "couldn't help laughing",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to laugh",
                          "correct": false,
                          "why": "Fala de um hábito antigo, e a cena é de um momento específico."
                        },
                        {
                          "text": "were looking forward to laughing",
                          "correct": false,
                          "why": "Eles não esperavam; foi uma surpresa."
                        },
                        {
                          "text": "ended up to laugh",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "A cena surpreende todo mundo e a risada escapa.",
                      "reveal": "Reação involuntária coletiva."
                    },
                    {
                      "options": [
                        {
                          "text": "used to be",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "was used to be",
                          "correct": false,
                          "why": "A forma está errada."
                        },
                        {
                          "text": "ended up being",
                          "correct": false,
                          "why": "Descreve um desfecho, e a frase fala de como ela era antes."
                        },
                        {
                          "text": "was looking forward to being",
                          "correct": false,
                          "why": "Não é expectativa, é uma característica do passado."
                        }
                      ],
                      "clue": "\"Antes\" marca uma característica que mudou naquele dia.",
                      "reveal": "\"Used to be\" para um estado do passado."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "A picape do pai",
                  "text": "Todo fim de semana, o pai {1} horas polindo a picape. Agora ela está na garagem, e toda vez que meu irmão passa por ela, ele {2} no volante antigo.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to spend",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "ended up spending",
                          "correct": false,
                          "why": "Descreve um desfecho, e a frase fala de um costume repetido."
                        },
                        {
                          "text": "can't help spending",
                          "correct": false,
                          "why": "Descreveria um impulso, e o texto fala de um hábito que acabou."
                        },
                        {
                          "text": "was looking forward to spend",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "\"Todo fim de semana\": costume que acabou.",
                      "reveal": "\"Used to\" para o hábito antigo."
                    },
                    {
                      "options": [
                        {
                          "text": "can't help touching",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to touch",
                          "correct": false,
                          "why": "Fala do passado, e a cena é de toda vez que ele passa agora."
                        },
                        {
                          "text": "is looking forward to touching",
                          "correct": false,
                          "why": "Não é expectativa; é impulso."
                        },
                        {
                          "text": "ended up touch",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "\"Toda vez que passa\": o impulso se repete.",
                      "reveal": "Impulso recorrente: \"can't help + -ing\"."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "A promoção de ontem",
                  "text": "Gabi prometeu a si mesma nunca mais comprar online. Ontem, uma promoção de 70% apareceu, e ela {1} clicando em “comprar”. Hoje o pacote chegou, e ela {2} a fatura do cartão.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "couldn't help",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "didn't use to",
                          "correct": false,
                          "why": "Fala de um costume antigo, e a cena é de um momento específico."
                        },
                        {
                          "text": "was looking forward to",
                          "correct": false,
                          "why": "Não é expectativa, é um impulso contra a promessa."
                        },
                        {
                          "text": "ended up to",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "A promessa contrasta com o ato impulsivo.",
                      "reveal": "Impulso contra a vontade: \"couldn't help + -ing\"."
                    },
                    {
                      "options": [
                        {
                          "text": "isn't looking forward to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to",
                          "correct": false,
                          "why": "Fala de passado, e a fatura ainda vai chegar."
                        },
                        {
                          "text": "can't help to",
                          "correct": false,
                          "why": "A forma está errada."
                        },
                        {
                          "text": "ended up",
                          "correct": false,
                          "why": "Não combina com o que vem depois."
                        }
                      ],
                      "clue": "A fatura vai chegar, e ninguém espera isso com vontade.",
                      "reveal": "A negação inverte a expectativa."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "A casa mal-assombrada",
                  "text": "Na casa mal-assombrada, Theo {1} gritando toda vez que algo se mexia, mesmo sabendo que eram atores. No final, ele {2} rindo de si mesmo.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "couldn't help",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to",
                          "correct": false,
                          "why": "Fala de um hábito antigo, e a cena é de um passeio específico."
                        },
                        {
                          "text": "was looking forward to",
                          "correct": false,
                          "why": "Ele não queria gritar, o grito escapava."
                        },
                        {
                          "text": "ended up",
                          "correct": false,
                          "why": "Descreveria um desfecho, e a cena mostra uma reação a cada susto."
                        }
                      ],
                      "clue": "Ele sabia que eram atores, mas gritava assim mesmo.",
                      "reveal": "Reação involuntária, a cada susto."
                    },
                    {
                      "options": [
                        {
                          "text": "ended up",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to",
                          "correct": false,
                          "why": "Fala de um hábito antigo, e a cena é de um desfecho."
                        },
                        {
                          "text": "was looking forward to",
                          "correct": false,
                          "why": "Ele não esperava rir de si mesmo."
                        },
                        {
                          "text": "couldn't help to",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "\"No final\": o resultado da noite, que ele não previa.",
                      "reveal": "\"Ended up + -ing\" para o desfecho."
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Na vida real ninguém pergunta qual é a regra: a situação é que pede a expressão. Quem lê a cena inteira (tempo, intenção e consequência) escolhe sem precisar adivinhar.",
                "usageDetail": "Antes de escolher, pergunte: já aconteceu ou vai acontecer? foi planejado ou escapou? é um costume antigo ou uma reação do momento?"
              }
            }
          ],
        },
        {
          id: 'used-to',
          icon: '🕰️',
          name: 'Talking About the Past',
          desc: 'Hábitos ou situações que existiam antes mas não existem mais',
          chunk: 'used to',
          breakdown: [
            { icon: '⏮️', word: 'USED TO', meaning: 'Hábito do passado (já acabou)' },
            { icon: '✅', word: 'BE USED TO', meaning: 'Estar acostumado (hoje)' },
            { icon: '🔄', word: 'GET USED TO', meaning: 'Processo de se acostumar' },
          ],
          beforeAfter: [0, 9], // Fase 1 (início) × Fase 10 (fim): o resumo compara as duas
          phases: [
            {
              "type": "investigate",
              "tag": "🔎 FASE 1: CONTEXT INVESTIGATION",
              "pickCount": 2,
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Vô Tonho",
              "chatMessage": "Look at this old photo! We used to play ball on that dirt field until sunset. Now it's a parking lot. Today I'm used to walking there with my cane.",
              "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
              "question": "Marque as 2 pistas que se conectam e provam que era um hábito do passado que já acabou.",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "options": [
                {
                  "text": "used to play ball",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Costumávamos jogar bola."
                },
                {
                  "text": "Now it's a parking lot",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Agora é um estacionamento."
                },
                {
                  "text": "I'm used to walking there",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Estou acostumado a andar lá.",
                  "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> <i>Be used to + -ing</i> = estar acostumado, hoje. Não é um hábito antigo que acabou.",
                  "errType": "pegadinha"
                },
                {
                  "text": "that dirt field",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Aquele campo de terra.",
                  "diffReason": "<strong>É só o lugar.</strong> Não mostra que a ação acabou.",
                  "errType": "sentido"
                },
                {
                  "text": "until sunset",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Até o pôr do sol.",
                  "diffReason": "<strong>É o limite do horário</strong> do jogo, não prova que parou de acontecer.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "<strong>Used to play ball</strong> é a expressão e <strong>Now it's a parking lot</strong> confirma que o hábito acabou. \"I'm used to walking\" é outra estrutura: estar acostumado hoje.",
                "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be). Já <b>be used to + -ing</b> (estar acostumado) e <b>is used to + verbo</b> (é usado para) são outras estruturas."
              }
            },
            {
              "type": "choice",
              "tag": "🎯 FASE 2: SÓ UMA ENCAIXA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Léo",
              "chatMessage": "Do you still play the guitar?",
              "context": "Intenção: dizer que tocava com frequência no passado, mas parou. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
              "question": "Qual resposta combina com a intenção?",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "options": [
                {
                  "text": "I used to play all the time, but I stopped years ago.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Eu costumava tocar o tempo todo, mas parei há anos."
                },
                {
                  "text": "I played all the time, but I stopped years ago.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Eu tocava o tempo todo, mas parei.",
                  "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> O passado simples está certo, mas <i>used to</i> marca melhor o hábito que acabou.",
                  "errType": "quase"
                },
                {
                  "text": "I'm used to playing all the time, but I stopped years ago.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Estou acostumado a tocar o tempo todo.",
                  "diffReason": "<strong>SENTIDO DIFERENTE.</strong> <i>Be used to</i> = estar acostumado, hoje. Contradiz \"I stopped\".",
                  "errType": "sentido"
                },
                {
                  "text": "I use to play all the time, but I stopped years ago.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Eu uso tocar.",
                  "diffReason": "<strong>ERRO CLÁSSICO.</strong> Sem o \"d\", vira <i>use</i> (usar), no presente. O certo é <i>used to</i>.",
                  "errType": "forma"
                }
              ],
              "feedback": {
                "anchor": "A intenção era <strong>hábito do passado que acabou</strong>: <strong>used to play</strong>. O passado simples funciona, mas perde a ideia de rotina.",
                "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be). Já <b>be used to + -ing</b> (estar acostumado) e <b>is used to + verbo</b> (é usado para) são outras estruturas."
              }
            },
            {
              "type": "transfer",
              "tag": "🌍 FASE 3: MESMA EXPRESSÃO, OUTRO LUGAR",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Veja a expressão na situação 1. Depois ela reaparece em ambientes bem diferentes: a forma pode mudar um pouco, mas a expressão continua a mesma.",
              "question": "Para cada nova situação, escolha o que a expressão quer dizer ali.",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "learn": {
                "env": "👴 Lembranças",
                "sentence": "We used to play ball on that field.",
                "expr": "used to play",
                "situation": "Um avô lembra o campinho da infância."
              },
              "steps": [
                {
                  "env": "🏢 Profissional",
                  "sentence": "This office used to be a warehouse.",
                  "expr": "used to be",
                  "situation": "Alguém conta a história do prédio a um visitante.",
                  "options": [
                    {
                      "text": "Antigamente era um depósito; hoje não é mais",
                      "correct": true,
                      "engMeaning": "",
                      "ptMeaning": ""
                    },
                    {
                      "text": "Era usado como ferramenta de depósito",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Usar\" não é o sentido: o bloco é <i>used to + verbo</i> = costumava.",
                      "errType": "literal"
                    },
                    {
                      "text": "É um depósito hoje",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO OPOSTO.</strong> A frase fala de um passado que acabou, não do que continua hoje.",
                      "errType": "sentido"
                    },
                    {
                      "text": "Está acostumado a ser um depósito",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> Isso seria <i>be used to</i> (estar acostumado). Aqui é <i>used to</i> + verbo, hábito ou estado do passado.",
                      "errType": "sentido"
                    }
                  ]
                },
                {
                  "env": "🙂 Pessoas",
                  "sentence": "She used to be shy.",
                  "expr": "used to be",
                  "situation": "Uma colega que mudou com o tempo.",
                  "options": [
                    {
                      "text": "Antes era tímida; hoje já não é",
                      "correct": true,
                      "engMeaning": "",
                      "ptMeaning": ""
                    },
                    {
                      "text": "Usava a timidez como ferramenta",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Usar\" não é o sentido: o bloco é <i>used to + verbo</i> = costumava.",
                      "errType": "literal"
                    },
                    {
                      "text": "Continua tímida hoje",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>SENTIDO OPOSTO.</strong> A frase fala de um passado que acabou, não do que continua hoje.",
                      "errType": "sentido"
                    },
                    {
                      "text": "Está acostumada a ser tímida",
                      "correct": false,
                      "engMeaning": "",
                      "ptMeaning": "",
                      "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> Isso seria <i>be used to</i> (estar acostumado). Aqui é <i>used to</i> + verbo, hábito ou estado do passado.",
                      "errType": "sentido"
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Lembrança, prédio e personalidade: sempre <b>used to + verbo</b>, falando de algo que era e já não é.",
                "usageDetail": "O núcleo é sempre <b>used to + verbo</b> (play, be, work...). Já <b>be used to + -ing</b> quer dizer estar acostumado, hoje."
              }
            },
            {
              "type": "detective",
              "tag": "🕵️ FASE 4: DETETIVE DO SIGNIFICADO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Você é o detetive: leia cada situação, ache as pistas e escolha a melhor interpretação. São 5 blocos de desafios. A cada jogada, 2 desafios de cada bloco são sorteados de uma biblioteca maior.",
              "question": "Resolva um desafio por vez. Cada resposta traz o raciocínio e o porquê das outras opções.",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "passRate": 0.8,
              "blocks": [
                {
                  "id": "b1",
                  "title": "IDENTIFIQUE O SENTIMENTO",
                  "goal": "Identifique o sentimento ou a atitude da fala."
                },
                {
                  "id": "b2",
                  "title": "INVESTIGUE O CONTEXTO",
                  "goal": "Use as pistas da situação para interpretar a expressão."
                },
                {
                  "id": "b3",
                  "title": "DIFERENCIE OS SIGNIFICADOS",
                  "goal": "Compare a expressão com ideias parecidas, mas diferentes."
                },
                {
                  "id": "b4",
                  "title": "ENCONTRE A PISTA",
                  "goal": "Escolha o trecho que justifica a interpretação."
                },
                {
                  "id": "b5",
                  "title": "DESAFIO DE INTERPRETAÇÃO",
                  "goal": "Interprete uma situação mais longa, sem dica explícita."
                }
              ],
              "challenges": [
                {
                  "block": "b1",
                  "id": "ut-01",
                  "title": "A CASA DA AVÓ",
                  "level": 1,
                  "tags": [
                    "família"
                  ],
                  "situation": "Beto mostra uma foto antiga a um amigo.",
                  "lines": [
                    {
                      "who": "Beto",
                      "text": "Every Sunday we used to have lunch at Grandma's. She made the best lasagna."
                    }
                  ],
                  "question": "O que Beto expressa?",
                  "options": [
                    {
                      "text": "Ele almoça na casa da avó todo domingo hoje.",
                      "correct": false,
                      "why": "\"Used to\" fala de um costume que já não acontece."
                    },
                    {
                      "text": "Ele lembra um costume do passado que já não acontece.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele está se acostumando a almoçar na casa dela.",
                      "correct": false,
                      "why": "\"Getting used to\" é outra estrutura (acostumando-se); aqui não há -ing."
                    },
                    {
                      "text": "Ele está pedindo lasanha agora.",
                      "correct": false,
                      "why": "A frase está no passado, contando uma lembrança."
                    }
                  ],
                  "feedback": "Muito bem! \"Every Sunday we used to have lunch\" descreve um hábito do passado.",
                  "skill": "Reconhecer hábito do passado por meio de pistas contextuais."
                },
                {
                  "block": "b1",
                  "id": "ut-02",
                  "title": "A MUDANÇA DE CIDADE",
                  "level": 1,
                  "tags": [
                    "trabalho"
                  ],
                  "situation": "Carla fala com uma colega nova no trabalho.",
                  "lines": [
                    {
                      "who": "Carla",
                      "text": "I used to live near the beach, but I moved to São Paulo three years ago."
                    }
                  ],
                  "question": "Qual é a melhor interpretação?",
                  "options": [
                    {
                      "text": "Carla mora perto da praia hoje.",
                      "correct": false,
                      "why": "\"But I moved\" mostra que isso mudou."
                    },
                    {
                      "text": "Carla morava perto da praia, mas hoje não mora mais.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Carla está acostumada a morar perto da praia.",
                      "correct": false,
                      "why": "Seria \"I'm used to living near the beach\". Aqui é \"used to live\" (passado)."
                    },
                    {
                      "text": "Carla usa a praia para trabalhar.",
                      "correct": false,
                      "why": "\"Used to\" aqui não é \"usar\"."
                    }
                  ],
                  "feedback": "Correto! \"But I moved to São Paulo three years ago\" confirma que o estado do passado acabou.",
                  "skill": "Relacionar a expressão ao fim de uma situação."
                },
                {
                  "block": "b2",
                  "id": "ut-03",
                  "title": "ACOSTUMADO OU COSTUMAVA?",
                  "level": 2,
                  "tags": [
                    "casa"
                  ],
                  "situation": "Um visitante pergunta ao Rui sobre o barulho da rua.",
                  "lines": [
                    {
                      "who": "Visitante",
                      "text": "How can you sleep with all this noise?"
                    },
                    {
                      "who": "Rui",
                      "text": "I'm used to it. I've lived here for ten years."
                    }
                  ],
                  "question": "O que \"I'm used to it\" indica?",
                  "options": [
                    {
                      "text": "Rui costumava dormir com barulho, mas parou.",
                      "correct": false,
                      "why": "Isso seria \"I used to sleep with noise\"."
                    },
                    {
                      "text": "Rui já se acostumou com o barulho e isso é normal para ele hoje.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Rui usa o barulho para dormir.",
                      "correct": false,
                      "why": "\"Used to\" aqui não é \"usar\"."
                    },
                    {
                      "text": "Rui está começando a se incomodar.",
                      "correct": false,
                      "why": "\"I've lived here for ten years\" mostra que ele já se acostumou."
                    }
                  ],
                  "feedback": "Isso mesmo. \"Be used to + algo/-ing\" = estar acostumado, hoje. Já \"used to + verbo\" = costumava, no passado.",
                  "skill": "Diferenciar \"be used to\" (acostumado, hoje) de \"used to\" (costumava, passado)."
                },
                {
                  "block": "b2",
                  "id": "ut-04",
                  "title": "O CAFÉ DE ANTES",
                  "level": 2,
                  "tags": [
                    "amigos"
                  ],
                  "situation": "Lia comenta o gosto dela com uma amiga.",
                  "lines": [
                    {
                      "who": "Lia",
                      "text": "I didn't use to like black coffee, but now I drink it every morning."
                    }
                  ],
                  "question": "O que mudou?",
                  "options": [
                    {
                      "text": "Lia nunca gostou de café puro.",
                      "correct": false,
                      "why": "\"But now I drink it\" mostra que mudou."
                    },
                    {
                      "text": "Lia não gostava de café puro, mas hoje gosta.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Lia continua não gostando.",
                      "correct": false,
                      "why": "Ela toma todo dia hoje."
                    },
                    {
                      "text": "Lia está se acostumando a não gostar.",
                      "correct": false,
                      "why": "Não é essa estrutura."
                    }
                  ],
                  "feedback": "Correto! Na negativa e na pergunta, o inglês usa \"didn't use to\" (sem o \"d\"): \"I didn't use to like...\".",
                  "skill": "Reconhecer a negativa de \"used to\" e a mudança de hábito."
                },
                {
                  "block": "b3",
                  "id": "ut-05",
                  "title": "QUAL FRASE FALA DE UM HÁBITO QUE ACABOU?",
                  "level": 1,
                  "tags": [
                    "rotina"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Em qual alternativa a pessoa fala de um hábito do passado que já não existe?",
                  "options": [
                    {
                      "text": "\"I'm used to waking up early.\"",
                      "correct": false,
                      "why": "Fala de estar acostumado, hoje."
                    },
                    {
                      "text": "\"I used to wake up early, but not anymore.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I'm getting used to waking up early.\"",
                      "correct": false,
                      "why": "Fala de um processo em andamento."
                    },
                    {
                      "text": "\"I wake up early every day now.\"",
                      "correct": false,
                      "why": "Fala do presente."
                    }
                  ],
                  "feedback": "Muito bem! \"Used to wake up ... but not anymore\" fecha a ideia de um hábito que acabou.",
                  "skill": "Distinguir hábito do passado, costume atual e processo de adaptação."
                },
                {
                  "block": "b3",
                  "id": "ut-06",
                  "title": "ESCOLHA A MELHOR INTERPRETAÇÃO",
                  "level": 2,
                  "tags": [
                    "trabalho"
                  ],
                  "situation": "Tom mostra a um amigo o prédio onde trabalha.",
                  "lines": [
                    {
                      "who": "Tom",
                      "text": "This building used to be a hospital. Now it's offices."
                    }
                  ],
                  "question": "Qual pista reforça que \"used to be\" fala de algo que já mudou?",
                  "options": [
                    {
                      "text": "\"Now it's offices\" mostra o presente diferente.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"This building\" mostra que ele está dentro.",
                      "correct": false,
                      "why": "Isso só aponta o prédio."
                    },
                    {
                      "text": "\"a hospital\" prova que ainda é hospital.",
                      "correct": false,
                      "why": "O \"Now\" mostra que não é mais."
                    },
                    {
                      "text": "\"offices\" prova que nunca foi hospital.",
                      "correct": false,
                      "why": "\"Used to be\" diz que foi hospital antes."
                    }
                  ],
                  "feedback": "Correto! O \"Now\" no fim faz o contraste: antes era hospital, hoje são escritórios.",
                  "skill": "Usar mais de uma pista para construir uma interpretação."
                },
                {
                  "block": "b4",
                  "id": "ut-07",
                  "title": "O TRECHO REVELADOR",
                  "level": 2,
                  "tags": [
                    "infância"
                  ],
                  "situation": "Ivo fala sobre os verões da infância.",
                  "lines": [
                    {
                      "who": "Ivo",
                      "text": "We spent every summer at my uncle's farm. I used to wake up at 5 a.m. to feed the horses, but now I can't even imagine it."
                    }
                  ],
                  "question": "Qual trecho é a pista mais forte de que Ivo fala de uma rotina do passado?",
                  "options": [
                    {
                      "text": "\"We spent every summer at my uncle's farm.\"",
                      "correct": false,
                      "why": "Dá o cenário, mas a rotina está no trecho com a expressão."
                    },
                    {
                      "text": "\"I used to wake up at 5 a.m. to feed the horses\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"the horses\"",
                      "correct": false,
                      "why": "É só um detalhe."
                    },
                    {
                      "text": "\"my uncle's farm\"",
                      "correct": false,
                      "why": "É só o lugar."
                    }
                  ],
                  "feedback": "Isso mesmo! \"Used to wake up\" marca a rotina; \"but now I can't even imagine it\" reforça que acabou.",
                  "skill": "Localizar evidências textuais que sustentam uma interpretação."
                },
                {
                  "block": "b4",
                  "id": "ut-08",
                  "title": "A PISTA ESTÁ NO DIÁLOGO",
                  "level": 2,
                  "tags": [
                    "música"
                  ],
                  "situation": "Nina elogia o piano do Pedro.",
                  "lines": [
                    {
                      "who": "Nina",
                      "text": "You play the piano so well! Do you still practice?"
                    },
                    {
                      "who": "Pedro",
                      "text": "Not really. I used to practice every day, but I got busy with work."
                    }
                  ],
                  "question": "Qual informação mostra que Pedro já não pratica todo dia?",
                  "options": [
                    {
                      "text": "Ele diz que pratica todo dia agora.",
                      "correct": false,
                      "why": "Ele diz o contrário."
                    },
                    {
                      "text": "Ele diz \"Not really\" e que ficou ocupado com o trabalho.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele diz que nunca estudou piano.",
                      "correct": false,
                      "why": "Ele diz que praticava todo dia."
                    },
                    {
                      "text": "Ele diz que a Nina toca bem.",
                      "correct": false,
                      "why": "Quem elogia é a Nina."
                    }
                  ],
                  "feedback": "Correto! \"Not really\" responde que não, e \"I got busy with work\" explica por que o hábito acabou.",
                  "skill": "Relacionar uma fala à informação anterior ou posterior no diálogo."
                },
                {
                  "block": "b5",
                  "id": "ut-09",
                  "title": "UMA MENSAGEM",
                  "level": 2,
                  "tags": [
                    "escola"
                  ],
                  "situation": "Uma mensagem sobre cadernos antigos.",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Hi, Gabi! I found our old school notebooks. We used to pass notes in class, and Mr. Silva used to pretend he didn't see us. Now I'm used to sending emails all day, so handwriting feels strange!"
                    }
                  ],
                  "question": "Qual resumo representa melhor a mensagem?",
                  "options": [
                    {
                      "text": "A pessoa lembra hábitos do tempo de escola que já passaram e hoje está acostumada com e-mails.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "A pessoa ainda passa bilhetes na aula.",
                      "correct": false,
                      "why": "\"Used to pass notes\" fala do passado."
                    },
                    {
                      "text": "A pessoa não lembra nada da escola.",
                      "correct": false,
                      "why": "Ela conta várias lembranças."
                    },
                    {
                      "text": "A pessoa está começando a se acostumar com escrever à mão.",
                      "correct": false,
                      "why": "Ela diz que a escrita à mão parece estranha hoje."
                    }
                  ],
                  "feedback": "Excelente! Duas estruturas aparecem: \"used to pass\" (hábito antigo) e \"I'm used to sending\" (acostumada hoje).",
                  "skill": "Interpretar uma mensagem completa, reunindo diferentes pistas."
                },
                {
                  "block": "b5",
                  "id": "ut-10",
                  "title": "INTERPRETE SEM A EXPRESSÃO",
                  "level": 3,
                  "tags": [
                    "bairro"
                  ],
                  "situation": "Uma pessoa conta como era a rua onde cresceu:",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Back then, kids played in the street until dark, and everyone knew everyone. Now there's traffic all day and nobody even says hello."
                    }
                  ],
                  "question": "Mesmo sem usar \"used to\", qual ideia a pessoa expressa?",
                  "options": [
                    {
                      "text": "Lembra como a rua era antigamente e como mudou.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Descreve a rua exatamente como é hoje.",
                      "correct": false,
                      "why": "\"Back then\" e \"Now\" mostram o contraste entre antes e hoje."
                    },
                    {
                      "text": "Diz que está acostumada ao trânsito.",
                      "correct": false,
                      "why": "O trânsito aparece como mudança, não como algo a que ela se acostumou."
                    },
                    {
                      "text": "Planeja voltar a brincar na rua.",
                      "correct": false,
                      "why": "Não há plano: é uma lembrança."
                    }
                  ],
                  "feedback": "Correto! \"Back then\" e \"Now\" carregam a mesma ideia de \"used to\": era assim, hoje não é mais.",
                  "skill": "Transferir a compreensão do significado para uma situação em que a expressão-alvo não aparece."
                },
                {
                  "block": "b1",
                  "id": "ut-11",
                  "title": "O BAIRRO ANTIGO",
                  "level": 1,
                  "tags": [
                    "infância"
                  ],
                  "situation": "Rosa fala da infância.",
                  "lines": [
                    {
                      "who": "Rosa",
                      "text": "When I was a kid, we used to play outside until the streetlights came on."
                    }
                  ],
                  "question": "O que Rosa expressa?",
                  "options": [
                    {
                      "text": "Um hábito da infância que já não acontece.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Algo que ela faz hoje todos os dias.",
                      "correct": false,
                      "why": "\"Used to\" fala do passado."
                    },
                    {
                      "text": "Um plano para o futuro.",
                      "correct": false,
                      "why": "\"When I was a kid\" aponta para o passado."
                    },
                    {
                      "text": "Algo que ela fez uma única vez.",
                      "correct": false,
                      "why": "\"Used to\" descreve hábito, não um fato isolado."
                    }
                  ],
                  "feedback": "Muito bem! \"Used to play\" descreve um hábito do passado.",
                  "skill": "Reconhecer hábito passado."
                },
                {
                  "block": "b1",
                  "id": "ut-12",
                  "title": "O NOVO ANO",
                  "level": 1,
                  "tags": [
                    "saúde"
                  ],
                  "situation": "Henri fala da alimentação.",
                  "lines": [
                    {
                      "who": "Henri",
                      "text": "I used to eat fast food every day, but I stopped last year."
                    }
                  ],
                  "question": "Qual é a melhor interpretação?",
                  "options": [
                    {
                      "text": "Ele tinha esse hábito, mas não o tem mais.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele ainda come fast food todos os dias.",
                      "correct": false,
                      "why": "\"But I stopped\" mostra que acabou."
                    },
                    {
                      "text": "Ele está se acostumando com fast food.",
                      "correct": false,
                      "why": "\"Used to + verbo\" é hábito passado; estar acostumado é \"be used to\"."
                    },
                    {
                      "text": "Ele nunca comeu fast food.",
                      "correct": false,
                      "why": "Ele diz que comia."
                    }
                  ],
                  "feedback": "Muito bem! \"Used to eat\" mais \"but I stopped\" fecham o contraste entre antes e hoje.",
                  "skill": "Reconhecer hábito passado."
                },
                {
                  "block": "b1",
                  "id": "ut-13",
                  "title": "O CABELO COMPRIDO",
                  "level": 1,
                  "tags": [
                    "família"
                  ],
                  "situation": "Um pai mostra uma foto antiga.",
                  "lines": [
                    {
                      "who": "Pai",
                      "text": "Look at this photo. I used to have long hair!"
                    }
                  ],
                  "question": "O que ele expressa?",
                  "options": [
                    {
                      "text": "Antes tinha cabelo comprido; hoje não tem.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Hoje ele tem cabelo comprido.",
                      "correct": false,
                      "why": "\"Used to have\" é passado."
                    },
                    {
                      "text": "Ele quer deixar o cabelo crescer.",
                      "correct": false,
                      "why": "Não há desejo futuro na frase."
                    },
                    {
                      "text": "Ele está se acostumando a ter cabelo comprido.",
                      "correct": false,
                      "why": "\"Used to have\" não fala de se acostumar."
                    }
                  ],
                  "feedback": "Muito bem! \"Used to have\" mostra um estado do passado que mudou.",
                  "skill": "Reconhecer estado passado."
                },
                {
                  "block": "b2",
                  "id": "ut-14",
                  "title": "AGORA JÁ ESTÁ ACOSTUMADO",
                  "level": 2,
                  "tags": [
                    "rotina"
                  ],
                  "situation": "Dois colegas falam de rotina.",
                  "lines": [
                    {
                      "who": "Kim",
                      "text": "Wow, you wake up at 5 every day?"
                    },
                    {
                      "who": "Dev",
                      "text": "I didn't use to, but now I'm used to it."
                    }
                  ],
                  "question": "O que a frase de Dev mostra?",
                  "options": [
                    {
                      "text": "Antes não acordava cedo, mas hoje já se acostumou.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele sempre acordou às 5.",
                      "correct": false,
                      "why": "\"Didn't use to\" diz que antes não era assim."
                    },
                    {
                      "text": "Ele ainda não se acostumou.",
                      "correct": false,
                      "why": "\"Now I'm used to it\" diz que já se acostumou."
                    },
                    {
                      "text": "Ele acorda tarde.",
                      "correct": false,
                      "why": "Ele fala de acordar às 5."
                    }
                  ],
                  "feedback": "Muito bem! \"Didn't use to\" (passado) e \"am used to\" (hoje) aparecem juntos.",
                  "skill": "Distinguir used to de be used to."
                },
                {
                  "block": "b2",
                  "id": "ut-15",
                  "title": "O ÔNIBUS",
                  "level": 2,
                  "tags": [
                    "transporte"
                  ],
                  "situation": "Dois colegas falam do caminho para o trabalho.",
                  "lines": [
                    {
                      "who": "Nina",
                      "text": "Do you take the bus to work?"
                    },
                    {
                      "who": "Ivo",
                      "text": "I used to take the bus, but now I ride my bike."
                    }
                  ],
                  "question": "O que \"used to take the bus\" indica?",
                  "options": [
                    {
                      "text": "Antes ele ia de ônibus; agora vai de bicicleta.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele vai de ônibus hoje.",
                      "correct": false,
                      "why": "\"Now I ride my bike\" mostra que mudou."
                    },
                    {
                      "text": "Ele está se acostumando ao ônibus.",
                      "correct": false,
                      "why": "\"Used to take\" não é se acostumar."
                    },
                    {
                      "text": "Ele nunca usou ônibus.",
                      "correct": false,
                      "why": "Ele usava."
                    }
                  ],
                  "feedback": "Correto! \"Used to\" mais \"now\" mostram claramente a mudança.",
                  "skill": "Usar o contraste antes/agora."
                },
                {
                  "block": "b2",
                  "id": "ut-16",
                  "title": "A LETRA MELHOROU",
                  "level": 2,
                  "tags": [
                    "escola"
                  ],
                  "situation": "Uma professora elogia a letra de uma aluna.",
                  "lines": [
                    {
                      "who": "Professora",
                      "text": "Your handwriting is neater than before."
                    },
                    {
                      "who": "Lu",
                      "text": "Thanks! I used to write really messily."
                    }
                  ],
                  "question": "O que se conclui sobre a letra da Lu?",
                  "options": [
                    {
                      "text": "Melhorou: antes era bagunçada, agora é mais organizada.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Continua bagunçada.",
                      "correct": false,
                      "why": "A professora elogia e Lu diz que \"used to\" ser bagunçada."
                    },
                    {
                      "text": "Piorou.",
                      "correct": false,
                      "why": "A professora diz que está mais organizada."
                    },
                    {
                      "text": "Ela nunca escreveu à mão.",
                      "correct": false,
                      "why": "Ela fala da própria letra."
                    }
                  ],
                  "feedback": "Muito bem! \"Used to write messily\" é o estado antigo, que mudou.",
                  "skill": "Inferir a mudança."
                },
                {
                  "block": "b3",
                  "id": "ut-17",
                  "title": "HÁBITO QUE ACABOU",
                  "level": 1,
                  "tags": [
                    "lazer"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Qual frase fala de um hábito que não existe mais?",
                  "options": [
                    {
                      "text": "\"We used to visit the lake every weekend.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"We are used to the cold weather by the lake.\"",
                      "correct": false,
                      "why": "Fala de estar acostumado hoje."
                    },
                    {
                      "text": "\"We visited the lake yesterday.\"",
                      "correct": false,
                      "why": "É um fato isolado, não um hábito."
                    },
                    {
                      "text": "\"We are going to visit the lake.\"",
                      "correct": false,
                      "why": "É futuro."
                    }
                  ],
                  "feedback": "Muito bem! \"Used to + verbo\" fala de hábito do passado.",
                  "skill": "Distinguir hábito passado de outras ideias."
                },
                {
                  "block": "b3",
                  "id": "ut-18",
                  "title": "USED TO X WOULD",
                  "level": 3,
                  "tags": [
                    "família"
                  ],
                  "situation": "Um avô conta como era antes.",
                  "lines": [
                    {
                      "who": "Vovô",
                      "text": "We used to live in a small house, and every night we would sit outside and tell stories."
                    }
                  ],
                  "question": "O que \"used to\" e \"would\" mostram juntos?",
                  "options": [
                    {
                      "text": "Os dois falam do passado; \"used to\" serve para estados e hábitos, \"would\" para ações repetidas.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Que a família ainda faz isso.",
                      "correct": false,
                      "why": "Ambos falam do passado."
                    },
                    {
                      "text": "Que \"would\" fala do futuro.",
                      "correct": false,
                      "why": "Aqui \"would\" descreve hábito passado."
                    },
                    {
                      "text": "Que \"used to\" só serve para ações isoladas.",
                      "correct": false,
                      "why": "O contrário: serve para hábitos e estados."
                    }
                  ],
                  "feedback": "Muito bem! \"Used to live\" (estado) e \"would sit\" (ação repetida) pintam o passado.",
                  "skill": "Comparar used to e would."
                },
                {
                  "block": "b3",
                  "id": "ut-19",
                  "title": "USED TO OU BE USED TO?",
                  "level": 2,
                  "tags": [
                    "dia a dia"
                  ],
                  "situation": "",
                  "lines": [],
                  "question": "Em qual frase \"used to\" fala de um costume ANTIGO (e não de estar acostumado)?",
                  "options": [
                    {
                      "text": "\"He used to drive a taxi.\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"He is used to driving at night.\"",
                      "correct": false,
                      "why": "Fala de estar acostumado hoje."
                    },
                    {
                      "text": "\"She is getting used to the new job.\"",
                      "correct": false,
                      "why": "Fala de se acostumar."
                    },
                    {
                      "text": "\"They are used to waking up early.\"",
                      "correct": false,
                      "why": "Fala de estar acostumado."
                    }
                  ],
                  "feedback": "Muito bem! \"Used to + verbo\" é passado; \"be used to + -ing\" é costume atual.",
                  "skill": "Distinguir as duas estruturas."
                },
                {
                  "block": "b4",
                  "id": "ut-20",
                  "title": "O QUE MUDOU",
                  "level": 2,
                  "tags": [
                    "escola"
                  ],
                  "situation": "Oto fala do avô.",
                  "lines": [
                    {
                      "who": "Oto",
                      "text": "My grandfather used to walk five miles to school. Nowadays kids complain if the bus is two minutes late!"
                    }
                  ],
                  "question": "Qual trecho mostra que a situação de hoje é diferente?",
                  "options": [
                    {
                      "text": "\"Nowadays kids complain if the bus is two minutes late\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"walk five miles\"",
                      "correct": false,
                      "why": "Mostra o passado, não a diferença de hoje."
                    },
                    {
                      "text": "\"to school\"",
                      "correct": false,
                      "why": "Só informa o destino."
                    },
                    {
                      "text": "\"My grandfather\"",
                      "correct": false,
                      "why": "Só diz quem é."
                    }
                  ],
                  "feedback": "Muito bem! \"Nowadays\" abre o contraste com o passado.",
                  "skill": "Achar a pista de contraste."
                },
                {
                  "block": "b4",
                  "id": "ut-21",
                  "title": "O CACHORRO NOVO",
                  "level": 2,
                  "tags": [
                    "lazer"
                  ],
                  "situation": "Dois amigos se encontram.",
                  "lines": [
                    {
                      "who": "Fay",
                      "text": "You're so tan! Do you still go to the beach every weekend?"
                    },
                    {
                      "who": "Zed",
                      "text": "No, I used to, but then I got a puppy and now weekends are for the dog park."
                    }
                  ],
                  "question": "Qual informação explica por que Zed deixou o hábito?",
                  "options": [
                    {
                      "text": "Ele arrumou um cachorro.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele ficou bronzeado.",
                      "correct": false,
                      "why": "Isso é o que a Fay notou, não o motivo."
                    },
                    {
                      "text": "Fay perguntou do bronzeado.",
                      "correct": false,
                      "why": "É só o comentário dela."
                    },
                    {
                      "text": "A praia fechou.",
                      "correct": false,
                      "why": "Não aparece no texto."
                    }
                  ],
                  "feedback": "Muito bem! \"Then I got a puppy\" é a causa da mudança de rotina.",
                  "skill": "Achar a causa da mudança."
                },
                {
                  "block": "b4",
                  "id": "ut-22",
                  "title": "A FOTO AOS DEZ ANOS",
                  "level": 3,
                  "tags": [
                    "infância"
                  ],
                  "situation": "Uma pessoa mostra uma foto antiga.",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "In this photo I'm ten. I used to wear glasses, but I had surgery at fifteen. I hated those frames, to be honest."
                    }
                  ],
                  "question": "Qual trecho é a pista de que o hábito terminou?",
                  "options": [
                    {
                      "text": "\"I had surgery at fifteen\"",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "\"I'm ten\"",
                      "correct": false,
                      "why": "Só informa a idade na foto."
                    },
                    {
                      "text": "\"I hated those frames\"",
                      "correct": false,
                      "why": "Mostra um sentimento, não o fim do hábito."
                    },
                    {
                      "text": "\"In this photo\"",
                      "correct": false,
                      "why": "Só situa a foto."
                    }
                  ],
                  "feedback": "Muito bem! A cirurgia explica por que ela parou de usar óculos.",
                  "skill": "Achar a pista de fim de hábito."
                },
                {
                  "block": "b5",
                  "id": "ut-23",
                  "title": "A CASA NA ÁRVORE",
                  "level": 2,
                  "tags": [
                    "infância"
                  ],
                  "situation": "Uma mensagem a um amigo de infância.",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Hi, Jules! I found our old tree house photos. Remember how we used to spend whole summers up there? We used to swap comics and eat warm sandwiches. Now I live in the city and I'm used to loud traffic, but sometimes I miss the quiet."
                    }
                  ],
                  "question": "Qual resumo representa melhor a mensagem?",
                  "options": [
                    {
                      "text": "Ele lembra os verões da infância e, hoje, já se acostumou ao barulho da cidade, mas sente saudade da calma.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Ele ainda passa os verões na casa da árvore.",
                      "correct": false,
                      "why": "\"Used to spend\" fala do passado."
                    },
                    {
                      "text": "Ele ainda não se acostumou ao barulho da cidade.",
                      "correct": false,
                      "why": "\"I'm used to loud traffic\" diz que se acostumou."
                    },
                    {
                      "text": "Ele nunca morou perto de uma casa na árvore.",
                      "correct": false,
                      "why": "Ele conta que passavam verões lá."
                    }
                  ],
                  "feedback": "Muito bem! O texto mistura \"used to\" (passado) e \"am used to\" (hoje) para contrastar infância e vida atual.",
                  "skill": "Reunir pistas de dois usos diferentes."
                },
                {
                  "block": "b5",
                  "id": "ut-24",
                  "title": "SEM A EXPRESSÃO: OS DOMINGOS",
                  "level": 3,
                  "tags": [
                    "família"
                  ],
                  "situation": "Uma pessoa lembra dos domingos em família:",
                  "lines": [
                    {
                      "who": "Texto",
                      "text": "Ten years ago, the whole family gathered at my grandma's every Sunday. Today everyone is busy, and we only meet at weddings and funerals."
                    }
                  ],
                  "question": "Mesmo sem usar \"used to\", qual ideia a pessoa expressa?",
                  "options": [
                    {
                      "text": "Um costume familiar do passado que acabou.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Uma rotina atual.",
                      "correct": false,
                      "why": "\"Today everyone is busy\" mostra que não é mais assim."
                    },
                    {
                      "text": "Uma promessa futura.",
                      "correct": false,
                      "why": "O texto fala do passado e do presente."
                    },
                    {
                      "text": "Um acontecimento de um dia só.",
                      "correct": false,
                      "why": "\"Every Sunday\" mostra repetição."
                    }
                  ],
                  "feedback": "Muito bem! \"Ten years ago ... every Sunday\" e \"Today\" desenham o antes e o depois.",
                  "skill": "Inferir hábito passado sem a expressão."
                },
                {
                  "block": "b5",
                  "id": "ut-25",
                  "title": "TRÊS TEMPOS NA MESMA FALA",
                  "level": 3,
                  "tags": [
                    "rotina"
                  ],
                  "situation": "Pam fala da rotina dela e do colega de quarto.",
                  "lines": [
                    {
                      "who": "Pam",
                      "text": "I used to hate mornings. Now I'm used to getting up at six, and it doesn't bother me anymore. My roommate didn't use to wake up before nine, but he's getting used to my alarm."
                    }
                  ],
                  "question": "Qual resumo representa melhor a fala?",
                  "options": [
                    {
                      "text": "Pam odiava as manhãs e hoje já se acostumou; o colega antes dormia até mais tarde e está se acostumando.",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "Pam ainda odeia manhãs.",
                      "correct": false,
                      "why": "\"It doesn't bother me anymore\" diz o contrário."
                    },
                    {
                      "text": "O colega sempre acordou cedo.",
                      "correct": false,
                      "why": "\"Didn't use to wake up before nine\" diz que antes não acordava."
                    },
                    {
                      "text": "Pam nunca acordou cedo.",
                      "correct": false,
                      "why": "Ela acorda às seis."
                    }
                  ],
                  "feedback": "Muito bem! Três estruturas: \"used to\" (antes), \"am used to\" (já acostumada) e \"getting used to\" (acostumando).",
                  "skill": "Distinguir used to, be used to e get used to."
                }
              ],
              "drawPerBlock": 2
            },
            {
              "type": "sentence",
              "tag": "🧩 FASE 5: CONSTRUA A FRASE",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Monte a frase tocando nas peças. Atenção: há peças a mais, nem todas entram. O objetivo não é só acertar a ordem, é entender por que cada peça fica no lugar dela.",
              "question": "Construa a frase: “Eu costumava morar perto da praia.”",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "thinkQs": [
                "Que peça abre a frase?",
                "“Used” fica sozinho ou acompanhado de “to”?",
                "Depois de “used to”, o verbo fica em -ing ou na forma base?",
                "O lugar vem antes ou depois do verbo?"
              ],
              "targetBlocks": [
                "I",
                "used",
                "to",
                "live",
                "near",
                "the",
                "beach"
              ],
              "availableBlocks": [
                "I",
                "used",
                "to",
                "live",
                "near",
                "the",
                "beach",
                "living"
              ],
              "pieceNotes": {
                "living": "<strong>living</strong> não entra: depois de used to vem o verbo na forma base (live). “Living” pertence a outra estrutura, be used to (estar acostumado)."
              },
              "explain": [
                {
                  "pieces": "I",
                  "why": "O sujeito abre a frase."
                },
                {
                  "pieces": "used to",
                  "why": "Bloco fixo e já no passado: não precisa de did nem de outro auxiliar."
                },
                {
                  "pieces": "live",
                  "why": "Depois de used to vem o verbo na forma base: live."
                },
                {
                  "pieces": "near the beach",
                  "why": "O lugar vem depois do verbo."
                }
              ],
              "feedback": {
                "anchor": "Montagem: <strong>I used to live near the beach</strong>. O passado já está no bloco <b>used to</b>; o verbo seguinte fica na forma base.",
                "usageDetail": "Estrutura: <b>sujeito + used to + verbo na forma base</b>. Na negativa e na pergunta o inglês usa <b>didn't use to</b> (sem o d). <b>Be used to + -ing</b> é outra coisa: estar acostumado."
              }
            },
            {
              "type": "choice",
              "tag": "💬 FASE 6: COMPLETE A CONVERSA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Gabi",
              "chatMessage": "You play the guitar so well!<br><b>Você:</b> Thanks! [ ... ]",
              "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
              "question": "Qual resposta completa a conversa do jeito mais natural?",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "options": [
                {
                  "text": "I used to play in a band.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Eu costumava tocar em uma banda."
                },
                {
                  "text": "I use to play in a band.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Faltou o -d.",
                  "diffReason": "<strong>FALTOU O -D.</strong> No afirmativo é \"used to\", sempre com -d.",
                  "errType": "forma"
                },
                {
                  "text": "I'm used to play in a band.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Estou acostumado a tocar.",
                  "diffReason": "<strong>SENTIDO E FORMA.</strong> \"Be used to\" fala de hoje e pede -ing: I'm used to playing.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "A conversa fala de uma fase antiga: <strong>I used to play in a band</strong>.",
                "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be): é um hábito ou estado do passado que acabou."
              }
            },
            {
              "type": "choice",
              "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
              "isResponseBuilder": true,
              "showTimeline": true,
              "timelineBadge": "HOJE, JÁ NORMAL PRA VOCÊ",
              "timelineText": "Você se mudou para um apartamento perto de uma linha de trem. No início o barulho te tirava do sério, mas já faz 2 anos e hoje você nem percebe mais.",
              "context": "Um visitante pergunta: \"Como você aguenta esse barulho de trem?!\"",
              "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
              "formula": "be used to + substantivo/V-ing",
              "options": [
                {
                  "text": "Honestly, I'm used to the noise now.",
                  "correct": true,
                  "ptMeaning": "Sinceramente, já estou acostumado(a) com o barulho."
                },
                {
                  "text": "Honestly, I used to the noise now.",
                  "correct": false,
                  "diffReason": "Faltou o verbo \"be\" (am/is/are) antes de \"used to\" — sem ele, a frase fica incompleta e sem sentido."
                },
                {
                  "text": "Honestly, I used to be bothered by the noise now.",
                  "correct": false,
                  "diffReason": "Isso mistura tempos de forma confusa e ainda contradiz \"now\" (agora). Para o presente, \"be used to\" é a estrutura direta."
                }
              ],
              "feedback": {
                "anchor": "Sob pressão de tempo, lembre: se é sobre o presente (\"hoje eu já...\"), é <b>be used to</b>. Se é sobre o passado que acabou (\"antes eu...\"), é só <b>used to</b>."
              }
            },
            {
              "type": "rephrase",
              "tag": "🔁 FASE 8: MESMA IDEIA",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Não basta a frase estar correta: ela precisa continuar dizendo o que se queria dizer. São 5 desafios, um de cada tipo. Atenção: algumas respostas são parecidas, mas só uma é exata.",
              "question": "Preserve a ideia.",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "passRate": 0.7,
              "modes": {
                "reformule": {
                  "title": "Reformule sem mudar",
                  "icon": "🔁",
                  "prompt": "Qual alternativa preserva a ideia original?",
                  "goal": "Escolher uma frase equivalente em significado."
                },
                "corrija": {
                  "title": "Corrija sem alterar a intenção",
                  "icon": "🛠️",
                  "prompt": "Qual versão corrige o erro e continua dizendo o que a pessoa quis dizer?",
                  "goal": "Reparar a gramática mantendo a intenção."
                },
                "intrusa": {
                  "title": "Encontre a intrusa",
                  "icon": "🕵️",
                  "prompt": "Três frases dizem a mesma coisa. Qual delas muda o sentido?",
                  "goal": "Identificar a opção que muda sutilmente o significado."
                },
                "duas": {
                  "title": "Duas formas, mesma ideia",
                  "icon": "↔️",
                  "prompt": "Qual frase comunica a mesma ideia de outro jeito?",
                  "goal": "Reconhecer formas diferentes que comunicam uma ideia semelhante."
                },
                "contexto": {
                  "title": "Preservação contextual",
                  "icon": "🎭",
                  "prompt": "Qual reescrita mantém a intenção e se encaixa no tom pedido?",
                  "goal": "Reescrever uma fala sem perder o tom nem a intenção."
                }
              },
              "rounds": [
                {
                  "mode": "reformule",
                  "originalMeaning": "Eu costumava morar perto da praia.",
                  "originalSentence": "I used to live near the beach.",
                  "acceptedAnswers": [
                    "I lived near the beach back then, but not anymore.",
                    "I used to live by the beach."
                  ],
                  "options": [
                    {
                      "text": "I lived near the beach back then, but not anymore.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I lived near the beach once.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: situa no passado, mas não deixa claro o estado que durou e mudou."
                    },
                    {
                      "text": "I'm used to living near the beach.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: estou acostumado, e não é mais passado."
                    },
                    {
                      "text": "I live near the beach.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: ainda moro lá."
                    }
                  ],
                  "note": "“Used to” já carrega o contraste com hoje.",
                  "skill": "Separar equivalência exata de aproximada."
                },
                {
                  "mode": "reformule",
                  "originalMeaning": "Ele costumava jogar futebol toda semana.",
                  "originalSentence": "He used to play soccer every week.",
                  "acceptedAnswers": [
                    "He played soccer every week back then, but he doesn't now.",
                    "He used to play soccer weekly."
                  ],
                  "options": [
                    {
                      "text": "He played soccer every week back then, but he doesn't now.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "He played soccer last week.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: fala de um jogo no passado, mas perde o hábito."
                    },
                    {
                      "text": "He is used to playing soccer every week.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: já está acostumado."
                    },
                    {
                      "text": "He is going to play soccer every week.",
                      "fit": "",
                      "correct": false,
                      "why": "Futuro: ainda não aconteceu."
                    }
                  ],
                  "note": "O hábito é a chave.",
                  "skill": "Separar equivalência exata de aproximada."
                },
                {
                  "mode": "reformule",
                  "originalMeaning": "Nós não costumávamos gostar de café.",
                  "originalSentence": "We didn't use to like coffee.",
                  "acceptedAnswers": [
                    "We didn't like coffee in the past, but that has changed.",
                    "We never used to like coffee."
                  ],
                  "options": [
                    {
                      "text": "We didn't like coffee in the past, but that has changed.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We don't like coffee.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: nega o gosto, mas no presente, sem o contraste com o passado."
                    },
                    {
                      "text": "We aren't used to coffee.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: não estamos acostumados."
                    },
                    {
                      "text": "We didn't drink coffee yesterday.",
                      "fit": "",
                      "correct": false,
                      "why": "Fato isolado: não é um hábito."
                    }
                  ],
                  "note": "Na negativa, “didn't use to” (sem o d).",
                  "skill": "Separar equivalência exata de aproximada."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Eu costumava morar na cidade.",
                  "originalSentence": "I use to live in the city.",
                  "acceptedAnswers": [
                    "I used to live in the city.",
                    "I lived in the city back then."
                  ],
                  "options": [
                    {
                      "text": "I used to live in the city.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I lived in the city.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: situa no passado, mas perde o ar de hábito ou estado que mudou."
                    },
                    {
                      "text": "I'm used to living in the city.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: acostumado."
                    },
                    {
                      "text": "I used to living in the city.",
                      "fit": "",
                      "correct": false,
                      "why": "Continua errada: depois de used to vem o verbo base."
                    }
                  ],
                  "note": "Faltava o “d” de used.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Ela não costumava ser tímida.",
                  "originalSentence": "She didn't used to be shy.",
                  "acceptedAnswers": [
                    "She didn't use to be shy.",
                    "She never used to be shy."
                  ],
                  "options": [
                    {
                      "text": "She didn't use to be shy.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "She wasn't shy.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: nega, mas sem o contraste com o presente."
                    },
                    {
                      "text": "She isn't used to being shy.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: troca o sentido."
                    },
                    {
                      "text": "She doesn't use to be shy.",
                      "fit": "",
                      "correct": false,
                      "why": "Continua errada: o passado precisa de didn't."
                    }
                  ],
                  "note": "Na negativa, o “d” sai de used.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "corrija",
                  "originalMeaning": "Eles costumavam jogar bola depois da aula.",
                  "originalSentence": "They used to playing ball after class.",
                  "acceptedAnswers": [
                    "They used to play ball after class.",
                    "They played ball after class back then."
                  ],
                  "options": [
                    {
                      "text": "They used to play ball after class.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "They played ball after class.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: situa no passado, mas perde o hábito."
                    },
                    {
                      "text": "They are used to playing ball after class.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: acostumados."
                    },
                    {
                      "text": "They use to playing ball after class.",
                      "fit": "",
                      "correct": false,
                      "why": "Continua errada."
                    }
                  ],
                  "note": "Depois de used to vem o verbo na forma base.",
                  "skill": "Corrigir forma sem mexer na intenção."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Um hábito que acabou.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "I used to run every morning.",
                    "I ran every morning back then.",
                    "I would run every morning when I was young."
                  ],
                  "options": [
                    {
                      "text": "I'm used to running every morning.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: fala de estar acostumado no presente, não de um hábito que acabou."
                    },
                    {
                      "text": "I used to run every morning.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I ran every morning back then.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "I would run every morning when I was young.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "Be used to e used to são estruturas diferentes.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Um estado que mudou.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "She used to be shy.",
                    "She was shy back then, but not anymore.",
                    "She was shy as a kid, but she isn't now."
                  ],
                  "options": [
                    {
                      "text": "She has always been shy.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: diz que nunca mudou."
                    },
                    {
                      "text": "She used to be shy.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "She was shy back then, but not anymore.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "She was shy as a kid, but she isn't now.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "O contraste com hoje faz parte do sentido.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "intrusa",
                  "originalMeaning": "Um costume antigo.",
                  "originalSentence": "",
                  "acceptedAnswers": [
                    "We used to eat there every Friday.",
                    "We ate there every Friday back then.",
                    "We would eat there every Friday."
                  ],
                  "options": [
                    {
                      "text": "We ate there last Friday.",
                      "fit": "E",
                      "correct": true,
                      "why": "É a intrusa: fala de um dia só, não de um costume."
                    },
                    {
                      "text": "We used to eat there every Friday.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "We ate there every Friday back then.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    },
                    {
                      "text": "We would eat there every Friday.",
                      "fit": "",
                      "correct": false,
                      "why": "Diz a mesma ideia da original. A intrusa é a que muda o sentido."
                    }
                  ],
                  "note": "Hábito não é fato isolado.",
                  "skill": "Notar mudança sutil de sentido."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Eu fumava, mas parei.",
                  "originalSentence": "I used to smoke.",
                  "acceptedAnswers": [
                    "I smoked in the past, but I quit.",
                    "I was a smoker, but I quit."
                  ],
                  "options": [
                    {
                      "text": "I smoked in the past, but I quit.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I smoked once.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: foi uma vez; perde o hábito."
                    },
                    {
                      "text": "I'm used to smoking.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: acostumado."
                    },
                    {
                      "text": "I'm going to smoke.",
                      "fit": "",
                      "correct": false,
                      "why": "Futuro."
                    }
                  ],
                  "note": "O contraste com o presente é parte da ideia.",
                  "skill": "Reconhecer a mesma ideia em outra forma."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Eles moravam ao lado, mas se mudaram.",
                  "originalSentence": "They used to live next door.",
                  "acceptedAnswers": [
                    "They lived next door back then, but they moved.",
                    "They were our neighbors before they moved."
                  ],
                  "options": [
                    {
                      "text": "They lived next door back then, but they moved.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "They lived next door for a year.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: dá um período, mas perde a ideia de que mudou."
                    },
                    {
                      "text": "They are used to living next door.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: acostumados."
                    },
                    {
                      "text": "They will live next door.",
                      "fit": "",
                      "correct": false,
                      "why": "Futuro."
                    }
                  ],
                  "note": "Used to já diz que acabou.",
                  "skill": "Reconhecer a mesma ideia em outra forma."
                },
                {
                  "mode": "duas",
                  "originalMeaning": "Antes ele não usava óculos, agora usa.",
                  "originalSentence": "He didn't use to wear glasses.",
                  "acceptedAnswers": [
                    "He didn't wear glasses back then, but he does now.",
                    "He never used to wear glasses."
                  ],
                  "options": [
                    {
                      "text": "He didn't wear glasses back then, but he does now.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "He doesn't wear glasses.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: nega, mas no presente."
                    },
                    {
                      "text": "He isn't used to wearing glasses.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: ainda não se acostumou."
                    },
                    {
                      "text": "He wore glasses yesterday.",
                      "fit": "",
                      "correct": false,
                      "why": "Fato isolado."
                    }
                  ],
                  "note": "Mantém o contraste entre antes e agora.",
                  "skill": "Reconhecer a mesma ideia em outra forma."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Falar de uma experiência antiga, de forma profissional.",
                  "originalSentence": "I did customer service stuff before.",
                  "acceptedAnswers": [
                    "I used to work in customer service before joining my current company.",
                    "I previously worked in customer service."
                  ],
                  "options": [
                    {
                      "text": "I used to work in customer service before joining my current company.",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "I worked in customer service once.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: situa no passado, mas é vaga e pouco profissional."
                    },
                    {
                      "text": "I'm used to customer service.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: acostumado, não é experiência anterior."
                    },
                    {
                      "text": "I will work in customer service.",
                      "fit": "",
                      "correct": false,
                      "why": "Futuro."
                    }
                  ],
                  "note": "Mostra o passado e mantém o tom profissional.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "Entrevista de emprego."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Lembrar do passado, com nostalgia.",
                  "originalSentence": "We hung out at that park a lot.",
                  "acceptedAnswers": [
                    "We used to hang out at that park all the time. Good times!",
                    "We hung out at that park all the time back then. Good times!"
                  ],
                  "options": [
                    {
                      "text": "We used to hang out at that park all the time. Good times!",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "We hung out at that park yesterday.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: situa no passado, mas é um fato recente, não nostálgico."
                    },
                    {
                      "text": "We're used to hanging out at that park.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: acostumados."
                    },
                    {
                      "text": "We should hang out at that park.",
                      "fit": "",
                      "correct": false,
                      "why": "Sugestão: não é lembrança."
                    }
                  ],
                  "note": "Combina o hábito antigo com o tom nostálgico.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "Conversa com um amigo, tom nostálgico."
                },
                {
                  "mode": "contexto",
                  "originalMeaning": "Notar com educação que o vizinho mudou.",
                  "originalSentence": "You were quiet before.",
                  "acceptedAnswers": [
                    "You used to be much quieter. Is everything okay?",
                    "You were quieter before. Is everything okay?"
                  ],
                  "options": [
                    {
                      "text": "You used to be much quieter. Is everything okay?",
                      "fit": "E",
                      "correct": true,
                      "why": ""
                    },
                    {
                      "text": "You were quiet.",
                      "fit": "P",
                      "correct": false,
                      "why": "Próxima: fala do passado, mas sem mostrar a mudança."
                    },
                    {
                      "text": "You are used to being quiet.",
                      "fit": "",
                      "correct": false,
                      "why": "Presente: acostumado."
                    },
                    {
                      "text": "You will be quiet.",
                      "fit": "",
                      "correct": false,
                      "why": "Futuro."
                    }
                  ],
                  "note": "Usa o contraste e mantém o tom educado.",
                  "skill": "Adaptar o tom sem perder a intenção.",
                  "context": "Conversa educada com um vizinho."
                }
              ],
              "feedback": {
                "anchor": "Reformular é trocar a forma sem trocar a intenção. Equivalência <b>exata</b> mantém sentido, tempo e tom; <b>aproximada</b> mantém a ideia geral, mas muda alguma nuance.",
                "usageDetail": "Antes de escolher, pergunte: o tempo é o mesmo? a emoção é a mesma? o tom combina com a situação?"
              }
            },
            {
              "type": "mystery",
              "tag": "🕵️ FASE 9: INVESTIGUE O TEXTO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Aqui você é o investigador. Leia o texto, tire uma conclusão e depois PROVE com um trecho. Acertar por palpite só vale metade: a prova vale a outra metade.",
              "question": "Resolva os casos.",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "passRate": 0.7,
              "drawCount": 2,
              "cases": [
                {
                  "title": "Saudade do mar",
                  "kind": "chat",
                  "setting": "Conversa entre dois amigos",
                  "lines": [
                    {
                      "who": "Tom",
                      "text": "Do you still live in Recife?"
                    },
                    {
                      "who": "Ana",
                      "text": "No, I moved to São Paulo in 2019. I used to live near the beach, so I miss the sea."
                    },
                    {
                      "who": "Tom",
                      "text": "I'm used to living far from the sea, so I don't miss it much."
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "Ana ainda mora em Recife?",
                      "conclusions": [
                        {
                          "text": "Não: mudou-se.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Sim, ainda mora lá.",
                          "correct": false,
                          "why": "Ela diz “No”."
                        },
                        {
                          "text": "Mora, mas está viajando.",
                          "correct": false,
                          "why": "Ela diz que se mudou."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "I moved to São Paulo in 2019.",
                          "correct": true,
                          "why": "Diz com todas as letras que se mudou."
                        },
                        {
                          "text": "I used to live near the beach",
                          "correct": false,
                          "why": "Mostra o passado, mas não diz que se mudou nem para onde."
                        },
                        {
                          "text": "Do you still live in Recife?",
                          "correct": false,
                          "why": "É a pergunta do Tom."
                        },
                        {
                          "text": "so I miss the sea",
                          "correct": false,
                          "why": "É consequência, não a mudança."
                        }
                      ],
                      "reveal": "“Moved” prova a mudança. “Used to” mostra o passado."
                    },
                    {
                      "ask": "Quem sente mais falta do mar?",
                      "conclusions": [
                        {
                          "text": "Ana.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Tom.",
                          "correct": false,
                          "why": "Ele diz que não sente muita falta."
                        },
                        {
                          "text": "Os dois igualmente.",
                          "correct": false,
                          "why": "Tom diz o contrário."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "so I miss the sea",
                          "correct": true,
                          "why": "Diz que Ana sente falta."
                        },
                        {
                          "text": "I'm used to living far from the sea, so I don't miss it much.",
                          "correct": false,
                          "why": "É o Tom, que sente pouca falta."
                        },
                        {
                          "text": "No, I moved to São Paulo in 2019.",
                          "correct": false,
                          "why": "Informa a mudança, não a saudade."
                        },
                        {
                          "text": "Do you still live in Recife?",
                          "correct": false,
                          "why": "É a pergunta do Tom."
                        }
                      ],
                      "reveal": "Ana sente falta; Tom não."
                    },
                    {
                      "ask": "O que “I'm used to living far from the sea” revela sobre o Tom?",
                      "conclusions": [
                        {
                          "text": "Que ele já se acostumou, hoje.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Que ele morava longe do mar antes.",
                          "correct": false,
                          "why": "“Be used to” fala do presente, não de um hábito antigo."
                        },
                        {
                          "text": "Que ele quer se mudar.",
                          "correct": false,
                          "why": "Não aparece."
                        }
                      ],
                      "evidenceAsk": "Qual trecho mostra a consequência desse costume?",
                      "evidence": [
                        {
                          "text": "so I don't miss it much",
                          "correct": true,
                          "why": "Mostra o efeito de estar acostumado: sente pouca falta."
                        },
                        {
                          "text": "I used to live near the beach",
                          "correct": false,
                          "why": "É da Ana, e “used to” é outra estrutura."
                        },
                        {
                          "text": "Do you still live in Recife?",
                          "correct": false,
                          "why": "É só a pergunta."
                        },
                        {
                          "text": "I moved to São Paulo in 2019.",
                          "correct": false,
                          "why": "É da Ana."
                        }
                      ],
                      "reveal": "“Be used to + -ing” = estar acostumado (hoje). “Used to + verbo” = costumava (antes)."
                    }
                  ]
                },
                {
                  "title": "De volta ao clube",
                  "kind": "email",
                  "setting": "E-mail do treinador",
                  "lines": [
                    {
                      "who": "Assunto",
                      "text": "Welcome back!"
                    },
                    {
                      "who": "Dana",
                      "text": "Hi Pedro, great to see you back!"
                    },
                    {
                      "who": "Dana",
                      "text": "I know you used to play every Saturday, but our schedule changed. Practice is now on Sundays at 8 a.m."
                    },
                    {
                      "who": "Dana",
                      "text": "I'm sure you'll get used to the early start. See you there!"
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "O que mudou no clube?",
                      "conclusions": [
                        {
                          "text": "O treino passou a ser aos domingos.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "O treino passou a ser aos sábados.",
                          "correct": false,
                          "why": "Sábado era o dia antigo."
                        },
                        {
                          "text": "O clube fechou.",
                          "correct": false,
                          "why": "Nada disso."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "Practice is now on Sundays at 8 a.m.",
                          "correct": true,
                          "why": "Diz o novo dia e hora."
                        },
                        {
                          "text": "you used to play every Saturday",
                          "correct": false,
                          "why": "Fala do dia antigo, não do novo."
                        },
                        {
                          "text": "great to see you back!",
                          "correct": false,
                          "why": "É boas-vindas."
                        },
                        {
                          "text": "See you there!",
                          "correct": false,
                          "why": "É despedida."
                        }
                      ],
                      "reveal": "“Now” marca o novo horário; “used to” marca o antigo."
                    },
                    {
                      "ask": "O que o “used to play every Saturday” revela sobre o Pedro?",
                      "conclusions": [
                        {
                          "text": "Antes ele jogava aos sábados, hoje não.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ele joga todo sábado hoje.",
                          "correct": false,
                          "why": "“Used to” é passado."
                        },
                        {
                          "text": "Ele nunca jogou.",
                          "correct": false,
                          "why": "Ele jogava."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "you used to play every Saturday",
                          "correct": true,
                          "why": "É a própria frase com o hábito do passado."
                        },
                        {
                          "text": "our schedule changed",
                          "correct": false,
                          "why": "Fala da mudança do clube, não do hábito dele."
                        },
                        {
                          "text": "great to see you back!",
                          "correct": false,
                          "why": "Só dá boas-vindas."
                        },
                        {
                          "text": "at 8 a.m.",
                          "correct": false,
                          "why": "É só o horário."
                        }
                      ],
                      "reveal": "“Used to” = hábito que não existe mais."
                    },
                    {
                      "ask": "O que a Dana espera do Pedro sobre o horário cedo?",
                      "conclusions": [
                        {
                          "text": "Que ele se acostume.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Que ele reclame.",
                          "correct": false,
                          "why": "Ela espera o contrário."
                        },
                        {
                          "text": "Que ele chegue tarde.",
                          "correct": false,
                          "why": "Não aparece."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "you'll get used to the early start",
                          "correct": true,
                          "why": "Diz que ela acha que ele vai se acostumar."
                        },
                        {
                          "text": "Practice is now on Sundays at 8 a.m.",
                          "correct": false,
                          "why": "Informa o horário, não a expectativa."
                        },
                        {
                          "text": "I know you used to play every Saturday",
                          "correct": false,
                          "why": "É o passado."
                        },
                        {
                          "text": "See you there!",
                          "correct": false,
                          "why": "É despedida."
                        }
                      ],
                      "reveal": "“Get used to” = ir se acostumando."
                    }
                  ]
                },
                {
                  "title": "O recado da vovó",
                  "kind": "voicemail",
                  "setting": "Caixa postal, sábado",
                  "lines": [
                    {
                      "who": "Vovó",
                      "text": "Hi sweetheart, it's Grandma. I found our old photos today."
                    },
                    {
                      "who": "Vovó",
                      "text": "Remember the red house? We used to spend every summer there."
                    },
                    {
                      "who": "Vovó",
                      "text": "Your grandpa didn't use to like fishing, but he went with you every morning. Now he fishes every day! Call me when you can."
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "O que a família fazia todo verão?",
                      "conclusions": [
                        {
                          "text": "Passava o verão na casa vermelha.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Viajava para a praia.",
                          "correct": false,
                          "why": "Não aparece."
                        },
                        {
                          "text": "Ficava em casa.",
                          "correct": false,
                          "why": "Eles iam à casa vermelha."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "We used to spend every summer there.",
                          "correct": true,
                          "why": "Diz o hábito antigo: passar o verão lá."
                        },
                        {
                          "text": "I found our old photos today.",
                          "correct": false,
                          "why": "Diz que achou as fotos, não o hábito."
                        },
                        {
                          "text": "Remember the red house?",
                          "correct": false,
                          "why": "Só apresenta a casa."
                        },
                        {
                          "text": "Call me when you can.",
                          "correct": false,
                          "why": "É o pedido final."
                        }
                      ],
                      "reveal": "“Used to” descreve um hábito antigo."
                    },
                    {
                      "ask": "O vovô gostava de pescar no começo?",
                      "conclusions": [
                        {
                          "text": "Não, mas isso mudou.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Sim, sempre gostou.",
                          "correct": false,
                          "why": "O texto diz que não gostava."
                        },
                        {
                          "text": "Ele nunca pescou.",
                          "correct": false,
                          "why": "Ele foi pescar com o neto."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "Your grandpa didn't use to like fishing",
                          "correct": true,
                          "why": "Diz que antes ele não gostava."
                        },
                        {
                          "text": "he went with you every morning",
                          "correct": false,
                          "why": "É sobre ir junto, não sobre gostar."
                        },
                        {
                          "text": "Now he fishes every day!",
                          "correct": false,
                          "why": "É o presente, a mudança."
                        },
                        {
                          "text": "I found our old photos today.",
                          "correct": false,
                          "why": "Não fala do vovô."
                        }
                      ],
                      "reveal": "“Didn't use to like” = antes não gostava."
                    },
                    {
                      "ask": "O que mudou no vovô hoje?",
                      "conclusions": [
                        {
                          "text": "Ele pesca todos os dias.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Ele deixou de pescar.",
                          "correct": false,
                          "why": "É o contrário."
                        },
                        {
                          "text": "Ele continua não gostando.",
                          "correct": false,
                          "why": "O “now” mostra a mudança."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "Now he fishes every day!",
                          "correct": true,
                          "why": "Diz o que acontece hoje."
                        },
                        {
                          "text": "he went with you every morning",
                          "correct": false,
                          "why": "É sobre o passado."
                        },
                        {
                          "text": "Your grandpa didn't use to like fishing",
                          "correct": false,
                          "why": "Também é passado."
                        },
                        {
                          "text": "Call me when you can.",
                          "correct": false,
                          "why": "É o pedido final."
                        }
                      ],
                      "reveal": "O “now” fecha o contraste entre antes e hoje."
                    }
                  ]
                },
                {
                  "title": "Reunião da banda",
                  "kind": "chat",
                  "setting": "Grupo da banda antiga",
                  "lines": [
                    {
                      "who": "Maya",
                      "text": "Guys, remember when we used to practice in Jake's garage?"
                    },
                    {
                      "who": "Jake",
                      "text": "Of course! The neighbors hated us."
                    },
                    {
                      "who": "Leo",
                      "text": "I'm not used to playing loud anymore. My ears can't take it."
                    },
                    {
                      "who": "Maya",
                      "text": "Haha. Let's have a reunion show in June?"
                    },
                    {
                      "who": "Jake",
                      "text": "I'm in. I haven't touched my guitar in years."
                    }
                  ],
                  "investigations": [
                    {
                      "ask": "Onde a banda ensaiava antes?",
                      "conclusions": [
                        {
                          "text": "Na garagem do Jake.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Na casa do Leo.",
                          "correct": false,
                          "why": "Não aparece."
                        },
                        {
                          "text": "Em um estúdio profissional.",
                          "correct": false,
                          "why": "Não aparece."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "we used to practice in Jake's garage",
                          "correct": true,
                          "why": "Diz o lugar do hábito antigo."
                        },
                        {
                          "text": "The neighbors hated us.",
                          "correct": false,
                          "why": "Fala dos vizinhos."
                        },
                        {
                          "text": "I haven't touched my guitar in years.",
                          "correct": false,
                          "why": "É sobre a guitarra."
                        },
                        {
                          "text": "Let's have a reunion show in June?",
                          "correct": false,
                          "why": "É a proposta de reencontro."
                        }
                      ],
                      "reveal": "“Used to practice” = ensaiavam (antes)."
                    },
                    {
                      "ask": "Leo está acostumado a tocar alto, como antes?",
                      "conclusions": [
                        {
                          "text": "Não, perdeu o costume.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Sim, como sempre.",
                          "correct": false,
                          "why": "Ele diz “anymore”."
                        },
                        {
                          "text": "Ele nunca tocou.",
                          "correct": false,
                          "why": "Ele tocava com a banda."
                        }
                      ],
                      "evidenceAsk": "Qual trecho diz que ele perdeu o costume?",
                      "evidence": [
                        {
                          "text": "I'm not used to playing loud anymore.",
                          "correct": true,
                          "why": "Diz com todas as letras."
                        },
                        {
                          "text": "My ears can't take it.",
                          "correct": false,
                          "why": "É a consequência, não o costume."
                        },
                        {
                          "text": "Of course!",
                          "correct": false,
                          "why": "É fala do Jake."
                        },
                        {
                          "text": "Haha.",
                          "correct": false,
                          "why": "É a Maya rindo."
                        }
                      ],
                      "reveal": "“Not used to … anymore” = não está mais acostumado."
                    },
                    {
                      "ask": "O que a Maya propõe?",
                      "conclusions": [
                        {
                          "text": "Um show de reencontro em junho.",
                          "correct": true,
                          "why": "Correto."
                        },
                        {
                          "text": "Acabar com a banda.",
                          "correct": false,
                          "why": "O oposto."
                        },
                        {
                          "text": "Mudar de garagem.",
                          "correct": false,
                          "why": "Não aparece."
                        }
                      ],
                      "evidenceAsk": "Qual trecho comprova sua conclusão?",
                      "evidence": [
                        {
                          "text": "Let's have a reunion show in June?",
                          "correct": true,
                          "why": "É a proposta."
                        },
                        {
                          "text": "I'm in.",
                          "correct": false,
                          "why": "É a resposta do Jake."
                        },
                        {
                          "text": "Haha.",
                          "correct": false,
                          "why": "É só risada."
                        },
                        {
                          "text": "remember when we used to practice",
                          "correct": false,
                          "why": "É a lembrança."
                        }
                      ],
                      "reveal": "A proposta vem depois da lembrança."
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Uma boa leitura tem conclusão e prova. Quando você sabe apontar o trecho, para de adivinhar e passa a ler de verdade.",
                "usageDetail": "Dica de detetive: o trecho que prova é o que diz a coisa com todas as letras. Trechos que só estão por perto, ou usam a mesma palavra com outro sentido, são pistas falsas."
              }
            },
            {
              "type": "situation",
              "tag": "🎬 FASE 10: COMPLETE A SITUAÇÃO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "Prova final. Nada de regra pronta: você recebe uma situação incompleta e decide qual expressão completa melhor o que aconteceu. No começo as pistas são claras; depois várias opções parecem servir. Leia a cena inteira antes de escolher.",
              "question": "Complete a situação.",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "passRate": 0.75,
              "drawPerTier": {
                "A": 2,
                "B": 2,
                "C": 2
              },
              "tiers": {
                "A": {
                  "title": "Complete a situação",
                  "icon": "🎬",
                  "goal": "Ler a cena e perceber qual expressão combina com o que aconteceu."
                },
                "B": {
                  "title": "Quase certa",
                  "icon": "⚖️",
                  "goal": "Várias opções parecem servir. Só uma combina com o tempo, a forma e a intenção."
                },
                "C": {
                  "title": "História em duas lacunas",
                  "icon": "🧩",
                  "goal": "Uma história, duas decisões: cada lacuna pede uma ideia diferente."
                }
              },
              "items": [
                {
                  "tier": "A",
                  "title": "A fazenda do vovô",
                  "text": "O vovô agora mora num apartamento pequeno na cidade. Mas, quando era jovem, vivia numa fazenda com cavalos e galinhas. Ele conta ao neto: “Eu {1} numa fazenda quando tinha a sua idade.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to live",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "am looking forward to living",
                          "correct": false,
                          "why": "Fala de expectativa do futuro, e a frase é sobre a juventude."
                        },
                        {
                          "text": "can't help living",
                          "correct": false,
                          "why": "Não é uma reação involuntária."
                        },
                        {
                          "text": "ended up living",
                          "correct": false,
                          "why": "Descreve um desfecho, e a frase mostra só como era a vida dele."
                        }
                      ],
                      "clue": "\"Quando tinha a sua idade\": um tempo que acabou.",
                      "reveal": "Estado do passado: \"used to live\"."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "O hambúrguer",
                  "text": "Lara não come mais carne. Cinco anos atrás, o churrasco da família era a refeição favorita dela. Um amigo oferece um hambúrguer. Ela responde: “Não, obrigada. Eu {1} amar hambúrguer, mas hoje não.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "am looking forward to",
                          "correct": false,
                          "why": "Não é expectativa."
                        },
                        {
                          "text": "can't help",
                          "correct": false,
                          "why": "Não é impulso, é um gosto que mudou."
                        },
                        {
                          "text": "ended up",
                          "correct": false,
                          "why": "Descreveria um desfecho."
                        }
                      ],
                      "clue": "\"Mas hoje não\": o gosto antigo mudou.",
                      "reveal": "Hábito ou estado que não é mais assim."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "O cinema da Rua Elm",
                  "text": "O antigo cinema da Rua Elm virou supermercado. Um turista pergunta sobre o prédio. O morador responde: “Aquele prédio {1} um cinema.”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to be",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "ended up being",
                          "correct": false,
                          "why": "Descreveria um desfecho inesperado, e a frase mostra só o que o prédio era antes."
                        },
                        {
                          "text": "is looking forward to being",
                          "correct": false,
                          "why": "Prédios não têm expectativa."
                        },
                        {
                          "text": "can't help being",
                          "correct": false,
                          "why": "Não faz sentido para um prédio."
                        }
                      ],
                      "clue": "\"Virou supermercado\": o cinema é passado.",
                      "reveal": "\"Used to be\" para algo que já não é."
                    }
                  ]
                },
                {
                  "tier": "A",
                  "title": "O quarto do irmão",
                  "text": "O irmão adolescente da Nina nunca arruma o quarto. Anos atrás, ele era obcecado por ordem: alinhava brinquedos por cor e chorava se algo saísse do lugar. Ela suspira: “Ele {1} tão organizado!”",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to be",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "ended up being",
                          "correct": false,
                          "why": "Descreveria um resultado inesperado, e a frase mostra como ele era antes."
                        },
                        {
                          "text": "can't help being",
                          "correct": false,
                          "why": "Não é reação, é um traço que mudou."
                        },
                        {
                          "text": "is looking forward to being",
                          "correct": false,
                          "why": "Não é expectativa."
                        }
                      ],
                      "clue": "\"Anos atrás\" e \"nunca arruma\": o contraste entre antes e agora.",
                      "reveal": "Um estado do passado que mudou."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "O metrô de São Paulo",
                  "text": "Antes de se mudar para São Paulo, Caio {1} o metrô. Agora ele o pega todos os dias.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "didn't use to take",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "didn't used to take",
                          "correct": false,
                          "why": "Na negativa o \"d\" sai de used: didn't use to."
                        },
                        {
                          "text": "wasn't used to take",
                          "correct": false,
                          "why": "A forma está errada: \"be used to\" pede -ing e tem outro sentido."
                        },
                        {
                          "text": "isn't used to taking",
                          "correct": false,
                          "why": "É presente, e a frase fala de antes da mudança."
                        }
                      ],
                      "clue": "\"Antes de se mudar\" e \"agora\": um contraste.",
                      "reveal": "Negativa de \"used to\": didn't use to."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "O calor do Brasil",
                  "text": "Depois de dez anos no Brasil, Emma {1} o calor. Ela nem percebe mais.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "is used to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to",
                          "correct": false,
                          "why": "\"Used to\" pede um verbo depois; aqui é \"used to + o calor\", o que não funciona."
                        },
                        {
                          "text": "is looking forward to",
                          "correct": false,
                          "why": "Ela nem percebe o calor, não o espera."
                        },
                        {
                          "text": "ended up",
                          "correct": false,
                          "why": "Não combina com o calor."
                        }
                      ],
                      "clue": "\"Dez anos\" e \"nem percebe\": estar acostumada, hoje.",
                      "reveal": "\"Be used to + algo\" é estar acostumado, no presente."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "A vila pequena",
                  "text": "Minha cidade {1} uma vila minúscula, com uma única loja.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to be",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "would be",
                          "correct": false,
                          "why": "\"Would\" não descreve bem um estado do passado desse jeito."
                        },
                        {
                          "text": "was used to be",
                          "correct": false,
                          "why": "A forma está errada."
                        },
                        {
                          "text": "is used to be",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "Fala de como a cidade era e já não é.",
                      "reveal": "\"Used to be\" para um estado do passado."
                    }
                  ]
                },
                {
                  "tier": "B",
                  "title": "O medo de cachorro",
                  "text": "A Mia {1} ter medo de cachorros, mas agora tem dois em casa.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "is used to",
                          "correct": false,
                          "why": "Falaria de estar acostumada, e a frase fala de um medo que acabou."
                        },
                        {
                          "text": "was used to",
                          "correct": false,
                          "why": "A forma está errada e muda o sentido."
                        },
                        {
                          "text": "uses to",
                          "correct": false,
                          "why": "\"Used to\" não existe no presente."
                        }
                      ],
                      "clue": "\"Mas agora tem dois\": o medo é passado.",
                      "reveal": "\"Used to\" mostra o contraste com hoje."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "A padaria da esquina",
                  "text": "O velho Sr. Silva {1} uma padaria nesta esquina. Hoje está aposentado, mas continua acordando às 4 da manhã, porque o corpo dele {2}.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to own",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "is used to own",
                          "correct": false,
                          "why": "A forma está errada."
                        },
                        {
                          "text": "ended up owning",
                          "correct": false,
                          "why": "Descreveria um desfecho inesperado, e aqui a frase fala de um passado estável."
                        },
                        {
                          "text": "can't help owning",
                          "correct": false,
                          "why": "Não é uma reação."
                        }
                      ],
                      "clue": "\"Hoje está aposentado\": a padaria é passado.",
                      "reveal": "Passado que já não é."
                    },
                    {
                      "options": [
                        {
                          "text": "is used to it",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to it",
                          "correct": false,
                          "why": "Falta o verbo be: \"is used to it\"."
                        },
                        {
                          "text": "is looking forward to it",
                          "correct": false,
                          "why": "Não é expectativa, é hábito."
                        },
                        {
                          "text": "ended up it",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "\"Continua acordando\": o corpo já se acostumou.",
                      "reveal": "\"Be used to\": estar acostumado hoje."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "O professor tímido",
                  "text": "Quando era criança, Ben {1} nervoso diante de plateias. Hoje, como professor, ele {2} falar para centenas de alunos.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to get",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "was used to get",
                          "correct": false,
                          "why": "A forma está errada."
                        },
                        {
                          "text": "ended up getting",
                          "correct": false,
                          "why": "Descreveria um desfecho."
                        },
                        {
                          "text": "can't help get",
                          "correct": false,
                          "why": "A forma está errada."
                        }
                      ],
                      "clue": "\"Quando era criança\": um estado antigo.",
                      "reveal": "Estado do passado."
                    },
                    {
                      "options": [
                        {
                          "text": "is used to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to",
                          "correct": false,
                          "why": "Falaria do passado, e a frase fala de hoje."
                        },
                        {
                          "text": "is looking forward to speak",
                          "correct": false,
                          "why": "A forma está errada e o sentido é outro."
                        },
                        {
                          "text": "ended up",
                          "correct": false,
                          "why": "Não combina com o presente."
                        }
                      ],
                      "clue": "\"Hoje, como professor\": ele já está acostumado.",
                      "reveal": "\"Is used to + -ing\"."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "O jantar da família",
                  "text": "A mãe {1} cozinhar todas as noites, mas agora trabalha até tarde, então o pai {2} cozinhando também.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "was used to",
                          "correct": false,
                          "why": "Muda o sentido: estar acostumada."
                        },
                        {
                          "text": "ended up",
                          "correct": false,
                          "why": "Descreveria um desfecho."
                        },
                        {
                          "text": "is looking forward to",
                          "correct": false,
                          "why": "Não é expectativa."
                        }
                      ],
                      "clue": "\"Mas agora\": o costume antigo mudou.",
                      "reveal": "\"Used to\" para o costume antigo."
                    },
                    {
                      "options": [
                        {
                          "text": "ended up",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "used to",
                          "correct": false,
                          "why": "Descreveria um costume antigo do pai, não o resultado da nova rotina."
                        },
                        {
                          "text": "is looking forward to",
                          "correct": false,
                          "why": "Não combina com o resultado."
                        },
                        {
                          "text": "can't help",
                          "correct": false,
                          "why": "Não é uma reação."
                        }
                      ],
                      "clue": "\"Então\": a consequência da mudança.",
                      "reveal": "\"Ended up + -ing\" para o desfecho."
                    }
                  ]
                },
                {
                  "tier": "C",
                  "title": "O despertador da padaria",
                  "text": "O Tom {1} odiar acordar cedo. No mês passado, ele começou a trabalhar numa padaria e, aos poucos, {2} acordar às 4 da manhã.",
                  "gaps": [
                    {
                      "options": [
                        {
                          "text": "used to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "is used to",
                          "correct": false,
                          "why": "Falaria de estar acostumado, e a frase fala de um passado."
                        },
                        {
                          "text": "was used to",
                          "correct": false,
                          "why": "A forma está errada."
                        },
                        {
                          "text": "ended up",
                          "correct": false,
                          "why": "Descreveria um desfecho."
                        }
                      ],
                      "clue": "\"No mês passado\" mostra a mudança; antes ele odiava.",
                      "reveal": "\"Used to\" para o passado que mudou."
                    },
                    {
                      "options": [
                        {
                          "text": "is getting used to",
                          "correct": true,
                          "why": ""
                        },
                        {
                          "text": "is used to",
                          "correct": false,
                          "why": "\"Aos poucos\" mostra que ele ainda está se adaptando."
                        },
                        {
                          "text": "used to",
                          "correct": false,
                          "why": "Não é passado."
                        },
                        {
                          "text": "ended up",
                          "correct": false,
                          "why": "Não descreve o processo de adaptação."
                        }
                      ],
                      "clue": "\"Aos poucos\": ele ainda está se adaptando.",
                      "reveal": "\"Get used to\": o processo de se acostumar."
                    }
                  ]
                }
              ],
              "feedback": {
                "anchor": "Na vida real ninguém pergunta qual é a regra: a situação é que pede a expressão. Quem lê a cena inteira (tempo, intenção e consequência) escolhe sem precisar adivinhar.",
                "usageDetail": "Antes de escolher, pergunte: já aconteceu ou vai acontecer? foi planejado ou escapou? é um costume antigo ou uma reação do momento?"
              }
            }
          ],
        },
        {
          id: 'end-up',
          icon: '🔄',
          name: 'Unexpected Outcomes',
          desc: 'Falar de como algo terminou de forma não planejada',
          chunk: 'end up',
          phases: [] /* aguardando novo conteúdo no formato do Mastery Engine */,
        },
      ];

      // ── CF STATE ──
      let cfState = {
        tab: 'about',
        catFilter: 'all',
        gameTab: 'detector',
        detectorIdx: 0,
        detectorAnswers: {},
        flowAnswers: {},
        sortAssigned: {},
        mergeInputs: {},
        contextAnswers: {},
        cc: { view: 'menu', conceptId: null, phaseIdx: 0, answered: {}, productionInput: '', productionEval: null },
      };

      // ── CF MAIN ──
      function renderCFMethod() {
        const m = METHODS.find((x) => x.id === 'cf');
        const container = document.getElementById('method-content');

        container.innerHTML = `
          <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:36px;overflow-x:auto;scrollbar-width:none" id="cf-nav">
            <button class="la-nav-btn active" id="cf-btn-about"      onclick="switchCFTab('about')">📖 Sobre</button>
            <button class="la-nav-btn"        id="cf-btn-connectors" onclick="switchCFTab('connectors')">🔀 Connectors</button>
            <button class="la-nav-btn"        id="cf-btn-games"      onclick="switchCFTab('games')">🎮 Minigames</button>
          </div>
          <div id="cf-tab-content"></div>
        `;
        renderCFSobre(m);
      }

      function switchCFTab(tab) {
        cfState.tab = tab;
        ['about', 'connectors', 'games'].forEach((t) => {
          const btn = document.getElementById(`cf-btn-${t}`);
          if (btn) btn.classList.toggle('active', t === tab);
        });
        if (tab === 'about') renderCFSobre(METHODS.find((x) => x.id === 'cf'));
        if (tab === 'connectors') renderCFConnectors();
        if (tab === 'games') renderCFGames();
      }

      // ── ABOUT ──
      function renderCFSobre(m) {
        const c = m.content;
        const container = document.getElementById('cf-tab-content');

        const catHtml = c.categories
          .map(
            (cat) => `
          <div style="background:var(--surface);border:1px solid var(--border);border-left:4px solid ${cat.color};padding:16px 20px;margin-bottom:8px">
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px;flex-wrap:wrap">
              <span style="font-size:18px">${cat.icon}</span>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:1px;color:${cat.color};text-transform:uppercase">${cat.label}</span>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);border:1px solid var(--border);padding:1px 8px">${cat.desc}</span>
            </div>
            <div style="font-size:13px;color:var(--ink3);margin-bottom:10px">${cat.explain_pt}</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px">
              ${cat.connectors
                .slice(0, 6)
                .map((cn) => `<span style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:0.5px;padding:3px 9px;background:${cat.color}12;border:1px solid ${cat.color}44;color:${cat.color}">${cn.word}</span>`)
                .join('')}
              ${cat.connectors.length > 6 ? `<span style="font-size:11px;color:var(--ink4);padding:3px 6px">+${cat.connectors.length - 6} more</span>` : ''}
            </div>
          </div>`
          )
          .join('');

        const rulesHtml = c.rules
          .map(
            (r) => `
          <div class="rule-item">
            <div class="rule-title">${r.title}</div>
            <div class="rule-body">${r.body}</div>
          </div>`
          )
          .join('');

        const logKey = 'method-log-cf';
        const logVal = store.notes[logKey] || '';

        container.innerHTML = `
          <div class="method-body">
            <div class="method-main">
              <p class="method-intro">${c.intro}</p>
              <p class="method-concept">${c.concept}</p>
              <div class="method-section-title">The 4 Logical Functions</div>
              ${catHtml}
              <div class="method-section-title" style="margin-top:32px">The 4 Principles</div>
              <div class="rules-list">${rulesHtml}</div>
              <div class="method-section-title">Meu Diário de Conectores</div>
              <div class="method-log-box">
                <div class="method-log-header">
                  <span class="method-log-title">Conectores que notei hoje</span>
                  <button class="btn-save-note" id="log-btn-cf" onclick="saveMethodLog('cf')">>Salvar</button>
                </div>
                <textarea class="notes-area" id="log-cf" placeholder="${c.log_placeholder}" style="min-height:140px">${logVal}</textarea>
              </div>
            </div>
            <aside class="method-sidebar">
              <div class="method-info-box">
                <div class="method-info-header">Ficha do Método</div>
                <div class="method-info-row"><span class="method-info-key">Method</span><span class="method-info-val">${m.name}</span></div>
                <div class="method-info-row"><span class="method-info-key">Based on</span><span class="method-info-val">${m.author}</span></div>
                <div class="method-info-row"><span class="method-info-key">Level</span><span class="method-info-val">${m.level}</span></div>
                <div class="method-info-row"><span class="method-info-key">Focus</span><span class="method-info-val">${m.tag}</span></div>
                <div class="method-info-row"><span class="method-info-key">Functions</span><span class="method-info-val">4 categories</span></div>
                <div class="method-info-row"><span class="method-info-key">Minigames</span><span class="method-info-val">5 modes</span></div>
              </div>
              <div class="method-info-box" style="border-top-color:#52796f;padding:20px">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);line-height:1.7;margin-bottom:10px">"${m.summary}"</div>
              </div>
              <button class="btn-scene-nav primary" onclick="switchCFTab('connectors')"
                style="width:100%;text-align:center;background:#52796f;color:#fff;border-color:#52796f;margin-top:12px">
                🔀 Explorar Conectores →
              </button>
              <button class="btn-scene-nav" onclick="switchCFTab('games')"
                style="width:100%;text-align:center;margin-top:8px">
                🎮 Minigames →
              </button>
            </aside>
          </div>`;

        setTimeout(() => {
          const ta = document.getElementById('log-cf');
          if (ta)
            ta.addEventListener('input', () => {
              store.notes['method-log-cf'] = ta.value;
              saveStore(store);
            });
        }, 100);
      }

      // ── CONNECTORS VIEW ──
      function renderCFConnectors() {
        const m = METHODS.find((x) => x.id === 'cf');
        const container = document.getElementById('cf-tab-content');
        const cats = m.content.categories;
        const filter = cfState.catFilter;
        const activeCats = filter === 'all' ? cats : cats.filter((c) => c.id === filter);

        const filterBtns = ['all', ...cats.map((c) => c.id)]
          .map((id) => {
            const cat = cats.find((c) => c.id === id);
            const label = id === 'all' ? 'Todas' : cat?.label;
            const color = cat?.color || '#52796f';
            const isActive = filter === id;
            return `<button class="slvl-btn ${isActive ? 'active' : ''}"
            style="${isActive ? `background:${color}12;border-color:${color};color:${color}` : ''}"
            onclick="setCFCatFilter('${id}')">${label}</button>`;
          })
          .join('');

        const catsHtml = activeCats
          .map((cat) => {
            const connHtml = cat.connectors
              .map(
                (cn) => `
            <div style="display:grid;grid-template-columns:minmax(100px,140px) minmax(60px,80px) 1fr;gap:0;border-bottom:1px solid var(--border);cursor:pointer;transition:background 0.12s"
              onmouseover="this.style.background='var(--bg2)'" onmouseout="this.style.background=''"
              onclick="AudioEngine.speak('${cn.example.replace(/'/g, "\\'")}',()=>{})">
              <div style="padding:11px 16px;border-right:1px solid var(--border);display:flex;align-items:center">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:0.5px;color:${cat.color}">${cn.word}</span>
              </div>
              <div style="padding:11px 12px;border-right:1px solid var(--border);display:flex;align-items:center">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--ink4)">${cn.register}</span>
              </div>
              <div style="padding:11px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px">
                <span style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:14px;color:var(--ink2);font-style:italic;line-height:1.5;flex:1">
                  ${cn.example.replace(cn.word, `<strong style="color:${cat.color};font-style:normal">${cn.word}</strong>`)}
                </span>
                <span style="font-size:11px;color:var(--ink4);flex-shrink:0">▶</span>
              </div>
            </div>`
              )
              .join('');

            return `
            <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:20px">
              <div style="background:${cat.color};padding:14px 20px;display:flex;align-items:center;gap:12px">
                <span style="font-size:22px">${cat.icon}</span>
                <div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:#fff">${cat.label}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;color:rgba(255,255,255,0.7);letter-spacing:1.5px">${cat.desc}</div>
                </div>
              </div>
              <div style="background:#fffbf0;border-bottom:1px solid #e8c84a44;border-left:4px solid #c4922a;padding:12px 18px;font-size:13px;color:var(--ink2);line-height:1.8">${cat.explain_pt}</div>
              <div style="display:grid;grid-template-columns:minmax(100px,140px) minmax(60px,80px) 1fr;background:var(--bg2);border-bottom:1px solid var(--border)">
                <div style="padding:7px 16px;font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);border-right:1px solid var(--border)">Connector</div>
                <div style="padding:7px 12px;font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);border-right:1px solid var(--border)">Register</div>
                <div style="padding:7px 16px;font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4)">Example — tap to hear</div>
              </div>
              ${connHtml}
            </div>`;
          })
          .join('');

        container.innerHTML = `
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px">
            <div>
              <div class="sec-title" style="font-size:18px">Connector Reference</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Tap any row to hear the example sentence</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">${filterBtns}</div>
          </div>
          ${catsHtml}
          <div style="text-align:center;margin-top:8px">
            <button class="btn-scene-nav primary" onclick="switchCFTab('games')"
              style="background:#52796f;color:#fff;border-color:#52796f">🎮 Practice with Minigames →</button>
          </div>`;
      }

      function setCFCatFilter(id) {
        cfState.catFilter = id;
        renderCFConnectors();
      }

      // ── MINIGAMES HUB ──
      function renderCFGames() {
        const container = document.getElementById('cf-tab-content');
        const games = [
          { id: 'detector', icon: '🔍', label: 'Logic Detector' },
          { id: 'flow', icon: '🌊', label: 'Flow Builder' },
          { id: 'sorting', icon: '📋', label: 'Connector Sorting' },
          { id: 'merge', icon: '🔗', label: 'Sentence Merge' },
        ];

        const tabBtns = games
          .map(
            (g) => `
          <button class="la-nav-btn ${cfState.gameTab === g.id ? 'active' : ''}"
            id="cfg-btn-${g.id}"
            onclick="setCFGameTab('${g.id}')"
            style="${cfState.gameTab === g.id ? 'color:#52796f;border-bottom-color:#52796f' : ''}">
            ${g.icon} ${g.label}
          </button>`
          )
          .join('');

        container.innerHTML = `
          <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:28px;overflow-x:auto;scrollbar-width:none">
            ${tabBtns}
          </div>
          <div id="cfg-content"></div>`;

        renderCFGameContent(cfState.gameTab);
      }

      function setCFGameTab(id) {
        cfState.gameTab = id;
        renderCFGames();
      }

      function renderCFGameContent(id) {
        if (id === 'detector') renderCFDetector();
        if (id === 'flow') renderCFFlow();
        if (id === 'sorting') renderCFSorting();
        if (id === 'merge') renderCFMerge();
      }

      // ── GAME 1: LOGIC DETECTOR ──
      function renderCFDetector() {
        const container = document.getElementById('cfg-content');
        const idx = cfState.detectorIdx;
        const total = CF_LOGIC_DETECTOR.length;

        if (idx >= total) {
          const correct = CF_LOGIC_DETECTOR.filter((g, i) => cfState.detectorAnswers[i] === g.answer).length;
          const pct = Math.round((correct / total) * 100);
          container.innerHTML = `
            <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid #52796f;padding:36px 32px;text-align:center">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:64px;font-weight:900;color:#52796f;line-height:1">${pct}%</div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:16px">${correct}/${total} correct</div>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:380px;margin:0 auto 24px;line-height:1.7">
                ${pct === 100 ? 'Perfeito — você identificou todas as relações lógicas.' : pct >= 75 ? 'Bom. As relações lógicas estão se tornando automáticas.' : 'Continue. Cada relação que você analisa aprofunda o padrão.'}
              </div>
              <button class="btn-check" style="background:#52796f;border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                onclick="cfState.detectorIdx=0;cfState.detectorAnswers={};renderCFDetector()">Tentar novamente</button>
            </div>`;
          return;
        }

        const game = CF_LOGIC_DETECTOR[idx];
        const answered = cfState.detectorAnswers[idx];

        const optHtml = game.options
          .map((opt, oi) => {
            let extra = '';
            if (answered !== undefined) {
              if (oi === game.answer) extra = 'background:rgba(45,106,79,0.1);border-color:#2d6a4f;color:#2d6a4f;';
              else if (oi === answered) extra = 'background:rgba(139,26,26,0.08);border-color:var(--red);color:var(--red);text-decoration:line-through;';
            }
            return `<button class="quiz-option" style="${extra}" onclick="selectCFDetector(${idx},${oi},${game.answer})">${opt}</button>`;
          })
          .join('');

        const feedbackHtml =
          answered !== undefined
            ? `<div style="margin-top:12px;font-size:13px;padding:10px 14px;background:var(--bg2);border-left:3px solid ${answered === game.answer ? '#2d6a4f' : 'var(--red)'};color:${answered === game.answer ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
              ${answered === game.answer ? '✓ ' : '✗ '}${game.feedback}</div>`
            : '';

        container.innerHTML = `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#52796f;padding:14px 24px;display:flex;align-items:center;justify-content:space-between">
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🔍 Logic Detector</span>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;color:rgba(255,255,255,0.7)">${idx + 1} / ${total}</span>
            </div>
            <div style="padding:24px">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:16px">What connector best links these two ideas?</div>
              <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;margin-bottom:20px;flex-wrap:wrap">
                <div style="background:var(--bg2);border-left:3px solid #52796f;padding:14px 18px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;color:var(--ink);line-height:1.5">${game.partA}</div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:20px;font-weight:900;color:var(--ink4);text-align:center">→</div>
                <div style="background:var(--bg2);border-left:3px solid var(--border);padding:14px 18px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;color:var(--ink);line-height:1.5">${game.partB}</div>
              </div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3);margin-bottom:10px">Choose the connector:</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">${optHtml}</div>
              ${feedbackHtml}
            </div>
            <div style="padding:12px 24px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end">
              <button class="btn-check" style="background:#52796f;border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer;${answered === undefined ? 'opacity:0.4;cursor:not-allowed' : ''}"
                ${answered === undefined ? 'disabled' : ''} onclick="cfState.detectorIdx++;renderCFDetector()">
                ${idx + 1 < total ? 'Next →' : 'See results →'}
              </button>
            </div>
          </div>`;
      }

      function selectCFDetector(idx, chosen, correct) {
        if (cfState.detectorAnswers[idx] !== undefined) return;
        cfState.detectorAnswers[idx] = chosen;
        renderCFDetector();
      }

      // ── GAME 2: FLOW BUILDER ──
      function renderCFFlow() {
        const container = document.getElementById('cfg-content');
        const answered = cfState.flowAnswers;

        const itemsHtml = CF_FLOW_BUILDER.map((item, i) => {
          const chosen = answered[i];
          const isCorrect = chosen === item.answer;

          const optHtml = item.options
            .map((opt) => {
              let extra = '';
              if (chosen !== undefined) {
                if (opt === item.answer) extra = 'background:rgba(45,106,79,0.1);border-color:#2d6a4f;color:#2d6a4f;';
                else if (opt === chosen) extra = 'background:rgba(139,26,26,0.08);border-color:var(--red);color:var(--red);text-decoration:line-through;';
              }
              return `<button class="quiz-option" style="${extra}" onclick="selectCFFlow(${i},'${opt}')">${opt}</button>`;
            })
            .join('');

          return `
            <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:12px">
              <div style="padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;color:#52796f;text-transform:uppercase;margin-bottom:10px">Sentence ${i + 1}</div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:18px;color:var(--ink);line-height:1.7;margin-bottom:14px">
                  ${item.sentence_a} <span style="color:#52796f;border-bottom:2px solid #52796f44;font-style:italic">[___]</span> ${item.sentence_b}
                </div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3);margin-bottom:8px">Choose the connector:</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px">${optHtml}</div>
                ${
                  chosen !== undefined
                    ? `
                  <div style="margin-top:10px;font-size:13px;padding:10px 14px;background:var(--bg2);border-left:3px solid ${isCorrect ? '#2d6a4f' : 'var(--red)'};color:${isCorrect ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                    ${isCorrect ? '✓ ' : '✗ '}${item.explain}
                  </div>`
                    : ''
                }
              </div>
            </div>`;
        }).join('');

        const correct = Object.entries(answered).filter(([i, v]) => v === CF_FLOW_BUILDER[Number(i)]?.answer).length;

        container.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:var(--ink)">🌊 Flow Builder</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Complete each gap with the most logical connector</div>
            </div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;color:var(--ink4)">
              ${Object.keys(answered).length > 0 ? correct + '/' + Object.keys(answered).length + ' corretas' : CF_FLOW_BUILDER.length + ' frases'}
            </div>
          </div>
          ${itemsHtml}
          <div style="text-align:right;margin-top:8px">
            <button class="btn-reset" onclick="cfState.flowAnswers={};renderCFFlow()">Redefinir</button>
          </div>`;
      }

      function selectCFFlow(idx, val) {
        if (cfState.flowAnswers[idx] !== undefined) return;
        cfState.flowAnswers[idx] = val;
        renderCFFlow();
      }

      // ── GAME 3: CONNECTOR SORTING ──
      function renderCFSorting() {
        const container = document.getElementById('cfg-content');
        const cats = [
          { id: 'addition', label: 'Addition', color: '#1d6fa4' },
          { id: 'contrast', label: 'Contrast', color: '#8b1a1a' },
          { id: 'cause', label: 'Cause & Effect', color: '#c4922a' },
          { id: 'conclusion', label: 'Conclusion', color: '#52796f' },
        ];
        const assigned = cfState.sortAssigned;
        const answered = Object.keys(assigned).length;
        const correct = CF_SORT_CONNECTORS.filter((it, i) => assigned[i] === it.correct).length;

        const wordsHtml = CF_SORT_CONNECTORS.map((item, i) => {
          const asgd = assigned[i];
          const cat = cats.find((c) => c.id === asgd);
          const correctCat = cats.find((c) => c.id === item.correct);
          const isCorrect = asgd === item.correct;

          return `
            <div style="background:var(--surface);border:1px solid ${asgd ? (isCorrect ? '#2d6a4f44' : 'var(--red)') : 'var(--border)'};padding:10px 14px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:0.5px;color:var(--ink);min-width:140px">${item.word}</span>
              <div style="display:flex;gap:5px;flex-wrap:wrap">
                ${cats
                  .map((c) => {
                    let style = `font-size:10px;font-weight:700;letter-spacing:1px;padding:4px 10px;cursor:pointer;border:1px solid ${c.color}44;font-family:'Barlow Condensed',sans-serif;text-transform:uppercase;transition:all 0.12s;`;
                    if (asgd === c.id) style += `background:${c.color};color:#fff;border-color:${c.color};`;
                    else style += `background:${c.color}10;color:${c.color};`;
                    return `<button style="${style}" onclick="assignCFSort(${i},'${c.id}')">${c.label}</button>`;
                  })
                  .join('')}
              </div>
              ${asgd ? `<span style="font-size:11px;font-weight:700;color:${isCorrect ? '#2d6a4f' : 'var(--red)'};font-family:'Barlow Condensed',sans-serif;min-width:60px;text-align:right">${isCorrect ? '✓' : `✗ ${correctCat?.label}`}</span>` : ''}
            </div>`;
        }).join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:var(--ink)">📋 Connector Sorting</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Classify each connector by its logical function</div>
            </div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;color:var(--ink4)">
              ${answered > 0 ? correct + '/' + answered + ' corretas' : CF_SORT_CONNECTORS.length + ' connectors'}
            </div>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:18px;flex-wrap:wrap">
            ${cats.map((c) => `<div style="background:${c.color}10;border:1px solid ${c.color}44;padding:6px 12px;font-size:11px;font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:1px;color:${c.color}">${c.label}</div>`).join('')}
          </div>
          ${wordsHtml}
          <div style="text-align:right;margin-top:10px">
            <button class="btn-reset" onclick="cfState.sortAssigned={};renderCFSorting()">Redefinir</button>
          </div>`;
      }

      function assignCFSort(idx, catId) {
        cfState.sortAssigned[idx] = catId;
        renderCFSorting();
      }

      // ── GAME 4: SENTENCE MERGE ──
      function renderCFMerge() {
        const container = document.getElementById('cfg-content');
        const inputs = cfState.mergeInputs;

        const itemsHtml = CF_MERGE_ITEMS.map((item, i) => {
          const val = inputs[i] || '';
          const hasVal = !!val.trim();

          return `
            <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:14px">
              <div style="padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;color:#52796f;text-transform:uppercase;margin-bottom:10px">Sentence ${i + 1}</div>
                <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
                  <div style="background:var(--bg2);border-left:3px solid #52796f;padding:10px 14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);flex:1;min-width:160px">${item.a}</div>
                  <div style="background:var(--bg2);border-left:3px solid var(--border);padding:10px 14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);flex:1;min-width:160px">${item.b}</div>
                </div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3);margin-bottom:8px">Combine into one sentence:</div>
                <div style="display:flex;gap:8px;align-items:center">
                  <input type="text" value="${val}"
                    placeholder="Combine as duas frases em uma só..."
                    style="flex:1;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:10px 14px;font-size:14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;outline:none;transition:border-color 0.15s"
                    oninput="cfState.mergeInputs[${i}]=this.value"
                    onfocus="this.style.borderColor='#52796f'"
                    onblur="this.style.borderColor='var(--border)'"
                    onkeydown="if(event.key==='Enter') playCFMerge(${i})">
                  <button onclick="playCFMerge(${i})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:10px 14px;font-size:12px;cursor:pointer;transition:all 0.15s;flex-shrink:0"
                    onmouseover="this.style.borderColor='#52796f';this.style.color='#52796f'"
                    onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--ink3)'">▶</button>
                  <button onclick="toggleCFMergeSuggestion(${i})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:10px 14px;font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;transition:all 0.15s;flex-shrink:0"
                    onmouseover="this.style.borderColor='var(--gold)';this.style.color='var(--gold2)'"
                    onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--ink3)'">💡 Tip</button>
                </div>
                <div id="cf-merge-tip-${i}" style="display:none;margin-top:10px;background:#fffbf0;border-left:3px solid #c4922a;padding:10px 14px;font-size:13px;color:var(--ink2);line-height:1.7">
                  <strong>Suggested connector:</strong> <span style="font-family:'Barlow Condensed',sans-serif;font-weight:800;color:#c4922a">${item.suggested}</span><br>
                  <em style="color:var(--ink3)">${item.result}</em><br>
                  <span style="font-size:12px;color:var(--ink4);margin-top:4px;display:block">${item.explain}</span>
                </div>
              </div>
            </div>`;
        }).join('');

        container.innerHTML = `
          <div style="margin-bottom:16px">
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:var(--ink)">🔗 Sentence Merge</div>
            <div style="font-size:12px;color:var(--ink4);margin-top:2px">Combine the two sentences into one using a connector</div>
          </div>
          <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid #52796f;padding:10px 18px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
            Não há resposta única certa — o objetivo é usar <strong>um conector que faça sentido lógico</strong>. Clique em 💡 Tip para ver uma sugestão. Pressione ▶ para ouvir sua frase.
          </div>
          ${itemsHtml}
          <div style="text-align:right;margin-top:8px">
            <button class="btn-reset" onclick="cfState.mergeInputs={};renderCFMerge()">Clear all</button>
          </div>`;
      }

      function toggleCFMergeSuggestion(idx) {
        const el = document.getElementById(`cf-merge-tip-${idx}`);
        if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
      }

      function playCFMerge(idx) {
        const inputs = document.querySelectorAll('#cfg-content input[type="text"]');
        const val = inputs[idx]?.value.trim() || CF_MERGE_ITEMS[idx]?.result;
        if (!val) return;
        AudioEngine.stop();
        AudioEngine.speak(val, () => {});
      }

      // ── GAME 5: CONTEXT CHOICE — COMPREHENSIBLE INPUT ──

      function renderCFContext() {
        const el = document.getElementById('cfg-content');
        if (!el) return;
        cfState.cc.view === 'menu' ? renderCCMenu(el) : renderCCPhase(el);
      }

      function ccTop() {
        const el = document.getElementById('cfg-content');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // ── helpers ──
      function ccHdr(title, sub, color) {
        return `<div style="background:${color};padding:13px 20px"><div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">${title}</div><div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">${sub}</div></div>`;
      }
      function ccSentBox(html, color) {
        return `<div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);line-height:1.85;padding:16px 20px;background:var(--bg2);border-left:4px solid ${color};margin-bottom:10px">${html}</div>`;
      }
      function ccImg(desc) {
        if (!desc) return '';
        return `<div style="background:var(--bg2);border-bottom:1px solid var(--border);padding:18px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:6px;aspect-ratio:3/2;max-height:440px;justify-content:center"><div style="font-size:26px">🖼️</div><div style="font-size:11px;color:var(--ink4);text-align:center;font-style:italic;max-width:340px;line-height:1.4">${desc}</div></div>`;
      }
      function ccListen(text, color) {
        const s = text.replace(/'/g, "\\'");
        return `<button onclick="typeof AudioEngine!=='undefined'&&AudioEngine.speak('${s}',()=>{})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:5px 12px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;margin-bottom:16px" onmouseover="this.style.color='${color}';this.style.borderColor='${color}'" onmouseout="this.style.color='var(--ink3)';this.style.borderColor='var(--border)'">▶ Ouvir</button>`;
      }
      function ccOpts(options, answer, key, answered) {
        return options
          .map((opt, oi) => {
            let s = "padding:8px 15px;border:1px solid var(--border);font-size:13px;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--bg);transition:all 0.15s;";
            if (answered !== undefined) {
              if (oi === answer) s = "padding:8px 15px;border:1px solid #2d6a4f;background:rgba(45,106,79,0.1);color:#2d6a4f;font-size:13px;font-family:'Barlow',sans-serif;cursor:default;";
              else if (oi === answered) s = "padding:8px 15px;border:1px solid var(--red);background:rgba(139,26,26,0.08);color:var(--red);font-size:13px;font-family:'Barlow',sans-serif;cursor:default;text-decoration:line-through;";
            }
            return `<button style="${s}" onclick="ccAns('${key}',${oi})">${opt}</button>`;
          })
          .join('');
      }
      function ccFb(answered, answer, feedback) {
        if (answered === undefined) return '';
        const ok = answered === answer;
        return `<div style="margin-top:11px;padding:11px 15px;background:${ok ? 'rgba(45,106,79,0.06)' : 'var(--red-dim)'};border-left:3px solid ${ok ? '#2d6a4f' : 'var(--red)'};font-size:13px;color:${ok ? '#2d6a4f' : 'var(--red2)'};line-height:1.8">${ok ? '✓ ' : '✗ '}${feedback}</div>`;
      }

      // ── MENU ──
      function renderCCMenu(el) {
        const cc = cfState.cc;
        const cards = CC_CONCEPTS.map((concept) => {
          const total = concept.phases.length;
          const done = concept.phases.filter((_, i) => cc.answered[concept.id + '-' + i] !== undefined).length;
          const pct = Math.round((done / total) * 100);
          return `<div onclick="ccOpen('${concept.id}')" style="background:var(--surface);border:1px solid var(--border);padding:18px;cursor:pointer;position:relative;overflow:hidden;transition:all 0.18s" onmouseover="this.style.borderColor='#52796f';this.style.transform='translateY(-2px)'" onmouseout="this.style.borderColor='var(--border)';this.style.transform=''">
                  ${done >= total ? '<div style="position:absolute;top:8px;right:8px;background:#2d6a4f;color:#fff;font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;padding:2px 7px">✓ DONE</div>' : ''}
                  <div style="font-size:24px;margin-bottom:7px;line-height:1">${concept.icon}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;color:var(--ink);margin-bottom:3px">${concept.name}</div>
                  <div style="font-size:12px;color:var(--ink3);margin-bottom:10px;line-height:1.5">${concept.desc}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;color:#52796f;padding:3px 8px;background:rgba(82,121,111,0.08);border:1px solid rgba(82,121,111,0.2);display:inline-block;margin-bottom:11px">${concept.chunk}</div>
                  <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--ink4);margin-bottom:4px;font-family:'Barlow Condensed',sans-serif;letter-spacing:1px;text-transform:uppercase"><span>Progresso</span><span>${done}/${total}</span></div>
                  <div style="height:3px;background:var(--border);overflow:hidden"><div style="height:100%;width:100%;background:#52796f;transform-origin:left;transform:scaleX(${pct / 100});transition:transform 0.4s;will-change:transform"></div></div>
                </div>`;
        }).join('');
        el.innerHTML = `
          <div style="margin-bottom:16px">
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:17px;font-weight:800;letter-spacing:1px;color:var(--ink);margin-bottom:3px">💬 Context Choice</div>
            <div style="font-size:13px;color:var(--ink3);line-height:1.7;max-width:540px">Aprenda expressões pelo contexto — não pela tradução. Cada conceito tem 10 fases: da descoberta à produção própria.</div>
          </div>
          <div style="background:rgba(82,121,111,0.06);border:1px solid rgba(82,121,111,0.2);border-left:3px solid #52796f;padding:10px 15px;margin-bottom:20px;font-size:13px;color:var(--ink2);line-height:1.8"><strong>Regra fundamental:</strong> você nunca vai precisar adivinhar uma expressão que ainda não foi apresentada. A sequência vai da compreensão à produção gradualmente.</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px">${cards}</div>`;
      }

      function ccOpen(id) {
        const concept = CC_CONCEPTS.find((c) => c.id === id);
        if (!concept) return;
        cfState.cc.conceptId = id;
        cfState.cc.view = 'concept';
        let idx = 0;
        for (let i = 0; i < concept.phases.length; i++) {
          if (cfState.cc.answered[id + '-' + i] !== undefined) idx = i + 1;
          else break;
        }
        cfState.cc.phaseIdx = Math.min(idx, concept.phases.length - 1);
        cfState.cc.productionInput = '';
        cfState.cc.productionEval = null;
        renderCFContext();
        ccTop();
      }

      // ── PHASE ROUTER ──
      function renderCCPhase(el) {
        const cc = cfState.cc;
        const concept = CC_CONCEPTS.find((c) => c.id === cc.conceptId);
        if (!concept) {
          cc.view = 'menu';
          renderCFContext();
          return;
        }
        const phase = concept.phases[cc.phaseIdx];
        const total = concept.phases.length;
        const key = cc.conceptId + '-' + cc.phaseIdx;
        const answered = cc.answered[key];
        const COLORS = { discovery: '#1d6fa4', recognition: '#52796f', missing: '#c4922a', new_context: '#7b3fa0', production: '#8b1a1a' };
        const LABELS = { discovery: '🔍 Descoberta', recognition: '🎯 Reconhecimento', missing: '✏️ Complete', new_context: '🔄 Novo Contexto', production: '✍️ Produção' };
        const SUBS = { discovery: 'A expressão aparece completa. Entenda pelo contexto.', recognition: 'Identifique o chunk que carrega o significado.', missing: 'Recupere algo que você já conhece. Não é adivinhar.', new_context: 'Mesma expressão, nova situação. Ela pertence a uma intenção.', production: 'Use a expressão por conta própria.' };
        const color = COLORS[phase.type] || '#52796f';
        const pips = concept.phases
          .map((_, i) => {
            const d = cc.answered[cc.conceptId + '-' + i] !== undefined;
            const cur = i === cc.phaseIdx;
            return `<div style="flex:1;height:3px;border-radius:2px;background:${cur ? color : d ? '#2d6a4f' : 'var(--border)'};transition:background 0.3s"></div>`;
          })
          .join('');
        const isLast = cc.phaseIdx === total - 1;
        const allDone = concept.phases.every((_, i) => cc.answered[cc.conceptId + '-' + i] !== undefined);
        let body = '';
        const t = phase.type;
        if (t === 'discovery' || t === 'recognition') body = ccBodyMCQ(phase, key, answered, color);
        else if (t === 'missing') body = ccBodyMissing(phase, key, answered, color);
        else if (t === 'new_context') body = ccBodyNewCtx(phase, key, answered, color);
        else if (t === 'production') body = ccBodyProd(phase, key, answered, color);
        el.innerHTML = `<div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;flex-wrap:wrap">
              <button onclick="cfState.cc.view='menu';renderCFContext()" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:6px 13px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer" onmouseover="this.style.color='var(--ink)';this.style.borderColor='var(--ink)'" onmouseout="this.style.color='var(--ink3)';this.style.borderColor='var(--border)'">← Conceitos</button>
              <div style="flex:1"><div style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;color:var(--ink)">${concept.icon} ${concept.name}</div><div style="font-size:11px;color:var(--ink4);margin-top:1px">chunk: <strong style="color:#52796f">${concept.chunk}</strong></div></div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:var(--ink4)">${cc.phaseIdx + 1} / ${total}</div>
            </div>
            <div style="display:flex;gap:3px;margin-bottom:5px">${pips}</div>
            <div style="display:flex;justify-content:space-between;margin-bottom:16px">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${color}">${LABELS[phase.type] || phase.label}</div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;color:var(--ink4)">Fase ${cc.phaseIdx + 1}</div>
            </div>
            <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
              ${ccHdr(LABELS[phase.type] || phase.label, SUBS[phase.type] || '', color)}
              ${body}
            </div>
            ${
              answered !== undefined
                ? `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:13px;flex-wrap:wrap;gap:8px">
              <button onclick="ccGoPhase(${cc.phaseIdx - 1})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 16px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;${cc.phaseIdx === 0 ? 'opacity:0.3;cursor:not-allowed' : ''}" ${cc.phaseIdx === 0 ? 'disabled' : ''}>← Anterior</button>
              ${
                allDone && isLast
                  ? `<button onclick="cfState.cc.view='menu';renderCFContext();ccTop()" style="background:#2d6a4f;border:none;color:#fff;padding:8px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer">✓ Concluído → Voltar</button>`
                  : `<button onclick="ccGoPhase(${cc.phaseIdx + 1})" style="background:${color};border:none;color:#fff;padding:8px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer">${isLast ? 'Finalizar →' : 'Próxima →'}</button>`
              }
            </div>`
                : ''
            }
          </div>`;
      }

      function ccGoPhase(idx) {
        const concept = CC_CONCEPTS.find((c) => c.id === cfState.cc.conceptId);
        if (!concept || idx < 0 || idx >= concept.phases.length) return;
        cfState.cc.phaseIdx = idx;
        cfState.cc.productionInput = '';
        cfState.cc.productionEval = null;
        renderCFContext();
        ccTop();
      }

      function ccAns(key, val) {
        cfState.cc.answered[key] = val;
        renderCFContext();
      }

      // ── BODY: MCQ (discovery + recognition) ──
      function ccBodyMCQ(phase, key, answered, color) {
        const img = phase.image_desc ? ccImg(phase.image_desc) : '';
        return `${img}<div style="padding:20px">
                ${ccSentBox(phase.sentence, color)}
                ${ccListen(phase.sentence, color)}
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3);margin-bottom:9px">${phase.question}</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px">${ccOpts(phase.options, phase.answer, key, answered)}</div>
                ${ccFb(answered, phase.answer, phase.feedback)}
              </div>`;
      }

      // ── BODY: MISSING MEANING ──
      function ccBodyMissing(phase, key, answered, color) {
        const blankHTML = answered !== undefined ? `<span style="color:${answered === phase.answer ? '#2d6a4f' : 'var(--red)'};border-bottom:2px solid;font-weight:700">${phase.blank}</span>` : `<span style="display:inline-block;min-width:80px;border-bottom:3px solid ${color};color:${color};font-style:italic;text-align:center;padding:0 4px">______</span>`;
        const full = (phase.before || '') + phase.blank + (phase.after || '');
        return `<div style="padding:20px">
                ${ccSentBox((phase.before || '') + blankHTML + (phase.after || ''), color)}
                ${ccListen(full, color)}
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3);margin-bottom:9px">${phase.question}</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px">${ccOpts(phase.options, phase.answer, key, answered)}</div>
                ${ccFb(answered, phase.answer, phase.feedback)}
              </div>`;
      }

      // ── BODY: NEW CONTEXT ──
      function ccBodyNewCtx(phase, key, answered, color) {
        const filled = answered !== undefined ? `<strong style="color:#2d6a4f;border-bottom:2px solid #2d6a4f44">${phase.blank}</strong>` : `<span style="display:inline-block;min-width:80px;border-bottom:3px solid ${color};color:${color};font-style:italic;text-align:center;padding:0 4px">______</span>`;
        const sentHTML = phase.sentence.replace(/_{4,}/, filled);
        const fullText = phase.sentence.replace(/_{4,}/, phase.blank);
        return `${ccImg(phase.image_desc || '')}<div style="padding:20px">
                ${ccSentBox(sentHTML, color)}
                ${ccListen(fullText, color)}
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3);margin-bottom:9px">${phase.question}</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px">${ccOpts(phase.options, phase.answer, key, answered)}</div>
                ${ccFb(answered, phase.answer, phase.feedback)}
              </div>`;
      }

      // ── BODY: PRODUCTION ──
      function ccBodyProd(phase, key, answered, color) {
        const isDone = answered !== undefined;
        const val = cfState.cc.productionInput || '';
        const starterSafe = phase.starter.replace(/'/g, "\\'");
        const exHtml = phase.examples
          .map((ex) => {
            const exs = ex.replace(/'/g, "\\'");
            return `<div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:13px;color:var(--ink2);line-height:1.6;padding:6px 12px;border-left:2px solid ${color}44;margin-bottom:3px;font-style:italic">${ex} <button onclick="typeof AudioEngine!=='undefined'&&AudioEngine.speak('${exs}',()=>{})" style="background:transparent;border:none;color:var(--ink4);cursor:pointer;font-size:10px">▶</button></div>`;
          })
          .join('');
        return `<div style="padding:20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:11px">${phase.prompt}</div>
                <div style="display:flex;align-items:center;border:1px solid ${isDone ? '#2d6a4f44' : 'var(--border)'};overflow:hidden;margin-bottom:12px">
                  <div style="background:${color};color:#fff;padding:10px 14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;white-space:nowrap;flex-shrink:0">${phase.starter}</div>
                  <input type="text" id="cc-prod-input" value="${val}" placeholder="complete aqui..." style="flex:1;background:var(--bg);border:none;color:var(--ink);padding:10px 13px;font-size:14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;outline:none;min-width:0;${isDone ? 'pointer-events:none' : ''}" oninput="cfState.cc.productionInput=this.value" onkeydown="if(event.key==='Enter')ccSubmitProd('${key}')">
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
                  <button onclick="ccSubmitProd('${key}')" ${isDone ? 'disabled' : ''} style="background:${color};border:none;color:#fff;padding:8px 20px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer;${isDone ? 'opacity:0.5' : ''}">Verificar →</button>
                  <button onclick="typeof AudioEngine!=='undefined'&&AudioEngine.speak('${starterSafe}'+(document.getElementById('cc-prod-input')||{value:''}).value,()=>{})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 13px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer">▶ Ouvir</button>
                </div>
                ${isDone ? `<div style="margin-bottom:14px;padding:11px 14px;background:rgba(45,106,79,0.06);border-left:3px solid #2d6a4f;font-size:13px;color:#2d6a4f;line-height:1.8">✓ Frase registrada! Compare com os exemplos abaixo.</div>` : ''}
                <div style="background:var(--bg2);border:1px solid var(--border);overflow:hidden">
                  <div style="padding:8px 14px;background:var(--ink);font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.6)">Exemplos válidos — compare com o seu</div>
                  <div style="padding:11px 13px">${exHtml}</div>
                </div>
                ${isDone ? `<div style="margin-top:11px;padding:10px 14px;background:#fffbf0;border-left:3px solid var(--gold);font-size:13px;color:var(--ink2);line-height:1.8"><strong>Auto-avaliação:</strong> ${phase.feedback}</div>` : ''}
              </div>`;
      }

      function ccSubmitProd(key) {
        const inp = document.getElementById('cc-prod-input');
        const val = (inp ? inp.value : cfState.cc.productionInput).trim();
        if (!val) return;
        cfState.cc.productionInput = val;
        cfState.cc.answered[key] = val;
        renderCFContext();
      }

      // legacy stub
      function selectCFContext(qi, oi) {
        if (cfState.contextAnswers[qi] !== undefined) return;
        cfState.contextAnswers[qi] = oi;
      }

