      // ═══════════════════════════════════
      // CI STORIES DATABASE
      // ═══════════════════════════════════
      // Estrutura de cada história:
      // id, title, level (a1/a2/b1), type (história/comic/dialogue/sequence)
      // vocab: palavras novas desta lição (máx 5)
      // scenes: array de cenas { image (url ou ''), text, audio_text }
      // questions: perguntas de compreensão { q, options, answer, type: 'choice'|'image' }

      const CI_STORIES = [
        // ── HISTÓRIA 1 — A1 ──────────────────────────────────────
        {
          id: 'ci-a1-01',
          title: 'The Tired Man',
          level: 'a1',
          type: 'história',
          vocab: ['tired', 'home', 'small', 'sits', 'happy'],
          scenes: [
            {
              image: '',
              image_desc: 'A man walking on a street at sunset, looking tired',
              text: 'The man is tired.\nIt is late.',
              audio_text: 'The man is tired. It is late.',
              hint: 'Nesta cena: um homem está caminhando na rua. Ele parece cansado. É tarde do dia.\n\n— tired = cansado\n— late = tarde',
            },
            {
              image: '',
              image_desc: 'A man opening the door of a small house',
              text: 'The man goes home.\nThe house is small.',
              audio_text: 'The man goes home. The house is small.',
              hint: 'Nesta cena: o homem está chegando em casa. A casa dele é pequena.\n\n— goes home = vai para casa\n— small = pequeno',
            },
            {
              image: '',
              image_desc: 'A man sitting on a chair inside a cozy house',
              text: 'The man sits down.\nHe is happy.',
              audio_text: 'The man sits down. He is happy.',
              hint: 'Nesta cena: o homem se senta em uma cadeira dentro de casa. Agora ele está feliz — está em casa!\n\n— sits down = senta\n— happy = feliz',
            },
          ],
          questions: [
            {
              q: 'Why is the man going home?',
              type: 'inference',
              options: ['He is hungry', 'He is tired and it is late', 'He is bored', 'He wants to watch TV'],
              answer: 1,
              feedback: 'A história diz "the man is tired" e "it is late" — ele vai para casa porque está cansado e é tarde.',
            },
            {
              q: "What do we know about the man's house?",
              type: 'detail',
              options: ['It is big and modern', 'It is far away', 'It is small', 'It has a garden'],
              answer: 2,
              feedback: '"The house is small." — a história nos diz que a casa é pequena.',
            },
            {
              q: 'How does the man feel at the END of the história?',
              type: 'sequence',
              options: ['Still tired', 'Angry', 'Happy', 'Hungry'],
              answer: 2,
              feedback: 'No começo ele está cansado, mas no fim — "He is happy." Estar em casa o fez feliz.',
            },
            {
              q: 'Put the events in order — what happened FIRST?',
              type: 'sequence',
              options: ['The man sits down', 'The man arrives home', 'The man is walking tired', 'The man smiles'],
              answer: 2,
              feedback: 'A história começa com o homem caminhando cansado — isso aconteceu primeiro.',
            },
          ],
        },

        // ── HISTÓRIA 2 — A1 ──────────────────────────────────────
        {
          id: 'ci-a1-02',
          title: 'A Dog and a Ball',
          level: 'a1',
          type: 'história',
          vocab: ['dog', 'ball', 'runs', 'park', 'girl'],
          scenes: [
            {
              image: '',
              image_desc: 'A girl and a dog in a green park on a sunny day',
              text: 'A girl is in the park.\nShe has a dog.',
              audio_text: 'A girl is in the park. She has a dog.',
              hint: 'Nesta cena: uma garota está em um parque. Ela tem um cachorro com ela.\n\n— park = parque\n— she has = ela tem',
            },
            {
              image: '',
              image_desc: 'A girl throwing a red ball and a dog running after it',
              text: 'The girl has a ball.\nShe throws the ball.\nThe dog runs.',
              audio_text: 'The girl has a ball. She throws the ball. The dog runs.',
              hint: 'Nesta cena: a garota jogou a bola longe. O cachorro correu atrás dela.\n\n— throws = joga, lança\n— runs = corre',
            },
            {
              image: '',
              image_desc: 'A happy dog bringing the ball back to the girl',
              text: 'The dog brings the ball back.\nThe dog is happy.\nThe girl is happy too.',
              audio_text: 'The dog brings the ball back. The dog is happy. The girl is happy too.',
              hint: 'Nesta cena: o cachorro trouxe a bola de volta. Os dois estão felizes.\n\n— brings back = traz de volta\n— too = também',
            },
          ],
          questions: [
            {
              q: 'Where does the história take place?',
              type: 'detail',
              options: ['At home', 'In the park', 'At school', 'On the street'],
              answer: 1,
              feedback: '"A girl is in the park." — toda a história acontece no parque.',
            },
            {
              q: 'Why does the dog run?',
              type: 'inference',
              options: ['He is scared', 'He wants to go home', 'The girl threw the ball', 'He sees another dog'],
              answer: 2,
              feedback: 'A garota jogou a bola e o cachorro correu atrás. "She throws the ball. The dog runs."',
            },
            {
              q: 'At the end, how do BOTH the girl and the dog feel?',
              type: 'detail',
              options: ['Tired', 'Sad', 'Happy', 'Bored'],
              answer: 2,
              feedback: '"The dog is happy. The girl is happy too." — os dois estão felizes no final.',
            },
          ],
        },

        // ── HISTÓRIA 3 — A2 ──────────────────────────────────────
        {
          id: 'ci-a2-01',
          title: 'The Nova Neighbour',
          level: 'a2',
          type: 'história',
          vocab: ['neighbour', 'moved', 'knocked', 'welcomed', 'friend'],
          scenes: [
            {
              image: '',
              image_desc: 'A moving truck in front of a house, a woman watching from her window',
              text: 'A new family moved into the house next door.\nMaria watched from her window.',
              audio_text: 'A new family moved into the house next door. Maria watched from her window.',
              hint: 'Nesta cena: uma família nova chegou na casa ao lado. Maria está olhando pela janela — ela está curiosa.\n\n— moved into = se mudou para\n— next door = ao lado\n— watched = observou',
            },
            {
              image: '',
              image_desc: 'A woman knocking on a door holding a cake',
              text: 'The next day, Maria went to say hello.\nShe knocked on the door and smiled.',
              audio_text: 'The next day, Maria went to say hello. She knocked on the door and smiled.',
              hint: 'Nesta cena: no dia seguinte, Maria foi até a casa da vizinha. Ela bateu na porta sorrindo — ela quer ser amiga.\n\n— the next day = no dia seguinte\n— knocked = bateu (na porta)\n— smiled = sorriu',
            },
            {
              image: '',
              image_desc: 'Two women sitting at a kitchen table drinking coffee and talking',
              text: 'The neighbour opened the door.\n"Come in!" she said.\nThey had coffee and talked for a long time.',
              audio_text: 'The neighbour opened the door. Come in, she said. They had coffee and talked for a long time.',
              hint: 'Nesta cena: a vizinha convidou Maria para entrar. Elas tomaram café e conversaram muito tempo.\n\n— come in = entre, venha entrar\n— for a long time = por muito tempo',
            },
            {
              image: '',
              image_desc: 'Two women waving goodbye at the door, both smiling',
              text: 'Maria went home feeling happy.\nShe had a new friend.',
              audio_text: 'Maria went home feeling happy. She had a new friend.',
              hint: 'Nesta cena: Maria foi para casa feliz. Ela fez uma nova amiga hoje.\n\n— feeling happy = sentindo-se feliz\n— new friend = nova amiga',
            },
          ],
          questions: [
            {
              q: "Why did Maria go to the neighbour's house?",
              type: 'inference',
              options: ['She needed to borrow something', 'She wanted to complain about the noise', 'She wanted to meet the new family', 'She was lost'],
              answer: 2,
              feedback: '"Maria went to say hello" — ela foi se apresentar e conhecer a família nova. É um ato de gentileza.',
            },
            {
              q: 'What happened after the neighbour opened the door?',
              type: 'sequence',
              options: ['Maria went home immediately', 'They had coffee and talked', 'Maria gave her a cake', 'They went to the park'],
              answer: 1,
              feedback: '"Come in! They had coffee and talked for a long time." — a sequência é: porta abriu → café → conversa.',
            },
            {
              q: 'What do you think Maria will do next week?',
              type: 'inference',
              options: ['She will move to another city', 'She will never visit again', 'She will probably visit her new friend again', 'She will forget about the neighbour'],
              answer: 2,
              feedback: 'A história termina com "she had a new friend" — quando fazemos uma nova amiga, geralmente continuamos nos encontrando.',
            },
            {
              q: 'Which word best describes Maria?',
              type: 'inference',
              options: ['Shy', 'Friendly', 'Angry', 'Lazy'],
              answer: 1,
              feedback: 'Maria foi até a vizinha para dizer olá, bateu na porta sorrindo e fez uma amiga. Ela é uma pessoa amigável — "friendly".',
            },
          ],
        },
      ];

      // Study Methods
      const METHODS = [
        {
          id: 'ci',
          name: 'Comprehensible Input',
          icon: '🧠',
          tag: 'Immersion',
          tagColor: '#1d6fa4',
          author: 'Stephen Krashen',
          level: 'Todos os níveis',
          summary: 'Você adquire uma língua quando é exposto a conteúdo que compreende quase totalmente — mas não 100%. O i+1 de Krashen.',
          content: {
            intro: `<strong>Input Compreensível</strong> é o método mais fundamentado cientificamente para a aquisição de idiomas. Foi desenvolvido pelo linguista Stephen Krashen na década de 1980 e continua sendo a base de como os pesquisadores compreendem a aprendizagem de línguas.`,

            concept: `A ideia central é simples: <strong>você não aprende um idioma estudando sobre ele — você o adquire ao ser exposto a ele</strong>. E, para que essa exposição funcione, o conteúdo precisa ser <em>compreensível</em> — você entende a maior parte dele, mas ainda encontra novas estruturas e palavras.`,

            formula: {
              label: 'The i+1 formula',
              items: [
                { symbol: 'i', desc: 'Your current level of comprehension' },
                { symbol: '+1', desc: 'One step beyond what you already know' },
                {
                  symbol: 'i+1',
                  desc: 'The ideal acquisition zone — challenging enough to teach, accessible enough to understand',
                },
              ],
            },

            rules: [
              {
                title: 'Compreensão acima de tudo',
                body: 'Se você não está entendendo, não está adquirindo. O objetivo não é se expor ao máximo possível de inglês — é se expor a um inglês que você consegue acompanhar. Uma série com legendas da qual você entende 80% vale mais do que um podcast do qual você entende 20%.',
              },
              {
                title: 'Quantidade importa',
                body: 'Krashen estima que milhares de horas de input sejam necessárias para fluência. Não há atalho — mas o IC torna esse tempo agradável porque você consome conteúdo que realmente gosta.',
              },
              {
                title: 'Gramática vem naturalmente',
                body: 'Você não precisa estudar explicitamente todas as regras. Ao ser exposto repetidamente a estruturas corretas em contexto, seu cérebro as internaliza — o mesmo processo que uma criança usa para aprender seu idioma nativo.',
              },
              {
                title: 'A ansiedade bloqueia a aquisição.',
                body: 'Krashen chama isso de Filtro Afetivo — um filtro emocional que bloqueia a entrada de informações quando você está ansioso ou com medo de cometer erros. Quanto mais relaxado e curioso você estiver, mais você absorve.',
              },
            ],

            practice: [
              {
                level: 'A1–A2',
                icon: '📺',
                title: 'Simple animated shows',
                desc: 'Peppa Pig, Dora the Explorer, Disney+ with English audio and English subtitles. Sounds basic — it works.',
              },
              {
                level: 'A2–B1',
                icon: '📖',
                title: 'Graded Readers',
                desc: 'Simplified books written for your level. Oxford Bookworms and Penguin Readers have excellent series from A1 to C1.',
              },
              {
                level: 'B1–B2',
                icon: '🎬',
                title: 'Series with English subtitles',
                desc: 'Friends, The Office, Arrested Development. Comedies work best early on — contextual humour reinforces memorisation.',
              },
              {
                level: 'B1–B2',
                icon: '🎙️',
                title: 'Learner podcasts',
                desc: "ESL Pod, 6 Minute English (BBC), Luke's English Podcast. Slower speech, controlled vocabulary.",
              },
              {
                level: 'B2–C1',
                icon: '📰',
                title: 'Native content',
                desc: 'Novas, YouTube without subtitles, audiobooks. When you get here, anything you enjoy in English becomes study material.',
              },
              {
                level: 'Todos os níveis',
                icon: '🎮',
                title: 'Games in English',
                desc: "Text-heavy RPGs like Baldur's Gate, The Witcher, Disco Elysium. Full immersion with visual context aiding comprehension.",
              },
            ],

            myths: [
              {
                myth: '"I need to understand every word"',
                truth: 'No. You need to understand the general context. Unknown words are acquired through context — forcing every word into the dictionary breaks the flow.',
              },
              {
                myth: '"Studying grammar is more efficient"',
                truth: "Explicit grammar helps organise what you've already absorbed. Alone, without input, it produces speakers who know rules but can't hold a conversation.",
              },
              {
                myth: '"I need a teacher to progress"',
                truth: 'Quality input is the engine. A teacher accelerates and corrects — but hours of daily CI outperform a weekly class with no input in between.',
              },
              {
                myth: '"My English is already too good for this"',
                truth: 'Krashen studied this across all levels. Even advanced speakers improve with massive input — especially vocabulary and idiomatic expressions.',
              },
            ],

            log_placeholder: "Log what you're currently consuming:\n\nEx:\n— Watching: The Bear (series) — understanding ~70%, using PT subtitles on the hard parts\n— Leitura: Oxford Bookworms Level 3 — pretty comfortable, will move up to Level 4\n— Listening: 6 Minute English BBC — great level for me right now",
          },
        },
        {
          id: 'sm',
          name: 'Sentence Mining',
          icon: '⛏️',
          tag: 'Active Acquisition',
          tagColor: '#7b3fa0',
          author: 'Based on SRS research',
          level: 'A2 em diante',
          summary: 'Encontre frases em conteúdo real que você quase entende. Estude essas frases — não palavras isoladas.',
          content: {
            intro: `<strong>Sentence Mining</strong> is the practice of finding sentences from real English content — series, books, podcasts — that you almost understand, and turning them into study material. The sentence provides the context. The context makes the meaning stick.`,
            concept: `Instead of studying word lists, you study <em>sentences you have already encountered in the wild</em>. This means the vocabulary is always connected to a real moment — a scene, a character, an emotion. That connection is what makes it stay in your memory.`,
            rules: [
              {
                title: 'One unknown per sentence',
                body: "The ideal mined sentence has exactly one word or structure you don't know. Everything else is familiar — so the context helps your brain work out the meaning naturally.",
              },
              {
                title: 'The source matters',
                body: 'Mine from content you actually enjoy. A sentence from a series you love carries emotional weight. That emotion is memory fuel. Textbook sentences have no weight.',
              },
              {
                title: "You don't need to translate",
                body: 'The goal is to understand the sentence as a whole, not to find the Portuguese equivalent of each word. Trust the context. Trust the image in your head when you hear it.',
              },
              {
                title: 'Repetition does the work',
                body: 'You will see the same word in many different sentences over time. Each encounter deepens the understanding. Sentence Mining works best when combined with regular review.',
              },
            ],
            log_placeholder: 'Log sentences you mined today:\n\nEx:\n— "I\'m not sure I follow you." (The Office, S2E4) → unknown: "follow" in this context\n— "She took it personally." (book) → unknown: "personally"\n— "It doesn\'t add up." (podcast) → great idiom, want to remember this',
          },
        },
        {
          id: 'la',
          name: 'Lexical Approach',
          icon: '🧩',
          tag: 'Chunk-Based Learning',
          tagColor: '#c4922a',
          author: 'Michael Lewis (1993)',
          level: 'Todos os níveis',
          summary: 'Language is not grammar + words. Language is chunks — ready-made patterns that native speakers store and retrieve as whole units.',
          content: {
            intro: `The <strong>Lexical Approach</strong> was developed by linguist Michael Lewis in 1993. Its central claim is that language is not built from grammar rules applied to isolated words — it is built from <em>chunks</em>: multi-word units that native speakers learn, store, and use as complete patterns.`,
            concept: `When a native speaker says <em>"I'd like to..."</em> or <em>"Have you ever..."</em>, they are not constructing those phrases from grammar rules in real time. They are <strong>retrieving a stored pattern</strong> and filling in the variable parts. The Lexical Approach teaches you to do the same.`,
            rules: [
              {
                title: 'Chunks over words',
                body: 'Never learn a word in isolation. Always learn the pattern it lives in. Not "like" — but "I\'d like to...", "Would you like...?", "I really like the way...".',
              },
              {
                title: 'Frequency guides priority',
                body: 'Focus on the patterns that appear most in real English — not academic or formal structures. "What do you..." appears thousands of times more than "Whom did you...".',
              },
              {
                title: 'Variation builds fluency',
                body: 'Once you own a pattern, you vary the slot. "I have a problem / I have a question / I have an idea." The frame stays fixed — only the chunk changes. This is how fluency works.',
              },
              {
                title: 'Notice, then use',
                body: 'When you encounter a pattern in real English, pause and notice it. Then try to produce a variation. Noticing + producing is the acquisition loop.',
              },
            ],
            log_placeholder: 'Log chunks you noticed today:\n\nEx:\n— "I was wondering if..." (email)\n— "It turns out that..." (podcast)\n— "There\'s no way..." (series)\n— "What are you up to?" (conversation)',
          },
        },
        {
          id: 'vp',
          name: 'Verb Patterns',
          icon: '🔗',
          tag: 'Pattern Recognition',
          tagColor: '#1d6fa4',
          author: 'Cognitive Linguistics',
          level: 'A2 em diante',
          summary: "Verbs pull other verbs. You don't memorise rules — you recognise recurring patterns and internalise how verbs chain together in real English.",
          content: {
            intro: `<strong>Verb Patterns & Verb Chains</strong> is a system for learning English through the automatic recognition of verbal structures — not through memorised grammar rules. The central insight is simple: <em>verbs pull other verbs</em>. Every time a verb appears in a sentence, it tends to attract a specific type of continuation.`,
            concept: `Instead of learning isolated verbs, you learn <strong>how verbs behave in the wild</strong> — which patterns they belong to, what follows them, and why that changes the meaning. Once you internalise a pattern, you stop analysing and start speaking. The goal is automatic recognition, not conscious rule application.`,
            rules: [
              {
                title: 'Patterns, not rules',
                body: 'You don\'t need to memorise "verb + to-infinitive vs verb + gerund". You need to see the same pattern enough times that your brain stores it as a chunk. Exposure + repetition = automaticity.',
              },
              {
                title: 'Verbs have families',
                body: 'Want, need, plan, decide, hope, and expect all belong to the same family — they all pull "to + verb". Once you know one member, you start recognising the whole family in context.',
              },
              {
                title: 'Context reveals meaning',
                body: 'Mixed patterns — "remember to do" vs "remember doing" — only make sense in context. Never study them in isolation. Always see them in a complete sentence with a situation attached.',
              },
              {
                title: 'Repetition across contexts',
                body: 'The goal is to see the same pattern in many different sentences and sources. Each encounter reinforces the pattern at a deeper level. Ten sentences beat one rule every time.',
              },
            ],
            categories: [
              {
                id: 'intention',
                label: 'Intention Patterns',
                color: '#1d6fa4',
                icon: '🎯',
                desc: 'verb + to + verb',
                explain_pt: 'Verbos de intenção geralmente puxam "to + verbo" depois deles. Quando você quer, precisa, planeja ou decide fazer algo — use esta estrutura.',
                verbs: ['want', 'need', 'plan', 'decide', 'hope', 'expect', 'choose', 'refuse', 'agree', 'offer'],
                examples: [
                  { sentence: 'I want to go home.', verb: 'want', highlight: 'want to go' },
                  {
                    sentence: 'She needs to study more.',
                    verb: 'need',
                    highlight: 'needs to study',
                  },
                  {
                    sentence: 'They plan to travel next year.',
                    verb: 'plan',
                    highlight: 'plan to travel',
                  },
                  {
                    sentence: 'He decided to leave early.',
                    verb: 'decide',
                    highlight: 'decided to leave',
                  },
                  { sentence: 'We hope to win the game.', verb: 'hope', highlight: 'hope to win' },
                  {
                    sentence: 'She chose to stay quiet.',
                    verb: 'choose',
                    highlight: 'chose to stay',
                  },
                  {
                    sentence: 'He refused to apologise.',
                    verb: 'refuse',
                    highlight: 'refused to apologise',
                  },
                  {
                    sentence: 'They agreed to meet at 8.',
                    verb: 'agree',
                    highlight: 'agreed to meet',
                  },
                ],
              },
              {
                id: 'experience',
                label: 'Experience Patterns',
                color: '#2d6a4f',
                icon: '🌱',
                desc: 'verb + -ing',
                explain_pt: 'Verbos que expressam gosto, experiência ou conclusão de ação puxam o gerúndio (-ing). Quando você termina, evita, aprecia ou sugere algo — a ação seguinte fica em -ing.',
                verbs: ['enjoy', 'finish', 'avoid', 'stop', 'suggest', 'keep', 'miss', 'mind', 'consider', 'practise'],
                examples: [
                  {
                    sentence: 'I enjoy playing guitar.',
                    verb: 'enjoy',
                    highlight: 'enjoy playing',
                  },
                  {
                    sentence: 'She finished working at 6.',
                    verb: 'finish',
                    highlight: 'finished working',
                  },
                  {
                    sentence: 'He avoids talking about it.',
                    verb: 'avoid',
                    highlight: 'avoids talking',
                  },
                  {
                    sentence: 'They stopped smoking last year.',
                    verb: 'stop',
                    highlight: 'stopped smoking',
                  },
                  {
                    sentence: 'She suggested waiting outside.',
                    verb: 'suggest',
                    highlight: 'suggested waiting',
                  },
                  {
                    sentence: "Keep trying — you're close.",
                    verb: 'keep',
                    highlight: 'Keep trying',
                  },
                  {
                    sentence: 'I miss living near the sea.',
                    verb: 'miss',
                    highlight: 'miss living',
                  },
                  {
                    sentence: 'Do you mind waiting a moment?',
                    verb: 'mind',
                    highlight: 'mind waiting',
                  },
                ],
              },
              {
                id: 'people',
                label: 'People Involvement',
                color: '#7b3fa0',
                icon: '👥',
                desc: 'verb + person + to + verb',
                explain_pt: 'Alguns verbos inserem uma pessoa entre dois verbos. Você diz ao alguém para fazer algo, pede que alguém faça algo, quer que alguém faça algo. A estrutura é: verbo + pessoa + to + ação.',
                verbs: ['tell', 'ask', 'want', 'advise', 'expect', 'remind', 'encourage', 'allow', 'invite', 'warn'],
                examples: [
                  {
                    sentence: 'She told me to wait outside.',
                    verb: 'tell',
                    highlight: 'told me to wait',
                  },
                  {
                    sentence: 'I asked him to leave.',
                    verb: 'ask',
                    highlight: 'asked him to leave',
                  },
                  {
                    sentence: 'He wants you to stay.',
                    verb: 'want',
                    highlight: 'wants you to stay',
                  },
                  {
                    sentence: 'They advised her to study.',
                    verb: 'advise',
                    highlight: 'advised her to study',
                  },
                  {
                    sentence: 'She reminded me to call.',
                    verb: 'remind',
                    highlight: 'reminded me to call',
                  },
                  {
                    sentence: 'He encouraged us to keep going.',
                    verb: 'encourage',
                    highlight: 'encouraged us to keep',
                  },
                  {
                    sentence: 'They allowed him to speak.',
                    verb: 'allow',
                    highlight: 'allowed him to speak',
                  },
                  {
                    sentence: 'She warned him not to go.',
                    verb: 'warn',
                    highlight: 'warned him not to go',
                  },
                ],
              },
              {
                id: 'mixed',
                label: 'Mixed Patterns',
                color: '#8b1a1a',
                icon: '⚡',
                desc: 'meaning changes with structure',
                explain_pt: 'Atenção: alguns verbos mudam completamente de significado dependendo da estrutura que os segue. "Remember doing" = lembrar de ter feito algo no passado. "Remember to do" = lembrar de fazer algo no futuro. Sempre aprenda em contexto.',
                verbs: ['remember', 'forget', 'stop', 'try', 'regret', 'mean'],
                examples: [
                  {
                    sentence: 'I remember meeting her before.',
                    verb: 'remember',
                    highlight: 'remember meeting',
                    note: '(past experience)',
                  },
                  {
                    sentence: 'Remember to call me tomorrow.',
                    verb: 'remember',
                    highlight: 'Remember to call',
                    note: '(future task)',
                  },
                  {
                    sentence: 'He stopped smoking.',
                    verb: 'stop',
                    highlight: 'stopped smoking',
                    note: '(quit permanently)',
                  },
                  {
                    sentence: 'He stopped to smoke.',
                    verb: 'stop',
                    highlight: 'stopped to smoke',
                    note: '(paused in order to)',
                  },
                  {
                    sentence: 'Try adding more salt.',
                    verb: 'try',
                    highlight: 'Try adding',
                    note: '(experiment)',
                  },
                  {
                    sentence: 'Try to be on time.',
                    verb: 'try',
                    highlight: 'Try to be',
                    note: '(make an effort)',
                  },
                  {
                    sentence: 'I forgot telling you.',
                    verb: 'forget',
                    highlight: 'forgot telling',
                    note: "(don't recall doing)",
                  },
                  {
                    sentence: "Don't forget to lock the door.",
                    verb: 'forget',
                    highlight: 'forget to lock',
                    note: '(future task)',
                  },
                ],
              },
            ],
            log_placeholder: 'Log verb patterns you noticed today:\n\nEx:\n— "She agreed to help" (series) → agree + to + verb\n— "He avoided answering" (book) → avoid + -ing\n— "I told her to wait" (conversation) → tell + person + to + verb',
          },
        },
        {
          id: 'cf',
          name: 'Connectors & Flow',
          icon: '🔀',
          tag: 'Discourse Logic',
          tagColor: '#52796f',
          author: 'Discourse Analysis',
          level: 'A2 em diante',
          summary: 'Connectors are not just words — they are logical tools. Learn what function each connector performs inside a flow of thought, and your ideas will connect naturally.',
          content: {
            intro: `<strong>Connectors & Flow</strong> teaches you how to link ideas in English the way native speakers do — not by memorising lists of connectors, but by understanding the <em>logical function</em> each one performs. Every connector serves a purpose: it adds, contrasts, explains a cause, or draws a conclusion.`,
            concept: `When you understand why a connector is used — not just what it means — you stop translating and start building. A native speaker does not choose "however" because they memorised it. They choose it because they know it signals a <strong>contrast or unexpected turn</strong>. That functional awareness is what this system builds.`,
            rules: [
              {
                title: 'Function first, word second',
                body: 'Before thinking of which connector to use, ask: what is the relationship between these two ideas? Are they adding? Contrasting? Explaining a cause? Concluding? The function guides the choice.',
              },
              {
                title: 'Position matters',
                body: '"However" at the start of a sentence signals a written/formal contrast. "But" in the middle is conversational. "Although" introduces a subordinate clause. Same function, different register and position — learn them in context.',
              },
              {
                title: 'Never translate directly',
                body: '"Because" is not simply "porque". "Since" can express cause too, but with a slightly different nuance. "So" creates a result, but "therefore" is more formal. Context and register determine the choice.',
              },
              {
                title: 'Read and notice',
                body: 'The fastest way to internalise connectors is to notice them while reading and listening. When you see "however", pause and identify what contrast it is marking. Active noticing builds automatic production.',
              },
            ],
            categories: [
              {
                id: 'addition',
                label: 'Addition',
                color: '#1d6fa4',
                icon: '➕',
                desc: 'Adding information',
                explain_pt: 'Conectores de adição acrescentam uma nova informação sem mudar ou contradizer o que foi dito antes. Pense neles como uma "segunda camada" da mesma ideia.',
                connectors: [
                  {
                    word: 'and',
                    register: 'neutral',
                    position: 'mid-sentence',
                    example: 'She works full-time and studies at night.',
                  },
                  {
                    word: 'also',
                    register: 'neutral',
                    position: 'mid-sentence',
                    example: 'I enjoy cooking. I also like baking.',
                  },
                  {
                    word: 'besides',
                    register: 'informal',
                    position: 'sentence-start',
                    example: "Besides, it's too late to change anything.",
                  },
                  {
                    word: 'furthermore',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'Furthermore, the data supports this conclusion.',
                  },
                  {
                    word: 'in addition',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'In addition, the team lacked proper training.',
                  },
                  {
                    word: 'moreover',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'Moreover, costs have continued to rise.',
                  },
                  {
                    word: 'as well as',
                    register: 'neutral',
                    position: 'mid-sentence',
                    example: 'She speaks French as well as Spanish.',
                  },
                  {
                    word: 'not only... but also',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'Not only did he apologise, but he also fixed it.',
                  },
                ],
              },
              {
                id: 'contrast',
                label: 'Contrast',
                color: '#8b1a1a',
                icon: '⚖️',
                desc: 'Opposition / unexpected turn',
                explain_pt: 'Conectores de contraste mostram que a segunda ideia vai contra a expectativa criada pela primeira. Use-os quando você quer surpreender, contradizer ou mostrar diferença.',
                connectors: [
                  {
                    word: 'but',
                    register: 'neutral',
                    position: 'mid-sentence',
                    example: 'I was tired, but I kept going.',
                  },
                  {
                    word: 'however',
                    register: 'formal/neutral',
                    position: 'sentence-start',
                    example: 'The plan looked good. However, it failed.',
                  },
                  {
                    word: 'although',
                    register: 'neutral',
                    position: 'sentence-start or mid',
                    example: 'Although it rained, we had fun.',
                  },
                  {
                    word: 'even though',
                    register: 'neutral',
                    position: 'sentence-start or mid',
                    example: 'Even though she studied hard, she failed.',
                  },
                  {
                    word: 'on the other hand',
                    register: 'neutral',
                    position: 'sentence-start',
                    example: 'On the other hand, some people disagree.',
                  },
                  {
                    word: 'despite',
                    register: 'neutral',
                    position: 'sentence-start or mid',
                    example: 'Despite the rain, the event continued.',
                  },
                  {
                    word: 'whereas',
                    register: 'formal',
                    position: 'mid-sentence',
                    example: 'He is patient, whereas she acts quickly.',
                  },
                  {
                    word: 'nevertheless',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'It was risky. Nevertheless, we tried.',
                  },
                ],
              },
              {
                id: 'cause',
                label: 'Cause & Effect',
                color: '#c4922a',
                icon: '⚡',
                desc: 'Reason or consequence',
                explain_pt: 'Estes conectores explicam o motivo (causa) ou a consequência (efeito) de algo. "Because" e "since" introduzem a causa. "So", "therefore" e "as a result" introduzem o resultado.',
                connectors: [
                  {
                    word: 'because',
                    register: 'neutral',
                    position: 'mid-sentence',
                    example: 'I stayed home because I was sick.',
                  },
                  {
                    word: 'since',
                    register: 'neutral/formal',
                    position: 'sentence-start or mid',
                    example: "Since you're here, let's start.",
                  },
                  {
                    word: 'so',
                    register: 'informal',
                    position: 'mid-sentence',
                    example: 'It was raining, so we stayed inside.',
                  },
                  {
                    word: 'therefore',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'The data was wrong. Therefore, we revised it.',
                  },
                  {
                    word: 'as a result',
                    register: 'neutral/formal',
                    position: 'sentence-start',
                    example: 'As a result, profits increased.',
                  },
                  {
                    word: 'consequently',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'Consequently, the project was cancelled.',
                  },
                  {
                    word: 'due to',
                    register: 'formal',
                    position: 'sentence-start or mid',
                    example: 'Due to bad weather, the flight was delayed.',
                  },
                  {
                    word: 'thus',
                    register: 'formal',
                    position: 'mid-sentence or start',
                    example: 'The test was cancelled, thus saving everyone time.',
                  },
                ],
              },
              {
                id: 'conclusion',
                label: 'Conclusion',
                color: '#52796f',
                icon: '🎯',
                desc: 'Summary / closing thought',
                explain_pt: 'Conectores de conclusão encerram um raciocínio ou resumem o que foi dito. São muito usados em argumentos, apresentações e escrita formal, mas também aparecem na fala natural.',
                connectors: [
                  {
                    word: 'finally',
                    register: 'neutral',
                    position: 'sentence-start',
                    example: "Finally, I'd like to thank everyone.",
                  },
                  {
                    word: 'in conclusion',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'In conclusion, the results were positive.',
                  },
                  {
                    word: 'to sum up',
                    register: 'neutral',
                    position: 'sentence-start',
                    example: 'To sum up, we need a new strategy.',
                  },
                  {
                    word: 'in short',
                    register: 'neutral',
                    position: 'sentence-start',
                    example: "In short, it didn't work out.",
                  },
                  {
                    word: 'all in all',
                    register: 'informal/neutral',
                    position: 'sentence-start',
                    example: 'Todas in all, it was a great experience.',
                  },
                  {
                    word: 'overall',
                    register: 'neutral',
                    position: 'sentence-start',
                    example: 'Overall, the team performed well.',
                  },
                  {
                    word: 'in summary',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'In summary, three key points emerged.',
                  },
                  {
                    word: 'to conclude',
                    register: 'formal',
                    position: 'sentence-start',
                    example: 'To conclude, further research is needed.',
                  },
                ],
              },
            ],
            log_placeholder: 'Log connectors you noticed today:\n\nEx:\n— "However, the results were different" (article) → contrast\n— "As a result, sales increased" (podcast) → cause & effect\n— "Not only... but also" (speech) → addition (formal)',
          },
        },
        {
          id: 'srs',
          name: 'Adaptive SRS',
          icon: '🔁',
          tag: 'Spaced Repetition',
          tagColor: '#2d6a4f',
          author: 'SRS + Comprehensible Input',
          level: 'Todos os níveis',
          summary: 'Enter any word or expression. The system builds a contextual study deck and adapts repetition to your performance — more exposure when you struggle, less when you dominate.',
        },
        {
          id: 'ls',
          name: 'Listening & Shadowing',
          icon: '🎧',
          tag: 'Active Immersion',
          tagColor: '#1d6fa4',
          author: 'Shadowing Method',
          level: 'A2 em diante',
          summary: "You don't learn English by listening or repeating alone. You learn through a cycle: hear → recognise → reproduce → adjust. Shadowing builds fluency from the inside out.",
          content: {
            intro: `<strong>Listening & Shadowing</strong> is a system for developing both listening comprehension and spoken fluency through exposure to real English audio, guided repetition, and active imitation of natural speech patterns.`,
            concept: `The goal is not to translate what you hear. The goal is to <em>understand and reproduce the language as it is actually spoken</em> — including rhythm, intonation, natural pauses, and common reductions. Most learners hear words. A fluent speaker hears <strong>chunks and flow</strong>.`,
            phases: [
              {
                icon: '📋',
                step: '1',
                label: 'Context Setup',
                color: '#1d6fa4',
                desc: 'Before listening, activate the vocabulary and topic. Reduce cognitive load so your brain can focus on flow, not words.',
              },
              {
                icon: '👂',
                step: '2',
                label: 'Active Listening',
                color: '#2d6a4f',
                desc: 'Listen to short clips. Focus on chunks, not isolated words. Pause and replay as needed. No translation.',
              },
              {
                icon: '🗣️',
                step: '3',
                label: 'Shadowing',
                color: '#7b3fa0',
                desc: 'Repeat the audio trying to copy rhythm, intonation, speed, and natural reductions. Simultaneous or delayed.',
              },
              {
                icon: '🔁',
                step: '4',
                label: 'Feedback Loop',
                color: '#8b1a1a',
                desc: 'Identify what you understood and what blocked you. Revisit difficult sections. Reinforce without breaking flow.',
              },
            ],
            rules: [
              {
                title: 'Never translate while listening',
                body: "Translation is a second language task that interrupts real-time comprehension. Train your brain to go directly from sound to meaning. It takes time — it's worth it.",
              },
              {
                title: 'Focus on flow, not words',
                body: 'Native speakers don\'t say "I am going to". They say "I\'m gonna". "Did you" becomes "didja". "Want to" becomes "wanna". These reductions are not mistakes — they are the language.',
              },
              {
                title: 'Shadow at your level',
                body: "Find audio where you understand 60–80%. Less than that and shadowing becomes noise mimicry. More than that and there's no challenge. The sweet spot is productive struggle.",
              },
              {
                title: 'Repetition is the method',
                body: 'One clip shadowed twenty times beats twenty clips shadowed once. Deep repetition is how rhythm and intonation transfer from the recording into your own speech.',
              },
            ],
            log_placeholder: 'Log your listening & shadowing sessions:\n\nEx:\n— The Bear S1E1 — shadowed the kitchen scene 3x\n— 6 Minute English BBC — reconstructed the main idea correctly\n— Podcast: felt the rhythm improving on second repeat',
          },
        },
        {
          id: 'op',
          name: 'Output Practice',
          icon: '🗣️',
          tag: 'Active Production',
          tagColor: '#c4922a',
          author: 'Output Hypothesis — Merrill Swain',
          level: 'A2 em diante',
          summary: 'Comprehension alone does not produce fluency. When you try to produce language, you notice what you cannot yet say — and that noticing is the engine of real acquisition.',
          content: {
            intro: `<strong>Output Practice</strong> is the system that transforms passive knowledge into active skill. You stop only understanding English and start <em>creating</em> with it — responses, opinions, descriptions, and conversations — using what you have right now.`,
            concept: `The <strong>Output Hypothesis</strong>, developed by linguist Merrill Swain, proposes that producing language forces you to notice gaps you never noticed while only reading or listening. When you try to say something and cannot, that gap becomes visible — and visible gaps get filled. That is how output accelerates acquisition.`,
            areas: [
              {
                icon: '🔁',
                label: 'Retell',
                color: '#1d6fa4',
                desc: 'After consuming content, explain what happened in your own words. Retrieval + reorganisation = deep encoding.',
              },
              {
                icon: '💬',
                label: 'Respond',
                color: '#2d6a4f',
                desc: 'Answer questions about a situation. Build spontaneous responses without preparation.',
              },
              {
                icon: '✍️',
                label: 'Create',
                color: '#c4922a',
                desc: 'Take a structure and make it yours. Reuse chunks. Build creativity and automaticity at the same time.',
              },
              {
                icon: '🔍',
                label: 'Compare',
                color: '#7b3fa0',
                desc: 'Compare your response to a natural model. Notice the difference. Learn what fluency actually sounds like.',
              },
            ],
            rules: [
              {
                title: 'Accuracy is not the goal — communication is',
                body: 'The goal of every output exercise is to express an idea, not to produce perfect grammar. Fluency comes first; accuracy follows with exposure and feedback.',
              },
              {
                title: 'The gap is the lesson',
                body: 'When you try to say something and cannot, that moment is the most valuable in language learning. Do not skip it. Notice it, find the language, and try again.',
              },
              {
                title: 'Use what you have',
                body: 'Do not wait until you "know enough". Use the chunks, patterns, and words you already have. Imperfect output that communicates is infinitely more useful than perfect silence.',
              },
              {
                title: 'Produce daily, even for one minute',
                body: 'One minute of daily output production beats an occasional hour. The habit of producing — even imperfect, even short — is what builds the automatic connection between thought and language.',
              },
            ],
            log_placeholder: 'Log your output sessions:\n\nEx:\n— Feynman Challenge: explained "Persona 5" for 2 min — noticed I couldn\'t say "plot twist" and "moral choices"\n— Chunk Challenge: made 5 sentences with "I ended up..."\n— Dialogue: continued a conversation about plans — felt natural',
          },
        },
      ];

