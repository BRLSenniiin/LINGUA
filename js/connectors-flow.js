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
          phases: [
{
            type: 'choice',
            tag: "👁️ FASE 1: RECONHECIMENTO EMOCIONAL",
            imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
            showBreakdown: false,
            showEmailMockup: false,
            showChat: false,
            showThoughtBubble: false,
            showTimeline: false,
            isResponseBuilder: false,
            context: "Às vezes, quando aguardamos um resultado iminente, o coração palpita mais forte e o corpo entra em alerta positivo. Não é medo, mas a expectativa eletrizante do que está por vir.",
            question: "Qual estado mental traduz com precisão essa expectativa misturada com ansiedade positiva?",
            formula: "ANXIOUSLY / ANXIOUS (Expectativa Eletrizante)",
            options: [
                { 
                    text: "Anxiously (Ansioso / Com expectativa)", 
                    correct: true,
                    engMeaning: "To wait anxiously for an upcoming opportunity.",
                    ptMeaning: "Esperar com ansiedade positiva e forte expectativa por algo desejado."
                },
                { 
                    text: "Angry (Irritado / Raiva)", 
                    correct: false,
                    engMeaning: "Angry implies hostility.",
                    ptMeaning: "Expressa raiva ou irritação, o que bloqueia o foco no futuro.",
                    diffReason: "<strong>Diferença Chave:</strong> 'Angry' é raiva. 'Anxiously' projeta sua energia para frente, aguardando um evento futuro."
                },
                { 
                    text: "Confused (Confuso / Indeciso)", 
                    correct: false,
                    engMeaning: "Confused implies lack of understanding.",
                    ptMeaning: "Falta de clareza mental sobre o presente.",
                    diffReason: "<strong>Diferença Chave:</strong> 'Confused' é dúvida. 'Anxiously' é o corpo em prontidão total aguardando o futuro."
                },
                {
                    text: "Bored (Entediado / Desinteressado)",
                    correct: false,
                    engMeaning: "Bored implies lack of interest.",
                    ptMeaning: "Sensação de tédio ou desinteresse completo.",
                    diffReason: "<strong>Diferença Chave:</strong> 'Bored' indica falta de interesse, o oposto absoluto da energia de expectativa."
                }
            ],
            feedback: {
                anchor: 'Perfeita percepção! <strong>"To wait anxiously" means to await something with eager anticipation</strong>. Descreve o estado de prontidão eletrizante em direção ao futuro.'
            }
        },
{
            type: 'blocks',
            tag: "🧱 FASE 2: MONTAGEM DA EXPRESSÃO DE EXPECTATIVA",
            showBreakdown: true,
            showEmailMockup: false,
            showChat: false,
            showThoughtBubble: false,
            showTimeline: false,
            isResponseBuilder: false,
            context: "Em inglês, transformamos essa energia na estrutura 'Look forward to' — olhar para a frente em direção ao futuro positivo.",
            question: "Utilizando os 3 pilares conceituais exibidos acima, monte os blocos na ordem exata:",
            targetBlocks: ["Look", "forward", "to"],
            availableBlocks: ["forward", "Look", "backward", "to", "for", "out", "at"],
            formula: "LOOK (Olhar) + FORWARD (Em frente) + TO (Para)",
            feedback: {
                anchor: 'Excelente! Você conectou a intenção visual à estrutura real: <strong>LOOK FORWARD TO</strong>.'
            }
        },
{
                type: 'choice',
                tag: "✉️ FASE 3 (1/3): PROPOSTA EM GRUPO (COLETIVO VS PESSOAL)",
                showBreakdown: false,
                showEmailMockup: true,
                showChat: false,
                showThoughtBubble: false,
                showTimeline: false,
                isResponseBuilder: false,
                emailTo: "team@globalcommunity.com",
                emailSubject: "Upcoming Collaborative Project",
                emailBody: "Hi everyone,<br>We have reviewed all the ideas for our upcoming group project.<br><br><span class=\"email-blank\">[ Escolha a melhor declaração ]</span><br><br>Best,<br>Project Team",
                context: "Você está combinando um projeto em grupo em nome de toda a sua equipe para alinhar os próximos passos.",
                question: "Qual opção alinha perfeitamente a representação de grupo (We) e a regência correta (to + -ing)?",
                formula: "WE LOOK FORWARD TO + VERBO(-ING)",
                options: [
                    {
                        text: "We look forward to finalizing the project.",
                        correct: true,
                        engMeaning: "We look forward to finalizing...",
                        ptMeaning: "Aguardamos / Ficamos no aguardo de finalizar o projeto. (Grupo + regência correta)"
                    },
                    {
                        text: "I look forward to finalizing the project.",
                        correct: false,
                        engMeaning: "I look forward to finalizing...",
                        ptMeaning: "Uso do pronome singular 'I' em mensagem do grupo.",
                        diffReason: "<strong>SUBÓTIMO:</strong> Usar 'I' em mensagens de equipe individualiza algo do grupo. O tom natural de equipe é usar <strong>'We'</strong>."
                    },
                    {
                        text: "We look forward to finalize the project.",
                        correct: false,
                        engMeaning: "We look forward to finalize...",
                        ptMeaning: "[Erro de Regência] Infinitivo 'finalize' sem -ING.",
                        diffReason: "<strong>INCORRETO:</strong> Erro de regência. A preposição 'to' nesta estrutura exige obrigatoriamente o verbo no gerúndio: <strong>finalizing</strong>."
                    },
                    {
                        text: "We look forward for finalizing the project.",
                        correct: false,
                        engMeaning: "We look forward for finalizing...",
                        ptMeaning: "[Erro de Preposição] Troca de TO por FOR.",
                        diffReason: "<strong>INCORRETO:</strong> A regência fixa da expressão é <strong>LOOK FORWARD TO</strong>, e nunca 'for'."
                    }
                ],
                feedback: {
                    anchor: '<strong>CORRETO:</strong> Uso preciso do pronome <em>"We"</em> para falar pelo grupo combinado com a regência perfeita (to + -ing).'
                }
            },
            {
                type: 'choice',
                tag: "✉️ FASE 3 (2/3): RECORRÊNCIA E TERCEIRA PESSOA (CARLOS)",
                showBreakdown: false,
                showEmailMockup: true,
                showChat: false,
                showThoughtBubble: false,
                showTimeline: false,
                isResponseBuilder: false,
                emailTo: "manager@company.com",
                emailSubject: "New Team Member Update",
                emailBody: "Dear Manager,<br>Carlos is eager to begin working with us on Monday.<br><br><span class=\"email-blank\">[ Escolha a frase com flexão gramatical correta ]</span><br><br>Regards,<br>HR Team",
                context: "Você está reportando a expectativa de um colega (Carlos - 3ª pessoa do singular) ao seu gerente.",
                question: "Qual frase aplica a flexão de 3ª pessoa do singular (He/Carlos) de forma 100% precisa?",
                formula: "CARLOS (HE) LOOKS FORWARD TO + VERBO(-ING)",
                options: [
                    {
                        text: "Carlos looks forward to meeting the team.",
                        correct: true,
                        engMeaning: "Carlos looks forward to meeting...",
                        ptMeaning: "Carlos está com expectativa encontrar a equipe. (Flexão correta do 's' + meeting)"
                    },
                    {
                        text: "Carlos look forward to meeting the team.",
                        correct: false,
                        engMeaning: "Carlos look forward to...",
                        ptMeaning: "[Erro Gramatical] Omite o '-s' na 3ª pessoa do singular.",
                        diffReason: "<strong>INCORRETO:</strong> Com 3ª pessoa do singular (He/She/Carlos), a terminação '-s' é inegociável: o correto é <strong>looks forward to...</strong>."
                    },
                    {
                        text: "Carlos looks forward to meet the team.",
                        correct: false,
                        engMeaning: "Carlos looks forward to meet...",
                        ptMeaning: "[Erro de Verbo] Usa o infinitivo 'meet' sem -ING.",
                        diffReason: "<strong>INCORRETO:</strong> A estrutura exige <strong>looks forward to meeting</strong>."
                    },
                    {
                        text: "Carlos is seeing the hour to meet the team.",
                        correct: false,
                        engMeaning: "Carlos is seeing the hour...",
                        ptMeaning: "[Tradução Literal] Erro de 'não vê a hora'.",
                        diffReason: "<strong>INCORRETO:</strong> Não existe 'seeing the hour' em inglês."
                    }
                ],
                feedback: {
                    anchor: '<strong>CORRETO:</strong> Flexão de 3ª pessoa mantida (<em>"looks"</em>) e regência verbal correta com o gerúndio (<em>"meeting"</em>).',
                    usageDetail: 'Manter a concordância no singular (He/She/It + <strong>looks</strong>) garante a correção gramatical em qualquer frase.'
                }
            },
            {
                type: 'choice',
                tag: "✉️ FASE 3 (3/3): METAS PESSOAIS & MENTORIA (1:1 COM MENTOR)",
                showBreakdown: false,
                showEmailMockup: true,
                showChat: false,
                showThoughtBubble: false,
                showTimeline: false,
                isResponseBuilder: false,
                emailTo: "mentor@community.org",
                emailSubject: "Mentorship Session Preparation",
                emailBody: "Hi Mentor,<br>I have prepared my questions for our 1:1 session tomorrow.<br><br><span class=\"email-blank\">[ Escolha a frase individual correta ]</span><br><br>Best,<br>Student",
                context: "Você está escrevendo para seu mentor individual para confirmar a reunião sobre suas metas pessoais.",
                question: "Qual opção transmite seu entusiasmo pessoal de forma direta e gramaticalmente impecável?",
                formula: "I LOOK FORWARD TO + VERBO(-ING)",
                options: [
                    {
                        text: "I look forward to discussing my goals.",
                        correct: true,
                        engMeaning: "I look forward to discussing my goals.",
                        ptMeaning: "Estou no aguardo / ansioso para discutir minhas metas."
                    },
                    {
                        text: "We look forward to discussing my goals.",
                        correct: false,
                        engMeaning: "We look forward to discussing...",
                        ptMeaning: "[Conflito de Pronome] Uso de 'We' em reunião individual.",
                        diffReason: "<strong>INCORRETO:</strong> Em uma conversa individual (1:1) sobre suas metas, use o pronome <strong>I</strong>."
                    },
                    {
                        text: "I look forward to discuss my goals.",
                        correct: false,
                        engMeaning: "I look forward to discuss...",
                        ptMeaning: "[Erro de Regência] Infinitivo 'discuss' sem -ING.",
                        diffReason: "<strong>INCORRETO:</strong> Falha de regência. A estrutura exige o gerúndio: <strong>discussing</strong>."
                    },
                    {
                        text: "I look forward for discussing my goals.",
                        correct: false,
                        engMeaning: "I look forward for...",
                        ptMeaning: "[Erro de Preposição] Troca de TO por FOR.",
                        diffReason: "<strong>INCORRETO:</strong> A preposição correta é sempre <strong>TO</strong>."
                    }
                ],
                feedback: {
                    anchor: '<strong>CORRETO:</strong> Uso preciso da 1ª pessoa do singular (<em>"I"</em>) para transmitir seu interesse direto e pessoal sobre suas metas.',
                    usageDetail: 'Usar <strong>I</strong> em conversas individuais deixa sua intenção clara e direta.'
                }
            },
{
            type: 'choice',
            tag: "⚡ FASE 4: RESPONSE BUILDER (REAÇÃO EM TEMPO REAL)",
            showBreakdown: false,
            showEmailMockup: false,
            showChat: true,
            showThoughtBubble: false,
            showTimeline: false,
            isResponseBuilder: true,
            chatSender: "💬 recruiter@techcorp.com",
            chatMessage: "Hi! We've scheduled your interview for tomorrow at 10 AM.",
            context: "O recrutador enviou o horário da entrevista. Você precisa responder em menos de 5 segundos para demonstrar prontidão profissional.",
            question: "Clique no botão abaixo para liberar as opções e selecione a resposta correta em menos de 5 segundos!",
            formula: "I LOOK FORWARD TO + MEETING / SPEAKING",
            options: [
                {
                    text: "I look forward to speaking with you tomorrow.",
                    correct: true,
                    engMeaning: "I look forward to speaking...",
                    ptMeaning: "Fico no aguardo de falar com você amanhã."
                },
                {
                    text: "I look forward to speak with you tomorrow.",
                    correct: false,
                    engMeaning: "I look forward to speak...",
                    ptMeaning: "Faltou -ING no verbo speak.",
                    diffReason: "<strong>Erro de Velocidade e Regência:</strong> Lembre-se: 'to' + verbo com <strong>-ING</strong>!"
                },
                {
                    text: "I'm looking forward to speak with you.",
                    correct: false,
                    engMeaning: "I'm looking forward to speak...",
                    ptMeaning: "Faltou -ING no verbo speak.",
                    diffReason: "<strong>Incompleto:</strong> Faltou aplicar o gerúndio (speaking)."
                }
            ],
            feedback: {
                anchor: '⚡ <strong>EXCELENTE VELOCIDADE DE REAÇÃO!</strong> Resposta pronta e automática sem hesitação.',
                usageDetail: 'Sob pressão de tempo, automatizar <em>"look forward to + -ING"</em> evita erros comuns de hesitação em e-mails e chats corporativos.'
            }
        },
{
                type: 'choice',
                tag: "🔄 FASE 5 (1/2): BLOCO DE EQUIVALÊNCIA PT-BR (CORDIALIDADE)",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: true,
                showThoughtBubble: false,
                showTimeline: false,
                isResponseBuilder: false,
                chatSender: "💬 Sarah (Amiga / Colega)",
                chatMessage: "I look forward to receiving your photos from the festival!",
                context: "Ao encerrar uma troca de mensagens com um amigo ou conhecido, usamos 'Look forward to' para manter um tom acolhedor e atencioso.",
                question: "Qual bloco de equivalência em português expressa a intenção dessa frase?",
                formula: "LOOK FORWARD TO RECEIVING ➔ BLOCO DE AGUARDO ATENCIOSO",
                options: [
                    {
                        text: "• Fico no aguardo de\n• Em expectativa para\n• Com vontade de ver",
                        correct: true,
                        engMeaning: "Look forward to receiving",
                        ptMeaning: "Bloco A: Aguardo simpático, amigável e cortês."
                    },
                    {
                        text: "• Fico feliz de\n• Agradável saber que\n• Sensacional pensar isso",
                        correct: false,
                        engMeaning: "Glad / Satisfied with feedback",
                        ptMeaning: "Bloco B: Reação de satisfação a um fato atual.",
                        diffReason: "<strong>Diferença de Uso:</strong> 'Fico feliz' expressa reação a algo já ocorrido. 'Look forward to' aponta para um evento que ainda vai acontecer."
                    },
                    {
                        text: "• Estou precisando urgente de\n• Mande logo as\n• Não esqueça de trazer",
                        correct: false,
                        engMeaning: "Urgent demand / Order",
                        ptMeaning: "Bloco C: Cobrança ou ordem direta.",
                        diffReason: "<strong>Diferença de Tom:</strong> 'Look forward to' é uma expressão de acolhimento e cortesia, não uma cobrança nem uma ordem."
                    }
                ],
                feedback: {
                    anchor: '<strong>Perfeita assimilação de tom!</strong> Entender blocos de intenção em vez de traduzir palavra por palavra é o segredo do inglês fluente e natural.',
                    usageDetail: 'O bloco "Fico no aguardo / Na expectativa de..." se encaixa perfeitamente no sentimento de cordialidade e conexão do idioma.'
                }
            },
            {
                type: 'choice',
                tag: "🔄 FASE 5 (2/2): DISSOCIAÇÃO DE TRADUÇÃO ROBÓTICA",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: false,
                showThoughtBubble: true,
                thoughtText: "We look forward to collaborating on this new project.",
                showTimeline: false,
                isResponseBuilder: false,
                context: "Um parceiro de negócios envia esta mensagem de encerramento em um e-mail de alinhamento.",
                question: "Qual tradução em português traduz a INTENÇÃO PROFISSIONAL sem soar robótica?",
                formula: "LOOK FORWARD TO COLLABORATING ➔ INTENÇÃO PROFISSIONAL",
                options: [
                    {
                        text: "Ficamos no aguardo de colaborar neste novo projeto.",
                        correct: true,
                        engMeaning: "We look forward to collaborating...",
                        ptMeaning: "Tradução natural e profissional em PT-BR."
                    },
                    {
                        text: "Nós olhamos para a frente para colaborar neste projeto.",
                        correct: false,
                        engMeaning: "Literal translation.",
                        ptMeaning: "Tradução palavra por palavra robótica.",
                        diffReason: "<strong>TRADUÇÃO LITERAL ROBÓTICA:</strong> 'Olhar para a frente' não faz sentido em português. A intenção é 'ficar no aguardo com entusiasmo'."
                    },
                    {
                        text: "Nós estamos olhando adiante para a colaboração.",
                        correct: false,
                        engMeaning: "Overly literal.",
                        ptMeaning: "Construção artificial.",
                        diffReason: "<strong>Construção Artificial:</strong> Ninguém usa 'olhando adiante' no ambiente corporativo no Brasil."
                    }
                ],
                feedback: {
                    anchor: '<strong>Excelente!</strong> Você descartou a tradução palavra por palavra e capturou a intenção profissional real.'
                }
            },
{
                type: 'choice',
                tag: "⏳ FASE 6 (1/3): PRESENTE POLIDO & CORPORATIVO",
                showBreakdown: false,
                showEmailMockup: true,
                showChat: false,
                showThoughtBubble: false,
                showTimeline: true,
                timelineBadge: "PRESENTE POLIDO",
                timelineText: "Usado em e-mails formais, propostas e correspondências de negócios para demonstrar profissionalismo e sobriedade.",
                isResponseBuilder: false,
                emailTo: "client@company.com",
                emailSubject: "Proposal Review & Next Steps",
                emailBody: "Dear Mr. Davis,<br>Thank you for submitting the updated project budget.<br><br><span class=\"email-blank\">[ Insira o encerramento profissional correto ]</span><br><br>Sincerely,<br>Ana Silva",
                context: "Você precisa encerrar um e-mail formal em inglês correspondente ao nosso profissional 'Fico no aguardo de analisar sua proposta'.",
                question: "Qual opção aciona a ponte cognitiva perfeita entre o PT-BR profissional e o inglês fluente?",
                formula: "FORMAL PT-BR ('Fico no aguardo de analisar') ➔ ENG ('I look forward to reviewing')",
                options: [
                    {
                        text: "I look forward to reviewing your proposal.",
                        correct: true,
                        engMeaning: "I look forward to reviewing your proposal.",
                        ptMeaning: "Fico no aguardo / Aguardo com expectativa a análise da sua proposta."
                    },
                    {
                        text: "I stay in the waiting to review your proposal.",
                        correct: false,
                        engMeaning: "I stay in the waiting...",
                        ptMeaning: "[Tradução Literal] Calque direto de 'fico no aguardo'.",
                        diffReason: "<strong>Falso Amigo Gramatical:</strong> 'Stay in the waiting' é uma tradução literal malfeita. O padrão corporativo universal é <strong>I look forward to reviewing...</strong>"
                    },
                    {
                        text: "I look forward to review your proposal.",
                        correct: false,
                        engMeaning: "I look forward to review...",
                        ptMeaning: "[Erro de Regência] Infinitivo 'review' sem -ING.",
                        diffReason: "<strong>Erro de Regência:</strong> Faltou o sufixo -ING após a preposição 'to' (reviewing)."
                    }
                ],
                feedback: {
                    anchor: '<strong>Perfeito!</strong> Você utilizou a forma presente simples polida <em>"I look forward to..."</em>, padrão ouro no mundo corporativo.'
                }
            },
            {
                type: 'choice',
                tag: "⏳ FASE 6 (2/3): PRESENTE ENTUSIASTA & DINÂMICO",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: true,
                showThoughtBubble: false,
                showTimeline: true,
                timelineBadge: "PRESENTE ENTUSIASTA (-ING)",
                timelineText: "Usado em conversas do dia a dia, reuniões informais e mensagens no WhatsApp/Slack para transmitir alto entusiasmo e energia no presente.",
                isResponseBuilder: false,
                chatSender: "💬 Lucas (Amigo / Colega)",
                chatMessage: "Hey! Are you excited about the team building activity this weekend?",
                context: "Você está respondendo a um colega sobre um evento divertido que vai acontecer no fim de semana.",
                question: "Qual opção expressa entusiasmo ativo e energia no momento presente?",
                formula: "ENTUSIASMO ATIVO ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
                options: [
                    {
                        text: "I'm looking forward to joining the activity!",
                        correct: true,
                        engMeaning: "I'm looking forward to joining...",
                        ptMeaning: "Estou super ansioso / empolgado para participar da atividade!"
                    },
                    {
                        text: "I look forward to join the activity.",
                        correct: false,
                        engMeaning: "I look forward to join...",
                        ptMeaning: "Tom mais formal + erro de regência (join sem -ING).",
                        diffReason: "<strong>Inadequado ao tom:</strong> Para demonstrar entusiasmo pessoal num chat, a forma contínua <strong>I'm looking forward to...</strong> é muito mais natural."
                    },
                    {
                        text: "I'm looking forward to join the activity.",
                        correct: false,
                        engMeaning: "I'm looking forward to join...",
                        ptMeaning: "[Erro de Regência] Faltou -ING no verbo.",
                        diffReason: "<strong>Incorreto:</strong> Mesmo no tom informal, a regra gramatical exige <strong>joining</strong>."
                    }
                ],
                feedback: {
                    anchor: '<strong>Exatamente!</strong> <em>"I\'m looking forward to..."</em> (com gerúndio na expressão e no verbo) traz o dinamismo e calor humano perfeitos.'
                }
            },
            {
                type: 'choice',
                tag: "⏳ FASE 6 (3/3): PASSADO RETROSPECTIVO (EXPECTATIVA CONCLUÍDA)",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: true,
                showThoughtBubble: false,
                showTimeline: true,
                timelineBadge: "PASSADO RETROSPECTIVO",
                timelineText: "Usado ao encontrar alguém ou iniciar uma reunião para declarar que você esteve esperando por aquele momento no passado recente.",
                isResponseBuilder: false,
                chatSender: "💬 Reunião presencial iniciando...",
                chatMessage: "Welcome! So glad you made it to our annual workshop today.",
                context: "Ao cumprimentar o palestrante na chegada, você quer dizer: 'Eu estava esperando muito por esta palestra toda esta semana'.",
                question: "Qual estrutura projeta corretamente essa expectativa mantida no passado recente?",
                formula: "EXPECTATIVA PASSADA ➔ I LOOKED FORWARD TO + VERBO(-ING)",
                options: [
                    {
                        text: "I looked forward to attending this workshop all week.",
                        correct: true,
                        engMeaning: "I looked forward to attending...",
                        ptMeaning: "Eu fiquei na expectativa / ansioso para participar deste workshop a semana toda."
                    },
                    {
                        text: "I look forward to attending this workshop all week.",
                        correct: false,
                        engMeaning: "I look forward...",
                        ptMeaning: "Uso do presente para ação que durou a semana passada.",
                        diffReason: "<strong>Incorreto:</strong> Se você refere-se à expectativa mantida durante 'a semana toda' que culminou agora, o verbo deve ir para o passado: <strong>looked forward to</strong>."
                    },
                    {
                        text: "I were looking forward to attending this workshop.",
                        correct: false,
                        engMeaning: "I were looking...",
                        ptMeaning: "[Erro de Concordância] 'I were' em vez de 'I was'.",
                        diffReason: "<strong>Erro Gramatical:</strong> Concordância incorreta com o pronome 'I'."
                    }
                ],
                feedback: {
                    anchor: '<strong>Perfeito!</strong> Usar <em>"I looked forward to..."</em> demonstra que a expectativa existiu no passado recente.',
                    usageDetail: 'Sua mente domina as 3 dimensões temporais da expressão (Presente Polido, Presente Entusiasta e Passado Retrospectivo)!'
                }
            },
{
                type: 'choice',
                tag: "🌐 FASE 7 (1/2): MODELO MENTAL - VIDA REAL VS. TRADUÇÃO LITERAL",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: false,
                showThoughtBubble: false,
                showTimeline: true,
                timelineBadge: "PENSAMENTO PT-BR ➔ REAÇÃO ENG",
                timelineText: "No Brasil dizemos 'Não vejo a hora de...'. Em inglês, traduzir isso ao pé da letra é um erro comum.",
                isResponseBuilder: false,
                context: "Você quer dizer a um amigo em inglês: 'Não vejo a hora de viajar nas férias!'.",
                question: "Qual é a tradução NATIVA do modelo mental da frase?",
                formula: "'NÃO VEJO A HORA' ➔ I'M LOOKING FORWARD TO + VERBO(-ING)",
                options: [
                    {
                        text: "I'm looking forward to traveling on vacation!",
                        correct: true,
                        engMeaning: "I'm looking forward to traveling...",
                        ptMeaning: "Não vejo a hora de viajar / Estou super ansioso para viajar nas férias!"
                    },
                    {
                        text: "I don't see the hour to travel on vacation.",
                        correct: false,
                        engMeaning: "Literal word-for-word translation.",
                        ptMeaning: "[Tradução Literal Inexistente] 'Não vejo a hora'.",
                        diffReason: "<strong>ERRO GRAVE DE TRADUÇÃO LITERAL:</strong> 'I don't see the hour' não existe em inglês e causa confusão total no interlocutor."
                    },
                    {
                        text: "I'm not seeing the time to travel.",
                        correct: false,
                        engMeaning: "Incorrect literal attempt.",
                        ptMeaning: "[Tradução Literal] Tentativa de traduzir o gerúndio.",
                        diffReason: "<strong>INCORRETO:</strong> Expressar expectativa positiva em inglês exige o uso da estrutura cultural nativa <strong>look forward to</strong>."
                    }
                ],
                feedback: {
                    anchor: '🎯 <strong>PERFEITO!</strong> Você substituiu a tradução literal da sua mente pelo modelo mental nativo do inglês.',
                    usageDetail: 'Nunca traduza "não vejo a hora" como "don\'t see the hour". A equivalência natural é sempre <strong>I\'m looking forward to...</strong>'
                }
            },
            {
                type: 'choice',
                tag: "🌐 FASE 7 (2/2): MODELO MENTAL - 'ESTOU ANSIOSO' (POSITIVO VS. NEGATIVO)",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: false,
                showThoughtBubble: false,
                showTimeline: true,
                timelineBadge: "DIFERENÇA CULTURAL DE ANSIEDADE",
                timelineText: "Em português, 'Estou ansioso' pode ser algo muito bom. Em inglês, 'I am anxious' geralmente significa patologia, pânico ou preocupação.",
                isResponseBuilder: false,
                context: "Em uma conversa casual, você quer dizer que 'está ansioso (no bom sentido)' para a festa de aniversário.",
                question: "Qual frase expressa essa ansiedade positiva sem transmitir pânico ou estresse mental?",
                formula: "ANSIEDADE POSITIVA ➔ I'M LOOKING FORWARD TO (NUNCA 'I AM ANXIOUS')",
                options: [
                    {
                        text: "I'm looking forward to the birthday party!",
                        correct: true,
                        engMeaning: "I'm looking forward to the party!",
                        ptMeaning: "Estou ansioso / super animado para a festa de aniversário!"
                    },
                    {
                        text: "I am anxious about the birthday party.",
                        correct: false,
                        engMeaning: "I am anxious...",
                        ptMeaning: "Transmite preocupação, medo ou ansiedade clínica.",
                        diffReason: "<strong>ALERTA DE SENTIDO:</strong> 'I am anxious about...' passa a ideia de que a festa te causa pânico ou sofrimento psicológico."
                    },
                    {
                        text: "I have anxiety for the birthday party.",
                        correct: false,
                        engMeaning: "I have anxiety...",
                        ptMeaning: "Declaração de condição de saúde mental.",
                        diffReason: "<strong>INCORRETO:</strong> Isso soa como uma declaração médica sobre ansiedade clínica."
                    }
                ],
                feedback: {
                    anchor: '<strong>EXCELENTE DISTINÇÃO CULTURAL!</strong> Usar <em>"I\'m looking forward to..."</em> garante que a outra pessoa entenda seu entusiasmo positivo.',
                    usageDetail: 'Em inglês, reserve "anxious" apenas para situações de preocupação/estresse real. Para coisas boas, use <strong>looking forward to</strong>.'
                }
            },
{
                type: 'choice',
                tag: "🇧🇷 FASE 8 (1/3): REAÇÃO A MENSAGEM INFORMAL (EMPOLGAÇÃO)",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: true,
                showThoughtBubble: false,
                showTimeline: true,
                timelineBadge: "MINI-JOGO: SINTONIA DE RESPOSTA PT-BR",
                timelineText: "Seu amigo gringo mandou uma mensagem super empolgada no WhatsApp. Qual é a melhor resposta em PORTUGUÊS para responder na mesma vibração?",
                isResponseBuilder: false,
                chatSender: "💬 Alex (Amigo Intercambista)",
                chatMessage: "Hey! I'm so looking forward to the road trip this Saturday! It's going to be epic!",
                context: "Seu amigo Alex está hiperempolgado com a viagem de sábado. Você quer responder em português combinando com a energia dele.",
                question: "Qual resposta em PT-BR reflete com 100% de naturalidade e sintonia a empolgação da mensagem?",
                formula: "MENSAGEM EM ENG (ALTA EMPOLGAÇÃO) ➔ RESPOSTA PT-BR (SINTONIA NATURAL)",
                options: [
                    {
                        text: "Nossa, eu também! Tô super animado, já deixei tudo esquematizado!",
                        correct: true,
                        engMeaning: "Same here! I'm super excited, everything is set!",
                        ptMeaning: "Resposta fluida, entusiasta e perfeitamente sintonizada no tom informal."
                    },
                    {
                        text: "Eu estou olhando para a frente para a viagem de estrada este sábado.",
                        correct: false,
                        engMeaning: "Literal translation.",
                        ptMeaning: "[Português Robótico] Tradução palavra por palavra sem alma.",
                        diffReason: "<strong>ROBÓTICO:</strong> Ninguém fala 'olhando para a frente' no Brasil. Responda com entusiasmo natural!"
                    },
                    {
                        text: "Prezado Alex, confirmo o recebimento e aguardo o evento de sábado.",
                        correct: false,
                        engMeaning: "Overly formal.",
                        ptMeaning: "[Tom Inadequado] Formalidade excessiva para conversa de amigos.",
                        diffReason: "<strong>DISSONÂNCIA DE TOM:</strong> Essa resposta é formal demais para um chat de amigos no WhatsApp."
                    }
                ],
                feedback: {
                    anchor: '🔥 <strong>SINTONIA PERFEITA!</strong> Você capturou o estado de espírito da mensagem e respondeu com linguagem viva e natural em português.'
                }
            },
            {
                type: 'choice',
                tag: "🇧🇷 FASE 8 (2/3): REAÇÃO A MENSAGEM POLIDA / INTERMEDIÁRIA",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: true,
                showThoughtBubble: false,
                showTimeline: true,
                timelineBadge: "MINI-JOGO: SINTONIA DE RESPOSTA PT-BR",
                timelineText: "Um colega do curso enviou uma mensagem cordial sobre o encontro de estudos. Escolha a resposta em PT-BR com a dosagem certa de cortesia.",
                isResponseBuilder: false,
                chatSender: "💬 Sarah (Colega de Estudos)",
                chatMessage: "Hi! We look forward to seeing you at our study session tomorrow at the library.",
                context: "Sarah enviou uma mensagem simpática e organizada no grupo de estudos. Como responder em PT-BR mantendo a cordialidade?",
                question: "Qual opção em português responde à altura com naturalidade e boa convivência?",
                formula: "MENSAGEM EM ENG (CORDIAL/POLIDA) ➔ RESPOSTA PT-BR (CORDIALIDADE EQUILIBRADA)",
                options: [
                    {
                        text: "Com certeza! Também estou bastante ansioso para nosso encontro amanhã na biblioteca.",
                        correct: true,
                        engMeaning: "Sure! I'm also really looking forward to our session tomorrow.",
                        ptMeaning: "Equilíbrio perfeito entre educação, clareza e acolhimento."
                    },
                    {
                        text: "Nós olhamos para a frente para ver você amanhã.",
                        correct: false,
                        engMeaning: "Literal word-for-word translation.",
                        ptMeaning: "[Português Robótico] Tradução palavra por palavra.",
                        diffReason: "<strong>ROBÓTICO:</strong> Evite calques literais do inglês para o português."
                    },
                    {
                        text: "Massa, tamo junto amanhã!",
                        correct: false,
                        engMeaning: "Very informal slang.",
                        ptMeaning: "[Gíria Excessiva] Pode soar um pouco informal demais para a mensagem dela.",
                        diffReason: "<strong>LIGEIRAMENTE DESALINHADO:</strong> Embora aceitável entre amigos íntimos, para um grupo de estudos o ideal é manter a cortesia fluida."
                    }
                ],
                feedback: {
                    anchor: '✨ <strong>EQUILÍBRIO IMPECÁVEL!</strong> Você retribuiu a gentileza com a dosagem perfeita de educação e entusiasmo.'
                }
            },
            {
                type: 'choice',
                tag: "🇧🇷 FASE 8 (3/3): O DESAFIO DA REAÇÃO RÁPIDA (DECODIFICADOR MENTAL)",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: true,
                showThoughtBubble: false,
                showTimeline: true,
                timelineBadge: "DESAFIO FINAL DA FASE 8",
                timelineText: "Ajuste fino de interpretação cultural: identifique o que a outra pessoa REALMENTE quis dizer e escolha o melhor retorno em PT-BR.",
                isResponseBuilder: false,
                chatSender: "💬 Lucas (Organizador do Evento)",
                chatMessage: "We look forward to receiving your photos from the festival for the group album!",
                context: "Lucas enviou uma lembrança amigável no grupo solicitando o envio das fotos do festival.",
                question: "Qual é a reação mais natural e adequada em português para confirmar que você entendeu o pedido cordial dele?",
                formula: "INTENÇÃO DE AGUARDO CORDIAL ➔ REAÇÃO NATURAL PT-BR",
                options: [
                    {
                        text: "Pode deixar! Vou selecionar as melhores aqui e já te envio!",
                        correct: true,
                        engMeaning: "Sure thing! I'll pick the best ones and send them over!",
                        ptMeaning: "Confirmação rápida, prestativa e amigável."
                    },
                    {
                        text: "Nós olhamos para a frente para enviar as fotos.",
                        correct: false,
                        engMeaning: "Literal translation.",
                        ptMeaning: "[Português Robótico] Erro de tradução ao pé da letra.",
                        diffReason: "<strong>INCORRETO:</strong> Tradução literal sem aplicação prática."
                    },
                    {
                        text: "Estou ansioso com medo de mandar as fotos.",
                        correct: false,
                        engMeaning: "Misinterpretation of intent.",
                        ptMeaning: "[Interpretação Errada] Confundiu expectativa com receio.",
                        diffReason: "<strong>ERRO DE INTERPRETAÇÃO:</strong> A mensagem de Lucas foi um convite simpático, não uma cobrança ameaçadora."
                    }
                ],
                feedback: {
                    anchor: '🏆 <strong>CONEXÃO MENTAL CONCLUÍDA!</strong> Você decodificou a intenção do interlocutor e respondeu de forma rápida, prestativa e fluida.'
                }
            },
{
                type: 'choice',
                tag: "🚀 FASE 9 (1/2): MODO FAST DECODING - EMAIL DE ENTREVISTA",
                showBreakdown: false,
                showEmailMockup: true,
                showChat: false,
                showThoughtBubble: false,
                showTimeline: false,
                isResponseBuilder: false,
                emailTo: "hiring@techcompany.com",
                emailSubject: "Interview Confirmation",
                emailBody: "Dear Hiring Team,<br>Thank you for the opportunity to interview for the position.<br><br><span class=\"email-blank\">[ Selecione a resposta profissional instantânea ]</span><br><br>Sincerely,<br>Candidate",
                context: "Você precisa responder rapidamente ao convite de entrevista confirmando sua presença e entusiasmo.",
                question: "Qual opção garante 100% de precisão gramatical e tom corporativo impecável?",
                formula: "I LOOK FORWARD TO MEETING YOU / SPEAKING WITH YOU",
                options: [
                    {
                        text: "I look forward to meeting you all tomorrow.",
                        correct: true,
                        engMeaning: "I look forward to meeting...",
                        ptMeaning: "Fico no aguardo de conhecer todos vocês amanhã."
                    },
                    {
                        text: "I look forward to meet you all tomorrow.",
                        correct: false,
                        engMeaning: "I look forward to meet...",
                        ptMeaning: "[Erro Gramatical] Infinitivo 'meet' sem -ING.",
                        diffReason: "<strong>Erro Gramatical:</strong> Faltou a terminação -ING em 'meeting'."
                    },
                    {
                        text: "I'm seeing the hour to meet you all.",
                        correct: false,
                        engMeaning: "I'm seeing the hour...",
                        ptMeaning: "[Tradução Literal] Calque de 'estou vendo a hora'.",
                        diffReason: "<strong>Tradução Literal:</strong> Não utilize 'seeing the hour' em inglês."
                    }
                ],
                feedback: {
                    anchor: '🎯 <strong>EXCELENTE!</strong> Sua mente ativou instantaneamente a estrutura correta para e-mails profissionais.'
                }
            },
            {
                type: 'choice',
                tag: "🚀 FASE 9 (2/2): MODO FAST DECODING - MENSAGEM DE FIM DE SEMANA",
                showBreakdown: false,
                showEmailMockup: false,
                showChat: true,
                showThoughtBubble: false,
                showTimeline: false,
                isResponseBuilder: false,
                chatSender: "💬 Emma (Amiga)",
                chatMessage: "Hey! Are you coming to the beach trip this weekend?",
                context: "Sua amiga Emma te chamou no WhatsApp para saber se você vai para a viagem da praia.",
                question: "Qual resposta em inglês transmite empolgação informal com precisão nativa?",
                formula: "INFORMAL EMPOLGADO ➔ I'M LOOKING FORWARD TO GOING!",
                options: [
                    {
                        text: "Yes! I'm really looking forward to going!",
                        correct: true,
                        engMeaning: "I'm really looking forward to going!",
                        ptMeaning: "Sim! Estou muito ansioso / empolgado para ir!"
                    },
                    {
                        text: "Yes! I look forward to go!",
                        correct: false,
                        engMeaning: "I look forward to go!",
                        ptMeaning: "[Tom Formal + Erro de Verbo] Erro de regência.",
                        diffReason: "<strong>Incorreto:</strong> Falta o sufixo -ING no verbo 'go' (going) e o tom 'I look forward' soa formal demais para uma conversa de praia."
                    },
                    {
                        text: "Yes! I am anxious for go!",
                        correct: false,
                        engMeaning: "I am anxious for go!",
                        ptMeaning: "[Erro de Regência e Sentido] Uso de anxious + for.",
                        diffReason: "<strong>Incorreto:</strong> 'Anxious for go' é gramaticalmente incorreto em inglês."
                    }
                ],
                feedback: {
                    anchor: '🔥 <strong>PERFEITO!</strong> Uso do gerúndio com tom informal dinâmico (<em>"I\'m really looking forward to going!"</em>).'
                }
            },
{
            type: 'matching',
            tag: "🏆 FASE 10: MATCHING ENGINE DE DOMÍNIO COMPLETO (10 PARES)",
            showBreakdown: false,
            showEmailMockup: false,
            showChat: false,
            showThoughtBubble: false,
            showTimeline: false,
            isResponseBuilder: false,
            context: "Para concluir seu treinamento, associe cada expressão em inglês (à esquerda) à sua tradução e intenção correta em português (à direita). Clique em um item da esquerda e depois na sua correspondência à direita.",
            question: "Faça a ligação das 10 combinações:",
            formula: "DOMÍNIO COMPLETO: LOOK FORWARD TO (10/10 CONEXÕES)",
            pairs: [
                { id: 1, eng: "1. I'm looking forward to meeting you.", pt: "Estou muito ansioso para te conhecer." },
                { id: 2, eng: "2. We look forward to hearing from you soon.", pt: "Ficamos no aguardo de sua resposta em breve." },
                { id: 3, eng: "3. She looks forward to starting her new job.", pt: "Ela mal vê a hora de começar no novo emprego." },
                { id: 4, eng: "4. They are looking forward to the holiday weekend.", pt: "Eles estão super animados para o feriado prolongado." },
                { id: 5, eng: "5. I looked forward to your visit all week.", pt: "Eu fiquei na expectativa da sua visita a semana toda." },
                { id: 6, eng: "6. We look forward to working together on this project.", pt: "Esperamos com entusiasmo trabalhar juntos neste projeto." },
                { id: 7, eng: "7. Are you looking forward to moving to your new house?", pt: "Você está empolgado para mudar para a casa nova?" },
                { id: 8, eng: "8. I always look forward to my morning coffee.", pt: "Eu sempre espero com alegria meu café da manhã." },
                { id: 9, eng: "9. He wasn't looking forward to the dentist appointment.", pt: "Ele não estava nada animado para a consulta no dentista." },
                { id: 10, eng: "10. Look forward to seeing you at the event tonight!", pt: "No aguardo para te ver no evento hoje à noite!" }
            ],
            feedback: {
                anchor: '🏆 <strong>PARABÉNS! JORNADA CONCLUÍDA COM EXCELÊNCIA!</strong><br><br>Você conectou perfeitamente todos os 10 pares da Fase Final! Sua mente assimilou completamente o <strong>Mastery Engine: Anticipation & Intent Decoder</strong>.'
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
          phases: [
  // ── FASE 1: RECONHECIMENTO — a reação involuntária ──
  {
    type: 'choice',
    tag: '😅 FASE 1: RECONHECIMENTO',
    showThoughtBubble: true,
    thoughtText: "I can't help laughing every time he tells that joke.",
    context: 'Toda vez que seu amigo conta a mesma piada, você tenta manter a cara séria — mas simplesmente não consegue. Você ri, sempre, sem controle.',
    question: 'Qual frase descreve corretamente essa reação incontrolável?',
    formula: "can't help + V-ing",
    options: [
      { text: "I can't help laughing every time he tells that joke.", correct: true, ptMeaning: 'Eu não consigo evitar rir toda vez que ele conta aquela piada.' },
      { text: "I can't help to laugh every time he tells that joke.", correct: false, ptMeaning: 'Tentativa de tradução literal com "to" — não existe essa estrutura em inglês.', diffReason: "Depois de <b>can't help</b>, o verbo SEMPRE vai no gerúndio (-ing), nunca no infinitivo com \"to\". Isso é diferente de verbos como \"want to\" ou \"need to\"." },
      { text: "I can't avoid to laugh every time he tells that joke.", correct: false, ptMeaning: '"Can\'t avoid" existe, mas também não aceita "to" — e não é o chunk nativo usado aqui.', diffReason: 'O chunk idiomático e mais natural para reações involuntárias é <b>can\'t help + V-ing</b>, não "can\'t avoid to".' },
    ],
    feedback: {
      anchor: "<b>Can't help + V-ing</b> é a estrutura padrão para dizer que você não consegue controlar uma reação, hábito ou impulso — é automático, não uma escolha.",
      usageDetail: 'Pense em qualquer coisa que "simplesmente acontece" com você: rir, sorrir, chorar, notar algo, pensar em algo. Todas usam essa estrutura.',
    },
  },

  // ── FASE 2: MONTAGEM — construir a frase do zero ──
  {
    type: 'blocks',
    tag: '🧩 FASE 2: MONTAGEM',
    context: 'Toda vez que você passa por aquela padaria, o cheiro de pão quente é forte demais. Você sempre acaba entrando, mesmo sem querer gastar dinheiro.',
    question: 'Monte a frase: "Eu não consigo evitar entrar naquela padaria."',
    formula: "can't help + V-ing",
    targetBlocks: ['I', "can't", 'help', 'going', 'into', 'that', 'bakery'],
    availableBlocks: ['I', "can't", 'help', 'going', 'into', 'that', 'bakery', 'to', 'go'],
    feedback: {
      anchor: 'Repare que apenas <b>going</b> (gerúndio) foi usado — as opções "to" e "go" eram distratores para o erro clássico de inserir o infinitivo.',
      usageDetail: 'Esse é o padrão: sujeito + can\'t help + verbo-ING + complemento.',
    },
  },

  // ── FASE 3: A ARMADILHA CLÁSSICA — "help" não é "ajudar" aqui ──
  {
    type: 'choice',
    tag: '🚨 FASE 3: ARMADILHA DE TRADUÇÃO',
    showChat: true,
    chatSender: 'Marina',
    chatMessage: "Ei, você viu que o Pedro tá comprando um carro novo de novo?? Ele não consegue se controlar com dinheiro, muda de carro toda hora KKKK",
    context: "Você quer responder concordando: 'Eu sei! Ele não consegue evitar gastar dinheiro em carros.'",
    question: 'Qual resposta usa "help" corretamente aqui — como reação incontrolável, não como "ajudar"?',
    formula: "can't help + V-ing  (≠ \"ajudar\" / \"dar uma força\")",
    options: [
      { text: "I know! He can't help spending money on cars.", correct: true, ptMeaning: 'Eu sei! Ele não consegue evitar gastar dinheiro em carros.' },
      { text: "I know! He can't help to spend money on cars.", correct: false, ptMeaning: 'Erro do "to" de novo.', diffReason: 'Mesma regra: sempre V-ing depois de can\'t help, nunca "to + verbo".' },
      { text: "I know! He can't assist spending money on cars.", correct: false, ptMeaning: '"Assist" significa "auxiliar/prestar assistência" — não tem nada a ver com controlar impulsos.', diffReason: 'Esse é o erro mais perigoso: <b>help</b> aqui NÃO significa "ajudar alguém". "Can\'t help" é um chunk fixo sobre falta de controle, e não pode ser trocado por sinônimos de "ajudar" como "assist" ou "aid".' },
    ],
    feedback: {
      anchor: "O erro mais comum de falantes de português é achar que \"help\" aqui significa \"ajudar\". Mas <b>can't help</b> é um chunk fixo e idiomático: significa \"não consigo evitar\", sem relação com prestar ajuda a alguém.",
      usageDetail: 'Compare: "Can you help me?" (Você pode me ajudar?) é o verbo "help" normal. "I can\'t help laughing" (Não consigo evitar rir) é o chunk idiomático — visualmente parecido, mas com sentido totalmente diferente.',
    },
  },

  // ── FASE 4: A VARIANTE FORMAL — "can't help BUT" ──
  {
    type: 'choice',
    tag: '📧 FASE 4: REGISTRO FORMAL',
    showEmailMockup: true,
    emailTo: 'diretoria@empresa.com',
    emailSubject: 'Re: Resultados do trimestre',
    emailBody: 'Ao analisar os números, ___ que a estratégia de marketing precisa ser revista com urgência.',
    context: 'Você está escrevendo um e-mail formal para a diretoria e quer soar mais polido do que "can\'t help + V-ing" no dia a dia.',
    question: 'Qual opção usa a variante mais formal do mesmo chunk?',
    formula: "can't help BUT + verbo base (sem \"to\")",
    options: [
      { text: 'I cannot help but conclude', correct: true, ptMeaning: 'Não posso deixar de concluir (variante formal, mesmo sentido de "can\'t help + V-ing").' },
      { text: 'I cannot help but to conclude', correct: false, ptMeaning: 'Quase certo, mas sobrou um "to" que não deveria estar aí.', diffReason: '"Can\'t help BUT" já é seguido do verbo BASE, sem "to": "can\'t help but conclude", nunca "can\'t help but to conclude".' },
      { text: 'I cannot help concluding but', correct: false, ptMeaning: 'Ordem das palavras incorreta.', diffReason: 'A estrutura fixa é <b>can\'t help but + verbo base</b>, nessa ordem exata — "but" vem logo depois de "help", não no final da frase.' },
    ],
    feedback: {
      anchor: "<b>Can't help but + verbo base</b> é a variante mais formal/escrita de \"can't help + V-ing\". Os dois têm exatamente o mesmo significado — a escolha é só de registro (formal vs informal).",
      usageDetail: 'Informal/falado: "I can\'t help laughing." · Formal/escrito: "I can\'t help but laugh." Ambos corretos, contextos diferentes.',
    },
  },

  // ── FASE 5: LINHA DO TEMPO — hábito recorrente vs momento único ──
  {
    type: 'choice',
    tag: '⏳ FASE 5: HÁBITO vs MOMENTO',
    showTimeline: true,
    timelineBadge: 'PADRÃO REPETIDO',
    timelineText: 'Toda vez que ela vê uma foto de gatinho, ela para tudo o que está fazendo.',
    context: 'Uma amiga sua é apaixonada por gatos. Isso não é uma vez só — é sempre que ela vê uma foto de gato.',
    question: 'Como você descreve esse padrão de comportamento recorrente?',
    formula: "can't help + V-ing (também funciona para padrões, não só momentos únicos)",
    options: [
      { text: "She can't help stopping whatever she's doing.", correct: true, ptMeaning: 'Ela não consegue evitar parar tudo o que está fazendo.' },
      { text: "She couldn't help stopping whatever she's doing, once.", correct: false, ptMeaning: 'Isso soa como um evento único no passado, não um padrão.', diffReason: 'Para um padrão recorrente e atual, use o presente (<b>can\'t help</b>), não o passado (<b>couldn\'t help</b>), que é usado para um episódio específico já encerrado.' },
      { text: "She can't help to stop whatever she's doing.", correct: false, ptMeaning: 'Erro do "to" novamente.', diffReason: 'Sempre V-ing depois de can\'t help.' },
    ],
    feedback: {
      anchor: "<b>Can't help</b> funciona tanto para um momento específico ('I can't help laughing right now') quanto para um padrão de comportamento ('She can't help stopping whenever she sees a cat'). O tempo verbal muda o sentido: presente = ainda acontece; passado = já aconteceu uma vez.",
    },
  },

  // ── FASE 6: MONTAGEM — "can't help it" (idiom standalone) ──
  {
    type: 'blocks',
    tag: '🧩 FASE 6: A EXPRESSÃO CAN’T HELP IT',
    context: "Seu colega de trabalho fica batendo o pé embaixo da mesa o dia inteiro. Ele sabe que incomoda, mas admite que não consegue evitar — é do jeito dele, sem precisar especificar qual ação.",
    question: 'Monte a frase que ele diria: "Eu sei, mas eu não consigo evitar."',
    formula: "can't help it (idiom fixo, sem verbo depois)",
    targetBlocks: ['I', 'know,', 'but', 'I', "can't", 'help', 'it'],
    availableBlocks: ['I', 'know,', 'but', 'I', "can't", 'help', 'it', 'this'],
    feedback: {
      anchor: '<b>Can\'t help it</b> é uma expressão fixa e independente — usada quando você não vai especificar QUAL ação, só admite que não tem controle sobre o comportamento em geral.',
      usageDetail: 'É sempre "it" aqui, nunca "this" ou outro pronome — é um bloco fixo, memorizável como uma unidade só.',
    },
  },

  // ── FASE 7: COLOCAÇÕES COMUNS — notice, wonder, feel, smile ──
  {
    type: 'choice',
    tag: '🔗 FASE 7: COLOCAÇÕES FREQUENTES',
    context: 'Alguns verbos aparecem o tempo todo depois de "can\'t help" em conversas nativas: notice (notar), wonder (ficar imaginando), feel (sentir), smile (sorrir), think (pensar).',
    question: "Complete: 'Eu não consigo deixar de imaginar o que teria acontecido se eu tivesse aceitado aquele emprego.'",
    formula: "can't help + wondering/noticing/feeling + oração",
    options: [
      { text: "I can't help wondering what would have happened if I had taken that job.", correct: true, ptMeaning: 'Eu não consigo deixar de imaginar o que teria acontecido se eu tivesse aceitado aquele emprego.' },
      { text: "I can't help to wonder what would have happened if I had taken that job.", correct: false, diffReason: 'Erro do "to" mais uma vez — é o erro mais comum nessa estrutura inteira.' },
      { text: "I can't help imagine what would have happened if I had taken that job.", correct: false, diffReason: '"Imagine" no infinitivo sem "to" também está errado — precisa ser "imagining" (V-ing), ou trocar por "wondering", que é a colocação mais natural aqui.' },
    ],
    feedback: {
      anchor: "\"Can't help wondering\" é uma das colocações mais comuns do inglês para expressar dúvidas persistentes que não saem da cabeça.",
      usageDetail: 'Guarde esses 5 verbos que combinam demais com "can\'t help": wondering, noticing, feeling, smiling, thinking.',
    },
  },

  // ── FASE 8: MONTAGEM — outro contexto (hábito físico) ──
  {
    type: 'blocks',
    tag: '🧩 FASE 8: HÁBITO FÍSICO',
    context: 'Durante provas ou momentos de estresse, você morde as unhas sem perceber — é automático.',
    question: 'Monte: "Eu não consigo evitar roer as unhas quando estou nervoso(a)."',
    formula: "can't help + V-ing",
    targetBlocks: ['I', "can't", 'help', 'biting', 'my', 'nails', 'when', "I'm", 'nervous'],
    availableBlocks: ['I', "can't", 'help', 'biting', 'my', 'nails', 'when', "I'm", 'nervous', 'to', 'bite'],
    feedback: {
      anchor: 'Mais um exemplo de reação/hábito físico incontrolável usando a estrutura fixa <b>can\'t help + V-ing</b>.',
    },
  },

  // ── FASE 9: TESTE CRUZADO — can help vs can't help ──
  {
    type: 'choice',
    tag: '⚖️ FASE 9: HELP (VERBO NORMAL) vs CAN\'T HELP (IDIOM)',
    context: 'Seu chefe está sobrecarregado com um relatório. Você quer se oferecer para ajudá-lo de verdade — usando "help" no sentido literal de "auxiliar".',
    question: 'Qual frase usa "help" como verbo normal (oferecendo assistência real), e não como o idiom de reação involuntária?',
    formula: 'help + alguém  (verbo comum) vs  can\'t help + V-ing (idiom)',
    options: [
      { text: 'Can I help you with that report?', correct: true, ptMeaning: 'Posso te ajudar com esse relatório? (oferta real de assistência)' },
      { text: "I can't help finishing that report for you.", correct: false, ptMeaning: 'Isso soaria como "não consigo evitar terminar seu relatório" — sentido estranho e não é uma oferta de ajuda.', diffReason: 'Aqui "can\'t help + V-ing" seria interpretado como reação involuntária, não como oferta de ajuda — confundiria completamente a mensagem que você quer passar.' },
      { text: "I can't help you with that report, but I want to.", correct: false, ptMeaning: 'Essa até faz sentido gramaticalmente, mas diz o oposto do que você quer (que você NÃO pode ajudar).', diffReason: 'Aqui "can\'t help" está sendo usado como o verbo comum "help" (auxiliar) — o que é válido, mas muda completamente a intenção da frase para "eu não posso te ajudar", não uma oferta.' },
    ],
    feedback: {
      anchor: "\"Help\" tem dois usos completamente diferentes: (1) verbo comum, significando 'auxiliar alguém' — 'Can I help you?'; (2) dentro do chunk fixo 'can't help + V-ing', significando 'não consigo evitar'. O contexto é o que diferencia os dois.",
      usageDetail: "Regra prática: se depois de 'help' vier uma PESSOA (help you, help him), é o verbo comum. Se vier um VERBO-ING (help laughing, help noticing), é o idiom de reação involuntária.",
    },
  },

  // ── FASE 10: PRODUÇÃO CRONOMETRADA — pensar rápido ──
  {
    type: 'choice',
    tag: '⏱️ FASE 10: PRODUÇÃO RÁPIDA',
    isResponseBuilder: true,
    showThoughtBubble: true,
    thoughtText: 'Every time I see old photos, I get emotional.',
    context: 'Uma amiga te mostra fotos antigas da faculdade. Você sente um nó na garganta, sem conseguir evitar — é automático toda vez que vê fotos assim.',
    question: 'Rápido — como você descreve essa reação em inglês?',
    formula: "can't help + V-ing",
    options: [
      { text: "I can't help getting emotional when I see old photos.", correct: true, ptMeaning: 'Não consigo evitar ficar emotivo(a) quando vejo fotos antigas.' },
      { text: "I can't help to get emotional when I see old photos.", correct: false, diffReason: 'O erro do "to" sob pressão de tempo é o mais comum — respire e lembre: sempre V-ing.' },
      { text: "I don't can help getting emotional when I see old photos.", correct: false, diffReason: '"Can\'t" já é a forma negativa completa — nunca se usa "don\'t can". A negação de "can" é sempre "can\'t"/"cannot", nunca com "do-support".' },
    ],
    feedback: {
      anchor: 'Sob pressão de tempo, o erro mais comum é inserir "to". Reforce: NUNCA "to" depois de can\'t help — sempre V-ing.',
    },
  },

  // ── FASE 11: MATCHING — consolidação final ──
  {
    type: 'matching',
    tag: '🔗 FASE 11: CONSOLIDAÇÃO',
    context: 'Última etapa: uma última revisão emparelhando frases nativas com seus significados em português.',
    question: 'Uma cada vez: toque na frase em inglês e depois na tradução correspondente.',
    formula: "can't help + V-ing / can't help but + verbo base / can't help it",
    pairs: [
      { id: 1, eng: "I can't help laughing at his jokes.", pt: 'Não consigo evitar rir das piadas dele.' },
      { id: 2, eng: 'She can\'t help but smile.', pt: 'Ela não consegue deixar de sorrir.' },
      { id: 3, eng: "He can't help it, it's just who he is.", pt: 'Ele não consegue evitar, é do jeito dele mesmo.' },
      { id: 4, eng: "I can't help feeling nervous before exams.", pt: 'Não consigo deixar de me sentir nervoso(a) antes de provas.' },
      { id: 5, eng: 'They can\'t help admiring her work.', pt: 'Eles não conseguem deixar de admirar o trabalho dela.' },
    ],
    feedback: {
      anchor: 'Você completou o conceito "can\'t help" — a estrutura nativa para reações e comportamentos que fogem do seu controle consciente.',
      usageDetail: "Resumo: <b>can't help + V-ing</b> (padrão, falado) · <b>can't help but + verbo base</b> (formal, escrito) · <b>can't help it</b> (idiom standalone, sem especificar a ação).",
    },
  },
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
          phases: [
  // ── FASE 1: RECONHECIMENTO — hábito do passado que não existe mais ──
  {
    type: 'choice',
    tag: '🕰️ FASE 1: RECONHECIMENTO',
    showTimeline: true,
    timelineBadge: 'PASSADO — NÃO MAIS VERDADE HOJE',
    timelineText: 'Quando criança, você jogava futebol todos os dias. Hoje você nem lembra da última vez que jogou.',
    context: 'Um amigo pergunta sobre seus hobbies de infância.',
    question: 'Qual frase descreve corretamente esse hábito que existia, mas acabou?',
    formula: 'used to + verbo base',
    options: [
      { text: 'I used to play soccer every day.', correct: true, ptMeaning: 'Eu costumava jogar futebol todos os dias.' },
      { text: 'I use to play soccer every day.', correct: false, ptMeaning: 'Erro comum de grafia/tempo verbal.', diffReason: 'Para hábitos do passado que já acabaram, a forma é sempre <b>used to</b> (com -D), nunca "use to" — mesmo que o sujeito mude, "used" não flexiona.' },
      { text: 'I am playing soccer every day since I was a child.', correct: false, ptMeaning: 'Isso sugere que você ainda joga hoje.', diffReason: 'O ponto central de "used to" é que o hábito <b>parou</b>. Essa opção com presente contínuo sugere continuidade até hoje — sentido oposto do que queremos dizer.' },
    ],
    feedback: {
      anchor: "<b>Used to + verbo base</b> descreve um hábito ou estado que existia no passado, mas que definitivamente não é mais verdade hoje.",
      usageDetail: 'É diferente de apenas usar o passado simples ("I played soccer yesterday" = um evento específico). "Used to" enfatiza que era um HÁBITO repetido que mudou.',
    },
  },

  // ── FASE 2: MONTAGEM ──
  {
    type: 'blocks',
    tag: '🧩 FASE 2: MONTAGEM',
    context: 'Antes de se mudar para a cidade grande, sua avó morava numa fazenda pequena. Isso já faz muitos anos.',
    question: 'Monte: "Minha avó costumava morar numa fazenda pequena."',
    formula: 'used to + verbo base',
    targetBlocks: ['My', 'grandmother', 'used', 'to', 'live', 'on', 'a', 'small', 'farm'],
    availableBlocks: ['My', 'grandmother', 'used', 'to', 'live', 'on', 'a', 'small', 'farm', 'use', 'living'],
    feedback: {
      anchor: 'Repare: mesmo com o sujeito na 3ª pessoa ("grandmother"), a forma continua <b>used to</b>, nunca "uses to" ou "used to living".',
      usageDetail: '"Used to" nunca varia por pessoa — é sempre a mesma forma fixa antes do verbo base.',
    },
  },

  // ── FASE 3: A FORMA NEGATIVA — a regra que quase todo mundo erra ──
  {
    type: 'choice',
    tag: '🚨 FASE 3: NEGATIVA (SEM O -D!)',
    showChat: true,
    chatSender: 'Bruno',
    chatMessage: 'Cara, você sempre pediu café super doce, né? Lembro de você colocando tipo 3 colheres de açúcar!',
    context: "Na verdade, isso nunca foi verdade sobre você. Você quer corrigir: 'Eu não costumava gostar de café doce.'",
    question: 'Qual é a forma negativa gramaticalmente correta?',
    formula: "didn't use to + verbo base  (SEM -D em \"use\")",
    options: [
      { text: "I didn't use to like sweet coffee.", correct: true, ptMeaning: 'Eu não costumava gostar de café doce.' },
      { text: "I didn't used to like sweet coffee.", correct: false, ptMeaning: 'Muito comum na fala, mas gramaticalmente considerado incorreto.', diffReason: 'Como "didn\'t" já carrega o passado, o verbo depois dele volta para a forma BASE: "use" (sem -D). É a mesma lógica de "I didn\'t played" estar errado — "didn\'t" + verbo base, sempre.' },
      { text: "I don't used to like sweet coffee.", correct: false, ptMeaning: 'Mistura presente ("don\'t") com passado ("used") — incoerente.', diffReason: '"Used to" é sempre sobre o passado. Não existe "don\'t used to" — o auxiliar de negação tem que ser "didn\'t" (passado), nunca "don\'t" (presente).' },
    ],
    feedback: {
      anchor: "Regra de ouro: depois de qualquer auxiliar (didn't, did, don't, does), o verbo principal volta pra forma BASE. Por isso é <b>didn't use to</b> — sem o -D — mesmo sendo super comum ouvir \"didn't used to\" na fala informal.",
      usageDetail: 'Compare com qualquer outro verbo: "I didn\'t use to..." segue a mesma regra de "I didn\'t go...", "I didn\'t see...".',
    },
  },

  // ── FASE 4: A PERGUNTA ──
  {
    type: 'choice',
    tag: '❓ FASE 4: FORMA DE PERGUNTA',
    context: 'Você quer saber se seu colega de trabalho já morou fora do país antes.',
    question: 'Qual é a pergunta correta usando "used to"?',
    formula: 'Did + sujeito + use to + verbo base?',
    options: [
      { text: 'Did you use to live abroad?', correct: true, ptMeaning: 'Você costumava morar no exterior?' },
      { text: 'Did you used to live abroad?', correct: false, diffReason: 'Mesma regra da negativa: depois de "did", o verbo volta pra forma base — "use", sem -D.' },
      { text: 'Do you used to live abroad?', correct: false, diffReason: '"Used to" é sempre sobre o passado — a pergunta precisa do auxiliar "did" (passado), nunca "do" (presente).' },
    ],
    feedback: {
      anchor: '<b>Did + sujeito + use to + verbo base</b> é a estrutura de pergunta correta. Assim como na negativa, "use" fica sem -D porque "did" já indica o passado.',
    },
  },

  // ── FASE 5: A GRANDE ARMADILHA — "BE used to" não é sobre passado! ──
  {
    type: 'choice',
    tag: '🚨 FASE 5: A ARMADILHA — "BE USED TO"',
    showThoughtBubble: true,
    thoughtText: "I'm used to waking up at 5 AM. It doesn't bother me anymore.",
    context: 'Você trabalha em turnos de madrugada há anos. Já não estranha mais acordar às 5h — isso é completamente normal para você HOJE, no presente.',
    question: 'Qual frase expressa corretamente que você está ACOSTUMADO com isso atualmente (não fala do passado)?',
    formula: 'be (am/is/are) + used to + substantivo/V-ing',
    options: [
      { text: "I'm used to waking up at 5 AM.", correct: true, ptMeaning: 'Estou acostumado(a) a acordar às 5h. (é normal pra mim hoje)' },
      { text: 'I used to wake up at 5 AM.', correct: false, ptMeaning: 'Isso significa "eu costumava acordar às 5h" — sugere que isso NÃO acontece mais.', diffReason: 'Essa é a confusão mais importante do chunk inteiro: <b>"used to" (sem "be")</b> fala de um hábito do PASSADO que já acabou. <b>"be used to"</b> fala de algo com que você está ACOSTUMADO agora, no presente. São gramática e sentido completamente diferentes!' },
      { text: "I'm used to wake up at 5 AM.", correct: false, ptMeaning: 'Quase certo, mas o verbo está na forma errada.', diffReason: 'Depois de <b>be used to</b>, o verbo vai no gerúndio (V-ing) ou é um substantivo — nunca no infinitivo/base. "waking", não "wake".' },
    ],
    feedback: {
      anchor: "<b>Be used to</b> (am/is/are used to) significa \"estar acostumado com algo\" — fala do PRESENTE, sobre familiaridade com uma situação. É gramaticalmente parecido com \"used to\" mas o sentido é diferente, e depois dele vem V-ING ou um substantivo, nunca o verbo base.",
      usageDetail: 'Compare os dois: "I used to wake up early" (no passado, não faço mais isso) vs. "I\'m used to waking up early" (hoje em dia, isso é normal pra mim, estou acostumado).',
    },
  },

  // ── FASE 6: MONTAGEM — "be used to + V-ing" ──
  {
    type: 'blocks',
    tag: '🧩 FASE 6: MONTAGEM — BE USED TO',
    context: 'Você se mudou para um país com inverno rigoroso há 10 anos. No começo era difícil, mas hoje o frio nem te incomoda mais.',
    question: 'Monte: "Eu estou acostumado(a) com o frio agora."',
    formula: 'be used to + substantivo/V-ing',
    targetBlocks: ["I'm", 'used', 'to', 'the', 'cold', 'now'],
    availableBlocks: ["I'm", 'used', 'to', 'the', 'cold', 'now', 'use'],
    feedback: {
      anchor: "Aqui \"cold\" é um substantivo (o frio), então vem direto depois de \"used to\", sem precisar de V-ing.",
      usageDetail: '"Be used to" aceita tanto substantivo ("used to the cold") quanto V-ing ("used to waking up early") depois dele.',
    },
  },

  // ── FASE 7: A TERCEIRA VARIANTE — "GET used to" (o processo) ──
  {
    type: 'choice',
    tag: '🔄 FASE 7: GET USED TO (O PROCESSO)',
    showEmailMockup: true,
    emailTo: 'melhor.amiga@email.com',
    emailSubject: 'Novidades do novo emprego',
    emailBody: 'Ainda é estranho às vezes, mas ___ ao ritmo mais acelerado do escritório novo.',
    context: 'Você começou um emprego novo há 3 semanas. Ainda não está 100% acostumado(a), mas está EM PROCESSO de se acostumar, pouco a pouco.',
    question: 'Qual expressão indica esse processo de "se acostumando aos poucos"?',
    formula: 'get used to + substantivo/V-ing  (processo, não estado)',
    options: [
      { text: "I'm getting used to the faster pace of the new office.", correct: true, ptMeaning: 'Estou me acostumando ao ritmo mais acelerado do escritório novo.' },
      { text: "I'm used to the faster pace of the new office.", correct: false, ptMeaning: 'Isso soa como se você já estivesse 100% acostumado.', diffReason: '"Be used to" descreve um ESTADO já consolidado (já estou acostumado). Como você ainda está no meio do processo, o certo é <b>get used to</b> — que descreve a transição, o "se acostumando aos poucos".' },
      { text: 'I used to get used to the faster pace.', correct: false, ptMeaning: 'Combinação sem sentido, misturando as duas estruturas.', diffReason: 'Você não pode combinar "used to" (hábito passado) com "get used to" (processo presente) na mesma frase dessa forma — são estruturas diferentes, não se empilham.' },
    ],
    feedback: {
      anchor: "<b>Get used to</b> descreve o PROCESSO de se acostumar com algo — a transição, ainda em andamento. É diferente de \"be used to\" (já acostumado, estado consolidado) e de \"used to\" (hábito do passado que acabou).",
      usageDetail: "As 3 variantes lado a lado: <br>• <b>used to</b> + verbo base = hábito do passado (acabou)<br>• <b>be used to</b> + subst./V-ing = acostumado (estado atual)<br>• <b>get used to</b> + subst./V-ing = se acostumando (processo)",
    },
  },

  // ── FASE 8: TESTE CRUZADO — discriminar as 3 variantes ──
  {
    type: 'choice',
    tag: '⚖️ FASE 8: TESTE CRUZADO',
    context: 'Seu irmão mais novo vai começar a morar sozinho pela primeira vez. Você quer dizer: "Ele vai demorar pra se acostumar a cozinhar pra si mesmo."',
    question: 'Qual estrutura descreve corretamente um processo que ainda vai ACONTECER (futuro, ainda não é hábito nem estado)?',
    formula: 'get used to (processo, pode estar em qualquer tempo verbal)',
    options: [
      { text: "It's going to take him a while to get used to cooking for himself.", correct: true, ptMeaning: 'Vai demorar um tempo pra ele se acostumar a cozinhar pra si mesmo.' },
      { text: "It's going to take him a while to use to cooking for himself.", correct: false, diffReason: 'Sem o "get" (ou "be"), "use to" sozinho não funciona como uma estrutura válida aqui — sempre precisa vir acompanhado de "get" ou "be".' },
      { text: "It's going to take him a while to be used to cooking for himself.", correct: false, ptMeaning: 'Gramaticalmente estranho nesse contexto.', diffReason: '"Be used to" descreve o estado já alcançado, não a jornada de chegar lá. Quando você fala do PROCESSO ou da jornada até se acostumar (mesmo no futuro), o verbo certo é "get used to", não "be used to".' },
    ],
    feedback: {
      anchor: "\"Get used to\" é o único das 3 variantes que funciona bem em qualquer tempo verbal para descrever a JORNADA de se acostumar — passado, presente ou futuro.",
    },
  },

  // ── FASE 9: MONTAGEM FINAL — reforçando used to no negativo ──
  {
    type: 'blocks',
    tag: '🧩 FASE 9: MONTAGEM — NEGATIVA',
    context: 'Quando você era adolescente, você odiava vegetais. Hoje em dia você ama.',
    question: 'Monte: "Eu não costumava gostar de vegetais."',
    formula: "didn't use to + verbo base",
    targetBlocks: ['I', "didn't", 'use', 'to', 'like', 'vegetables'],
    availableBlocks: ['I', "didn't", 'use', 'to', 'like', 'vegetables', 'used'],
    feedback: {
      anchor: 'De novo: depois de "didn\'t", o verbo "use" fica na forma base, sem -D.',
    },
  },

  // ── FASE 10: PRODUÇÃO CRONOMETRADA ──
  {
    type: 'choice',
    tag: '⏱️ FASE 10: PRODUÇÃO RÁPIDA',
    isResponseBuilder: true,
    showTimeline: true,
    timelineBadge: 'HOJE, JÁ NORMAL PRA VOCÊ',
    timelineText: 'Você se mudou para um apartamento perto de uma linha de trem. No início o barulho te tirava do sério, mas já faz 2 anos e hoje você nem percebe mais.',
    context: 'Um visitante pergunta: "Como você aguenta esse barulho de trem?!"',
    question: 'Rápido — como você responde, no presente, que já não te incomoda mais?',
    formula: 'be used to + substantivo/V-ing',
    options: [
      { text: "Honestly, I'm used to the noise now.", correct: true, ptMeaning: 'Sinceramente, já estou acostumado(a) com o barulho.' },
      { text: 'Honestly, I used to the noise now.', correct: false, diffReason: 'Faltou o verbo "be" (am/is/are) antes de "used to" — sem ele, a frase fica incompleta e sem sentido.' },
      { text: 'Honestly, I used to be bothered by the noise now.', correct: false, diffReason: 'Isso mistura tempos de forma confusa e ainda contradiz "now" (agora). Para o presente, "be used to" é a estrutura direta.' },
    ],
    feedback: {
      anchor: 'Sob pressão de tempo, lembre: se é sobre o presente ("hoje eu já..."), é <b>be used to</b>. Se é sobre o passado que acabou ("antes eu..."), é só <b>used to</b>.',
    },
  },

  // ── FASE 11: MATCHING — consolidação das 3 variantes ──
  {
    type: 'matching',
    tag: '🔗 FASE 11: CONSOLIDAÇÃO',
    context: 'Última etapa: emparelhe as frases nativas com as traduções corretas.',
    question: 'Toque na frase em inglês e depois na tradução correspondente.',
    formula: 'used to / be used to / get used to',
    pairs: [
      { id: 1, eng: 'I used to hate coffee.', pt: 'Eu costumava odiar café. (não mais)' },
      { id: 2, eng: "She's used to working nights.", pt: 'Ela está acostumada a trabalhar à noite.' },
      { id: 3, eng: "We're getting used to the new schedule.", pt: 'Estamos nos acostumando com a nova agenda.' },
      { id: 4, eng: "Didn't you use to live in Spain?", pt: 'Você não costumava morar na Espanha?' },
      { id: 5, eng: "He'll never get used to the cold.", pt: 'Ele nunca vai se acostumar com o frio.' },
    ],
    feedback: {
      anchor: 'Você completou o conceito "used to" — as 3 variantes: hábito do passado, estado de acostumado, e o processo de se acostumar.',
      usageDetail: "Resumo final: <b>used to</b> + verbo base = passado que acabou · <b>be used to</b> + subst./V-ing = acostumado agora · <b>get used to</b> + subst./V-ing = processo de se acostumar.",
    },
  },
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

