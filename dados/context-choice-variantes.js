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
    ],
    "8": [
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (1/3): PRESENTE POLIDO & CORPORATIVO",
        "timelineBadge": "PRESENTE POLIDO",
        "timelineText": "Usado em e-mails formais, propostas e correspondências de negócios para demonstrar profissionalismo e sobriedade.",
        "emailTo": "hiring@northwind.com",
        "emailSubject": "Thank you for the interview",
        "emailBody": "Dear Ms. Carter,<br>Thank you for meeting with me yesterday to discuss the marketing analyst position.<br><br><span class=\"email-blank\">[ Insira o encerramento profissional correto ]</span><br><br>Best regards,<br>Rafael Souza",
        "context": "Você acabou de fazer uma entrevista de emprego e quer encerrar o e-mail de agradecimento dizendo, com formalidade: 'Aguardo o seu retorno'.",
        "question": "Qual opção fecha o e-mail com o tom corporativo correto?",
        "formula": "FORMAL ➔ I LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I look forward to hearing from you.",
            "correct": true,
            "engMeaning": "I look forward to hearing from you.",
            "ptMeaning": "Aguardo o seu retorno / Fico no aguardo de uma resposta."
          },
          {
            "text": "I look forward to hear from you.",
            "correct": false,
            "engMeaning": "I look forward to hear...",
            "ptMeaning": "[Erro de Regência] 'hear' sem -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> o 'to' aqui é preposição, não parte de um infinitivo. Depois dele o verbo precisa do sufixo -ING: <strong>hearing</strong>."
          },
          {
            "text": "I look forward hearing from you.",
            "correct": false,
            "engMeaning": "I look forward hearing...",
            "ptMeaning": "[Erro de Regência] Faltou o 'to'.",
            "diffReason": "<strong>Faltou o 'to':</strong> o chunk completo é <strong>look forward to</strong>. Sem a preposição, a frase fica incompleta e soa errada."
          },
          {
            "text": "I stay waiting for hearing from you.",
            "correct": false,
            "engMeaning": "I stay waiting for hearing...",
            "ptMeaning": "[Tradução Literal] Calque de 'fico aguardando'.",
            "diffReason": "<strong>Tradução Literal:</strong> 'stay waiting for hearing' não é construção natural. O fechamento padrão em e-mails formais é <strong>I look forward to hearing from you</strong>."
          }
        ],
        "feedback": {
          "anchor": "<strong>Correto!</strong> <em>look forward to</em> + <strong>hearing</strong>: o 'to' é preposição, então o verbo seguinte ganha -ING. É o fecho clássico de e-mails de candidatura."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (1/3): PRESENTE POLIDO & CORPORATIVO",
        "timelineBadge": "PRESENTE POLIDO",
        "timelineText": "Usado em e-mails formais, propostas e correspondências de negócios para demonstrar profissionalismo e sobriedade.",
        "emailTo": "events@summitgroup.org",
        "emailSubject": "Conference Registration Confirmed",
        "emailBody": "Dear Dr. Almeida,<br>We are pleased to confirm your registration for the Annual Logistics Summit in Lisbon.<br><br><span class=\"email-blank\">[ Insira o encerramento profissional correto ]</span><br><br>Sincerely,<br>Helena Duarte",
        "context": "Você é palestrante e quer encerrar a resposta ao organizador de um congresso dizendo, de modo formal: 'Será um prazer encontrá-los em Lisboa'.",
        "question": "Qual opção fecha o e-mail com o tom corporativo correto?",
        "formula": "FORMAL ➔ I LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I look forward to meeting you all in Lisbon.",
            "correct": true,
            "engMeaning": "I look forward to meeting you all...",
            "ptMeaning": "Será um prazer / Aguardo com expectativa encontrá-los em Lisboa."
          },
          {
            "text": "I look forward to meet you all in Lisbon.",
            "correct": false,
            "engMeaning": "I look forward to meet...",
            "ptMeaning": "[Erro de Regência] Infinitivo sem -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> depois de 'look forward to' use gerúndio: <strong>meeting</strong>, nunca o infinitivo 'meet'."
          },
          {
            "text": "I look forward for meeting you all in Lisbon.",
            "correct": false,
            "engMeaning": "I look forward for meeting...",
            "ptMeaning": "[Preposição errada] 'for' no lugar de 'to'.",
            "diffReason": "<strong>Preposição errada:</strong> o português 'aguardo por' induz o 'for', mas o chunk fixo é <strong>look forward TO</strong>."
          },
          {
            "text": "I wait forward to meeting you all in Lisbon.",
            "correct": false,
            "engMeaning": "I wait forward to meeting...",
            "ptMeaning": "[Verbo errado] Mistura 'wait' com 'look forward'.",
            "diffReason": "<strong>Verbo errado:</strong> 'wait forward' não existe. O verbo do chunk é <strong>look</strong> (look forward to)."
          }
        ],
        "feedback": {
          "anchor": "<strong>Perfeito!</strong> A forma polida <em>I look forward to meeting...</em> mantém o tom sóbrio e usa <strong>-ING</strong> após a preposição 'to'."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (1/3): PRESENTE POLIDO & CORPORATIVO",
        "timelineBadge": "PRESENTE POLIDO",
        "timelineText": "Usado em e-mails formais, propostas e correspondências de negócios para demonstrar profissionalismo e sobriedade.",
        "emailTo": "procurement@vistatech.com",
        "emailSubject": "Signed Agreement",
        "emailBody": "Dear Mr. Lopez,<br>Please find attached the revised service agreement. Kindly sign and return it by Friday.<br><br><span class=\"email-blank\">[ Insira o encerramento profissional correto ]</span><br><br>Yours sincerely,<br>Paula Mendes",
        "context": "Você enviou um contrato e quer fechar o e-mail dizendo, formalmente: 'Aguardo o recebimento do contrato assinado'.",
        "question": "Qual opção fecha o e-mail com o tom corporativo correto?",
        "formula": "FORMAL ➔ I LOOK FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I look forward to receiving the signed copy.",
            "correct": true,
            "engMeaning": "I look forward to receiving...",
            "ptMeaning": "Aguardo o recebimento da via assinada."
          },
          {
            "text": "I look forward to receive the signed copy.",
            "correct": false,
            "engMeaning": "I look forward to receive...",
            "ptMeaning": "[Erro de Regência] 'receive' sem -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> 'to' é preposição, então o verbo precisa de -ING: <strong>receiving</strong>."
          },
          {
            "text": "I am looking forward to the receiving signed copy.",
            "correct": false,
            "engMeaning": "to the receiving signed copy",
            "ptMeaning": "[Estrutura estranha] Artigo antes do gerúndio.",
            "diffReason": "<strong>Estrutura incorreta:</strong> o artigo 'the' antes do gerúndio quebra a frase. Use <strong>to receiving the signed copy</strong> ou <strong>to the signed copy</strong>."
          },
          {
            "text": "I expect forward to receiving the signed copy.",
            "correct": false,
            "engMeaning": "I expect forward to...",
            "ptMeaning": "[Mistura de verbos] 'expect' + 'forward to'.",
            "diffReason": "<strong>Mistura de verbos:</strong> 'expect' não se combina com 'forward to'. Ou é <strong>expect to receive</strong> ou <strong>look forward to receiving</strong>."
          }
        ],
        "feedback": {
          "anchor": "<strong>Isso mesmo!</strong> <em>I look forward to receiving</em> é o presente simples polido, ideal para cobrar educadamente uma ação em e-mail formal."
        }
      }
    ],
    "9": [
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (2/3): PRESENTE ENTUSIASTA & DINÂMICO",
        "timelineBadge": "PRESENTE ENTUSIASTA (-ING)",
        "timelineText": "Usado em conversas do dia a dia, reuniões informais e mensagens no WhatsApp/Slack para transmitir alto entusiasmo e energia no presente.",
        "chatSender": "💬 Marina (Amiga)",
        "chatMessage": "We got tickets for the concert on Saturday! Are you pumped?",
        "context": "Sua amiga acabou de comprar ingressos para um show no sábado e pergunta se você está animado.",
        "question": "Qual resposta soa empolgada e natural num chat, com a gramática certa?",
        "formula": "ENTUSIASMO ATIVO ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I'm looking forward to seeing them live!",
            "correct": true,
            "engMeaning": "I'm looking forward to seeing...",
            "ptMeaning": "Estou ansioso pra vê-los ao vivo!"
          },
          {
            "text": "I look forward to see them live!",
            "correct": false,
            "engMeaning": "I look forward to see...",
            "ptMeaning": "Tom formal + falta de -ING.",
            "diffReason": "<strong>Tom e regência:</strong> 'I look forward to' é mais formal, e ainda por cima falta o -ING em <strong>seeing</strong>."
          },
          {
            "text": "I'm looking forward to see them live!",
            "correct": false,
            "engMeaning": "I'm looking forward to see...",
            "ptMeaning": "[Erro de Regência] Falta -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> o tom está certo, mas após o 'to' o verbo precisa de -ING: <strong>seeing</strong>."
          },
          {
            "text": "I looking forward to seeing them live!",
            "correct": false,
            "engMeaning": "I looking forward...",
            "ptMeaning": "[Erro Gramatical] Falta o auxiliar 'am'.",
            "diffReason": "<strong>Falta o auxiliar:</strong> a forma contínua exige <strong>I'm</strong> (I am) antes de looking."
          }
        ],
        "feedback": {
          "anchor": "<strong>Isso aí!</strong> <em>I'm looking forward to seeing...</em> soma o calor da forma contínua ao verbo com -ING."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (2/3): PRESENTE ENTUSIASTA & DINÂMICO",
        "timelineBadge": "PRESENTE ENTUSIASTA (-ING)",
        "timelineText": "Usado em conversas do dia a dia, reuniões informais e mensagens no WhatsApp/Slack para transmitir alto entusiasmo e energia no presente.",
        "chatSender": "💬 Diego (Colega de trabalho)",
        "chatMessage": "Pizza and board games after work on Friday. You in?",
        "context": "Um colega convida a equipe para uma noite informal depois do expediente.",
        "question": "Qual resposta soa empolgada e natural num chat, com a gramática certa?",
        "formula": "ENTUSIASMO ATIVO ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I'm looking forward to playing!",
            "correct": true,
            "engMeaning": "I'm looking forward to playing!",
            "ptMeaning": "Mal posso esperar para jogar!"
          },
          {
            "text": "I'm looking forward to play!",
            "correct": false,
            "engMeaning": "I'm looking forward to play...",
            "ptMeaning": "[Erro de Regência] Sem -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> falta o sufixo: depois de 'to' preposição, o correto é <strong>playing</strong>."
          },
          {
            "text": "I'm look forward to playing!",
            "correct": false,
            "engMeaning": "I'm look forward...",
            "ptMeaning": "[Erro Gramatical] 'look' sem -ING.",
            "diffReason": "<strong>Forma do verbo:</strong> com <strong>I'm</strong> o verbo precisa estar no gerúndio: <strong>looking</strong> forward to."
          },
          {
            "text": "I look forward to playing, thank you.",
            "correct": false,
            "engMeaning": "I look forward to playing, thank you.",
            "ptMeaning": "Gramática ok, mas tom formal demais.",
            "diffReason": "<strong>Tom formal:</strong> gramaticalmente certa, mas 'I look forward to... thank you' soa de e-mail. Num convite de amigo, a forma contínua com exclamação é mais calorosa."
          }
        ],
        "feedback": {
          "anchor": "<strong>Exato!</strong> No informal, <em>I'm looking forward to playing</em> transmite empolgação genuína."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (2/3): PRESENTE ENTUSIASTA & DINÂMICO",
        "timelineBadge": "PRESENTE ENTUSIASTA (-ING)",
        "timelineText": "Usado em conversas do dia a dia, reuniões informais e mensagens no WhatsApp/Slack para transmitir alto entusiasmo e energia no presente.",
        "chatSender": "💬 Tia Rosa (Família)",
        "chatMessage": "Your cousins are arriving next week. Excited?",
        "context": "Sua tia pergunta, numa mensagem de família, se você está animado com a visita dos primos.",
        "question": "Qual resposta soa empolgada e natural num chat, com a gramática certa?",
        "formula": "ENTUSIASMO ATIVO ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I'm looking forward to catching up with them!",
            "correct": true,
            "engMeaning": "I'm looking forward to catching up...",
            "ptMeaning": "Estou ansiosa pra colocar o papo em dia com eles!"
          },
          {
            "text": "I'm looking forward to catch up with them!",
            "correct": false,
            "engMeaning": "I'm looking forward to catch up...",
            "ptMeaning": "[Erro de Regência] Falta -ING em catch.",
            "diffReason": "<strong>Erro de Regência:</strong> depois de 'to' use <strong>catching up</strong>, com -ING no verbo principal do phrasal verb."
          },
          {
            "text": "I'm looking forward catching up with them!",
            "correct": false,
            "engMeaning": "I'm looking forward catching...",
            "ptMeaning": "[Erro de Regência] Falta o 'to'.",
            "diffReason": "<strong>Faltou o 'to':</strong> o chunk é <strong>looking forward to</strong>, e o 'to' não pode sumir."
          },
          {
            "text": "I'm looking forward for catching up with them!",
            "correct": false,
            "engMeaning": "looking forward for...",
            "ptMeaning": "[Preposição errada] 'for' no lugar de 'to'.",
            "diffReason": "<strong>Preposição errada:</strong> o português 'ansiosa por' leva ao 'for', mas o inglês fixa <strong>to</strong>."
          }
        ],
        "feedback": {
          "anchor": "<strong>Certo!</strong> <em>I'm looking forward to catching up</em> une o tom afetuoso do contínuo ao -ING obrigatório."
        }
      }
    ],
    "10": [
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (3/3): PASSADO RETROSPECTIVO (EXPECTATIVA CONCLUÍDA)",
        "timelineBadge": "PASSADO RETROSPECTIVO",
        "timelineText": "Usado ao encontrar alguém ou iniciar uma reunião para declarar que você esteve esperando por aquele momento no passado recente.",
        "chatSender": "💬 Recepção da Conferência",
        "chatMessage": "Welcome, Dr. Reyes! Thank you for joining us this morning.",
        "context": "Ao ser recebido no evento onde vai palestrar, você diz: 'Eu esperei muito por este dia durante todo o mês'.",
        "question": "Qual frase mostra que a expectativa já existia antes deste momento?",
        "formula": "EXPECTATIVA PASSADA ➔ I LOOKED FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I looked forward to this day all month.",
            "correct": true,
            "engMeaning": "I looked forward to this day...",
            "ptMeaning": "Eu esperei ansiosamente por este dia o mês inteiro."
          },
          {
            "text": "I look forward to this day all month.",
            "correct": false,
            "engMeaning": "I look forward...",
            "ptMeaning": "Presente para uma expectativa que já passou.",
            "diffReason": "<strong>Tempo errado:</strong> 'all month' descreve uma espera que durou até agora. Isso pede o passado: <strong>looked</strong> forward to."
          },
          {
            "text": "I looking forward to this day all month.",
            "correct": false,
            "engMeaning": "I looking forward...",
            "ptMeaning": "[Erro Gramatical] Sem auxiliar.",
            "diffReason": "<strong>Falta o auxiliar:</strong> 'looking' sozinho não forma tempo verbal. Seria <strong>I was looking</strong> ou simplesmente <strong>I looked</strong>."
          },
          {
            "text": "I did looked forward to this day all month.",
            "correct": false,
            "engMeaning": "I did looked...",
            "ptMeaning": "[Erro Gramatical] 'did' + passado.",
            "diffReason": "<strong>Duplo passado:</strong> depois de 'did' o verbo volta à forma base. Aqui o simples é <strong>looked</strong>, sem 'did'."
          }
        ],
        "feedback": {
          "anchor": "<strong>Perfeito!</strong> <em>I looked forward to...</em> marca expectativa que durou até agora, no passado recente."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (3/3): PASSADO RETROSPECTIVO (EXPECTATIVA CONCLUÍDA)",
        "timelineBadge": "PASSADO RETROSPECTIVO",
        "timelineText": "Usado ao encontrar alguém ou iniciar uma reunião para declarar que você esteve esperando por aquele momento no passado recente.",
        "chatSender": "💬 Sofia (Amiga de longa data)",
        "chatMessage": "Finally! You made it to the wedding!",
        "context": "Você chega ao casamento de uma amiga e diz: 'Eu esperei muito por esse momento, esperando te ver de noiva'.",
        "question": "Qual frase mostra que a expectativa já existia antes deste momento?",
        "formula": "EXPECTATIVA PASSADA ➔ I LOOKED FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I looked forward to seeing you in that dress.",
            "correct": true,
            "engMeaning": "I looked forward to seeing...",
            "ptMeaning": "Eu esperei ansiosamente pra te ver nesse vestido."
          },
          {
            "text": "I look forward to seeing you in that dress.",
            "correct": false,
            "engMeaning": "I look forward...",
            "ptMeaning": "Presente para algo que já esperei.",
            "diffReason": "<strong>Tempo errado:</strong> você já está ali vendo a amiga. A expectativa pertence ao passado: <strong>looked</strong> forward to."
          },
          {
            "text": "I looked forward to see you in that dress.",
            "correct": false,
            "engMeaning": "I looked forward to see...",
            "ptMeaning": "[Erro de Regência] Falta -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> o passado está certo, mas depois de 'to' o verbo precisa de -ING: <strong>seeing</strong>."
          },
          {
            "text": "I looked forward seeing you in that dress.",
            "correct": false,
            "engMeaning": "I looked forward seeing...",
            "ptMeaning": "[Erro de Regência] Falta o 'to'.",
            "diffReason": "<strong>Faltou o 'to':</strong> o chunk <strong>looked forward to</strong> é inseparável da preposição."
          }
        ],
        "feedback": {
          "anchor": "<strong>Isso!</strong> Em <em>I looked forward to seeing...</em>, o passado indica que a espera já terminou e o momento chegou."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "⏳ FASE 6 (3/3): PASSADO RETROSPECTIVO (EXPECTATIVA CONCLUÍDA)",
        "timelineBadge": "PASSADO RETROSPECTIVO",
        "timelineText": "Usado ao encontrar alguém ou iniciar uma reunião para declarar que você esteve esperando por aquele momento no passado recente.",
        "chatSender": "💬 Professor Lima (primeira aula)",
        "chatMessage": "Good morning, everyone! Welcome to Advanced Statistics.",
        "context": "No primeiro dia de aula, você diz ao professor que passou as férias esperando ansiosamente por essa matéria.",
        "question": "Qual frase mostra que a expectativa já existia antes deste momento?",
        "formula": "EXPECTATIVA PASSADA ➔ I LOOKED FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I looked forward to taking your class during the break.",
            "correct": true,
            "engMeaning": "I looked forward to taking...",
            "ptMeaning": "Eu esperei ansioso para fazer sua aula durante as férias."
          },
          {
            "text": "I look forward to taking your class during the break.",
            "correct": false,
            "engMeaning": "I look forward...",
            "ptMeaning": "Presente para algo de antes.",
            "diffReason": "<strong>Tempo errado:</strong> 'during the break' é um período já encerrado, então o verbo deve estar no passado: <strong>looked</strong>."
          },
          {
            "text": "I looked forward to take your class during the break.",
            "correct": false,
            "engMeaning": "I looked forward to take...",
            "ptMeaning": "[Erro de Regência] Falta -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> 'to' é preposição, e o verbo exige <strong>taking</strong>."
          },
          {
            "text": "I have looked forward to taking your class during the break.",
            "correct": false,
            "engMeaning": "I have looked forward...",
            "ptMeaning": "Present perfect incompatível com período encerrado.",
            "diffReason": "<strong>Tempo composto inadequado:</strong> 'during the break' é um período terminado, o que pede passado simples e não o present perfect."
          }
        ],
        "feedback": {
          "anchor": "<strong>Correto!</strong> O passado simples <em>looked forward to</em> + <strong>taking</strong> fecha a ideia: a expectativa existiu antes e a aula chegou."
        }
      }
    ],
    "11": [
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "🌐 FASE 7 (1/2): MODELO MENTAL - VIDA REAL VS. TRADUÇÃO LITERAL",
        "timelineBadge": "PENSAMENTO PT-BR ➔ REAÇÃO ENG",
        "timelineText": "No Brasil dizemos 'Não vejo a hora de...'. Em inglês, traduzir isso ao pé da letra é um erro comum.",
        "context": "Você quer dizer a uma colega em inglês: 'Não vejo a hora de te encontrar!'.",
        "question": "Qual é a tradução NATIVA do modelo mental da frase?",
        "formula": "'NÃO VEJO A HORA' ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I'm looking forward to meeting you!",
            "correct": true,
            "engMeaning": "I'm looking forward to meeting...",
            "ptMeaning": "Não vejo a hora de te encontrar!"
          },
          {
            "text": "I don't see the hour of meeting you!",
            "correct": false,
            "engMeaning": "Literal: 'não vejo a hora'.",
            "ptMeaning": "[Tradução Literal] Palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL:</strong> 'don't see the hour' não tem sentido em inglês. A ideia de impaciência feliz é dita com <strong>looking forward to</strong>."
          },
          {
            "text": "I can't see the time to meet you!",
            "correct": false,
            "engMeaning": "Literal attempt with 'time'.",
            "ptMeaning": "[Tradução Literal] 'Time' no lugar de 'hora'.",
            "diffReason": "<strong>TRADUÇÃO LITERAL:</strong> 'can't see the time' lembra alguém que não consegue ver o relógio. Nenhum nativo entende como empolgação."
          },
          {
            "text": "I'm looking forward to meet you!",
            "correct": false,
            "engMeaning": "I'm looking forward to meet...",
            "ptMeaning": "[Erro de Regência] Falta -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> a expressão certa, mas 'to' é preposição, então: <strong>meeting</strong>."
          }
        ],
        "feedback": {
          "anchor": "🎯 <strong>Certo!</strong> Você trocou a tradução literal por <em>I'm looking forward to meeting...</em>, o equivalente nativo de 'não vejo a hora'.",
          "usageDetail": "Sempre que pensar em 'não vejo a hora de + verbo', pense em <strong>looking forward to + verbo-ING</strong>."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "🌐 FASE 7 (1/2): MODELO MENTAL - VIDA REAL VS. TRADUÇÃO LITERAL",
        "timelineBadge": "PENSAMENTO PT-BR ➔ REAÇÃO ENG",
        "timelineText": "No Brasil dizemos 'Não vejo a hora de...'. Em inglês, traduzir isso ao pé da letra é um erro comum.",
        "context": "Você acabou de passar no vestibular e quer dizer a um amigo gringo: 'Não vejo a hora de começar a faculdade!'.",
        "question": "Qual é a tradução NATIVA do modelo mental da frase?",
        "formula": "'NÃO VEJO A HORA' ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I'm looking forward to starting college!",
            "correct": true,
            "engMeaning": "I'm looking forward to starting...",
            "ptMeaning": "Não vejo a hora de começar a faculdade!"
          },
          {
            "text": "I don't see the hour to start college!",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Tradução Literal] 'Não vejo a hora'.",
            "diffReason": "<strong>TRADUÇÃO LITERAL:</strong> 'see the hour' não é expressão do inglês. O amigo ficaria sem entender a empolgação."
          },
          {
            "text": "I'm not seeing the moment to start college!",
            "correct": false,
            "engMeaning": "Literal attempt with 'moment'.",
            "ptMeaning": "[Tradução Literal] Troca 'hora' por 'moment'.",
            "diffReason": "<strong>TRADUÇÃO LITERAL:</strong> 'not seeing the moment' soa como falta de oportunidade. Muda totalmente o sentido."
          },
          {
            "text": "I'm looking forward start college!",
            "correct": false,
            "engMeaning": "looking forward start...",
            "ptMeaning": "[Erro de Regência] Falta 'to' e -ING.",
            "diffReason": "<strong>Chunk incompleto:</strong> faltam o <strong>to</strong> e o -ING: <strong>looking forward to starting</strong>."
          }
        ],
        "feedback": {
          "anchor": "🎯 <strong>Muito bem!</strong> Você usou <em>I'm looking forward to starting...</em>, o modelo mental nativo.",
          "usageDetail": "'Não vejo a hora' nunca vira 'don't see the hour'. A equivalência natural é <strong>looking forward to</strong>."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "🌐 FASE 7 (1/2): MODELO MENTAL - VIDA REAL VS. TRADUÇÃO LITERAL",
        "timelineBadge": "PENSAMENTO PT-BR ➔ REAÇÃO ENG",
        "timelineText": "No Brasil dizemos 'Não vejo a hora de...'. Em inglês, traduzir isso ao pé da letra é um erro comum.",
        "context": "Você está contando a um colega estrangeiro: 'Não vejo a hora de provar a comida da sua mãe!'.",
        "question": "Qual é a tradução NATIVA do modelo mental da frase?",
        "formula": "'NÃO VEJO A HORA' ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
        "options": [
          {
            "text": "I'm looking forward to trying your mom's cooking!",
            "correct": true,
            "engMeaning": "I'm looking forward to trying...",
            "ptMeaning": "Não vejo a hora de provar a comida da sua mãe!"
          },
          {
            "text": "I don't see the hour to taste your mom's food!",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Tradução Literal] 'Não vejo a hora' palavra por palavra.",
            "diffReason": "<strong>TRADUÇÃO LITERAL:</strong> o inglês não usa 'see the hour' para dizer que está ansioso. A estrutura nativa é <strong>looking forward to + -ING</strong>."
          },
          {
            "text": "I'm seeing the time to try your mom's cooking!",
            "correct": false,
            "engMeaning": "Literal attempt.",
            "ptMeaning": "[Tradução Literal] Gerúndio de 'ver'.",
            "diffReason": "<strong>TRADUÇÃO LITERAL:</strong> 'seeing the time' sugere que você está olhando o relógio. Não transmite expectativa."
          },
          {
            "text": "I'm looking forward to try your mom's cooking!",
            "correct": false,
            "engMeaning": "I'm looking forward to try...",
            "ptMeaning": "[Erro de Regência] Falta -ING.",
            "diffReason": "<strong>Erro de Regência:</strong> o 'to' é preposição, então o verbo precisa de -ING: <strong>trying</strong>."
          }
        ],
        "feedback": {
          "anchor": "🎯 <strong>Excelente!</strong> <em>I'm looking forward to trying...</em> é como um nativo diria 'não vejo a hora'.",
          "usageDetail": "Traduza a emoção, não as palavras: 'não vejo a hora' é <strong>looking forward to + -ING</strong>."
        }
      }
    ],
    "12": [
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "🌐 FASE 7 (2/2): MODELO MENTAL - 'ESTOU ANSIOSO' (POSITIVO VS. NEGATIVO)",
        "timelineBadge": "DIFERENÇA CULTURAL DE ANSIEDADE",
        "timelineText": "Em português, 'Estou ansioso' pode ser algo muito bom. Em inglês, 'I am anxious' geralmente significa patologia, pânico ou preocupação.",
        "context": "Numa conversa casual, você quer dizer que está 'ansiosa (no bom sentido)' pelo show da sua banda favorita no sábado.",
        "question": "Qual frase expressa essa ansiedade positiva sem transmitir pânico ou estresse mental?",
        "formula": "ANSIEDADE POSITIVA ➔ I'M LOOKING FORWARD TO (NUNCA 'I AM ANXIOUS')",
        "options": [
          {
            "text": "I'm looking forward to the concert on Saturday!",
            "correct": true,
            "engMeaning": "I'm looking forward to the concert!",
            "ptMeaning": "Estou ansiosa / animadíssima para o show de sábado!"
          },
          {
            "text": "I'm anxious about the concert on Saturday.",
            "correct": false,
            "engMeaning": "I'm anxious about...",
            "ptMeaning": "Transmite preocupação ou medo.",
            "diffReason": "<strong>ALERTA DE SENTIDO:</strong> 'anxious about' indica que o show te deixa nervosa ou preocupada, o oposto da empolgação."
          },
          {
            "text": "I feel anxiety for the concert on Saturday.",
            "correct": false,
            "engMeaning": "I feel anxiety...",
            "ptMeaning": "Soa como condição de saúde.",
            "diffReason": "<strong>INCORRETO:</strong> 'feel anxiety' soa clínico, como um sintoma. Não é o jeito de expressar animação."
          },
          {
            "text": "I'm nervous with the concert on Saturday.",
            "correct": false,
            "engMeaning": "I'm nervous with...",
            "ptMeaning": "Preocupação + preposição errada.",
            "diffReason": "<strong>SENTIDO E REGÊNCIA:</strong> 'nervous' é tensão, não animação, e a preposição 'with' não se aplica aqui."
          }
        ],
        "feedback": {
          "anchor": "<strong>Distinção cultural certa!</strong> <em>I'm looking forward to the concert</em> deixa claro que a expectativa é boa.",
          "usageDetail": "Em inglês, reserve \"anxious\" para preocupação ou estresse real. Para coisas boas, use <strong>looking forward to</strong>."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "🌐 FASE 7 (2/2): MODELO MENTAL - 'ESTOU ANSIOSO' (POSITIVO VS. NEGATIVO)",
        "timelineBadge": "DIFERENÇA CULTURAL DE ANSIEDADE",
        "timelineText": "Em português, 'Estou ansioso' pode ser algo muito bom. Em inglês, 'I am anxious' geralmente significa patologia, pânico ou preocupação.",
        "context": "Você quer contar a um colega que está 'ansioso (no bom sentido)' para sua viagem de lua de mel.",
        "question": "Qual frase expressa essa ansiedade positiva sem transmitir pânico ou estresse mental?",
        "formula": "ANSIEDADE POSITIVA ➔ I'M LOOKING FORWARD TO (NUNCA 'I AM ANXIOUS')",
        "options": [
          {
            "text": "I'm looking forward to our honeymoon in Italy!",
            "correct": true,
            "engMeaning": "I'm looking forward to our honeymoon...",
            "ptMeaning": "Estou ansioso pela nossa lua de mel na Itália!"
          },
          {
            "text": "I'm anxious about our honeymoon in Italy.",
            "correct": false,
            "engMeaning": "I'm anxious about...",
            "ptMeaning": "Transmite medo ou apreensão.",
            "diffReason": "<strong>ALERTA DE SENTIDO:</strong> 'anxious about' faz parecer que você teme a viagem, não que você a deseja."
          },
          {
            "text": "I have anxiety about our honeymoon in Italy.",
            "correct": false,
            "engMeaning": "I have anxiety...",
            "ptMeaning": "Condição de saúde mental.",
            "diffReason": "<strong>INCORRETO:</strong> 'I have anxiety' é declaração clínica. O colega vai se preocupar com você."
          },
          {
            "text": "I'm stressed for our honeymoon in Italy.",
            "correct": false,
            "engMeaning": "I'm stressed for...",
            "ptMeaning": "Estresse, o contrário de animação.",
            "diffReason": "<strong>SENTIDO ERRADO:</strong> 'stressed' é sobrecarga e tensão. Ninguém entende como entusiasmo."
          }
        ],
        "feedback": {
          "anchor": "<strong>Excelente!</strong> <em>I'm looking forward to our honeymoon</em> comunica anseio positivo, sem lado médico.",
          "usageDetail": "Em inglês, reserve \"anxious\" para preocupação ou estresse real. Para coisas boas, use <strong>looking forward to</strong>."
        }
      },
      {
        "type": "choice",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "tag": "🌐 FASE 7 (2/2): MODELO MENTAL - 'ESTOU ANSIOSO' (POSITIVO VS. NEGATIVO)",
        "timelineBadge": "DIFERENÇA CULTURAL DE ANSIEDADE",
        "timelineText": "Em português, 'Estou ansioso' pode ser algo muito bom. Em inglês, 'I am anxious' geralmente significa patologia, pânico ou preocupação.",
        "context": "Seu chefe pergunta como você se sente sobre assumir o novo projeto e você quer dizer que está 'ansioso (no bom sentido)'.",
        "question": "Qual frase expressa essa ansiedade positiva sem transmitir pânico ou estresse mental?",
        "formula": "ANSIEDADE POSITIVA ➔ I'M LOOKING FORWARD TO (NUNCA 'I AM ANXIOUS')",
        "options": [
          {
            "text": "I'm looking forward to leading the new project.",
            "correct": true,
            "engMeaning": "I'm looking forward to leading...",
            "ptMeaning": "Estou ansioso para liderar o novo projeto."
          },
          {
            "text": "I'm anxious to the new project.",
            "correct": false,
            "engMeaning": "I'm anxious to...",
            "ptMeaning": "Preposição errada e tom duvidoso.",
            "diffReason": "<strong>ALERTA DE SENTIDO:</strong> 'anxious' sugere preocupação, e a preposição 'to' ainda soma um erro de regência."
          },
          {
            "text": "I'm worried for leading the new project.",
            "correct": false,
            "engMeaning": "I'm worried for...",
            "ptMeaning": "Preocupação explícita.",
            "diffReason": "<strong>SENTIDO ERRADO:</strong> 'worried' diz que você tem medo. O chefe entenderia que você não quer o projeto."
          },
          {
            "text": "I'm in anxiety about the new project.",
            "correct": false,
            "engMeaning": "I'm in anxiety...",
            "ptMeaning": "Soa como crise de ansiedade.",
            "diffReason": "<strong>INCORRETO:</strong> 'in anxiety' soa dramático e clínico. Num ambiente profissional, passa mensagem de pânico."
          }
        ],
        "feedback": {
          "anchor": "<strong>Ótima escolha!</strong> Com <em>I'm looking forward to leading</em>, o chefe entende que você está motivado.",
          "usageDetail": "Em inglês, reserve \"anxious\" para preocupação ou estresse real. Para coisas boas, use <strong>looking forward to</strong>."
        }
      }
    ],
    "13": [
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (1/3): REAÇÃO A MENSAGEM INFORMAL (EMPOLGAÇÃO)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "MINI-JOGO: SINTONIA DE RESPOSTA PT-BR",
        "timelineText": "Sua colega de intercâmbio mandou um áudio-texto empolgado sobre o show. Responda em PT-BR na mesma vibração.",
        "chatSender": "💬 Megan (Amiga de Intercâmbio)",
        "chatMessage": "OMG, I'm so looking forward to the concert on Friday! I can't wait!",
        "context": "A Megan mal consegue conter a ansiedade pelo show de sexta. Você quer responder em português com a mesma energia.",
        "question": "Qual resposta em PT-BR acompanha a empolgação dela com naturalidade?",
        "formula": "MENSAGEM EM ENG (ALTA EMPOLGAÇÃO) ➔ RESPOSTA PT-BR (SINTONIA NATURAL)",
        "options": [
          {
            "text": "Aaah, eu também! Já tô contando os dias, vai ser incrível!",
            "correct": true,
            "engMeaning": "Me too! I'm counting down the days, it'll be amazing!",
            "ptMeaning": "Resposta animada, com gíria leve e energia igual à da amiga."
          },
          {
            "text": "Eu olho para frente para o show de sexta-feira.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Calque de 'look forward'.",
            "diffReason": "<strong>ROBÓTICO:</strong> 'Olhar para frente' em português é literal (olhar na direção da frente), não significa estar ansioso por algo. Falta emoção e naturalidade."
          },
          {
            "text": "Agradeço o convite e confirmo minha presença no evento.",
            "correct": false,
            "engMeaning": "Overly formal.",
            "ptMeaning": "[Tom Inadequado] Parece e-mail corporativo.",
            "diffReason": "<strong>DISSONÂNCIA DE TOM:</strong> A Megan escreveu 'OMG' e 'can't wait'; responder em tom burocrático esfria a conversa entre amigas."
          }
        ],
        "feedback": {
          "anchor": "🔥 <strong>NA MESMA VIBRAÇÃO!</strong> 'I'm so looking forward to' pede resposta com energia e gírias leves, nunca tradução palavra por palavra."
        }
      },
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (1/3): REAÇÃO A MENSAGEM INFORMAL (EMPOLGAÇÃO)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "MINI-JOGO: SINTONIA DE RESPOSTA PT-BR",
        "timelineText": "Seu colega de trabalho gringo está animado com as férias. Responda em PT-BR com o mesmo astral.",
        "chatSender": "💬 Tyler (Colega Americano)",
        "chatMessage": "Dude, I'm really looking forward to my vacation next week. I need a break!",
        "context": "O Tyler está exausto e contando as horas para as férias. O clima é de papo descontraído entre colegas.",
        "question": "Qual resposta em português combina com o clima descontraído e empolgado dele?",
        "formula": "MENSAGEM EM ENG (ALTA EMPOLGAÇÃO) ➔ RESPOSTA PT-BR (SINTONIA NATURAL)",
        "options": [
          {
            "text": "Cara, você merece! Tá na hora mesmo, aproveita bastante!",
            "correct": true,
            "engMeaning": "Dude, you deserve it! About time, enjoy it a lot!",
            "ptMeaning": "Resposta calorosa, informal e solidária."
          },
          {
            "text": "Eu estou olhando para frente para as suas férias.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Calque sem sentido.",
            "diffReason": "<strong>TRADUÇÃO LITERAL:</strong> O Tyler não pediu que você olhasse nada; 'looking forward to' aqui é <em>estar ansioso/empolgado</em>, não direção do olhar."
          },
          {
            "text": "Informo que suas férias foram devidamente registradas no sistema.",
            "correct": false,
            "engMeaning": "Misread intent.",
            "ptMeaning": "[Interpretação Errada] Tratou papo de amigo como assunto de RH.",
            "diffReason": "<strong>ERRO DE INTERPRETAÇÃO:</strong> Ele estava desabafando com empolgação, não pedindo confirmação administrativa."
          }
        ],
        "feedback": {
          "anchor": "🔥 <strong>SINTONIA PERFEITA!</strong> Você entendeu que a frase expressa expectativa feliz e respondeu como um colega de verdade responderia."
        }
      },
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (1/3): REAÇÃO A MENSAGEM INFORMAL (EMPOLGAÇÃO)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "MINI-JOGO: SINTONIA DE RESPOSTA PT-BR",
        "timelineText": "Uma amiga de outro país escreveu sobre a festa de aniversário dela. Responda em PT-BR na mesma energia.",
        "chatSender": "💬 Chloe (Amiga Inglesa)",
        "chatMessage": "I'm so looking forward to my birthday party tonight! Please come early!",
        "context": "A Chloe vai fazer festa hoje e pediu que você chegue cedo. O clima é de pura animação entre amigas.",
        "question": "Qual resposta em PT-BR espelha a animação e confirma que você vai?",
        "formula": "MENSAGEM EM ENG (ALTA EMPOLGAÇÃO) ➔ RESPOSTA PT-BR (SINTONIA NATURAL)",
        "options": [
          {
            "text": "Eba! Pode deixar, chego cedinho! Tô ansiosa pra essa festa também!",
            "correct": true,
            "engMeaning": "Yay! Sure, I'll be early! I'm excited for this party too!",
            "ptMeaning": "Resposta animada que confirma presença e devolve a empolgação."
          },
          {
            "text": "Eu também olho para frente para a sua festa.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Calque.",
            "diffReason": "<strong>ROBÓTICO:</strong> 'Olho para frente para a sua festa' não faz sentido em português; o natural é 'tô ansiosa' ou 'mal posso esperar'."
          },
          {
            "text": "Informo que, infelizmente, talvez eu não consiga comparecer.",
            "correct": false,
            "engMeaning": "Wrong intent.",
            "ptMeaning": "[Interpretação Errada] Responde de forma fria e negativa.",
            "diffReason": "<strong>SINTONIA QUEBRADA:</strong> Ela demonstrou alegria e fez um pedido simpático; uma resposta evasiva e fria destoa totalmente do tom da mensagem."
          }
        ],
        "feedback": {
          "anchor": "🔥 <strong>FESTA GARANTIDA!</strong> Você captou a empolgação do 'so looking forward to' e respondeu com calor humano em português."
        }
      }
    ],
    "14": [
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (2/3): REAÇÃO A MENSAGEM POLIDA / INTERMEDIÁRIA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "MINI-JOGO: SINTONIA DE RESPOSTA PT-BR",
        "timelineText": "Uma vizinha estrangeira escreveu de forma gentil sobre o jantar do condomínio. Dê uma resposta com a cortesia certa.",
        "chatSender": "💬 Mrs. Parker (Vizinha)",
        "chatMessage": "Good afternoon! We look forward to having you at the neighbourhood dinner on Sunday.",
        "context": "A Sra. Parker organizou um jantar com os vizinhos e enviou um convite educado. Você responde em PT-BR.",
        "question": "Qual resposta em português mantém a cortesia na medida certa?",
        "formula": "MENSAGEM EM ENG (CORDIAL/POLIDA) ➔ RESPOSTA PT-BR (CORDIALIDADE EQUILIBRADA)",
        "options": [
          {
            "text": "Boa tarde! Muito obrigado pelo convite, será um prazer participar no domingo.",
            "correct": true,
            "engMeaning": "Good afternoon! Thank you for the invitation, it will be a pleasure to join on Sunday.",
            "ptMeaning": "Educada, calorosa e adequada a uma vizinha."
          },
          {
            "text": "Nós olhamos para a frente para ter você no jantar.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Inversão do sentido da frase.",
            "diffReason": "<strong>ROBÓTICO:</strong> Além de ser calque, você inverteu quem convida: quem 'aguarda' é a Sra. Parker, não você."
          },
          {
            "text": "E aí, tia, beleza? Fechou, tô nessa!",
            "correct": false,
            "engMeaning": "Very informal slang.",
            "ptMeaning": "[Gíria Excessiva] Informal demais.",
            "diffReason": "<strong>TOM DESALINHADO:</strong> A mensagem foi gentil e formal ('Good afternoon'); chamar de 'tia' com gírias pesadas pode soar desrespeitoso a quem você mal conhece."
          }
        ],
        "feedback": {
          "anchor": "✨ <strong>CORTESIA NA MEDIDA!</strong> 'We look forward to having you' é um convite polido; a resposta ideal agradece e confirma com educação."
        }
      },
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (2/3): REAÇÃO A MENSAGEM POLIDA / INTERMEDIÁRIA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "MINI-JOGO: SINTONIA DE RESPOSTA PT-BR",
        "timelineText": "O professor do curso de idiomas avisou sobre a aula especial. Escolha a resposta com o grau certo de educação.",
        "chatSender": "💬 Mr. Collins (Professor)",
        "chatMessage": "Hello everyone! I look forward to seeing you all in the special class on Thursday.",
        "context": "O professor mandou um aviso simpático para a turma toda. Você responde em PT-BR de forma respeitosa, sem exagerar.",
        "question": "Qual resposta em PT-BR retribui o tom do professor de forma equilibrada?",
        "formula": "MENSAGEM EM ENG (CORDIAL/POLIDA) ➔ RESPOSTA PT-BR (CORDIALIDADE EQUILIBRADA)",
        "options": [
          {
            "text": "Olá, professor! Obrigado pelo aviso, também estou animado para a aula de quinta.",
            "correct": true,
            "engMeaning": "Hello, teacher! Thanks for the notice, I'm also excited for Thursday's class.",
            "ptMeaning": "Respeitosa e simpática, sem ficar rígida."
          },
          {
            "text": "Eu olho para frente para ver todos vocês na classe.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Calque.",
            "diffReason": "<strong>CALQUE:</strong> 'Olhar para frente' não expressa ansiedade positiva em português e, além disso, você trocou o sujeito da frase."
          },
          {
            "text": "Beleza, prof! Tamo junto, mano!",
            "correct": false,
            "engMeaning": "Very informal slang.",
            "ptMeaning": "[Gíria Excessiva] Informal demais para o professor.",
            "diffReason": "<strong>REGISTRO BAIXO:</strong> Gírias como 'mano' funcionam entre amigos; com um professor, o ideal é manter cortesia."
          }
        ],
        "feedback": {
          "anchor": "✨ <strong>EQUILÍBRIO IMPECÁVEL!</strong> Você respondeu com respeito e entusiasmo na medida certa."
        }
      },
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (2/3): REAÇÃO A MENSAGEM POLIDA / INTERMEDIÁRIA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "MINI-JOGO: SINTONIA DE RESPOSTA PT-BR",
        "timelineText": "A coordenadora do clube de leitura enviou um lembrete educado. Escolha a resposta em PT-BR com a cortesia ideal.",
        "chatSender": "💬 Helen (Coordenadora do Clube de Leitura)",
        "chatMessage": "Hi all! We look forward to discussing the book with you on Saturday morning.",
        "context": "Helen lembrou o grupo da reunião de sábado com um tom gentil e organizado.",
        "question": "Qual opção em português responde com naturalidade e boa convivência?",
        "formula": "MENSAGEM EM ENG (CORDIAL/POLIDA) ➔ RESPOSTA PT-BR (CORDIALIDADE EQUILIBRADA)",
        "options": [
          {
            "text": "Oi, Helen! Combinado, já terminei o livro e estou ansiosa para a conversa no sábado.",
            "correct": true,
            "engMeaning": "Hi, Helen! Deal, I've finished the book and I'm excited for the chat on Saturday.",
            "ptMeaning": "Cordial, natural e ainda traz informação útil."
          },
          {
            "text": "Nós olhamos para a frente para discutir o livro.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Tradução ao pé da letra.",
            "diffReason": "<strong>ROBÓTICO:</strong> A estrutura inglesa não funciona palavra por palavra; em português se diz 'estamos ansiosos para' ou 'mal posso esperar'."
          },
          {
            "text": "Ok.",
            "correct": false,
            "engMeaning": "Too curt.",
            "ptMeaning": "[Seco Demais] Resposta fria.",
            "diffReason": "<strong>TOM SECO:</strong> A mensagem foi calorosa e convidativa; um 'Ok' seco parece desinteresse e quebra a cordialidade do grupo."
          }
        ],
        "feedback": {
          "anchor": "✨ <strong>CORDIALIDADE EQUILIBRADA!</strong> Você percebeu o tom gentil da mensagem e devolveu educação com entusiasmo moderado."
        }
      }
    ],
    "15": [
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (3/3): O DESAFIO DA REAÇÃO RÁPIDA (DECODIFICADOR MENTAL)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "DESAFIO FINAL DA FASE 8",
        "timelineText": "Ajuste fino de interpretação cultural: descubra o que a pessoa REALMENTE quis dizer e escolha o melhor retorno em PT-BR.",
        "chatSender": "💬 Daniel (Gerente do Projeto)",
        "chatMessage": "We look forward to receiving your report by Friday.",
        "context": "Daniel, gerente do projeto, mandou um recado cordial sobre o relatório. Por trás da gentileza, há um prazo.",
        "question": "Qual é a reação mais adequada em português, entendendo que a mensagem é um pedido educado com prazo?",
        "formula": "INTENÇÃO DE AGUARDO CORDIAL ➔ REAÇÃO NATURAL PT-BR",
        "options": [
          {
            "text": "Pode deixar, Daniel! Entrego o relatório até sexta sem falta.",
            "correct": true,
            "engMeaning": "Sure, Daniel! I'll deliver the report by Friday for sure.",
            "ptMeaning": "Confirma o prazo de forma clara e profissional."
          },
          {
            "text": "Nós olhamos para a frente para receber seu relatório.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Calque e inversão de papéis.",
            "diffReason": "<strong>INCORRETO:</strong> Além de calque, você trocou quem recebe: quem vai receber é o Daniel, não você."
          },
          {
            "text": "Que bom que você está ansioso! Eu também estou, vou esperar sentado.",
            "correct": false,
            "engMeaning": "Misinterpretation of intent.",
            "ptMeaning": "[Interpretação Errada] Entendeu que é só um comentário de emoção.",
            "diffReason": "<strong>ERRO DE INTERPRETAÇÃO:</strong> 'We look forward to receiving' é pedido educado com prazo; ele espera algo de você, não está apenas compartilhando animação."
          }
        ],
        "feedback": {
          "anchor": "🏆 <strong>DECODIFICADO!</strong> 'We look forward to receiving' é uma cobrança educada: você confirmou o prazo e mostrou comprometimento."
        }
      },
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (3/3): O DESAFIO DA REAÇÃO RÁPIDA (DECODIFICADOR MENTAL)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "DESAFIO FINAL DA FASE 8",
        "timelineText": "Ajuste fino de interpretação cultural: descubra o que a pessoa REALMENTE quis dizer e escolha o melhor retorno em PT-BR.",
        "chatSender": "💬 Nina (Organizadora da Festa)",
        "chatMessage": "We look forward to hearing your ideas for the party menu!",
        "context": "Nina está planejando uma festa e pediu sugestões de cardápio de modo animado e amigável.",
        "question": "Qual é a melhor reação em português, entendendo que ela convida você a contribuir?",
        "formula": "INTENÇÃO DE AGUARDO CORDIAL ➔ REAÇÃO NATURAL PT-BR",
        "options": [
          {
            "text": "Opa, tenho várias ideias! Já já te mando uma lista com as melhores.",
            "correct": true,
            "engMeaning": "Oh, I have lots of ideas! I'll send you a list soon.",
            "ptMeaning": "Entra no convite, mostra proatividade e usa tom amigável."
          },
          {
            "text": "Nós olhamos para a frente para escutar suas ideias.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Calque.",
            "diffReason": "<strong>INCORRETO:</strong> Tradução palavra por palavra que não existe em português e ainda inverte quem fala e quem ouve."
          },
          {
            "text": "Que susto, achei que você estava brava comigo.",
            "correct": false,
            "engMeaning": "Misinterpretation of intent.",
            "ptMeaning": "[Interpretação Errada] Viu ameaça onde há convite.",
            "diffReason": "<strong>ERRO DE INTERPRETAÇÃO:</strong> A frase tem tom positivo; interpretá-la como bronca ignora o ponto de exclamação e a empolgação da Nina."
          }
        ],
        "feedback": {
          "anchor": "🏆 <strong>CONEXÃO MENTAL CONCLUÍDA!</strong> Você entendeu que 'look forward to hearing' é um convite animado para participar."
        }
      },
      {
        "type": "choice",
        "tag": "🇧🇷 FASE 8 (3/3): O DESAFIO DA REAÇÃO RÁPIDA (DECODIFICADOR MENTAL)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": true,
        "isResponseBuilder": false,
        "timelineBadge": "DESAFIO FINAL DA FASE 8",
        "timelineText": "Ajuste fino de interpretação cultural: descubra o que a pessoa REALMENTE quis dizer e escolha o melhor retorno em PT-BR.",
        "chatSender": "💬 Prof. Walsh (Orientador)",
        "chatMessage": "I look forward to reading your final draft next week.",
        "context": "O orientador do seu trabalho mandou um recado curto sobre o rascunho final.",
        "question": "Qual reação em PT-BR demonstra que você entendeu o prazo e o tom do recado?",
        "formula": "INTENÇÃO DE AGUARDO CORDIAL ➔ REAÇÃO NATURAL PT-BR",
        "options": [
          {
            "text": "Obrigado, professor! Vou revisar com cuidado e envio o rascunho final na semana que vem.",
            "correct": true,
            "engMeaning": "Thank you, professor! I'll review it carefully and send the final draft next week.",
            "ptMeaning": "Confirma o prazo com respeito."
          },
          {
            "text": "Eu olho para frente para ler seu rascunho final.",
            "correct": false,
            "engMeaning": "Literal translation.",
            "ptMeaning": "[Português Robótico] Calque e troca de sujeito.",
            "diffReason": "<strong>CALQUE:</strong> Quem vai ler é o professor, e a estrutura 'olhar para frente' não funciona em português."
          },
          {
            "text": "Fico com medo, o senhor deve estar bravo.",
            "correct": false,
            "engMeaning": "Misinterpretation of intent.",
            "ptMeaning": "[Interpretação Errada] Confundiu expectativa com bronca.",
            "diffReason": "<strong>ERRO DE INTERPRETAÇÃO:</strong> 'I look forward to' é neutro-positivo e polido; não há bronca nem ameaça, apenas expectativa pelo trabalho."
          }
        ],
        "feedback": {
          "anchor": "🏆 <strong>DECODIFICADO!</strong> Você leu o recado como expectativa educada e respondeu com compromisso."
        }
      }
    ],
    "16": [
      {
        "type": "choice",
        "tag": "🚀 FASE 9 (1/2): MODO FAST DECODING - EMAIL DE ENTREVISTA",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "events@grandhotel.com",
        "emailSubject": "Conference Registration",
        "emailBody": "Dear Events Team,<br>Thank you for confirming my registration for the annual conference.<br><br><span class=\"email-blank\">[ Selecione a resposta profissional instantânea ]</span><br><br>Sincerely,<br>Marcus Hale",
        "context": "Você precisa fechar o e-mail de confirmação de inscrição com entusiasmo profissional.",
        "question": "Qual opção fecha o e-mail com gramática perfeita e tom corporativo?",
        "formula": "I LOOK FORWARD TO ATTENDING / TAKING PART",
        "options": [
          {
            "text": "I look forward to attending the conference in June.",
            "correct": true,
            "engMeaning": "I look forward to attending...",
            "ptMeaning": "Fico no aguardo de participar da conferência em junho."
          },
          {
            "text": "I look forward to attend the conference in June.",
            "correct": false,
            "engMeaning": "I look forward to attend...",
            "ptMeaning": "[Erro Gramatical] Faltou -ING.",
            "diffReason": "<strong>Erro Gramatical:</strong> Depois de 'look forward to', o 'to' é preposição, então 'attend' precisa virar <strong>attending</strong>."
          },
          {
            "text": "I am looking forward the conference in June.",
            "correct": false,
            "engMeaning": "I am looking forward the...",
            "ptMeaning": "[Erro de Regência] Faltou a preposição 'to'.",
            "diffReason": "<strong>Erro de Regência:</strong> O phrasal é 'look forward <strong>to</strong>'. Sem 'to', a frase fica incompleta e não é inglês natural."
          }
        ],
        "feedback": {
          "anchor": "🎯 <strong>PRECISÃO!</strong> 'I look forward to attending' é fórmula padrão de fechamento de e-mail profissional.",
          "usageDetail": "Fórmula: look forward to + verbo-ING."
        }
      },
      {
        "type": "choice",
        "tag": "🚀 FASE 9 (1/2): MODO FAST DECODING - EMAIL DE ENTREVISTA",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "j.rivera@supplyco.com",
        "emailSubject": "Contract Review",
        "emailBody": "Dear Ms. Rivera,<br>I have attached the revised contract for your review.<br><br><span class=\"email-blank\">[ Selecione a resposta profissional instantânea ]</span><br><br>Best regards,<br>Paul Whitmore",
        "context": "Você enviou um contrato revisado a uma parceira e quer encerrar o e-mail pedindo retorno de maneira educada.",
        "question": "Qual frase encerra o e-mail com formalidade e gramática corretas?",
        "formula": "I LOOK FORWARD TO HEARING / RECEIVING",
        "options": [
          {
            "text": "I look forward to hearing your thoughts on the contract.",
            "correct": true,
            "engMeaning": "I look forward to hearing...",
            "ptMeaning": "Aguardo seu retorno sobre o contrato."
          },
          {
            "text": "I look forward to hear your thoughts on the contract.",
            "correct": false,
            "engMeaning": "I look forward to hear...",
            "ptMeaning": "[Erro Gramatical] Faltou -ING.",
            "diffReason": "<strong>Erro Gramatical:</strong> 'to' é preposição, logo o verbo seguinte exige <strong>-ING</strong>: 'hearing'."
          },
          {
            "text": "I am waiting for hearing your thoughts on the contract.",
            "correct": false,
            "engMeaning": "I am waiting for hearing...",
            "ptMeaning": "[Mistura de Estruturas] 'wait for' + hearing.",
            "diffReason": "<strong>Estrutura Errada:</strong> 'Wait for' seguido de verbo-ING não é natural e perde o tom cordial; o chunk fixo é <strong>look forward to hearing</strong>."
          }
        ],
        "feedback": {
          "anchor": "🎯 <strong>EXCELENTE!</strong> 'I look forward to hearing' é o fecho clássico para pedir resposta com educação.",
          "usageDetail": "Fórmula: look forward to + verbo-ING."
        }
      },
      {
        "type": "choice",
        "tag": "🚀 FASE 9 (1/2): MODO FAST DECODING - EMAIL DE ENTREVISTA",
        "showBreakdown": false,
        "showEmailMockup": true,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "emailTo": "admissions@westbridge.edu",
        "emailSubject": "Open Day Visit",
        "emailBody": "Dear Admissions Office,<br>I would like to confirm my visit to the campus next Wednesday.<br><br><span class=\"email-blank\">[ Selecione a resposta profissional instantânea ]</span><br><br>Yours faithfully,<br>Ana Souza",
        "context": "Você é estudante estrangeira confirmando uma visita ao campus e quer terminar o e-mail com cordialidade.",
        "question": "Qual opção demonstra expectativa de forma correta e formal?",
        "formula": "I LOOK FORWARD TO VISITING / MEETING",
        "options": [
          {
            "text": "I look forward to visiting your campus on Wednesday.",
            "correct": true,
            "engMeaning": "I look forward to visiting...",
            "ptMeaning": "Aguardo com expectativa visitar o campus na quarta."
          },
          {
            "text": "I look forward to visit your campus on Wednesday.",
            "correct": false,
            "engMeaning": "I look forward to visit...",
            "ptMeaning": "[Erro Gramatical] Faltou -ING.",
            "diffReason": "<strong>Erro Gramatical:</strong> Após a preposição 'to', use <strong>visiting</strong>, não o infinitivo 'visit'."
          },
          {
            "text": "I'm anxious to visit forward your campus on Wednesday.",
            "correct": false,
            "engMeaning": "I'm anxious to visit forward...",
            "ptMeaning": "[Tradução Literal/Palavras trocadas] Misturou anxious e forward.",
            "diffReason": "<strong>Frase Montada Errada:</strong> 'Anxious' e 'forward' não se combinam assim; além disso 'anxious' em inglês tem conotação de preocupação."
          }
        ],
        "feedback": {
          "anchor": "🎯 <strong>PERFEITO!</strong> 'I look forward to visiting' une formalidade e gramática corretas.",
          "usageDetail": "Fórmula: look forward to + verbo-ING."
        }
      }
    ],
    "17": [
      {
        "type": "choice",
        "tag": "🚀 FASE 9 (2/2): MODO FAST DECODING - MENSAGEM DE FIM DE SEMANA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "💬 Jake (Amigo)",
        "chatMessage": "Hey! Movie night at my place on Friday. Are you in?",
        "context": "O Jake te chamou para uma noite de filmes na casa dele. Você quer aceitar com animação.",
        "question": "Qual resposta em inglês mostra empolgação informal com precisão nativa?",
        "formula": "INFORMAL EMPOLGADO ➔ I'M LOOKING FORWARD TO IT!",
        "options": [
          {
            "text": "Definitely! I'm really looking forward to it!",
            "correct": true,
            "engMeaning": "I'm really looking forward to it!",
            "ptMeaning": "Com certeza! Estou muito empolgado para essa noite!"
          },
          {
            "text": "Definitely! I really look forward it!",
            "correct": false,
            "engMeaning": "I really look forward it!",
            "ptMeaning": "[Erro de Regência] Faltou 'to'.",
            "diffReason": "<strong>Incorreto:</strong> Falta a preposição <strong>to</strong> depois de 'forward'; é 'look forward <strong>to</strong> it'."
          },
          {
            "text": "Definitely! I'm really looking forward to be there!",
            "correct": false,
            "engMeaning": "I'm looking forward to be...",
            "ptMeaning": "[Erro de Verbo] Faltou -ING.",
            "diffReason": "<strong>Incorreto:</strong> Depois de 'to' preposição, use <strong>being</strong>, não 'be'."
          }
        ],
        "feedback": {
          "anchor": "🔥 <strong>PERFEITO!</strong> 'I'm looking forward to it' é natural, informal e funciona com pronome (it) ou verbo-ING."
        }
      },
      {
        "type": "choice",
        "tag": "🚀 FASE 9 (2/2): MODO FAST DECODING - MENSAGEM DE FIM DE SEMANA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "💬 Sophie (Colega de Curso)",
        "chatMessage": "Are you excited about the field trip tomorrow?",
        "context": "A Sophie perguntou se você está animado com o passeio da turma amanhã.",
        "question": "Qual resposta em inglês expressa empolgação de forma natural?",
        "formula": "INFORMAL EMPOLGADO ➔ I'M LOOKING FORWARD TO IT!",
        "options": [
          {
            "text": "Totally! I'm looking forward to seeing the museum!",
            "correct": true,
            "engMeaning": "I'm looking forward to seeing...",
            "ptMeaning": "Total! Mal posso esperar para ver o museu!"
          },
          {
            "text": "Totally! I looking forward to seeing the museum!",
            "correct": false,
            "engMeaning": "I looking forward...",
            "ptMeaning": "[Erro de Auxiliar] Faltou o 'am'.",
            "diffReason": "<strong>Incorreto:</strong> Com o gerúndio 'looking' você precisa do verbo to be: <strong>I'm</strong> looking."
          },
          {
            "text": "Totally! I'm looking forward to see the museum!",
            "correct": false,
            "engMeaning": "I'm looking forward to see...",
            "ptMeaning": "[Erro de Verbo] Faltou -ING.",
            "diffReason": "<strong>Incorreto:</strong> 'to' aqui é preposição; o verbo seguinte precisa de <strong>-ING</strong> (seeing)."
          }
        ],
        "feedback": {
          "anchor": "🔥 <strong>BOA!</strong> Auxiliar 'am' + looking + forward to + verbo-ING, no tom descontraído."
        }
      },
      {
        "type": "choice",
        "tag": "🚀 FASE 9 (2/2): MODO FAST DECODING - MENSAGEM DE FIM DE SEMANA",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": true,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "chatSender": "💬 Ben (Amigo)",
        "chatMessage": "So... the football game is tonight. You coming?",
        "context": "O Ben chamou você para assistir ao jogo à noite e está esperando sua animação.",
        "question": "Qual resposta em inglês soa empolgada e natural?",
        "formula": "INFORMAL EMPOLGADO ➔ I'M LOOKING FORWARD TO IT!",
        "options": [
          {
            "text": "Of course! I'm so looking forward to watching it with you guys!",
            "correct": true,
            "engMeaning": "I'm so looking forward to watching...",
            "ptMeaning": "Claro! Mal posso esperar para assistir com vocês!"
          },
          {
            "text": "Of course! I'm so looking forward for watching it with you guys!",
            "correct": false,
            "engMeaning": "looking forward for...",
            "ptMeaning": "[Erro de Preposição] 'for' no lugar de 'to'.",
            "diffReason": "<strong>Incorreto:</strong> A preposição obrigatória é <strong>to</strong>, não 'for'. 'Look forward for' não existe nesse sentido."
          },
          {
            "text": "Of course! I'm so looking forward to watched it with you guys!",
            "correct": false,
            "engMeaning": "looking forward to watched...",
            "ptMeaning": "[Erro de Forma Verbal] Passado no lugar de -ING.",
            "diffReason": "<strong>Incorreto:</strong> Depois de 'to' preposição vem a forma <strong>-ING</strong> (watching), nunca o passado 'watched'."
          }
        ],
        "feedback": {
          "anchor": "🔥 <strong>ISSO AÍ!</strong> Informal e correto: 'I'm so looking forward to + verbo-ING'."
        }
      }
    ],
    "18": [
      {
        "type": "matching",
        "tag": "🏆 FASE 10: MATCHING ENGINE DE DOMÍNIO COMPLETO (10 PARES)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Para concluir seu treinamento, associe cada expressão em inglês (à esquerda) à sua tradução e intenção correta em português (à direita). Clique em um item da esquerda e depois na sua correspondência à direita.",
        "question": "Faça a ligação das 10 combinações:",
        "formula": "DOMÍNIO COMPLETO: LOOK FORWARD TO (10/10 CONEXÕES)",
        "pairs": [
          {
            "id": 1,
            "eng": "1. I'm looking forward to seeing the new exhibit.",
            "pt": "Estou ansioso para ver a nova exposição."
          },
          {
            "id": 2,
            "eng": "2. We look forward to welcoming you to our home.",
            "pt": "Ficamos felizes em receber vocês em nossa casa."
          },
          {
            "id": 3,
            "eng": "3. She is looking forward to graduating next spring.",
            "pt": "Ela mal pode esperar para se formar na primavera."
          },
          {
            "id": 4,
            "eng": "4. They looked forward to the final match for months.",
            "pt": "Eles esperaram a final do campeonato por meses, empolgados."
          },
          {
            "id": 5,
            "eng": "5. Are you looking forward to meeting my family?",
            "pt": "Você está animado para conhecer minha família?"
          },
          {
            "id": 6,
            "eng": "6. I look forward to your reply.",
            "pt": "Aguardo a sua resposta."
          },
          {
            "id": 7,
            "eng": "7. He isn't looking forward to the long flight.",
            "pt": "Ele não está nada animado com o voo longo."
          },
          {
            "id": 8,
            "eng": "8. We're really looking forward to cooking dinner together.",
            "pt": "Estamos muito empolgados para preparar o jantar juntos."
          },
          {
            "id": 9,
            "eng": "9. Look forward to hearing the good news!",
            "pt": "Fico no aguardo das boas notícias!"
          },
          {
            "id": 10,
            "eng": "10. My kids are looking forward to the summer camp.",
            "pt": "Meus filhos mal veem a hora de ir para o acampamento de verão."
          }
        ],
        "feedback": {
          "anchor": "🏆 <strong>JORNADA CONCLUÍDA!</strong> Você ligou os 10 pares e provou que domina o uso de look forward to + -ING em vários contextos."
        }
      },
      {
        "type": "matching",
        "tag": "🏆 FASE 10: MATCHING ENGINE DE DOMÍNIO COMPLETO (10 PARES)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Para concluir seu treinamento, associe cada expressão em inglês (à esquerda) à sua tradução e intenção correta em português (à direita). Clique em um item da esquerda e depois na sua correspondência à direita.",
        "question": "Faça a ligação das 10 combinações:",
        "formula": "DOMÍNIO COMPLETO: LOOK FORWARD TO (10/10 CONEXÕES)",
        "pairs": [
          {
            "id": 1,
            "eng": "1. I'm looking forward to starting my internship.",
            "pt": "Estou animado para começar o estágio."
          },
          {
            "id": 2,
            "eng": "2. We look forward to seeing you at the ceremony.",
            "pt": "Aguardamos sua presença na cerimônia."
          },
          {
            "id": 3,
            "eng": "3. She looks forward to her weekly yoga class.",
            "pt": "Ela espera com prazer sua aula semanal de ioga."
          },
          {
            "id": 4,
            "eng": "4. They are looking forward to buying their first car.",
            "pt": "Eles estão ansiosos para comprar o primeiro carro."
          },
          {
            "id": 5,
            "eng": "5. I looked forward to the call all morning.",
            "pt": "Passei a manhã toda esperando a ligação, ansioso."
          },
          {
            "id": 6,
            "eng": "6. Are you looking forward to the long weekend?",
            "pt": "Você está empolgado para o feriadão?"
          },
          {
            "id": 7,
            "eng": "7. He wasn't looking forward to giving the speech.",
            "pt": "Ele não estava nada animado para fazer o discurso."
          },
          {
            "id": 8,
            "eng": "8. We look forward to discussing the details with you.",
            "pt": "Esperamos conversar sobre os detalhes com você."
          },
          {
            "id": 9,
            "eng": "9. I'm really looking forward to trying the local food.",
            "pt": "Mal posso esperar para experimentar a comida local."
          },
          {
            "id": 10,
            "eng": "10. Looking forward to catching up with you soon!",
            "pt": "Mal posso esperar para colocar o papo em dia com você!"
          }
        ],
        "feedback": {
          "anchor": "🏆 <strong>DOMÍNIO COMPLETO!</strong> Todas as 10 conexões feitas: você reconhece a estrutura em diferentes tempos, pessoas e registros."
        }
      },
      {
        "type": "matching",
        "tag": "🏆 FASE 10: MATCHING ENGINE DE DOMÍNIO COMPLETO (10 PARES)",
        "showBreakdown": false,
        "showEmailMockup": false,
        "showChat": false,
        "showThoughtBubble": false,
        "showTimeline": false,
        "isResponseBuilder": false,
        "context": "Para concluir seu treinamento, associe cada expressão em inglês (à esquerda) à sua tradução e intenção correta em português (à direita). Clique em um item da esquerda e depois na sua correspondência à direita.",
        "question": "Faça a ligação das 10 combinações:",
        "formula": "DOMÍNIO COMPLETO: LOOK FORWARD TO (10/10 CONEXÕES)",
        "pairs": [
          {
            "id": 1,
            "eng": "1. I'm looking forward to learning how to surf.",
            "pt": "Estou empolgado para aprender a surfar."
          },
          {
            "id": 2,
            "eng": "2. We look forward to working with your team.",
            "pt": "Esperamos trabalhar com a sua equipe."
          },
          {
            "id": 3,
            "eng": "3. She's looking forward to reading the new novel.",
            "pt": "Ela está ansiosa para ler o novo romance."
          },
          {
            "id": 4,
            "eng": "4. They look forward to the holidays every year.",
            "pt": "Eles esperam ansiosamente pelas festas de fim de ano."
          },
          {
            "id": 5,
            "eng": "5. I was looking forward to resting after the exam.",
            "pt": "Eu estava ansioso para descansar depois da prova."
          },
          {
            "id": 6,
            "eng": "6. Is he looking forward to becoming a dad?",
            "pt": "Ele está animado para virar pai?"
          },
          {
            "id": 7,
            "eng": "7. We weren't looking forward to waiting in line.",
            "pt": "Não estávamos nada animados para ficar na fila."
          },
          {
            "id": 8,
            "eng": "8. I look forward to receiving your invoice.",
            "pt": "Fico no aguardo do recebimento da sua fatura."
          },
          {
            "id": 9,
            "eng": "9. My sister is looking forward to the wedding.",
            "pt": "Minha irmã está contando os dias para o casamento."
          },
          {
            "id": 10,
            "eng": "10. Can't wait? I'm looking forward to it too!",
            "pt": "Não vê a hora? Eu também estou ansioso por isso!"
          }
        ],
        "feedback": {
          "anchor": "🏆 <strong>MISSÃO CUMPRIDA!</strong> Você domina a expressão do informal ao formal, do presente ao passado."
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
