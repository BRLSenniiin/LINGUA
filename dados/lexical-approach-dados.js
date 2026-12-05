      // ═══════════════════════════════════
      // LEXICAL APPROACH DATABASE
      // ═══════════════════════════════════
      // Estrutura de cada grupo de chunks:
      // id, anchor (estrutura base), level, frequency (1-5, 5 = mais frequente),
      // focus_verb (verbo âncora), color,
      // explanation_pt (explicação PT-BR da estrutura),
      // slots: array de slots variáveis { label, options[] }
      // examples: frases completas de exemplo
      // madlibs: variações pré-montadas para o minigame

      const LA_CHUNKS = [
        // ── TO BE ─────────────────────────────────────────────────
        {
          id: 'la-tobe-01',
          anchor: 'I am ___',
          level: 'a1',
          frequency: 5,
          focus_verb: 'to be',
          color: '#c4922a',
          explanation_pt: 'O chunk "I am ___" é o padrão mais fundamental do inglês. Você usa para descrever estado, profissão, sentimento, origem, e muito mais. O slot aceita adjetivos, substantivos com artigo, ou expressões de lugar.',
          slots: [
            {
              label: 'feeling / state',
              options: ['tired', 'happy', 'ready', 'confused', 'excited', 'bored', 'nervous', 'grateful'],
            },
            {
              label: 'profession',
              options: ['a student', 'a teacher', 'a developer', 'a designer', 'a writer'],
            },
            {
              label: 'location/situation',
              options: ['at home', 'on my way', 'in a meeting', 'at work', 'almost done'],
            },
          ],
          examples: ['I am tired today.', 'I am a developer.', 'I am on my way.', 'I am almost done.', 'I am not sure about that.'],
          madlibs: [
            { template: 'I am ___ right now.', slot: 'feeling', answer: '' },
            { template: 'I am ___ and I need help.', slot: 'situation', answer: '' },
            { template: 'I am not ___ about that.', slot: 'certain', answer: 'sure' },
          ],
        },
        {
          id: 'la-tobe-02',
          anchor: 'Are you ___?',
          level: 'a1',
          frequency: 5,
          focus_verb: 'to be',
          color: '#c4922a',
          explanation_pt: '"Are you ___?" é como você pergunta sobre o estado ou situação de outra pessoa. É usado em situações formais e informais. O slot muda completamente o tom da pergunta — pode ser cuidado, curiosidade, ou convite.',
          slots: [
            {
              label: 'state',
              options: ['okay', 'ready', 'sure', 'serious', 'alright', 'free', 'busy'],
            },
            { label: 'feeling', options: ['tired', 'hungry', 'nervous', 'excited', 'upset'] },
            {
              label: 'situation',
              options: ['coming tonight?', 'still there?', 'done yet?', 'listening?'],
            },
          ],
          examples: ['Are you okay?', 'Are you ready to go?', 'Are you sure about that?', 'Are you coming tonight?', 'Are you still there?'],
          madlibs: [
            { template: 'Are you ___ with the decision?', slot: 'state', answer: '' },
            { template: 'Are you ___ to hear this?', slot: 'feeling', answer: '' },
          ],
        },

        // ── TO HAVE ───────────────────────────────────────────────
        {
          id: 'la-have-01',
          anchor: 'I have ___',
          level: 'a1',
          frequency: 5,
          focus_verb: 'to have',
          color: '#1d6fa4',
          explanation_pt: '"I have ___" expressa posse, mas também situações e estados. Muito além de objetos — você usa esse chunk para dizer que tem um problema, uma ideia, uma pergunta, uma sensação. O slot é extremamente versátil.',
          slots: [
            {
              label: 'object / thing',
              options: ['a car', 'a dog', 'a meeting', 'a flight', 'a headache'],
            },
            {
              label: 'abstract noun',
              options: ['a question', 'an idea', 'a problem', 'a suggestion', 'a feeling'],
            },
            {
              label: 'time expression',
              options: ['time', 'no time', 'a few minutes', 'an appointment at 3'],
            },
          ],
          examples: ['I have a question.', 'I have a meeting at 2.', 'I have no idea.', 'I have a feeling this is going to be good.', 'I have time if you want to talk.'],
          madlibs: [
            { template: 'I have ___ about the project.', slot: 'abstract', answer: '' },
            { template: 'I have ___ to do tonight.', slot: 'time', answer: '' },
            { template: 'Sorry, I have ___ right now.', slot: 'time', answer: 'no time' },
          ],
        },
        {
          id: 'la-have-02',
          anchor: 'Have you ever ___?',
          level: 'a2',
          frequency: 4,
          focus_verb: 'to have',
          color: '#1d6fa4',
          explanation_pt: '"Have you ever ___?" pergunta sobre experiências de vida até agora. O slot sempre usa um verbo no past participle (forma passada irregular). É o chunk do Present Perfect experiencial — você não pergunta quando, só se aconteceu alguma vez.',
          slots: [
            {
              label: 'experience',
              options: ['been to London?', 'tried sushi?', 'seen this film?', 'met someone famous?', 'lived abroad?'],
            },
            {
              label: 'feeling',
              options: ['felt this way?', 'been so nervous?', 'fallen asleep in a meeting?'],
            },
            {
              label: 'achievement',
              options: ['run a marathon?', 'written a book?', 'cooked for 10 people?'],
            },
          ],
          examples: ['Have you ever been to Japan?', 'Have you ever tried surfing?', 'Have you ever felt completely lost?', 'Have you ever met someone and just instantly liked them?'],
          madlibs: [
            {
              template: 'Have you ever ___ something you immediately regretted?',
              slot: 'verb',
              answer: '',
            },
            { template: 'Have you ever ___ in a place like this?', slot: 'experience', answer: '' },
          ],
        },

        // ── TO DO ─────────────────────────────────────────────────
        {
          id: 'la-do-01',
          anchor: 'What do you ___?',
          level: 'a2',
          frequency: 5,
          focus_verb: 'to do',
          color: '#2d6a4f',
          explanation_pt: '"What do you ___?" é o chunk de perguntas sobre hábitos, opiniões e preferências. Essencial para conversas. O slot aceita verbos no infinitivo. Muda completamente de contexto dependendo do verbo escolhido.',
          slots: [
            {
              label: 'preference',
              options: ['think?', 'prefer?', 'recommend?', 'suggest?', 'want?'],
            },
            {
              label: 'habit',
              options: ['do for fun?', 'do on weekends?', "do when you're stressed?"],
            },
            {
              label: 'opinion',
              options: ['think about this?', 'think of his work?', 'make of that?'],
            },
          ],
          examples: ['What do you think?', 'What do you do for fun?', 'What do you recommend?', 'What do you think about this idea?', 'What do you usually do on weekends?'],
          madlibs: [
            { template: "What do you ___ when you can't sleep?", slot: 'habit', answer: '' },
            { template: 'What do you ___ about the new plan?', slot: 'opinion', answer: '' },
          ],
        },
        {
          id: 'la-do-02',
          anchor: "I don't ___",
          level: 'a1',
          frequency: 5,
          focus_verb: 'to do',
          color: '#2d6a4f',
          explanation_pt: '"I don\'t ___" é o chunk de negação de hábitos, preferências e capacidades. Um dos mais usados do inglês. O slot aceita qualquer verbo no infinitivo. Essencial para se expressar com naturalidade.',
          slots: [
            {
              label: 'habit',
              options: ['eat meat', 'drink coffee', 'watch TV', 'exercise much', 'sleep enough'],
            },
            {
              label: 'preference',
              options: ['like crowds', 'enjoy small talk', 'mind waiting', 'care about that'],
            },
            { label: 'ability', options: ['know how', 'understand why', 'speak Spanish', 'drive'] },
          ],
          examples: ["I don't eat meat.", "I don't understand why.", "I don't mind waiting.", "I don't really know how to explain it.", "I don't think that's a good idea."],
          madlibs: [
            { template: "I don't ___ very well in the mornings.", slot: 'habit', answer: '' },
            { template: "I don't ___ what you mean.", slot: 'ability', answer: 'understand' },
            { template: "I don't ___ that's fair.", slot: 'opinion', answer: 'think' },
          ],
        },

        // ── I'D LIKE / I'M GOING TO ───────────────────────────────
        {
          id: 'la-like-01',
          anchor: "I'd like to ___",
          level: 'a2',
          frequency: 4,
          focus_verb: 'would like',
          color: '#7b3fa0',
          explanation_pt: '"I\'d like to ___" é a forma educada de expressar desejo ou intenção. Muito mais natural e polido que "I want to" em contextos formais e sociais. O slot aceita verbos no infinitivo.',
          slots: [
            {
              label: 'request',
              options: ['order something', 'make a reservation', 'speak to someone', 'ask a question'],
            },
            {
              label: 'wish',
              options: ['travel more', 'learn Italian', 'write a book', 'start my own business'],
            },
            {
              label: 'social',
              options: ['thank you', 'introduce myself', 'apologise', 'propose a toast'],
            },
          ],
          examples: ["I'd like to order, please.", "I'd like to travel more.", "I'd like to thank everyone who came.", "I'd like to ask you something.", "I'd like to make a reservation for two."],
          madlibs: [
            { template: "I'd like to ___ at some point in my life.", slot: 'wish', answer: '' },
            { template: "I'd like to ___ about the schedule.", slot: 'request', answer: '' },
          ],
        },
        {
          id: 'la-going-01',
          anchor: "I'm going to ___",
          level: 'a2',
          frequency: 5,
          focus_verb: 'going to',
          color: '#52796f',
          explanation_pt: '"I\'m going to ___" expressa intenção ou plano já decidido — algo que você tem em mente fazer. Diferente do will (decisão no momento), o going to indica que você já pensou nisso. O slot aceita qualquer verbo no infinitivo.',
          slots: [
            {
              label: 'plan',
              options: ['call them back', 'take a break', 'try again', 'figure it out', 'fix this'],
            },
            {
              label: 'decision',
              options: ['stop eating sugar', 'start exercising', 'learn a new skill', 'move out'],
            },
            {
              label: 'prediction',
              options: ['be fine', 'take a while', 'need more time', 'be worth it'],
            },
          ],
          examples: ["I'm going to call them back.", "I'm going to take a break.", "I'm going to be honest with you.", "I'm going to need more time.", "I'm going to figure it out."],
          madlibs: [
            { template: "I'm going to ___ first thing tomorrow.", slot: 'plan', answer: '' },
            { template: "I'm going to ___ — I've made my decision.", slot: 'decision', answer: '' },
          ],
        },

        // ── ONE OF THE BEST ───────────────────────────────────────
        {
          id: 'la-best-01',
          anchor: "One of the best ___ I've ever ___",
          level: 'b1',
          frequency: 3,
          focus_verb: 'superlative chunk',
          color: '#8b1a1a',
          explanation_pt: 'Este chunk expressa superlativo com experiência pessoal. É uma estrutura mais avançada que usa Present Perfect ("I\'ve ever ___") para conectar com toda sua vida. O primeiro slot é um substantivo, o segundo é um past participle.',
          slots: [
            {
              label: 'noun',
              options: ['films', 'books', 'meals', 'decisions', 'places', 'conversations', 'experiences'],
            },
            {
              label: 'past participle',
              options: ['seen', 'read', 'had', 'made', 'visited', 'heard', 'been to'],
            },
          ],
          examples: ["One of the best films I've ever seen.", "One of the best decisions I've ever made.", "One of the best meals I've ever had.", "One of the best books I've ever read."],
          madlibs: [
            { template: "That was one of the best ___ I've ever ___.", slot: 'both', answer: '' },
            {
              template: "It's one of the best ___ I've ever ___ — honestly.",
              slot: 'both',
              answer: '',
            },
          ],
        },
      ];

