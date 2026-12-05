      // ═══════════════════════════════════
      // Estrutura de cada card:
      // id, level, source (de onde veio), sentence (a frase completa),
      // focus_word (palavra ou estrutura em foco), focus_type (vocabulary/structure/expression/phrasal),
      // context (situação da cena em PT-BR), explanation (explicação da palavra/estrutura em PT-BR),
      // audio_text (texto para TTS), difficulty (easy/medium/hard)

      const SM_SENTENCES = [
        // ── A1 ────────────────────────────────────────────────────
        {
          id: 'sm-a1-01',
          level: 'a1',
          source: 'Everyday English',
          sentence: 'She is looking for her keys.',
          focus_word: 'looking for',
          focus_type: 'phrasal',
          audio_text: 'She is looking for her keys.',
          context: 'Uma mulher está procurando as chaves dela antes de sair de casa.',
          explanation: '"Looking for" é um phrasal verb que significa procurar algo. Você não pode separar o significado — "look" (olhar) + "for" juntos criam um novo sentido: procurar.',
        },
        {
          id: 'sm-a1-02',
          level: 'a1',
          source: 'Everyday English',
          sentence: 'I am used to waking up early.',
          focus_word: 'used to',
          focus_type: 'structure',
          audio_text: 'I am used to waking up early.',
          context: 'Uma pessoa falando sobre sua rotina matinal — ela já está acostumada com isso.',
          explanation: '"Be used to + -ing" significa estar acostumado com algo. Diferente de "used to + verb" (que indica hábito passado). Aqui: ela já não acha difícil acordar cedo.',
        },
        {
          id: 'sm-a1-03',
          level: 'a1',
          source: 'Everyday English',
          sentence: 'The shop is closed on Sundays.',
          focus_word: 'closed',
          focus_type: 'vocabulary',
          audio_text: 'The shop is closed on Sundays.',
          context: 'Alguém verifica o horário de uma loja e descobre que ela não abre aos domingos.',
          explanation: '"Closed" = fechado. O oposto é "open" = aberto. Note: "closed on Sundays" — usamos "on" com dias da semana em inglês, nunca "in" ou "at".',
        },

        // ── A2 ────────────────────────────────────────────────────
        {
          id: 'sm-a2-01',
          level: 'a2',
          source: 'Friends — S1',
          sentence: 'Could you do me a favour?',
          focus_word: 'do me a favour',
          focus_type: 'expression',
          audio_text: 'Could you do me a favour?',
          context: 'Um personagem quer pedir ajuda a um amigo. Está sendo educado antes de fazer o pedido.',
          explanation: '"Do me a favour" = fazer um favor para mim. É uma expressão muito usada no dia a dia. "Could you" torna o pedido mais educado e menos direto que "Can you".',
        },
        {
          id: 'sm-a2-02',
          level: 'a2',
          source: 'The Office — S2',
          sentence: "I'm not sure I follow you.",
          focus_word: 'follow',
          focus_type: 'vocabulary',
          audio_text: "I'm not sure I follow you.",
          context: 'Alguém está explicando algo confuso. O ouvinte não entendeu e usa essa frase para pedir esclarecimento educadamente.',
          explanation: '"Follow" aqui não significa seguir fisicamente — significa entender o raciocínio de alguém. "I follow you" = eu estou acompanhando o que você diz, eu entendi. Muito usado em conversas.',
        },
        {
          id: 'sm-a2-03',
          level: 'a2',
          source: 'Everyday English',
          sentence: "It doesn't make sense to me.",
          focus_word: 'make sense',
          focus_type: 'expression',
          audio_text: "It doesn't make sense to me.",
          context: 'Alguém tenta explicar uma decisão, mas o ouvinte não consegue entender a lógica.',
          explanation: '"Make sense" = fazer sentido, ser lógico ou compreensível. "It makes sense" = faz sentido. "It doesn\'t make sense" = não faz sentido. Uma das expressões mais úteis do inglês cotidiano.',
        },
        {
          id: 'sm-a2-04',
          level: 'a2',
          source: 'Everyday English',
          sentence: 'She ended up staying home.',
          focus_word: 'ended up',
          focus_type: 'phrasal',
          audio_text: 'She ended up staying home.',
          context: 'Ela planejava sair, mas por algum motivo ficou em casa. As coisas não saíram como planejado.',
          explanation: '"End up + -ing" = acabar fazendo algo que não era o plano original. É uma das expressões mais naturais do inglês falado. "I ended up buying three books" = acabei comprando três livros.',
        },
        {
          id: 'sm-a2-05',
          level: 'a2',
          source: 'BBC Learning English',
          sentence: 'He took it personally.',
          focus_word: 'took it personally',
          focus_type: 'expression',
          audio_text: 'He took it personally.',
          context: 'Alguém fez um comentário geral, mas uma pessoa específica ficou ofendida — como se fosse direcionado a ela.',
          explanation: '"Take something personally" = levar algo para o lado pessoal, sentir-se ofendido por algo que não era uma crítica direta. "Don\'t take it personally" = não leve para o lado pessoal.',
        },

        // ── B1 ────────────────────────────────────────────────────
        {
          id: 'sm-b1-01',
          level: 'b1',
          source: 'The Bear — S1',
          sentence: "I'm trying to keep it together.",
          focus_word: 'keep it together',
          focus_type: 'expression',
          audio_text: "I'm trying to keep it together.",
          context: 'Um chef sob pressão enorme tenta manter a calma e continuar funcionando apesar do caos.',
          explanation: '"Keep it together" = manter o controle emocional, não desmoronar sob pressão. Usado quando alguém está no limite mas tenta continuar. "Pull yourself together" tem sentido parecido.',
        },
        {
          id: 'sm-b1-02',
          level: 'b1',
          source: 'Podcast',
          sentence: "It's worth giving it a shot.",
          focus_word: 'give it a shot',
          focus_type: 'expression',
          audio_text: "It's worth giving it a shot.",
          context: 'Alguém está indeciso sobre tentar algo novo. Um amigo encoraja: vale a pena tentar.',
          explanation: '"Give it a shot" = tentar algo, dar uma chance. Informal e muito natural. "Worth + -ing" = vale a pena fazer. Juntos: vale a pena tentar. Equivalente a "give it a try".',
        },
        {
          id: 'sm-b1-03',
          level: 'b1',
          source: 'Everyday English',
          sentence: 'She brought it up out of nowhere.',
          focus_word: 'out of nowhere',
          focus_type: 'expression',
          audio_text: 'She brought it up out of nowhere.',
          context: 'Numa conversa normal, alguém mencionou de repente um assunto completamente inesperado.',
          explanation: '"Out of nowhere" = do nada, sem aviso, de forma completamente inesperada. "Bring up" = mencionar um assunto. Juntos: ela trouxe o assunto à tona de forma inesperada.',
        },
      ];

      // Lições — cada uma tem: id, skill, level, title, type, desc, content
      const LESSONS = [
        // GRAMMAR
        {
          id: 'g-b1-present-simple',
          skill: 'grammar',
          level: 'b1',
          title: 'Present Simple vs Present Continuous',
          type: 'Gramática',
          desc: 'When to use each present tense — habits, states, and actions in progress.',
          content: {
            explanation: `The <strong>Present Simple</strong> is used for habits, routines, facts, and states. The <strong>Present Continuous</strong> is used for actions happening now, temporary situations, and future plans.`,
            chart: {
              headers: ['Tense', 'Use', 'Example'],
              rows: [
                ['Present Simple', 'Habits / routines', '<em>She works every day.</em>'],
                ['Present Simple', 'Facts / permanent states', '<em>Water boils at 100°C.</em>'],
                ['Present Continuous', 'Actions happening now', '<em>She is working right now.</em>'],
                ['Present Continuous', 'Temporary situations', '<em>I am living in London this year.</em>'],
                ['Present Continuous', 'Future plans (arranged)', '<em>We are meeting tomorrow.</em>'],
              ],
            },
            examples: [
              {
                sentence: 'I <strong>drink</strong> coffee every morning.',
                note: 'Habit → Present Simple',
              },
              {
                sentence: 'I <strong>am drinking</strong> coffee right now.',
                note: 'Action in progress → Present Continuous',
              },
            ],
            quiz: [
              {
                q: 'She usually _____ to work by bus.',
                options: ['go', 'goes', 'is going', 'going'],
                answer: 1,
                feedback: 'Correct! "Usually" signals a habit → Present Simple. Third person singular adds -s.',
              },
              {
                q: 'Listen! The baby _____.',
                options: ['cry', 'cries', 'is crying', 'cried'],
                answer: 2,
                feedback: 'Correct! "Listen!" tells us this is happening right now → Present Continuous.',
              },
              {
                q: 'Water _____ at 100°C.',
                options: ['is boiling', 'boil', 'boils', 'boiled'],
                answer: 2,
                feedback: 'Correct! This is a scientific fact → Present Simple.',
              },
              {
                q: 'I _____ for my phone. Have you seen it?',
                options: ['look', 'looks', 'am looking', 'looked'],
                answer: 2,
                feedback: 'Correct! This is happening at this moment → Present Continuous.',
              },
            ],
            vocab: [],
          },
        },
        {
          id: 'g-a1-to-be',
          skill: 'grammar',
          level: 'a1',
          title: 'The verb "to be" — Present Simple',
          type: 'Gramática',
          desc: 'The most essential verb in English. Learn all forms and contractions.',
          content: {
            explanation: `The verb <strong>to be</strong> is the most important verb in English. It is used to describe identity, states, and characteristics. It has irregular forms that must be memorised.`,
            chart: {
              headers: ['Subject', 'Full form', 'Contraction', 'Negative'],
              rows: [
                ['I', 'am', "I'm", "I'm not"],
                ['You', 'are', "You're", "You aren't"],
                ['He / She / It', 'is', "He's / She's / It's", "He isn't"],
                ['We / You / They', 'are', "We're / They're", "We aren't"],
              ],
            },
            examples: [
              { sentence: '<strong>I am</strong> a student.', note: 'Identity' },
              { sentence: '<strong>She is</strong> tired today.', note: 'State / feeling' },
              { sentence: '<strong>They are</strong> from Brazil.', note: 'Origin' },
            ],
            quiz: [
              {
                q: 'I _____ a teacher.',
                options: ['am', 'is', 'are', 'be'],
                answer: 0,
                feedback: 'Correct! "I" always uses "am".',
              },
              {
                q: 'She _____ from Japan.',
                options: ['am', 'is', 'are', 'be'],
                answer: 1,
                feedback: 'Correct! He / She / It → "is".',
              },
              {
                q: 'They _____ students.',
                options: ['am', 'is', 'are', 'be'],
                answer: 2,
                feedback: 'Correct! They / We / You → "are".',
              },
            ],
            vocab: [],
          },
        },
        {
          id: 'g-b2-conditionals',
          skill: 'grammar',
          level: 'b2',
          title: 'Mixed Conditionals',
          type: 'Gramática',
          desc: 'How to combine different time references in conditional sentences.',
          content: {
            explanation: `Mixed conditionals combine a <strong>third conditional</strong> (past hypothesis) with a <strong>second conditional</strong> (present result), or vice versa. They express situations where past and present are connected.`,
            chart: {
              headers: ['Type', 'Structure', 'Meaning'],
              rows: [
                ['Past → Present', 'If + past perfect, would + base verb', 'A past condition has a present consequence'],
                ['Present → Past', 'If + simple past, would have + past participle', 'A present condition has a past consequence'],
              ],
            },
            examples: [
              {
                sentence: 'If I <strong>had studied</strong> harder, I <strong>would speak</strong> English better now.',
                note: 'Past action → Present result',
              },
              {
                sentence: 'If she <strong>were</strong> more organised, she <strong>would have finished</strong> on time.',
                note: 'Present state → Past consequence',
              },
            ],
            quiz: [
              {
                q: 'If he _____ (study) more, he would have a better job now.',
                options: ['studied', 'had studied', 'would study', 'studies'],
                answer: 1,
                feedback: 'Correct! Past condition + present result → If + past perfect.',
              },
              {
                q: 'If she were taller, she _____ (become) a basketball player.',
                options: ['would become', 'would have become', 'had become', 'becomes'],
                answer: 1,
                feedback: 'Correct! Present state + past consequence → would have + past participle.',
              },
            ],
            vocab: [],
          },
        },
        // VOCABULARY
        {
          id: 'v-a1-greetings',
          skill: 'vocabulary',
          level: 'a1',
          title: 'Greetings & Introductions',
          type: 'Vocabulary',
          desc: 'Essential words and phrases for meeting people and introducing yourself.',
          content: {
            explanation: 'Learning how to greet people and introduce yourself is the first step in communicating in English. These phrases are used constantly in everyday life.',
            chart: null,
            examples: [],
            quiz: [
              {
                q: 'What do you say when you meet someone for the first time?',
                options: ['See you later!', 'Nice to meet you!', 'How are you doing?', 'Good night!'],
                answer: 1,
                feedback: '"Nice to meet you!" is the standard phrase for first meetings.',
              },
              {
                q: 'A formal way to greet someone in the morning:',
                options: ['Hey!', "What's up?", 'Good morning!', 'Hi there!'],
                answer: 2,
                feedback: '"Good morning!" is formal and appropriate for professional settings.',
              },
            ],
            vocab: [
              {
                word: 'Hello',
                phonetic: '/həˈloʊ/',
                type: 'interjection',
                translation: 'Olá',
                example: '"Hello! My name is Lucas."',
              },
              {
                word: 'Goodbye',
                phonetic: '/ˌɡʊdˈbaɪ/',
                type: 'interjection',
                translation: 'Tchau / Adeus',
                example: '"Goodbye! See you tomorrow."',
              },
              {
                word: 'Please',
                phonetic: '/pliːz/',
                type: 'adverb',
                translation: 'Por favor',
                example: '"Can I have some water, please?"',
              },
              {
                word: 'Thank you',
                phonetic: '/ˈθæŋk juː/',
                type: 'phrase',
                translation: 'Obrigado/a',
                example: '"Thank you for your help!"',
              },
              {
                word: 'Sorry',
                phonetic: '/ˈsɒri/',
                type: 'adjective',
                translation: 'Desculpe',
                example: '"Sorry, I don\'t understand."',
              },
              {
                word: 'Excuse me',
                phonetic: '/ɪkˈskjuːz miː/',
                type: 'phrase',
                translation: 'Com licença',
                example: '"Excuse me, where is the bathroom?"',
              },
            ],
          },
        },
        {
          id: 'v-b1-work',
          skill: 'vocabulary',
          level: 'b1',
          title: 'Work & Career',
          type: 'Vocabulary',
          desc: 'Vocabulary for talking about jobs, workplace, and professional life.',
          content: {
            explanation: 'Being able to talk about your job and workplace is essential at B1 level. This lesson covers key words for professional contexts.',
            chart: null,
            examples: [],
            quiz: [
              {
                q: 'A person who works for a company is called an _____',
                options: ['employer', 'employee', 'entrepreneur', 'intern'],
                answer: 1,
                feedback: '"Employee" is someone who works FOR a company. "Employer" is the company or person who HIRES.',
              },
              {
                q: 'When you stop working permanently, you _____',
                options: ['resign', 'retire', 'quit', 'fire'],
                answer: 1,
                feedback: '"Retire" means to stop working permanently, usually at an older age.',
              },
            ],
            vocab: [
              {
                word: 'Deadline',
                phonetic: '/ˈdedlaɪn/',
                type: 'noun',
                translation: 'Prazo',
                example: '"The deadline for this project is Friday."',
              },
              {
                word: 'Colleague',
                phonetic: '/ˈkɒliːɡ/',
                type: 'noun',
                translation: 'Colega de trabalho',
                example: '"My colleagues are very supportive."',
              },
              {
                word: 'Promotion',
                phonetic: '/prəˈmoʊʃən/',
                type: 'noun',
                translation: 'Promoção',
                example: '"She got a promotion after two years."',
              },
              {
                word: 'Salary',
                phonetic: '/ˈsæləri/',
                type: 'noun',
                translation: 'Salário',
                example: '"His salary increased last year."',
              },
            ],
          },
        },
        // WRITING
        {
          id: 'w-b1-email',
          skill: 'writing',
          level: 'b1',
          title: 'Escrita a Formal Email',
          type: 'Escrita',
          desc: 'Structure, phrases, and conventions for professional email writing.',
          content: {
            explanation: `A <strong>formal email</strong> has a clear structure: opening greeting, body paragraphs, closing phrase, and sign-off. The tone must be polite and professional — avoid contractions and informal language.`,
            chart: {
              headers: ['Part', 'Purpose', 'Example'],
              rows: [
                ['Subject line', 'Brief description of topic', 'Request for information — Course enrolment'],
                ['Opening', 'Formal greeting', 'Dear Mr Smith, / Dear Sir or Madam,'],
                ['Opening line', 'State your purpose', 'I am writing to enquire about...'],
                ['Body', 'Main content', 'I would be grateful if you could...'],
                ['Closing', 'Polite sign-off', 'I look forward to hearing from you.'],
                ['Sign-off', 'Formal ending', 'Yours sincerely, / Yours faithfully,'],
              ],
            },
            examples: [
              {
                sentence: '<strong>I am writing to enquire about</strong> the availability of your courses.',
                note: 'Purpose opening',
              },
              {
                sentence: '<strong>I would be grateful if you could</strong> send me further details.',
                note: 'Polite request',
              },
              {
                sentence: '<strong>I look forward to hearing from you.</strong>',
                note: 'Standard closing line',
              },
            ],
            quiz: [
              {
                q: 'Which opening is most appropriate for a formal email?',
                options: ['Hey there!', 'Hi John,', 'Dear Mr Johnson,', 'Yo,'],
                answer: 2,
                feedback: '"Dear + title + surname" is the correct formal greeting. Only use first names if you know the person well.',
              },
              {
                q: "Which sign-off is correct when you know the recipient's name?",
                options: ['Yours faithfully,', 'Yours sincerely,', 'Cheers,', 'Love,'],
                answer: 1,
                feedback: '"Yours sincerely" is used when you know the name. "Yours faithfully" is used with "Dear Sir/Madam".',
              },
            ],
            vocab: [],
          },
        },
      ];

