// ════════════════════════════════════════════════════════════════════
// CONTEXT CHOICE — VARIANTES DAS FASES (perguntas e respostas que se alternam)
// Cada fase de cada expressão tem 3 variantes novas além da pergunta original
// (que continua em CC_CONCEPTS, em js/connectors-flow.js). Elas não aparecem em lista
// nenhuma: ao abrir o menu do jogo, js/stories-sets.js sorteia, para cada fase, uma entre
// a original e as 3 variantes, sem repetir a que saiu da última vez.
// Formato: CC_VARIANTS[id da expressão][número da fase na lista, começando em 0] = [variantes]
// Cada variante tem o mesmo formato de uma fase de CC_CONCEPTS. Para acrescentar uma,
// copie uma variante da mesma fase e troque o texto. Mantenha 1 opção correta por fase.
// ════════════════════════════════════════════════════════════════════
const CC_VARIANTS = {
  "looking-forward": {
    "0": [
      {
        "type": "investigate",
        "tag": "🔎 FASE 1: CONTEXT INVESTIGATION",
        "pickCount": 2,
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "Marco",
        "emailSubject": "Friday flight",
        "emailBody": "Hi Marco,<br>My flight lands at 9 on Friday, so please forward me the hotel address. I'm really looking forward to this trip: my suitcase has been packed since Monday!<br>Also, I'm looking for a good café near the station. Any ideas?",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que a pessoa espera algo com vontade.",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "looking forward to this trip",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Esperar com vontade por esta viagem."
          },
          {
            "text": "my suitcase has been packed since Monday",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "A mala está pronta desde segunda."
          },
          {
            "text": "forward me the hotel address",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Me encaminhe o endereço do hotel.",
            "diffReason": "<strong>PEGADINHA DA PALAVRA.</strong> <i>Forward</i> aqui é encaminhar uma informação, não esperar algo.",
            "errType": "pegadinha"
          },
          {
            "text": "looking for a good café",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Procurando um bom café.",
            "diffReason": "<strong>PARECIDA, MAS OUTRA.</strong> <i>Look for</i> = procurar. Começa com \"looking\", mas não fala de vontade de que algo aconteça.",
            "errType": "pegadinha"
          },
          {
            "text": "lands at 9 on Friday",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Pousa às 9 na sexta.",
            "diffReason": "<strong>É só informação de horário.</strong> Não mostra o que a pessoa sente.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Looking forward to this trip</strong> é a expressão e a mala pronta desde segunda confirma a empolgação. \"Looking for\" (procurar) e \"forward me\" (encaminhar) só parecem a mesma coisa.",
          "usageDetail": "Depois de <b>to</b> vem substantivo ou verbo com <b>-ing</b>: looking forward to <b>finding</b> out. Se vier verbo sem -ing, a frase fica errada."
        }
      },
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
        "chatSender": "Tomás",
        "chatMessage": "The final is tomorrow at 8 and I'm too excited to sleep. My brother and I are both looking forward to it like kids before Christmas. Right now I'm looking at the tickets: Gate C, row 12.",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que a pessoa espera algo com vontade.",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "looking forward to it",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Esperando com vontade por isso."
          },
          {
            "text": "too excited to sleep",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Empolgado demais para dormir."
          },
          {
            "text": "looking at the tickets",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Olhando os ingressos.",
            "diffReason": "<strong>PARECIDA, MAS OUTRA.</strong> <i>Look at</i> = olhar para algo que está na sua frente. Não fala de esperar o futuro.",
            "errType": "pegadinha"
          },
          {
            "text": "Gate C, row 12",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Portão C, fileira 12.",
            "diffReason": "<strong>É só um detalhe do ingresso.</strong> Não mostra sentimento nenhum.",
            "errType": "sentido"
          },
          {
            "text": "The final is tomorrow at 8",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "A final é amanhã às 8.",
            "diffReason": "<strong>É o fato esperado</strong>, não a expressão nem a prova do sentimento.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Looking forward to it</strong> é a expressão e <strong>too excited to sleep</strong> mostra a emoção positiva. \"Looking at\" só olha o que está na mão.",
          "usageDetail": "Depois de <b>to</b> vem substantivo ou verbo com <b>-ing</b>: looking forward to <b>finding</b> out. Se vier verbo sem -ing, a frase fica errada."
        }
      },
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
        "chatSender": "Rita",
        "chatMessage": "Her train arrives at 4:10. I haven't seen Lena in six years and I can't wait for the hug. Honestly, I'm looking forward to catching up on everything. Please don't forward this to the group, it's a surprise!",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que a pessoa espera algo com vontade.",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "looking forward to catching up",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Esperar com vontade para botar a conversa em dia."
          },
          {
            "text": "I can't wait for the hug",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Mal posso esperar pelo abraço."
          },
          {
            "text": "forward this to the group",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Encaminhar isto para o grupo.",
            "diffReason": "<strong>PEGADINHA DA PALAVRA.</strong> <i>Forward</i> é verbo aqui (encaminhar). Nada a ver com expectativa.",
            "errType": "pegadinha"
          },
          {
            "text": "Her train arrives at 4:10",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "O trem dela chega às 4:10.",
            "diffReason": "<strong>É só o horário.</strong> Informa quando, não o que Rita sente.",
            "errType": "sentido"
          },
          {
            "text": "I haven't seen Lena in six years",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Não vejo a Lena há seis anos.",
            "diffReason": "<strong>É o motivo, não a prova.</strong> Seis anos sem ver alguém pode gerar alegria ou receio; só as outras duas pistas mostram vontade.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Looking forward to catching up</strong> é a expressão e <strong>I can't wait for the hug</strong> confirma que a vontade é grande. \"Forward this\" é encaminhar uma mensagem.",
          "usageDetail": "Depois de <b>to</b> vem substantivo ou verbo com <b>-ing</b>: looking forward to <b>finding</b> out. Se vier verbo sem -ing, a frase fica errada."
        }
      }
    ],
    "1": [
      {
        "type": "choice",
        "tag": "🎯 FASE 2: SÓ UMA ENCAIXA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Cliente · e-mail",
        "chatMessage": "We've scheduled the demo for Tuesday at 10. Please confirm.",
        "context": "Intenção: confirmar e fechar um e-mail profissional com cordialidade e entusiasmo discreto. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "Confirmed. I look forward to meeting your team on Tuesday.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Confirmado. Aguardo com prazer o encontro com a sua equipe."
          },
          {
            "text": "Confirmed. I will be waiting for your team on Tuesday.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Confirmado. Estarei esperando a sua equipe.",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> Soa como quem espera parado, às vezes até cobrando. Falta a cordialidade.",
            "errType": "quase"
          },
          {
            "text": "Confirmed. I expect to meet your team on Tuesday.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Confirmado. Espero encontrar a sua equipe.",
            "diffReason": "<strong>TOM DE COBRANÇA.</strong> <i>Expect</i> soa como exigência ou previsão fria em e-mail profissional.",
            "errType": "tom"
          },
          {
            "text": "Confirmed. I look forward to meet your team on Tuesday.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Confirmado. Aguardo conhecer a sua equipe.",
            "diffReason": "<strong>ERRO DE REGÊNCIA.</strong> O <i>to</i> de \"look forward to\" é preposição: pede -ing (meeting), não o verbo base.",
            "errType": "regencia"
          }
        ],
        "feedback": {
          "anchor": "Em e-mail profissional, o fecho cordial é <strong>I look forward to meeting</strong>. As outras opções soam frias, exigentes ou erram a forma depois de <b>to</b>.",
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
        "chatSender": "Júlia",
        "chatMessage": "Results tomorrow! How are you feeling?",
        "context": "Intenção: dizer que está nervoso, mas que quer muito saber o resultado. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "Nervous, but I'm looking forward to finding out.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Nervoso, mas esperando com vontade para descobrir."
          },
          {
            "text": "Nervous, but I'm looking forward to find out.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Nervoso, mas esperando para descobrir.",
            "diffReason": "<strong>ERRO DE REGÊNCIA.</strong> Depois de \"look forward to\" o verbo vem com -ing: finding out.",
            "errType": "regencia"
          },
          {
            "text": "Nervous, but I'm waiting to find out.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Nervoso, mas esperando para descobrir.",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> Só diz que está esperando; não mostra que quer saber.",
            "errType": "quase"
          },
          {
            "text": "Nervous, but I'm expecting to find out.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Nervoso, mas prevendo descobrir.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> <i>Expect</i> é achar que vai acontecer, não é vontade.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Looking forward to finding out</strong> junta as duas ideias da intenção: o nervosismo convive com a vontade de saber. A versão sem -ing é o erro mais comum.",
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
        "chatSender": "Vovó",
        "chatMessage": "Your cousins are arriving on Sunday!",
        "context": "Intenção: uma criança respondendo empolgada, em tom carinhoso. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "Yay! I'm really looking forward to their visit, Grandma!",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Oba! Estou muito animada com a visita deles, vovó!"
          },
          {
            "text": "Yay! I'm really hoping for their visit, Grandma!",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Oba! Estou torcendo pela visita deles, vovó!",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> <i>Hope for</i> sugere incerteza; a visita já está confirmada.",
            "errType": "quase"
          },
          {
            "text": "Yay! I'm really waiting their visit, Grandma!",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Oba! Estou esperando a visita deles, vovó!",
            "diffReason": "<strong>ERRO DE REGÊNCIA.</strong> <i>Wait</i> pede \"for\" (waiting for). E, mesmo corrigido, perde a animação.",
            "errType": "regencia"
          },
          {
            "text": "Yay! I'm really expecting their visit, Grandma!",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Oba! Estou prevendo a visita deles, vovó!",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> <i>Expect</i> soa neutro, como quem apenas espera que aconteça.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Para animação carinhosa, o bloco natural é <strong>looking forward to</strong>. Hope for traz dúvida; waiting for e expecting não têm emoção.",
          "usageDetail": "Depois de <b>to</b> vem substantivo ou verbo com <b>-ing</b>: looking forward to <b>finding</b> out. Se vier verbo sem -ing, a frase fica errada."
        }
      }
    ],
    "2": [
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
          "env": "👨‍👩‍👧 Família",
          "sentence": "My kids are looking forward to the trip.",
          "expr": "looking forward to",
          "situation": "Crianças empolgadas com uma viagem que se aproxima."
        },
        "steps": [
          {
            "env": "🏢 Profissional",
            "sentence": "Our team looks forward to your feedback.",
            "expr": "looks forward to",
            "situation": "Uma equipe fecha um e-mail pedindo o retorno de um cliente.",
            "options": [
              {
                "text": "Aguarda com interesse a opinião, de forma cordial",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Olha para a frente na direção da opinião",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ninguém olha para a frente de verdade: o bloco inteiro virou \"esperar com vontade\".",
                "errType": "literal"
              },
              {
                "text": "Teme a opinião do cliente",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> O clima da situação é positivo; receio seria <i>dreading</i> ou <i>worried about</i>.",
                "errType": "sentido"
              },
              {
                "text": "Cobra a resposta do cliente com urgência",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso seria <i>expect</i> ou <i>wait for</i>, sem a vontade que a expressão carrega.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "🎶 Lazer",
            "sentence": "I'm really looking forward to the concert tonight.",
            "expr": "looking forward to",
            "situation": "Alguém fala de um show que acontece hoje à noite.",
            "options": [
              {
                "text": "Está muito animado esperando o show",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Está olhando para a frente do palco",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ninguém olha para a frente de verdade: o bloco inteiro virou \"esperar com vontade\".",
                "errType": "literal"
              },
              {
                "text": "Está preocupado com o show",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> O clima da situação é positivo; receio seria <i>dreading</i> ou <i>worried about</i>.",
                "errType": "sentido"
              },
              {
                "text": "Acha que o show vai acontecer",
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
          "anchor": "Da família ao trabalho e ao lazer, <b>looks forward to</b> e <b>looking forward to</b> são a mesma expressão: só mudam a pessoa e o tempo verbal.",
          "usageDetail": "O núcleo é sempre <b>look forward to</b>; muda só a forma (look / looks / 's looking). Depois de <b>to</b>, substantivo ou verbo com <b>-ing</b>."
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
          "env": "✉️ E-mail formal",
          "sentence": "I look forward to hearing from you.",
          "expr": "look forward to",
          "situation": "Final de um e-mail de candidatura a um emprego."
        },
        "steps": [
          {
            "env": "💼 Carreira",
            "sentence": "He's looking forward to retiring next year.",
            "expr": "looking forward to",
            "situation": "Um colega comenta a aposentadoria que está chegando.",
            "options": [
              {
                "text": "Espera com vontade a aposentadoria",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Olha para a frente enquanto se aposenta",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ninguém olha para a frente de verdade: o bloco inteiro virou \"esperar com vontade\".",
                "errType": "literal"
              },
              {
                "text": "Tem receio de se aposentar",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> O clima da situação é positivo; receio seria <i>dreading</i> ou <i>worried about</i>.",
                "errType": "sentido"
              },
              {
                "text": "Só sabe que vai se aposentar",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso seria <i>expect</i> ou <i>wait for</i>, sem a vontade que a expressão carrega.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "🎂 Família",
            "sentence": "We're all looking forward to Grandma's birthday dinner.",
            "expr": "looking forward to",
            "situation": "Uma família combina o jantar de aniversário da avó.",
            "options": [
              {
                "text": "Todos esperam com vontade o jantar de aniversário",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Todos olham para a frente do jantar",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ninguém olha para a frente de verdade: o bloco inteiro virou \"esperar com vontade\".",
                "errType": "literal"
              },
              {
                "text": "Todos têm receio do jantar",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> O clima da situação é positivo; receio seria <i>dreading</i> ou <i>worried about</i>.",
                "errType": "sentido"
              },
              {
                "text": "Todos acham que o jantar vai acontecer",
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
          "anchor": "Do e-mail formal à conversa de família, a expressão continua <b>look forward to</b>. O ambiente muda o tom, não a expressão.",
          "usageDetail": "O núcleo é sempre <b>look forward to</b>; muda só a forma (look / looks / 's looking). Depois de <b>to</b>, substantivo ou verbo com <b>-ing</b>."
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
          "env": "📺 Entretenimento",
          "sentence": "Fans are looking forward to the new season.",
          "expr": "looking forward to",
          "situation": "Fãs empolgados com a nova temporada de uma série."
        },
        "steps": [
          {
            "env": "🏫 Estudo",
            "sentence": "I'm looking forward to your presentation on Monday.",
            "expr": "looking forward to",
            "situation": "Uma professora fala com um aluno sobre a apresentação dele.",
            "options": [
              {
                "text": "Espera com interesse a apresentação, de forma encorajadora",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Olha para a frente da sala na apresentação",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ninguém olha para a frente de verdade: o bloco inteiro virou \"esperar com vontade\".",
                "errType": "literal"
              },
              {
                "text": "Teme a apresentação do aluno",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> O clima da situação é positivo; receio seria <i>dreading</i> ou <i>worried about</i>.",
                "errType": "sentido"
              },
              {
                "text": "Exige a apresentação do aluno",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso seria <i>expect</i> ou <i>wait for</i>, sem a vontade que a expressão carrega.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "🚆 Reencontro",
            "sentence": "Rita is looking forward to seeing Lena again.",
            "expr": "looking forward to",
            "situation": "Uma amiga fala do reencontro depois de seis anos.",
            "options": [
              {
                "text": "Espera com vontade rever a Lena",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Olha para a frente para ver a Lena",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ninguém olha para a frente de verdade: o bloco inteiro virou \"esperar com vontade\".",
                "errType": "literal"
              },
              {
                "text": "Tem medo de rever a Lena",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> O clima da situação é positivo; receio seria <i>dreading</i> ou <i>worried about</i>.",
                "errType": "sentido"
              },
              {
                "text": "Só acha que vai ver a Lena",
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
          "anchor": "Série, sala de aula e reencontro: três ambientes, uma expressão. Reconhecer o bloco é mais útil do que decorar uma situação.",
          "usageDetail": "O núcleo é sempre <b>look forward to</b>; muda só a forma (look / looks / 's looking). Depois de <b>to</b>, substantivo ou verbo com <b>-ing</b>."
        }
      }
    ],

    "4": [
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
        "question": "Construa a frase: “Nós estamos ansiosos para receber vocês.”",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "thinkQs": [
          "Quem é o sujeito? Ele é singular ou plural?",
          "Qual auxiliar combina com esse sujeito: “are” ou “is”?",
          "Qual é o bloco fixo da expressão e em que ordem ele fica?",
          "Depois de “to”, entra “welcome” ou “welcoming”?"
        ],
        "targetBlocks": [
          "We",
          "are",
          "looking",
          "forward",
          "to",
          "welcoming",
          "you"
        ],
        "availableBlocks": [
          "We",
          "are",
          "looking",
          "forward",
          "to",
          "welcoming",
          "you",
          "welcome",
          "is"
        ],
        "pieceNotes": {
          "welcome": "<strong>welcome</strong> não entra: depois do “to” da expressão (preposição) o verbo vai para -ing: welcoming.",
          "is": "<strong>is</strong> não combina com “We”: com we, you e they o auxiliar é are."
        },
        "explain": [
          {
            "pieces": "We",
            "why": "O sujeito abre a frase: somos nós que estamos ansiosos."
          },
          {
            "pieces": "are",
            "why": "O auxiliar concorda com o sujeito: We → are (nunca is)."
          },
          {
            "pieces": "looking forward to",
            "why": "Bloco fixo, sempre nessa ordem e sem nada no meio."
          },
          {
            "pieces": "welcoming",
            "why": "Depois do “to” (preposição) o verbo fica em -ing: welcoming."
          },
          {
            "pieces": "you",
            "why": "O objeto fecha a frase: quem será recebido."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>We are looking forward to welcoming you</strong>. O auxiliar muda conforme o sujeito (am, is, are); o bloco <b>looking forward to</b> não muda.",
          "usageDetail": "Estrutura: <b>sujeito + am/is/are + looking forward to + substantivo ou verbo com -ing</b>. Truque: se cabe um substantivo no lugar (looking forward to <b>the party</b>), o verbo depois do <b>to</b> precisa de <b>-ing</b>."
        }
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
        "question": "Construa a frase: “Ela está ansiosa pela viagem.”",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "thinkQs": [
          "Quem é o sujeito e qual auxiliar combina com ele?",
          "O auxiliar vem antes ou depois de “looking”?",
          "Qual preposição fecha o bloco da expressão: “to” ou “for”?",
          "Depois do “to”, a peça é um substantivo: precisa de -ing?"
        ],
        "targetBlocks": [
          "She",
          "is",
          "looking",
          "forward",
          "to",
          "the",
          "trip"
        ],
        "availableBlocks": [
          "She",
          "is",
          "looking",
          "forward",
          "to",
          "the",
          "trip",
          "for"
        ],
        "pieceNotes": {
          "for": "<strong>for</strong> não entra: o erro mais comum é “looking forward for”. A preposição desta expressão é sempre <b>to</b>."
        },
        "explain": [
          {
            "pieces": "She",
            "why": "O sujeito abre a frase: quem está ansiosa."
          },
          {
            "pieces": "is",
            "why": "She → is. O auxiliar vem logo depois do sujeito e antes de “looking”."
          },
          {
            "pieces": "looking forward to",
            "why": "Bloco fixo; a preposição é sempre “to”, nunca “for”."
          },
          {
            "pieces": "the trip",
            "why": "Depois do “to” vem um substantivo (the trip). Substantivo não precisa de -ing; só o verbo precisa."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>She is looking forward to the trip</strong>. Depois de <b>to</b> pode vir substantivo (the trip) ou verbo em -ing (traveling).",
          "usageDetail": "Estrutura: <b>sujeito + am/is/are + looking forward to + substantivo ou verbo com -ing</b>. Truque: se cabe um substantivo no lugar (looking forward to <b>the party</b>), o verbo depois do <b>to</b> precisa de <b>-ing</b>."
        }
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
        "question": "Construa a frase: “Estou ansioso para ter notícias suas.”",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "thinkQs": [
          "Que peça abre a frase e onde entra o auxiliar?",
          "Qual é o bloco fixo da expressão?",
          "Depois de “to”, entra “hear” ou “hearing”?",
          "Para “ter notícias suas”, o que vem depois de “hearing”: “you” sozinho ou “from you”?"
        ],
        "targetBlocks": [
          "I",
          "am",
          "looking",
          "forward",
          "to",
          "hearing",
          "from",
          "you"
        ],
        "availableBlocks": [
          "I",
          "am",
          "looking",
          "forward",
          "to",
          "hearing",
          "from",
          "you",
          "hear"
        ],
        "pieceNotes": {
          "hear": "<strong>hear</strong> não entra: depois do “to” da expressão (preposição) o verbo vai para -ing: hearing."
        },
        "explain": [
          {
            "pieces": "I",
            "why": "O sujeito abre a frase."
          },
          {
            "pieces": "am",
            "why": "O auxiliar I → am vem logo depois do sujeito."
          },
          {
            "pieces": "looking forward to",
            "why": "Bloco fixo, nessa ordem."
          },
          {
            "pieces": "hearing",
            "why": "Depois do “to” (preposição), o verbo fica em -ing."
          },
          {
            "pieces": "from you",
            "why": "“Hear from you” quer dizer ter notícias suas. Sem o “from”, “hearing you” seria só ouvir a sua voz."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>I am looking forward to hearing from you</strong>. O “from” muda o sentido de hear: ter notícias.",
          "usageDetail": "Estrutura: <b>sujeito + am/is/are + looking forward to + substantivo ou verbo com -ing</b>. Truque: se cabe um substantivo no lugar (looking forward to <b>the party</b>), o verbo depois do <b>to</b> precisa de <b>-ing</b>."
        }
      }
    ],
    "5": [
      {
        "type": "choice",
        "tag": "💬 FASE 6: COMPLETE A CONVERSA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Carla · trabalho",
        "chatMessage": "Dr. Lee joins our team next week.<br><b>Você:</b> Great! [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "LOOKING FORWARD TO + WORKING",
        "options": [
          {
            "text": "I'm looking forward to working with her.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Estou animado para trabalhar com ela."
          },
          {
            "text": "I look forward to work with her.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o -ing.",
            "diffReason": "<strong>FALTOU O -ING.</strong> Depois de \"to\" (preposição) o verbo vai com -ing: working.",
            "errType": "regencia"
          },
          {
            "text": "I'm afraid of working with her.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tenho medo de trabalhar com ela.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> Você começou com \"Great!\": a resposta tem que seguir esse clima.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "O \"Great!\" já dá o tom positivo. <strong>I'm looking forward to working with her.</strong> fecha a conversa.",
          "usageDetail": "Repare no que vem depois de <b>to</b>: aqui o <b>to</b> é preposição (como em \"to the party\"), por isso vem substantivo ou verbo com <b>-ing</b>."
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
        "chatSender": "Lia · viagem",
        "chatMessage": "Two more days and we're in Lisbon!<br><b>Você:</b> I can't wait! [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "LOOKING FORWARD TO + SUBSTANTIVO",
        "options": [
          {
            "text": "I'm looking forward to the pastel de nata.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Estou ansioso pelo pastel de nata."
          },
          {
            "text": "I'm looking forward to eat the pastel de nata.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o -ing.",
            "diffReason": "<strong>FALTOU O -ING.</strong> Se vier verbo depois do \"to\", ele leva -ing: eating.",
            "errType": "regencia"
          },
          {
            "text": "I'm looking forward for the pastel de nata.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Usou \"for\" no lugar de \"to\".",
            "diffReason": "<strong>PREPOSIÇÃO ERRADA.</strong> O bloco fixo é \"look forward TO\", nunca \"for\".",
            "errType": "regencia"
          }
        ],
        "feedback": {
          "anchor": "Depois do <b>to</b> pode vir um substantivo direto: looking forward to <strong>the pastel de nata</strong>.",
          "usageDetail": "Se quiser usar verbo, ele vai com -ing: looking forward to <b>eating</b>."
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
        "chatSender": "Teo · série",
        "chatMessage": "The finale airs tonight.<br><b>Você:</b> I know. [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "I'VE BEEN LOOKING FORWARD TO IT",
        "options": [
          {
            "text": "I've been looking forward to it since episode 1.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Estou esperando por isso desde o episódio 1."
          },
          {
            "text": "I've been looking forward it since episode 1.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o \"to\".",
            "diffReason": "<strong>FALTOU O \"TO\".</strong> O bloco fixo é \"looking forward to\".",
            "errType": "regencia"
          },
          {
            "text": "I've been looked forward to it since episode 1.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Usou \"looked\" depois de \"been\".",
            "diffReason": "<strong>FORMA DO VERBO.</strong> Depois de \"I've been\" vem o -ing: looking.",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "\"Since episode 1\" pede o presente perfeito contínuo: <strong>I've been looking forward to it</strong>.",
          "usageDetail": "É o mesmo bloco, só muda a forma do primeiro verbo."
        }
      }
    ],
    "6": [
      {
        "type": "choice",
        "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": true,
        "emailTo": "hiring@techcompany.com",
        "emailSubject": "Interview Confirmation",
        "emailBody": "Dear Hiring Team,<br>Thank you for the opportunity to interview for the position.<br><br><span class=\"email-blank\">[ Selecione a resposta profissional instantânea ]</span><br><br>Sincerely,<br>Candidate",
        "context": "Você precisa responder rapidamente ao convite de entrevista confirmando sua presença e entusiasmo.",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "I LOOK FORWARD TO MEETING YOU / SPEAKING WITH YOU",
        "options": [
          {
            "text": "I look forward to meeting you all tomorrow.",
            "correct": true,
            "engMeaning": "I look forward to meeting...",
            "ptMeaning": "Fico no aguardo de conhecer todos vocês amanhã."
          },
          {
            "text": "I look forward to meet you all tomorrow.",
            "correct": false,
            "engMeaning": "I look forward to meet...",
            "ptMeaning": "[Erro Gramatical] Infinitivo 'meet' sem -ING.",
            "diffReason": "<strong>Erro Gramatical:</strong> Faltou a terminação -ING em 'meeting'."
          },
          {
            "text": "I'm seeing the hour to meet you all.",
            "correct": false,
            "engMeaning": "I'm seeing the hour...",
            "ptMeaning": "[Tradução Literal] Calque de 'estou vendo a hora'.",
            "diffReason": "<strong>Tradução Literal:</strong> Não utilize 'seeing the hour' em inglês."
          }
        ],
        "feedback": {
          "anchor": "🎯 <strong>EXCELENTE!</strong> Sua mente ativou instantaneamente a estrutura correta para e-mails profissionais."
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
        "chatSender": "💬 Emma (Amiga)",
        "chatMessage": "Hey! Are you coming to the beach trip this weekend?",
        "context": "Sua amiga Emma te chamou no WhatsApp para saber se você vai para a viagem da praia.",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "INFORMAL EMPOLGADO ➔ I'M LOOKING FORWARD TO GOING!",
        "options": [
          {
            "text": "Yes! I'm really looking forward to going!",
            "correct": true,
            "engMeaning": "I'm really looking forward to going!",
            "ptMeaning": "Sim! Estou muito ansioso / empolgado para ir!"
          },
          {
            "text": "Yes! I look forward to go!",
            "correct": false,
            "engMeaning": "I look forward to go!",
            "ptMeaning": "[Tom Formal + Erro de Verbo] Erro de regência.",
            "diffReason": "<strong>Incorreto:</strong> Falta o sufixo -ING no verbo 'go' (going) e o tom 'I look forward' soa formal demais para uma conversa de praia."
          },
          {
            "text": "Yes! I am anxious for go!",
            "correct": false,
            "engMeaning": "I am anxious for go!",
            "ptMeaning": "[Erro de Regência e Sentido] Uso de anxious + for.",
            "diffReason": "<strong>Incorreto:</strong> 'Anxious for go' é gramaticalmente incorreto em inglês."
          }
        ],
        "feedback": {
          "anchor": "🔥 <strong>PERFEITO!</strong> Uso do gerúndio com tom informal dinâmico (<em>\"I'm really looking forward to going!\"</em>)."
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
        "chatSender": "💬 hr@globalbank.com",
        "chatMessage": "Hello! Your first day is confirmed for Monday at 9 AM.",
        "context": "O RH confirmou seu primeiro dia. Responda em menos de 5 segundos para mostrar prontidão.",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "I LOOK FORWARD TO + JOINING",
        "options": [
          {
            "text": "I look forward to joining the team on Monday.",
            "correct": true,
            "engMeaning": "I look forward to joining...",
            "ptMeaning": "Fico no aguardo de entrar na equipe na segunda."
          },
          {
            "text": "I look forward to join the team on Monday.",
            "correct": false,
            "engMeaning": "I look forward to join...",
            "ptMeaning": "Faltou -ING no verbo join.",
            "diffReason": "<strong>Erro de Velocidade e Regência:</strong> 'to' + verbo com <strong>-ING</strong>!"
          },
          {
            "text": "I'm looking forward join the team on Monday.",
            "correct": false,
            "engMeaning": "looking forward join...",
            "ptMeaning": "Faltou 'to' e -ING.",
            "diffReason": "<strong>Incompleto:</strong> O chunk é 'looking forward <strong>to joining</strong>'."
          }
        ],
        "feedback": {
          "anchor": "⚡ <strong>REAÇÃO RÁPIDA!</strong> Resposta pronta e automática.",
          "usageDetail": "Sob pressão, repita o molde: <em>look forward to + -ING</em>."
        }
      }
    ],
    "7": [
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
        "flashText": "\"We're all <b>looking forward to</b> the weekend!\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa sente.",
        "question": "O que o grupo sente?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "Está animado esperando o fim de semana",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Expectativa positiva."
          },
          {
            "text": "Está com medo do fim de semana",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Receio.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> Sem \"not\", o bloco é positivo.",
            "errType": "sentido"
          },
          {
            "text": "Está olhando para frente na estrada",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Não há estrada na frase: é um sentimento sobre o fim de semana.",
            "errType": "literal"
          }
        ],
        "feedback": {
          "anchor": "\"We're all looking forward to the weekend\" é puro clima de sexta-feira: expectativa de todo mundo.",
          "usageDetail": "O \"all\" reforça que o sentimento é do grupo inteiro."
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
        "flashText": "\"<b>Are you looking forward to</b> the trip?\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa sente.",
        "question": "O que a pessoa está fazendo?",
        "formula": "ARE YOU LOOKING FORWARD TO...? = ESTÁ ANIMADO COM...?",
        "options": [
          {
            "text": "Perguntando se você está animado com a viagem",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Pergunta sobre a expectativa."
          },
          {
            "text": "Convidando você para a viagem",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Convite.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Convite seria \"Do you want to come on the trip?\".",
            "errType": "sentido"
          },
          {
            "text": "Reclamando da viagem",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Queixa.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> É uma pergunta, e perguntas com \"looking forward to\" querem saber se há animação.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Na pergunta o \"are\" vem antes do \"you\": <b>Are you looking forward to...?</b> pergunta se há expectativa.",
          "usageDetail": "Resposta curta natural: \"Yes, I can't wait!\" ou \"Not really.\""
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
        "flashText": "\"I <b>looked forward to</b> this for years, and it was worth it.\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa sente.",
        "question": "O que a pessoa quer dizer?",
        "formula": "LOOKED FORWARD TO = ESPEROU COM VONTADE (PASSADO)",
        "options": [
          {
            "text": "Esperou animada por anos e valeu a pena",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Já aconteceu; valeu a pena."
          },
          {
            "text": "Vai esperar por anos",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Futuro.",
            "diffReason": "<strong>TEMPO.</strong> \"Looked\" e \"was worth it\" são passado: já aconteceu.",
            "errType": "tempo"
          },
          {
            "text": "Desistiu depois de anos",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desistência.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> \"It was worth it\" diz que valeu a pena, o contrário de desistir.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "O \"-ed\" em <b>looked</b> e o \"was\" em \"was worth it\" mostram que a história já terminou bem.",
          "usageDetail": "O bloco continua o mesmo: só o primeiro verbo vai para o passado."
        }
      }
    ],
    "8": [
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
        "question": "Em qual frase a pessoa NÃO está animada?",
        "formula": "NOT LOOKING FORWARD TO = SEM VONTADE",
        "options": [
          {
            "text": "I'm not looking forward to the meeting.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não estou ansioso pela reunião."
          },
          {
            "text": "I'm looking forward to the meeting.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estou ansioso pela reunião.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> Sem \"not\", é expectativa positiva.",
            "errType": "sentido"
          },
          {
            "text": "We're all looking forward to the meeting.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estamos todos ansiosos pela reunião.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> Também positiva, só que em grupo.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Um único <b>not</b> inverte o sentido do bloco inteiro.",
          "usageDetail": "Para reclamar de algo de forma leve, \"I'm not looking forward to...\" é bem comum."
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
        "question": "Qual frase é uma pergunta sobre expectativa?",
        "formula": "ARE YOU LOOKING FORWARD TO...?",
        "options": [
          {
            "text": "Are you looking forward to the finale?",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Você está ansioso pelo final?"
          },
          {
            "text": "You are looking forward the finale?",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o \"to\".",
            "diffReason": "<strong>FALTOU O \"TO\".</strong> O bloco é \"looking forward to\".",
            "errType": "regencia"
          },
          {
            "text": "Do you forward look to the finale?",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Ordem das palavras errada.",
            "diffReason": "<strong>ORDEM TROCADA.</strong> O bloco é \"look forward to\", nessa ordem.",
            "errType": "ordem"
          }
        ],
        "feedback": {
          "anchor": "A pergunta inverte o auxiliar: <b>Are you</b> looking forward to...?",
          "usageDetail": "Respostas: \"Yes, I am!\" / \"Not really.\""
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
        "question": "Qual é a versão mais FORMAL de \"Mal posso esperar para receber você\"?",
        "formula": "WE LOOK FORWARD TO WELCOMING YOU = FORMAL",
        "options": [
          {
            "text": "We look forward to welcoming you.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Aguardamos com prazer a sua visita."
          },
          {
            "text": "Can't wait to see ya!",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Mal posso esperar para ver você!",
            "diffReason": "<strong>TOM.</strong> Muito informal para um convite de empresa.",
            "errType": "tom"
          },
          {
            "text": "I'm super hyped to see you!",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estou super empolgado para ver você!",
            "diffReason": "<strong>TOM.</strong> Gíria de amigos; não combina com formalidade.",
            "errType": "tom"
          }
        ],
        "feedback": {
          "anchor": "<b>We look forward to...</b> é a versão formal clássica: e-mail, convite, atendimento.",
          "usageDetail": "Entre amigos: \"Can't wait!\". Em empresas: \"We look forward to...\"."
        }
      }
    ],
    "9": [
      {
        "type": "choice",
        "tag": "🏁 FASE 10: PROVA FINAL",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "candidate@mail.com",
        "emailSubject": "Your application",
        "emailBody": "Dear Ms. Reed,<br>Thank you for your interest in the position.<br>We <b>look forward to</b> receiving your application.<br>Sincerely,<br>Northwind HR",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que a pessoa quis dizer?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "Aguardam o envio da candidatura",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Tom educado e positivo."
          },
          {
            "text": "Estão desconfiando da candidatura",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desconfiança.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> O e-mail agradece o interesse; não há desconfiança.",
            "errType": "sentido"
          },
          {
            "text": "Estão olhando para a frente da empresa",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Em e-mail, o bloco é só uma fórmula de cortesia.",
            "errType": "literal"
          }
        ],
        "feedback": {
          "anchor": "Você reconheceu a fórmula de e-mail de empresa: <b>We look forward to</b> + algo = aguardamos com prazer.",
          "usageDetail": "Repare no que vem depois de <b>to</b>: aqui o <b>to</b> é preposição (como em \"to the party\"), por isso vem substantivo ou verbo com <b>-ing</b>."
        }
      },
      {
        "type": "choice",
        "tag": "🏁 FASE 10: PROVA FINAL",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": true,
        "showTimeline": false,
        "isResponseBuilder": false,
        "thoughtText": "Ten more minutes and the boss fight starts. Honestly? <b>Not looking forward to</b> this one.",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que a pessoa quis dizer?",
        "formula": "NOT LOOKING FORWARD TO = SEM VONTADE",
        "options": [
          {
            "text": "Está com receio da luta",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Sem vontade de enfrentar."
          },
          {
            "text": "Está animado para a luta",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Expectativa positiva.",
            "diffReason": "<strong>O \"NOT\" INVERTE.</strong> \"Not looking forward to\" é o oposto da vontade.",
            "errType": "sentido"
          },
          {
            "text": "Está distraído e nem notou",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Distração.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Ele conta os minutos e diz \"Honestly?\": é uma opinião sincera, não distração.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "O <b>not</b> inverteu tudo: você reconheceu mesmo dentro de um pensamento rápido.",
          "usageDetail": "Leitura relâmpago na vida real: é exatamente assim que a expressão aparece em legendas e posts."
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
        "chatSender": "Tom",
        "chatMessage": "<b>Are you looking forward to</b> the move?",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que Tom perguntou?",
        "formula": "ARE YOU LOOKING FORWARD TO...?",
        "options": [
          {
            "text": "Se você está animado com a mudança",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Pergunta sobre a expectativa."
          },
          {
            "text": "Se você vai se mudar para a frente",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> O bloco não fala de direção.",
            "errType": "literal"
          },
          {
            "text": "Se você quer ajuda com a mudança",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Oferta de ajuda.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Oferta de ajuda seria \"Do you need help with the move?\".",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Você reconheceu a pergunta <b>Are you looking forward to...?</b> em um texto curto.",
          "usageDetail": "Respostas naturais: \"Yes, I can't wait!\" / \"Honestly, not really.\""
        }
      }
    ]
  },
  "cant-help": {
    "0": [
      {
        "type": "investigate",
        "tag": "🔎 FASE 1: CONTEXT INVESTIGATION",
        "pickCount": 2,
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "Prof. Costa",
        "emailSubject": "About today",
        "emailBody": "Dear Prof. Costa,<br>I'm so sorry I laughed when you tripped on the cable. I tried to hold it in, but I can't help laughing every time I think about it.<br>I also can't help with the cleanup tomorrow: I have a dentist appointment.",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que a reação escapa do controle da pessoa.",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "can't help laughing",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não consigo evitar rir."
          },
          {
            "text": "I tried to hold it in",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Eu tentei me segurar."
          },
          {
            "text": "can't help with the cleanup",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Não posso ajudar na limpeza.",
            "diffReason": "<strong>PEGADINHA DAS MESMAS PALAVRAS.</strong> Aqui é não poder colaborar com uma tarefa, sem relação com reação involuntária.",
            "errType": "pegadinha"
          },
          {
            "text": "I'm so sorry I laughed",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Sinto muito por ter rido.",
            "diffReason": "<strong>É um pedido de desculpas.</strong> Mostra arrependimento, não que a reação seja impossível de evitar.",
            "errType": "sentido"
          },
          {
            "text": "when you tripped on the cable",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Quando você tropeçou no cabo.",
            "diffReason": "<strong>É a causa da cena</strong>, não a expressão nem a prova do sentido.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Can't help laughing</strong> é a expressão e <strong>I tried to hold it in</strong> confirma: o esforço falhou. O \"can't help with the cleanup\" é outra coisa (não poder ajudar).",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: can't help <b>laughing</b>. Se vier uma pessoa (can't help <b>you</b>), o sentido muda para \"não posso te ajudar\"."
        }
      },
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
        "chatSender": "Bia",
        "chatMessage": "My dog goes crazy at the door when I get home. I know I should stay calm and not reward it, but I can't help smiling. Honestly, I can't stand how cute he is.",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que a reação escapa do controle da pessoa.",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "can't help smiling",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não consigo evitar sorrir."
          },
          {
            "text": "I know I should stay calm",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Sei que deveria ficar calma."
          },
          {
            "text": "can't stand how cute he is",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Não aguento de tão fofo que é.",
            "diffReason": "<strong>PARECIDA, MAS OUTRA.</strong> <i>Can't stand</i> = não suportar. Aqui é um exagero carinhoso e não a expressão do jogo.",
            "errType": "pegadinha"
          },
          {
            "text": "goes crazy at the door",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Fica doido na porta.",
            "diffReason": "<strong>É o comportamento do cachorro</strong>, não a reação dela.",
            "errType": "sentido"
          },
          {
            "text": "when I get home",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Quando chego em casa.",
            "diffReason": "<strong>É só o momento</strong> em que a cena acontece.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Can't help smiling</strong> é a expressão e <strong>I know I should stay calm</strong> mostra o contraste: ela sabe o que devia fazer, mas o sorriso escapa. \"Can't stand\" é outra expressão (não suportar).",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: can't help <b>laughing</b>. Se vier uma pessoa (can't help <b>you</b>), o sentido muda para \"não posso te ajudar\"."
        }
      },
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
        "chatSender": "Caio",
        "chatMessage": "Mark came in with bright blue hair today. Everyone pretends not to notice, but I can't help staring. Rita can't help us with the report today, she's out.",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que a reação escapa do controle da pessoa.",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "can't help staring",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não consigo evitar encarar."
          },
          {
            "text": "Everyone pretends not to notice",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Todo mundo finge não notar."
          },
          {
            "text": "Rita can't help us with the report",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Rita não pode nos ajudar com o relatório.",
            "diffReason": "<strong>PEGADINHA DAS MESMAS PALAVRAS.</strong> Aqui é não poder ajudar com uma tarefa, não uma reação involuntária.",
            "errType": "pegadinha"
          },
          {
            "text": "bright blue hair",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Cabelo azul vivo.",
            "diffReason": "<strong>É o que chama a atenção</strong>, não a expressão nem a prova do sentido.",
            "errType": "sentido"
          },
          {
            "text": "she's out",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Ela está fora hoje.",
            "diffReason": "<strong>É só o motivo da ausência</strong> da Rita. Nada a ver com a reação do Caio.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Can't help staring</strong> é a expressão e <strong>Everyone pretends not to notice</strong> cria o contraste: todos se seguram, ele não consegue. \"Rita can't help us\" é outro sentido.",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: can't help <b>laughing</b>. Se vier uma pessoa (can't help <b>you</b>), o sentido muda para \"não posso te ajudar\"."
        }
      }
    ],
    "1": [
      {
        "type": "choice",
        "tag": "🎯 FASE 2: SÓ UMA ENCAIXA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Chefe",
        "chatMessage": "Why are you smiling? This is a serious meeting.",
        "context": "Intenção: pedir desculpa e dizer que o sorriso escapa sem você querer. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "Sorry, I can't help smiling. It's a nervous habit.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Desculpe, não consigo evitar sorrir."
          },
          {
            "text": "Sorry, I can't stop smiling. It's a nervous habit.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desculpe, não consigo parar de sorrir.",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> <i>Can't stop</i> fala de não conseguir parar; para a reação nervosa que escapa, <i>can't help</i> é o natural.",
            "errType": "quase"
          },
          {
            "text": "Sorry, I can't help to smile. It's a nervous habit.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desculpe, não consigo evitar para sorrir.",
            "diffReason": "<strong>ERRO DE REGÊNCIA.</strong> Depois de <i>can't help</i> vem -ing (smiling), não <i>to</i> + verbo.",
            "errType": "regencia"
          },
          {
            "text": "Sorry, I can't help you smile. It's a nervous habit.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desculpe, não posso te ajudar a sorrir.",
            "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> Com uma pessoa depois (<i>help you</i>), vira \"não posso te ajudar\".",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "O sorriso nervoso é involuntário: <strong>can't help smiling</strong>. Com \"you\" no meio, a frase passa a falar de ajudar o chefe.",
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
        "chatSender": "Vizinho",
        "chatMessage": "Your music is great, but it's 11 p.m.",
        "context": "Intenção: se desculpar: você ama a música e canta junto sem perceber. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "Sorry! I can't help singing along when this song comes on.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Desculpe! Não consigo evitar cantar junto quando essa música toca."
          },
          {
            "text": "Sorry! I keep singing along when this song comes on.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desculpe! Continuo cantando junto.",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> <i>Keep</i> = continuar fazendo; não diz que a reação é involuntária.",
            "errType": "quase"
          },
          {
            "text": "Sorry! I can't help sing along when this song comes on.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desculpe! Não consigo evitar cantar junto.",
            "diffReason": "<strong>ERRO DE FORMA.</strong> Depois de <i>can't help</i> o verbo precisa de -ing: singing.",
            "errType": "forma"
          },
          {
            "text": "Sorry! I don't help singing along when this song comes on.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desculpe! Eu não ajudo cantar junto.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> O bloco certo é <i>can't help + -ing</i>.",
            "errType": "literal"
          }
        ],
        "feedback": {
          "anchor": "A música \"puxa\" a reação sem você decidir: <strong>can't help singing along</strong>. Com <i>keep</i> a frase só diz que você continua cantando.",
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
        "chatSender": "Gui",
        "chatMessage": "Dude, you cried at the wedding?!",
        "context": "Intenção: admitir, rindo, que casamentos sempre te emocionam sem você conseguir evitar. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "I know! I can't help getting emotional at weddings.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Eu sei! Não consigo evitar me emocionar em casamentos."
          },
          {
            "text": "I know! I can't avoid getting emotional at weddings.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu sei! Não consigo evitar me emocionar.",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> Gramatical e compreensível, mas soa formal; nativos usam <i>can't help</i> para reação involuntária.",
            "errType": "quase"
          },
          {
            "text": "I know! I can't help get emotional at weddings.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu sei! Não consigo evitar me emocionar.",
            "diffReason": "<strong>ERRO DE FORMA.</strong> Depois de <i>can't help</i> vem -ing: getting.",
            "errType": "forma"
          },
          {
            "text": "I know! I can't help you get emotional at weddings.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu sei! Não posso te ajudar a se emocionar.",
            "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> Com \"you\", o verbo <i>help</i> volta a ser ajudar alguém.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "A emoção vem sozinha, então o natural é <strong>can't help getting</strong>. <i>Can't avoid</i> até funciona, mas soa mais formal.",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: can't help <b>laughing</b>. Se vier uma pessoa (can't help <b>you</b>), o sentido muda para \"não posso te ajudar\"."
        }
      }
    ],
    "2": [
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
          "env": "🐶 Casa",
          "sentence": "We couldn't help smiling when the puppy arrived.",
          "expr": "couldn't help smiling",
          "situation": "Uma família sorri ao ver o filhote chegar."
        },
        "steps": [
          {
            "env": "🏢 Profissional",
            "sentence": "I can't help feeling that we should wait for more data.",
            "expr": "can't help feeling",
            "situation": "Um analista expressa uma intuição na reunião.",
            "options": [
              {
                "text": "Não consegue deixar de sentir isso: é uma impressão que vem sozinha",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Não pode ajudar a sentir mais dados",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> \"Não posso ajudar\" é o sentido de <i>help</i> + pessoa. Aqui o bloco é <i>can't help + -ing</i>: a reação escapa.",
                "errType": "literal"
              },
              {
                "text": "Decide sentir isso de propósito",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A expressão diz que a pessoa NÃO escolhe: a reação vem sozinha.",
                "errType": "sentido"
              },
              {
                "text": "Sente isso porque leu os dados com atenção",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso descreve uma decisão da pessoa; a expressão fala de algo que escapa do controle.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "👨‍👧 Família",
            "sentence": "He can't help worrying about his daughter.",
            "expr": "can't help worrying",
            "situation": "Um pai que se preocupa com a filha que viajou.",
            "options": [
              {
                "text": "Preocupa-se sem conseguir evitar",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Não pode ajudar a filha se preocupando",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> \"Não posso ajudar\" é o sentido de <i>help</i> + pessoa. Aqui o bloco é <i>can't help + -ing</i>: a reação escapa.",
                "errType": "literal"
              },
              {
                "text": "Escolhe se preocupar de propósito",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A expressão diz que a pessoa NÃO escolhe: a reação vem sozinha.",
                "errType": "sentido"
              },
              {
                "text": "Só se preocupa quando decide pensar nisso",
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
          "anchor": "A forma muda (<b>couldn't</b>, <b>can't</b>), mas a expressão é a mesma em casa, no trabalho e na família.",
          "usageDetail": "O núcleo é sempre <b>can't help + -ing</b> (ou couldn't, no passado). Com uma pessoa no meio (can't help <b>you</b>), o sentido muda."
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
          "env": "🏫 Escola",
          "sentence": "She couldn't help blushing when the teacher praised her.",
          "expr": "couldn't help blushing",
          "situation": "Uma aluna fica vermelha ao ser elogiada na frente da turma."
        },
        "steps": [
          {
            "env": "🎉 Evento da empresa",
            "sentence": "Everyone couldn't help staring at the CEO's new car.",
            "expr": "couldn't help staring",
            "situation": "Colegas diante do carro novo do chefe numa festa da empresa.",
            "options": [
              {
                "text": "Todos olharam sem conseguir evitar",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Ninguém pôde ajudar o chefe encarando",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> \"Não posso ajudar\" é o sentido de <i>help</i> + pessoa. Aqui o bloco é <i>can't help + -ing</i>: a reação escapa.",
                "errType": "literal"
              },
              {
                "text": "Todos olharam de propósito para provocar",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A expressão diz que a pessoa NÃO escolhe: a reação vem sozinha.",
                "errType": "sentido"
              },
              {
                "text": "Todos olharam por educação",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso descreve uma decisão da pessoa; a expressão fala de algo que escapa do controle.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "🚿 Dia a dia",
            "sentence": "I can't help singing in the shower.",
            "expr": "can't help singing",
            "situation": "Alguém admite que canta toda vez no banho.",
            "options": [
              {
                "text": "Canta sem conseguir se segurar",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Não pode ajudar o banho cantando",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> \"Não posso ajudar\" é o sentido de <i>help</i> + pessoa. Aqui o bloco é <i>can't help + -ing</i>: a reação escapa.",
                "errType": "literal"
              },
              {
                "text": "Canta de propósito para treinar",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A expressão diz que a pessoa NÃO escolhe: a reação vem sozinha.",
                "errType": "sentido"
              },
              {
                "text": "Canta só porque decidiu fazer isso",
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
          "anchor": "Escola, festa de empresa e banho: o mesmo <b>can't/couldn't help + -ing</b>. O contexto muda o assunto, não a estrutura.",
          "usageDetail": "O núcleo é sempre <b>can't help + -ing</b> (ou couldn't, no passado). Com uma pessoa no meio (can't help <b>you</b>), o sentido muda."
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
          "env": "🗣️ Conversa",
          "sentence": "He can't help interrupting people.",
          "expr": "can't help interrupting",
          "situation": "Um colega que corta a fala dos outros por impulso."
        },
        "steps": [
          {
            "env": "🛒 Atendimento",
            "sentence": "Customers can't help complaining when the line is this long.",
            "expr": "can't help complaining",
            "situation": "Uma loja com fila enorme no caixa.",
            "options": [
              {
                "text": "Reclamam quase sem perceber: é automático",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Os clientes não podem ajudar a reclamação",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> \"Não posso ajudar\" é o sentido de <i>help</i> + pessoa. Aqui o bloco é <i>can't help + -ing</i>: a reação escapa.",
                "errType": "literal"
              },
              {
                "text": "Reclamam de propósito, com plano",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A expressão diz que a pessoa NÃO escolhe: a reação vem sozinha.",
                "errType": "sentido"
              },
              {
                "text": "Reclamam porque foram obrigados",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Isso descreve uma decisão da pessoa; a expressão fala de algo que escapa do controle.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "📚 Estudos",
            "sentence": "I can't help thinking about the exam.",
            "expr": "can't help thinking",
            "situation": "Um estudante que não tira a prova da cabeça.",
            "options": [
              {
                "text": "Não consegue parar de pensar na prova, sem querer",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Não pode ajudar a prova pensando",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DO SENTIDO.</strong> \"Não posso ajudar\" é o sentido de <i>help</i> + pessoa. Aqui o bloco é <i>can't help + -ing</i>: a reação escapa.",
                "errType": "literal"
              },
              {
                "text": "Pensa na prova só quando quer",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A expressão diz que a pessoa NÃO escolhe: a reação vem sozinha.",
                "errType": "sentido"
              },
              {
                "text": "Decidiu pensar na prova a noite toda",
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
          "anchor": "Conversa, loja e estudos: três ambientes, o mesmo <b>can't help + -ing</b>.",
          "usageDetail": "O núcleo é sempre <b>can't help + -ing</b> (ou couldn't, no passado). Com uma pessoa no meio (can't help <b>you</b>), o sentido muda."
        }
      }
    ],

    "4": [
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
        "question": "Construa a frase: “Ela não consegue evitar chorar em casamentos.”",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "thinkQs": [
          "Quem é o sujeito? O “can't” muda por causa dele?",
          "Que duas peças formam o bloco da expressão?",
          "Depois de “can't help”, entra “crying”, “cry” ou “to cry”?",
          "Onde entra a situação (“em casamentos”): antes ou depois do verbo?"
        ],
        "targetBlocks": [
          "She",
          "can't",
          "help",
          "crying",
          "at",
          "weddings"
        ],
        "availableBlocks": [
          "She",
          "can't",
          "help",
          "crying",
          "at",
          "weddings",
          "cry",
          "to"
        ],
        "pieceNotes": {
          "cry": "<strong>cry</strong> não entra: depois de can't help o verbo vai para -ing (crying).",
          "to": "<strong>to</strong> não entra: “can't help to cry” é erro comum. Depois de can't help não há “to”."
        },
        "explain": [
          {
            "pieces": "She",
            "why": "O sujeito abre a frase."
          },
          {
            "pieces": "can't",
            "why": "She can't: o modal não recebe -s, mesmo com she."
          },
          {
            "pieces": "help",
            "why": "Cola em “can't”, formando o bloco can't help."
          },
          {
            "pieces": "crying",
            "why": "Verbo em -ing: a reação que escapa."
          },
          {
            "pieces": "at weddings",
            "why": "O lugar ou a situação vem no fim, depois do verbo."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>She can't help crying at weddings</strong>. Sem “to” e com -ing: <b>can't help crying</b>.",
          "usageDetail": "Estrutura: <b>sujeito + can't/couldn't + help + verbo com -ing</b>. Sem pessoa depois de help: com uma pessoa (can't help <b>you</b>), o sentido vira \"não posso te ajudar\"."
        }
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
        "question": "Construa a frase: “Nós não conseguimos evitar sorrir.”",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "thinkQs": [
          "Que peça abre a frase?",
          "Qual é o bloco formado por “can't” e “help”?",
          "Depois de “can't help” entra “smiling” ou “smile”?",
          "Existe um “to” entre “help” e o verbo?"
        ],
        "targetBlocks": [
          "We",
          "can't",
          "help",
          "smiling"
        ],
        "availableBlocks": [
          "We",
          "can't",
          "help",
          "smiling",
          "smile",
          "to"
        ],
        "pieceNotes": {
          "smile": "<strong>smile</strong> não entra: depois de can't help o verbo vai para -ing (smiling).",
          "to": "<strong>to</strong> não entra: depois de can't help não há “to”."
        },
        "explain": [
          {
            "pieces": "We",
            "why": "O sujeito abre a frase."
          },
          {
            "pieces": "can't",
            "why": "O auxiliar modal vem depois do sujeito e é igual para todas as pessoas."
          },
          {
            "pieces": "help",
            "why": "Cola em “can't”: forma o bloco can't help."
          },
          {
            "pieces": "smiling",
            "why": "Verbo em -ing: o sorriso que escapa."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>We can't help smiling</strong>. O modal <b>can't</b> é igual para todos os sujeitos.",
          "usageDetail": "Estrutura: <b>sujeito + can't/couldn't + help + verbo com -ing</b>. Sem pessoa depois de help: com uma pessoa (can't help <b>you</b>), o sentido vira \"não posso te ajudar\"."
        }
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
        "question": "Construa a frase: “Ele não conseguiu evitar encarar.”",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "thinkQs": [
          "Quem é o sujeito?",
          "A frase está no passado: em qual peça o passado aparece?",
          "Depois de “help”, entra “staring” ou “stare”?",
          "“Couldn't” e “wouldn't” querem dizer a mesma coisa?"
        ],
        "targetBlocks": [
          "He",
          "couldn't",
          "help",
          "staring"
        ],
        "availableBlocks": [
          "He",
          "couldn't",
          "help",
          "staring",
          "stare",
          "wouldn't"
        ],
        "pieceNotes": {
          "stare": "<strong>stare</strong> não entra: depois de can't/couldn't help o verbo vai para -ing (staring).",
          "wouldn't": "<strong>wouldn't</strong> muda o sentido: seria “não quis”. A ideia é que ele não conseguiu evitar."
        },
        "explain": [
          {
            "pieces": "He",
            "why": "O sujeito abre a frase."
          },
          {
            "pieces": "couldn't",
            "why": "O passado fica no modal: couldn't. O resto da expressão não muda."
          },
          {
            "pieces": "help",
            "why": "Cola em “couldn't”, formando o bloco."
          },
          {
            "pieces": "staring",
            "why": "Verbo em -ing, mesmo no passado."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>He couldn't help staring</strong>. No passado só o modal muda (can't → couldn't); o verbo continua em -ing.",
          "usageDetail": "Estrutura: <b>sujeito + can't/couldn't + help + verbo com -ing</b>. Sem pessoa depois de help: com uma pessoa (can't help <b>you</b>), o sentido vira \"não posso te ajudar\"."
        }
      }
    ],
    "5": [
      {
        "type": "choice",
        "tag": "💬 FASE 6: COMPLETE A CONVERSA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Caio",
        "chatMessage": "You've been eating cake all afternoon.<br><b>Você:</b> I know, but [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "CAN'T HELP IT",
        "options": [
          {
            "text": "I can't help it.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não consigo evitar."
          },
          {
            "text": "I can't help.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Frase incompleta.",
            "diffReason": "<strong>FALTOU O \"IT\".</strong> Sem verbo depois, o bloco pede \"it\": can't help it.",
            "errType": "regencia"
          },
          {
            "text": "I don't help it.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu não ajudo isso.",
            "diffReason": "<strong>NEGAÇÃO ERRADA.</strong> O bloco fixo é \"can't help it\".",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "Quando não há verbo depois, o inglês fecha com <b>it</b>: <strong>can't help it</strong>.",
          "usageDetail": "Também funciona: \"I can't help eating it\"."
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
        "chatSender": "Dora",
        "chatMessage": "Wait, you cried at the dog food commercial?<br><b>Você:</b> Yes! [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "I can't help getting emotional with dog ads.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não consigo evitar me emocionar com anúncios de cachorro."
          },
          {
            "text": "I can't help to get emotional with dog ads.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o -ing.",
            "diffReason": "<strong>FALTOU O -ING.</strong> Depois de \"help\" o verbo leva -ing: getting.",
            "errType": "regencia"
          },
          {
            "text": "I can't help but getting emotional with dog ads.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Misturou duas versões.",
            "diffReason": "<strong>MISTURA.</strong> \"Can't help but\" pede verbo base (get), e \"can't help\" pede -ing (getting). Não se juntam os dois.",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "Duas versões existem, mas não se misturam: <b>can't help getting</b> ou <b>can't help but get</b>.",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: é uma reação que escapa do controle."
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
        "chatSender": "Edu",
        "chatMessage": "You always correct my grammar.<br><b>Você:</b> Sorry, [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "I can't help noticing mistakes.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não consigo evitar perceber erros."
          },
          {
            "text": "I can't help notice mistakes.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o -ing.",
            "diffReason": "<strong>FALTOU O -ING.</strong> Depois de \"help\" o verbo leva -ing: noticing.",
            "errType": "regencia"
          },
          {
            "text": "I don't help noticing mistakes.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu não ajudo a perceber erros.",
            "diffReason": "<strong>NEGAÇÃO ERRADA.</strong> A forma fixa é \"can't help\", não \"don't help\".",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "O pedido de desculpas mostra que é automático: <strong>I can't help noticing mistakes</strong>.",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: é uma reação que escapa do controle."
        }
      }
    ],
    "6": [
      {
        "type": "choice",
        "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
        "isResponseBuilder": true,
        "showThoughtBubble": true,
        "thoughtText": "Cute puppy videos always make me smile.",
        "context": "Você vê vídeos de filhotes no celular e sorri sem perceber, toda vez.",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "can't help + V-ing",
        "options": [
          {
            "text": "I can't help smiling when I watch puppy videos.",
            "correct": true,
            "ptMeaning": "Não consigo evitar sorrir quando assisto a vídeos de filhotes."
          },
          {
            "text": "I can't help smile when I watch puppy videos.",
            "correct": false,
            "ptMeaning": "Variante incorreta.",
            "diffReason": "<strong>Smile</strong> está sem -ing. Depois de <strong>can't help</strong> o verbo precisa estar no gerúndio: <strong>smiling</strong>."
          },
          {
            "text": "I can't help to smile when I watch puppy videos.",
            "correct": false,
            "ptMeaning": "Variante incorreta.",
            "diffReason": "O \"to\" não é usado depois de <strong>can't help</strong>. A forma correta é <strong>smiling</strong>."
          }
        ],
        "feedback": {
          "anchor": "Sob pressão, lembre: depois de <strong>can't help</strong> vem sempre V-ing."
        }
      },
      {
        "type": "choice",
        "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
        "isResponseBuilder": true,
        "showThoughtBubble": true,
        "thoughtText": "Free samples? I always take two.",
        "context": "No mercado, você nunca resiste e pega todas as amostras grátis, mesmo sem querer comprar.",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "can't help + V-ing",
        "options": [
          {
            "text": "I can't help grabbing free samples at the supermarket.",
            "correct": true,
            "ptMeaning": "Não consigo evitar pegar amostras grátis no supermercado."
          },
          {
            "text": "I can't helping grabbing free samples at the supermarket.",
            "correct": false,
            "ptMeaning": "Variante incorreta.",
            "diffReason": "Depois de <strong>can't</strong> o verbo <strong>help</strong> fica na forma base. O -ing vai só no verbo seguinte: <strong>grabbing</strong>."
          },
          {
            "text": "I can't help for grabbing free samples at the supermarket.",
            "correct": false,
            "ptMeaning": "Variante incorreta.",
            "diffReason": "A preposição <strong>for</strong> não entra nessa estrutura. É <strong>can't help</strong> direto + V-ing."
          }
        ],
        "feedback": {
          "anchor": "Sob pressão, lembre: depois de <strong>can't help</strong> vem sempre V-ing."
        }
      },
      {
        "type": "choice",
        "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
        "isResponseBuilder": true,
        "showThoughtBubble": true,
        "thoughtText": "That song makes my foot tap by itself.",
        "context": "Quando toca essa música, seu pé começa a bater o ritmo sozinho.",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "can't help + V-ing",
        "options": [
          {
            "text": "I can't help tapping my foot when I hear that song.",
            "correct": true,
            "ptMeaning": "Não consigo evitar bater o pé quando ouço essa música."
          },
          {
            "text": "I can't help tap my foot when I hear that song.",
            "correct": false,
            "ptMeaning": "Variante incorreta.",
            "diffReason": "<strong>Tap</strong> está sem -ing. Depois de <strong>can't help</strong> use o gerúndio: <strong>tapping</strong>."
          },
          {
            "text": "I not can help tapping my foot when I hear that song.",
            "correct": false,
            "ptMeaning": "Variante incorreta.",
            "diffReason": "A negação de <strong>can</strong> é <strong>can't</strong>/<strong>cannot</strong>, e vem depois do sujeito. \"Not can\" não existe em inglês."
          }
        ],
        "feedback": {
          "anchor": "Sob pressão, lembre: depois de <strong>can't help</strong> vem sempre V-ing."
        }
      }
    ],
    "7": [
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
        "flashText": "\"She <b>couldn't help smiling</b> when he walked in.\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa quis dizer.",
        "question": "O que aconteceu?",
        "formula": "COULDN'T HELP + V-ING",
        "options": [
          {
            "text": "Ela sorriu sem querer",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Reação involuntária no passado."
          },
          {
            "text": "Ela não conseguiu ajudá-lo a entrar",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Aqui \"help\" não é ajudar: em \"can't help smiling\" ele quer dizer evitar, conter-se.",
            "errType": "literal"
          },
          {
            "text": "Ela evitou sorrir",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Sentido contrário.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> \"Couldn't help smiling\" é exatamente não conseguir evitar o sorriso.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "\"Couldn't\" leva para o passado: foi uma reação que escapou naquele momento.",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: é uma reação que escapa do controle."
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
        "flashText": "\"We <b>can't help but wonder</b> what happens next.\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa quis dizer.",
        "question": "O que o grupo sente?",
        "formula": "CAN'T HELP BUT + VERBO BASE",
        "options": [
          {
            "text": "Não consegue deixar de imaginar o que vem",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Curiosidade incontrolável."
          },
          {
            "text": "Não pode ajudar a imaginar",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Aqui \"help\" não é ajudar: em \"can't help but wonder\" ele quer dizer evitar, conter-se.",
            "errType": "literal"
          },
          {
            "text": "Não quer saber o que vem",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Desinteresse.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> \"Can't help but wonder\" é curiosidade que não se contém.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<b>Can't help but</b> + verbo base é a versão mais formal da mesma ideia.",
          "usageDetail": "Compare: can't help wondering = can't help but wonder."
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
        "flashText": "\"I <b>can't help you</b> with the report today.\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa quis dizer.",
        "question": "Qual é a ideia?",
        "formula": "CAN'T HELP YOU = NÃO POSSO TE AJUDAR",
        "options": [
          {
            "text": "Não posso ajudar com o relatório hoje",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Ajuda de verdade."
          },
          {
            "text": "Não consigo evitar fazer o relatório",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Reação involuntária.",
            "diffReason": "<strong>CONFUSÃO COM A REAÇÃO.</strong> Com \"you\" depois de \"help\", é ajuda real, não reação.",
            "errType": "sentido"
          },
          {
            "text": "Odeio relatórios",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Opinião.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> A frase só diz que a pessoa não pode ajudar hoje.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "O \"you\" depois de \"help\" mostra que é ajuda de verdade.",
          "usageDetail": "Atenção: olhar o que vem depois de \"help\" decide o sentido."
        }
      }
    ],
    "8": [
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
        "question": "Qual frase NÃO leva um verbo depois (ideia fechada com \"it\")?",
        "formula": "CAN'T HELP IT",
        "options": [
          {
            "text": "Sorry, I can't help it.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Desculpe, não consigo evitar."
          },
          {
            "text": "Sorry, I can't help it laughing.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "\"it\" e \"laughing\" juntos.",
            "diffReason": "<strong>EXCESSO.</strong> Ou \"can't help it\" (curto) ou \"can't help laughing\" (com verbo), nunca os dois juntos.",
            "errType": "forma"
          },
          {
            "text": "Sorry, I can't help laugh it.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Ordem trocada.",
            "diffReason": "<strong>ORDEM TROCADA.</strong> O \"it\" fecha o bloco logo depois de \"help\".",
            "errType": "ordem"
          }
        ],
        "feedback": {
          "anchor": "Sem verbo, o bloco fecha em <b>it</b>.",
          "usageDetail": "Com verbo, vira \"can't help laughing\"."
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
        "question": "Qual frase usa a versão \"can't help but\" corretamente?",
        "formula": "CAN'T HELP BUT + VERBO BASE",
        "options": [
          {
            "text": "I can't help but smile.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não consigo deixar de sorrir."
          },
          {
            "text": "I can't help but smiling.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Usou -ing depois de \"but\".",
            "diffReason": "<strong>FORMA DO VERBO.</strong> Depois de \"but\" o verbo fica na forma base: smile.",
            "errType": "forma"
          },
          {
            "text": "I can't help but to smile.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Usou \"to\" depois de \"but\".",
            "diffReason": "<strong>\"TO\" SOBRANDO.</strong> Depois de \"but\" vai o verbo direto, sem \"to\".",
            "errType": "regencia"
          }
        ],
        "feedback": {
          "anchor": "<b>Can't help but</b> + verbo base: mais formal que \"can't help\" + -ing.",
          "usageDetail": "Mesmo sentido: can't help smiling = can't help but smile."
        }
      },
      {
        "type": "choice",
        "tag": "🔀 FASE 9: OUTRAS FORMAS",
        "showEmailMockup": true,
        "emailTo": "diretoria@empresa.com",
        "emailSubject": "Re: Resultados do trimestre",
        "emailBody": "Ao analisar os números, ___ que a estratégia de marketing precisa ser revista com urgência.",
        "context": "Você está escrevendo um e-mail formal para a diretoria e quer soar mais polido do que \"can't help + V-ing\" no dia a dia.",
        "question": "Qual opção usa a variante mais formal do mesmo chunk?",
        "formula": "can't help BUT + verbo base (sem \"to\")",
        "options": [
          {
            "text": "I cannot help but conclude",
            "correct": true,
            "ptMeaning": "Não posso deixar de concluir (variante formal, mesmo sentido de \"can't help + V-ing\")."
          },
          {
            "text": "I cannot help but to conclude",
            "correct": false,
            "ptMeaning": "Quase certo, mas sobrou um \"to\" que não deveria estar aí.",
            "diffReason": "\"Can't help BUT\" já é seguido do verbo BASE, sem \"to\": \"can't help but conclude\", nunca \"can't help but to conclude\"."
          },
          {
            "text": "I cannot help concluding but",
            "correct": false,
            "ptMeaning": "Ordem das palavras incorreta.",
            "diffReason": "A estrutura fixa é <b>can't help but + verbo base</b>, nessa ordem exata — \"but\" vem logo depois de \"help\", não no final da frase."
          }
        ],
        "feedback": {
          "anchor": "<b>Can't help but + verbo base</b> é a variante mais formal/escrita de \"can't help + V-ing\". Os dois têm exatamente o mesmo significado — a escolha é só de registro (formal vs informal).",
          "usageDetail": "Informal/falado: \"I can't help laughing.\" · Formal/escrito: \"I can't help but laugh.\" Ambos corretos, contextos diferentes."
        }
      }
    ],
    "9": [
      {
        "type": "choice",
        "tag": "🏁 FASE 10: PROVA FINAL",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "team@company.com",
        "emailSubject": "Thank you!",
        "emailBody": "Dear team,<br>Thank you for the surprise party.<br>I <b>couldn't help getting</b> a little emotional.<br>Best,<br>Hana",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que a pessoa quis dizer?",
        "formula": "COULDN'T HELP + V-ING",
        "options": [
          {
            "text": "Não conseguiu evitar ficar emocionada",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Reação involuntária."
          },
          {
            "text": "Não conseguiu ajudar a organizar a festa",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Aqui \"help\" não é ajudar.",
            "errType": "literal"
          },
          {
            "text": "Não gostou da festa",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Sentido contrário.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> Ela agradece e se emociona.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Você reconheceu <b>couldn't help getting</b> no passado, em tom de e-mail.",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: é uma reação que escapa do controle."
        }
      },
      {
        "type": "choice",
        "tag": "🏁 FASE 10: PROVA FINAL",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": true,
        "showTimeline": false,
        "isResponseBuilder": false,
        "thoughtText": "Day 3 of my diet. The bakery smells amazing. I <b>can't help going</b> in.",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que a pessoa quis dizer?",
        "formula": "CAN'T HELP + V-ING = NÃO CONSEGUIR EVITAR",
        "options": [
          {
            "text": "Não consegue evitar entrar",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Reação irresistível."
          },
          {
            "text": "Não pode ajudar a padaria",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Aqui \"help\" não é ajudar.",
            "errType": "literal"
          },
          {
            "text": "Está proibido de entrar",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Proibição.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Não há proibição: é tentação.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Dieta + cheiro bom + \"can't help going\": a tentação vence.",
          "usageDetail": "Depois de <b>can't help</b> vem o verbo com <b>-ing</b>: é uma reação que escapa do controle."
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
        "chatSender": "Sam",
        "chatMessage": "Honestly, I <b>can't help but admire</b> her.",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que a pessoa quis dizer?",
        "formula": "CAN'T HELP BUT + VERBO BASE",
        "options": [
          {
            "text": "Não consegue deixar de admirá-la",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Admiração inevitável."
          },
          {
            "text": "Não pode ajudá-la a admirar",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Aqui \"help\" não é ajudar.",
            "errType": "literal"
          },
          {
            "text": "Não a admira",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Sentido contrário.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> \"Can't help but\" afirma o sentimento.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Você reconheceu a versão formal, <b>can't help but</b> + verbo base.",
          "usageDetail": "Em conversa informal: can't help admiring."
        }
      }
    ]
  },
  "used-to": {
    "0": [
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
        "chatSender": "Pai",
        "chatMessage": "I used to smoke a pack a day. I quit ten years ago. This old lighter is only used to light the grill now.",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que era um hábito do passado que já acabou.",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "options": [
          {
            "text": "used to smoke",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Fumava (costumava fumar)."
          },
          {
            "text": "I quit ten years ago",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Parei há dez anos."
          },
          {
            "text": "is only used to light the grill",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "É usado só para acender a churrasqueira.",
            "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> Aqui é voz passiva: <i>is used to + verbo</i> = é usado para. Não fala de hábito antigo.",
            "errType": "pegadinha"
          },
          {
            "text": "a pack a day",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Um maço por dia.",
            "diffReason": "<strong>É só a quantidade.</strong> Não prova que o hábito acabou.",
            "errType": "sentido"
          },
          {
            "text": "This old lighter",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Este isqueiro velho.",
            "diffReason": "<strong>É só o objeto da cena.</strong> Não mostra tempo nem hábito.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Used to smoke</strong> é a expressão e <strong>I quit ten years ago</strong> confirma que o hábito acabou. Em \"is used to light\", <i>used</i> é só \"usado\".",
          "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be). Já <b>be used to + -ing</b> (estar acostumado) e <b>is used to + verbo</b> (é usado para) são outras estruturas."
        }
      },
      {
        "type": "investigate",
        "tag": "🔎 FASE 1: CONTEXT INVESTIGATION",
        "pickCount": 2,
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "Beto",
        "emailSubject": "Remember our classroom?",
        "emailBody": "Hi Beto!<br>I found our old class photo. Mrs. Lima used to shout at us every Monday, remember? I'm used to getting up early now, so the nostalgia hits hard at 6 a.m.",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que era um hábito do passado que já acabou.",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "options": [
          {
            "text": "used to shout at us",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Costumava gritar com a gente."
          },
          {
            "text": "our old class photo",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Nossa foto antiga da turma."
          },
          {
            "text": "I'm used to getting up early",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estou acostumada a acordar cedo.",
            "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> <i>Be used to + -ing</i> = estar acostumada (hoje). Não é hábito antigo.",
            "errType": "pegadinha"
          },
          {
            "text": "every Monday",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Toda segunda.",
            "diffReason": "<strong>É só a frequência.</strong> Não prova que já acabou.",
            "errType": "sentido"
          },
          {
            "text": "hits hard at 6 a.m.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Bate forte às 6 da manhã.",
            "diffReason": "<strong>É o efeito da nostalgia hoje</strong>, não a prova do passado.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Used to shout</strong> é a expressão e <strong>our old class photo</strong> situa tudo no passado. \"I'm used to getting up\" fala de agora, com outra estrutura.",
          "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be). Já <b>be used to + -ing</b> (estar acostumado) e <b>is used to + verbo</b> (é usado para) são outras estruturas."
        }
      },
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
        "chatSender": "Raul",
        "chatMessage": "My gym shoes are still by the door. I used to train five days a week, but since the new job I barely go. Honestly, I'm not used to sitting all day.",
        "context": "Leia a cena em inglês, sem traduzir tudo. Há 5 pistas, mas só 2 se conectam: uma mostra a expressão e a outra confirma o que ela quer dizer. Cuidado: palavras parecidas podem enganar.",
        "question": "Marque as 2 pistas que se conectam e provam que era um hábito do passado que já acabou.",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "options": [
          {
            "text": "used to train",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Costumava treinar."
          },
          {
            "text": "since the new job I barely go",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Desde o novo emprego mal vou."
          },
          {
            "text": "not used to sitting all day",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Não estou acostumado a ficar sentado o dia todo.",
            "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> <i>Be used to + -ing</i> = estar (ou não) acostumado, hoje. Não é hábito do passado.",
            "errType": "pegadinha"
          },
          {
            "text": "My gym shoes are still by the door",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Meu tênis ainda está perto da porta.",
            "diffReason": "<strong>É só um objeto da cena.</strong> Não mostra que o hábito acabou.",
            "errType": "sentido"
          },
          {
            "text": "five days a week",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Cinco dias por semana.",
            "diffReason": "<strong>É só a frequência.</strong> Sozinha, não prova que parou.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>Used to train</strong> é a expressão e <strong>since the new job I barely go</strong> mostra que a rotina acabou. \"Not used to sitting\" é estar acostumado, outra estrutura.",
          "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be). Já <b>be used to + -ing</b> (estar acostumado) e <b>is used to + verbo</b> (é usado para) são outras estruturas."
        }
      }
    ],
    "1": [
      {
        "type": "choice",
        "tag": "🎯 FASE 2: SÓ UMA ENCAIXA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Entrevistadora",
        "chatMessage": "Tell me about your last job.",
        "context": "Intenção: descrever o que você fazia de forma habitual no emprego anterior, que já acabou. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "options": [
          {
            "text": "I used to manage a team of ten people.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Eu gerenciava (costumava gerenciar) uma equipe de dez pessoas."
          },
          {
            "text": "I was managing a team of ten people.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu estava gerenciando uma equipe de dez pessoas.",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> O passado contínuo foca num momento específico; <i>used to</i> descreve a rotina inteira.",
            "errType": "quase"
          },
          {
            "text": "I'm used to managing a team of ten people.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estou acostumado a gerenciar uma equipe.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> <i>Be used to</i> fala de hoje, não do emprego que acabou.",
            "errType": "sentido"
          },
          {
            "text": "I used to managed a team of ten people.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu costumava gerenciava.",
            "diffReason": "<strong>ERRO DE FORMA.</strong> Depois de <i>used to</i> o verbo fica na forma base: manage.",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "Rotina de um emprego que já acabou: <strong>used to manage</strong>. O contínuo (<i>was managing</i>) mostra só um momento.",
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
        "chatSender": "Neto",
        "chatMessage": "Why is this street called Mill Road?",
        "context": "Intenção: explicar que antigamente havia um moinho ali e que ele já não existe. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "options": [
          {
            "text": "There used to be a mill here.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Antigamente havia um moinho aqui."
          },
          {
            "text": "There was a mill here.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Havia um moinho aqui.",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> Está certo, mas <i>used to be</i> reforça que era assim por bastante tempo e hoje não é mais.",
            "errType": "quase"
          },
          {
            "text": "There has been a mill here for years.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Há um moinho aqui há anos.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> O presente perfeito diz que o moinho ainda está lá.",
            "errType": "sentido"
          },
          {
            "text": "There use to be a mill here.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Há uso de ser um moinho aqui.",
            "diffReason": "<strong>ERRO CLÁSSICO.</strong> Falta o \"d\": é <i>used to</i>, não <i>use to</i>.",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "Algo que existia e acabou: <strong>used to be</strong>. O verbo <i>be</i> também aceita <i>used to</i>, para estados.",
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
        "chatSender": "Colega",
        "chatMessage": "How was your commute when you lived in Recife?",
        "context": "Intenção: descrever a rotina antiga de ir ao trabalho, que já acabou. Várias respostas parecem corretas, mas só uma combina com essa intenção.",
        "question": "Qual resposta combina com a intenção?",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "options": [
          {
            "text": "I used to take two buses every day.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Eu costumava pegar dois ônibus todo dia."
          },
          {
            "text": "I took two buses every day.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu pegava dois ônibus todo dia.",
            "diffReason": "<strong>FUNCIONA, MAS NÃO É A MELHOR.</strong> O passado simples serve, mas <i>used to</i> deixa claro que era rotina e acabou.",
            "errType": "quase"
          },
          {
            "text": "I'm used to taking two buses every day.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estou acostumado a pegar dois ônibus.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> <i>Be used to</i> fala do presente.",
            "errType": "sentido"
          },
          {
            "text": "I was used to take two buses every day.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu estava acostumado a pegar.",
            "diffReason": "<strong>ERRO DE ESTRUTURA.</strong> Se fosse \"be used to\", viria -ing (taking). E mesmo assim o sentido seria outro.",
            "errType": "regencia"
          }
        ],
        "feedback": {
          "anchor": "Rotina antiga: <strong>used to take</strong>. Com \"I'm used to taking\" a frase passa a falar de agora.",
          "usageDetail": "Depois de <b>used to</b> o verbo fica na forma base (play, live, be). Já <b>be used to + -ing</b> (estar acostumado) e <b>is used to + verbo</b> (é usado para) são outras estruturas."
        }
      }
    ],
    "2": [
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
          "env": "🚭 Hábitos",
          "sentence": "I used to smoke, but I quit.",
          "expr": "used to smoke",
          "situation": "Alguém conta um hábito que abandonou."
        },
        "steps": [
          {
            "env": "🏢 Profissional",
            "sentence": "Our company used to sell only in Brazil.",
            "expr": "used to sell",
            "situation": "Um gerente explica a história da empresa.",
            "options": [
              {
                "text": "No passado vendia só no Brasil; hoje já não",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Usava vender só no Brasil",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Usar\" não é o sentido: o bloco é <i>used to + verbo</i> = costumava.",
                "errType": "literal"
              },
              {
                "text": "Hoje ainda vende só no Brasil",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A frase fala de um passado que acabou, não do que continua hoje.",
                "errType": "sentido"
              },
              {
                "text": "Está acostumada a vender só no Brasil",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> Isso seria <i>be used to</i> (estar acostumado). Aqui é <i>used to</i> + verbo, hábito ou estado do passado.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "🧶 Família",
            "sentence": "My grandmother used to knit scarves every winter.",
            "expr": "used to knit",
            "situation": "Uma neta lembra a rotina da avó.",
            "options": [
              {
                "text": "A avó tinha esse costume no passado; hoje não mais",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "A avó usava lã para tricotar",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Usar\" não é o sentido: o bloco é <i>used to + verbo</i> = costumava.",
                "errType": "literal"
              },
              {
                "text": "A avó continua tricotando todo inverno",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A frase fala de um passado que acabou, não do que continua hoje.",
                "errType": "sentido"
              },
              {
                "text": "A avó está acostumada a tricotar",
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
          "anchor": "Hábito pessoal, história de empresa e memória de família: <b>used to + verbo</b> em todos.",
          "usageDetail": "O núcleo é sempre <b>used to + verbo</b> (play, be, work...). Já <b>be used to + -ing</b> quer dizer estar acostumado, hoje."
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
          "env": "🚌 Rotina",
          "sentence": "I used to take two buses every day.",
          "expr": "used to take",
          "situation": "Alguém lembra o trajeto de antes da mudança."
        },
        "steps": [
          {
            "env": "🏦 Serviços",
            "sentence": "The bank used to open on Saturdays.",
            "expr": "used to open",
            "situation": "Um cliente reclama que o banco não abre mais aos sábados.",
            "options": [
              {
                "text": "Antes abria aos sábados; agora não abre",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "O banco usava os sábados para abrir",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Usar\" não é o sentido: o bloco é <i>used to + verbo</i> = costumava.",
                "errType": "literal"
              },
              {
                "text": "O banco abre aos sábados hoje",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A frase fala de um passado que acabou, não do que continua hoje.",
                "errType": "sentido"
              },
              {
                "text": "O banco está acostumado a abrir aos sábados",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> Isso seria <i>be used to</i> (estar acostumado). Aqui é <i>used to</i> + verbo, hábito ou estado do passado.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "🏠 Vizinhos",
            "sentence": "They used to live next door.",
            "expr": "used to live",
            "situation": "Alguém fala de antigos vizinhos.",
            "options": [
              {
                "text": "Moravam ali antes; hoje não moram mais",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Usavam a casa ao lado",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Usar\" não é o sentido: o bloco é <i>used to + verbo</i> = costumava.",
                "errType": "literal"
              },
              {
                "text": "Ainda moram ao lado",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A frase fala de um passado que acabou, não do que continua hoje.",
                "errType": "sentido"
              },
              {
                "text": "Estão acostumados a morar ao lado",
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
          "anchor": "Trajeto, banco e vizinhos: <b>used to</b> sempre aponta para algo que era assim e mudou.",
          "usageDetail": "O núcleo é sempre <b>used to + verbo</b> (play, be, work...). Já <b>be used to + -ing</b> quer dizer estar acostumado, hoje."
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
          "env": "🏋️ Treino",
          "sentence": "He used to train five days a week.",
          "expr": "used to train",
          "situation": "Um amigo que treinava muito e parou."
        },
        "steps": [
          {
            "env": "🏢 Profissional",
            "sentence": "Our manager used to work in sales.",
            "expr": "used to work",
            "situation": "Apresentação do novo gerente à equipe.",
            "options": [
              {
                "text": "Trabalhava em vendas antes; hoje não mais",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Usava o trabalho de vendas",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Usar\" não é o sentido: o bloco é <i>used to + verbo</i> = costumava.",
                "errType": "literal"
              },
              {
                "text": "Ainda trabalha em vendas",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A frase fala de um passado que acabou, não do que continua hoje.",
                "errType": "sentido"
              },
              {
                "text": "Está acostumado a trabalhar em vendas",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>PEGADINHA DE ESTRUTURA.</strong> Isso seria <i>be used to</i> (estar acostumado). Aqui é <i>used to</i> + verbo, hábito ou estado do passado.",
                "errType": "sentido"
              }
            ]
          },
          {
            "env": "💌 Amizade",
            "sentence": "We used to write letters to each other.",
            "expr": "used to write",
            "situation": "Duas amigas lembram como se falavam antes do celular.",
            "options": [
              {
                "text": "Tinham esse costume no passado; hoje não mais",
                "correct": true,
                "engMeaning": "",
                "ptMeaning": ""
              },
              {
                "text": "Usavam cartas para escrever",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> \"Usar\" não é o sentido: o bloco é <i>used to + verbo</i> = costumava.",
                "errType": "literal"
              },
              {
                "text": "Ainda escrevem cartas hoje",
                "correct": false,
                "engMeaning": "",
                "ptMeaning": "",
                "diffReason": "<strong>SENTIDO OPOSTO.</strong> A frase fala de um passado que acabou, não do que continua hoje.",
                "errType": "sentido"
              },
              {
                "text": "Estão acostumadas a escrever cartas",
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
          "anchor": "Treino, apresentação de gerente e cartas entre amigas: a estrutura <b>used to + verbo</b> não muda.",
          "usageDetail": "O núcleo é sempre <b>used to + verbo</b> (play, be, work...). Já <b>be used to + -ing</b> quer dizer estar acostumado, hoje."
        }
      }
    ],

    "4": [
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
        "question": "Construa a frase: “Ela não costumava gostar de café.”",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "thinkQs": [
          "Que peça abre a frase?",
          "Na negativa, quem carrega o passado: “didn't” ou “used”?",
          "Se “didn't” já está no passado, a peça é “use” ou “used”?",
          "Depois de “didn't use to”, o verbo é “like” ou “likes”?"
        ],
        "targetBlocks": [
          "She",
          "didn't",
          "use",
          "to",
          "like",
          "coffee"
        ],
        "availableBlocks": [
          "She",
          "didn't",
          "use",
          "to",
          "like",
          "coffee",
          "used",
          "likes"
        ],
        "pieceNotes": {
          "used": "<strong>used</strong> não entra aqui: na negativa o “didn't” já carrega o passado, então volta a forma <b>use</b> (didn't use to).",
          "likes": "<strong>likes</strong> não entra: depois de didn't use to o verbo fica na forma base (like), sem -s."
        },
        "explain": [
          {
            "pieces": "She",
            "why": "O sujeito abre a frase."
          },
          {
            "pieces": "didn't",
            "why": "Na negativa o inglês usa didn't, e é ele quem carrega o passado."
          },
          {
            "pieces": "use to",
            "why": "Como o passado já está em didn't, “used” volta para “use”: didn't use to."
          },
          {
            "pieces": "like",
            "why": "Forma base: depois de didn't use to não tem -s."
          },
          {
            "pieces": "coffee",
            "why": "O objeto fecha a frase."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>She didn't use to like coffee</strong>. Na negativa: <b>didn't use to</b> (sem o d).",
          "usageDetail": "Estrutura: <b>sujeito + used to + verbo na forma base</b>. Na negativa e na pergunta o inglês usa <b>didn't use to</b> (sem o d). <b>Be used to + -ing</b> é outra coisa: estar acostumado."
        }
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
        "question": "Construa a frase: “Nós costumávamos jogar bola.”",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "thinkQs": [
          "Que peça abre a frase?",
          "O bloco é “use to” ou “used to”? Em que tempo está a frase?",
          "Depois de “used to”, entra “play” ou “playing”?",
          "O que fecha a frase?"
        ],
        "targetBlocks": [
          "We",
          "used",
          "to",
          "play",
          "ball"
        ],
        "availableBlocks": [
          "We",
          "used",
          "to",
          "play",
          "ball",
          "playing",
          "use"
        ],
        "pieceNotes": {
          "playing": "<strong>playing</strong> não entra: depois de used to vem o verbo na forma base (play).",
          "use": "<strong>use</strong> não entra: sem o “d”, “use to” seria presente e perde o sentido de costumava (erro clássico)."
        },
        "explain": [
          {
            "pieces": "We",
            "why": "O sujeito abre a frase."
          },
          {
            "pieces": "used to",
            "why": "Bloco fixo, com o “d”, que marca o passado."
          },
          {
            "pieces": "play",
            "why": "Forma base depois de used to."
          },
          {
            "pieces": "ball",
            "why": "O objeto fecha a frase."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>We used to play ball</strong>. O “d” de <b>used</b> é o que marca o passado.",
          "usageDetail": "Estrutura: <b>sujeito + used to + verbo na forma base</b>. Na negativa e na pergunta o inglês usa <b>didn't use to</b> (sem o d). <b>Be used to + -ing</b> é outra coisa: estar acostumado."
        }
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
        "question": "Construa a frase: “Eles costumavam morar ao lado.”",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "thinkQs": [
          "Que peça abre a frase?",
          "Qual bloco carrega a ideia de “costumavam”?",
          "Depois de “used to”, entra “live” ou “lived”?",
          "E “be”: com ele a frase continua dizendo a mesma coisa?"
        ],
        "targetBlocks": [
          "They",
          "used",
          "to",
          "live",
          "next",
          "door"
        ],
        "availableBlocks": [
          "They",
          "used",
          "to",
          "live",
          "next",
          "door",
          "lived",
          "be"
        ],
        "pieceNotes": {
          "lived": "<strong>lived</strong> não entra: used to já marca o passado, então o verbo depois fica na forma base (live).",
          "be": "<strong>be</strong> não entra: “be used to” é outra estrutura (estar acostumado) e mudaria o sentido."
        },
        "explain": [
          {
            "pieces": "They",
            "why": "O sujeito abre a frase."
          },
          {
            "pieces": "used to",
            "why": "Bloco fixo no passado: costumavam."
          },
          {
            "pieces": "live",
            "why": "Forma base depois de used to."
          },
          {
            "pieces": "next door",
            "why": "O lugar vem no fim: ao lado."
          }
        ],
        "feedback": {
          "anchor": "Montagem: <strong>They used to live next door</strong>. O verbo depois de <b>used to</b> nunca vai para o passado de novo.",
          "usageDetail": "Estrutura: <b>sujeito + used to + verbo na forma base</b>. Na negativa e na pergunta o inglês usa <b>didn't use to</b> (sem o d). <b>Be used to + -ing</b> é outra coisa: estar acostumado."
        }
      }
    ],
    "5": [
      {
        "type": "choice",
        "tag": "💬 FASE 6: COMPLETE A CONVERSA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Hugo",
        "chatMessage": "Do you still eat meat?<br><b>Você:</b> No. [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "USED TO + VERBO = COSTUMAVA (JÁ NÃO É MAIS)",
        "options": [
          {
            "text": "I used to, but not anymore.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Eu costumava, mas não mais."
          },
          {
            "text": "I'm used to, but not anymore.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estou acostumado, mas não mais.",
            "diffReason": "<strong>SENTIDO E FORMA.</strong> \"Be used to\" fala de hoje; \"not anymore\" pede o passado.",
            "errType": "sentido"
          },
          {
            "text": "I use to, but not anymore.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o -d.",
            "diffReason": "<strong>FALTOU O -D.</strong> No afirmativo é \"used to\".",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "\"Not anymore\" fecha a ideia: <strong>I used to</strong> (e já não faço mais).",
          "usageDetail": "Resposta curta: o verbo fica subentendido (I used to eat meat)."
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
        "chatSender": "Iris",
        "chatMessage": "Wasn't your street quiet before?<br><b>Você:</b> Yes, [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "DIDN'T USE TO + VERBO BASE",
        "options": [
          {
            "text": "it didn't use to be this noisy.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Não costumava ser tão barulhenta."
          },
          {
            "text": "it didn't used to be this noisy.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Com -d depois de \"didn't\".",
            "diffReason": "<strong>-D SOBRANDO.</strong> Depois de \"didn't\" o verbo volta à forma base: use to.",
            "errType": "forma"
          },
          {
            "text": "it not used to be this noisy.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Sem o auxiliar.",
            "diffReason": "<strong>FALTOU O AUXILIAR.</strong> A negativa precisa de \"didn't\".",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "Negativa = <b>didn't use to</b> (sem -d).",
          "usageDetail": "O \"-d\" já está no \"didn't\"."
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
        "chatSender": "Joel",
        "chatMessage": "How can you sleep with the traffic?<br><b>Você:</b> [ ... ]",
        "context": "Leia a conversa inteira antes de escolher. A resposta precisa combinar com o clima e com a gramática.",
        "question": "Qual resposta completa a conversa do jeito mais natural?",
        "formula": "BE USED TO = ESTAR ACOSTUMADO (HOJE)",
        "options": [
          {
            "text": "I'm used to it.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Já estou acostumado."
          },
          {
            "text": "I used to it.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o \"be\".",
            "diffReason": "<strong>FALTOU O \"BE\".</strong> Para falar de hoje, o bloco é \"I'm used to\".",
            "errType": "forma"
          },
          {
            "text": "I'm use to it.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o -d.",
            "diffReason": "<strong>FALTOU O -D.</strong> Em \"be used to\" o \"used\" sempre leva -d.",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "Hoje, já sem estranhar: <strong>I'm used to it</strong>.",
          "usageDetail": "Depois de \"be used to\" vem substantivo ou -ing: I'm used to the noise / used to sleeping."
        }
      }
    ],
    "6": [
      {
        "type": "choice",
        "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
        "isResponseBuilder": true,
        "showTimeline": true,
        "timelineBadge": "HOJE, JÁ NORMAL PRA VOCÊ",
        "timelineText": "Você é enfermeiro no plantão da noite há 3 anos. No começo dormir de dia era impossível, mas hoje faz parte da rotina.",
        "context": "Um parente pergunta: \"Como você consegue dormir de dia?!\"",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "be used to + substantivo/V-ing",
        "options": [
          {
            "text": "Well, I'm used to sleeping during the day now.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Bem, já estou acostumado a dormir de dia."
          },
          {
            "text": "Well, I used to sleeping during the day now.",
            "correct": false,
            "ptMeaning": "Falta o verbo be.",
            "diffReason": "Sem o <b>be</b> (am/is/are) antes de \"used to\", a frase fica incompleta. É \"I'm used to\"."
          },
          {
            "text": "Well, I'm used to sleep during the day now.",
            "correct": false,
            "ptMeaning": "Verbo na forma errada.",
            "diffReason": "Depois de <b>be used to</b> vem V-ing ou substantivo: \"sleeping\", não \"sleep\"."
          },
          {
            "text": "Well, I used to sleep during the day now.",
            "correct": false,
            "ptMeaning": "Fala do passado.",
            "diffReason": "<b>I used to sleep</b> significa que você costumava dormir de dia e parou, contradizendo o \"now\"."
          }
        ],
        "feedback": {
          "anchor": "Se a ideia é \"hoje isso é normal para mim\", use <b>be used to</b> + V-ing/substantivo."
        }
      },
      {
        "type": "choice",
        "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
        "isResponseBuilder": true,
        "showTimeline": true,
        "timelineBadge": "HOJE, JÁ NORMAL PRA VOCÊ",
        "timelineText": "Você saiu da Suécia e se mudou para Recife há 4 anos. No início o calor era insuportável, mas hoje você mal percebe.",
        "context": "Uma colega pergunta: \"Esse calor não te mata?\"",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "be used to + substantivo/V-ing",
        "options": [
          {
            "text": "Not really, I'm used to the heat by now.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Nem tanto, já estou acostumado com o calor."
          },
          {
            "text": "Not really, I'm use to the heat by now.",
            "correct": false,
            "ptMeaning": "Falta o -D.",
            "diffReason": "Em <b>be used to</b> a palavra é <b>used</b>, com -D. \"Use to\" sem -D não funciona aqui."
          },
          {
            "text": "Not really, I used to the heat by now.",
            "correct": false,
            "ptMeaning": "Falta o verbo be.",
            "diffReason": "Sem <b>be</b> (I'm), \"I used to the heat\" é uma frase quebrada: \"used to\" pediria um verbo base."
          },
          {
            "text": "Not really, I used to be the heat by now.",
            "correct": false,
            "ptMeaning": "Sem sentido.",
            "diffReason": "\"Used to be\" fala de um estado do passado e \"be the heat\" não faz sentido. Aqui você quer dizer \"estou acostumado\", ou seja, <b>I'm used to</b>."
          }
        ],
        "feedback": {
          "anchor": "Quatro anos depois, o processo de se acostumar já terminou, então se usa o estado <b>be used to</b>."
        }
      },
      {
        "type": "choice",
        "tag": "⚡ FASE 7: RESPOSTA RÁPIDA",
        "isResponseBuilder": true,
        "showTimeline": true,
        "timelineBadge": "HOJE, JÁ NORMAL PRA VOCÊ",
        "timelineText": "Você trabalha num escritório aberto e barulhento há 3 anos. No começo era difícil se concentrar, mas hoje você nem liga.",
        "context": "Um visitante pergunta: \"Como você consegue se concentrar com tanta conversa?\"",
        "question": "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
        "formula": "be used to + substantivo/V-ing",
        "options": [
          {
            "text": "Honestly, I'm used to working in a noisy open office.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Sinceramente, estou acostumado a trabalhar num escritório aberto barulhento."
          },
          {
            "text": "Honestly, I'm used to work in a noisy open office.",
            "correct": false,
            "ptMeaning": "Verbo na forma errada.",
            "diffReason": "Depois de <b>be used to</b> vem V-ing: \"working\", não o verbo base \"work\"."
          },
          {
            "text": "Honestly, I used to working in a noisy open office.",
            "correct": false,
            "ptMeaning": "Falta o verbo be.",
            "diffReason": "Falta o <b>be</b>: sem ele, \"used to\" fica sem verbo auxiliar e não combina com -ING."
          },
          {
            "text": "Honestly, I used to work in a noisy open office.",
            "correct": false,
            "ptMeaning": "Fala do passado.",
            "diffReason": "<b>I used to work</b> diz que você trabalhava lá e parou, mas você ainda trabalha. Precisa do <b>be</b>: I'm used to working."
          }
        ],
        "feedback": {
          "anchor": "A pergunta é no presente e o hábito é atual, então <b>be used to</b> + V-ing."
        }
      }
    ],
    "7": [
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
        "flashText": "\"She's <b>used to</b> working nights.\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa quis dizer.",
        "question": "O que a frase diz?",
        "formula": "BE USED TO + -ING = ACOSTUMADA (HOJE)",
        "options": [
          {
            "text": "Hoje já está acostumada",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Estado de hoje."
          },
          {
            "text": "Trabalhava à noite antes, hoje não",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Hábito do passado.",
            "diffReason": "<strong>CONFUSÃO COM \"USED TO\".</strong> O \"'s\" (is) antes de \"used to\" mostra que é presente.",
            "errType": "sentido"
          },
          {
            "text": "Vai começar a trabalhar à noite",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Futuro.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Não há ideia de futuro: já está acostumada.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "O <b>'s</b> (is) antes de used to troca tudo: agora é estado de hoje.",
          "usageDetail": "Depois de be used to vem -ing: working."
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
        "flashText": "\"We're <b>getting used to</b> the new schedule.\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa quis dizer.",
        "question": "O que o grupo diz?",
        "formula": "GET USED TO = SE ACOSTUMAR (PROCESSO)",
        "options": [
          {
            "text": "Estão se acostumando, aos poucos",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Processo em andamento."
          },
          {
            "text": "Já estão totalmente acostumados",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estado de hoje.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> \"Getting\" mostra que ainda é um processo.",
            "errType": "sentido"
          },
          {
            "text": "Costumavam ter o novo horário",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Hábito do passado.",
            "diffReason": "<strong>CONFUSÃO COM \"USED TO\".</strong> O \"-ing\" em getting indica que está acontecendo agora.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<b>Getting</b> mostra o processo ainda em andamento.",
          "usageDetail": "Compare: I'm used to it (já) × I'm getting used to it (ainda)."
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
        "flashText": "\"<b>Did you use to</b> live here?\"",
        "context": "A frase vai aparecer por 4 segundos e sumir. Leia rápido e responda o que a pessoa quis dizer.",
        "question": "O que a pessoa pergunta?",
        "formula": "DID YOU USE TO...?",
        "options": [
          {
            "text": "Se você morava aqui antes",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Pergunta sobre o passado."
          },
          {
            "text": "Se você está acostumado a morar aqui",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estado de hoje.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> \"Did\" marca o passado: é sobre antes.",
            "errType": "sentido"
          },
          {
            "text": "Se você quer morar aqui",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Convite.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Não é convite, é pergunta sobre o passado.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Pergunta = <b>did you use to</b> (sem -d).",
          "usageDetail": "O \"-d\" já está no \"did\"."
        }
      }
    ],
    "8": [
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
        "question": "Qual frase fala de algo que continua verdadeiro HOJE?",
        "formula": "BE USED TO = HOJE",
        "options": [
          {
            "text": "I'm used to the cold.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Já estou acostumado ao frio."
          },
          {
            "text": "I used to hate the cold.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu odiava o frio antes.",
            "diffReason": "<strong>TEMPO.</strong> \"Used to\" fala do passado.",
            "errType": "tempo"
          },
          {
            "text": "I didn't use to like the cold.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Não gostava do frio antes.",
            "diffReason": "<strong>TEMPO.</strong> A negativa também fala do passado.",
            "errType": "tempo"
          }
        ],
        "feedback": {
          "anchor": "O \"'m\" (am) antes de used to marca o presente.",
          "usageDetail": "Be used to = estar acostumado."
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
        "question": "Qual frase mostra um processo em andamento?",
        "formula": "GET USED TO = PROCESSO",
        "options": [
          {
            "text": "I'm getting used to the heat.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Estou me acostumando ao calor."
          },
          {
            "text": "I used to the heat.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Faltou o verbo.",
            "diffReason": "<strong>FALTOU O VERBO.</strong> \"Used to the heat\" não fecha sem \"be\" ou \"get\".",
            "errType": "forma"
          },
          {
            "text": "I'm used to get the heat.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Forma errada.",
            "diffReason": "<strong>FORMA.</strong> \"Be used to\" pede -ing ou substantivo, não verbo base.",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "<b>Getting</b> + used to = processo em andamento.",
          "usageDetail": "Compare: be used to (já) × get used to (a caminho)."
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
        "question": "Em qual frase \"would\" pode substituir \"used to\" (hábito repetido do passado)?",
        "formula": "WOULD × USED TO (HÁBITO DO PASSADO)",
        "options": [
          {
            "text": "Every Sunday, my dad would make pancakes.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Todo domingo, meu pai fazia panquecas."
          },
          {
            "text": "My dad would be a teacher.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Meu pai seria professor.",
            "diffReason": "<strong>ESTADO.</strong> \"Would\" só funciona com ações repetidas; para estados (be, have) use \"used to\".",
            "errType": "forma"
          },
          {
            "text": "I would hate coffee.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu odiaria café.",
            "diffReason": "<strong>ESTADO.</strong> Odiar é um estado: o natural é \"I used to hate coffee\".",
            "errType": "forma"
          }
        ],
        "feedback": {
          "anchor": "<b>Would</b> só substitui used to em ações repetidas (make pancakes); em estados use <b>used to</b>.",
          "usageDetail": "Every Sunday + ação = would ou used to; estado = só used to."
        }
      }
    ],
    "9": [
      {
        "type": "choice",
        "tag": "🏁 FASE 10: PROVA FINAL",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "team@company.com",
        "emailSubject": "New software",
        "emailBody": "Hi team,<br>I'm still <b>getting used to</b> the new software, so please bear with me.<br>Thanks,<br>Dani",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que a pessoa quis dizer?",
        "formula": "GET USED TO = PROCESSO",
        "options": [
          {
            "text": "Ainda está se acostumando, aos poucos",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Processo em andamento."
          },
          {
            "text": "Já está totalmente acostumado",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estado de hoje.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> \"Still\" e \"bear with me\" mostram que ainda não está.",
            "errType": "sentido"
          },
          {
            "text": "Costumava usar o software",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Hábito do passado.",
            "diffReason": "<strong>CONFUSÃO COM \"USED TO\".</strong> O \"getting\" indica processo, não hábito antigo.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "\"Still\" + \"getting used to\" = processo ainda em andamento.",
          "usageDetail": "Depois de get used to vem substantivo ou -ing."
        }
      },
      {
        "type": "choice",
        "tag": "🏁 FASE 10: PROVA FINAL",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": true,
        "showTimeline": false,
        "isResponseBuilder": false,
        "thoughtText": "Night shifts again. Honestly, I'm <b>used to</b> it by now.",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que a pessoa quis dizer?",
        "formula": "BE USED TO = ACOSTUMADO (HOJE)",
        "options": [
          {
            "text": "Já está acostumado",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Estado de hoje."
          },
          {
            "text": "Fazia turno da noite, mas parou",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Hábito do passado.",
            "diffReason": "<strong>CONFUSÃO COM \"USED TO\".</strong> O \"'m\" (am) antes de used to mostra que é hoje.",
            "errType": "sentido"
          },
          {
            "text": "Está começando a se acostumar",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Processo.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> \"By now\" mostra que o processo já terminou.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "\"By now\" + \"I'm used to it\": já acostumado.",
          "usageDetail": "Be used to = estado de hoje."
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
        "chatSender": "Tom",
        "chatMessage": "<b>Did you use to</b> play chess?",
        "context": "Texto novo, sem dica. Mostre o que você já reconhece da expressão.",
        "question": "O que Tom perguntou?",
        "formula": "DID YOU USE TO...?",
        "options": [
          {
            "text": "Se você jogava xadrez antes",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Pergunta sobre o passado."
          },
          {
            "text": "Se você está acostumado a jogar",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estado de hoje.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> \"Did\" marca o passado.",
            "errType": "sentido"
          },
          {
            "text": "Se você quer jogar xadrez",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Convite.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Não é convite, é pergunta sobre o passado.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Você reconheceu a pergunta <b>Did you use to...?</b>.",
          "usageDetail": "O \"-d\" já está no \"did\"."
        }
      }
    ]
  }
};

// ════════════════════════════════════════════════════════════════════
// IMAGENS DA FASE 1 (placeholders)
// Cada pergunta da fase 1 (a original e as 3 variantes, nessa ordem: 0, 1, 2, 3) mostra
// uma caixa de imagem. Enquanto "url" estiver vazio, aparece o aviso "Imagem da cena" com a
// descrição do que a imagem deve mostrar. Para colocar a imagem de verdade, é só escrever o
// caminho em "url" (ex.: "Images/CONTEXT CHOICE/looking-forward-fase1-1.jpg"), sem mexer
// em mais nada. A imagem deve ilustrar o contexto e NÃO pode entregar a resposta.
// Se a cena original já tiver "imageUrl" em CC_CONCEPTS, ela tem prioridade sobre esta tabela.
// ════════════════════════════════════════════════════════════════════
const CC_IMAGENS_FASE1 = {
  "looking-forward": [
    {
      "desc": "Pessoa em casa, de pé diante do celular sobre a mesa, com a mão no peito, esperando uma notícia importante; luz do fim de tarde.",
      "url": ""
    },
    {
      "desc": "Mala aberta sobre a cama, passaporte e passagem ao lado e, na parede, um calendário com os dias riscados até a viagem.",
      "url": ""
    },
    {
      "desc": "Torcedor no sofá, de camisa do time, olhando o celular de madrugada; bandeira e ingresso da final sobre a mesinha.",
      "url": ""
    },
    {
      "desc": "Pessoa sozinha numa plataforma de estação olhando o relógio, com a expressão de quem espera reencontrar um velho amigo.",
      "url": ""
    }
  ],
  "cant-help": [
    {
      "desc": "Grupo de amigos em volta de uma mesa; um deles aperta os lábios e cobre a boca com a mão, tentando segurar o riso.",
      "url": ""
    },
    {
      "desc": "Sala de aula: o professor se recompõe ao lado de um cabo no chão e, na última fileira, um aluno cobre a boca com a mão.",
      "url": ""
    },
    {
      "desc": "Cachorro pulando de alegria na porta de casa e o dono agachado, tentando fazer cara séria enquanto o sorriso escapa.",
      "url": ""
    },
    {
      "desc": "Escritório: um colega acaba de chegar com o cabelo totalmente novo e outro o observa de canto de olho, disfarçando.",
      "url": ""
    }
  ],
  "used-to": [
    {
      "desc": "Crianças brincando de bola num campinho de terra, em tom de foto antiga, levemente desbotada.",
      "url": ""
    },
    {
      "desc": "Homem de meia-idade numa varanda, mexendo num isqueiro antigo ao lado de uma churrasqueira apagada.",
      "url": ""
    },
    {
      "desc": "Sala de aula antiga, com carteiras de madeira e a professora ao quadro-negro, no estilo de uma foto de álbum.",
      "url": ""
    },
    {
      "desc": "Tênis e garrafa de água sobre um banco numa academia vazia, com ar de rotina que ficou para trás.",
      "url": ""
    }
  ]
};
