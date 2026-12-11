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
        "type": "choice",
        "tag": "👁️ FASE 1: ACHE A EXPRESSÃO",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Priya",
        "chatMessage": "Flight is on Friday and my suitcase has been packed since Monday. I'm really looking forward to this trip!",
        "context": "Leia a mensagem. Ela não traz tradução: procure o trecho que carrega a ideia de esperar com vontade.",
        "question": "Qual trecho da mensagem mostra que a pessoa espera algo com vontade?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "looking forward to this trip",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Esperar com vontade por esta viagem."
          },
          {
            "text": "has been packed since Monday",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Está arrumada desde segunda.",
            "diffReason": "<strong>É um fato</strong> sobre a mala. Mostra preparo, mas não diz o que ela sente em relação à viagem.",
            "errType": "sentido"
          },
          {
            "text": "Flight is on Friday",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "O voo é na sexta.",
            "diffReason": "<strong>É uma informação</strong> de data. A expressão de expectativa é a que fala do que ela sente.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "A mala pronta desde segunda é a pista: quem arruma tudo cedo está <strong>looking forward to</strong> a viagem. A frase que diz o sentimento é \"I'm really looking forward to this trip\".",
          "usageDetail": "Depois de <b>to</b> pode vir um substantivo: looking forward to <b>this trip</b>. Também poderia vir um verbo com -ing."
        }
      },
      {
        "type": "choice",
        "tag": "👁️ FASE 1: ACHE A EXPRESSÃO",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Rafa · grupo do time",
        "chatMessage": "Final is on Saturday. I can't sleep. I've been looking forward to this game for months.",
        "context": "Leia a mensagem. Ela não traz tradução: procure o trecho que carrega a ideia de esperar com vontade.",
        "question": "Qual trecho da mensagem mostra que a pessoa espera algo com vontade?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "looking forward to this game",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Esperando com vontade por este jogo."
          },
          {
            "text": "can't sleep",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Não consigo dormir.",
            "diffReason": "<strong>É o efeito</strong> da ansiedade, não a expressão. Ele não dorme PORQUE está esperando o jogo.",
            "errType": "sentido"
          },
          {
            "text": "for months",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Há meses.",
            "diffReason": "<strong>É a duração</strong>. Acompanha a expressão, mas sozinha não diz que ele espera com vontade.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "\"I've been looking forward to\" mostra uma expectativa que vem de longe (\"for months\"). A insônia é só a consequência.",
          "usageDetail": "Repare: \"I've been <b>looking forward to</b>\" (há tempos). O bloco muda de forma, mas o \"looking forward to\" continua inteiro."
        }
      },
      {
        "type": "choice",
        "tag": "👁️ FASE 1: ACHE A EXPRESSÃO",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Sam",
        "chatMessage": "Train gets in at 4. I haven't seen Leo in three years, so I'm looking forward to catching up.",
        "context": "Leia a mensagem. Ela não traz tradução: procure o trecho que carrega a ideia de esperar com vontade.",
        "question": "Qual trecho da mensagem mostra que a pessoa espera algo com vontade?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "looking forward to catching up",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Esperando com vontade para colocar o papo em dia."
          },
          {
            "text": "haven't seen Leo in three years",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Não vejo o Leo há três anos.",
            "diffReason": "<strong>É o motivo</strong> da vontade, não a expressão em si.",
            "errType": "sentido"
          },
          {
            "text": "Train gets in at 4",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "O trem chega às 4.",
            "diffReason": "<strong>É uma informação</strong> de horário. Não mostra o que Sam sente.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Três anos sem ver o amigo explicam a vontade. A expressão que a diz é \"looking forward to catching up\".",
          "usageDetail": "Repare no que vem depois de <b>to</b>: aqui o <b>to</b> é preposição (como em \"to the party\"), por isso vem substantivo ou verbo com <b>-ing</b>. Aqui: looking forward to <b>catching</b> up."
        }
      }
    ],
    "1": [
      {
        "type": "choice",
        "tag": "🎬 FASE 2: ENTENDA PELA CENA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Vovó",
        "chatMessage": "Your cousins arrive Sunday and I'm baking your favorite cake. I'm <b>looking forward to</b> having everyone at the same table.",
        "context": "Você não precisa traduzir a frase inteira. Use o clima da cena para decidir o que a expressão quer dizer.",
        "question": "Pelo contexto, o que a expressão em destaque quer dizer aqui?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "Está feliz esperando ter todos juntos",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Expectativa positiva."
          },
          {
            "text": "Está olhando para a mesa à frente",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Ela não olha para nada: fala do que sente por um momento que vem aí.",
            "errType": "literal"
          },
          {
            "text": "Está preocupada em ter todos à mesa",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Preocupação.",
            "diffReason": "<strong>SENTIDO OPOSTO.</strong> Ela está fazendo o bolo favorito: ninguém faz isso preocupado.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "O bolo favorito é a pista: ela se prepara com carinho. <strong>Looking forward to</strong> = esperar com vontade.",
          "usageDetail": "O foco é o futuro próximo (domingo) com um sentimento positivo."
        }
      },
      {
        "type": "choice",
        "tag": "🎬 FASE 2: ENTENDA PELA CENA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "Coach Lima",
        "chatMessage": "Practice starts at 7 AM sharp. I'm <b>looking forward to</b> seeing what you've got.",
        "context": "Você não precisa traduzir a frase inteira. Use o clima da cena para decidir o que a expressão quer dizer.",
        "question": "Pelo contexto, o que a expressão em destaque quer dizer aqui?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "Está curioso e animado para ver",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Expectativa positiva, com curiosidade."
          },
          {
            "text": "Está olhando para a frente do campo",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> O bloco não fala de direção do olhar.",
            "errType": "literal"
          },
          {
            "text": "Duvida que vocês vão aparecer",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Dúvida.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> Ele marca o horário e diz que quer ver o desempenho: há expectativa, não dúvida.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "Aqui a expectativa tem um toque de curiosidade: o técnico quer ver o desempenho. É o mesmo bloco, <strong>looking forward to</strong>.",
          "usageDetail": "Em mensagens de quem lidera, soa como incentivo."
        }
      },
      {
        "type": "choice",
        "tag": "🎬 FASE 2: ENTENDA PELA CENA",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "guest@mail.com",
        "emailSubject": "Your booking at Hotel Aurora",
        "emailBody": "Dear Mr. Silva,<br>Thank you for booking with us.<br>We <b>look forward to</b> welcoming you on May 3.<br>Best regards,<br>Hotel Aurora",
        "context": "Este é um e-mail de confirmação. Use o tom da mensagem para decidir o que a expressão quer dizer.",
        "question": "Pelo contexto, o que a expressão em destaque quer dizer aqui?",
        "formula": "LOOKING FORWARD TO = ESPERAR COM VONTADE",
        "options": [
          {
            "text": "Aguardamos com prazer",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Educado e acolhedor."
          },
          {
            "text": "Estamos olhando para o futuro com você",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL.</strong> Em e-mail de hotel o bloco significa que o hotel aguarda você com prazer.",
            "errType": "literal"
          },
          {
            "text": "Estamos avisando que a reserva pode ser cancelada",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Aviso de cancelamento.",
            "diffReason": "<strong>SENTIDO DIFERENTE.</strong> A mensagem agradece a reserva: o tom é acolhedor, não de aviso.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "\"We look forward to welcoming you\" é o fecho clássico de e-mail de serviço: <strong>aguardamos com prazer</strong>.",
          "usageDetail": "No e-mail formal, o \"we\" e o \"look forward to\" quase sempre andam juntos."
        }
      }
    ],
    "2": [
      {
        "type": "blocks",
        "tag": "🧱 FASE 3: ABRA O CHUNK",
        "showBreakdown": true,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Você quer dizer ao seu amigo que está animado para o encontro de amanhã.",
        "question": "Monte a frase: \"Estou ansioso para ver você amanhã.\"",
        "targetBlocks": [
          "I'm",
          "looking",
          "forward",
          "to",
          "seeing",
          "you",
          "tomorrow"
        ],
        "availableBlocks": [
          "I'm",
          "looking",
          "forward",
          "to",
          "seeing",
          "you",
          "tomorrow",
          "see",
          "for",
          "at"
        ],
        "formula": "BE + LOOKING FORWARD TO + VERBO(-ING)",
        "feedback": {
          "anchor": "Repare: depois de <strong>to</strong> veio <b>seeing</b> (-ING). Aqui o 'to' é preposição, não parte do infinitivo.",
          "usageDetail": "Por isso 'see' e 'for' eram distratores."
        }
      },
      {
        "type": "blocks",
        "tag": "🧱 FASE 3: ABRA O CHUNK",
        "showBreakdown": true,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Em nome da equipe, você quer mostrar que o grupo espera a reunião com entusiasmo.",
        "question": "Monte a frase: \"Nós aguardamos a reunião com expectativa.\"",
        "targetBlocks": [
          "We",
          "look",
          "forward",
          "to",
          "the",
          "meeting"
        ],
        "availableBlocks": [
          "We",
          "look",
          "forward",
          "to",
          "the",
          "meeting",
          "at",
          "for",
          "going"
        ],
        "formula": "WE + LOOK FORWARD TO + SUBSTANTIVO",
        "feedback": {
          "anchor": "Depois de <strong>look forward to</strong> pode vir um substantivo (<b>the meeting</b>) ou um verbo com -ING.",
          "usageDetail": "Os blocos 'at' e 'for' eram armadilhas de preposição."
        }
      },
      {
        "type": "blocks",
        "tag": "🧱 FASE 3: ABRA O CHUNK",
        "showBreakdown": true,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Sua prima está contando os dias para as férias de julho.",
        "question": "Monte a frase: \"Ela está ansiosa pelas férias.\"",
        "targetBlocks": [
          "She",
          "is",
          "looking",
          "forward",
          "to",
          "her",
          "vacation"
        ],
        "availableBlocks": [
          "She",
          "is",
          "looking",
          "forward",
          "to",
          "her",
          "vacation",
          "look",
          "on",
          "at"
        ],
        "formula": "SHE + IS LOOKING FORWARD TO + SUBSTANTIVO",
        "feedback": {
          "anchor": "Na forma contínua, o <b>is</b> acompanha <b>looking</b>. A mesma ideia: 'looking forward to her vacation'.",
          "usageDetail": "Não existe 'looking forward on' nem 'looking forward at'."
        }
      }
    ],
    "3": [
      {
        "type": "choice",
        "tag": "🪤 FASE 4: ARMADILHA DO SENTIDO",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "timelineBadge": "PENSAMENTO PT-BR ➔ REAÇÃO ENG",
        "timelineText": "No Brasil dizemos 'Não vejo a hora de...'. Em inglês, traduzir isso ao pé da letra é um erro comum.",
        "isResponseBuilder": false,
        "context": "Você quer dizer a um amigo em inglês: 'Não vejo a hora de viajar nas férias!'.",
        "question": "Qual é a tradução NATIVA do modelo mental da frase?",
        "formula": "'NÃO VEJO A HORA' ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I'm looking forward to traveling on vacation!",
            "correct": true,
            "engMeaning": "I'm looking forward to traveling...",
            "ptMeaning": "Não vejo a hora de viajar / Estou super ansioso para viajar nas férias!"
          },
          {
            "text": "I don't see the hour to travel on vacation.",
            "correct": false,
            "engMeaning": "Literal word-for-word translation.",
            "ptMeaning": "[Tradução Literal Inexistente] 'Não vejo a hora'.",
            "diffReason": "<strong>ERRO GRAVE DE TRADUÇÃO LITERAL:</strong> 'I don't see the hour' não existe em inglês e causa confusão total no interlocutor."
          },
          {
            "text": "I'm not seeing the time to travel.",
            "correct": false,
            "engMeaning": "Incorrect literal attempt.",
            "ptMeaning": "[Tradução Literal] Tentativa de traduzir o gerúndio.",
            "diffReason": "<strong>INCORRETO:</strong> Expressar expectativa positiva em inglês exige o uso da estrutura cultural nativa <strong>look forward to</strong>."
          }
        ],
        "feedback": {
          "anchor": "🎯 <strong>PERFEITO!</strong> Você substituiu a tradução literal da sua mente pelo modelo mental nativo do inglês.",
          "usageDetail": "Nunca traduza \"não vejo a hora\" como \"don't see the hour\". A equivalência natural é sempre <strong>I'm looking forward to...</strong>"
        }
      },
      {
        "type": "choice",
        "tag": "🪤 FASE 4: ARMADILHA DO SENTIDO",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Você escreve para um cliente e quer dizer: \"Aguardo seu retorno com expectativa.\"",
        "question": "Qual frase soa natural e educada em inglês?",
        "formula": "LOOK FORWARD TO + HEARING FROM YOU",
        "options": [
          {
            "text": "I look forward to hearing from you.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Aguardo seu retorno."
          },
          {
            "text": "I expect your answer.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu espero (exijo) a sua resposta.",
            "diffReason": "<strong>TOM:</strong> \"expect\" soa como cobrança, não como expectativa simpática.",
            "errType": "tom"
          },
          {
            "text": "I'm waiting anxiously for your answer.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Estou esperando preocupado.",
            "diffReason": "<strong>SENTIDO:</strong> \"anxiously\" passa preocupação, como se você temesse a resposta.",
            "errType": "sentido"
          }
        ],
        "feedback": {
          "anchor": "<strong>I look forward to hearing from you</strong> é o fecho padrão de e-mail profissional: expectativa positiva e educada.",
          "usageDetail": "Em português \"esperar\" tem várias traduções: hope, wait, expect e look forward to. Cada uma carrega um sentimento."
        }
      },
      {
        "type": "choice",
        "tag": "🪤 FASE 4: ARMADILHA DO SENTIDO",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Você quer dizer ao seu amigo: \"Espero que você goste do presente.\"",
        "question": "Qual frase diz isso em inglês?",
        "formula": "ESPERAR = HOPE / WAIT / EXPECT / LOOK FORWARD TO",
        "options": [
          {
            "text": "I hope you like the gift.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Espero (tenho esperança) que você goste."
          },
          {
            "text": "I expect you like the gift.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu conto com o fato de que você gosta.",
            "diffReason": "<strong>SENTIDO:</strong> \"expect\" é contar com algo, quase como certeza. Não é torcer para que goste.",
            "errType": "sentido"
          },
          {
            "text": "I wait you like the gift.",
            "correct": false,
            "engMeaning": "",
            "ptMeaning": "Eu aguardo que você goste.",
            "diffReason": "<strong>FALSO AMIGO:</strong> \"wait\" é aguardar, não ter esperança. A frase nem fecha em inglês.",
            "errType": "literal"
          }
        ],
        "feedback": {
          "anchor": "Em português \"esperar\" é uma palavra só, mas em inglês são quatro: <b>hope</b> (ter esperança), <b>wait</b> (aguardar), <b>expect</b> (contar com) e <b>look forward to</b> (aguardar com vontade).",
          "usageDetail": "Look forward to só entra quando você espera algo com vontade, e o foco é no evento que vem."
        }
      }
    ],
    "4": [
      {
        "type": "choice",
        "tag": "✍️ FASE 5: SOA NATIVO?",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "manager@company.com",
        "emailSubject": "New Team Member Update",
        "emailBody": "Dear Manager,<br>Carlos is eager to begin working with us on Monday.<br><br><span class=\"email-blank\">[ Escolha a frase com flexão gramatical correta ]</span><br><br>Regards,<br>HR Team",
        "context": "Você está reportando a expectativa de um colega (Carlos - 3ª pessoa do singular) ao seu gerente.",
        "question": "Qual frase aplica a flexão de 3ª pessoa do singular (He/Carlos) de forma 100% precisa?",
        "formula": "CARLOS (HE) LOOKS FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "Carlos looks forward to meeting the team.",
            "correct": true,
            "engMeaning": "Carlos looks forward to meeting...",
            "ptMeaning": "Carlos está com expectativa encontrar a equipe. (Flexão correta do 's' + meeting)"
          },
          {
            "text": "Carlos look forward to meeting the team.",
            "correct": false,
            "engMeaning": "Carlos look forward to...",
            "ptMeaning": "[Erro Gramatical] Omite o '-s' na 3ª pessoa do singular.",
            "diffReason": "<strong>INCORRETO:</strong> Com 3ª pessoa do singular (He/She/Carlos), a terminação '-s' é inegociável: o correto é <strong>looks forward to...</strong>."
          },
          {
            "text": "Carlos looks forward to meet the team.",
            "correct": false,
            "engMeaning": "Carlos looks forward to meet...",
            "ptMeaning": "[Erro de Verbo] Usa o infinitivo 'meet' sem -ING.",
            "diffReason": "<strong>INCORRETO:</strong> A estrutura exige <strong>looks forward to meeting</strong>."
          },
          {
            "text": "Carlos is seeing the hour to meet the team.",
            "correct": false,
            "engMeaning": "Carlos is seeing the hour...",
            "ptMeaning": "[Tradução Literal] Erro de 'não vê a hora'.",
            "diffReason": "<strong>INCORRETO:</strong> Não existe 'seeing the hour' em inglês."
          }
        ],
        "feedback": {
          "anchor": "<strong>CORRETO:</strong> Flexão de 3ª pessoa mantida (<em>\"looks\"</em>) e regência verbal correta com o gerúndio (<em>\"meeting\"</em>).",
          "usageDetail": "Manter a concordância no singular (He/She/It + <strong>looks</strong>) garante a correção gramatical em qualquer frase."
        }
      },
      {
        "type": "choice",
        "tag": "✍️ FASE 5: SOA NATIVO?",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "mentor@community.org",
        "emailSubject": "Mentorship Session Preparation",
        "emailBody": "Hi Mentor,<br>I have prepared my questions for our 1:1 session tomorrow.<br><br><span class=\"email-blank\">[ Escolha a frase individual correta ]</span><br><br>Best,<br>Student",
        "context": "Você está escrevendo para seu mentor individual para confirmar a reunião sobre suas metas pessoais.",
        "question": "Qual opção transmite seu entusiasmo pessoal de forma direta e gramaticalmente impecável?",
        "formula": "I LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I look forward to discussing my goals.",
            "correct": true,
            "engMeaning": "I look forward to discussing my goals.",
            "ptMeaning": "Estou no aguardo / ansioso para discutir minhas metas."
          },
          {
            "text": "We look forward to discussing my goals.",
            "correct": false,
            "engMeaning": "We look forward to discussing...",
            "ptMeaning": "[Conflito de Pronome] Uso de 'We' em reunião individual.",
            "diffReason": "<strong>INCORRETO:</strong> Em uma conversa individual (1:1) sobre suas metas, use o pronome <strong>I</strong>."
          },
          {
            "text": "I look forward to discuss my goals.",
            "correct": false,
            "engMeaning": "I look forward to discuss...",
            "ptMeaning": "[Erro de Regência] Infinitivo 'discuss' sem -ING.",
            "diffReason": "<strong>INCORRETO:</strong> Falha de regência. A estrutura exige o gerúndio: <strong>discussing</strong>."
          },
          {
            "text": "I look forward for discussing my goals.",
            "correct": false,
            "engMeaning": "I look forward for...",
            "ptMeaning": "[Erro de Preposição] Troca de TO por FOR.",
            "diffReason": "<strong>INCORRETO:</strong> A preposição correta é sempre <strong>TO</strong>."
          }
        ],
        "feedback": {
          "anchor": "<strong>CORRETO:</strong> Uso preciso da 1ª pessoa do singular (<em>\"I\"</em>) para transmitir seu interesse direto e pessoal sobre suas metas.",
          "usageDetail": "Usar <strong>I</strong> em conversas individuais deixa sua intenção clara e direta."
        }
      },
      {
        "type": "choice",
        "tag": "✍️ FASE 5: SOA NATIVO?",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "clients@brightpath.com",
        "emailSubject": "Workshop Next Month",
        "emailBody": "Dear clients,<br>Our team has finished planning the training workshop.<br><br><span class='email-blank'>[ Escolha a melhor declaração ]</span><br><br>Kind regards,<br>BrightPath Team",
        "context": "Você escreve em nome de toda a equipe para confirmar os próximos passos com os clientes.",
        "question": "Qual opção alinha a voz de grupo (We) com a regência correta (to + -ing)?",
        "formula": "WE LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "We look forward to welcoming you to the workshop.",
            "correct": true,
            "engMeaning": "We look forward to welcoming...",
            "ptMeaning": "Aguardamos receber vocês no workshop. (Grupo + regência correta)"
          },
          {
            "text": "I look forward to welcoming you to the workshop.",
            "correct": false,
            "engMeaning": "I look forward to welcoming...",
            "ptMeaning": "Pronome singular em mensagem da equipe.",
            "diffReason": "<strong>SUBÓTIMO:</strong> Em e-mail de equipe, o tom natural é <strong>We</strong>. 'I' individualiza algo do grupo."
          },
          {
            "text": "We look forward to welcome you to the workshop.",
            "correct": false,
            "engMeaning": "We look forward to welcome...",
            "ptMeaning": "[Erro de Regência] Faltou o -ING depois de 'to'.",
            "diffReason": "<strong>INCORRETO:</strong> O 'to' de 'look forward to' é preposição. Por isso o verbo seguinte leva <strong>-ING</strong>: 'welcoming'."
          }
        ],
        "feedback": {
          "anchor": "Em comunicação de equipe, <b>We look forward to + -ING</b> soa profissional e acolhedor.",
          "usageDetail": "Pense: 'to' preposição = verbo com -ING."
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
        "type": "choice",
        "tag": "😅 FASE 1: RECONHECIMENTO",
        "showThoughtBubble": true,
        "thoughtText": "I can't help crying at weddings.",
        "context": "Em todo casamento, mesmo tentando se segurar, você chora quando os noivos trocam os votos.",
        "question": "Qual frase descreve essa reação que você não controla?",
        "formula": "can't help + V-ing",
        "options": [
          {
            "text": "I can't help crying at weddings.",
            "correct": true,
            "ptMeaning": "Eu não consigo evitar chorar em casamentos."
          },
          {
            "text": "I can't help to cry at weddings.",
            "correct": false,
            "ptMeaning": "Tradução literal com \"to\".",
            "diffReason": "Depois de <b>can't help</b>, o verbo vai SEMPRE no gerúndio (-ing), nunca em \"to + verbo\"."
          },
          {
            "text": "I don't help crying at weddings.",
            "correct": false,
            "ptMeaning": "Eu não ajudo chorando em casamentos.",
            "diffReason": "<b>Don't help</b> significa \"não ajudar\". O chunk de reação involuntária usa <b>can't help</b>."
          }
        ],
        "feedback": {
          "anchor": "<b>Can't help + V-ing</b> descreve algo que acontece sem você escolher.",
          "usageDetail": "Chorar, rir, sorrir, notar: reações automáticas usam essa estrutura."
        }
      },
      {
        "type": "choice",
        "tag": "😅 FASE 1: RECONHECIMENTO",
        "showThoughtBubble": true,
        "thoughtText": "I can't help smiling when I see my dog.",
        "context": "Seu cachorro corre para te receber na porta. Você tenta fazer cara de bravo e nunca consegue.",
        "question": "Qual frase mostra que o sorriso é incontrolável?",
        "formula": "can't help + V-ing",
        "options": [
          {
            "text": "I can't help smiling when I see my dog.",
            "correct": true,
            "ptMeaning": "Não consigo evitar sorrir quando vejo meu cachorro."
          },
          {
            "text": "I can't help smile when I see my dog.",
            "correct": false,
            "ptMeaning": "Verbo na forma base.",
            "diffReason": "Depois de <b>can't help</b> vem -ing (<b>smiling</b>). O verbo base só aparece em <b>can't help but smile</b>."
          },
          {
            "text": "I can't helping smiling when I see my dog.",
            "correct": false,
            "ptMeaning": "\"Helping\" no lugar errado.",
            "diffReason": "<b>Can't</b> é auxiliar: depois dele vem o verbo base <b>help</b>, e só depois o -ing do verbo da ação."
          }
        ],
        "feedback": {
          "anchor": "A estrutura tem duas partes: <b>can't help</b> (fixo) + verbo com <b>-ing</b>.",
          "usageDetail": "Compare: 'I can't help smiling' (informal) e 'I can't help but smile' (mais formal)."
        }
      },
      {
        "type": "choice",
        "tag": "😅 FASE 1: RECONHECIMENTO",
        "showThoughtBubble": true,
        "thoughtText": "I can't help noticing his new haircut.",
        "context": "Seu colega chegou com um corte de cabelo totalmente novo. Você tenta não olhar, mas seus olhos vão direto para lá.",
        "question": "Qual frase expressa que notar foi automático?",
        "formula": "can't help + V-ing",
        "options": [
          {
            "text": "I can't help noticing his new haircut.",
            "correct": true,
            "ptMeaning": "Não consigo evitar reparar no corte de cabelo novo dele."
          },
          {
            "text": "I can't help to notice his new haircut.",
            "correct": false,
            "ptMeaning": "Tradução literal com \"to\".",
            "diffReason": "Depois de <b>can't help</b> não entra \"to\". Use o gerúndio: <b>noticing</b>."
          },
          {
            "text": "I can't help noticed his new haircut.",
            "correct": false,
            "ptMeaning": "Passado depois de can't help.",
            "diffReason": "O verbo depois de <b>can't help</b> nunca vai no passado. Use <b>-ing</b>."
          }
        ],
        "feedback": {
          "anchor": "<b>Can't help noticing</b> é muito usado para coisas que chamam atenção sem você querer."
        }
      }
    ],
    "1": [
      {
        "type": "blocks",
        "tag": "🧩 FASE 2: MONTAGEM",
        "context": "O cheiro do café te puxa para a cafeteria toda manhã.",
        "question": "Monte a frase: \"Eu não consigo evitar pedir outro café.\"",
        "formula": "can't help + V-ing",
        "targetBlocks": [
          "I",
          "can't",
          "help",
          "ordering",
          "another",
          "coffee"
        ],
        "availableBlocks": [
          "I",
          "can't",
          "help",
          "ordering",
          "another",
          "coffee",
          "to",
          "order",
          "helping"
        ],
        "feedback": {
          "anchor": "Só <b>ordering</b> (gerúndio) serve. Os blocos \"to\" e \"order\" eram armadilhas.",
          "usageDetail": "Padrão: sujeito + can't help + verbo-ING + complemento."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 2: MONTAGEM",
        "context": "Seu irmão conta uma piada ruim e todo mundo ri.",
        "question": "Monte a frase: \"Nós não conseguimos evitar rir das piadas dele.\"",
        "formula": "can't help + V-ing",
        "targetBlocks": [
          "We",
          "can't",
          "help",
          "laughing",
          "at",
          "his",
          "jokes"
        ],
        "availableBlocks": [
          "We",
          "can't",
          "help",
          "laughing",
          "at",
          "his",
          "jokes",
          "to",
          "laugh",
          "helps"
        ],
        "feedback": {
          "anchor": "Repare em <b>laughing</b>: o verbo da reação fica no gerúndio.",
          "usageDetail": "\"Helps\" não entra: <b>can't help</b> é fixo, sem -s."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 2: MONTAGEM",
        "context": "Ela vê um filhote na rua e para para fazer carinho, sempre.",
        "question": "Monte a frase: \"Ela não consegue evitar fazer carinho em todo filhote.\"",
        "formula": "can't help + V-ing",
        "targetBlocks": [
          "She",
          "can't",
          "help",
          "petting",
          "every",
          "puppy"
        ],
        "availableBlocks": [
          "She",
          "can't",
          "help",
          "petting",
          "every",
          "puppy",
          "to",
          "pet",
          "helped"
        ],
        "feedback": {
          "anchor": "<b>Can't help</b> continua igual com She: o auxiliar <b>can't</b> não recebe -s.",
          "usageDetail": "O verbo da ação (<b>petting</b>) é que vai em -ing."
        }
      }
    ],
    "2": [
      {
        "type": "choice",
        "tag": "🚨 FASE 3: ARMADILHA DE TRADUÇÃO",
        "showChat": true,
        "chatSender": "Lucas",
        "chatMessage": "Você acredita que a Carla comeu o bolo inteiro sozinha? KKKK",
        "context": "Você quer responder concordando: 'Eu sei! Ela não consegue evitar doces.'",
        "question": "Qual resposta usa \"help\" como reação incontrolável, não como \"ajudar\"?",
        "formula": "can't help + V-ing  (≠ \"ajudar\" / \"dar uma força\")",
        "options": [
          {
            "text": "I know! She can't help eating sweets.",
            "correct": true,
            "ptMeaning": "Eu sei! Ela não consegue evitar comer doce."
          },
          {
            "text": "I know! She can't help to eat sweets.",
            "correct": false,
            "ptMeaning": "Erro do \"to\".",
            "diffReason": "Sempre V-ing depois de can't help, nunca \"to + verbo\"."
          },
          {
            "text": "I know! She can't aid eating sweets.",
            "correct": false,
            "ptMeaning": "\"Aid\" significa ajudar.",
            "diffReason": "<b>Help</b> aqui NÃO é \"ajudar alguém\". O chunk é fixo e não aceita sinônimos como \"aid\" ou \"assist\"."
          }
        ],
        "feedback": {
          "anchor": "O erro clássico é achar que \"help\" aqui significa ajudar. É um chunk fixo: <b>can't help</b> = não consigo evitar.",
          "usageDetail": "Compare: 'Can you help me?' (verbo normal) × 'I can't help laughing' (idiom)."
        }
      },
      {
        "type": "choice",
        "tag": "🚨 FASE 3: ARMADILHA DE TRADUÇÃO",
        "showChat": true,
        "chatSender": "Dani",
        "chatMessage": "O Rafa viu o gol de novo e gritou igual criança haha",
        "context": "Você quer concordar: 'Ele não consegue evitar gritar em todo gol.'",
        "question": "Qual resposta expressa a reação incontrolável corretamente?",
        "formula": "can't help + V-ing  (≠ \"ajudar\")",
        "options": [
          {
            "text": "Haha, he can't help shouting at every goal.",
            "correct": true,
            "ptMeaning": "Haha, ele não consegue evitar gritar em todo gol."
          },
          {
            "text": "Haha, he can't help to shout at every goal.",
            "correct": false,
            "ptMeaning": "Erro do \"to\".",
            "diffReason": "Depois de <b>can't help</b>: sempre -ing."
          },
          {
            "text": "Haha, he can't assist shouting at every goal.",
            "correct": false,
            "ptMeaning": "\"Assist\" é prestar assistência.",
            "diffReason": "<b>Help</b> aqui não é \"ajudar\". <b>Assist</b> muda totalmente o sentido."
          }
        ],
        "feedback": {
          "anchor": "<b>Can't help shouting</b> mostra uma reação emocional que escapa do controle."
        }
      },
      {
        "type": "choice",
        "tag": "🚨 FASE 3: ARMADILHA DE TRADUÇÃO",
        "showChat": true,
        "chatSender": "Bia",
        "chatMessage": "Eu falei pra ela não contar o segredo, mas ela contou pra todo mundo.",
        "context": "Você quer dizer: 'Eu sei. Ela não consegue evitar fofocar.'",
        "question": "Qual resposta usa o chunk corretamente?",
        "formula": "can't help + V-ing  (≠ \"ajudar\")",
        "options": [
          {
            "text": "I know. She can't help gossiping.",
            "correct": true,
            "ptMeaning": "Eu sei. Ela não consegue evitar fofocar."
          },
          {
            "text": "I know. She can't help to gossip.",
            "correct": false,
            "ptMeaning": "Erro do \"to\".",
            "diffReason": "Depois de <b>can't help</b> vem o gerúndio, não \"to + verbo\"."
          },
          {
            "text": "I know. She can't helps gossiping.",
            "correct": false,
            "ptMeaning": "\"Helps\" com -s.",
            "diffReason": "Depois de <b>can't</b> o verbo fica na forma base: <b>help</b>, sem -s."
          }
        ],
        "feedback": {
          "anchor": "<b>She can't help gossiping</b>: o auxiliar <b>can't</b> já cuida da 3ª pessoa, então \"help\" fica sem -s."
        }
      }
    ],
    "3": [
      {
        "type": "choice",
        "tag": "📧 FASE 4: REGISTRO FORMAL",
        "showEmailMockup": true,
        "emailTo": "board@firm.com",
        "emailSubject": "Re: Budget Proposal",
        "emailBody": "Dear Board,<br>After reviewing the proposal, ___ that it deserves our full support.",
        "context": "Você escreve para a diretoria e quer soar mais polido do que o \"can't help + V-ing\" do dia a dia.",
        "question": "Qual opção usa a variante formal do mesmo chunk?",
        "formula": "can't help BUT + verbo base (sem \"to\")",
        "options": [
          {
            "text": "I cannot help but believe",
            "correct": true,
            "ptMeaning": "Não posso deixar de acreditar (variante formal)."
          },
          {
            "text": "I cannot help but to believe",
            "correct": false,
            "ptMeaning": "Sobrou um \"to\".",
            "diffReason": "\"Can't help BUT\" é seguido do verbo BASE, sem \"to\"."
          },
          {
            "text": "I cannot help believe but",
            "correct": false,
            "ptMeaning": "Ordem das palavras incorreta.",
            "diffReason": "A ordem fixa é <b>can't help but + verbo base</b>. O \"but\" vem logo depois de \"help\"."
          }
        ],
        "feedback": {
          "anchor": "<b>Can't help but + verbo base</b> é a versão formal de \"can't help + V-ing\". O sentido é o mesmo.",
          "usageDetail": "Informal: 'I can't help believing.' · Formal: 'I can't help but believe.'"
        }
      },
      {
        "type": "choice",
        "tag": "📧 FASE 4: REGISTRO FORMAL",
        "showEmailMockup": true,
        "emailTo": "editor@journal.com",
        "emailSubject": "Review of Manuscript",
        "emailBody": "Dear Editor,<br>Reading the final chapter, ___ how much the author improved.",
        "context": "Você escreve a um editor e quer um tom formal e educado.",
        "question": "Qual opção completa a frase com a variante formal?",
        "formula": "can't help BUT + verbo base (sem \"to\")",
        "options": [
          {
            "text": "I cannot help but notice",
            "correct": true,
            "ptMeaning": "Não posso deixar de notar."
          },
          {
            "text": "I cannot help but to notice",
            "correct": false,
            "ptMeaning": "Sobrou um \"to\".",
            "diffReason": "Depois de <b>but</b> vem o verbo base, sem \"to\"."
          },
          {
            "text": "I cannot helping but notice",
            "correct": false,
            "ptMeaning": "\"Helping\" no lugar errado.",
            "diffReason": "<b>Cannot</b> é seguido do verbo base: <b>help</b>, sem -ing."
          }
        ],
        "feedback": {
          "anchor": "<b>I cannot help but notice</b> é muito comum em textos formais e acadêmicos."
        }
      },
      {
        "type": "choice",
        "tag": "📧 FASE 4: REGISTRO FORMAL",
        "showEmailMockup": true,
        "emailTo": "clients@agency.com",
        "emailSubject": "Thank You",
        "emailBody": "Dear clients,<br>Looking at the project results, ___ proud of what the team achieved.",
        "context": "Você escreve em nome da equipe e quer soar profissional.",
        "question": "Qual opção usa a variante formal corretamente?",
        "formula": "can't help BUT + verbo base (sem \"to\")",
        "options": [
          {
            "text": "we cannot help but feel",
            "correct": true,
            "ptMeaning": "Não podemos deixar de sentir."
          },
          {
            "text": "we cannot help but to feel",
            "correct": false,
            "ptMeaning": "Sobrou um \"to\".",
            "diffReason": "Depois de <b>can't help but</b> vem o verbo base, sem \"to\"."
          },
          {
            "text": "we cannot help but feeling",
            "correct": false,
            "ptMeaning": "Gerúndio depois de \"but\".",
            "diffReason": "Depois de <b>but</b>, o verbo fica na forma BASE: <b>feel</b>."
          }
        ],
        "feedback": {
          "anchor": "Fórmula formal: <b>cannot help but + verbo base</b>.",
          "usageDetail": "Cuidado: com <b>but</b> o verbo é base. Sem <b>but</b>, é V-ing."
        }
      }
    ],
    "4": [
      {
        "type": "choice",
        "tag": "⏳ FASE 5: HÁBITO vs MOMENTO",
        "showTimeline": true,
        "timelineBadge": "PADRÃO REPETIDO",
        "timelineText": "Toda vez que toca a música de Natal no shopping, o pai dela começa a cantar junto.",
        "context": "Seu pai canta junto toda vez que toca essa música. É sempre assim, não uma vez só.",
        "question": "Como você descreve esse padrão de comportamento recorrente?",
        "formula": "can't help + V-ing (também funciona para padrões, não só momentos únicos)",
        "options": [
          {
            "text": "He can't help singing along.",
            "correct": true,
            "ptMeaning": "Ele não consegue evitar cantar junto."
          },
          {
            "text": "He couldn't help singing along, just that once.",
            "correct": false,
            "ptMeaning": "Isso soa como um evento único no passado.",
            "diffReason": "Para um padrão atual use <b>can't help</b>. <b>Couldn't help</b> descreve um episódio já encerrado."
          },
          {
            "text": "He can't help to sing along.",
            "correct": false,
            "ptMeaning": "Erro do \"to\".",
            "diffReason": "Sempre V-ing depois de can't help."
          }
        ],
        "feedback": {
          "anchor": "Presente (<b>can't help</b>) = padrão que continua. Passado (<b>couldn't help</b>) = episódio específico."
        }
      },
      {
        "type": "choice",
        "tag": "⏳ FASE 5: HÁBITO vs MOMENTO",
        "showTimeline": true,
        "timelineBadge": "MOMENTO ÚNICO — PASSADO",
        "timelineText": "Ontem, no meio da reunião, ela soltou uma gargalhada que ninguém esperava.",
        "context": "Aconteceu uma vez só, ontem, e já passou.",
        "question": "Como descrever esse momento específico do passado?",
        "formula": "couldn't help + V-ing (momento único no passado)",
        "options": [
          {
            "text": "She couldn't help laughing during the meeting.",
            "correct": true,
            "ptMeaning": "Ela não conseguiu evitar rir durante a reunião."
          },
          {
            "text": "She can't help laughing during the meeting yesterday.",
            "correct": false,
            "ptMeaning": "Presente para um fato de ontem.",
            "diffReason": "Fato encerrado pede passado: <b>couldn't help</b>. O presente sugere algo que acontece sempre."
          },
          {
            "text": "She couldn't help to laugh during the meeting.",
            "correct": false,
            "ptMeaning": "Erro do \"to\".",
            "diffReason": "Mesmo no passado, depois de <b>couldn't help</b> vem -ing."
          }
        ],
        "feedback": {
          "anchor": "<b>Couldn't help + V-ing</b> descreve uma reação involuntária que aconteceu em um momento específico do passado."
        }
      },
      {
        "type": "choice",
        "tag": "⏳ FASE 5: HÁBITO vs MOMENTO",
        "showTimeline": true,
        "timelineBadge": "PADRÃO REPETIDO",
        "timelineText": "Sempre que passa em frente à sorveteria, ele entra e compra um sorvete.",
        "context": "O seu primo faz isso todo dia, é um hábito.",
        "question": "Como você descreve esse padrão?",
        "formula": "can't help + V-ing (padrão recorrente)",
        "options": [
          {
            "text": "He can't help stopping at the ice cream shop.",
            "correct": true,
            "ptMeaning": "Ele não consegue evitar parar na sorveteria."
          },
          {
            "text": "He couldn't help stopping at the ice cream shop once.",
            "correct": false,
            "ptMeaning": "Isso soa como um evento único.",
            "diffReason": "Para o hábito atual use o presente: <b>can't help</b>."
          },
          {
            "text": "He can't help to stop at the ice cream shop.",
            "correct": false,
            "ptMeaning": "Erro do \"to\".",
            "diffReason": "Sempre V-ing depois de can't help."
          }
        ],
        "feedback": {
          "anchor": "Hábito que ainda existe = <b>can't help</b>. Pense: 'ele é assim'."
        }
      }
    ],
    "5": [
      {
        "type": "blocks",
        "tag": "🧩 FASE 6: A EXPRESSÃO CAN’T HELP IT",
        "context": "Você está tossindo alto na biblioteca e percebe os olhares. Você pede desculpas, mas não dá para controlar, e não precisa dizer qual ação.",
        "question": "Monte a frase: \"Desculpa pelo barulho, eu não consigo evitar.\"",
        "formula": "can't help it (idiom fixo, sem verbo depois)",
        "targetBlocks": [
          "Sorry",
          "about",
          "the",
          "noise,",
          "I",
          "can't",
          "help",
          "it"
        ],
        "availableBlocks": [
          "Sorry",
          "about",
          "the",
          "noise,",
          "I",
          "can't",
          "help",
          "it",
          "to",
          "this",
          "them"
        ],
        "feedback": {
          "anchor": "<b>Can't help it</b> fecha a frase sozinho: a ação já é óbvia pelo contexto, então não há verbo depois.",
          "usageDetail": "É sempre \"it\", nunca \"this\" ou \"that\": <b>can't help it</b> funciona como um bloco fixo."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 6: A EXPRESSÃO CAN’T HELP IT",
        "context": "Sua vizinha tem uma voz muito alta, e todo mundo já pediu para ela falar mais baixo. Ela admite que simplesmente é assim.",
        "question": "Monte a frase: \"Ela fala alto, mas não consegue evitar.\"",
        "formula": "can't help it (idiom fixo, sem verbo depois)",
        "targetBlocks": [
          "She",
          "talks",
          "loudly,",
          "but",
          "she",
          "can't",
          "help",
          "it"
        ],
        "availableBlocks": [
          "She",
          "talks",
          "loudly,",
          "but",
          "she",
          "can't",
          "help",
          "it",
          "that",
          "helping",
          "to"
        ],
        "feedback": {
          "anchor": "Como a ação (falar alto) já foi dita antes, basta fechar com <b>can't help it</b>.",
          "usageDetail": "É sempre \"it\", nunca \"this\" ou \"that\": <b>can't help it</b> funciona como um bloco fixo."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 6: A EXPRESSÃO CAN’T HELP IT",
        "context": "Seu irmão é muito ansioso e sempre exagera nas preocupações. Alguém reclama, e você o defende dizendo que ele não controla isso.",
        "question": "Monte a frase: \"Não o culpe, ele não consegue evitar.\"",
        "formula": "can't help it (idiom fixo, sem verbo depois)",
        "targetBlocks": [
          "Don't",
          "blame",
          "him,",
          "he",
          "can't",
          "help",
          "it"
        ],
        "availableBlocks": [
          "Don't",
          "blame",
          "him,",
          "he",
          "can't",
          "help",
          "it",
          "this",
          "them",
          "helping"
        ],
        "feedback": {
          "anchor": "<b>He can't help it</b> diz que o comportamento foge do controle dele, sem nomear a ação.",
          "usageDetail": "É sempre \"it\", nunca \"this\" ou \"that\": <b>can't help it</b> funciona como um bloco fixo."
        }
      }
    ],
    "6": [
      {
        "type": "choice",
        "tag": "🔗 FASE 7: COLOCAÇÕES FREQUENTES",
        "context": "Você está conversando com um colega e, sem querer, seu olhar vai para os pés dele: um sapato é preto e o outro é marrom.",
        "question": "Complete: 'Eu não consigo deixar de notar que ele está com sapatos diferentes.'",
        "formula": "can't help + noticing + oração",
        "options": [
          {
            "text": "I can't help noticing that he's wearing different shoes.",
            "correct": true,
            "ptMeaning": "Eu não consigo deixar de notar que ele está com sapatos diferentes."
          },
          {
            "text": "I can't help to notice that he's wearing different shoes.",
            "correct": false,
            "ptMeaning": "Versão com \"to\".",
            "diffReason": "Depois de <strong>can't help</strong> não entra \"to\" + verbo. O verbo vai no gerúndio: <strong>noticing</strong>."
          },
          {
            "text": "I can't help notice that he's wearing different shoes.",
            "correct": false,
            "ptMeaning": "Verbo sem -ing.",
            "diffReason": "<strong>Notice</strong> está no infinitivo sem \"to\". Com <strong>can't help</strong> o verbo precisa terminar em -ing: <strong>noticing</strong>."
          },
          {
            "text": "I can't help noticed that he's wearing different shoes.",
            "correct": false,
            "ptMeaning": "Verbo no passado.",
            "diffReason": "<strong>Noticed</strong> é passado. Depois de <strong>can't help</strong> a forma obrigatória é o gerúndio (<strong>noticing</strong>)."
          }
        ],
        "feedback": {
          "anchor": "<strong>Can't help noticing</strong> é a colocação típica para algo que seus olhos percebem sem você querer.",
          "usageDetail": "Outros verbos frequentes: wondering, feeling, smiling, thinking."
        }
      },
      {
        "type": "choice",
        "tag": "🔗 FASE 7: COLOCAÇÕES FREQUENTES",
        "context": "Antes de uma viagem, tudo parece estar em ordem, mas você tem uma sensação ruim que não passa.",
        "question": "Complete: 'Eu não consigo deixar de sentir que alguma coisa vai dar errado.'",
        "formula": "can't help + feeling + oração",
        "options": [
          {
            "text": "I can't help feeling that something will go wrong.",
            "correct": true,
            "ptMeaning": "Eu não consigo deixar de sentir que alguma coisa vai dar errado."
          },
          {
            "text": "I can't help to feel that something will go wrong.",
            "correct": false,
            "ptMeaning": "Versão com \"to\".",
            "diffReason": "O \"to\" não existe depois de <strong>can't help</strong>. Use o gerúndio: <strong>feeling</strong>."
          },
          {
            "text": "I can't help feel that something will go wrong.",
            "correct": false,
            "ptMeaning": "Verbo sem -ing.",
            "diffReason": "<strong>Feel</strong> está na forma base. Depois de <strong>can't help</strong> precisa de -ing: <strong>feeling</strong>."
          },
          {
            "text": "I can't helping feeling that something will go wrong.",
            "correct": false,
            "ptMeaning": "Erro no verbo auxiliar.",
            "diffReason": "Depois de <strong>can't</strong> o verbo <strong>help</strong> fica na forma base. O -ing vai só no verbo seguinte: <strong>can't help feeling</strong>."
          }
        ],
        "feedback": {
          "anchor": "<strong>Can't help feeling</strong> expressa uma sensação ou intuição que você não escolhe ter.",
          "usageDetail": "Atenção: só o segundo verbo leva -ing (help não muda)."
        }
      },
      {
        "type": "choice",
        "tag": "🔗 FASE 7: COLOCAÇÕES FREQUENTES",
        "context": "Sua colega fez uma entrevista de emprego ontem e, desde então, a cabeça dela volta o tempo todo para o que foi dito lá.",
        "question": "Complete: 'Ela não consegue parar de pensar na entrevista de ontem.'",
        "formula": "can't help + thinking + about",
        "options": [
          {
            "text": "She can't help thinking about yesterday's interview.",
            "correct": true,
            "ptMeaning": "Ela não consegue parar de pensar na entrevista de ontem."
          },
          {
            "text": "She can't help to think about yesterday's interview.",
            "correct": false,
            "ptMeaning": "Versão com \"to\".",
            "diffReason": "Com <strong>can't help</strong> o \"to\" é incorreto. O verbo precisa vir no gerúndio: <strong>thinking</strong>."
          },
          {
            "text": "She can't help think about yesterday's interview.",
            "correct": false,
            "ptMeaning": "Verbo sem -ing.",
            "diffReason": "<strong>Think</strong> sem -ing quebra a estrutura. O correto é <strong>can't help thinking</strong>."
          },
          {
            "text": "She can't helps thinking about yesterday's interview.",
            "correct": false,
            "ptMeaning": "Concordância errada.",
            "diffReason": "Depois de <strong>can't</strong> (verbo modal) não se coloca -s no verbo principal: <strong>help</strong> fica na forma base mesmo com \"she\"."
          }
        ],
        "feedback": {
          "anchor": "<strong>Can't help thinking about</strong> descreve um pensamento que insiste em voltar.",
          "usageDetail": "O verbo seguinte (thinking) pede a preposição normal dele: think <strong>about</strong>."
        }
      }
    ],
    "7": [
      {
        "type": "blocks",
        "tag": "🧩 FASE 8: HÁBITO FÍSICO",
        "context": "Sentado na sala de espera do dentista, sua perna balança sozinha, sem você perceber.",
        "question": "Monte: \"Eu não consigo evitar balançar a perna quando estou ansioso(a).\"",
        "formula": "can't help + V-ing",
        "targetBlocks": [
          "I",
          "can't",
          "help",
          "bouncing",
          "my",
          "leg",
          "when",
          "I'm",
          "anxious"
        ],
        "availableBlocks": [
          "I",
          "can't",
          "help",
          "bouncing",
          "my",
          "leg",
          "when",
          "I'm",
          "anxious",
          "to",
          "bounce",
          "but"
        ],
        "feedback": {
          "anchor": "Reação física automática usa <strong>can't help + V-ing</strong>, sem \"to\" e sem verbo base."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 8: HÁBITO FÍSICO",
        "context": "Seu colega fica com sono nas reuniões longas e boceja mesmo tentando disfarçar.",
        "question": "Monte: \"Ele não consegue evitar bocejar durante reuniões longas.\"",
        "formula": "can't help + V-ing",
        "targetBlocks": [
          "He",
          "can't",
          "help",
          "yawning",
          "during",
          "long",
          "meetings"
        ],
        "availableBlocks": [
          "He",
          "can't",
          "help",
          "yawning",
          "during",
          "long",
          "meetings",
          "to",
          "yawn",
          "helps"
        ],
        "feedback": {
          "anchor": "Reação física automática usa <strong>can't help + V-ing</strong>, sem \"to\" e sem verbo base."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 8: HÁBITO FÍSICO",
        "context": "Toda vez que seu cachorro corre para você abanando o rabo, o seu rosto se abre num sorriso.",
        "question": "Monte: \"Eu não consigo evitar sorrir quando vejo meu cachorro.\"",
        "formula": "can't help + V-ing",
        "targetBlocks": [
          "I",
          "can't",
          "help",
          "smiling",
          "when",
          "I",
          "see",
          "my",
          "dog"
        ],
        "availableBlocks": [
          "I",
          "can't",
          "help",
          "smiling",
          "when",
          "I",
          "see",
          "my",
          "dog",
          "to",
          "smile",
          "but"
        ],
        "feedback": {
          "anchor": "Reação física automática usa <strong>can't help + V-ing</strong>, sem \"to\" e sem verbo base."
        }
      }
    ],
    "8": [
      {
        "type": "choice",
        "tag": "⚖️ FASE 9: HELP (VERBO NORMAL) vs CAN'T HELP (IDIOM)",
        "context": "Um aluno novo está perdido no corredor, olhando para um mapa. Você quer oferecer ajuda de verdade.",
        "question": "Qual frase usa \"help\" como verbo normal (oferecendo assistência real)?",
        "formula": "help + alguém (verbo comum) vs can't help + V-ing (idiom)",
        "options": [
          {
            "text": "Can I help you find the classroom?",
            "correct": true,
            "ptMeaning": "Posso te ajudar a encontrar a sala? (oferta real)"
          },
          {
            "text": "I can't help finding the classroom.",
            "correct": false,
            "ptMeaning": "Eu não consigo evitar encontrar a sala.",
            "diffReason": "<strong>Can't help + V-ing</strong> é o idiom de reação involuntária. Aqui ele dá a ideia absurda de que você não consegue evitar achar a sala, e não oferece ajuda."
          },
          {
            "text": "I can't help you find the classroom.",
            "correct": false,
            "ptMeaning": "Não posso te ajudar a encontrar a sala.",
            "diffReason": "Aqui <strong>help</strong> é verbo comum, mas com <strong>can't</strong> a frase recusa ajuda. É o oposto da oferta que você quer fazer."
          }
        ],
        "feedback": {
          "anchor": "Em <strong>Can I help you...?</strong> o \"help\" é verbo comum: depois dele vem uma pessoa (you) e a ação em que você ajuda.",
          "usageDetail": "Pessoa depois de help = ajudar. Verbo com -ing logo depois de can't help = não conseguir evitar."
        }
      },
      {
        "type": "choice",
        "tag": "⚖️ FASE 9: HELP (VERBO NORMAL) vs CAN'T HELP (IDIOM)",
        "context": "Seu amigo pede ajuda com a mudança no sábado, mas você machucou as costas e não pode carregar peso. Você quer dizer que não vai conseguir auxiliar.",
        "question": "Qual frase usa \"can't help\" com o sentido comum de \"não poder ajudar\"?",
        "formula": "can't help + alguém (verbo comum) vs can't help + V-ing (idiom)",
        "options": [
          {
            "text": "Sorry, I can't help you move on Saturday.",
            "correct": true,
            "ptMeaning": "Desculpa, não posso te ajudar na mudança no sábado."
          },
          {
            "text": "Sorry, I can't help moving on Saturday.",
            "correct": false,
            "ptMeaning": "Desculpa, não consigo evitar me mudar no sábado.",
            "diffReason": "<strong>Can't help moving</strong> é o idiom (reação involuntária) e muda o sentido para algo estranho. Falta a pessoa (<strong>you</strong>) que seria ajudada."
          },
          {
            "text": "Sorry, I can't help but move on Saturday.",
            "correct": false,
            "ptMeaning": "Desculpa, não consigo deixar de me mudar no sábado.",
            "diffReason": "<strong>Can't help but + verbo base</strong> também é o idiom de \"não conseguir evitar\", não o verbo comum \"ajudar\"."
          }
        ],
        "feedback": {
          "anchor": "Em <strong>I can't help you move</strong>, <strong>help</strong> é o verbo comum: você + a pessoa ajudada + a ação.",
          "usageDetail": "Se logo depois de help aparece uma pessoa (you, him, her), é ajuda real, mesmo com can't."
        }
      },
      {
        "type": "choice",
        "tag": "⚖️ FASE 9: HELP (VERBO NORMAL) vs CAN'T HELP (IDIOM)",
        "context": "Seu avô fala com um sotaque engraçado e, sempre que ele conta uma história, você ri sem conseguir segurar.",
        "question": "Qual frase usa o idiom de reação involuntária (e não o verbo comum \"ajudar\")?",
        "formula": "can't help + V-ing (idiom) vs help (verbo comum)",
        "options": [
          {
            "text": "I can't help laughing at his accent.",
            "correct": true,
            "ptMeaning": "Eu não consigo evitar rir do sotaque dele."
          },
          {
            "text": "I can help laughing at his accent.",
            "correct": false,
            "ptMeaning": "Eu consigo evitar rir do sotaque dele.",
            "diffReason": "Sem o <strong>n't</strong>, <strong>can help</strong> + V-ing significa que você <strong>consegue</strong> evitar. É o sentido oposto da reação involuntária."
          },
          {
            "text": "Can I help you laughing at his accent?",
            "correct": false,
            "ptMeaning": "Posso te ajudar rindo do sotaque dele?",
            "diffReason": "Aqui <strong>help you</strong> é o verbo comum (ajudar alguém) e a pergunta não faz sentido. Não expressa que você não consegue segurar o riso."
          }
        ],
        "feedback": {
          "anchor": "<strong>Can't help laughing</strong> é o idiom: a negação (<strong>can't</strong>) + V-ing mostra que a reação foge do seu controle.",
          "usageDetail": "Cuidado: <strong>can help</strong> (sem n't) quase nunca aparece nesse sentido; o idiom vem quase sempre negativo."
        }
      }
    ],
    "9": [
      {
        "type": "choice",
        "tag": "⏱️ FASE 10: PRODUÇÃO RÁPIDA",
        "isResponseBuilder": true,
        "showThoughtBubble": true,
        "thoughtText": "Cute puppy videos always make me smile.",
        "context": "Você vê vídeos de filhotes no celular e sorri sem perceber, toda vez.",
        "question": "Rápido, como você descreve essa reação em inglês?",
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
        "tag": "⏱️ FASE 10: PRODUÇÃO RÁPIDA",
        "isResponseBuilder": true,
        "showThoughtBubble": true,
        "thoughtText": "Free samples? I always take two.",
        "context": "No mercado, você nunca resiste e pega todas as amostras grátis, mesmo sem querer comprar.",
        "question": "Rápido, como você descreve essa reação em inglês?",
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
        "tag": "⏱️ FASE 10: PRODUÇÃO RÁPIDA",
        "isResponseBuilder": true,
        "showThoughtBubble": true,
        "thoughtText": "That song makes my foot tap by itself.",
        "context": "Quando toca essa música, seu pé começa a bater o ritmo sozinho.",
        "question": "Rápido, como você descreve essa reação em inglês?",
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
    "10": [
      {
        "type": "matching",
        "tag": "🔗 FASE 11: CONSOLIDAÇÃO",
        "context": "Revisão final: empareie cada frase nativa com o significado em português.",
        "question": "Uma de cada vez: toque na frase em inglês e depois na tradução correspondente.",
        "formula": "can't help + V-ing / can't help but + verbo base / can't help it",
        "pairs": [
          {
            "id": 1,
            "eng": "I can't help crying at weddings.",
            "pt": "Não consigo evitar chorar em casamentos."
          },
          {
            "id": 2,
            "eng": "He can't help but stare at the screen.",
            "pt": "Ele não consegue deixar de encarar a tela."
          },
          {
            "id": 3,
            "eng": "Stop blaming her, she can't help it.",
            "pt": "Pare de culpá-la, ela não consegue evitar."
          },
          {
            "id": 4,
            "eng": "We can't help wondering what went wrong.",
            "pt": "Não conseguimos deixar de imaginar o que deu errado."
          },
          {
            "id": 5,
            "eng": "I couldn't help interrupting him.",
            "pt": "Eu não consegui evitar interrompê-lo."
          }
        ],
        "feedback": {
          "anchor": "Você completou o conceito \"can't help\": a estrutura nativa para reações e comportamentos que fogem do seu controle.",
          "usageDetail": "Resumo: <b>can't help + V-ing</b> (padrão, falado) · <b>can't help but + verbo base</b> (formal, escrito) · <b>can't help it</b> (idiom standalone)."
        }
      },
      {
        "type": "matching",
        "tag": "🔗 FASE 11: CONSOLIDAÇÃO",
        "context": "Última rodada: ligue cada frase ao seu sentido em português.",
        "question": "Uma de cada vez: toque na frase em inglês e depois na tradução correspondente.",
        "formula": "can't help + V-ing / can't help but + verbo base / can't help it",
        "pairs": [
          {
            "id": 1,
            "eng": "She can't help feeling proud of her son.",
            "pt": "Ela não consegue deixar de sentir orgulho do filho."
          },
          {
            "id": 2,
            "eng": "I can't help but notice your new haircut.",
            "pt": "Não consigo deixar de notar seu novo corte de cabelo."
          },
          {
            "id": 3,
            "eng": "Sorry for yawning, I can't help it.",
            "pt": "Desculpa por bocejar, não consigo evitar."
          },
          {
            "id": 4,
            "eng": "They can't help arguing about politics.",
            "pt": "Eles não conseguem evitar discutir sobre política."
          },
          {
            "id": 5,
            "eng": "You can't help but love this city.",
            "pt": "Você não consegue deixar de amar esta cidade."
          }
        ],
        "feedback": {
          "anchor": "Você completou o conceito \"can't help\": a estrutura nativa para reações e comportamentos que fogem do seu controle.",
          "usageDetail": "Resumo: <b>can't help + V-ing</b> (padrão, falado) · <b>can't help but + verbo base</b> (formal, escrito) · <b>can't help it</b> (idiom standalone)."
        }
      },
      {
        "type": "matching",
        "tag": "🔗 FASE 11: CONSOLIDAÇÃO",
        "context": "Para fechar: combine cada frase em inglês com a tradução certa.",
        "question": "Uma de cada vez: toque na frase em inglês e depois na tradução correspondente.",
        "formula": "can't help + V-ing / can't help but + verbo base / can't help it",
        "pairs": [
          {
            "id": 1,
            "eng": "I can't help smiling when I see him.",
            "pt": "Não consigo evitar sorrir quando o vejo."
          },
          {
            "id": 2,
            "eng": "He talks too much, but he can't help it.",
            "pt": "Ele fala demais, mas não consegue evitar."
          },
          {
            "id": 3,
            "eng": "We can't help but worry about her.",
            "pt": "Não conseguimos deixar de nos preocupar com ela."
          },
          {
            "id": 4,
            "eng": "She couldn't help laughing at the joke.",
            "pt": "Ela não conseguiu evitar rir da piada."
          },
          {
            "id": 5,
            "eng": "I can't help thinking about that movie.",
            "pt": "Não consigo parar de pensar naquele filme."
          }
        ],
        "feedback": {
          "anchor": "Você completou o conceito \"can't help\": a estrutura nativa para reações e comportamentos que fogem do seu controle.",
          "usageDetail": "Resumo: <b>can't help + V-ing</b> (padrão, falado) · <b>can't help but + verbo base</b> (formal, escrito) · <b>can't help it</b> (idiom standalone)."
        }
      }
    ]
  },
  "used-to": {
    "0": [
      {
        "type": "choice",
        "tag": "🕰️ FASE 1: RECONHECIMENTO",
        "showTimeline": true,
        "timelineBadge": "PASSADO — NÃO MAIS VERDADE HOJE",
        "timelineText": "Quando morava no interior, você acordava às 6h para alimentar as galinhas. Hoje mora na cidade e não faz mais isso.",
        "context": "Um colega pergunta como era a sua vida antes.",
        "question": "Qual frase descreve corretamente esse hábito que acabou?",
        "formula": "used to + verbo base",
        "options": [
          {
            "text": "I used to wake up at 6 to feed the chickens.",
            "correct": true,
            "ptMeaning": "Eu costumava acordar às 6h para alimentar as galinhas."
          },
          {
            "text": "I use to wake up at 6 to feed the chickens.",
            "correct": false,
            "ptMeaning": "Erro comum de grafia.",
            "diffReason": "Para hábitos do passado a forma é <b>used to</b> (com -D)."
          },
          {
            "text": "I am waking up at 6 to feed the chickens.",
            "correct": false,
            "ptMeaning": "Isso sugere que ainda acontece hoje.",
            "diffReason": "O ponto de <b>used to</b> é que o hábito <b>parou</b>. O presente contínuo sugere o contrário."
          }
        ],
        "feedback": {
          "anchor": "<b>Used to + verbo base</b>: hábito do passado que já não existe.",
          "usageDetail": "É diferente do passado simples, que descreve um evento específico."
        }
      },
      {
        "type": "choice",
        "tag": "🕰️ FASE 1: RECONHECIMENTO",
        "showTimeline": true,
        "timelineBadge": "PASSADO — NÃO MAIS VERDADE HOJE",
        "timelineText": "Na escola, vocês tinham um professor que sempre contava histórias no começo da aula. Ele se aposentou.",
        "context": "Você relembra a escola com um amigo.",
        "question": "Como dizer que isso era habitual no passado?",
        "formula": "used to + verbo base",
        "options": [
          {
            "text": "Our teacher used to tell stories at the start of class.",
            "correct": true,
            "ptMeaning": "Nosso professor costumava contar histórias no começo da aula."
          },
          {
            "text": "Our teacher uses to tell stories at the start of class.",
            "correct": false,
            "ptMeaning": "\"Uses to\" com -s.",
            "diffReason": "<b>Used to</b> é fixo: não varia por pessoa nem vira \"uses to\"."
          },
          {
            "text": "Our teacher is telling stories at the start of class.",
            "correct": false,
            "ptMeaning": "Presente contínuo.",
            "diffReason": "Isso sugere que ele conta histórias agora. <b>Used to</b> aponta o passado que acabou."
          }
        ],
        "feedback": {
          "anchor": "Mesmo com sujeito na 3ª pessoa, a forma é sempre <b>used to</b>."
        }
      },
      {
        "type": "choice",
        "tag": "🕰️ FASE 1: RECONHECIMENTO",
        "showTimeline": true,
        "timelineBadge": "PASSADO — NÃO MAIS VERDADE HOJE",
        "timelineText": "Até 2019 você ia à academia todo dia. Depois mudou de rotina e parou.",
        "context": "Alguém pergunta se você treina.",
        "question": "Qual frase descreve esse hábito que terminou?",
        "formula": "used to + verbo base",
        "options": [
          {
            "text": "I used to go to the gym every day.",
            "correct": true,
            "ptMeaning": "Eu costumava ir à academia todo dia."
          },
          {
            "text": "I use to go to the gym every day.",
            "correct": false,
            "ptMeaning": "Falta o -D.",
            "diffReason": "No passado é <b>used to</b>, com -D."
          },
          {
            "text": "I am going to the gym every day.",
            "correct": false,
            "ptMeaning": "Presente contínuo.",
            "diffReason": "Isso diz que você vai agora. O hábito já acabou, então use <b>used to</b>."
          }
        ],
        "feedback": {
          "anchor": "<b>Used to go</b> = ia (e já não vai mais)."
        }
      }
    ],
    "1": [
      {
        "type": "blocks",
        "tag": "🧩 FASE 2: MONTAGEM",
        "context": "Quando criança, seu primo morava perto do mar.",
        "question": "Monte: \"Meu primo costumava morar perto do mar.\"",
        "formula": "used to + verbo base",
        "targetBlocks": [
          "My",
          "cousin",
          "used",
          "to",
          "live",
          "near",
          "the",
          "sea"
        ],
        "availableBlocks": [
          "My",
          "cousin",
          "used",
          "to",
          "live",
          "near",
          "the",
          "sea",
          "use",
          "living",
          "uses"
        ],
        "feedback": {
          "anchor": "Mesmo com <b>cousin</b> (3ª pessoa), a forma continua <b>used to</b>.",
          "usageDetail": "O verbo depois é base: <b>live</b>, não \"living\"."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 2: MONTAGEM",
        "context": "Eles tinham o hábito de jantar juntos aos domingos.",
        "question": "Monte: \"Eles costumavam jantar juntos aos domingos.\"",
        "formula": "used to + verbo base",
        "targetBlocks": [
          "They",
          "used",
          "to",
          "have",
          "dinner",
          "together",
          "on",
          "Sundays"
        ],
        "availableBlocks": [
          "They",
          "used",
          "to",
          "have",
          "dinner",
          "together",
          "on",
          "Sundays",
          "use",
          "having",
          "uses"
        ],
        "feedback": {
          "anchor": "<b>Used to have</b>: verbo base depois de used to.",
          "usageDetail": "Os blocos \"use\" e \"having\" eram armadilhas."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 2: MONTAGEM",
        "context": "Quando você era pequeno, você tinha um gato.",
        "question": "Monte: \"Eu costumava ter um gato chamado Mel.\"",
        "formula": "used to + verbo base",
        "targetBlocks": [
          "I",
          "used",
          "to",
          "have",
          "a",
          "cat",
          "named",
          "Mel"
        ],
        "availableBlocks": [
          "I",
          "used",
          "to",
          "have",
          "a",
          "cat",
          "named",
          "Mel",
          "use",
          "having",
          "had"
        ],
        "feedback": {
          "anchor": "<b>I used to have</b>: sem -D em \"have\" e sem passado duplo (\"had\")."
        }
      }
    ],
    "2": [
      {
        "type": "choice",
        "tag": "🚨 FASE 3: NEGATIVA (SEM O -D!)",
        "showChat": true,
        "chatSender": "Camila",
        "chatMessage": "Lembro que você sempre odiava acordar cedo, né?",
        "context": "Na verdade, não era assim. Você quer corrigir: 'Eu não costumava odiar acordar cedo.'",
        "question": "Qual é a forma negativa gramaticalmente correta?",
        "formula": "didn't use to + verbo base  (SEM -D em \"use\")",
        "options": [
          {
            "text": "I didn't use to hate waking up early.",
            "correct": true,
            "ptMeaning": "Eu não costumava odiar acordar cedo."
          },
          {
            "text": "I didn't used to hate waking up early.",
            "correct": false,
            "ptMeaning": "Comum na fala, mas considerado incorreto.",
            "diffReason": "<b>Didn't</b> já carrega o passado, então \"use\" volta para a forma base, sem -D."
          },
          {
            "text": "I don't used to hate waking up early.",
            "correct": false,
            "ptMeaning": "Mistura presente com passado.",
            "diffReason": "<b>Used to</b> é sempre passado. A negação precisa de <b>didn't</b>, nunca \"don't\"."
          }
        ],
        "feedback": {
          "anchor": "Regra de ouro: depois de <b>didn't</b>, o verbo volta para a forma base. Por isso <b>didn't use to</b>."
        }
      },
      {
        "type": "choice",
        "tag": "🚨 FASE 3: NEGATIVA (SEM O -D!)",
        "showChat": true,
        "chatSender": "Diego",
        "chatMessage": "Você sempre morou nessa cidade, certo?",
        "context": "Não. Você quer dizer: 'Eu não costumava morar aqui.'",
        "question": "Qual é a forma negativa correta?",
        "formula": "didn't use to + verbo base  (SEM -D em \"use\")",
        "options": [
          {
            "text": "I didn't use to live here.",
            "correct": true,
            "ptMeaning": "Eu não costumava morar aqui."
          },
          {
            "text": "I didn't used to live here.",
            "correct": false,
            "ptMeaning": "Comum, mas incorreto.",
            "diffReason": "Depois de <b>didn't</b>, o verbo fica na base: <b>use</b>."
          },
          {
            "text": "I wasn't use to live here.",
            "correct": false,
            "ptMeaning": "Mistura de \"be\" com use to.",
            "diffReason": "Essa mistura não existe. Para negar o hábito passado, use <b>didn't use to</b>."
          }
        ],
        "feedback": {
          "anchor": "<b>Didn't use to</b>: sem -D e com verbo base depois."
        }
      },
      {
        "type": "choice",
        "tag": "🚨 FASE 3: NEGATIVA (SEM O -D!)",
        "showChat": true,
        "chatSender": "Paula",
        "chatMessage": "Seu irmão sempre falava inglês fluente, né?",
        "context": "Na verdade não falava. Você quer dizer: 'Ele não costumava falar inglês bem.'",
        "question": "Qual frase está correta?",
        "formula": "didn't use to + verbo base  (SEM -D em \"use\")",
        "options": [
          {
            "text": "He didn't use to speak English well.",
            "correct": true,
            "ptMeaning": "Ele não costumava falar inglês bem."
          },
          {
            "text": "He didn't used to speak English well.",
            "correct": false,
            "ptMeaning": "Comum, mas incorreto.",
            "diffReason": "<b>Didn't</b> pede a forma base: <b>use</b>."
          },
          {
            "text": "He doesn't used to speak English well.",
            "correct": false,
            "ptMeaning": "Mistura presente com passado.",
            "diffReason": "<b>Used to</b> é passado. Use <b>didn't</b>, não \"doesn't\"."
          }
        ],
        "feedback": {
          "anchor": "Mesma lógica de <i>He didn't go</i>, <i>He didn't see</i>: <b>didn't</b> + base."
        }
      }
    ],
    "3": [
      {
        "type": "choice",
        "tag": "❓ FASE 4: FORMA DE PERGUNTA",
        "context": "Você quer saber se sua amiga tinha um animal de estimação quando era criança.",
        "question": "Qual é a pergunta correta usando \"used to\"?",
        "formula": "Did + sujeito + use to + verbo base?",
        "options": [
          {
            "text": "Did you use to have a pet as a child?",
            "correct": true,
            "ptMeaning": "Você costumava ter um bicho de estimação quando criança?"
          },
          {
            "text": "Did you used to have a pet as a child?",
            "correct": false,
            "ptMeaning": "Com -D.",
            "diffReason": "Depois de <b>did</b>, o verbo volta para a forma base: <b>use</b>."
          },
          {
            "text": "Do you use to have a pet as a child?",
            "correct": false,
            "ptMeaning": "Presente.",
            "diffReason": "<b>Used to</b> é passado. A pergunta precisa de <b>did</b>."
          }
        ],
        "feedback": {
          "anchor": "<b>Did + sujeito + use to + verbo base</b> é a estrutura da pergunta."
        }
      },
      {
        "type": "choice",
        "tag": "❓ FASE 4: FORMA DE PERGUNTA",
        "context": "Você quer saber se seu chefe trabalhava em outra empresa antes.",
        "question": "Qual é a pergunta correta?",
        "formula": "Did + sujeito + use to + verbo base?",
        "options": [
          {
            "text": "Did he use to work for another company?",
            "correct": true,
            "ptMeaning": "Ele costumava trabalhar em outra empresa?"
          },
          {
            "text": "Did he used to work for another company?",
            "correct": false,
            "ptMeaning": "Com -D.",
            "diffReason": "Depois de <b>did</b>, \"use\" fica sem -D."
          },
          {
            "text": "Does he used to work for another company?",
            "correct": false,
            "ptMeaning": "Presente + -D.",
            "diffReason": "<b>Used to</b> é passado: use <b>did</b>, nunca \"does\"."
          }
        ],
        "feedback": {
          "anchor": "Perguntas com <b>used to</b> usam <b>did</b>."
        }
      },
      {
        "type": "choice",
        "tag": "❓ FASE 4: FORMA DE PERGUNTA",
        "context": "Você pergunta se o bairro era mais calmo antigamente.",
        "question": "Qual é a pergunta correta?",
        "formula": "Did + sujeito + use to + verbo base?",
        "options": [
          {
            "text": "Did this neighborhood use to be quiet?",
            "correct": true,
            "ptMeaning": "Este bairro costumava ser tranquilo?"
          },
          {
            "text": "Did this neighborhood used to be quiet?",
            "correct": false,
            "ptMeaning": "Com -D.",
            "diffReason": "Depois de <b>did</b>, \"use\" na base."
          },
          {
            "text": "Was this neighborhood use to be quiet?",
            "correct": false,
            "ptMeaning": "Mistura de \"was\" com use to.",
            "diffReason": "Não existe \"was + use to\" para essa ideia. Use <b>did + use to</b>."
          }
        ],
        "feedback": {
          "anchor": "Com <b>did</b>, o verbo principal fica na base: <b>use to be</b>."
        }
      }
    ],
    "4": [
      {
        "type": "choice",
        "tag": "🚨 FASE 5: A ARMADILHA — \"BE USED TO\"",
        "showThoughtBubble": true,
        "thoughtText": "I'm used to the noise now. I barely notice it.",
        "context": "Você mora perto de uma avenida movimentada há anos. Hoje o barulho já nem te incomoda.",
        "question": "Qual frase expressa que você está ACOSTUMADO hoje?",
        "formula": "be (am/is/are) + used to + substantivo/V-ing",
        "options": [
          {
            "text": "I'm used to the noise.",
            "correct": true,
            "ptMeaning": "Estou acostumado(a) com o barulho."
          },
          {
            "text": "I used to hear the noise.",
            "correct": false,
            "ptMeaning": "Eu costumava ouvir o barulho.",
            "diffReason": "Sem o \"be\", <b>used to</b> fala de um hábito do PASSADO que acabou. Não é o que queremos dizer."
          },
          {
            "text": "I'm use to the noise.",
            "correct": false,
            "ptMeaning": "Falta o -D.",
            "diffReason": "Em <b>be used to</b> a palavra é <b>used</b>, com -D."
          }
        ],
        "feedback": {
          "anchor": "<b>Be used to</b> = estar acostumado, no presente. Depois vem substantivo ou V-ing."
        }
      },
      {
        "type": "choice",
        "tag": "🚨 FASE 5: A ARMADILHA — \"BE USED TO\"",
        "showThoughtBubble": true,
        "thoughtText": "She's used to cooking for ten people.",
        "context": "Ela trabalha num restaurante há anos. Cozinhar para dez pessoas é rotina para ela hoje.",
        "question": "Qual frase mostra que isso é normal para ela agora?",
        "formula": "be (am/is/are) + used to + V-ing",
        "options": [
          {
            "text": "She's used to cooking for ten people.",
            "correct": true,
            "ptMeaning": "Ela está acostumada a cozinhar para dez pessoas."
          },
          {
            "text": "She used to cook for ten people.",
            "correct": false,
            "ptMeaning": "Ela costumava cozinhar para dez pessoas.",
            "diffReason": "Sem o \"be\", fala-se do passado que acabou."
          },
          {
            "text": "She's used to cook for ten people.",
            "correct": false,
            "ptMeaning": "Verbo na base.",
            "diffReason": "Depois de <b>be used to</b>, o verbo vai em -ing: <b>cooking</b>."
          }
        ],
        "feedback": {
          "anchor": "<b>She's used to cooking</b>: familiaridade atual com uma situação."
        }
      },
      {
        "type": "choice",
        "tag": "🚨 FASE 5: A ARMADILHA — \"BE USED TO\"",
        "showThoughtBubble": true,
        "thoughtText": "We aren't used to the cold yet.",
        "context": "Vocês acabaram de se mudar para um país frio e o inverno ainda parece estranho.",
        "question": "Qual frase diz que o frio ainda NÃO é familiar?",
        "formula": "be (am/is/are) + used to + substantivo/V-ing",
        "options": [
          {
            "text": "We aren't used to the cold yet.",
            "correct": true,
            "ptMeaning": "Ainda não estamos acostumados com o frio."
          },
          {
            "text": "We didn't use to the cold yet.",
            "correct": false,
            "ptMeaning": "Mistura com o hábito passado.",
            "diffReason": "<b>Didn't use to</b> + verbo fala de hábito passado. Aqui queremos familiaridade atual."
          },
          {
            "text": "We aren't use to the cold yet.",
            "correct": false,
            "ptMeaning": "Falta o -D.",
            "diffReason": "Em <b>be used to</b> a palavra é <b>used</b>, com -D."
          }
        ],
        "feedback": {
          "anchor": "Para negar familiaridade: <b>be not used to</b> (aren't / isn't / am not)."
        }
      }
    ],
    "5": [
      {
        "type": "blocks",
        "tag": "🧩 FASE 6: MONTAGEM — BE USED TO",
        "context": "Seu primo se mudou do Canadá para o Nordeste. No começo sofria, mas hoje o clima quente já é normal para ele.",
        "question": "Monte: \"Ele está acostumado com o calor.\"",
        "formula": "be used to + substantivo/V-ing",
        "targetBlocks": [
          "He's",
          "used",
          "to",
          "the",
          "heat"
        ],
        "availableBlocks": [
          "He's",
          "used",
          "to",
          "the",
          "heat",
          "use",
          "getting",
          "uses"
        ],
        "feedback": {
          "anchor": "\"Heat\" é um substantivo, então vem direto depois de <b>used to</b>. O \"be\" aparece contraído em \"He's\" (He is).",
          "usageDetail": "Para o estado de já estar acostumado, o formato é sempre be + used to + substantivo ou V-ing."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 6: MONTAGEM — BE USED TO",
        "context": "Você trabalha no mesmo escritório há anos. No início a correria da semana cansava, mas agora é automático.",
        "question": "Monte: \"Nós estamos acostumados com a rotina.\"",
        "formula": "be used to + substantivo/V-ing",
        "targetBlocks": [
          "We're",
          "used",
          "to",
          "the",
          "routine"
        ],
        "availableBlocks": [
          "We're",
          "used",
          "to",
          "the",
          "routine",
          "use",
          "get",
          "being"
        ],
        "feedback": {
          "anchor": "Em \"We're used to the routine\", \"We're\" = We are e \"routine\" é substantivo. Não precisa de V-ing.",
          "usageDetail": "O verbo \"be\" concorda com o sujeito (I'm, he's, we're...), mas \"used to\" fica sempre igual."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 6: MONTAGEM — BE USED TO",
        "context": "Sua irmã mora no México há muitos anos. Antes a pimenta a fazia chorar, mas hoje ela come tudo sem problemas.",
        "question": "Monte: \"Minha irmã está acostumada com comida apimentada.\"",
        "formula": "be used to + substantivo/V-ing",
        "targetBlocks": [
          "My",
          "sister",
          "is",
          "used",
          "to",
          "spicy",
          "food"
        ],
        "availableBlocks": [
          "My",
          "sister",
          "is",
          "used",
          "to",
          "spicy",
          "food",
          "use",
          "uses",
          "was"
        ],
        "feedback": {
          "anchor": "Aqui o \"be\" aparece completo (\"is\") porque o sujeito é \"My sister\". Depois de \"used to\" vem o grupo substantivo \"spicy food\".",
          "usageDetail": "Sem o verbo \"be\", \"used to\" viraria hábito do passado e exigiria verbo base depois."
        }
      }
    ],
    "6": [
      {
        "type": "choice",
        "tag": "🔄 FASE 7: GET USED TO (O PROCESSO)",
        "showEmailMockup": true,
        "emailTo": "tio.paulo@email.com",
        "emailSubject": "Saudades de Londres",
        "emailBody": "Dirigir do lado esquerdo ainda me assusta às vezes, mas ___ aos poucos.",
        "context": "Você se mudou para a Inglaterra há um mês. Dirigir do lado esquerdo ainda é estranho, mas a cada semana fica mais fácil.",
        "question": "Qual expressão indica esse processo de \"se acostumando aos poucos\"?",
        "formula": "get used to + substantivo/V-ing  (processo, não estado)",
        "options": [
          {
            "text": "I'm getting used to driving on the left.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Estou me acostumando a dirigir do lado esquerdo."
          },
          {
            "text": "I'm used to driving on the left.",
            "correct": false,
            "ptMeaning": "Soa como se você já estivesse totalmente acostumado.",
            "diffReason": "<b>Be used to</b> é um estado já consolidado. Como você ainda está no meio do processo, o certo é <b>getting used to</b>."
          },
          {
            "text": "I'm getting used to drive on the left.",
            "correct": false,
            "ptMeaning": "Verbo na forma errada.",
            "diffReason": "Depois de <b>get used to</b>, o verbo vai no gerúndio (V-ing) ou vem um substantivo: \"driving\", não \"drive\"."
          },
          {
            "text": "I'm getting use to driving on the left.",
            "correct": false,
            "ptMeaning": "Falta o -D em used.",
            "diffReason": "Nessa estrutura a palavra é <b>used</b>, com -D: \"getting used to\". \"Use to\" não existe aqui."
          }
        ],
        "feedback": {
          "anchor": "<b>Get used to</b> descreve a transição em andamento. O -ING depois de \"to\" é obrigatório porque esse \"to\" é preposição, não parte de um infinitivo."
        }
      },
      {
        "type": "choice",
        "tag": "🔄 FASE 7: GET USED TO (O PROCESSO)",
        "showEmailMockup": true,
        "emailTo": "mae@email.com",
        "emailSubject": "Plantão novo",
        "emailBody": "Estou cansada, mas ___ a trabalhar à noite.",
        "context": "Você começou no plantão noturno do hospital há um mês. O corpo ainda reclama, mas você está melhorando pouco a pouco.",
        "question": "Qual expressão indica esse processo de \"se acostumando aos poucos\"?",
        "formula": "get used to + substantivo/V-ing  (processo, não estado)",
        "options": [
          {
            "text": "I'm getting used to working at night.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Estou me acostumando a trabalhar à noite."
          },
          {
            "text": "I'm used to working at night.",
            "correct": false,
            "ptMeaning": "Estado já completo, sem processo.",
            "diffReason": "<b>Be used to</b> diz que você já está acostumada. Seu e-mail diz que ainda está cansada, então o processo (<b>getting used to</b>) é o certo."
          },
          {
            "text": "I used to working at night.",
            "correct": false,
            "ptMeaning": "Falta o verbo be ou get.",
            "diffReason": "Sem <b>be</b> ou <b>get</b> antes de \"used to\", a frase fica sem verbo auxiliar e sem sentido com -ING depois. \"Used to\" puro pede verbo base."
          },
          {
            "text": "I'm getting used to work at night.",
            "correct": false,
            "ptMeaning": "Verbo na forma errada.",
            "diffReason": "Em <b>get used to</b>, o \"to\" é preposição e pede V-ing: \"working\", nunca o verbo base \"work\"."
          }
        ],
        "feedback": {
          "anchor": "<b>Get used to</b> aparece sempre que a ideia é \"ir se acostumando\". \"Still tired\" no contexto confirma que o processo não terminou."
        }
      },
      {
        "type": "choice",
        "tag": "🔄 FASE 7: GET USED TO (O PROCESSO)",
        "showEmailMockup": true,
        "emailTo": "prof.ana@email.com",
        "emailSubject": "Sobre a Lia",
        "emailBody": "A Lia chorou nos primeiros dias, mas agora ___ à escola nova.",
        "context": "Sua filha entrou numa escola nova há duas semanas. Ela já chora menos, mas ainda não está plenamente adaptada.",
        "question": "Qual expressão indica esse processo de \"se acostumando aos poucos\"?",
        "formula": "get used to + substantivo/V-ing  (processo, não estado)",
        "options": [
          {
            "text": "she's getting used to the new school.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "ela está se acostumando à escola nova."
          },
          {
            "text": "she's used to the new school.",
            "correct": false,
            "ptMeaning": "Já estaria totalmente adaptada.",
            "diffReason": "<b>Be used to</b> descreve algo já consolidado. Como ela ainda está se adaptando, o correto é <b>getting used to</b>."
          },
          {
            "text": "she's getting use to the new school.",
            "correct": false,
            "ptMeaning": "Falta o -D.",
            "diffReason": "A forma é <b>used</b>, com -D, também em \"getting used to\". Sem o -D a palavra vira o verbo \"use\", que muda o sentido."
          },
          {
            "text": "she used to the new school.",
            "correct": false,
            "ptMeaning": "Falta o verbo be ou get.",
            "diffReason": "Sem <b>be</b> ou <b>get</b>, \"she used to the new school\" fica incompleto: \"used to\" sozinho exigiria um verbo base depois."
          }
        ],
        "feedback": {
          "anchor": "O processo ainda não terminou, então a estrutura é <b>get used to</b> com \"getting\" (continuous). Não é nem o estado \"is used to\" nem o hábito \"used to\"."
        }
      }
    ],
    "7": [
      {
        "type": "choice",
        "tag": "⚖️ FASE 8: TESTE CRUZADO",
        "context": "No ano que vem você vai morar em Berlim e ainda não fala alemão. Você diz: \"Vou precisar me acostumar a falar alemão todo dia.\"",
        "question": "Qual estrutura descreve corretamente um processo que ainda vai acontecer?",
        "formula": "get used to (processo, pode estar em qualquer tempo verbal)",
        "options": [
          {
            "text": "I'll have to get used to speaking German every day.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Vou ter que me acostumar a falar alemão todo dia."
          },
          {
            "text": "I'll have to be used to speaking German every day.",
            "correct": false,
            "ptMeaning": "Estranho nesse contexto.",
            "diffReason": "<b>Be used to</b> é o estado já alcançado. Você ainda terá que chegar lá, então o verbo certo é <b>get used to</b>."
          },
          {
            "text": "I'll have to get used to speak German every day.",
            "correct": false,
            "ptMeaning": "Verbo na forma errada.",
            "diffReason": "Em <b>get used to</b>, o \"to\" é preposição e o verbo seguinte vai em -ING: \"speaking\", não \"speak\"."
          },
          {
            "text": "I'll have to used to speaking German every day.",
            "correct": false,
            "ptMeaning": "Falta o get.",
            "diffReason": "Depois de \"have to\" o verbo precisa estar na forma base: <b>get</b>. \"Used to\" sozinho não pode ser o verbo principal aqui."
          }
        ],
        "feedback": {
          "anchor": "<b>Get used to</b> funciona em qualquer tempo (aqui, o infinitivo depois de \"have to\") para falar da jornada de se acostumar."
        }
      },
      {
        "type": "choice",
        "tag": "⚖️ FASE 8: TESTE CRUZADO",
        "context": "Faz tempo que você começou a usar óculos. Você conta: \"Demorou meses para eu me acostumar a usar óculos.\"",
        "question": "Qual estrutura descreve corretamente esse processo, agora no passado?",
        "formula": "get used to (processo, pode estar em qualquer tempo verbal)",
        "options": [
          {
            "text": "It took me months to get used to wearing glasses.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Demorou meses para eu me acostumar a usar óculos."
          },
          {
            "text": "It took me months to be used to wearing glasses.",
            "correct": false,
            "ptMeaning": "Estranho nesse contexto.",
            "diffReason": "<b>Be used to</b> é um estado, não o caminho até ele. Para falar do tempo que levou, use <b>get used to</b>."
          },
          {
            "text": "It took me months to got used to wearing glasses.",
            "correct": false,
            "ptMeaning": "Passado duplicado.",
            "diffReason": "Depois de \"to\" (infinitivo) o verbo fica na forma base: <b>get</b>. O passado já está em \"took\", então \"got\" é redundante."
          },
          {
            "text": "It took me months to get use to wearing glasses.",
            "correct": false,
            "ptMeaning": "Falta o -D.",
            "diffReason": "A expressão é <b>get used to</b>, com -D em \"used\", mesmo depois do infinitivo \"to get\"."
          }
        ],
        "feedback": {
          "anchor": "O verbo \"get\" fica na forma base depois de \"to\" (to get), e o \"used to\" continua com -D. O passado fica só em \"took\"."
        }
      },
      {
        "type": "choice",
        "tag": "⚖️ FASE 8: TESTE CRUZADO",
        "context": "Seu pai acabou de ficar sozinho na casa vazia depois que os filhos saíram. Você diz: \"Ele não consegue se acostumar com o silêncio.\"",
        "question": "Qual estrutura expressa essa dificuldade no processo de se acostumar?",
        "formula": "get used to (processo, pode estar em qualquer tempo verbal)",
        "options": [
          {
            "text": "He can't get used to the silence in the empty house.",
            "correct": true,
            "engMeaning": "",
            "ptMeaning": "Ele não consegue se acostumar com o silêncio da casa vazia."
          },
          {
            "text": "He can't be used to the silence in the empty house.",
            "correct": false,
            "ptMeaning": "Muda o sentido.",
            "diffReason": "Com <b>can't be used to</b>, a ideia vira \"é impossível ele estar acostumado\", sem a noção de esforço. Para a luta de se acostumar, use <b>get used to</b>."
          },
          {
            "text": "He can't getting used to the silence in the empty house.",
            "correct": false,
            "ptMeaning": "Forma verbal errada.",
            "diffReason": "Depois do modal <b>can't</b> o verbo fica na forma base: \"get\", nunca \"getting\"."
          },
          {
            "text": "He can't get used the silence in the empty house.",
            "correct": false,
            "ptMeaning": "Falta o to.",
            "diffReason": "A estrutura é <b>get used to</b> com o \"to\"; sem ele, \"get used the silence\" não faz sentido gramatical."
          }
        ],
        "feedback": {
          "anchor": "<b>Get used to</b> também combina com modais (can, will, have to), pois \"get\" é o verbo principal e fica na forma base depois deles."
        }
      }
    ],
    "8": [
      {
        "type": "blocks",
        "tag": "🧩 FASE 9: MONTAGEM — NEGATIVA",
        "context": "Seu amigo hoje é fanático por futebol, mas na infância não ligava para o esporte.",
        "question": "Monte: \"Ele não costumava gostar de futebol.\"",
        "formula": "didn't use to + verbo base",
        "targetBlocks": [
          "He",
          "didn't",
          "use",
          "to",
          "like",
          "football"
        ],
        "availableBlocks": [
          "He",
          "didn't",
          "use",
          "to",
          "like",
          "football",
          "used",
          "doesn't",
          "liking"
        ],
        "feedback": {
          "anchor": "Depois de \"didn't\", o verbo \"use\" fica na forma base, sem -D, e \"like\" também fica na base."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 9: MONTAGEM — NEGATIVA",
        "context": "Hoje vocês viajam o tempo todo, mas há alguns anos ficavam em casa nas férias.",
        "question": "Monte: \"Nós não costumávamos viajar muito.\"",
        "formula": "didn't use to + verbo base",
        "targetBlocks": [
          "We",
          "didn't",
          "use",
          "to",
          "travel",
          "much"
        ],
        "availableBlocks": [
          "We",
          "didn't",
          "use",
          "to",
          "travel",
          "much",
          "used",
          "don't",
          "traveling"
        ],
        "feedback": {
          "anchor": "O passado já está em \"didn't\", então \"use\" não leva -D e \"travel\" fica na forma base."
        }
      },
      {
        "type": "blocks",
        "tag": "🧩 FASE 9: MONTAGEM — NEGATIVA",
        "context": "Seus pais criaram vocês com pouco dinheiro. Hoje têm um carro, mas antigamente não tinham.",
        "question": "Monte: \"Meus pais não costumavam ter carro.\"",
        "formula": "didn't use to + verbo base",
        "targetBlocks": [
          "My",
          "parents",
          "didn't",
          "use",
          "to",
          "have",
          "a",
          "car"
        ],
        "availableBlocks": [
          "My",
          "parents",
          "didn't",
          "use",
          "to",
          "have",
          "a",
          "car",
          "used",
          "haven't",
          "having"
        ],
        "feedback": {
          "anchor": "Mesmo com sujeito plural, a forma é <b>didn't use to</b>, sem -D, seguida do verbo base \"have\"."
        }
      }
    ],
    "9": [
      {
        "type": "choice",
        "tag": "⏱️ FASE 10: PRODUÇÃO RÁPIDA",
        "isResponseBuilder": true,
        "showTimeline": true,
        "timelineBadge": "HOJE, JÁ NORMAL PRA VOCÊ",
        "timelineText": "Você é enfermeiro no plantão da noite há 3 anos. No começo dormir de dia era impossível, mas hoje faz parte da rotina.",
        "context": "Um parente pergunta: \"Como você consegue dormir de dia?!\"",
        "question": "Rápido — como você responde, no presente, que já não te incomoda mais?",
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
        "tag": "⏱️ FASE 10: PRODUÇÃO RÁPIDA",
        "isResponseBuilder": true,
        "showTimeline": true,
        "timelineBadge": "HOJE, JÁ NORMAL PRA VOCÊ",
        "timelineText": "Você saiu da Suécia e se mudou para Recife há 4 anos. No início o calor era insuportável, mas hoje você mal percebe.",
        "context": "Uma colega pergunta: \"Esse calor não te mata?\"",
        "question": "Rápido — como você responde, no presente, que já não te incomoda mais?",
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
        "tag": "⏱️ FASE 10: PRODUÇÃO RÁPIDA",
        "isResponseBuilder": true,
        "showTimeline": true,
        "timelineBadge": "HOJE, JÁ NORMAL PRA VOCÊ",
        "timelineText": "Você trabalha num escritório aberto e barulhento há 3 anos. No começo era difícil se concentrar, mas hoje você nem liga.",
        "context": "Um visitante pergunta: \"Como você consegue se concentrar com tanta conversa?\"",
        "question": "Rápido — como você responde, no presente, que já não te incomoda mais?",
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
    "10": [
      {
        "type": "matching",
        "tag": "🔗 FASE 11: CONSOLIDAÇÃO",
        "context": "Última etapa: emparelhe as frases nativas com as traduções corretas.",
        "question": "Toque na frase em inglês e depois na tradução correspondente.",
        "formula": "used to / be used to / get used to",
        "pairs": [
          {
            "id": 1,
            "eng": "We used to walk to school together.",
            "pt": "Nós costumávamos ir à escola a pé juntos."
          },
          {
            "id": 2,
            "eng": "He isn't used to the heat.",
            "pt": "Ele não está acostumado com o calor."
          },
          {
            "id": 3,
            "eng": "I'm slowly getting used to my new glasses.",
            "pt": "Estou me acostumando aos poucos com meus óculos novos."
          },
          {
            "id": 4,
            "eng": "Did you use to play the piano?",
            "pt": "Você costumava tocar piano?"
          },
          {
            "id": 5,
            "eng": "You'll get used to it soon.",
            "pt": "Você vai se acostumar logo."
          }
        ],
        "feedback": {
          "anchor": "Você revisou as 3 variantes: hábito do passado, estado de acostumado e o processo de se acostumar.",
          "usageDetail": "Resumo: <b>used to</b> + verbo base = passado que acabou · <b>be used to</b> + subst./V-ing = acostumado agora · <b>get used to</b> + subst./V-ing = processo de se acostumar."
        }
      },
      {
        "type": "matching",
        "tag": "🔗 FASE 11: CONSOLIDAÇÃO",
        "context": "Última etapa: emparelhe as frases nativas com as traduções corretas.",
        "question": "Toque na frase em inglês e depois na tradução correspondente.",
        "formula": "used to / be used to / get used to",
        "pairs": [
          {
            "id": 1,
            "eng": "My dad used to smoke a lot.",
            "pt": "Meu pai costumava fumar muito. (não mais)"
          },
          {
            "id": 2,
            "eng": "Are you used to driving at night?",
            "pt": "Você está acostumado a dirigir à noite?"
          },
          {
            "id": 3,
            "eng": "She's getting used to life in London.",
            "pt": "Ela está se acostumando com a vida em Londres."
          },
          {
            "id": 4,
            "eng": "I didn't use to like jazz.",
            "pt": "Eu não costumava gostar de jazz."
          },
          {
            "id": 5,
            "eng": "It took them years to get used to the noise.",
            "pt": "Eles levaram anos para se acostumar com o barulho."
          }
        ],
        "feedback": {
          "anchor": "Você revisou as 3 variantes: hábito do passado, estado de acostumado e o processo de se acostumar.",
          "usageDetail": "Resumo: <b>used to</b> + verbo base = passado que acabou · <b>be used to</b> + subst./V-ing = acostumado agora · <b>get used to</b> + subst./V-ing = processo de se acostumar."
        }
      },
      {
        "type": "matching",
        "tag": "🔗 FASE 11: CONSOLIDAÇÃO",
        "context": "Última etapa: emparelhe as frases nativas com as traduções corretas.",
        "question": "Toque na frase em inglês e depois na tradução correspondente.",
        "formula": "used to / be used to / get used to",
        "pairs": [
          {
            "id": 1,
            "eng": "There used to be a cinema here.",
            "pt": "Antigamente tinha um cinema aqui."
          },
          {
            "id": 2,
            "eng": "They're not used to waking up early.",
            "pt": "Eles não estão acostumados a acordar cedo."
          },
          {
            "id": 3,
            "eng": "I can't get used to this new phone.",
            "pt": "Não consigo me acostumar com esse celular novo."
          },
          {
            "id": 4,
            "eng": "Did he use to work here?",
            "pt": "Ele costumava trabalhar aqui?"
          },
          {
            "id": 5,
            "eng": "We're used to the traffic by now.",
            "pt": "Já estamos acostumados com o trânsito."
          }
        ],
        "feedback": {
          "anchor": "Você revisou as 3 variantes: hábito do passado, estado de acostumado e o processo de se acostumar.",
          "usageDetail": "Resumo: <b>used to</b> + verbo base = passado que acabou · <b>be used to</b> + subst./V-ing = acostumado agora · <b>get used to</b> + subst./V-ing = processo de se acostumar."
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
      "desc": "Convidada num casamento enxugando as lágrimas com um lenço, com os noivos trocando alianças desfocados ao fundo.",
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
      "desc": "Despertador antigo marcando 6h ao lado de uma janela com a luz fria do começo da manhã, em tom de lembrança.",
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
