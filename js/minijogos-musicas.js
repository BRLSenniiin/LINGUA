      // ══ MUSIC JOURNEY (Central Music) ═══════════════════════════════
      // Minijogo de aprendizado de inglês por músicas.
      // 5 fases: Sentence Sandbox → Sentence Branching → Semantic Network
      //          → Context Understanding → Participação Ativa na Obra
      // Fases 1-3 usam tap-to-build (sem digitação livre) contra um banco
      // fechado de frases/associações válidas cadastrado por música.
      // Fase 5 toca a música em segmentos e pausa em pontos com desafio.
      // Áudio: audioFile presente → toca arquivo; null → TTS robótico.
      // Progresso salvo em localStorage por música.
      // ═════════════════════════════════════════════════════════════════

      const MJ_STORE_KEY = 'lingua_mj_progress';
      function mjLoad() {
        try {
          return JSON.parse(localStorage.getItem(MJ_STORE_KEY)) || {};
        } catch {
          return {};
        }
      }
      function mjSave(d) {
        localStorage.setItem(MJ_STORE_KEY, JSON.stringify(d));
      }
      function mjGetProgress(id) {
        const s = mjLoad();
        return s[id] || { completions: 0, bestScore: 0 };
      }
      function mjSetProgress(id, data) {
        const s = mjLoad();
        s[id] = data;
        mjSave(s);
      }

      // ── Dados das músicas ──────────────────────────────────────────
      // audioFile: 'caminho/arquivo.opus' → toca arquivo real
      // audioFile: null                  → TTS robótico automático
      //
      // ═══════════════════════════════════════════════════════════════
      // // INSTRUÇÕES // — MINIJOGO 1 (Verse Sandbox) — sistema fixo da Fase 1
      // ═══════════════════════════════════════════════════════════════
      // O sistema antigo de Fase 1 (palavra-a-palavra) foi removido.
      // mjRenderPhase1 (mais abaixo) agora É o Minijogo 1: qualquer
      // música em MJ_SONGS precisa ter um array `phases.sandbox.verses`
      // preenchido — é isso que a música 'country_roads' logo abaixo
      // já usa, servindo de exemplo/base pra qualquer música nova.
      // REGRA FIXA: erro ou tempo esgotado NÃO repetem o verso — sempre
      // avança pro próximo, com penalidade de pontos (MJVS_PENALTY).
      //
      // Formato exigido em `phases.sandbox` de toda música:
      //
      //   sandbox: {
      //     verses: [
      //       {
      //         id: 1,
      //         fullText: 'texto completo do verso (usado no botão 🔊 Ouvir Verso, via TTS)',
      //         audioFile: null,              // opcional: 'caminho/verso1.opus' toca arquivo em vez de TTS
      //         chunks: [                     // sequência CORRETA do verso, na ordem certa
      //           { en: '...', pt: '...', icon: '📜' },
      //           { en: '...', pt: '...', icon: '🙏' },
      //         ],
      //         distractors: [                // blocos extras que NÃO entram na frase (pegadinha)
      //           { en: '...', pt: '...', icon: '⚔️' },
      //         ],
      //         successExplanation: {
      //           concept: 'explicação gramatical/idiomática do verso (aceita <strong>, <em>)',
      //           examples: [ { en: '...', pt: '...' }, { en: '...', pt: '...' } ],
      //         },
      //         errorHint: 'motivo mostrado quando a pessoa erra a ordem ou o tempo acaba (o jogo avança mesmo assim)',
      //       },
      //       // ...repita pra cada verso (5 versos no exemplo de country_roads)
      //     ],
      //   },
      //
      // ═══════════════════════════════════════════════════════════════
      // // INSTRUÇÕES // — MINIJOGO 2 (Sentence Branching) — sistema fixo da Fase 2
      // ═══════════════════════════════════════════════════════════════
      // Mesmo princípio do Minijogo 1: mjRenderPhase2 (mais abaixo) É o
      // Minijogo 2. Toda música precisa de um array `phases.branching.rounds`
      // preenchido — 'country_roads' logo abaixo é o exemplo/base.
      // Cada rodada mostra uma "estrutura-base" (stem) + a meta de
      // tradução, e a pessoa escolhe entre 4 ramos (branches) qual
      // completa a frase certa. Igual ao Minijogo 1: erro ou tempo
      // esgotado NÃO repetem a rodada — sempre avança pra próxima,
      // com penalidade de pontos (ver MJSB_PENALTY).
      //
      // Formato exigido em `phases.branching` de toda música:
      //
      //   branching: {
      //     rounds: [
      //       {
      //         id: 1,
      //         stem: 'Take me...',                       // estrutura-base fixa (o "..." é onde o ramo encaixa)
      //         targetMeaning: '"Me leve para casa"',      // tradução-alvo mostrada no banner
      //         branches: [                                // exatamente 1 com type:'correct', os demais são erros
      //           { text: '...home', type: 'correct', hint: 'dica curta mostrada no card' },
      //           { text: '...to home', type: 'error_trap', hint: '...' },
      //           { text: '...at home', type: 'error_prep', hint: '...' },
      //           { text: '...house', type: 'error_missing', hint: '...' },
      //         ],
      //         successExplanation: {
      //           concept: 'explicação gramatical/idiomática (aceita <strong>, <em>)',
      //           examples: [ { en: '...', pt: '...' }, { en: '...', pt: '...' } ],
      //         },
      //         errorHints: {                              // 1 chave por 'type' de ramo errado usado acima
      //           error_trap: 'dica mostrada se a pessoa escolher esse ramo',
      //           error_prep: '...',
      //           error_missing: '...',
      //         },
      //       },
      //       // ...repita pra cada rodada (5 rodadas no exemplo de country_roads)
      //     ],
      //   },
      //
      // ═══════════════════════════════════════════════════════════════
      // // INSTRUÇÕES // — MINIJOGO 3 (Semantic Network) — sistema fixo da Fase 3
      // ═══════════════════════════════════════════════════════════════
      // Mesmo princípio dos anteriores: mjRenderPhase3 (mais abaixo) É o
      // Minijogo 3. Toda música precisa de um array `phases.semantic.rounds`
      // preenchido — 'country_roads' logo abaixo é o exemplo/base. Cada
      // rodada mostra um "conceito central" + uma nuvem de palavras; a
      // pessoa toca só nas palavras CORRETAS (isCorrect:true) até achar
      // todas. REGRA FIXA (igual aos Minijogos 1 e 2): tocar numa palavra
      // errada, ou o tempo esgotar, dá penalidade de pontos (MJSN_PENALTY)
      // e avança pra próxima rodada — não repete a mesma.
      //
      // Formato exigido em `phases.semantic` de toda música:
      //
      //   semantic: {
      //     rounds: [
      //       {
      //         id: 1,
      //         concept: 'HOME',                              // palavra/frase curta do "nó" central
      //         themeLabel: 'Ângulo: O sentimento de lar',     // rótulo pequeno acima do contexto
      //         context: 'frase original de contexto (não é letra real)',
      //         words: [                                       // pelo menos 1 isCorrect:true e 1 isCorrect:false
      //           { id: 'w1', text: 'Comfort', pt: 'Conforto', isCorrect: true, reason: 'por que essa palavra pertence ao conceito' },
      //           { id: 'w2', text: 'Traffic', pt: 'Trânsito', isCorrect: false, reason: 'por que essa palavra NÃO pertence' },
      //         ],
      //         explanation: {
      //           concept: 'explicação mostrada só ao completar a rodada (aceita <strong>, <em>)',
      //           examples: [ { en: '...', pt: '...' }, { en: '...', pt: '...' } ],
      //         },
      //       },
      //       // ...repita pra cada rodada (5 rodadas no exemplo de country_roads)
      //     ],
      //   },
      //
      // ═══════════════════════════════════════════════════════════════
      // // INSTRUÇÕES // — MINIJOGO 4 (Context Understanding) — sistema fixo da Fase 4
      // ═══════════════════════════════════════════════════════════════
      // Mesmo princípio dos anteriores: mjRenderPhase4 (mais abaixo) É o
      // Minijogo 4. Toda música precisa de um array `phases.context.questions`
      // preenchido — 'country_roads' logo abaixo é o exemplo/base. Cada
      // pergunta mostra uma frase-alvo + uma pergunta de interpretação
      // com 4 alternativas. REGRA FIXA (igual aos Minijogos 1, 2 e 3):
      // errar, ou o tempo esgotar, dá penalidade de pontos (MJCTX_PENALTY)
      // e avança pra próxima pergunta — não repete a mesma. Diferente
      // dos outros três: aqui o modal de feedback SEMPRE mostra a
      // decomposição completa da frase (destinatário/anatomia/ponte
      // cognitiva), acerto ou erro — o objetivo é ensinar a interpretação
      // mesmo quando a pessoa erra.
      //
      // Formato exigido em `phases.context` de toda música:
      //
      //   context: {
      //     questions: [
      //       {
      //         id: 1,
      //         lyricQuote: 'frase original (não é letra real) mostrada no card',
      //         targetAudience: 'a quem/o que a frase se dirige',
      //         phraseAnatomy: 'como a frase se conecta do início ao fim (aceita <strong>, <em>)',
      //         emotionalBridge: 'ponte cognitiva — como reproduzir o sentimento em português (aceita <strong>, <em>)',
      //         question: 'pergunta de interpretação sobre a frase',
      //         options: [                                    // exatamente 1 com isCorrect:true
      //           { text: '...', isCorrect: true },
      //           { text: '...', isCorrect: false },
      //           { text: '...', isCorrect: false },
      //           { text: '...', isCorrect: false },
      //         ],
      //       },
      //       // ...repita pra cada pergunta (5 perguntas no exemplo de country_roads)
      //     ],
      //   },
      //
      // ═══════════════════════════════════════════════════════════════
      // // INSTRUÇÕES // — MINIJOGO 5 (Participação Ativa / Ouvinte Preditivo) — sistema fixo da Fase 5
      // ═══════════════════════════════════════════════════════════════
      // Mesmo princípio dos anteriores: mjRenderPhase5 (mais abaixo) É o
      // Minijogo 5 — o último da jornada. Toda música precisa de um
      // array `phases.participation.segments` preenchido — 'country_roads'
      // logo abaixo é o exemplo/base. Cada rodada TOCA um trecho inicial
      // em áudio (TTS via `audioSegment`), pausa, e a pessoa escolhe qual
      // das 4 opções completa a frase naturalmente. REGRA FIXA (igual
      // aos Minijogos 1-4): errar, ou o tempo esgotar, dá penalidade de
      // pontos (MJPA_PENALTY) e avança — não repete o mesmo trecho.
      // Diferente dos outros quatro: o feedback de ACERTO mostra 4 blocos
      // (tradução contextual, modelo mental PT↔ENG, âncora auditiva,
      // ampliação com exemplos) e o feedback de ERRO mostra 3 blocos de
      // diagnóstico (restrição gramatical, intenção emocional, o motivo
      // da escolha ter falhado) + comparação lado a lado da opção
      // escolhida vs. a correta. Ao fechar o feedback da ÚLTIMA rodada,
      // a jornada inteira termina (chama mjConclude(), não avança pra
      // outra fase — não existe Fase 6).
      //
      // Formato exigido em `phases.participation` de toda música:
      //
      //   participation: {
      //     segments: [
      //       {
      //         id: 1,
      //         audioSegment: 'trecho inicial (não é letra real) que toca e pausa',
      //         question: 'texto curto de instrução (precisa existir — usado na contagem do score final)',
      //         fullText: 'frase completa (audioSegment + a opção correta)',
      //         fullTranslation: 'tradução da frase completa',
      //         translationKeyNote: 'nota sobre a tradução de uma expressão-chave (aceita <strong>, <em>)',
      //         patternName: 'nome curto do padrão gramatical/idiomático ensinado',
      //         cognitiveShift: 'PT-BR vs. ENG — como o nativo pensa essa estrutura (aceita <strong>, <em>)',
      //         auditoryAnchor: 'dica de percepção auditiva/pronúncia (aceita <strong>, <em>)',
      //         expandedExamples: [ { eng: '...', pt: '...' }, { eng: '...', pt: '...' } ],
      //         syntaxConstraint: 'por que só esse tipo de continuação encaixa gramaticalmente (mostrado no erro)',
      //         emotionalConstraint: 'por que só esse tom/sentimento encaixa (mostrado no erro)',
      //         fatalRupture: 'o que especificamente quebra quando se escolhe errado (mostrado no erro)',
      //         options: [                                    // exatamente 1 com isCorrect:true
      //           { text: '...', isCorrect: true },
      //           { text: '...', isCorrect: false },
      //           { text: '...', isCorrect: false },
      //           { text: '...', isCorrect: false },
      //         ],
      //       },
      //       // ...repita pra cada rodada (5 rodadas no exemplo de country_roads)
      //     ],
      //   },
      //
      // Nenhum conteúdo de letra foi inserido em nenhum dos cinco — só
      // paráfrases e frases próprias de ensino. 'country_roads' é o
      // exemplo/base pra novas músicas nos cinco minijogos — o sistema
      // completo da jornada.
      const MJ_SONGS = [
        {
          id: 'country_roads',
          title: 'Take Me Home, Country Roads',
          artist: 'John Denver',
          level: 1,
          duration: '3 min',
          emoji: '🏔️',
          expressions: ['Take me home', 'I belong', 'Country roads'],
          audioFile: null,
          audioText: 'Take me home, country roads, to the place I belong. West Virginia, mountain mama, take me home, country roads.',
          phases: {
            // ── Fase 1 — MINIJOGO 1 / Verse Sandbox ───────────────────────
            sandbox: {
              verses: [
                {
                  id: 1,
                  fullText: 'Take me home, country roads.',
                  audioFile: null,
                  chunks: [
                    { en: 'Take me home', pt: 'Leve-me para casa', icon: '🏡' },
                    { en: 'country roads', pt: 'estradas do interior', icon: '🛣️' },
                  ],
                  distractors: [
                    { en: 'city lights', pt: 'luzes da cidade', icon: '🌆' },
                    { en: 'the airport', pt: 'o aeroporto', icon: '✈️' },
                  ],
                  successExplanation: {
                    concept: '<strong>Take me + [lugar]</strong> é um pedido direto e carinhoso pra alguém te levar a algum lugar — muito comum em música e na fala informal. "Country roads" (estradas do interior) é a imagem central da música: o caminho de volta pra casa.',
                    examples: [
                      { en: "Take me home, I'm tired.", pt: 'Me leve pra casa, estou cansado.' },
                      { en: 'Can you take me to the station?', pt: 'Você pode me levar até a estação?' },
                    ],
                  },
                  errorHint: '"Take me home" vem antes de "country roads" — é um pedido (verbo + objeto) seguido do lugar por onde a pessoa quer ser levada.',
                },
                {
                  id: 2,
                  fullText: 'To the place I belong.',
                  audioFile: null,
                  chunks: [
                    { en: 'the place', pt: 'o lugar', icon: '📍' },
                    { en: 'I belong', pt: 'eu pertenço', icon: '❤️' },
                  ],
                  distractors: [
                    { en: 'I work', pt: 'eu trabalho', icon: '💼' },
                    { en: 'the office', pt: 'o escritório', icon: '🏢' },
                  ],
                  successExplanation: {
                    concept: '<strong>Belong</strong> não é só "estar em algum lugar" — é sentir que aquele lugar é seu, que você faz parte dele. "The place I belong" = "o lugar ao qual eu pertenço", com o pronome relativo (that/which) omitido, como é comum no inglês falado.',
                    examples: [
                      { en: 'This is where I belong.', pt: 'É aqui que eu pertenço.' },
                      { en: 'She finally found a place she belonged.', pt: 'Ela finalmente encontrou um lugar ao qual pertencia.' },
                    ],
                  },
                  errorHint: '"The place" vem primeiro (o lugar em si), depois "I belong" (o que você sente por ele) — o objeto antes do sentimento.',
                },
                {
                  id: 3,
                  fullText: 'West Virginia, mountain mama.',
                  audioFile: null,
                  chunks: [
                    { en: 'West Virginia', pt: 'Virgínia Ocidental', icon: '🗺️' },
                    { en: 'mountain mama', pt: 'mãe montanha (apelido carinhoso para a terra natal)', icon: '⛰️' },
                  ],
                  distractors: [
                    { en: 'New York City', pt: 'Cidade de Nova York', icon: '🏙️' },
                    { en: 'downtown traffic', pt: 'trânsito no centro', icon: '🚗' },
                  ],
                  successExplanation: {
                    concept: 'Chamar um lugar de <strong>"mama"</strong> é uma figura de linguagem afetuosa em inglês — trata a terra natal como uma figura materna, que acolhe e protege. É comum em música country/folk dos EUA.',
                    examples: [
                      { en: 'Mother Earth takes care of us.', pt: 'A Mãe Terra cuida de nós.' },
                      { en: 'He calls his hometown "mama" sometimes.', pt: 'Às vezes ele chama sua cidade natal de "mama".' },
                    ],
                  },
                  errorHint: 'O nome do estado ("West Virginia") vem primeiro, seguido do apelido carinhoso ("mountain mama") — como uma apresentação seguida de um apelido.',
                },
                {
                  id: 4,
                  fullText: 'My home, my mountain home.',
                  audioFile: null,
                  chunks: [
                    { en: 'My home', pt: 'Minha casa', icon: '🏠' },
                    { en: 'my mountain home', pt: 'minha casa na montanha', icon: '⛰️' },
                  ],
                  distractors: [
                    { en: 'my rented apartment', pt: 'meu apartamento alugado', icon: '🏢' },
                    { en: 'my hotel room', pt: 'meu quarto de hotel', icon: '🛎️' },
                  ],
                  successExplanation: {
                    concept: 'Repetir "my home" e depois especificar "my mountain home" é um recurso comum em letras de música: começa geral, depois detalha — reforça o sentimento sem soar repetitivo, porque cada vez a frase entrega mais informação.',
                    examples: [
                      { en: 'My family, my whole family, was there.', pt: 'Minha família, toda a minha família, estava lá.' },
                      { en: 'My dream, my biggest dream, finally came true.', pt: 'Meu sonho, meu maior sonho, finalmente se realizou.' },
                    ],
                  },
                  errorHint: 'A frase geral ("My home") vem antes da versão mais específica ("my mountain home") — do genérico pro detalhado.',
                },
                {
                  id: 5,
                  fullText: 'Take me home, where I belong.',
                  audioFile: null,
                  chunks: [
                    { en: 'Take me home', pt: 'Leve-me para casa', icon: '🏡' },
                    { en: 'where I belong', pt: 'onde eu pertenço', icon: '❤️' },
                  ],
                  distractors: [
                    { en: 'where I studied', pt: 'onde eu estudei', icon: '📚' },
                    { en: 'somewhere new', pt: 'algum lugar novo', icon: '🆕' },
                  ],
                  successExplanation: {
                    concept: '<strong>Where</strong> aqui funciona como pronome relativo de lugar, ligando o pedido ("take me home") ao motivo ("where I belong") — em uma frase só, sem precisar repetir "home".',
                    examples: [
                      { en: 'I want to go back to where I grew up.', pt: 'Eu quero voltar pra onde eu cresci.' },
                      { en: 'She returned to where she felt safe.', pt: 'Ela voltou para onde se sentia segura.' },
                    ],
                  },
                  errorHint: '"Take me home" é o pedido principal; "where I belong" vem depois, explicando por que esse lugar importa — pedido primeiro, motivo depois.',
                },
              ],
            },
            // ── Fase 2 — MINIJOGO 2 / Sentence Branching ──────────────────
            branching: {
              rounds: [
                {
                  id: 1,
                  stem: 'Take me...',
                  targetMeaning: '"Me leve para casa"',
                  branches: [
                    { text: '...home', type: 'correct', hint: 'Advérbio direto, sem preposição' },
                    { text: '...to home', type: 'error_trap', hint: 'Erro clássico de tradução' },
                    { text: '...at home', type: 'error_prep', hint: 'Localização estática' },
                    { text: '...house', type: 'error_missing', hint: 'Troca indevida de palavra' },
                  ],
                  successExplanation: {
                    concept: '<strong>Home</strong> funciona como advérbio de direção; verbos de movimento como <em>go, take, come</em> NUNCA usam "to" antes dele. Dizemos apenas <em>take me home / go home</em>.',
                    examples: [
                      { en: 'I just want to go home.', pt: 'Eu só quero ir pra casa.' },
                      { en: 'Take me home, please.', pt: 'Me leve pra casa, por favor.' },
                    ],
                  },
                  errorHints: {
                    error_trap: 'Clássica armadilha do português: "levar PARA casa" vira "take me to home" na cabeça, mas "home" não aceita "to".',
                    error_prep: '"At home" significa "estar em casa" (parado). Para o movimento de LEVAR alguém, não se usa "at".',
                    error_missing: '"House" é a construção física; a música fala do lar ("home"), não do prédio.',
                  },
                },
                {
                  id: 2,
                  stem: 'I belong...',
                  targetMeaning: '"Eu pertenço a este lugar"',
                  branches: [
                    { text: '...to this place', type: 'correct', hint: 'Regência obrigatória de belong' },
                    { text: '...in this place', type: 'error_trap', hint: 'Preposição incorreta para pertencimento' },
                    { text: '...at this place', type: 'error_prep', hint: 'Localização, não pertencimento' },
                    { text: '...this place', type: 'error_missing', hint: 'Falta o conector' },
                  ],
                  successExplanation: {
                    concept: 'O verbo <strong>belong</strong> exige a preposição <strong>to</strong> quando indica pertencimento a um lugar, grupo ou pessoa: <em>belong to a place / to a family / to someone</em>.',
                    examples: [
                      { en: 'This book belongs to me.', pt: 'Este livro me pertence.' },
                      { en: 'She feels she belongs to this community.', pt: 'Ela sente que pertence a esta comunidade.' },
                    ],
                  },
                  errorHints: {
                    error_trap: '"In" indica estar dentro de algo fisicamente, não o sentimento de pertencimento. A regência correta de belong é "to".',
                    error_prep: '"At" indica localização pontual. Para expressar pertencimento, o verbo belong pede "to".',
                    error_missing: 'O verbo "belong" nunca vem sozinho antes do lugar — precisa da preposição "to" conectando os dois.',
                  },
                },
                {
                  id: 3,
                  stem: 'Drive me...',
                  targetMeaning: '"Me leve pelas estradas do interior"',
                  branches: [
                    { text: '...through the country roads', type: 'correct', hint: 'Movimento atravessando um lugar' },
                    { text: '...in the country roads', type: 'error_prep', hint: 'Indica estar dentro, não percorrer' },
                    { text: '...to the country roads', type: 'error_trap', hint: 'Chegar até, não percorrer' },
                    { text: '...over the country roads', type: 'error_wrong', hint: 'Sentido de "por cima de"' },
                  ],
                  successExplanation: {
                    concept: '<strong>Through</strong> indica movimento atravessando um espaço/trajeto — é a preposição certa quando se fala de percorrer as estradas, não só chegar a elas.',
                    examples: [
                      { en: 'We drove through the mountains all night.', pt: 'Dirigimos pelas montanhas a noite toda.' },
                      { en: 'The road goes through the forest.', pt: 'A estrada atravessa a floresta.' },
                    ],
                  },
                  errorHints: {
                    error_prep: '"In the roads" soa estranho em inglês — estradas não são um espaço fechado onde se "está dentro".',
                    error_trap: '"To" indica só o destino final, não o trajeto de percorrer as estradas.',
                    error_wrong: '"Over" sugere passar por cima de algo, não seguir ao longo do caminho.',
                  },
                },
                {
                  id: 4,
                  stem: 'It reminds me...',
                  targetMeaning: '"Isso me faz lembrar da minha casa"',
                  branches: [
                    { text: '...of my home', type: 'correct', hint: 'Regência fixa de remind' },
                    { text: '...my home', type: 'error_trap', hint: 'Falta o conector obrigatório' },
                    { text: '...about my home', type: 'error_prep', hint: 'Usado para assuntos, não lembranças diretas' },
                    { text: '...to my home', type: 'error_wrong', hint: 'Preposição de movimento, sentido errado' },
                  ],
                  successExplanation: {
                    concept: 'O verbo <strong>remind</strong> no sentido de "fazer lembrar algo/alguém" exige a preposição <strong>of</strong>: <em>remind someone of something</em>.',
                    examples: [
                      { en: 'This song reminds me of my childhood.', pt: 'Essa música me faz lembrar da minha infância.' },
                      { en: 'You remind me of my sister.', pt: 'Você me lembra minha irmã.' },
                    ],
                  },
                  errorHints: {
                    error_trap: '"Remind" nunca vem direto seguido do substantivo — sempre precisa de "of" entre eles.',
                    error_prep: '"About" é usado com verbos como "talk about" ou "think about", não com "remind".',
                    error_wrong: '"To" indica direção; "remind" não usa "to" para conectar a lembrança.',
                  },
                },
                {
                  id: 5,
                  stem: "I'm homesick...",
                  targetMeaning: '"Estou com saudades das montanhas"',
                  branches: [
                    { text: '...for the mountains', type: 'correct', hint: 'Regência de saudade/anseio' },
                    { text: '...of the mountains', type: 'error_prep', hint: 'Preposição incorreta' },
                    { text: '...about the mountains', type: 'error_trap', hint: 'Usado para pensamentos, não saudade' },
                    { text: '...the mountains', type: 'error_missing', hint: 'Falta o conector' },
                  ],
                  successExplanation: {
                    concept: 'Sentimentos de saudade/anseio como <strong>homesick</strong> ou <strong>long</strong> usam a preposição <strong>for</strong>: <em>homesick for a place, long for something</em>.',
                    examples: [
                      { en: "I'm homesick for the countryside.", pt: 'Estou com saudades do interior.' },
                      { en: 'He longs for his hometown.', pt: 'Ele sente saudades da sua cidade natal.' },
                    ],
                  },
                  errorHints: {
                    error_prep: '"Of" não se conecta com "homesick". Para expressar saudade de algo, usa-se "for".',
                    error_trap: '"About" funciona com verbos de pensamento (think about), não com sentimentos de saudade.',
                    error_missing: '"Homesick" sempre precisa de "for" antes do lugar que causa a saudade.',
                  },
                },
              ],
            },
            // ── Fase 3 — MINIJOGO 3 / Semantic Network ────────────────────
            semantic: {
              rounds: [
                {
                  id: 1,
                  concept: 'HOME',
                  themeLabel: 'Ângulo: O sentimento de lar',
                  context: 'O lar, na música, não é um endereço — é uma sensação de pertencimento.',
                  words: [
                    { id: 'w1', text: 'Comfort', pt: 'Conforto', isCorrect: true, reason: 'O aconchego de estar em um lugar familiar.' },
                    { id: 'w2', text: 'Belonging', pt: 'Pertencimento', isCorrect: true, reason: 'O sentimento de fazer parte de um lugar.' },
                    { id: 'w3', text: 'Warmth', pt: 'Aconchego', isCorrect: true, reason: 'O calor humano associado ao lar.' },
                    { id: 'w4', text: 'Deadline', pt: 'Prazo final', isCorrect: false, reason: 'Termo de trabalho, sem ligação com o sentimento de lar.' },
                    { id: 'w5', text: 'Elevator', pt: 'Elevador', isCorrect: false, reason: 'Objeto urbano neutro, sem carga emocional de lar.' },
                    { id: 'w6', text: 'Traffic', pt: 'Trânsito', isCorrect: false, reason: 'Imagem de cidade agitada, oposta à calma do lar.' },
                  ],
                  explanation: {
                    concept: '"Take Me Home, Country Roads" constrói a ideia de lar em torno de conforto, pertencimento e aconchego — não como um endereço, mas como um sentimento de acolhimento.',
                    examples: [
                      { en: "There's a special comfort in coming home.", pt: 'Existe um conforto especial em voltar pra casa.' },
                      { en: 'She finally felt a sense of belonging.', pt: 'Ela finalmente sentiu um senso de pertencimento.' },
                    ],
                  },
                },
                {
                  id: 2,
                  concept: 'NOSTALGIA',
                  themeLabel: 'Ângulo: A saudade de longe',
                  context: 'A distância entre onde a pessoa está e onde ela sente que pertence.',
                  words: [
                    { id: 'w1', text: 'Memory', pt: 'Lembrança', isCorrect: true, reason: 'A lembrança viva de um lugar querido.' },
                    { id: 'w2', text: 'Longing', pt: 'Saudade', isCorrect: true, reason: 'O anseio por algo ou alguém distante.' },
                    { id: 'w3', text: 'Roots', pt: 'Raízes', isCorrect: true, reason: 'A ligação profunda com a origem.' },
                    { id: 'w4', text: 'Invoice', pt: 'Fatura', isCorrect: false, reason: 'Termo burocrático, sem carga emocional.' },
                    { id: 'w5', text: 'Spreadsheet', pt: 'Planilha', isCorrect: false, reason: 'Objeto de trabalho, fora do campo emocional da nostalgia.' },
                    { id: 'w6', text: 'Billboard', pt: 'Outdoor', isCorrect: false, reason: 'Elemento urbano publicitário, sem ligação com saudade.' },
                  ],
                  explanation: {
                    concept: 'A nostalgia da música vem da distância entre onde a pessoa está e onde ela sente que pertence — memória, saudade e raízes formam esse campo semântico.',
                    examples: [
                      { en: 'That old song brings back so many memories.', pt: 'Aquela música antiga traz tantas lembranças.' },
                      { en: 'He never lost his connection to his roots.', pt: 'Ele nunca perdeu a conexão com suas raízes.' },
                    ],
                  },
                },
                {
                  id: 3,
                  concept: 'NATURE',
                  themeLabel: 'Ângulo: A paisagem como refúgio',
                  context: 'Montanhas, florestas e brisas representam a paz que contrasta com a cidade.',
                  words: [
                    { id: 'w1', text: 'Mountain', pt: 'Montanha', isCorrect: true, reason: 'A paisagem natural central da música.' },
                    { id: 'w2', text: 'Forest', pt: 'Floresta', isCorrect: true, reason: 'Elemento da natureza selvagem e intocada.' },
                    { id: 'w3', text: 'Breeze', pt: 'Brisa', isCorrect: true, reason: 'O vento suave associado ao campo.' },
                    { id: 'w4', text: 'Skyscraper', pt: 'Arranha-céu', isCorrect: false, reason: 'Construção urbana, oposta à paisagem natural.' },
                    { id: 'w5', text: 'Subway', pt: 'Metrô', isCorrect: false, reason: 'Transporte urbano, sem ligação com a natureza da música.' },
                    { id: 'w6', text: 'Pavement', pt: 'Calçada', isCorrect: false, reason: 'Elemento urbano de concreto, oposto à paisagem natural.' },
                  ],
                  explanation: {
                    concept: 'A natureza é retratada como refúgio — montanhas, florestas e brisas representam a paz que contrasta com a vida na cidade.',
                    examples: [
                      { en: 'The mountain air felt clean and calming.', pt: 'O ar da montanha parecia limpo e calmante.' },
                      { en: 'A gentle breeze moved through the trees.', pt: 'Uma brisa suave passava pelas árvores.' },
                    ],
                  },
                },
                {
                  id: 4,
                  concept: 'JOURNEY',
                  themeLabel: 'Ângulo: O caminho de volta',
                  context: 'O movimento emocional de estar se aproximando de onde se pertence.',
                  words: [
                    { id: 'w1', text: 'Road', pt: 'Estrada', isCorrect: true, reason: 'O caminho físico que conecta a pessoa à casa.' },
                    { id: 'w2', text: 'Journey', pt: 'Jornada', isCorrect: true, reason: 'O percurso emocional de voltar pra casa.' },
                    { id: 'w3', text: 'Direction', pt: 'Direção', isCorrect: true, reason: 'O sentido de saber pra onde ir.' },
                    { id: 'w4', text: 'Stillness', pt: 'Quietude', isCorrect: false, reason: 'Estado parado, oposto ao movimento da jornada.' },
                    { id: 'w5', text: 'Anchor', pt: 'Âncora', isCorrect: false, reason: 'Objeto que prende no lugar, oposto ao movimento de viajar.' },
                    { id: 'w6', text: 'Ceiling', pt: 'Teto', isCorrect: false, reason: 'Elemento de interior, sem ligação com o movimento da estrada.' },
                  ],
                  explanation: {
                    concept: 'A ideia de jornada não é só percorrer um caminho físico — é o movimento emocional de estar se aproximando de onde se pertence.',
                    examples: [
                      { en: 'Every road eventually leads somewhere meaningful.', pt: 'Toda estrada eventualmente leva a algum lugar importante.' },
                      { en: 'The journey home felt longer than usual.', pt: 'A jornada de volta pra casa pareceu mais longa que o normal.' },
                    ],
                  },
                },
                {
                  id: 5,
                  concept: 'BELONGING',
                  themeLabel: 'Ângulo: Ser aceito como se é',
                  context: 'Pertencer envolve identidade, laços afetivos e a sensação de ser aceito.',
                  words: [
                    { id: 'w1', text: 'Identity', pt: 'Identidade', isCorrect: true, reason: 'Quem a pessoa é, moldado pelo lugar de origem.' },
                    { id: 'w2', text: 'Kinship', pt: 'Parentesco', isCorrect: true, reason: 'O laço afetivo com pessoas e lugar de origem.' },
                    { id: 'w3', text: 'Acceptance', pt: 'Aceitação', isCorrect: true, reason: 'Sentir-se aceito e reconhecido em um lugar.' },
                    { id: 'w4', text: 'Stranger', pt: 'Estranho', isCorrect: false, reason: 'Sentimento de não pertencer, oposto ao conceito.' },
                    { id: 'w5', text: 'Isolation', pt: 'Isolamento', isCorrect: false, reason: 'Sentimento de estar sozinho, oposto ao pertencimento.' },
                    { id: 'w6', text: 'Umbrella', pt: 'Guarda-chuva', isCorrect: false, reason: 'Objeto neutro do dia a dia, sem carga emocional de pertencimento.' },
                  ],
                  explanation: {
                    concept: 'Pertencer a um lugar vai além de morar nele — envolve identidade, laços afetivos e a sensação de ser aceito exatamente como se é.',
                    examples: [
                      { en: 'He finally found where he truly belonged.', pt: 'Ele finalmente encontrou onde realmente pertencia.' },
                      { en: 'Her identity was shaped by her hometown.', pt: 'A identidade dela foi moldada pela sua cidade natal.' },
                    ],
                  },
                },
              ],
            },
            // ── Fase 4 — MINIJOGO 4 / Context Understanding ───────────────
            context: {
              questions: [
                {
                  id: 1,
                  lyricQuote: '"Take me home, country roads."',
                  targetAudience: 'Às estradas do interior, personificadas como guias que conduzem o viajante de volta pra casa.',
                  phraseAnatomy: '<strong>Pedido direto:</strong> A frase começa com um pedido no imperativo (<em>Take me home</em>) e se completa nomeando quem seria capaz de atender esse pedido — as próprias estradas (<em>country roads</em>), tratadas quase como um agente que conduz o viajante.',
                  emotionalBridge: '<strong>Ponto de ancoragem:</strong> Pense nas estradas não como um objeto, mas como uma companhia que te leva de volta. Em português, a mente ativa algo como <strong>"me leve pra casa, caminhos do interior"</strong>.',
                  question: 'Por que a estrada ("country roads") é tratada quase como se pudesse agir, atendendo ao pedido "take me home"?',
                  options: [
                    { text: 'Porque a frase personifica o caminho como um guia que conduz o viajante de volta pra casa, dando à estrada um papel ativo no pedido.', isCorrect: true },
                    { text: 'Porque as estradas rurais realmente têm placas que dizem "take me home".', isCorrect: false },
                    { text: 'Porque o autor está pedindo indicações de trânsito a um GPS.', isCorrect: false },
                    { text: 'Porque a frase é apenas um título de capítulo, sem sentido figurado.', isCorrect: false },
                  ],
                },
                {
                  id: 2,
                  lyricQuote: '"To the place I belong."',
                  targetAudience: 'A si mesmo — um lembrete interno de que existe um lugar ao qual ele pertence de verdade.',
                  phraseAnatomy: '<strong>Do genérico ao específico:</strong> "The place" nomeia um lugar qualquer; "I belong" imediatamente qualifica esse lugar como o único que realmente importa — o pronome relativo (that/which) fica implícito entre as duas partes.',
                  emotionalBridge: '<strong>Ponto de ancoragem:</strong> Não é qualquer lugar — é ONDE a pessoa se sente completa. Em português: <strong>"pro lugar ao qual eu pertenço de verdade"</strong>.',
                  question: 'O que a estrutura "the place I belong" revela sobre a relação da pessoa com esse lugar?',
                  options: [
                    { text: 'Que o lugar não é qualquer um — é definido justamente pelo sentimento de pertencimento que a pessoa sente por ele.', isCorrect: true },
                    { text: 'Que a pessoa está se mudando para uma nova cidade que nunca visitou.', isCorrect: false },
                    { text: 'Que o lugar pertence legalmente à pessoa, como uma propriedade.', isCorrect: false },
                    { text: 'Que a frase descreve um endereço de entrega de encomendas.', isCorrect: false },
                  ],
                },
                {
                  id: 3,
                  lyricQuote: '"West Virginia, mountain mama."',
                  targetAudience: 'À própria terra natal, personificada como uma figura materna acolhedora.',
                  phraseAnatomy: '<strong>Nome + apelido carinhoso:</strong> A frase apresenta o lugar formalmente (<em>West Virginia</em>) e imediatamente o humaniza com um apelido afetuoso (<em>mountain mama</em>), como quem apresenta uma pessoa querida.',
                  emotionalBridge: '<strong>Ponto de ancoragem:</strong> Tratar uma terra como "mama" é dar a ela o mesmo cuidado que se espera de uma mãe. Em português: <strong>"Virgínia Ocidental, minha terra-mãe das montanhas"</strong>.',
                  question: 'Que efeito o apelido "mountain mama" cria ao ser colocado logo depois do nome "West Virginia"?',
                  options: [
                    { text: 'Transforma um nome geográfico formal em algo afetivo, tratando a terra natal como uma figura materna acolhedora.', isCorrect: true },
                    { text: 'Indica que a mãe do autor mora literalmente em cima de uma montanha na Virgínia Ocidental.', isCorrect: false },
                    { text: 'É apenas o nome oficial de uma cidade chamada Mountain Mama.', isCorrect: false },
                    { text: 'Serve para corrigir o nome do estado, que teria sido dito errado antes.', isCorrect: false },
                  ],
                },
                {
                  id: 4,
                  lyricQuote: '"My home, my mountain home."',
                  targetAudience: 'Ao próprio conceito de lar, reforçado por repetição.',
                  phraseAnatomy: '<strong>Repetição com detalhamento:</strong> "My home" estabelece a ideia geral; a repetição logo em seguida (<em>my mountain home</em>) não é redundante — ela adiciona um detalhe específico (a montanha) sobre o mesmo lar.',
                  emotionalBridge: '<strong>Ponto de ancoragem:</strong> Repetir e detalhar é uma forma de insistir emocionalmente numa ideia. Em português: <strong>"Minha casa, minha casa lá na montanha"</strong> — dito duas vezes, com carinho.',
                  question: 'Por que a frase repete "my home" em vez de dizer "my mountain home" só uma vez?',
                  options: [
                    { text: 'Porque a repetição, seguida do detalhe ("mountain"), reforça emocionalmente a importância do lar antes de especificá-lo.', isCorrect: true },
                    { text: 'Porque o autor esqueceu que já tinha mencionado a palavra "home" antes.', isCorrect: false },
                    { text: 'Porque são duas casas diferentes pertencentes à mesma pessoa.', isCorrect: false },
                    { text: 'Porque a repetição é um erro gramatical que deveria ser evitado.', isCorrect: false },
                  ],
                },
                {
                  id: 5,
                  lyricQuote: '"Take me home, where I belong."',
                  targetAudience: 'Às estradas/ao caminho, unindo o pedido de ser levado ao motivo de ser levado.',
                  phraseAnatomy: '<strong>Pedido + motivo:</strong> "Take me home" é o pedido central; "where I belong" — introduzido pelo pronome relativo de lugar <em>where</em> — explica por que esse destino importa, sem precisar repetir a palavra "home".',
                  emotionalBridge: '<strong>Ponto de ancoragem:</strong> O motivo (pertencimento) é o que dá peso emocional ao pedido simples de ser levado. Em português: <strong>"me leve pra casa, pro lugar onde eu pertenço"</strong>.',
                  question: 'Qual é a função de "where I belong" depois do pedido "take me home"?',
                  options: [
                    { text: 'Explica o motivo emocional por trás do pedido, conectando o destino físico (casa) ao sentimento de pertencimento.', isCorrect: true },
                    { text: 'Pergunta ao motorista qual é o endereço exato de destino.', isCorrect: false },
                    { text: 'Contradiz o pedido anterior, sugerindo que a pessoa não sabe onde quer ir.', isCorrect: false },
                    { text: 'É uma frase solta sem relação com o pedido "take me home".', isCorrect: false },
                  ],
                },
              ],
            },
            // ── Fase 5 — MINIJOGO 5 / Participação Ativa (Ouvinte Preditivo) ──
            participation: {
              segments: [
                {
                  id: 1,
                  audioSegment: 'Take me home,',
                  question: 'Escolha a continuação natural do trecho:',
                  fullText: 'Take me home, country roads.',
                  fullTranslation: 'Leve-me para casa, estradas do interior.',
                  translationKeyNote: '<strong>Take me home</strong> traduz-se diretamente por "leve-me para casa". Não usamos "lead" ou "bring" aqui porque "take" expressa a condução de um ponto A até o destino final desejado.',
                  patternName: 'Imperativo Direto de Invocação',
                  cognitiveShift: '<strong>PT-BR vs. ENG:</strong> Em português tendemos a inserir conectores redundantes ("e me leva"). Em inglês nativo, o pedido emocional dispensa rodeios: o verbo surge cru no imperativo (<em>take me home</em>), e o complemento que vem depois da vírgula nomeia quem/o que realiza esse pedido.',
                  auditoryAnchor: '<strong>Dica de percepção auditiva:</strong> Depois da vírgula, o tom cai levemente antes de subir de novo no substantivo seguinte — é o padrão de uma lista de dois elementos (pedido + meio de realizá-lo), não de uma frase nova.',
                  expandedExamples: [
                    { eng: 'Take me there, no questions asked.', pt: 'Me leve até lá, sem perguntas.' },
                    { eng: "Drive me home, it's getting late.", pt: 'Me leve pra casa, está ficando tarde.' },
                    { eng: 'Walk me out, I need some air.', pt: 'Me acompanhe até a saída, preciso de ar.' },
                  ],
                  syntaxConstraint: 'Depois de um pedido no imperativo com vírgula ("take me home,"), a continuação natural nomeia o meio ou agente que cumpre esse pedido — não introduz uma ideia nova desconectada.',
                  emotionalConstraint: 'O tom é de súplica calorosa por retorno ao lar. A continuação precisa reforçar esse retorno, não desviar pra outro assunto.',
                  fatalRupture: 'A opção escolhida introduziu uma ideia que quebra a linha de pedido-resposta — soa como se fosse o início de outra frase, não a continuação natural desta.',
                  options: [
                    { text: 'country roads.', isCorrect: true },
                    { text: 'to the city lights.', isCorrect: false },
                    { text: 'and never look back.', isCorrect: false },
                    { text: 'before the sun goes down.', isCorrect: false },
                  ],
                },
                {
                  id: 2,
                  audioSegment: 'To the place',
                  question: 'Escolha a continuação natural do trecho:',
                  fullText: 'To the place I belong.',
                  fullTranslation: 'Para o lugar ao qual eu pertenço.',
                  translationKeyNote: '<strong>The place I belong</strong> é "o lugar ao qual eu pertenço" — repare que em inglês o pronome relativo (that/which) some, algo que não acontece naturalmente em português.',
                  patternName: 'Oração Relativa com Pronome Omitido',
                  cognitiveShift: '<strong>PT-BR vs. ENG:</strong> Em português quase sempre mantemos o conector ("o lugar AO QUAL eu pertenço"). O inglês falado corta esse pronome relativo quando ele não é sujeito da oração seguinte — "the place I belong", sem "that" ou "which".',
                  auditoryAnchor: '<strong>Dica de percepção auditiva:</strong> Não espere ouvir nenhuma palavra de ligação entre "place" e "I belong" — o encontro direto das duas palavras já é a estrutura correta, não um erro.',
                  expandedExamples: [
                    { eng: "That's the man I told you about.", pt: 'Esse é o homem sobre quem eu te falei.' },
                    { eng: 'This is the song I love the most.', pt: 'Essa é a música que eu mais amo.' },
                    { eng: "Here's the reason I called.", pt: 'Aqui está o motivo pelo qual eu liguei.' },
                  ],
                  syntaxConstraint: 'Depois de um substantivo definido ("the place"), a oração relativa que o qualifica pode vir sem pronome relativo quando esse pronome não é o sujeito da oração seguinte.',
                  emotionalConstraint: 'A frase define pertencimento como identidade, não como localização temporária — a continuação precisa reforçar esse laço permanente.',
                  fatalRupture: 'A opção escolhida trata o lugar como algo temporário ou factual (visita, trabalho), esvaziando o peso emocional de pertencimento que a frase pede.',
                  options: [
                    { text: 'I belong.', isCorrect: true },
                    { text: 'I visited once.', isCorrect: false },
                    { text: 'nobody remembers.', isCorrect: false },
                    { text: 'where I work every day.', isCorrect: false },
                  ],
                },
                {
                  id: 3,
                  audioSegment: 'West Virginia,',
                  question: 'Escolha a continuação natural do trecho:',
                  fullText: 'West Virginia, mountain mama.',
                  fullTranslation: 'Virgínia Ocidental, mãe das montanhas.',
                  translationKeyNote: '<strong>Mountain mama</strong> não tem tradução literal direta — funciona como um apelido afetuoso que personifica a terra natal como uma figura materna. Traduza pelo sentimento, não palavra por palavra.',
                  patternName: 'Aposto Afetivo (Nome + Apelido)',
                  cognitiveShift: '<strong>PT-BR vs. ENG:</strong> Em português apresentaríamos o lugar e DEPOIS explicaríamos o carinho ("a Virgínia, que é como uma mãe pra mim"). O inglês poético comprime isso num aposto direto, sem verbo de ligação: nome, vírgula, apelido.',
                  auditoryAnchor: '<strong>Dica de percepção auditiva:</strong> As duas partes são ditas quase no mesmo fôlego, com uma pausa breve na vírgula — não uma pausa longa como se fossem duas frases separadas.',
                  expandedExamples: [
                    { eng: 'New York, city that never sleeps.', pt: 'Nova York, cidade que nunca dorme.' },
                    { eng: 'My grandmother, keeper of every story.', pt: 'Minha avó, guardiã de toda história.' },
                    { eng: 'The ocean, giver of life.', pt: 'O oceano, doador de vida.' },
                  ],
                  syntaxConstraint: 'Um nome próprio seguido de vírgula pode ser imediatamente qualificado por um aposto — uma frase curta sem verbo que descreve ou personifica o substantivo anterior.',
                  emotionalConstraint: 'O apelido carinhoso exige que a continuação mantenha o tom afetivo, não factual/estatístico.',
                  fatalRupture: 'A opção escolhida trouxe um dado objetivo (população, clima) em vez de manter o apelido afetivo — isso quebra o tom poético da personificação.',
                  options: [
                    { text: 'mountain mama.', isCorrect: true },
                    { text: 'population two million.', isCorrect: false },
                    { text: 'is where I was born.', isCorrect: false },
                    { text: 'has beautiful weather.', isCorrect: false },
                  ],
                },
                {
                  id: 4,
                  audioSegment: 'My home,',
                  question: 'Escolha a continuação natural do trecho:',
                  fullText: 'My home, my mountain home.',
                  fullTranslation: 'Minha casa, minha casa na montanha.',
                  translationKeyNote: 'A repetição de "my home" seguida de "my mountain home" não é redundância — é reforço emocional com detalhamento. Traduza mantendo a repetição, não resuma.',
                  patternName: 'Repetição com Detalhamento Progressivo',
                  cognitiveShift: '<strong>PT-BR vs. ENG:</strong> Em português tendemos a evitar repetir a mesma palavra, buscando sinônimos. O inglês emocional/poético faz o oposto: repete de propósito, e só na repetição adiciona o detalhe novo (mountain).',
                  auditoryAnchor: '<strong>Dica de percepção auditiva:</strong> A segunda vez que "home" aparece carrega mais peso tônico que a primeira — é o ponto que a frase quer destacar.',
                  expandedExamples: [
                    { eng: 'My friend, my oldest friend, was there.', pt: 'Meu amigo, meu amigo mais antigo, estava lá.' },
                    { eng: 'Her voice, her gentle voice, calmed me down.', pt: 'A voz dela, sua voz gentil, me acalmou.' },
                    { eng: 'This song, this very song, changed my life.', pt: 'Essa música, essa mesma música, mudou minha vida.' },
                  ],
                  syntaxConstraint: 'Repetir um substantivo já mencionado, seguido de um detalhe novo, é uma estrutura válida de ênfase — não deve ser lida como erro de repetição.',
                  emotionalConstraint: 'A repetição existe para insistir emocionalmente na importância do lar — a continuação precisa detalhar, não introduzir um fato administrativo (venda, reparo).',
                  fatalRupture: 'A opção escolhida trouxe uma informação prática/burocrática sobre a casa, quebrando o tom emocional que a repetição estava construindo.',
                  options: [
                    { text: 'my mountain home.', isCorrect: true },
                    { text: 'is far from here.', isCorrect: false },
                    { text: 'was sold last year.', isCorrect: false },
                    { text: 'needs a new roof.', isCorrect: false },
                  ],
                },
                {
                  id: 5,
                  audioSegment: 'Take me home,',
                  question: 'Escolha a continuação natural do trecho:',
                  fullText: 'Take me home, where I belong.',
                  fullTranslation: 'Leve-me para casa, para onde eu pertenço.',
                  translationKeyNote: '<strong>Where I belong</strong> = "para onde eu pertenço". "Where" aqui substitui "home" sem repeti-lo, unindo pedido e motivo numa frase só.',
                  patternName: "Pedido + Motivo com 'WHERE'",
                  cognitiveShift: '<strong>PT-BR vs. ENG:</strong> Em português muitas vezes explicaríamos o motivo numa segunda frase ("me leve pra casa. É onde eu pertenço."). O inglês funde as duas ideias com "where", sem precisar de ponto final no meio.',
                  auditoryAnchor: '<strong>Dica de percepção auditiva:</strong> "Where" aqui não é pergunta — não sobe o tom no final. Ele soa como uma continuação suave da primeira parte, não uma nova sentença.',
                  expandedExamples: [
                    { eng: 'Take me back to where it all began.', pt: 'Me leve de volta pra onde tudo começou.' },
                    { eng: 'She returned to where she felt safe.', pt: 'Ela voltou pra onde se sentia segura.' },
                    { eng: 'Bring me to where the music plays.', pt: 'Me leve pra onde a música toca.' },
                  ],
                  syntaxConstraint: 'Depois de um pedido de destino ("take me home,"), "where" pode introduzir o motivo desse destino sem repetir o substantivo já mencionado.',
                  emotionalConstraint: 'O motivo (pertencimento) precisa reforçar o pedido, não introduzir um destino genérico ou contraditório.',
                  fatalRupture: 'A opção escolhida introduziu um destino genérico ou contraditório (hotel, lugar longe de casa), quebrando a coerência emocional do pedido original.',
                  options: [
                    { text: 'where I belong.', isCorrect: true },
                    { text: 'to a hotel room.', isCorrect: false },
                    { text: 'I forgot the way.', isCorrect: false },
                    { text: 'somewhere far from home.', isCorrect: false },
                  ],
                },
              ],
            },
          },
        },
      ];

      // ── Estado ─────────────────────────────────────────────────────
      function mjFreshState() {
        return {
          view: 'library',
          songId: null,
          sessionErrors: 0,
          _lastScore: 0,
          // Fase 1 — MINIJOGO 1 / Verse Sandbox (sistema fixo, ver mjRenderPhase1)
          phase1v: { verseIdx: 0, loadedVerseIdx: -1, order: [], used: [], selected: [], score: 0, streak: 0, timeLeft: 100, timerId: null, paused: false, feedback: null, errorCount: 0, ended: false },
          // Fase 2 — MINIJOGO 2 / Sentence Branching (sistema fixo, ver mjRenderPhase2)
          phase2b: { roundIdx: 0, loadedRoundIdx: -1, shuffled: [], score: 0, streak: 0, timeLeft: 100, timerId: null, paused: false, feedback: null, errorCount: 0, ended: false },
          // Fase 3 — MINIJOGO 3 / Semantic Network (sistema fixo, ver mjRenderPhase3)
          phase3n: { roundIdx: 0, loadedRoundIdx: -1, shuffled: [], foundIds: [], score: 0, streak: 0, timeLeft: 100, timerId: null, paused: false, feedback: null, errorCount: 0, ended: false },
          // Fase 4 — Context
          // Fase 4 — MINIJOGO 4 / Context Understanding (sistema fixo, ver mjRenderPhase4)
          // correctFound é lido por mjConclude() (Fase 5) pro cálculo do score final — manter o nome.
          phase4: { qIdx: 0, loadedQIdx: -1, shuffledOptions: [], chosenIdx: null, score: 0, streak: 0, timeLeft: 100, timerId: null, paused: false, feedback: null, correctFound: 0, errorCount: 0, ended: false },
          // Fase 5 — Participation
          // Fase 5 — MINIJOGO 5 / Participação Ativa (sistema fixo, ver mjRenderPhase5)
          // correctCount é lido por mjConclude() pro cálculo do score final — manter o nome.
          phase5: { segIdx: 0, loadedSegIdx: -1, started: false, playing: false, shuffledOptions: [], chosenIdx: null, score: 0, streak: 0, timeLeft: 100, timerId: null, paused: false, feedback: null, correctCount: 0, errorCount: 0 },
        };
      }
      let mjState = mjFreshState();

      function mjClearTimers() {
        if (mjState.phase1v.timerId) clearInterval(mjState.phase1v.timerId);
        if (mjState.phase2b.timerId) clearInterval(mjState.phase2b.timerId);
        if (mjState.phase3n.timerId) clearInterval(mjState.phase3n.timerId);
        if (mjState.phase4.timerId) clearInterval(mjState.phase4.timerId);
        if (mjState.phase5.timerId) clearInterval(mjState.phase5.timerId);
      }

      function mjReset() {
        mjClearTimers();
        MJAudio.stop();
        mjState = mjFreshState();
      }

      function mjStartSong(id) {
        mjReset();
        mjState.songId = id;
        mjState.view = 'phase1';
        renderMusicJourney();
      }

      function mjShuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      }

      // ── Audio Engine (isolado do AudioEngine global) ───────────────
      const MJAudio = (() => {
        let _audio = null,
          _speaking = false,
          _clockId = null;
        function stop() {
          if (_audio) {
            _audio.pause();
            _audio.currentTime = 0;
            _audio = null;
          }
          if (_speaking) {
            window.speechSynthesis && window.speechSynthesis.cancel();
            _speaking = false;
          }
          if (_clockId) {
            acStopElapsed(_clockId, true);
            _clockId = null;
          }
        }
        function playFile(url, onEnd, clockId) {
          stop();
          const a = new Audio(url);
          _audio = a;
          if (clockId) {
            _clockId = clockId;
            acBindRealAudio(clockId, a);
          }
          a.onended = () => {
            _audio = null;
            if (clockId) acStopElapsed(clockId, true);
            onEnd && onEnd();
          };
          a.onerror = () => {
            _audio = null;
            speakRobot('Audio unavailable', onEnd, clockId);
          };
          a.play().catch(() => speakRobot('Audio unavailable', onEnd, clockId));
        }
        function speakRobot(text, onEnd, clockId) {
          if (!window.speechSynthesis) {
            onEnd && onEnd();
            return;
          }
          stop();
          _speaking = true;
          if (clockId) {
            _clockId = clockId;
            acStartElapsed(clockId);
          }
          const u = new SpeechSynthesisUtterance(text);
          u.lang = 'en-US';
          u.rate = 0.88;
          u.pitch = 0.7;
          u.volume = 1;
          const voices = window.speechSynthesis.getVoices();
          const en = voices.find((v) => v.lang.startsWith('en') && v.localService);
          if (en) u.voice = en;
          u.onend = u.onerror = () => {
            _speaking = false;
            if (clockId) acStopElapsed(clockId, true);
            onEnd && onEnd();
          };
          window.speechSynthesis.speak(u);
        }
        function play(audioFile, text, onEnd, clockId) {
          audioFile ? playFile(audioFile, onEnd, clockId) : speakRobot(text, onEnd, clockId);
        }
        return { play, stop };
      })();

      function mjPlayAudio(btn) {
        const song = MJ_SONGS.find((s) => s.id === mjState.songId);
        if (!song) return;
        if (btn.dataset.playing === 'true') {
          MJAudio.stop();
          btn.dataset.playing = 'false';
          btn.innerHTML = '▶ Ouvir';
          return;
        }
        btn.dataset.playing = 'true';
        btn.innerHTML = '■ Parar';
        MJAudio.play(
          song.audioFile,
          song.audioText,
          () => {
            btn.dataset.playing = 'false';
            btn.innerHTML = '▶ Ouvir';
          },
          'mj-audio-clock'
        );
      }

      // ── Helpers ────────────────────────────────────────────────────
      function mjStars(l) {
        return ['★', '★★', '★★★'][l - 1] || '★';
      }
      function mjLevelLabel(l) {
        return ['Iniciante', 'Intermediário', 'Avançado'][l - 1] || 'Iniciante';
      }
      function mjPct(score) {
        return [0, 33, 66, 100][score] || 0;
      }
      function mjBackBtn(label, fn) {
        return `<button onclick="${fn}" style="background:transparent;border:none;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;padding:0;margin-bottom:20px;display:flex;align-items:center;gap:4px">← ${label}</button>`;
      }
      function mjPhaseBar(cur, tot, label, song) {
        const dots = Array.from({ length: tot }, (_, i) => `<div style="width:${i < cur ? 24 : 8}px;height:4px;border-radius:2px;background:${i < cur ? 'var(--red)' : 'var(--border)'}"></div>`).join('');
        return `<div style="margin-bottom:20px">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--red)">Fase ${cur} — ${label}</div>
                  <div style="font-size:11px;color:var(--ink4)">${song.title}</div>
                </div>
                <div style="display:flex;gap:4px">${dots}</div>
              </div>`;
      }
      function mjPlayBtn() {
        return `<span style="display:inline-flex;align-items:center;gap:8px">
          <button onclick="mjPlayAudio(this)" style="display:flex;align-items:center;gap:5px;padding:5px 12px;background:var(--red-dim);border:1px solid var(--red-mid);border-radius:20px;cursor:pointer;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;color:var(--red);text-transform:uppercase;transition:all 0.15s" onmouseover="this.style.background='var(--red-mid)'" onmouseout="this.style.background='var(--red-dim)'">▶ Ouvir</button>
          <span id="mj-audio-clock" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;color:var(--ink4)"></span>
        </span>`;
      }
      // ── Render principal ───────────────────────────────────────────
      function renderMusicJourney() {
        const container = document.getElementById('cig-content');
        if (!container) return;
        if (mjState.view === 'library') {
          container.innerHTML = mjRenderLibrary();
          return;
        }
        const song = MJ_SONGS.find((s) => s.id === mjState.songId);
        if (!song) {
          mjReset();
          renderMusicJourney();
          return;
        }
        const renders = { phase1: mjRenderPhase1, phase2: mjRenderPhase2, phase3: mjRenderPhase3, phase4: mjRenderPhase4, phase5: mjRenderPhase5, result: mjRenderResult };
        if (renders[mjState.view]) container.innerHTML = renders[mjState.view](song);
      }

      // ── Library ────────────────────────────────────────────────────
      function mjRenderLibrary() {
        const cards = MJ_SONGS.map((song) => {
          const prog = mjGetProgress(song.id);
          const pct = mjPct(prog.bestScore);
          const col = prog.bestScore === 3 ? 'var(--gold)' : prog.bestScore === 0 ? 'var(--ink4)' : 'var(--red)';
          const lcol = song.level === 1 ? 'var(--a1)' : song.level === 2 ? 'var(--b1)' : 'var(--red)';
          return `<div style="background:var(--surface);border:2px solid var(--border);border-radius:12px;overflow:hidden;cursor:pointer;transition:border-color 0.15s" onmouseover="this.style.borderColor='var(--red)'" onmouseout="this.style.borderColor='var(--border)'" onclick="mjStartSong('${song.id}')">
                  <div style="height:90px;background:linear-gradient(135deg,var(--red2) 0%,var(--red) 100%);display:flex;align-items:center;justify-content:center;font-size:36px">${song.emoji}</div>
                  <div style="padding:14px 16px 16px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;line-height:1.2;margin-bottom:2px">${song.title}</div>
                    <div style="font-size:12px;color:var(--ink3);margin-bottom:10px">${song.artist}</div>
                    <div style="margin-bottom:10px"><span style="display:inline-block;padding:2px 8px;border-radius:20px;font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;background:var(--bg2);color:${lcol}">${mjStars(song.level)} ${mjLevelLabel(song.level)}</span></div>
                    <div style="font-size:11px;color:var(--ink3);margin-bottom:6px;font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:1px;text-transform:uppercase">Você vai aprender</div>
                    <div style="margin-bottom:12px">${song.expressions.map((e) => `<div style="font-size:12px;color:var(--ink2);line-height:1.8">• ${e}</div>`).join('')}</div>
                    <div style="display:flex;align-items:center;gap:8px">
                      <div style="flex:1;height:4px;background:var(--bg2);border-radius:2px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${col};border-radius:2px;transition:width 0.4s"></div></div>
                      <span style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;color:${col};min-width:28px;text-align:right">${pct}%</span>
                    </div>
                  </div>
                </div>`;
        }).join('');
        return `<div>
                <div style="margin-bottom:20px">
                  <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:22px;font-weight:700;margin-bottom:4px">Central Music</div>
                  <div style="font-size:13px;color:var(--ink3)">Aprenda inglês através de músicas reais. Cada música, uma pequena jornada.</div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px">${cards}</div>
              </div>`;
      }

      // ── Helpers visuais das fases novas ─────────────────────────────
      function mjTimerLabel(timeLeft) {
        return `<div style="display:flex;align-items:center;gap:6px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:${timeLeft <= 10 ? 'var(--red)' : 'var(--ink4)'}">⏱ ${timeLeft}s</div>`;
      }
      function mjWordTile(label, onclick, disabled) {
        return `<button ${disabled ? 'disabled' : ''} onclick="${onclick}" style="padding:8px 14px;background:${disabled ? 'var(--bg2)' : 'var(--surface)'};border:2px solid var(--border);border-radius:8px;font-family:'Barlow',sans-serif;font-size:13px;font-weight:500;color:${disabled ? 'var(--ink4)' : 'var(--ink)'};cursor:${disabled ? 'default' : 'pointer'};transition:all 0.15s" onmouseover="if(!${!!disabled})this.style.borderColor='var(--red)'" onmouseout="if(!${!!disabled})this.style.borderColor='var(--border)'">${label}</button>`;
      }
      function mjFoundFeedback(item, seconds) {
        if (!item) return '';
        return `<div style="margin-top:14px;padding:12px 16px;background:var(--surface2);border-left:3px solid var(--gold);border-radius:0 8px 8px 0;font-size:13px;color:var(--ink2);line-height:1.6"><strong>${item.en}</strong> — ${item.pt}</div>`;
      }

      // ═══════════════════════════════════════════════════════════════
      // FASE 1 — MINIJOGO 1 / VERSE SANDBOX (mjvs*) — sistema fixo
      // O sistema antigo (palavra-a-palavra) foi removido. mjRenderPhase1
      // é, agora, o próprio Minijogo 1: chunks por verso, overlay de
      // feedback, timer, pontos/combo — no formato do protótipo enviado.
      // Toda música em MJ_SONGS precisa de `phases.sandbox.verses`
      // preenchido (ver instruções acima de MJ_SONGS); 'country_roads'
      // é o exemplo/base. Funções agrupadas aqui, na ordem de uso:
      // acesso → carregar verso → interações (tap/undo/limpar/ouvir)
      // → validar/tempo esgotado → fechar feedback → renderizar.
      // // INSTRUÇÕES // — pra editar o visual do card, mexa nas
      // classes .mjvs-* no <style> principal (procure por "MINIJOGO 1
      // (VERSE SANDBOX)"); pra editar a mecânica, mexa só nas funções
      // abaixo, sem tocar em nada da Fase 2 em diante.
      // ═══════════════════════════════════════════════════════════════

      function mjvsCurrentSong() {
        return MJ_SONGS.find((s) => s.id === mjState.songId);
      }
      function mjvsCurrentVerse() {
        const song = mjvsCurrentSong();
        if (!song) return null;
        return song.phases.sandbox.verses[mjState.phase1v.verseIdx] || null;
      }

      // Monta o banco embaralhado (chunks corretos + distratores) do
      // verso `idx` e reinicia o timer de 100 → 0. Só é chamado quando
      // o verso muda (não a cada re-render), pra não reembaralhar toda
      // hora nem reiniciar o timer sem motivo.
      function mjvsLoadVerse(idx) {
        const song = mjvsCurrentSong();
        const st = mjState.phase1v;
        if (!song) return;
        if (st.timerId) clearInterval(st.timerId);
        const verse = song.phases.sandbox.verses[idx];
        const pool = mjShuffle([...verse.chunks, ...(verse.distractors || [])]);
        st.verseIdx = idx;
        st.loadedVerseIdx = idx;
        st.order = pool;
        st.used = pool.map(() => false);
        st.selected = [];
        st.timeLeft = 100;
        st.paused = false;
        st.feedback = null;
        st.timerId = setInterval(() => {
          if (st.paused) return;
          st.timeLeft = Math.max(0, st.timeLeft - 0.6);
          // Atualiza só a barra via DOM direto (sem re-render do card
          // inteiro 5x/s) — mesma técnica do protótipo original.
          const bar = document.getElementById('mjvs-timer-bar');
          if (bar) {
            bar.style.width = st.timeLeft + '%';
            bar.classList.toggle('warn', st.timeLeft <= 30);
          }
          if (st.timeLeft <= 0) {
            clearInterval(st.timerId);
            mjvsTimeout();
          }
        }, 200);
      }

      function mjvsTapChunk(orderIdx) {
        const st = mjState.phase1v;
        if (st.paused || st.used[orderIdx]) return;
        st.used[orderIdx] = true;
        st.selected.push(orderIdx);
        renderMusicJourney();
      }

      function mjvsUntapChunk(selIdx) {
        const st = mjState.phase1v;
        if (st.paused) return;
        const orderIdx = st.selected[selIdx];
        st.used[orderIdx] = false;
        st.selected.splice(selIdx, 1);
        renderMusicJourney();
      }

      function mjvsClear() {
        const st = mjState.phase1v;
        if (st.paused) return;
        st.selected.forEach((oi) => (st.used[oi] = false));
        st.selected = [];
        renderMusicJourney();
      }

      function mjvsPlayVerseAudio() {
        const verse = mjvsCurrentVerse();
        if (!verse) return;
        MJAudio.play(verse.audioFile || null, verse.fullText, null, null);
      }

      const MJVS_PENALTY = 50;

      function mjvsCheck() {
        const st = mjState.phase1v;
        if (st.paused) return;
        clearInterval(st.timerId);
        const verse = mjvsCurrentVerse();
        if (!verse) return;
        const expected = verse.chunks.map((c) => c.en).join(' ');
        const attempt = st.selected.map((oi) => st.order[oi].en).join(' ');
        st.paused = true;
        if (expected === attempt) {
          const bonus = Math.floor(st.timeLeft * 1.5);
          const gained = 150 + bonus;
          st.score += gained;
          st.streak += 1;
          st.feedback = { type: 'success', gained, bonus };
        } else {
          st.streak = 0;
          st.score = Math.max(0, st.score - MJVS_PENALTY);
          st.errorCount++;
          mjState.sessionErrors++;
          st.feedback = { type: 'error' };
        }
        renderMusicJourney();
      }

      function mjvsTimeout() {
        const st = mjState.phase1v;
        st.streak = 0;
        st.score = Math.max(0, st.score - MJVS_PENALTY);
        st.errorCount++;
        mjState.sessionErrors++;
        st.paused = true;
        st.feedback = { type: 'timeout' };
        renderMusicJourney();
      }

      // REGRA FIXA (igual ao Minijogo 2): acerto, erro ou tempo esgotado
      // — o fechamento do feedback SEMPRE avança pro próximo verso. Na
      // última verso, encerra a fase (sem repetir) e segue pra Fase 2.
      function mjvsCloseFeedback() {
        const song = mjvsCurrentSong();
        const st = mjState.phase1v;
        if (!song) return;
        const verses = song.phases.sandbox.verses;
        st.feedback = null;
        if (st.verseIdx + 1 < verses.length) {
          mjvsLoadVerse(st.verseIdx + 1);
        } else {
          if (st.timerId) clearInterval(st.timerId);
          st.ended = true;
        }
        renderMusicJourney();
      }

      function mjvsChunkHtml(chunk, isTarget, onclick, used) {
        return `<div class="mjvs-chunk${used ? ' used' : ''}" onclick="${used ? '' : onclick}">
                  <div class="mjvs-chunk-main"><span class="mjvs-chunk-icon">${chunk.icon || '💬'}</span><span>${chunk.en}</span></div>
                  ${isTarget ? `<span class="mjvs-chunk-sub">${chunk.pt}</span>` : ''}
                </div>`;
      }

      function mjvsFeedbackHtml(fb, verse) {
        const cfg = {
          success: { icon: '✓', title: 'Verso Perfeito! 🎉', sub: `+${fb.gained} pontos (+${fb.bonus} bônus de tempo)`, btn: 'Próximo Verso' },
          error: { icon: '✕', title: 'Ordem Incorreta ❌', sub: `Perdeu ${MJVS_PENALTY} pontos e o verso avança.`, btn: 'Entendido, Próximo Verso ➔' },
          timeout: { icon: '⌛', title: 'Tempo Esgotado! ⏰', sub: `Perdeu ${MJVS_PENALTY} pontos por esgotamento de tempo.`, btn: 'Continuar ➔' },
        }[fb.type];
        let box;
        if (fb.type === 'success') {
          const exs = verse.successExplanation.examples
            .map((ex) => `<div class="mjvs-ex-item"><span class="mjvs-ex-en">"${ex.en}"</span><span class="mjvs-ex-pt">${ex.pt}</span></div>`)
            .join('');
          box = `<div class="mjvs-explain">
                   <div class="mjvs-concept">${verse.successExplanation.concept}</div>
                   <div class="mjvs-ex-title">💬 Como usar na vida real:</div>
                   <div class="mjvs-ex-list">${exs}</div>
                 </div>`;
        } else {
          const label = fb.type === 'timeout' ? '⏰ Dica para a próxima:' : '💡 Motivo da falha:';
          box = `<div class="mjvs-explain err">
                   <div class="mjvs-concept"><strong>${label}</strong> ${verse.errorHint}</div>
                 </div>`;
        }
        return `<div class="mjvs-overlay active">
                  <div class="mjvs-fcard ${fb.type}">
                    <div class="mjvs-fcard-head">
                      <div class="mjvs-fbadge">${cfg.icon}</div>
                      <h3 class="mjvs-ftitle">${cfg.title}</h3>
                      <p class="mjvs-fsub">${cfg.sub}</p>
                    </div>
                    ${box}
                    <button class="mjvs-fbtn ${fb.type}" onclick="mjvsCloseFeedback()">${cfg.btn}</button>
                  </div>
                </div>`;
      }

      function mjRenderPhase1(song) {
        const st = mjState.phase1v;
        const verses = song.phases.sandbox.verses;

        if (st.ended) {
          return `<div>
                  ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                  ${mjPhaseBar(1, 5, 'Sentence Sandbox', song)}
                  <div class="mjvs-card" style="text-align:center">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:800;color:var(--red)">${st.score} pts</div>
                    <div style="font-size:12px;color:var(--ink3);margin-bottom:14px">${verses.length} de ${verses.length} versos completados</div>
                    <button onclick="mjState.view='phase2';renderMusicJourney()" style="width:100%;padding:12px;background:var(--red);border:none;border-radius:8px;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:1px;cursor:pointer;text-transform:uppercase">Fase 2: Ramificar →</button>
                  </div>
                </div>`;
        }

        if (st.loadedVerseIdx !== st.verseIdx) mjvsLoadVerse(st.verseIdx);
        const verse = verses[st.verseIdx];

        const targetHtml = st.selected.length
          ? st.selected.map((oi, i) => mjvsChunkHtml(st.order[oi], true, `mjvsUntapChunk(${i})`, false)).join('')
          : `<span class="mjvs-target-hint">Toque nos blocos abaixo para construir o verso...</span>`;
        const bankHtml = st.order.map((c, oi) => mjvsChunkHtml(c, false, `mjvsTapChunk(${oi})`, st.used[oi])).join('');

        const fb = st.feedback;
        const overlay = fb ? mjvsFeedbackHtml(fb, verse) : '';
        const shakeClass = fb && fb.type === 'error' ? ' mjvs-shake' : '';

        return `<div>
                ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                ${mjPhaseBar(1, 5, 'Sentence Sandbox', song)}
                <div class="mjvs-card${shakeClass}">
                  ${overlay}
                  <div class="mjvs-topbar">
                    <span class="mjvs-tag">🎵 Lyric Sandbox</span>
                    <div class="mjvs-stats">
                      <span>Pontos: <strong>${st.score}</strong></span>
                      <span>Combo: <strong>${st.streak}</strong> 🔥</span>
                    </div>
                  </div>
                  <div class="mjvs-player">
                    <div>
                      <div class="mjvs-player-title">Verso ${st.verseIdx + 1} de ${verses.length}</div>
                      <div class="mjvs-player-sub">${song.title}</div>
                    </div>
                    <button class="mjvs-btn-audio" onclick="mjvsPlayVerseAudio()">🔊 Ouvir Verso</button>
                  </div>
                  <div class="mjvs-timer-track"><div class="mjvs-timer-bar${st.timeLeft <= 30 ? ' warn' : ''}" id="mjvs-timer-bar" style="width:${st.timeLeft}%"></div></div>
                  <div class="mjvs-section-label"><span>Sua Construção</span><span style="color:var(--a1)">Tradução Ativa</span></div>
                  <div class="mjvs-target">${targetHtml}</div>
                  <div class="mjvs-section-label"><span>Blocos de Expressão (Chunks)</span></div>
                  <div class="mjvs-bank">${bankHtml}</div>
                  <div class="mjvs-actions">
                    <button class="mjvs-btn mjvs-btn-reset" onclick="mjvsClear()">Limpar</button>
                    <button class="mjvs-btn mjvs-btn-check" onclick="mjvsCheck()">Validar Verso</button>
                  </div>
                </div>
              </div>`;
      }

      // ═══════════════════════════════════════════════════════════════
      // MINIJOGO 2 — SENTENCE BRANCHING (mjsb*)
      // Escolha entre 4 ramos (branches) qual completa a estrutura-base
      // (stem) formando a tradução-alvo. Diferente do Minijogo 1: erro
      // ou tempo esgotado NÃO repetem a rodada — sempre avança, com
      // penalidade de pontos (MJSB_PENALTY). Reaproveita o overlay/card
      // de feedback do Minijogo 1 (.mjvs-*) — só o miolo do card muda
      // (.mjsb-*). Funções agrupadas na ordem de uso: acesso → carregar
      // rodada → escolher ramo → tempo esgotado → fechar feedback →
      // renderizar. // INSTRUÇÕES // — visual: classes .mjsb-* no
      // <style> principal (procure "MINIJOGO 2 (SENTENCE BRANCHING)");
      // mecânica: só as funções abaixo, sem tocar na Fase 1 nem na 3+.
      // ═══════════════════════════════════════════════════════════════

      const MJSB_PENALTY = 50;

      function mjsbCurrentSong() {
        return MJ_SONGS.find((s) => s.id === mjState.songId);
      }
      function mjsbCurrentRound() {
        const song = mjsbCurrentSong();
        if (!song) return null;
        return song.phases.branching.rounds[mjState.phase2b.roundIdx] || null;
      }

      // Embaralha os 4 ramos da rodada `idx` e reinicia o timer de
      // 100 → 0 — mesma técnica de mjvsLoadVerse (Minijogo 1): atualiza
      // só a barra via DOM direto, sem re-render pesado 5x/s.
      function mjsbLoadRound(idx) {
        const song = mjsbCurrentSong();
        const st = mjState.phase2b;
        if (!song) return;
        if (st.timerId) clearInterval(st.timerId);
        const round = song.phases.branching.rounds[idx];
        st.roundIdx = idx;
        st.loadedRoundIdx = idx;
        st.shuffled = mjShuffle(round.branches);
        st.timeLeft = 100;
        st.paused = false;
        st.feedback = null;
        st.timerId = setInterval(() => {
          if (st.paused) return;
          st.timeLeft = Math.max(0, st.timeLeft - 0.6);
          const bar = document.getElementById('mjsb-timer-bar');
          if (bar) {
            bar.style.width = st.timeLeft + '%';
            bar.classList.toggle('warn', st.timeLeft <= 30);
          }
          if (st.timeLeft <= 0) {
            clearInterval(st.timerId);
            mjsbTimeout();
          }
        }, 200);
      }

      function mjsbSelectBranch(i) {
        const st = mjState.phase2b;
        if (st.paused) return;
        clearInterval(st.timerId);
        const round = mjsbCurrentRound();
        if (!round) return;
        const branch = st.shuffled[i];
        st.paused = true;
        if (branch.type === 'correct') {
          const bonus = Math.floor(st.timeLeft * 1.5);
          const gained = 150 + bonus;
          st.score += gained;
          st.streak += 1;
          const spoken = (round.stem.replace('...', '') + ' ' + branch.text.replace('...', '')).replace(/\s+/g, ' ').trim();
          MJAudio.play(null, spoken, null, null);
          st.feedback = { type: 'success', gained, bonus };
        } else {
          st.streak = 0;
          st.score = Math.max(0, st.score - MJSB_PENALTY);
          st.errorCount++;
          mjState.sessionErrors++;
          st.feedback = { type: 'error', hintKey: branch.type };
        }
        renderMusicJourney();
      }

      function mjsbTimeout() {
        const st = mjState.phase2b;
        st.streak = 0;
        st.score = Math.max(0, st.score - MJSB_PENALTY);
        st.errorCount++;
        mjState.sessionErrors++;
        st.paused = true;
        st.feedback = { type: 'timeout' };
        renderMusicJourney();
      }

      // REGRA FIXA (igual ao protótipo): acerto, erro ou tempo esgotado
      // — o fechamento do feedback SEMPRE avança pra próxima rodada.
      // Na última rodada, encerra a fase (sem loop) e segue pra Fase 3.
      function mjsbCloseFeedback() {
        const song = mjsbCurrentSong();
        const st = mjState.phase2b;
        if (!song) return;
        const rounds = song.phases.branching.rounds;
        st.feedback = null;
        if (st.roundIdx + 1 < rounds.length) {
          mjsbLoadRound(st.roundIdx + 1);
        } else {
          if (st.timerId) clearInterval(st.timerId);
          st.ended = true;
        }
        renderMusicJourney();
      }

      function mjsbFeedbackHtml(fb, round) {
        const cfg = {
          success: { icon: '✓', title: 'Combinação Perfeita! 🎉', sub: `+${fb.gained} pontos (+${fb.bonus} bônus de tempo)`, btn: 'Avançar para o Próximo Desafio' },
          error: { icon: '✕', title: 'Erro de Conector ❌', sub: `Perdeu ${MJSB_PENALTY} pontos e o desafio avança.`, btn: 'Entendido, Próximo Desafio ➔' },
          timeout: { icon: '⌛', title: 'Tempo Esgotado! ⏰', sub: `Perdeu ${MJSB_PENALTY} pontos por esgotamento de tempo.`, btn: 'Continuar ➔' },
        }[fb.type];
        let box;
        if (fb.type === 'success') {
          const exs = round.successExplanation.examples
            .map((ex) => `<div class="mjvs-ex-item"><span class="mjvs-ex-en">"${ex.en}"</span><span class="mjvs-ex-pt">${ex.pt}</span></div>`)
            .join('');
          box = `<div class="mjvs-explain">
                   <div class="mjvs-concept">${round.successExplanation.concept}</div>
                   <div class="mjvs-ex-title">💬 Aplicação prática:</div>
                   <div class="mjvs-ex-list">${exs}</div>
                 </div>`;
        } else {
          const hintText = fb.type === 'timeout' ? 'Pense na conexão entre a estrutura base e a preposição exigida por ela.' : round.errorHints[fb.hintKey] || 'Esta combinação não faz sentido com a intenção do verso.';
          box = `<div class="mjvs-explain err">
                   <div class="mjvs-concept"><strong>💡 Motivo da falha:</strong> ${hintText}</div>
                 </div>`;
        }
        return `<div class="mjvs-overlay active">
                  <div class="mjvs-fcard ${fb.type}">
                    <div class="mjvs-fcard-head">
                      <div class="mjvs-fbadge">${cfg.icon}</div>
                      <h3 class="mjvs-ftitle">${cfg.title}</h3>
                      <p class="mjvs-fsub">${cfg.sub}</p>
                    </div>
                    ${box}
                    <button class="mjvs-fbtn ${fb.type}" onclick="mjsbCloseFeedback()">${cfg.btn}</button>
                  </div>
                </div>`;
      }

      function mjRenderPhase2(song) {
        const st = mjState.phase2b;
        const rounds = song.phases.branching.rounds;

        if (st.ended) {
          return `<div>
                  ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                  ${mjPhaseBar(2, 5, 'Sentence Branching', song)}
                  <div class="mjvs-card" style="text-align:center">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:800;color:var(--red)">${st.score} pts</div>
                    <div style="font-size:12px;color:var(--ink3);margin-bottom:14px">${rounds.length} de ${rounds.length} desafios completados</div>
                    <button onclick="mjState.view='phase3';renderMusicJourney()" style="width:100%;padding:12px;background:var(--red);border:none;border-radius:8px;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:1px;cursor:pointer;text-transform:uppercase">Fase 3: Rede Semântica →</button>
                  </div>
                </div>`;
        }

        if (st.loadedRoundIdx !== st.roundIdx) mjsbLoadRound(st.roundIdx);
        const round = rounds[st.roundIdx];

        const branchesHtml = st.shuffled
          .map((b, i) => `<div class="mjsb-branch" onclick="mjsbSelectBranch(${i})"><span class="mjsb-branch-text">${b.text}</span><span class="mjsb-branch-hint">${b.hint}</span></div>`)
          .join('');

        const fb = st.feedback;
        const overlay = fb ? mjsbFeedbackHtml(fb, round) : '';
        const shakeClass = fb && fb.type !== 'success' ? ' mjvs-shake' : '';

        return `<div>
                ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                ${mjPhaseBar(2, 5, 'Sentence Branching', song)}
                <div class="mjvs-card${shakeClass}">
                  ${overlay}
                  <div class="mjvs-topbar">
                    <span class="mjvs-tag">🌿 Sentence Branching</span>
                    <div class="mjvs-stats">
                      <span>Pontos: <strong>${st.score}</strong></span>
                      <span>Combo: <strong>${st.streak}</strong> 🔥</span>
                    </div>
                  </div>
                  <div class="mjsb-target">
                    <span class="mjsb-round-indicator">Desafio ${st.roundIdx + 1} de ${rounds.length}</span>
                    <div class="mjsb-target-label">Intenção do Verso (Tradução Alvo)</div>
                    <div class="mjsb-target-meaning">${round.targetMeaning}</div>
                  </div>
                  <div class="mjvs-timer-track"><div class="mjvs-timer-bar${st.timeLeft <= 30 ? ' warn' : ''}" id="mjsb-timer-bar" style="width:${st.timeLeft}%"></div></div>
                  <div class="mjsb-stem-wrap">
                    <div class="mjsb-stem"><span class="mjsb-stem-badge">Estrutura Base</span><span>${round.stem}</span></div>
                    <div class="mjsb-connector"></div>
                  </div>
                  <div class="mjsb-branches">${branchesHtml}</div>
                </div>
              </div>`;
      }

      // ═══════════════════════════════════════════════════════════════
      // MINIJOGO 3 — SEMANTIC NETWORK (mjsn*)
      // Toque só nas palavras corretas (isCorrect:true) da nuvem até
      // achar todas. Igual aos Minijogos 1 e 2: tocar numa errada, ou
      // o tempo esgotar, dá penalidade de pontos (MJSN_PENALTY) e
      // avança — nunca repete a rodada. Reaproveita o overlay/card de
      // feedback dos outros dois (.mjvs-*) — só o miolo do card muda
      // (.mjsn-*). Funções agrupadas na ordem de uso: acesso → carregar
      // rodada → tocar palavra → tempo esgotado → fechar feedback →
      // renderizar. // INSTRUÇÕES // — visual: classes .mjsn-* no
      // <style> principal (procure "MINIJOGO 3 (SEMANTIC NETWORK)");
      // mecânica: só as funções abaixo, sem tocar nas Fases 1, 2, 4+.
      // ═══════════════════════════════════════════════════════════════

      const MJSN_PENALTY = 50;

      function mjsnCurrentSong() {
        return MJ_SONGS.find((s) => s.id === mjState.songId);
      }
      function mjsnCurrentRound() {
        const song = mjsnCurrentSong();
        if (!song) return null;
        return song.phases.semantic.rounds[mjState.phase3n.roundIdx] || null;
      }

      // Embaralha a nuvem de palavras da rodada `idx` e reinicia o
      // timer de 100 → 0 — mesma técnica de mjvsLoadVerse/mjsbLoadRound.
      function mjsnLoadRound(idx) {
        const song = mjsnCurrentSong();
        const st = mjState.phase3n;
        if (!song) return;
        if (st.timerId) clearInterval(st.timerId);
        const round = song.phases.semantic.rounds[idx];
        st.roundIdx = idx;
        st.loadedRoundIdx = idx;
        st.shuffled = mjShuffle(round.words);
        st.foundIds = [];
        st.timeLeft = 100;
        st.paused = false;
        st.feedback = null;
        st.timerId = setInterval(() => {
          if (st.paused) return;
          st.timeLeft = Math.max(0, st.timeLeft - 0.5);
          const bar = document.getElementById('mjsn-timer-bar');
          if (bar) {
            bar.style.width = st.timeLeft + '%';
            bar.classList.toggle('warn', st.timeLeft <= 30);
          }
          if (st.timeLeft <= 0) {
            clearInterval(st.timerId);
            mjsnTimeout();
          }
        }, 200);
      }

      function mjsnTapWord(i) {
        const st = mjState.phase3n;
        if (st.paused) return;
        const round = mjsnCurrentRound();
        if (!round) return;
        const word = st.shuffled[i];
        if (st.foundIds.includes(word.id)) return;
        if (word.isCorrect) {
          st.foundIds.push(word.id);
          MJAudio.play(null, word.text, null, null);
          const totalCorrect = round.words.filter((w) => w.isCorrect).length;
          if (st.foundIds.length === totalCorrect) {
            clearInterval(st.timerId);
            st.paused = true;
            const bonus = Math.floor(st.timeLeft * 1.5);
            const gained = 200 + bonus;
            st.score += gained;
            st.streak += 1;
            st.feedback = { type: 'success', gained, bonus };
          }
          renderMusicJourney();
        } else {
          clearInterval(st.timerId);
          st.paused = true;
          st.streak = 0;
          st.score = Math.max(0, st.score - MJSN_PENALTY);
          st.errorCount++;
          mjState.sessionErrors++;
          st.feedback = { type: 'error', word };
          renderMusicJourney();
        }
      }

      function mjsnTimeout() {
        const st = mjState.phase3n;
        st.streak = 0;
        st.score = Math.max(0, st.score - MJSN_PENALTY);
        st.errorCount++;
        mjState.sessionErrors++;
        st.paused = true;
        st.feedback = { type: 'timeout' };
        renderMusicJourney();
      }

      // REGRA FIXA (igual aos Minijogos 1 e 2): acerto total, erro numa
      // palavra ou tempo esgotado — o fechamento SEMPRE avança pra
      // próxima rodada. Na última, encerra a fase e segue pra Fase 4.
      function mjsnCloseFeedback() {
        const song = mjsnCurrentSong();
        const st = mjState.phase3n;
        if (!song) return;
        const rounds = song.phases.semantic.rounds;
        st.feedback = null;
        if (st.roundIdx + 1 < rounds.length) {
          mjsnLoadRound(st.roundIdx + 1);
        } else {
          if (st.timerId) clearInterval(st.timerId);
          st.ended = true;
        }
        renderMusicJourney();
      }

      function mjsnFeedbackHtml(fb, round) {
        const cfg = {
          success: { icon: '✓', title: 'Rede Mapeada! 🎵', sub: `+${fb.gained} pontos (+${fb.bonus} bônus de rapidez)`, btn: 'Avançar para o Próximo Desafio' },
          error: { icon: '✕', title: 'Conexão Incorreta ❌', sub: `Perdeu ${MJSN_PENALTY} pontos e o desafio avança.`, btn: 'Entendido, Próximo Desafio ➔' },
          timeout: { icon: '⌛', title: 'Tempo Esgotado! ⏰', sub: `Perdeu ${MJSN_PENALTY} pontos por esgotamento de tempo.`, btn: 'Continuar ➔' },
        }[fb.type];
        let box;
        if (fb.type === 'success') {
          const exs = round.explanation.examples
            .map((ex) => `<div class="mjvs-ex-item"><span class="mjvs-ex-en">"${ex.en}"</span><span class="mjvs-ex-pt">${ex.pt}</span></div>`)
            .join('');
          box = `<div class="mjvs-explain">
                   <div class="mjvs-concept">${round.explanation.concept}</div>
                   <div class="mjvs-ex-title">🎵 Conexões do conceito:</div>
                   <div class="mjvs-ex-list">${exs}</div>
                 </div>`;
        } else {
          const hintText =
            fb.type === 'timeout'
              ? 'Pense nas palavras que se conectam diretamente ao sentimento do conceito central, não só ao tema geral da música.'
              : `A palavra <strong>"${fb.word.text}"</strong> (${fb.word.pt}) não pertence a este conceito. ${fb.word.reason}`;
          box = `<div class="mjvs-explain err">
                   <div class="mjvs-concept"><strong>💡 Motivo da falha:</strong> ${hintText}</div>
                 </div>`;
        }
        return `<div class="mjvs-overlay active">
                  <div class="mjvs-fcard ${fb.type}">
                    <div class="mjvs-fcard-head">
                      <div class="mjvs-fbadge">${cfg.icon}</div>
                      <h3 class="mjvs-ftitle">${cfg.title}</h3>
                      <p class="mjvs-fsub">${cfg.sub}</p>
                    </div>
                    ${box}
                    <button class="mjvs-fbtn ${fb.type}" onclick="mjsnCloseFeedback()">${cfg.btn}</button>
                  </div>
                </div>`;
      }

      function mjRenderPhase3(song) {
        const st = mjState.phase3n;
        const rounds = song.phases.semantic.rounds;

        if (st.ended) {
          return `<div>
                  ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                  ${mjPhaseBar(3, 5, 'Semantic Network', song)}
                  <div class="mjvs-card" style="text-align:center">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:800;color:var(--red)">${st.score} pts</div>
                    <div style="font-size:12px;color:var(--ink3);margin-bottom:14px">${rounds.length} de ${rounds.length} conceitos completados</div>
                    <button onclick="mjState.view='phase4';renderMusicJourney()" style="width:100%;padding:12px;background:var(--red);border:none;border-radius:8px;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:1px;cursor:pointer;text-transform:uppercase">Fase 4: Compreensão →</button>
                  </div>
                </div>`;
        }

        if (st.loadedRoundIdx !== st.roundIdx) mjsnLoadRound(st.roundIdx);
        const round = rounds[st.roundIdx];
        const totalCorrect = round.words.filter((w) => w.isCorrect).length;

        const wordsHtml = st.shuffled
          .map((w, i) => {
            const found = st.foundIds.includes(w.id);
            return `<div class="mjsn-word-card${found ? ' found' : ''}" onclick="${found ? '' : `mjsnTapWord(${i})`}">
                      <span class="mjsn-word-title">${w.text}</span>
                      <span class="mjsn-word-sub">${w.pt}</span>
                    </div>`;
          })
          .join('');

        const fb = st.feedback;
        const overlay = fb ? mjsnFeedbackHtml(fb, round) : '';
        const shakeClass = fb && fb.type !== 'success' ? ' mjvs-shake' : '';

        return `<div>
                ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                ${mjPhaseBar(3, 5, 'Semantic Network', song)}
                <div class="mjvs-card${shakeClass}">
                  ${overlay}
                  <div class="mjvs-topbar">
                    <span class="mjvs-tag">🕸️ Semantic Network</span>
                    <div class="mjvs-stats">
                      <span>Pontos: <strong>${st.score}</strong></span>
                      <span>Combo: <strong>${st.streak}</strong> 🔥</span>
                    </div>
                  </div>
                  <div class="mjsn-target">
                    <span class="mjsn-round-indicator">Desafio ${st.roundIdx + 1} de ${rounds.length}</span>
                    <div class="mjsn-target-label">Conceito Central (Semantic Core)</div>
                    <div class="mjsn-concept-node">${round.concept}</div>
                    <div class="mjsn-theme-sub">${round.themeLabel}</div>
                    <div class="mjsn-context">${round.context}</div>
                  </div>
                  <div class="mjvs-timer-track"><div class="mjvs-timer-bar${st.timeLeft <= 30 ? ' warn' : ''}" id="mjsn-timer-bar" style="width:${st.timeLeft}%"></div></div>
                  <div class="mjsn-instruction-bar">
                    <span>Toque apenas nas palavras da rede semântica deste conceito:</span>
                    <span class="mjsn-found-counter">Encontradas: ${st.foundIds.length} / ${totalCorrect}</span>
                  </div>
                  <div class="mjsn-word-grid">${wordsHtml}</div>
                </div>
              </div>`;
      }

      // ═══════════════════════════════════════════════════════════════
      // MINIJOGO 4 — CONTEXT UNDERSTANDING (mjctx*)
      // Pergunta de interpretação com 4 alternativas sobre uma frase-alvo.
      // Igual aos Minijogos 1-3: errar, ou o tempo esgotar, dá penalidade
      // de pontos (MJCTX_PENALTY) e avança — nunca repete a pergunta.
      // Diferente dos outros três: o feedback SEMPRE mostra a decomposição
      // completa da frase (destinatário/anatomia/ponte cognitiva), acerto
      // ou erro — aqui o objetivo é ensinar a interpretação mesmo quando
      // a pessoa erra. Reaproveita o overlay/card dos outros minijogos
      // (.mjvs-*) — só o miolo do card e do feedback muda (.mjctx-*).
      // Funções agrupadas na ordem de uso: acesso → carregar pergunta →
      // escolher opção → tempo esgotado → fechar feedback → renderizar.
      // // INSTRUÇÕES // — visual: classes .mjctx-* no <style> principal
      // (procure "MINIJOGO 4 (CONTEXT UNDERSTANDING)"); mecânica: só as
      // funções abaixo, sem tocar nas Fases 1, 2, 3 nem 5.
      // ═══════════════════════════════════════════════════════════════

      const MJCTX_PENALTY = 50;

      function mjctxCurrentSong() {
        return MJ_SONGS.find((s) => s.id === mjState.songId);
      }
      function mjctxCurrentQuestion() {
        const song = mjctxCurrentSong();
        if (!song) return null;
        return song.phases.context.questions[mjState.phase4.qIdx] || null;
      }

      // Embaralha as 4 alternativas da pergunta `idx` e reinicia o timer
      // de 100 → 0 — mesma técnica de mjvsLoadVerse/mjsbLoadRound/mjsnLoadRound.
      function mjctxLoadQuestion(idx) {
        const song = mjctxCurrentSong();
        const st = mjState.phase4;
        if (!song) return;
        if (st.timerId) clearInterval(st.timerId);
        const q = song.phases.context.questions[idx];
        st.qIdx = idx;
        st.loadedQIdx = idx;
        st.shuffledOptions = mjShuffle(q.options);
        st.timeLeft = 100;
        st.paused = false;
        st.feedback = null;
        st.timerId = setInterval(() => {
          if (st.paused) return;
          st.timeLeft = Math.max(0, st.timeLeft - 0.5);
          const bar = document.getElementById('mjctx-timer-bar');
          if (bar) {
            bar.style.width = st.timeLeft + '%';
            bar.classList.toggle('warn', st.timeLeft <= 30);
          }
          if (st.timeLeft <= 0) {
            clearInterval(st.timerId);
            mjctxTimeout();
          }
        }, 200);
      }

      function mjctxSelectOption(i) {
        const st = mjState.phase4;
        if (st.paused) return;
        clearInterval(st.timerId);
        const q = mjctxCurrentQuestion();
        if (!q) return;
        const opt = st.shuffledOptions[i];
        st.paused = true;
        st.chosenIdx = i;
        if (opt.isCorrect) {
          const bonus = Math.floor(st.timeLeft * 1.5);
          const gained = 250 + bonus;
          st.score += gained;
          st.streak += 1;
          st.correctFound += 1;
          st.feedback = { type: 'success', gained, bonus };
        } else {
          st.streak = 0;
          st.score = Math.max(0, st.score - MJCTX_PENALTY);
          st.errorCount++;
          mjState.sessionErrors++;
          st.feedback = { type: 'error' };
        }
        renderMusicJourney();
      }

      function mjctxTimeout() {
        const st = mjState.phase4;
        st.streak = 0;
        st.score = Math.max(0, st.score - MJCTX_PENALTY);
        st.errorCount++;
        mjState.sessionErrors++;
        st.paused = true;
        st.chosenIdx = null;
        st.feedback = { type: 'timeout' };
        renderMusicJourney();
      }

      // REGRA FIXA (igual aos Minijogos 1, 2 e 3): acerto, erro ou tempo
      // esgotado — o fechamento SEMPRE avança pra próxima pergunta. Na
      // última, encerra a fase e segue pra Fase 5.
      function mjctxCloseFeedback() {
        const song = mjctxCurrentSong();
        const st = mjState.phase4;
        if (!song) return;
        const questions = song.phases.context.questions;
        st.feedback = null;
        if (st.qIdx + 1 < questions.length) {
          mjctxLoadQuestion(st.qIdx + 1);
        } else {
          if (st.timerId) clearInterval(st.timerId);
          st.ended = true;
        }
        renderMusicJourney();
      }

      // Diferente dos outros minijogos: aqui o corpo do feedback é
      // SEMPRE o mesmo (recap + destinatário + anatomia + ponte
      // cognitiva), acerto ou erro — só o título/selo/botão muda.
      function mjctxFeedbackHtml(fb, q) {
        const cfg = {
          success: { icon: '✓', title: 'Análise Perfeita! 🎯', sub: `+${fb.gained} pontos (+${fb.bonus} bônus de agilidade)`, btn: 'Próxima Pergunta ➔' },
          error: { icon: '✕', title: 'Interpretação Incorreta ❌', sub: `Perdeu ${MJCTX_PENALTY} pontos. Veja a estrutura completa da frase:`, btn: 'Entendido, Avançar ➔' },
          timeout: { icon: '⌛', title: 'Tempo Esgotado! ⏰', sub: `Perdeu ${MJCTX_PENALTY} pontos. Releia a anatomia da frase:`, btn: 'Continuar ➔' },
        }[fb.type];
        return `<div class="mjvs-overlay active">
                  <div class="mjvs-fcard ${fb.type}">
                    <div class="mjvs-fcard-head">
                      <div class="mjvs-fbadge">${cfg.icon}</div>
                      <h3 class="mjvs-ftitle">${cfg.title}</h3>
                      <p class="mjvs-fsub">${cfg.sub}</p>
                    </div>
                    <div class="mjctx-recap">
                      <span class="mjctx-recap-label">🗣️ Recitação e Foco na Frase Integral:</span>
                      <div class="mjctx-recap-quote">${q.lyricQuote}</div>
                    </div>
                    <div class="mjctx-target"><strong>🎯 A quem se endereça:</strong> ${q.targetAudience}</div>
                    <div class="mjctx-anatomy">
                      <div class="mjctx-box-header">🏗️ Anatomia da Frase (como o início se liga ao fim):</div>
                      <div class="mjctx-box-body">${q.phraseAnatomy}</div>
                    </div>
                    <div class="mjctx-bridge">
                      <div class="mjctx-box-header">🧠 Ponte Cognitiva &amp; Reprodução em Português:</div>
                      <div class="mjctx-box-body">${q.emotionalBridge}</div>
                    </div>
                    <button class="mjvs-fbtn ${fb.type}" onclick="mjctxCloseFeedback()">${cfg.btn}</button>
                  </div>
                </div>`;
      }

      function mjRenderPhase4(song) {
        const st = mjState.phase4;
        const questions = song.phases.context.questions;

        if (st.ended) {
          return `<div>
                  ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                  ${mjPhaseBar(4, 5, 'Context Understanding', song)}
                  <div class="mjvs-card" style="text-align:center">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:800;color:var(--red)">${st.score} pts</div>
                    <div style="font-size:12px;color:var(--ink3);margin-bottom:14px">${st.correctFound} de ${questions.length} interpretações corretas</div>
                    <button onclick="mjState.view='phase5';renderMusicJourney()" style="width:100%;padding:12px;background:var(--red);border:none;border-radius:8px;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:1px;cursor:pointer;text-transform:uppercase">Fase 5: Participação Ativa →</button>
                  </div>
                </div>`;
        }

        if (st.loadedQIdx !== st.qIdx) mjctxLoadQuestion(st.qIdx);
        const q = questions[st.qIdx];
        const letters = ['A', 'B', 'C', 'D'];

        const fb = st.feedback;
        const optionsHtml = st.shuffledOptions
          .map((opt, i) => {
            let stateClass = '';
            if (fb) {
              if (opt.isCorrect) stateClass = ' answered correct';
              else if (i === st.chosenIdx) stateClass = ' answered wrong';
              else stateClass = ' answered';
            }
            return `<div class="mjctx-option${stateClass}" onclick="${fb ? '' : `mjctxSelectOption(${i})`}">
                      <span class="mjctx-option-letter">${letters[i]}</span>
                      <span class="mjctx-option-text">${opt.text}</span>
                    </div>`;
          })
          .join('');

        const overlay = fb ? mjctxFeedbackHtml(fb, q) : '';
        const shakeClass = fb && fb.type !== 'success' ? ' mjvs-shake' : '';

        return `<div>
                ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                ${mjPhaseBar(4, 5, 'Context Understanding', song)}
                <div class="mjvs-card${shakeClass}">
                  ${overlay}
                  <div class="mjvs-topbar">
                    <span class="mjvs-tag">💡 Context Understanding</span>
                    <div class="mjvs-stats">
                      <span>Pontos: <strong>${st.score}</strong></span>
                      <span>Combo: <strong>${st.streak}</strong> 🔥</span>
                    </div>
                  </div>
                  <div class="mjctx-mind-banner">
                    <div class="mjctx-mind-icon">🧠</div>
                    <div class="mjctx-mind-text"><strong>Pensamento Bilíngue Compartilhado:</strong> as perguntas e alternativas mudam de ordem a cada rodada. Foque no sentido da frase e evite memorizar a posição da alternativa!</div>
                  </div>
                  <div class="mjctx-lyric-card">
                    <span class="mjctx-round-indicator">Pergunta ${st.qIdx + 1} de ${questions.length}</span>
                    <div class="mjctx-theme-sub">Frase-alvo</div>
                    <div class="mjctx-quote">${q.lyricQuote}</div>
                  </div>
                  <div class="mjvs-timer-track"><div class="mjvs-timer-bar${st.timeLeft <= 30 ? ' warn' : ''}" id="mjctx-timer-bar" style="width:${st.timeLeft}%"></div></div>
                  <div class="mjctx-question">${q.question}</div>
                  <div class="mjctx-options">${optionsHtml}</div>
                </div>
              </div>`;
      }

      // ═══════════════════════════════════════════════════════════════
      // MINIJOGO 5 — PARTICIPAÇÃO ATIVA / OUVINTE PREDITIVO (mjpa*)
      // Último minijogo da jornada. Toca um trecho inicial em áudio,
      // pausa, e a pessoa escolhe entre 4 opções qual completa a frase
      // naturalmente. Igual aos Minijogos 1-4: errar, ou o tempo
      // esgotar, dá penalidade de pontos (MJPA_PENALTY) e avança — nunca
      // repete o mesmo trecho. Diferente dos outros quatro: o feedback
      // de ACERTO mostra 4 blocos ricos (tradução/modelo mental/âncora
      // auditiva/ampliação) e o de ERRO mostra 3 blocos de diagnóstico +
      // comparação lado a lado da escolha errada vs. a correta. Ao
      // fechar o feedback do ÚLTIMO trecho, chama mjConclude() direto —
      // não existe Fase 6, então não há tela de "avançar pra próxima
      // fase" aqui, diferente dos outros quatro minijogos. Reaproveita
      // o overlay/card (.mjvs-*), o aviso azul e as opções (.mjctx-*) e
      // os chips de exemplo (.mjvs-ex-*) dos minijogos anteriores — só
      // o player de áudio escuro e os blocos de feedback ricos ganham
      // classe nova (.mjpa-*). Funções agrupadas na ordem de uso: acesso
      // → carregar segmento (toca áudio) → escolher opção → tempo
      // esgotado → fechar feedback → renderizar. // INSTRUÇÕES // —
      // visual: classes .mjpa-* no <style> principal (procure "MINIJOGO
      // 5 (PARTICIPAÇÃO ATIVA"); mecânica: só as funções abaixo, sem
      // tocar nas Fases 1-4 nem em mjConclude().
      // ═══════════════════════════════════════════════════════════════

      const MJPA_PENALTY = 50;

      function mjpaCurrentSong() {
        return MJ_SONGS.find((s) => s.id === mjState.songId);
      }
      function mjpaCurrentSegment() {
        const song = mjpaCurrentSong();
        if (!song) return null;
        return song.phases.participation.segments[mjState.phase5.segIdx] || null;
      }

      // Toca o trecho inicial (audioSegment) em áudio; só depois que o
      // áudio termina é que o timer de resposta começa (mjpaStartTimer)
      // — assim o tempo de resposta não é consumido pela fala em si.
      function mjpaLoadSegment(idx) {
        const song = mjpaCurrentSong();
        const st = mjState.phase5;
        if (!song) return;
        if (st.timerId) clearInterval(st.timerId);
        const seg = song.phases.participation.segments[idx];
        st.segIdx = idx;
        st.loadedSegIdx = idx;
        st.shuffledOptions = mjShuffle(seg.options);
        st.timeLeft = 100;
        st.paused = false;
        st.feedback = null;
        st.chosenIdx = null;
        st.playing = true;
        renderMusicJourney();
        MJAudio.play(
          null,
          seg.audioSegment,
          () => {
            st.playing = false;
            mjpaStartTimer();
            renderMusicJourney();
          },
          'mjpa-segment-clock'
        );
      }

      function mjpaStartTimer() {
        const st = mjState.phase5;
        st.timerId = setInterval(() => {
          if (st.paused) return;
          st.timeLeft = Math.max(0, st.timeLeft - 0.5);
          const bar = document.getElementById('mjpa-timer-bar');
          if (bar) {
            bar.style.width = st.timeLeft + '%';
            bar.classList.toggle('warn', st.timeLeft <= 30);
          }
          if (st.timeLeft <= 0) {
            clearInterval(st.timerId);
            mjpaTimeout();
          }
        }, 200);
      }

      function mjpaSelectOption(i) {
        const st = mjState.phase5;
        if (st.paused || st.playing) return;
        clearInterval(st.timerId);
        const seg = mjpaCurrentSegment();
        if (!seg) return;
        const opt = st.shuffledOptions[i];
        st.paused = true;
        st.chosenIdx = i;
        if (opt.isCorrect) {
          const bonus = Math.floor(st.timeLeft * 1.5);
          const gained = 250 + bonus;
          st.score += gained;
          st.streak += 1;
          st.correctCount += 1;
          st.feedback = { type: 'success', gained, bonus };
        } else {
          st.streak = 0;
          st.score = Math.max(0, st.score - MJPA_PENALTY);
          st.errorCount += 1;
          mjState.sessionErrors++;
          st.feedback = { type: 'error' };
        }
        renderMusicJourney();
      }

      function mjpaTimeout() {
        const st = mjState.phase5;
        st.streak = 0;
        st.score = Math.max(0, st.score - MJPA_PENALTY);
        st.errorCount += 1;
        mjState.sessionErrors++;
        st.paused = true;
        st.chosenIdx = null;
        st.feedback = { type: 'timeout' };
        renderMusicJourney();
      }

      // REGRA FIXA (igual aos Minijogos 1-4): acerto, erro ou tempo
      // esgotado — o fechamento SEMPRE avança pro próximo trecho. No
      // ÚLTIMO trecho, chama mjConclude() direto — fim da jornada.
      function mjpaCloseFeedback() {
        const song = mjpaCurrentSong();
        const st = mjState.phase5;
        if (!song) return;
        const segments = song.phases.participation.segments;
        st.feedback = null;
        if (st.segIdx + 1 < segments.length) {
          mjpaLoadSegment(st.segIdx + 1);
        } else {
          if (st.timerId) clearInterval(st.timerId);
          mjConclude();
        }
      }

      function mjpaFeedbackHtml(fb, seg) {
        const cfg = {
          success: { icon: '✓', title: 'Engate Sintático Perfeito! 🎯', sub: `+${fb.gained} pts (+${fb.bonus} bônus de velocidade)`, btn: 'Absorver Padrão & Avançar ➔' },
          error: { icon: '✕', title: 'Ruptura Sintática Detectada! ✕', sub: `Perdeu ${MJPA_PENALTY} pontos. A conexão escolhida trava o motor do inglês natural.`, btn: 'Entendido! Corrigir Conexão ➔' },
          timeout: { icon: '⌛', title: 'Tempo Esgotado! ⏰', sub: `Perdeu ${MJPA_PENALTY} pontos. O ouvinte preditivo precisa reagir em tempo real.`, btn: 'Entendido! Corrigir Conexão ➔' },
        }[fb.type];

        let body;
        if (fb.type === 'success') {
          const exs = seg.expandedExamples
            .map((ex) => `<div class="mjvs-ex-item"><span class="mjvs-ex-en">"${ex.eng}"</span><span class="mjvs-ex-pt">➔ ${ex.pt}</span></div>`)
            .join('');
          body = `
            <div class="mjpa-block translation">
              <div class="mjpa-block-header">🇧🇷 Tradução Contextual e Significado</div>
              <div class="mjpa-block-body">
                <div class="mjpa-translation-highlight">${seg.fullTranslation}</div>
                <div>${seg.translationKeyNote}</div>
              </div>
            </div>
            <div class="mjpa-block mindset">
              <div class="mjpa-block-header">🧠 Modelo Mental &amp; Engate (PT-BR ➔ ENG)</div>
              <div class="mjpa-block-body">${seg.cognitiveShift}</div>
            </div>
            <div class="mjpa-block auditory">
              <div class="mjpa-block-header">🎧 Âncora Auditiva &amp; Connected Speech</div>
              <div class="mjpa-block-body">${seg.auditoryAnchor}</div>
            </div>
            <div class="mjpa-block expansion">
              <div class="mjpa-block-header">⚡ Ampliação de Repertório (Padrão: ${seg.patternName})</div>
              <div class="mjpa-block-body">
                Veja como esse mesmo atalho funciona em outras frases do dia a dia:
                <div class="mjvs-ex-list" style="margin-top:8px">${exs}</div>
              </div>
            </div>
            <div class="mjctx-recap">
              <span class="mjctx-recap-label">🗣️ Recitação e Memorização Completa:</span>
              <div class="mjctx-recap-quote">${seg.fullText}</div>
            </div>`;
        } else {
          const chosenIdx = mjState.phase5.chosenIdx;
          const chosenText = fb.type === 'timeout' || chosenIdx === null ? 'Nenhuma opção selecionada' : mjState.phase5.shuffledOptions[chosenIdx].text;
          const correctOpt = seg.options.find((o) => o.isCorrect).text;
          body = `
            <div class="mjpa-block syntax">
              <div class="mjpa-block-header">📐 Restrição Gramatical &amp; Pontuação</div>
              <div class="mjpa-block-body">${seg.syntaxConstraint}</div>
            </div>
            <div class="mjpa-block emotion">
              <div class="mjpa-block-header">🎭 Intenção Emocional &amp; Tom</div>
              <div class="mjpa-block-body">${seg.emotionalConstraint}</div>
            </div>
            <div class="mjpa-block choice">
              <div class="mjpa-block-header">💥 O Colapso da Sua Escolha</div>
              <div class="mjpa-block-body">${seg.fatalRupture}</div>
            </div>
            <div class="mjpa-mismatch">
              <div class="mjpa-mismatch-item wrong"><strong>❌ Opção Escolhida (Com Ruptura):</strong> "${chosenText}"</div>
              <div class="mjpa-mismatch-item correct"><strong>✓ Conexão Exata Nativamente:</strong> "${correctOpt}"</div>
            </div>
            <div class="mjctx-recap">
              <span class="mjctx-recap-label">🎵 Como a obra resolve essa engrenagem:</span>
              <div class="mjctx-recap-quote">${seg.fullText}</div>
            </div>`;
        }

        return `<div class="mjvs-overlay active">
                  <div class="mjvs-fcard wide ${fb.type}">
                    <div class="mjvs-fcard-head">
                      <div class="mjvs-fbadge">${cfg.icon}</div>
                      <h3 class="mjvs-ftitle">${cfg.title}</h3>
                      <p class="mjvs-fsub">${cfg.sub}</p>
                    </div>
                    ${body}
                    <button class="mjvs-fbtn ${fb.type}" onclick="mjpaCloseFeedback()" style="margin-top:14px">${cfg.btn}</button>
                  </div>
                </div>`;
      }

      function mjRenderPhase5(song) {
        const st = mjState.phase5;
        const segments = song.phases.participation.segments;

        if (!st.started) {
          return `<div>
                  ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                  ${mjPhaseBar(5, 5, 'Participação Ativa na Obra', song)}
                  <div class="mjvs-card" style="text-align:center">
                    <span class="mjvs-tag" style="display:inline-block;margin-bottom:14px">🎧 Ouvinte Preditivo</span>
                    <div style="font-size:14px;color:var(--ink2);margin-bottom:20px;line-height:1.6">Um trecho vai tocar e pausar em ${segments.length} pontos — escolha qual opção encaixa naturalmente na pausa, mantendo a sintaxe e o tom do inglês nativo.</div>
                    <button onclick="mjState.phase5.started=true;mjpaLoadSegment(0)" style="width:100%;padding:14px;background:var(--red);border:none;border-radius:8px;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;letter-spacing:1px;cursor:pointer;text-transform:uppercase">▶ Iniciar</button>
                  </div>
                </div>`;
        }

        const seg = segments[st.segIdx];
        const fb = st.feedback;
        const shakeClass = fb && fb.type !== 'success' ? ' mjvs-shake' : '';

        if (st.playing) {
          const bars = Array.from({ length: 7 }, () => `<div class="mjpa-bar"></div>`).join('');
          return `<div>
                  ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                  ${mjPhaseBar(5, 5, 'Participação Ativa na Obra', song)}
                  <div class="mjvs-card">
                    <div class="mjvs-topbar">
                      <span class="mjvs-tag">🎵 Participação Ativa na Obra</span>
                      <div class="mjvs-stats"><span>Pontos: <strong>${st.score}</strong></span><span>Combo: <strong>${st.streak}</strong> 🔥</span></div>
                    </div>
                    <div class="mjpa-player">
                      <div class="mjpa-player-top">
                        <span class="mjpa-song-title">${song.title}</span>
                        <span class="mjpa-round-indicator">Segmento ${st.segIdx + 1} de ${segments.length}</span>
                      </div>
                      <div class="mjpa-controls">
                        <div class="mjpa-play-icon">▶</div>
                        <div class="mjpa-wave-bars">${bars}</div>
                      </div>
                      <div class="mjpa-segment-display">▶ Reproduzindo... <span id="mjpa-segment-clock" style="font-family:'Barlow Condensed',sans-serif;color:#a09080"></span></div>
                    </div>
                  </div>
                </div>`;
        }

        const letters = ['A', 'B', 'C', 'D'];
        const optionsHtml = st.shuffledOptions
          .map((opt, i) => {
            let stateClass = '';
            if (fb) {
              if (opt.isCorrect) stateClass = ' answered correct';
              else if (i === st.chosenIdx) stateClass = ' answered wrong';
              else stateClass = ' answered';
            }
            return `<div class="mjctx-option${stateClass}" onclick="${fb ? '' : `mjpaSelectOption(${i})`}">
                      <span class="mjctx-option-letter">${letters[i]}</span>
                      <span class="mjctx-option-text">${opt.text}</span>
                    </div>`;
          })
          .join('');

        const overlay = fb ? mjpaFeedbackHtml(fb, seg) : '';

        return `<div>
                ${mjBackBtn('BIBLIOTECA', 'mjReset();renderMusicJourney()')}
                ${mjPhaseBar(5, 5, 'Participação Ativa na Obra', song)}
                <div class="mjvs-card${shakeClass}">
                  ${overlay}
                  <div class="mjvs-topbar">
                    <span class="mjvs-tag">🎵 Participação Ativa na Obra</span>
                    <div class="mjvs-stats"><span>Pontos: <strong>${st.score}</strong></span><span>Combo: <strong>${st.streak}</strong> 🔥</span></div>
                  </div>
                  <div class="mjctx-mind-banner">
                    <div class="mjctx-mind-icon">🎧</div>
                    <div class="mjctx-mind-text"><strong>Ouvinte Preditivo:</strong> a música tocou o trecho inicial e pausou no momento exato. Qual opção engata a segunda parte mantendo a sintaxe e o tom do inglês natural?</div>
                  </div>
                  <div class="mjpa-player">
                    <div class="mjpa-player-top">
                      <span class="mjpa-song-title">${song.title}</span>
                      <span class="mjpa-round-indicator">Segmento ${st.segIdx + 1} de ${segments.length}</span>
                    </div>
                    <div class="mjpa-controls">
                      <div class="mjpa-play-icon">⏸</div>
                      <div class="mjpa-wave-bars">${Array.from({ length: 3 }, () => `<div class="mjpa-bar"></div>`).join('')}${Array.from({ length: 4 }, () => `<div class="mjpa-bar paused"></div>`).join('')}</div>
                    </div>
                    <div class="mjpa-segment-display">${seg.audioSegment} <span class="mjpa-blank-tag">[ PAUSA — COMPLETE AQUI ]</span></div>
                  </div>
                  <div class="mjvs-timer-track"><div class="mjvs-timer-bar${st.timeLeft <= 30 ? ' warn' : ''}" id="mjpa-timer-bar" style="width:${st.timeLeft}%"></div></div>
                  <div class="mjctx-question">${seg.question}</div>
                  <div class="mjctx-options">${optionsHtml}</div>
                </div>
              </div>`;
      }

      // Definição das 5 fases (chave/rótulo/total de rounds) — usada tanto
      // por mjConclude (pra acumular no histórico persistido) quanto por
      // mjBuildJourneySummary (pro relatório final), evitando duplicar a
      // lista em dois lugares.
      function mjPhaseDefs(song) {
        return [
          { key: 'phase1v', label: 'Sentence Sandbox', total: song.phases.sandbox.verses.length },
          { key: 'phase2b', label: 'Sentence Branching', total: song.phases.branching.rounds.length },
          { key: 'phase3n', label: 'Semantic Network', total: song.phases.semantic.rounds.length },
          { key: 'phase4', label: 'Context Understanding', total: song.phases.context.questions.length },
          { key: 'phase5', label: 'Participação Ativa', total: song.phases.participation.segments.length },
        ];
      }

      // Histórico acumulado (persistido) de acertos/tentativas por fase de
      // cada música — separado de mjState[key], que é só da sessão atual e
      // reseta a cada mjReset()/replay. Vive dentro do mesmo progresso
      // salvo por mjGetProgress/mjSetProgress (localStorage, MJ_STORE_KEY).
      function mjGetPhaseHistory(songId) {
        const prog = mjGetProgress(songId);
        if (!prog.phaseHistory) {
          prog.phaseHistory = { phase1v: { correct: 0, total: 0 }, phase2b: { correct: 0, total: 0 }, phase3n: { correct: 0, total: 0 }, phase4: { correct: 0, total: 0 }, phase5: { correct: 0, total: 0 } };
        }
        return prog.phaseHistory;
      }

      function mjConclude() {
        const song = MJ_SONGS.find((s) => s.id === mjState.songId);
        const totalContext = song.phases.context.questions.length;
        const totalPart = song.phases.participation.segments.filter((s) => s.question).length;
        const rightAnswers = mjState.phase4.correctFound + mjState.phase5.correctCount;
        const totalAnswers = totalContext + totalPart;
        const ratio = totalAnswers ? rightAnswers / totalAnswers : 1;
        let score = 1;
        if (ratio >= 0.5) score = 2;
        if (ratio >= 0.9 && mjState.sessionErrors === 0) score = 3;
        const prev = mjGetProgress(song.id);
        // Acumula o desempenho desta jornada no histórico persistido, pra
        // a análise final (mjBuildJourneySummary) refletir todas as
        // tentativas já feitas com essa música, não só a última vez que
        // foi jogada — mesma lógica aplicada no Expressions.
        const phaseHistory = mjGetPhaseHistory(song.id);
        mjPhaseDefs(song).forEach((d) => {
          const st = mjState[d.key];
          const errors = st.errorCount || 0;
          const correct = Math.max(0, d.total - errors);
          phaseHistory[d.key].correct += correct;
          phaseHistory[d.key].total += d.total;
        });
        mjSetProgress(song.id, { completions: (prev.completions || 0) + 1, bestScore: Math.max(prev.bestScore || 0, score), phaseHistory });
        mjState.view = 'result';
        mjState._lastScore = score;
        renderMusicJourney();
      }

      // Agrega os 5 minijogos pra tela de resultado: XP total (da sessão
      // atual), acertos/tentativas totais e taxa de acerto geral (do
      // HISTÓRICO PERSISTIDO — todas as jornadas já feitas com essa
      // música, não só a última), detalhe por fase, e qual fase teve a
      // PIOR TAXA de erro (não erro absoluto — uma fase com mais rounds
      // não deve ser injustamente apontada só por ter mais chances de
      // errar). Genérico — funciona pra qualquer música, não só
      // country_roads.
      function mjBuildJourneySummary(song) {
        const defs = mjPhaseDefs(song);
        const history = mjGetPhaseHistory(song.id);
        const advice = {
          phase1v: 'monte a ordem certa das palavras dentro do tempo — releia os "chunks" com calma antes de validar.',
          phase2b: 'preste atenção na preposição/conector exigido pela estrutura-base — é sempre a mesma regência, não muda por acaso.',
          phase3n: 'foque só nas palavras que pertencem ao conceito central, não nas que só "parecem" relacionadas ao tema geral.',
          phase4: 'releia a frase-alvo com calma antes de escolher — a interpretação certa conecta o começo ao fim da frase, não só uma palavra isolada.',
          phase5: 'ouça o trecho até o fim antes de escolher — a opção certa mantém o mesmo tom e a mesma lógica gramatical do início.',
        };
        const phases = defs.map((d) => {
          const st = mjState[d.key];
          const h = history[d.key] || { correct: 0, total: 0 };
          return { ...d, score: st.score || 0, correct: h.correct, total: h.total, errors: h.total - h.correct };
        });
        const totalXP = phases.reduce((sum, p) => sum + p.score, 0);
        const totalCorrect = phases.reduce((sum, p) => sum + p.correct, 0);
        const totalAttempts = phases.reduce((sum, p) => sum + p.total, 0);
        const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
        let worst = null;
        let worstRate = -1;
        phases.forEach((p) => {
          if (p.total === 0 || p.errors === 0) return;
          const rate = p.errors / p.total;
          if (rate > worstRate) {
            worst = p;
            worstRate = rate;
          }
        });
        if (!worst) worst = phases[0];
        const hasErrors = phases.some((p) => p.errors > 0);
        return { phases, totalXP, totalCorrect, totalAttempts, accuracy, worst, hasErrors, advice: advice[worst.key] };
      }

      // ── Resultado ──────────────────────────────────────────────────
      function mjRenderResult(song) {
        const score = mjState._lastScore || 1,
          pct = mjPct(score);
        const msgs = ['', 'Música concluída. Repita para dominar.', 'Bom resultado. Mais uma rodada para dominar.', '🏆 Domínio completo.'];
        const summary = mjBuildJourneySummary(song);
        const phaseRows = summary.phases
          .map((p) => {
            const p2 = p.total ? Math.round((p.correct / p.total) * 100) : 0;
            const fillClass = p2 >= 80 ? '' : p2 >= 50 ? ' warn' : ' bad';
            return `<div class="mjres-phase-row">
                      <div class="mjres-phase-top">
                        <span class="mjres-phase-name">${p.label}</span>
                        <span class="mjres-phase-frac">${p.correct}/${p.total} · ${p.score} pts</span>
                      </div>
                      <div class="mjres-phase-track"><div class="mjres-phase-fill${fillClass}" style="width:${p2}%"></div></div>
                    </div>`;
          })
          .join('');
        const attentionHtml = summary.hasErrors
          ? `<div class="mjres-attention">
               <span class="mjres-attention-label">⚠️ Fase que mais precisa de atenção</span>
               <strong>${summary.worst.label}</strong> — ${summary.worst.errors} erro(s) de ${summary.worst.total}. ${summary.advice}
             </div>`
          : `<div class="mjres-attention ok">
               <span class="mjres-attention-label">✓ Sem erros na jornada</span>
               Nenhum erro registrado em nenhuma das 5 fases — desempenho impecável.
             </div>`;
        const exps = song.expressions.map((e) => `<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border);font-size:14px;color:var(--ink2)"><span style="color:var(--a1);font-weight:700">✓</span> ${e}</div>`).join('');
        return `<div style="text-align:center;padding:8px 0">
                <div style="font-size:48px;margin-bottom:8px">${song.emoji}</div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:4px">Música concluída</div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:18px;font-weight:700;margin-bottom:2px">${song.title}</div>
                <div style="font-size:13px;color:var(--ink3);margin-bottom:20px">${song.artist}</div>
                <div style="display:inline-block;padding:10px 24px;background:${score === 3 ? 'var(--gold-dim)' : 'var(--red-dim)'};border-radius:20px;margin-bottom:20px">
                  <span style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:800;color:${score === 3 ? 'var(--gold)' : 'var(--red)'}">${pct}%</span>
                  <div style="font-size:12px;color:var(--ink3);margin-top:2px">${msgs[score]}</div>
                </div>
                <div style="font-size:11px;font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:1px;color:var(--ink4);text-transform:uppercase;margin-bottom:10px;text-align:left">Resumo da jornada — 5 fases</div>
                <div class="mjres-stat-grid">
                  <div class="mjres-stat"><div class="mjres-stat-value">${summary.totalXP}</div><div class="mjres-stat-label">XP Total</div></div>
                  <div class="mjres-stat"><div class="mjres-stat-value">${summary.totalCorrect}/${summary.totalAttempts}</div><div class="mjres-stat-label">Acertos Totais</div></div>
                  <div class="mjres-stat"><div class="mjres-stat-value">${summary.accuracy}%</div><div class="mjres-stat-label">Taxa de Acerto</div></div>
                </div>
                <div class="mjres-phase-list">${phaseRows}</div>
                ${attentionHtml}
                <div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:16px;text-align:left;margin-bottom:20px">
                  <div style="font-size:11px;font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:1px;color:var(--ink4);text-transform:uppercase;margin-bottom:8px">Expressões aprendidas</div>
                  ${exps}
                </div>
                <div style="display:flex;gap:10px">
                  <button onclick="mjStartSong('${song.id}')" style="flex:1;padding:12px;background:transparent;border:2px solid var(--border);border-radius:8px;color:var(--ink2);font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;cursor:pointer;text-transform:uppercase">↺ Rejogar</button>
                  <button onclick="mjReset();renderMusicJourney()" style="flex:1;padding:12px;background:var(--red);border:none;border-radius:8px;color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;cursor:pointer;text-transform:uppercase">← Biblioteca</button>
                </div>
              </div>`;
      }

      // ── NÍVEIS DE CONHECIMENTO (estrelas) ─────────────────────────────
      // Cada minigame tem "stars" (1 a 5) na lista de jogos do hub. A explicação abaixo aparece no menu Minigames.
      const CI_STAR_LEVELS = [
        { n: 1, name: 'Iniciante', desc: 'Ainda não lê em inglês e depende da tradução para entender qualquer frase.' },
        { n: 2, name: 'Básico', desc: 'Reconhece palavras e frases simples, com apoio de glossário e ponte em português.' },
        { n: 3, name: 'Leitura e compreensão', desc: 'Lê textos em inglês e entende o sentido pelo contexto, sem traduzir palavra por palavra.' },
        { n: 4, name: 'Leitura, compreensão e escuta', desc: 'Além de ler, acompanha o inglês falado real: reduções, ritmo e velocidade natural.' },
        { n: 5, name: 'Experiente', desc: 'Domina nuances de registro, tom e uso natural; refina o que já sabe e corrige vícios de tradução.' },
      ];

      function ciStarsHtml(n, active, big) {
        // Estrelas em SVG (não dependem da fonte do aparelho): cheia = nível atingido, vazia = só contorno.
        const on = active ? '#fff' : 'var(--gold)';
        const off = active ? 'rgba(255,255,255,0.5)' : 'var(--ink4)';
        const size = big ? 15 : 12;
        let out = '';
        for (let i = 1; i <= 5; i++) {
          const filled = i <= n;
          out += `<svg data-star="${filled ? 'on' : 'off'}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="display:block"><path d="M12 2.5l2.94 6.1 6.66.86-4.9 4.6 1.25 6.64L12 17.4 6.05 20.7l1.25-6.64-4.9-4.6 6.66-.86z" fill="${filled ? on : 'none'}" stroke="${filled ? on : off}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
        }
        return `<span style="display:inline-flex;gap:2px;align-items:center;line-height:1">${out}</span>`;
      }

      function ciStarsLegendHtml() {
        // Caixa discreta e recolhida: só uma linha no menu; os 5 níveis aparecem ao clicar.
        const rows = CI_STAR_LEVELS.map(
          (l) => `<div style="display:flex;gap:12px;align-items:baseline;padding:7px 0;border-top:1px solid var(--border)">
                <div style="flex:0 0 92px">${ciStarsHtml(l.n, false, true)}</div>
                <div style="flex:1;font-size:12px;line-height:1.5;color:var(--ink2)"><strong style="color:var(--ink)">Nível ${l.n} · ${l.name}.</strong> ${l.desc}</div>
              </div>`
        ).join('');
        return `<details id="ci-stars-legend" style="background:var(--surface);border:1px solid var(--border);border-radius:10px;margin-bottom:16px">
                <summary style="cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px;padding:9px 14px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3)">
                  ${ciStarsHtml(5, false, false)}<span style="flex:1">Níveis de conhecimento</span><span style="color:var(--red)">Ver como funciona ▾</span>
                </summary>
                <div style="padding:0 14px 12px">
                  <div style="font-size:12.5px;line-height:1.55;color:var(--ink2);margin:2px 0 8px">As estrelas ao lado do ícone de cada minigame indicam o nível de inglês em que ele rende mais. Escolha pelo seu nível atual e avance à medida que a leitura e a escuta ficarem naturais.</div>
                  ${rows}
                </div>
              </details>`;
      }

      function renderCIGamesHub() {
        const container = document.getElementById('ci-tab-content');
        const games = [
          { id: 'contextChoice', stars: 3, icon: '💬', label: 'Context Choice', desc: 'Aprenda expressões pelo contexto — não pela tradução. Cada conceito tem 10 fases: da descoberta à produção própria.' },
          { id: 'missingMeaning', stars: 3, icon: '🔍', label: 'Missing Meaning', desc: 'Progressão por temporadas e níveis. Veja frases em contexto e compreenda — sem traduzir palavra por palavra.' },
          { id: 'hearIt', stars: 4, icon: '🎧', label: 'Hear It', desc: 'Treine seu ouvido para compreender inglês falado real. Reduções, vocabulário, frases icônicas, expressões e connected speech — qualquer tipo de dificuldade auditiva, um treino de cada vez.' },
          { id: 'storyBuilder', stars: 3, icon: '📖', label: 'Story Builder', desc: 'Transforme compreensão em produção. Avance por histórias textuais construindo frases cada vez mais complexas e naturais.' },
          { id: 'stories', stars: 3, icon: '🎬', label: 'Expressions', desc: 'Cenas reais. Uma expressão, 10 fases — veja como ela evolui do básico ao natural em contextos autênticos.' },
          { id: 'obras', stars: 4, icon: '🎥', label: 'Obras', desc: 'Cenas completas de vídeos reais. Identifique quem fala, reconstrua a ordem, conecte EN↔PT, aprofunde a gramática e produza a partir do contexto — tudo a partir da mesma cena.' },
          { id: 'wordBranches', stars: 5, icon: '🌳', label: 'Word Branches', desc: 'Uma palavra é uma árvore de significados. Aprenda a distinguir os ramos, os registros e as armadilhas mais comuns de brasileiros — não decore traduções.' },
          { id: 'musicJourney', stars: 4, icon: '🎵', label: 'Central Music', desc: 'Aprenda inglês através de músicas reais. Cada música ensina 1 ou 2 expressões com profundidade — não dezenas de palavras soltas.' },
          { id: 'conversationDiscovery', stars: 2, icon: '🗣️', label: 'Conversation Discovery', desc: 'Frases reais que você encontrou e não reconheceu. Cada entrada te leva da exposição crua até a produção — com ponte PT-BR e contextos reais.' },
          { id: 'livingWorlds', stars: 2, icon: '🌲', label: 'Living Worlds', desc: 'Explore cenários narrativos — floresta, rio, acampamento — através de situações do dia a dia. Cada cena tem objetos, texto contextual com glossário e perguntas de compreensão e produção.' },
        ];
        if (ciGameState.gameTab) {
          const activeGame = games.find((g) => g.id === ciGameState.gameTab);
          container.innerHTML = `
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
                  <button onclick="setCIGameTab(null)" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);background:none;border:none;cursor:pointer;padding:6px 0;transition:color .15s"
                      onmouseover="this.style.color='var(--ink)'" onmouseout="this.style.color='var(--ink3)'">← Jogos</button>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--red)">${activeGame ? activeGame.label : ''}</div>
                </div>
                <div id="cig-content"></div>`;
          renderCIGameContent(ciGameState.gameTab);
          return;
        }
        const gameCards = games
          .map((g) => {
            const isActive = ciGameState.gameTab === g.id;
            return `
                <button
                  id="cig-btn-${g.id}"
                  onclick="setCIGameTab('${g.id}')"
                  style="
                    display:flex;flex-direction:column;align-items:flex-start;gap:6px;
                    padding:14px 16px;
                    background:${isActive ? 'var(--red)' : 'var(--surface)'};
                    border:2px solid ${isActive ? 'var(--red)' : 'var(--border)'};
                    border-radius:10px;
                    cursor:pointer;
                    text-align:left;
                    transition:all 0.15s;
                    width:100%;
                  "
                  onmouseover="if('${g.id}'!==ciGameState.gameTab){this.style.borderColor='var(--red)';this.style.background='var(--surface)'}"
                  onmouseout="if('${g.id}'!==ciGameState.gameTab){this.style.borderColor='var(--border)';this.style.background='var(--surface)'}"
                >
                  <span style="display:flex;align-items:center;gap:8px" title="Nível ${g.stars} de 5 — ${CI_STAR_LEVELS[g.stars - 1].name}" aria-label="Nível ${g.stars} de 5 — ${CI_STAR_LEVELS[g.stars - 1].name}"><span style="font-size:22px;line-height:1">${g.icon}</span>${ciStarsHtml(g.stars, isActive)}</span>
                  <span style="
                    font-family:'Barlow Condensed',sans-serif;
                    font-size:12px;font-weight:700;letter-spacing:1.5px;
                    text-transform:uppercase;
                    color:${isActive ? '#fff' : 'var(--ink)'};
                    line-height:1;
                  ">${g.label}</span>
                  <span style="
                    font-family:'Inter',sans-serif;
                    font-size:11px;
                    color:${isActive ? 'rgba(255,255,255,0.82)' : 'var(--ink3)'};
                    line-height:1.4;
                  ">${g.desc}</span>
                </button>`;
          })
          .join('');
        const isMobile = window.innerWidth <= 600;
        container.innerHTML = `
                ${ciStarsLegendHtml()}
                <div style="
                  display:grid;
                  grid-template-columns:repeat(${isMobile ? 2 : 3},1fr);
                  gap:${isMobile ? '8px' : '10px'};
                  margin-bottom:28px;
                ">
                  ${gameCards}
                </div>
                <div id="cig-content"></div>`;
        renderCIGameContent(ciGameState.gameTab);
      }

      function setCIGameTab(id) {
        ciGameState.gameTab = id;
        renderCIGamesHub();
      }

      function renderCIGameContent(id) {
        if (id === 'contextChoice') renderCIContext();
        if (id === 'missingMeaning') renderCIMissingMeaning();
        if (id === 'hearIt') renderHearIt();
        if (id === 'storyBuilder') renderStoryBuilder();
        if (id === 'stories') renderCIStoriesGame();
        if (id === 'obras') renderObrasGame();
        if (id === 'wordBranches') renderWordBranches();
        if (id === 'musicJourney') renderMusicJourney();
        if (id === 'conversationDiscovery') renderConversationDiscovery();
        if (id === 'livingWorlds') renderLivingWorlds();
      }

