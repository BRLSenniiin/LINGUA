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
              "context": "Você é o detetive: leia cada situação, ache as pistas e escolha a melhor interpretação. São 5 blocos de desafios.",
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
                }
              ]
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
              "type": "choice",
              "tag": "👀 FASE 8: LEITURA RELÂMPAGO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "isFlash": true,
              "flashSeconds": 4,
              "flashText": "\"I'm really <b>not looking forward to</b> tomorrow's exam.\"",
              "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa sente.",
              "question": "O que a pessoa sente?",
              "formula": "NOT LOOKING FORWARD TO = NÃO QUER QUE CHEGUE",
              "options": [
                {
                  "text": "Não quer que o dia chegue (receio)",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Está com receio da prova."
                },
                {
                  "text": "Mal pode esperar pela prova",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Está muito animado.",
                  "diffReason": "<strong>O \"NOT\" INVERTE.</strong> \"Not looking forward to\" é o oposto: não há vontade.",
                  "errType": "sentido"
                },
                {
                  "text": "Está indiferente à prova",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Tanto faz.",
                  "diffReason": "<strong>NÃO É INDIFERENÇA.</strong> O \"really not\" mostra um sentimento forte contra, não neutralidade.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "O <b>not</b> antes de <b>looking forward to</b> vira o oposto. Quem lê rápido precisa pegar o \"not\" de primeira.",
                "usageDetail": "Em inglês é comum \"not looking forward to\" para eventos chatos: o dentista, a prova, a reunião."
              }
            },
            {
              "type": "choice",
              "tag": "🔀 FASE 9: OUTRAS FORMAS",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "O bloco muda de forma: passado, negativa, pergunta, formal. Aqui você precisa reconhecer cada uma.",
              "question": "Qual frase fala de algo que JÁ aconteceu?",
              "formula": "LOOKED FORWARD TO = PASSADO",
              "options": [
                {
                  "text": "I looked forward to that concert.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Eu esperava ansioso por aquele show."
                },
                {
                  "text": "I'm looking forward to the concert.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Estou ansioso pelo show.",
                  "diffReason": "<strong>TEMPO.</strong> \"I'm looking\" é presente: o show ainda vem.",
                  "errType": "tempo"
                },
                {
                  "text": "I look forward to the concert.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Aguardo o show.",
                  "diffReason": "<strong>TEMPO.</strong> \"Look\" no presente: o show ainda não aconteceu.",
                  "errType": "tempo"
                }
              ],
              "feedback": {
                "anchor": "O <b>-ed</b> em <b>looked</b> é o sinal do passado: o bloco continua inteiro.",
                "usageDetail": "Em presente: look(s) forward to. Em andamento: am/is/are looking forward to. Em passado: looked forward to."
              }
            },
            {
              "type": "choice",
              "tag": "🏁 FASE 10: PROVA FINAL",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Jules",
              "chatMessage": "Mid-semester break starts Friday. I've been <b>looking forward to</b> sleeping in all week.",
              "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
              "question": "O que a pessoa quis dizer?",
              "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
              "options": [
                {
                  "text": "Está animada esperando o descanso",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Expectativa positiva."
                },
                {
                  "text": "Está olhando para a frente da sala de aula",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Tradução palavra por palavra.",
                  "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> O bloco fala de vontade, não de direção do olhar.",
                  "errType": "literal"
                },
                {
                  "text": "Está com medo das férias",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Receio.",
                  "diffReason": "<strong>SENTIDO OPOSTO.</strong> Quem dorme até tarde por uma semana está feliz, não com medo.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "Você leu <b>looking forward to</b> em um texto novo e entendeu a vontade de descansar.",
                "usageDetail": "Repare no que vem depois de <b>to</b>: aqui o <b>to</b> é preposição (como em \"to the party\"), por isso vem substantivo ou verbo com <b>-ing</b>."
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
              "context": "Você é o detetive: leia cada situação, ache as pistas e escolha a melhor interpretação. São 5 blocos de desafios.",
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
                }
              ]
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
              "type": "choice",
              "tag": "👀 FASE 8: LEITURA RELÂMPAGO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "isFlash": true,
              "flashSeconds": 4,
              "flashText": "\"I <b>can't help laughing</b> at his jokes.\"",
              "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa quis dizer.",
              "question": "O que a pessoa quer dizer?",
              "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
              "options": [
                {
                  "text": "Ri das piadas dele sem conseguir se conter",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Reação involuntária."
                },
                {
                  "text": "Não pode ajudar a rir",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Tradução palavra por palavra.",
                  "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Aqui \"help\" não é ajudar: em \"can't help laughing\" ele quer dizer evitar, conter-se.",
                  "errType": "literal"
                },
                {
                  "text": "Não ri das piadas dele",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Sentido contrário.",
                  "diffReason": "<strong>SENTIDO OPOSTO.</strong> O riso acontece, mesmo sem querer.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "Reação que escapa: <strong>can't help laughing</strong>.",
                "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: é uma reação que escapa do controle."
              }
            },
            {
              "type": "choice",
              "tag": "🔀 FASE 9: OUTRAS FORMAS",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "O bloco muda de forma: passado, \"it\", \"but\" e formal. Aqui você precisa reconhecer cada uma.",
              "question": "Qual frase fala de algo que JÁ aconteceu (sem querer)?",
              "formula": "COULDN'T HELP",
              "options": [
                {
                  "text": "I couldn't help laughing at the wedding.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Não consegui evitar rir no casamento."
                },
                {
                  "text": "I can't help laughing at weddings.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Não consigo evitar rir em casamentos.",
                  "diffReason": "<strong>TEMPO.</strong> \"Can't\" fala do presente ou do hábito, não de um fato único.",
                  "errType": "tempo"
                },
                {
                  "text": "I won't help laughing at the wedding.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Não vou ajudar a rir.",
                  "diffReason": "<strong>SENTIDO DIFERENTE.</strong> \"Won't\" é futuro/recusa, não reação que já aconteceu.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "<b>Couldn't help</b> + -ing marca a reação que já aconteceu.",
                "usageDetail": "Presente: can't help. Passado: couldn't help."
              }
            },
            {
              "type": "choice",
              "tag": "🏁 FASE 10: PROVA FINAL",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Jo",
              "chatMessage": "Sorry I'm late to the meeting. I stayed to watch the cat video again. I really <b>can't help it</b>.",
              "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
              "question": "O que a pessoa quis dizer?",
              "formula": "CAN'T HELP IT",
              "options": [
                {
                  "text": "Não conseguiu se conter",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Reação irresistível."
                },
                {
                  "text": "Não conseguiu ajudar no vídeo",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Tradução palavra por palavra.",
                  "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Aqui \"help\" não é ajudar.",
                  "errType": "literal"
                },
                {
                  "text": "Não quis se atrasar",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Sentido diferente.",
                  "diffReason": "<strong>SENTIDO DIFERENTE.</strong> O foco é que ele não se conteve diante do vídeo.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "Você reconheceu <b>can't help it</b> num texto novo.",
                "usageDetail": "Sem verbo depois, o \"it\" fecha o bloco."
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
              "context": "Você é o detetive: leia cada situação, ache as pistas e escolha a melhor interpretação. São 5 blocos de desafios.",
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
                }
              ]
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
              "type": "choice",
              "tag": "👀 FASE 8: LEITURA RELÂMPAGO",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "isFlash": true,
              "flashSeconds": 4,
              "flashText": "\"I <b>used to hate</b> coffee. Now I can't live without it.\"",
              "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa quis dizer.",
              "question": "O que mudou?",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "options": [
                {
                  "text": "Odiava antes; hoje adora",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Mudança de gosto."
                },
                {
                  "text": "Odeia hoje, como sempre",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Continua igual.",
                  "diffReason": "<strong>SENTIDO OPOSTO.</strong> \"Now I can't live without it\" mostra que mudou.",
                  "errType": "sentido"
                },
                {
                  "text": "Está se acostumando a odiar",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Processo.",
                  "diffReason": "<strong>SENTIDO DIFERENTE.</strong> \"Used to hate\" é um estado do passado, não um processo.",
                  "errType": "sentido"
                }
              ],
              "feedback": {
                "anchor": "O \"now\" em seguida é a pista: o ódio acabou.",
                "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be): é um hábito ou estado do passado que acabou."
              }
            },
            {
              "type": "choice",
              "tag": "🔀 FASE 9: OUTRAS FORMAS",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": false,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "context": "O bloco muda de forma: estado, hoje, processo e \"would\". Aqui você precisa reconhecer cada uma.",
              "question": "Em qual frase \"used to\" fala de um ESTADO do passado (não de uma ação)?",
              "formula": "USED TO + BE/HAVE/LIVE (ESTADO)",
              "options": [
                {
                  "text": "He used to be a lawyer.",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Ele era advogado antes."
                },
                {
                  "text": "He's used to being a lawyer.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Ele está acostumado a ser advogado.",
                  "diffReason": "<strong>SENTIDO DIFERENTE.</strong> \"Be used to\" fala de hoje, não de antes.",
                  "errType": "sentido"
                },
                {
                  "text": "He's getting used to be a lawyer.",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Mistura de formas.",
                  "diffReason": "<strong>FORMA.</strong> Depois de \"get used to\" o verbo leva -ing: being.",
                  "errType": "forma"
                }
              ],
              "feedback": {
                "anchor": "<b>Used to be</b> descreve como alguém ou algo era antes.",
                "usageDetail": "Used to serve para ações (play) e estados (be, have, live)."
              }
            },
            {
              "type": "choice",
              "tag": "🏁 FASE 10: PROVA FINAL",
              "showBreakdown": false,
              "showEmailMockup": false,
              "showChat": true,
              "showThoughtBubble": false,
              "showTimeline": false,
              "isResponseBuilder": false,
              "chatSender": "Nico",
              "chatMessage": "I <b>used to commute</b> two hours a day. Now I work ten minutes from home.",
              "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
              "question": "O que a pessoa quis dizer?",
              "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
              "options": [
                {
                  "text": "Fazia o trajeto antes; hoje não mais",
                  "correct": true,
                  "engMeaning": "",
                  "ptMeaning": "Hábito que acabou."
                },
                {
                  "text": "Faz duas horas de trajeto hoje",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Estado de hoje.",
                  "diffReason": "<strong>SENTIDO OPOSTO.</strong> \"Now I work ten minutes from home\" mostra que mudou.",
                  "errType": "sentido"
                },
                {
                  "text": "Usava duas horas como ferramenta",
                  "correct": false,
                  "engMeaning": "",
                  "ptMeaning": "Tradução palavra por palavra.",
                  "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Aqui \"used\" não é \"usar\".",
                  "errType": "literal"
                }
              ],
              "feedback": {
                "anchor": "Você reconheceu <b>used to</b> pelo contraste com o \"now\".",
                "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be): é um hábito ou estado do passado que acabou."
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

