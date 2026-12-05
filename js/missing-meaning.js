      // ═══════════════════════════════════
      // MISSING MEANING — SAVE KEY & LOAD
      // ═══════════════════════════════════
      const MM_STORE_KEY = 'lingua-mm-v2';

      function mmLoadData() {
        try {
          return JSON.parse(localStorage.getItem(MM_STORE_KEY)) || {};
        } catch (e) {
          return {};
        }
      }
      function mmSaveData(d) {
        localStorage.setItem(MM_STORE_KEY, JSON.stringify(d));
      }

      // mmData structure:
      // { currentSeason, currentLevel, totalAnswered, totalCorrect,
      //   mastery: { wordId: { correct, wrong, confidence: [] } },
      //   discovered: { word: count },
      //   seasonProgress: { s1: { levelsCompleted, totalAnswered, totalCorrect } }
      // }
      let mmData = mmLoadData();
      if (!mmData.currentSeason) mmData.currentSeason = 's1';
      if (!mmData.currentLevel) mmData.currentLevel = 1;
      if (!mmData.totalAnswered) mmData.totalAnswered = 0;
      if (!mmData.totalCorrect) mmData.totalCorrect = 0;
      if (!mmData.mastery) mmData.mastery = {};
      if (!mmData.discovered) mmData.discovered = {};
      if (!mmData.seasonProgress) mmData.seasonProgress = {};
      mmSaveData(mmData);

      // ── CI minigame state ──
      let ciGameState = {
        gameTab: null, // null = mostra a lista de minigames (hub); só é setado ao clicar num card
        ccIdx: 0,
        ccAnswers: {},
        ccShuffled: null,
        cc: {
          view: 'menu',
          conceptId: null,
          phaseIdx: 0,
          answered: {},
          shuffledOptions: null,
          blockPool: null,
          selectedBlocks: [],
          matchRightShuffled: null,
          matchedIds: [],
          matchSelectedLeftId: null,
          matchWrongFlashId: null,
          timerActive: false,
          timeLeft: 0,
          timerId: null,
        },
        mmView: 'home', // 'home' | 'session' | 'calibration' | 'levelComplete' | 'seasonComplete' | 'expansion'
        mmSessionItems: [], // items for this session (5 at a time)
        mmSessionIdx: 0,
        mmSessionAnswers: {}, // idx -> optionIdx chosen
        mmSessionShuffled: {}, // idx -> shuffled options array
        mmConfidence: {}, // idx -> 'guess'|'maybe'|'sure'
        mmConfidenceAsked: {}, // idx -> bool (shown confidence prompt)
        mmCalibrationShown: {}, // idx -> bool (calibration panel already completed)
        mmPendingExpansion: null, // word key to show expansion for
        mmExpansionStep: 0,

        stSetIdx: null,
        stPhase: 0,
        stAnswer: null,
        stFeedbackShown: false,
        stVariantIdx: {},
        stWritingInput: '',
        stWritingSubmitted: false,
        stWritingRating: null, // 'Natural' | 'Quase' | 'Longe'
        stProgress: {}, // setId -> { writingRatings: {phase: rating}, blindTestDone, timedDone }
        stRecallActive: false, // showing "Revisão Relâmpago" screen
        stRecallItems: [], // current recall session items
        stRecallIdx: 0,
        stRecallInput: '',
        stRecallAnswered: false,
        stBlindInput: '',
        stBlindSubmitted: false,
        stConstellationShown: false,
        // fase tipo 'construction' (montagem de frase por toque em palavras)
        stConstructionRound: 0, // índice da round atual dentro de phase.rounds
        stConstructionPool: null, // [{ word, used }] — ordem sorteada uma vez por round
        stConstructionSelected: [], // índices (em stConstructionPool) na ordem em que foram tocados
        stConstructionAnswered: false,
        // fase tipo 'scenario' (cenário + diálogo + 3 frases prontas, 1 correta)
        stScenarioRound: 0, // índice da round atual dentro de phase.rounds
        stScenarioSelected: null, // índice da opção escolhida (0,1,2)
        stScenarioAnswered: false,
        // fase tipo 'chunks' (chunk builder: várias stages, 1 chunk por stage)
        stChunkRound: 0, // índice do round (case/desafio) atual dentro de phase.rounds
        stChunkShuffled: null, // stages[].chunks[] embaralhado uma vez por round
        stChunkSelections: [], // 1 índice (na lista embaralhada) por stage, ou null
        stChunkAnswered: false,
        // fase tipo 'blitz' (quiz cronometrado com pontuação por velocidade)
        stBlitz: null, // { roundIdx, score, timeLeft, timerId, shuffled, answered, selectedIdx, isCorrect }
        // fase tipo 'doctor' (Sentence Doctor: diagnóstico → correção → active recall)
        stDoctorRound: 0, // índice do case atual dentro de phase.rounds
        stDoctorStep: 1, // 1: diagnóstico, 2: correção, 3: active recall
        stDoctorScore: 0,
        stDoctorErrorFoundIdx: null, // idx do token certo já encontrado (permanece verde)
        stDoctorFlashWrongIdx: null, // idx do token errado clicado (pisca vermelho e some)
        stDoctorFixShuffled: null, // fixOptions embaralhado uma vez por round
        stDoctorFixAnswered: false,
        stDoctorFixSelectedIdx: null,
        stDoctorFixCorrect: null,
        stDoctorRecallAnswered: false,
        stDoctorRecallCorrect: null,
        // tracking unificado de acertos/erros por fase (usado no resumo final)
        stPhaseStats: [], // [{ label, correct, total }] — 1 item por fase do set atual
        stTimed: {
          // "Nos Três Tempos" phase state
          active: false,
          tenseIdx: 0, // 0=past,1=present,2=future
          inputs: ['', '', ''],
          timeLeft: 25,
          timerId: null,
          submitted: [false, false, false],
          aiFeedback: [null, null, null],
          aiLoading: false,
        },

        // Hear It state
        hi: {
          season: 0, // season index (0 = Core Listening)
          level: 1, // 1–30
          roundIdx: 0, // index within current level rounds
          step: 'discover', // 'discover'|'listen'|'recognize'|'compare'|'newctx'|'result'
          answered: null, // chosen option index or string
          dominio: {}, // reduction id -> mastery 0..100
          seen: {}, // reduction id -> bool (already discovered)
          categoryFilter: null, // selected category id or null = all
          history: [], // { reductionId, correct } per round
          pendingAudio: false, // waiting for user to press play
          audioPlayed: false, // audio was played in current step
          mode: 'reductions', // 'reductions' | 'minimalpairs' | 'twosounds'
        },

        // Hear It — error diagnostic (Improvement 3A)
        hiDiag: {
          pending: null, // step name awaiting diagnostic choice, or null
          resolved: {}, // step name -> bool, diagnostic already handled
          drillActive: false, // micro-drill in progress
          drillPair: null, // { full, reduced } being drilled
          drillRound: 0, // 0 or 1 (max 2 rounds)
          drillResult: null, // 'distinguish' | 'confused' | null
        },
        hearItPhoneticLog: [], // session log of confused items { word, pair }

        // Hear It — Minimal Pairs mode (Improvement 3B)
        hearItMinimalPairsState: {
          idx: 0,
          target: null, // which word ('a' or 'b') was spoken
          answered: null,
          score: 0,
          total: 0,
          sessionPairs: [],
        },

        // Hear It — Sound Discrimination mode (Improvement 3C)
        hearItSoundState: {
          tier: 1, // 1 | 2 | 3
          idx: 0,
          target: null, // which option ('a' or 'b') was spoken
          answered: null,
          score: 0,
          total: 0,
          sessionItems: [],
        },

        // Story Builder state — gerenciado por sbState (ver bloco SB abaixo)
        sb: {},

        // Obras — vídeos reais, cena inteira analisada em múltiplas etapas
        ob: { view: 'works', workId: null, sceneId: null, completed: {}, search: '' },

        // Living Worlds state
        lw: {
          view: 'worlds', // 'worlds' | 'areas' | 'area' | 'scenes' | 'scene'
          worldId: null,
          areaId: null,
          situationId: null,
          sceneId: null,
          stage: 'p1-read', // 'p1-read'|'p1-blitz'|'p1-sr'|'p1-sorter'|'p1-matcher'|'p1-vcm'|'p1-report'|'p2-verbmatch'|'p2-teatrinho'|'p2-read'|'p2-actions'|'p2-flash'|'p2-connector'|'p2-jogo5'|'p2-complete'|'p2-quiz'|'progress'
          p1QIdx: 0,
          p1Answers: {},
          p1OptOrder: {}, // ordem embaralhada das opções por pergunta (gerada 1x por partida)
          p2QIdx: 0,
          p2Answers: {},
          p2OptOrder: {},
          clozeOrder: {}, // idem, mas por 'qIdx-partIdx' pros blocos de lacunas
          p2ActionAnswers: {},
          completed: {}, // sceneId -> bool
        },
      };

      // ── Story Builder progress persisted across stories (Improvement 4C) ──
      var storyBuilderProgress = {}; // storyId -> { scenesCompleted: N, done: bool }

