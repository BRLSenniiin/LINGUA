// ════════════════════════════════════════════════════════════════════
// CONTEXT CHOICE — VARIANTES DAS FASES (perguntas e respostas que se alternam)
// Cada expressão tem, para as fases 1 a 5, 3 variantes novas além da pergunta
// original (que continua em CC_CONCEPTS, em js/connectors-flow.js).
// A cada clique no card da expressão, js/stories-sets.js troca a variante de cada fase
// (original -> variante 1 -> 2 -> 3 -> original...).
// Formato: CC_VARIANTS[id da expressão][número da fase na lista, começando em 0] = [variantes]
// Cada variante tem o mesmo formato de uma fase de CC_CONCEPTS. Para acrescentar uma,
// copie uma variante da mesma fase e troque o texto. Mantenha 1 opção correta por fase.
// ════════════════════════════════════════════════════════════════════
const CC_VARIANTS = {
  "looking-forward": {
    "0": [
      {
        "type": "choice",
        "tag": "👁️ FASE 1: RECONHECIMENTO EMOCIONAL",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Faltam três dias para a sua viagem dos sonhos. Você já arrumou a mala duas vezes e não para de olhar o calendário.",
        "question": "Qual estado mental descreve esse sentimento de expectativa animada?",
        "formula": "EAGER / EXCITED (Expectativa Positiva)",
        "options": [
          {
            "text": "Eager (Ávido / Cheio de vontade)",
            "correct": true,
            "engMeaning": "Eager to travel soon.",
            "ptMeaning": "Querer muito que algo aconteça logo, com energia positiva."
          },
          {
            "text": "Reluctant (Relutante / Sem vontade)",
            "correct": false,
            "engMeaning": "Reluctant means unwilling.",
            "ptMeaning": "Não querer que algo aconteça.",
            "diffReason": "<strong>Diferença Chave:</strong> 'Reluctant' empurra o futuro para longe. Em 'look forward to', você puxa o futuro para perto, com vontade."
          },
          {
            "text": "Indifferent (Indiferente)",
            "correct": false,
            "engMeaning": "Indifferent means no feeling.",
            "ptMeaning": "Tanto faz, sem emoção nenhuma.",
            "diffReason": "<strong>Diferença Chave:</strong> 'Indifferent' não tem emoção. 'Look forward to' sempre carrega entusiasmo."
          }
        ],
        "feedback": {
          "anchor": "<strong>Eager</strong> é o sentimento por trás de <b>look forward to</b>: você está de olho no futuro porque quer que ele chegue.",
          "usageDetail": "Se você espera algo ruim, NÃO usa 'look forward to'. Esse chunk é sempre positivo."
        }
      },
      {
        "type": "choice",
        "tag": "👁️ FASE 1: RECONHECIMENTO EMOCIONAL",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Seu time passou para a final. O jogo é no sábado e você mal consegue dormir pensando nisso.",
        "question": "Qual palavra capta essa energia voltada para o futuro?",
        "formula": "THRILLED / EXCITED (Empolgação com o que vem)",
        "options": [
          {
            "text": "Thrilled (Empolgado)",
            "correct": true,
            "engMeaning": "Thrilled about the final.",
            "ptMeaning": "Muito animado com algo que ainda vai acontecer."
          },
          {
            "text": "Disappointed (Decepcionado)",
            "correct": false,
            "engMeaning": "Disappointed is about a bad result.",
            "ptMeaning": "Frustrado com um resultado.",
            "diffReason": "<strong>Diferença Chave:</strong> 'Disappointed' olha para algo que já frustrou. 'Look forward to' mira algo bom que ainda vai vir."
          },
          {
            "text": "Exhausted (Exausto)",
            "correct": false,
            "engMeaning": "Exhausted is about tiredness.",
            "ptMeaning": "Muito cansado agora.",
            "diffReason": "<strong>Diferença Chave:</strong> 'Exhausted' fala de cansaço presente, não de vontade do que está por vir."
          },
          {
            "text": "Embarrassed (Constrangido)",
            "correct": false,
            "engMeaning": "Embarrassed is about shame.",
            "ptMeaning": "Com vergonha de algo.",
            "diffReason": "<strong>Diferença Chave:</strong> 'Embarrassed' é vergonha. Nada a ver com expectativa positiva."
          }
        ],
        "feedback": {
          "anchor": "Empolgação voltada ao futuro é a alma de <b>look forward to</b>: 'I'm looking forward to the final'.",
          "usageDetail": "O sentimento vem antes do evento, e é isso que o chunk expressa."
        }
      },
      {
        "type": "choice",
        "tag": "👁️ FASE 1: RECONHECIMENTO EMOCIONAL",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Você marcou um encontro com um amigo que mora longe e não vê há anos. O coração acelera só de pensar.",
        "question": "Que sentimento está por trás de dizer 'I'm looking forward to seeing you'?",
        "formula": "HAPPY ANTICIPATION (Expectativa Feliz)",
        "options": [
          {
            "text": "Happy anticipation (Expectativa feliz)",
            "correct": true,
            "engMeaning": "Looking forward = happy anticipation.",
            "ptMeaning": "Alegria de antecipar algo bom."
          },
          {
            "text": "Dread (Pavor)",
            "correct": false,
            "engMeaning": "Dread = fear of the future.",
            "ptMeaning": "Medo do que vem aí.",
            "diffReason": "<strong>Diferença Chave:</strong> 'Dread' é expectativa negativa. 'Look forward to' é sempre positiva: se for algo ruim, não usamos."
          },
          {
            "text": "Regret (Arrependimento)",
            "correct": false,
            "engMeaning": "Regret = looking back.",
            "ptMeaning": "Tristeza por algo que já passou.",
            "diffReason": "<strong>Diferença Chave:</strong> 'Regret' olha para trás. 'Look forward to' olha para a frente."
          }
        ],
        "feedback": {
          "anchor": "<b>Look forward to</b> = antecipar algo BOM. A palavra 'forward' já aponta a direção do sentimento: para a frente.",
          "usageDetail": "Dica: 'I'm looking forward to seeing you' é uma forma calorosa de dizer que você quer muito encontrar alguém."
        }
      }
    ],
    "1": [
      {
        "type": "blocks",
        "tag": "🧱 FASE 2: MONTAGEM DA EXPRESSÃO DE EXPECTATIVA",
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
        "tag": "🧱 FASE 2: MONTAGEM DA EXPRESSÃO DE EXPECTATIVA",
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
        "tag": "🧱 FASE 2: MONTAGEM DA EXPRESSÃO DE EXPECTATIVA",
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
    "2": [
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (1/3): PROPOSTA EM GRUPO (COLETIVO VS PESSOAL)",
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
      },
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (1/3): PROPOSTA EM GRUPO (COLETIVO VS PESSOAL)",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "partners@northwind.com",
        "emailSubject": "Joint Launch",
        "emailBody": "Hello partners,<br>The whole department is ready for the launch.<br><br><span class='email-blank'>[ Escolha a melhor declaração ]</span><br><br>Best,<br>Northwind Product Team",
        "context": "Você fala em nome de todo o departamento para os parceiros de um lançamento.",
        "question": "Qual frase combina o sujeito coletivo com a estrutura certa?",
        "formula": "WE LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "We look forward to launching together.",
            "correct": true,
            "engMeaning": "We look forward to launching...",
            "ptMeaning": "Aguardamos lançar juntos. (Coletivo + regência correta)"
          },
          {
            "text": "I look forward to launching together.",
            "correct": false,
            "engMeaning": "I look forward to launching...",
            "ptMeaning": "Pronome singular em mensagem coletiva.",
            "diffReason": "<strong>SUBÓTIMO:</strong> Quem escreve é o departamento inteiro. Use <strong>We</strong>."
          },
          {
            "text": "We look forward to launch together.",
            "correct": false,
            "engMeaning": "We look forward to launch...",
            "ptMeaning": "[Erro de Regência] Faltou -ING.",
            "diffReason": "<strong>INCORRETO:</strong> Depois de 'look forward to', o verbo vai no gerúndio: <strong>launching</strong>."
          }
        ],
        "feedback": {
          "anchor": "<b>We look forward to launching</b>: sujeito coletivo + 'to' + verbo -ING.",
          "usageDetail": "Mesmo padrão do dia a dia: 'We look forward to seeing you'."
        }
      },
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (1/3): PROPOSTA EM GRUPO (COLETIVO VS PESSOAL)",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "volunteers@riverclean.org",
        "emailSubject": "Saturday Cleanup",
        "emailBody": "Hi volunteers,<br>Thank you for signing up for the river cleanup.<br><br><span class='email-blank'>[ Escolha a melhor declaração ]</span><br><br>Thanks,<br>The Organizers",
        "context": "A organização do evento agradece e se despede dos voluntários.",
        "question": "Qual encerramento é correto e natural para um grupo?",
        "formula": "WE LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "We look forward to seeing you on Saturday.",
            "correct": true,
            "engMeaning": "We look forward to seeing you...",
            "ptMeaning": "Aguardamos ver vocês no sábado."
          },
          {
            "text": "We look forward to see you on Saturday.",
            "correct": false,
            "engMeaning": "We look forward to see...",
            "ptMeaning": "[Erro de Regência] Faltou -ING.",
            "diffReason": "<strong>INCORRETO:</strong> Depois de 'to' (preposição), use <strong>seeing</strong>, não 'see'."
          },
          {
            "text": "We look forward seeing you on Saturday.",
            "correct": false,
            "engMeaning": "We look forward seeing...",
            "ptMeaning": "[Erro de Preposição] Faltou o 'to'.",
            "diffReason": "<strong>INCORRETO:</strong> O chunk completo é <strong>look forward TO</strong>. Sem o 'to' a frase quebra."
          }
        ],
        "feedback": {
          "anchor": "Chunk completo e fixo: <b>look forward to + -ING</b>. Sem 'to', não funciona.",
          "usageDetail": "Em despedidas de e-mail, 'We look forward to seeing you' é padrão."
        }
      }
    ],
    "3": [
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (2/3): RECORRÊNCIA E TERCEIRA PESSOA (CARLOS)",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "director@school.edu",
        "emailSubject": "Teacher Update",
        "emailBody": "Dear Director,<br>Ms. Alves has finished preparing the new curriculum.<br><br><span class='email-blank'>[ Escolha a frase com flexão correta ]</span><br><br>Sincerely,<br>Admin Office",
        "context": "Você informa ao diretor o entusiasmo de uma professora (3ª pessoa do singular).",
        "question": "Qual frase aplica a flexão de 3ª pessoa corretamente?",
        "formula": "SHE LOOKS FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "She looks forward to presenting it to the students.",
            "correct": true,
            "engMeaning": "She looks forward to presenting...",
            "ptMeaning": "Ela está ansiosa para apresentar aos alunos. (-s + -ing corretos)"
          },
          {
            "text": "She look forward to presenting it to the students.",
            "correct": false,
            "engMeaning": "She look forward...",
            "ptMeaning": "[Erro Gramatical] Faltou o -s da 3ª pessoa.",
            "diffReason": "<strong>INCORRETO:</strong> Com She/He/It, o verbo recebe <strong>-s</strong>: 'looks forward to'."
          },
          {
            "text": "She looks forward to present it to the students.",
            "correct": false,
            "engMeaning": "She looks forward to present...",
            "ptMeaning": "[Erro de Verbo] Faltou -ING depois de 'to'.",
            "diffReason": "<strong>INCORRETO:</strong> 'To' é preposição aqui. O verbo seguinte vai em <strong>-ING</strong>: 'presenting'."
          }
        ],
        "feedback": {
          "anchor": "Na 3ª pessoa: <b>looks</b> forward to + -ING. O '-s' fica no <b>look</b>, não no final da frase.",
          "usageDetail": "She looks / He looks / My boss looks: sempre com -s."
        }
      },
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (2/3): RECORRÊNCIA E TERCEIRA PESSOA (CARLOS)",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "sales@market.com",
        "emailSubject": "Client Visit",
        "emailBody": "Hi team,<br>Our client from Lisbon arrives next week.<br><br><span class='email-blank'>[ Escolha a frase com flexão correta ]</span><br><br>Thanks,<br>Reception",
        "context": "Você avisa o time sobre o entusiasmo do cliente que vai visitar a empresa.",
        "question": "Qual frase está gramaticalmente impecável para 'He'?",
        "formula": "HE LOOKS FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "He looks forward to touring our office.",
            "correct": true,
            "engMeaning": "He looks forward to touring...",
            "ptMeaning": "Ele está ansioso para conhecer nosso escritório."
          },
          {
            "text": "He look forward to touring our office.",
            "correct": false,
            "engMeaning": "He look forward...",
            "ptMeaning": "[Erro Gramatical] Faltou o -s.",
            "diffReason": "<strong>INCORRETO:</strong> 3ª pessoa do singular pede <strong>looks</strong>."
          },
          {
            "text": "He looks forward touring our office.",
            "correct": false,
            "engMeaning": "He looks forward touring...",
            "ptMeaning": "[Erro de Preposição] Faltou o 'to'.",
            "diffReason": "<strong>INCORRETO:</strong> O chunk é <strong>looks forward TO</strong> + -ING."
          }
        ],
        "feedback": {
          "anchor": "Três peças: <b>looks</b> (-s) + <b>forward</b> + <b>to</b> + verbo -ING.",
          "usageDetail": "Se uma peça falta, o chunk perde o sentido."
        }
      },
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (2/3): RECORRÊNCIA E TERCEIRA PESSOA (CARLOS)",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "anna@mail.com",
        "emailSubject": "Re: Weekend",
        "emailBody": "Hi Anna,<br>My sister will visit us this weekend.<br><br><span class='email-blank'>[ Escolha a frase com flexão correta ]</span><br><br>Talk soon,<br>Paula",
        "context": "Você conta a uma amiga que sua irmã está ansiosa para conhecê-la.",
        "question": "Qual frase usa 'look forward to' corretamente para 'She'?",
        "formula": "SHE LOOKS FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "She looks forward to meeting you.",
            "correct": true,
            "engMeaning": "She looks forward to meeting you.",
            "ptMeaning": "Ela está ansiosa para conhecer você."
          },
          {
            "text": "She looking forward to meeting you.",
            "correct": false,
            "engMeaning": "She looking forward...",
            "ptMeaning": "[Erro] Falta o verbo 'be' (is) ou a forma simples.",
            "diffReason": "<strong>INCORRETO:</strong> 'Looking' sozinho exige <strong>is</strong>: 'She is looking forward...'. Na forma simples: 'She looks forward...'."
          },
          {
            "text": "She looks forward to meet you.",
            "correct": false,
            "engMeaning": "She looks forward to meet...",
            "ptMeaning": "[Erro de Verbo] Faltou -ING.",
            "diffReason": "<strong>INCORRETO:</strong> Depois de 'to' use <strong>meeting</strong>."
          }
        ],
        "feedback": {
          "anchor": "Duas formas corretas: <b>She looks forward to meeting you</b> ou <b>She is looking forward to meeting you</b>.",
          "usageDetail": "Não misture: 'looking' sem 'is' fica incompleto."
        }
      }
    ],
    "4": [
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (3/3): METAS PESSOAIS & MENTORIA (1:1 COM MENTOR)",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "coach@fitlife.com",
        "emailSubject": "First Session",
        "emailBody": "Hello Coach,<br>I confirmed my first training session for Monday.<br><br><span class='email-blank'>[ Escolha a frase individual correta ]</span><br><br>Best,<br>Rafael",
        "context": "Você escreve ao seu treinador pessoal sobre sua primeira sessão.",
        "question": "Qual opção mostra seu entusiasmo pessoal com a gramática certa?",
        "formula": "I LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I look forward to starting my training.",
            "correct": true,
            "engMeaning": "I look forward to starting...",
            "ptMeaning": "Estou ansioso para começar meu treino."
          },
          {
            "text": "We look forward to starting my training.",
            "correct": false,
            "engMeaning": "We look forward...",
            "ptMeaning": "[Conflito de Pronome] 'We' em assunto individual.",
            "diffReason": "<strong>INCORRETO:</strong> O treino é seu. Em assunto pessoal use <strong>I</strong>."
          },
          {
            "text": "I look forward to start my training.",
            "correct": false,
            "engMeaning": "I look forward to start...",
            "ptMeaning": "[Erro de Regência] Faltou -ING.",
            "diffReason": "<strong>INCORRETO:</strong> 'To' preposição pede <strong>starting</strong>."
          }
        ],
        "feedback": {
          "anchor": "Assunto pessoal = <b>I look forward to + -ING</b>.",
          "usageDetail": "O pronome acompanha quem sente a expectativa."
        }
      },
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (3/3): METAS PESSOAIS & MENTORIA (1:1 COM MENTOR)",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "professor@university.edu",
        "emailSubject": "Thesis Meeting",
        "emailBody": "Dear Professor,<br>Thank you for agreeing to review my thesis draft.<br><br><span class='email-blank'>[ Escolha a frase individual correta ]</span><br><br>Respectfully,<br>Julia",
        "context": "Você escreve ao seu orientador, de forma educada e individual.",
        "question": "Qual frase fecha o e-mail de forma natural e correta?",
        "formula": "I LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I look forward to hearing your feedback.",
            "correct": true,
            "engMeaning": "I look forward to hearing...",
            "ptMeaning": "Aguardo ouvir seu retorno."
          },
          {
            "text": "I look forward to hear your feedback.",
            "correct": false,
            "engMeaning": "I look forward to hear...",
            "ptMeaning": "[Erro de Regência] Faltou -ING.",
            "diffReason": "<strong>INCORRETO:</strong> Escreva <strong>hearing</strong> depois de 'to'."
          },
          {
            "text": "We look forward to hearing your feedback.",
            "correct": false,
            "engMeaning": "We look forward...",
            "ptMeaning": "[Conflito de Pronome] 'We' em assunto individual.",
            "diffReason": "<strong>INCORRETO:</strong> Você escreve sobre a sua tese. Use <strong>I</strong>."
          }
        ],
        "feedback": {
          "anchor": "Fórmula de e-mail formal: <b>I look forward to hearing from you / your feedback</b>.",
          "usageDetail": "É uma das aberturas mais comuns da escrita profissional."
        }
      },
      {
        "type": "choice",
        "tag": "✉️ FASE 3 (3/3): METAS PESSOAIS & MENTORIA (1:1 COM MENTOR)",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "hr@company.com",
        "emailSubject": "Job Interview",
        "emailBody": "Dear HR team,<br>I received your invitation for the interview on Thursday.<br><br><span class='email-blank'>[ Escolha a frase individual correta ]</span><br><br>Sincerely,<br>Thiago",
        "context": "Você confirma presença em uma entrevista e quer demonstrar interesse.",
        "question": "Qual frase transmite interesse pessoal e está correta?",
        "formula": "I LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I look forward to meeting the team.",
            "correct": true,
            "engMeaning": "I look forward to meeting...",
            "ptMeaning": "Estou ansioso para conhecer a equipe."
          },
          {
            "text": "I look forward to meet the team.",
            "correct": false,
            "engMeaning": "I look forward to meet...",
            "ptMeaning": "[Erro de Regência] Faltou -ING.",
            "diffReason": "<strong>INCORRETO:</strong> O verbo depois de 'to' preposição leva <strong>-ING</strong>."
          },
          {
            "text": "I am look forward to meeting the team.",
            "correct": false,
            "engMeaning": "I am look forward...",
            "ptMeaning": "[Erro] 'Am' misturado com 'look'.",
            "diffReason": "<strong>INCORRETO:</strong> Ou 'I look forward' ou 'I am looking forward'. Não existe 'am look'."
          }
        ],
        "feedback": {
          "anchor": "Duas formas: <b>I look forward to meeting</b> / <b>I'm looking forward to meeting</b>.",
          "usageDetail": "Nunca misture o 'am' com o verbo na forma simples."
        }
      }
    ],
    "5": [
      {
        "type": "choice",
        "tag": "⚡ FASE 4: RESPONSE BUILDER (REAÇÃO EM TEMPO REAL)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": true,
        "chatSender": "💬 hr@globalbank.com",
        "chatMessage": "Hello! Your first day is confirmed for Monday at 9 AM.",
        "context": "O RH confirmou seu primeiro dia. Responda em menos de 5 segundos para mostrar prontidão.",
        "question": "Clique no botão abaixo para liberar as opções e escolha a resposta correta em menos de 5 segundos!",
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
      },
      {
        "type": "choice",
        "tag": "⚡ FASE 4: RESPONSE BUILDER (REAÇÃO EM TEMPO REAL)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": true,
        "chatSender": "💬 Ana (Colega)",
        "chatMessage": "Hey! The team dinner is on Friday night. Are you coming?",
        "context": "Sua colega convidou você para o jantar do time. Responda rápido e com entusiasmo.",
        "question": "Clique para liberar as opções e escolha a melhor resposta em menos de 5 segundos!",
        "formula": "I'M LOOKING FORWARD TO + SEEING",
        "options": [
          {
            "text": "Yes! I'm looking forward to seeing everyone.",
            "correct": true,
            "engMeaning": "I'm looking forward to seeing...",
            "ptMeaning": "Sim! Estou ansioso para ver todo mundo."
          },
          {
            "text": "Yes! I'm looking forward to see everyone.",
            "correct": false,
            "engMeaning": "to see...",
            "ptMeaning": "Faltou -ING no verbo see.",
            "diffReason": "<strong>Erro de Regência:</strong> Depois de 'to' preposição: <strong>seeing</strong>."
          },
          {
            "text": "Yes! I look forward seeing everyone.",
            "correct": false,
            "engMeaning": "forward seeing...",
            "ptMeaning": "Faltou o 'to'.",
            "diffReason": "<strong>Incompleto:</strong> 'look forward <strong>to</strong> seeing'."
          }
        ],
        "feedback": {
          "anchor": "⚡ <strong>MUITO BEM!</strong> Resposta natural sob pressão.",
          "usageDetail": "Duas formas válidas: 'I look forward to seeing' e 'I'm looking forward to seeing'."
        }
      },
      {
        "type": "choice",
        "tag": "⚡ FASE 4: RESPONSE BUILDER (REAÇÃO EM TEMPO REAL)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": true,
        "chatSender": "💬 support@cloudapp.com",
        "chatMessage": "We'll call you tomorrow at 3 PM to explain the new plan.",
        "context": "O suporte avisou que vai ligar. Responda com cordialidade em menos de 5 segundos.",
        "question": "Clique para liberar as opções e escolha a resposta correta em menos de 5 segundos!",
        "formula": "I LOOK FORWARD TO + HEARING",
        "options": [
          {
            "text": "I look forward to hearing about it.",
            "correct": true,
            "engMeaning": "I look forward to hearing...",
            "ptMeaning": "Aguardo ouvir sobre isso."
          },
          {
            "text": "I look forward to hear about it.",
            "correct": false,
            "engMeaning": "to hear...",
            "ptMeaning": "Faltou -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> <strong>hearing</strong>, não 'hear'."
          },
          {
            "text": "I'm look forward to hearing about it.",
            "correct": false,
            "engMeaning": "I'm look forward...",
            "ptMeaning": "Mistura de 'am' e 'look'.",
            "diffReason": "<strong>Erro de Forma:</strong> Ou 'I look forward' ou 'I'm looking forward'."
          }
        ],
        "feedback": {
          "anchor": "⚡ <strong>EXCELENTE!</strong> Você respondeu no automático.",
          "usageDetail": "A resposta pronta ajuda em ligações, e-mails e chats."
        }
      }
    ],
    "6": [
      {
        "type": "choice",
        "tag": "🔄 FASE 5 (1/2): BLOCO DE EQUIVALÊNCIA PT-BR (CORDIALIDADE)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "💬 Marta (Colega)",
        "chatMessage": "I look forward to seeing your presentation on Friday!",
        "context": "Ao se despedir, sua colega usa 'look forward to' para mostrar interesse e carinho.",
        "question": "Qual bloco de equivalência em português expressa a intenção dessa frase?",
        "formula": "LOOK FORWARD TO SEEING ➔ BLOCO DE EXPECTATIVA CALOROSA",
        "options": [
          {
            "text": "• Estou ansiosa para ver\n• Mal posso esperar para\n• Fico na expectativa de",
            "correct": true,
            "engMeaning": "Look forward to seeing",
            "ptMeaning": "Bloco A: expectativa positiva e calorosa."
          },
          {
            "text": "• Já vi e gostei de\n• Foi bom ter visto\n• Adorei a que vi",
            "correct": false,
            "engMeaning": "Past opinion",
            "ptMeaning": "Bloco B: opinião sobre algo que já aconteceu.",
            "diffReason": "<strong>Diferença de Tempo:</strong> Esses blocos falam do passado. 'Look forward to' aponta para o futuro."
          },
          {
            "text": "• Preciso que você entregue\n• Quero ver logo\n• Não se atrase para",
            "correct": false,
            "engMeaning": "Pressure",
            "ptMeaning": "Bloco C: cobrança.",
            "diffReason": "<strong>Diferença de Tom:</strong> 'Look forward to' é acolhedor, sem pressão."
          }
        ],
        "feedback": {
          "anchor": "<strong>Ótimo!</strong> A intenção é uma expectativa positiva e gentil, não a tradução palavra por palavra."
        }
      },
      {
        "type": "choice",
        "tag": "🔄 FASE 5 (1/2): BLOCO DE EQUIVALÊNCIA PT-BR (CORDIALIDADE)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "💬 Tom (Amigo)",
        "chatMessage": "We look forward to having you at our wedding!",
        "context": "Um amigo convida você para o casamento e usa 'look forward to' para dizer que quer muito sua presença.",
        "question": "Qual bloco em português transmite a mesma intenção?",
        "formula": "LOOK FORWARD TO HAVING ➔ BLOCO DE ACOLHIMENTO",
        "options": [
          {
            "text": "• Será uma alegria receber você\n• Estamos ansiosos para ter você\n• Mal podemos esperar para te receber",
            "correct": true,
            "engMeaning": "Look forward to having you",
            "ptMeaning": "Bloco A: acolhimento e expectativa."
          },
          {
            "text": "• Foi uma alegria receber você\n• Ficamos felizes que você veio\n• Obrigado por ter vindo",
            "correct": false,
            "engMeaning": "Past thanks",
            "ptMeaning": "Bloco B: agradecimento por algo que já passou.",
            "diffReason": "<strong>Diferença de Tempo:</strong> O casamento ainda não aconteceu. Os blocos B falam de passado."
          },
          {
            "text": "• Você tem que vir\n• Confirme logo\n• Sem você não rola",
            "correct": false,
            "engMeaning": "Pressure",
            "ptMeaning": "Bloco C: pressão e cobrança.",
            "diffReason": "<strong>Diferença de Tom:</strong> O convite é carinhoso, não uma ordem."
          }
        ],
        "feedback": {
          "anchor": "<strong>Certo!</strong> 'We look forward to having you' = vontade de receber alguém, com carinho."
        }
      },
      {
        "type": "choice",
        "tag": "🔄 FASE 5 (1/2): BLOCO DE EQUIVALÊNCIA PT-BR (CORDIALIDADE)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "💬 Prof. Lima",
        "chatMessage": "I look forward to reading your essay next week.",
        "context": "Seu professor encerra o recado com uma expressão cordial.",
        "question": "Qual bloco em português expressa essa cortesia?",
        "formula": "LOOK FORWARD TO READING ➔ BLOCO DE AGUARDO CORDIAL",
        "options": [
          {
            "text": "• Aguardo com interesse\n• Fico no aguardo de ler\n• Tenho expectativa de ler",
            "correct": true,
            "engMeaning": "Look forward to reading",
            "ptMeaning": "Bloco A: aguardo cordial e profissional."
          },
          {
            "text": "• Li seu texto e gostei\n• Seu texto estava ótimo\n• Parabéns pelo texto",
            "correct": false,
            "engMeaning": "Past praise",
            "ptMeaning": "Bloco B: elogio sobre algo já lido.",
            "diffReason": "<strong>Diferença de Tempo:</strong> O texto ainda não foi entregue. Blocos B falam de passado."
          },
          {
            "text": "• Entregue sem falta\n• Quero o texto agora\n• Não aceito atraso",
            "correct": false,
            "engMeaning": "Demand",
            "ptMeaning": "Bloco C: cobrança.",
            "diffReason": "<strong>Diferença de Tom:</strong> 'Look forward to' é cordial, não uma ordem."
          }
        ],
        "feedback": {
          "anchor": "<strong>Muito bem!</strong> O tom é cordial: expectativa, não cobrança."
        }
      }
    ],
    "7": [
      {
        "type": "choice",
        "tag": "🔄 FASE 5 (2/2): DISSOCIAÇÃO DE TRADUÇÃO ROBÓTICA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": true,
        "showTimeline": false,
        "isResponseBuilder": false,
        "thoughtText": "I look forward to hearing from you soon.",
        "context": "Você lê esta frase no final de um e-mail de um cliente.",
        "question": "Qual tradução em português soa natural, sem ser robótica?",
        "formula": "LOOK FORWARD TO HEARING FROM YOU ➔ INTENÇÃO CORDIAL",
        "options": [
          {
            "text": "Aguardo seu retorno em breve.",
            "correct": true,
            "engMeaning": "I look forward to hearing from you.",
            "ptMeaning": "Tradução natural e profissional em PT-BR."
          },
          {
            "text": "Eu olho para a frente para ouvir de você em breve.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "Tradução palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL ROBÓTICA:</strong> 'Olhar para a frente' não faz sentido aqui. A intenção é 'ficar no aguardo'."
          },
          {
            "text": "Eu estou olhando adiante para escutar de você.",
            "correct": false,
            "engMeaning": "Overly literal.",
            "ptMeaning": "Construção artificial.",
            "diffReason": "<strong>Construção Artificial:</strong> Ninguém escreve assim em português."
          }
        ],
        "feedback": {
          "anchor": "<strong>Excelente!</strong> Você captou a intenção em vez de traduzir palavra por palavra."
        }
      },
      {
        "type": "choice",
        "tag": "🔄 FASE 5 (2/2): DISSOCIAÇÃO DE TRADUÇÃO ROBÓTICA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": true,
        "showTimeline": false,
        "isResponseBuilder": false,
        "thoughtText": "We look forward to working with you.",
        "context": "Uma empresa parceira encerra a proposta com esta frase.",
        "question": "Qual tradução em português mantém a intenção sem soar robótica?",
        "formula": "LOOK FORWARD TO WORKING ➔ INTENÇÃO PROFISSIONAL",
        "options": [
          {
            "text": "Estamos ansiosos para trabalhar com você.",
            "correct": true,
            "engMeaning": "We look forward to working...",
            "ptMeaning": "Tradução natural e calorosa."
          },
          {
            "text": "Nós olhamos para a frente para trabalhar com você.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "Tradução literal.",
            "diffReason": "<strong>TRADUÇÃO LITERAL ROBÓTICA:</strong> Em português, a ideia é 'estar ansioso/animado'."
          },
          {
            "text": "Nós vemos adiante trabalhando com você.",
            "correct": false,
            "engMeaning": "Nonsense.",
            "ptMeaning": "Construção sem sentido.",
            "diffReason": "<strong>Construção Artificial:</strong> Não existe em português."
          }
        ],
        "feedback": {
          "anchor": "<strong>Certo!</strong> Traduza a intenção: expectativa positiva em relação a trabalhar juntos."
        }
      },
      {
        "type": "choice",
        "tag": "🔄 FASE 5 (2/2): DISSOCIAÇÃO DE TRADUÇÃO ROBÓTICA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": true,
        "showTimeline": false,
        "isResponseBuilder": false,
        "thoughtText": "I'm looking forward to the weekend!",
        "context": "Um colega solta essa frase na sexta de manhã.",
        "question": "Qual tradução soa como um brasileiro falaria?",
        "formula": "LOOK FORWARD TO THE WEEKEND ➔ INTENÇÃO INFORMAL",
        "options": [
          {
            "text": "Mal vejo a hora de chegar o fim de semana!",
            "correct": true,
            "engMeaning": "I'm looking forward to the weekend.",
            "ptMeaning": "Tradução natural e informal."
          },
          {
            "text": "Estou olhando para a frente para o fim de semana!",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "Tradução literal.",
            "diffReason": "<strong>TRADUÇÃO LITERAL ROBÓTICA:</strong> Soa estranho em português. Use uma expressão de expectativa."
          },
          {
            "text": "Eu observo adiante o fim de semana.",
            "correct": false,
            "engMeaning": "Nonsense.",
            "ptMeaning": "Sem sentido em PT-BR.",
            "diffReason": "<strong>Construção Artificial:</strong> Ninguém fala assim."
          }
        ],
        "feedback": {
          "anchor": "<strong>Muito bom!</strong> No informal, 'mal vejo a hora' captura bem 'look forward to'."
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
    ]
  }
};
