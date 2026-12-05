      // ═══════════════════════════════════
      // VERB PATTERNS SYSTEM
      // ═══════════════════════════════════

      const VP_GAMES = [
        // Pattern Detective — identify the pattern from multiple sentences
        {
          id: 'vp-detective-01',
          game: 'detective',
          category: 'intention',
          title: "What's the pattern?",
          sentences: ['I want to go home.', 'She needs to study.', 'They plan to travel.', 'He decided to leave.'],
          options: ['want + -ing', 'want + to + verb', 'want + person + verb', 'want + verb + -ed'],
          answer: 1,
          feedback: 'Correto! Verbos de intenção (want, need, plan, decide) sempre puxam "to + verbo" depois deles. Este é o padrão mais comum do inglês.',
        },
        {
          id: 'vp-detective-02',
          game: 'detective',
          category: 'experience',
          title: "What's the pattern?",
          sentences: ['I enjoy playing guitar.', 'She finished working at 6.', 'He avoids talking about it.', 'They keep trying.'],
          options: ['verb + to + verb', 'verb + person + verb', 'verb + -ing', 'verb + -ed'],
          answer: 2,
          feedback: 'Correto! Verbos de experiência/gosto (enjoy, finish, avoid, keep) puxam o gerúndio (-ing). Perceba que todos os segundos verbos terminam em -ing.',
        },
        {
          id: 'vp-detective-03',
          game: 'detective',
          category: 'people',
          title: "What's the pattern?",
          sentences: ['She told me to wait.', 'I asked him to leave.', 'He wants you to stay.', 'They advised her to study.'],
          options: ['verb + -ing + person', 'verb + to + verb', 'verb + person + to + verb', 'verb + person + -ing'],
          answer: 2,
          feedback: 'Correto! Estes verbos inserem uma pessoa no meio. A estrutura é: verbo + pessoa + to + ação. "Tell me to wait / ask him to leave / want you to stay."',
        },
        {
          id: 'vp-detective-04',
          game: 'detective',
          category: 'mixed',
          title: 'These two sentences have DIFFERENT meanings. Why?',
          sentences: ['He stopped smoking. (he quit — no longer smokes)', 'He stopped to smoke. (he paused what he was doing in order to smoke)'],
          options: ['They use different subjects', 'The -ing vs to changes the meaning completely', 'The tense is different', 'There is no real difference'],
          answer: 1,
          feedback: 'Exato! Com "stop", a estrutura muda o significado completamente. "Stop + -ing" = parar de fazer algo. "Stop + to + verb" = parar para fazer outra coisa. Pequena mudança, sentido totalmente diferente.',
        },
      ];

      const VP_BUILDER_ITEMS = [
        // Intention
        {
          template: 'I want to ___.',
          category: 'intention',
          hint: 'Coloque qualquer ação que você quer fazer.',
          examples: ['go', 'learn', 'travel', 'eat', 'sleep', 'try this'],
        },
        {
          template: 'She decided to ___.',
          category: 'intention',
          hint: 'Decisão → to + verbo.',
          examples: ['leave', 'stay', 'quit', 'apply', 'speak up'],
        },
        {
          template: 'They plan to ___.',
          category: 'intention',
          hint: 'Plano futuro → to + verbo.',
          examples: ['move', 'visit', 'start', 'finish', 'launch'],
        },
        // Experience
        {
          template: 'I enjoy ___.',
          category: 'experience',
          hint: 'Prazer/gosto → verbo + -ing.',
          examples: ['reading', 'cooking', 'playing', 'walking', 'watching films'],
        },
        {
          template: 'He avoids ___.',
          category: 'experience',
          hint: 'Evitar algo → -ing.',
          examples: ['talking', 'eating late', 'driving', 'arguing', 'spending'],
        },
        {
          template: 'She finished ___.',
          category: 'experience',
          hint: 'Conclusão → -ing.',
          examples: ['working', 'cooking', 'reading', 'talking', 'cleaning'],
        },
        // People
        {
          template: 'She told me to ___.',
          category: 'people',
          hint: 'Alguém disse algo para você → to + verbo.',
          examples: ['wait', 'stop', 'call back', 'be quiet', 'try again'],
        },
        {
          template: 'I asked him to ___.',
          category: 'people',
          hint: 'Pedido para alguém → to + verbo.',
          examples: ['leave', 'help', 'explain', 'repeat', 'stay'],
        },
        // Mixed
        {
          template: 'I remember ___ that. (past)',
          category: 'mixed',
          hint: 'Lembrar de ter feito → -ing.',
          examples: ['doing', 'saying', 'seeing', 'hearing', 'feeling'],
        },
        {
          template: 'Remember to ___ tomorrow.',
          category: 'mixed',
          hint: 'Lembrar de fazer → to + verbo.',
          examples: ['call', 'bring', 'lock', 'send', 'check'],
        },
      ];

      const VP_SORT_ITEMS = [
        { sentence: 'I want to leave.', correct: 'intention' },
        { sentence: 'She enjoys cooking.', correct: 'experience' },
        { sentence: 'He told her to wait.', correct: 'people' },
        { sentence: 'They decided to stay.', correct: 'intention' },
        { sentence: 'I avoid eating sugar.', correct: 'experience' },
        { sentence: 'We asked them to help.', correct: 'people' },
        { sentence: 'She plans to travel.', correct: 'intention' },
        { sentence: 'He keeps trying.', correct: 'experience' },
        { sentence: 'I reminded him to call.', correct: 'people' },
        { sentence: 'They hope to win.', correct: 'intention' },
        { sentence: 'She suggested waiting.', correct: 'experience' },
        { sentence: 'He encouraged me to go.', correct: 'people' },
      ];

      const VP_ERROR_ITEMS = [
        {
          wrong: 'I enjoy to play guitar.',
          correct: 'I enjoy playing guitar.',
          explain: '"Enjoy" é um verbo de experiência — pede -ing, não "to". Nunca se diz "enjoy to do".',
        },
        {
          wrong: 'She told me waiting.',
          correct: 'She told me to wait.',
          explain: '"Tell someone" pede a estrutura pessoa + to + verbo, não -ing.',
        },
        {
          wrong: 'He avoids to talk about it.',
          correct: 'He avoids talking about it.',
          explain: '"Avoid" é verbo de experiência — sempre seguido de -ing, nunca "to".',
        },
        {
          wrong: 'I decided going home.',
          correct: 'I decided to go home.',
          explain: '"Decide" é verbo de intenção — pede to + verbo, não -ing.',
        },
        {
          wrong: 'They suggested to wait.',
          correct: 'They suggested waiting.',
          explain: '"Suggest" é verbo de experiência — pede -ing, nunca "to".',
        },
        {
          wrong: 'She wants me calling her.',
          correct: 'She wants me to call her.',
          explain: '"Want someone" usa a estrutura pessoa + to + verbo. Não -ing.',
        },
        {
          wrong: 'He stopped to smoke. (he quit)',
          correct: 'He stopped smoking. (he quit)',
          explain: '"Stop + -ing" = parou de fazer algo. "Stop + to" = pausou para fazer outra coisa. O contexto diz "he quit", então precisa de -ing.',
        },
        {
          wrong: 'I forgot locking the door.',
          correct: 'I forgot to lock the door.',
          explain: 'Quando você não fez algo que devia ter feito → "forgot to do". "Forgot doing" significa que você não lembra de ter feito.',
        },
      ];

      const VP_MEANING_ITEMS = [
        {
          context: "You set an alarm for tomorrow. You don't want to miss it.",
          options: [
            { text: 'Remember to wake up early.', correct: true },
            { text: 'Remember waking up early.', correct: false },
          ],
          explain: '"Remember to do" = lembrar de fazer algo no futuro. A situação é futura (amanhã), então usamos "to".',
        },
        {
          context: 'Someone asks you: "Did you ever go to Paris?" You\'ve been there before.',
          options: [
            { text: 'Yes, I remember to go there.', correct: false },
            { text: 'Yes, I remember going there.', correct: true },
          ],
          explain: '"Remember doing" = lembrar de ter feito algo no passado. Você foi a Paris — memória do passado.',
        },
        {
          context: 'You want to describe that someone no longer smokes.',
          options: [
            { text: 'He stopped to smoke.', correct: false },
            { text: 'He stopped smoking.', correct: true },
          ],
          explain: '"Stop + -ing" = parou definitivamente de fazer algo. "Stop + to" = pausou para fumar (ainda fuma).',
        },
        {
          context: "You're cooking and something isn't right. You want to test if adding salt helps.",
          options: [
            { text: 'Try to add more salt.', correct: false },
            { text: 'Try adding more salt.', correct: true },
          ],
          explain: '"Try + -ing" = experimentar fazer algo para ver o resultado. "Try + to" = fazer esforço para conseguir fazer algo difícil.',
        },
      ];

      let vpState = {
        tab: 'about',
        categoryFilter: 'all',
        gameTab: 'detective',
        detectiveIdx: 0,
        detectiveAnswers: {},
        builderAnswers: {},
        sortAssigned: {},
        errorAnswers: {},
        meaningAnswers: {},
      };

      // ── VP MAIN RENDER ──
      function renderVPMethod() {
        const m = METHODS.find((x) => x.id === 'vp');
        const container = document.getElementById('method-content');

        container.innerHTML = `
          <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:36px;overflow-x:auto;scrollbar-width:none" id="vp-nav">
            <button class="la-nav-btn active" id="vp-btn-about"    onclick="switchVPTab('about')">📖 Sobre</button>
            <button class="la-nav-btn"        id="vp-btn-patterns" onclick="switchVPTab('patterns')">🔗 Patterns</button>
            <button class="la-nav-btn"        id="vp-btn-games"    onclick="switchVPTab('games')">🎮 Minigames</button>
          </div>
          <div id="vp-tab-content"></div>
        `;
        renderVPSobre(m);
      }

      function switchVPTab(tab) {
        vpState.tab = tab;
        ['about', 'patterns', 'games'].forEach((t) => {
          const btn = document.getElementById(`vp-btn-${t}`);
          if (btn) btn.classList.toggle('active', t === tab);
        });
        if (tab === 'about') renderVPSobre(METHODS.find((x) => x.id === 'vp'));
        if (tab === 'patterns') renderVPPatterns();
        if (tab === 'games') renderVPGames();
      }

      // ── ABOUT ──
      function renderVPSobre(m) {
        const c = m.content;
        const container = document.getElementById('vp-tab-content');

        const catHtml = c.categories
          .map(
            (cat) => `
          <div style="background:var(--surface);border:1px solid var(--border);border-left:4px solid ${cat.color};padding:16px 20px;margin-bottom:8px">
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">
              <span style="font-size:18px">${cat.icon}</span>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:1px;color:${cat.color};text-transform:uppercase">${cat.label}</span>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);border:1px solid var(--border);padding:1px 8px">${cat.desc}</span>
            </div>
            <div style="font-size:13px;color:var(--ink3);margin-bottom:8px">${cat.explain_pt}</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px">
              ${cat.verbs
                .slice(0, 6)
                .map((v) => `<span style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:0.5px;padding:3px 9px;background:${cat.color}12;border:1px solid ${cat.color}44;color:${cat.color}">${v}</span>`)
                .join('')}
              ${cat.verbs.length > 6 ? `<span style="font-size:11px;color:var(--ink4);padding:3px 6px">+${cat.verbs.length - 6} more</span>` : ''}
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

        const logKey = 'method-log-vp';
        const logVal = store.notes[logKey] || '';

        container.innerHTML = `
          <div class="method-body">
            <div class="method-main">
              <p class="method-intro">${c.intro}</p>
              <p class="method-concept">${c.concept}</p>
              <div class="method-section-title">The 4 Categories</div>
              ${catHtml}
              <div class="method-section-title" style="margin-top:32px">The 4 Principles</div>
              <div class="rules-list">${rulesHtml}</div>
              <div class="method-section-title">Meu Diário de Padrões</div>
              <div class="method-log-box">
                <div class="method-log-header">
                  <span class="method-log-title">Padrões verbais que notei hoje</span>
                  <button class="btn-save-note" id="log-btn-vp" onclick="saveMethodLog('vp')">>Salvar</button>
                </div>
                <textarea class="notes-area" id="log-vp" placeholder="${c.log_placeholder}" style="min-height:140px">${logVal}</textarea>
              </div>
            </div>
            <aside class="method-sidebar">
              <div class="method-info-box">
                <div class="method-info-header">Ficha do Método</div>
                <div class="method-info-row"><span class="method-info-key">Method</span><span class="method-info-val">${m.name}</span></div>
                <div class="method-info-row"><span class="method-info-key">Based on</span><span class="method-info-val">${m.author}</span></div>
                <div class="method-info-row"><span class="method-info-key">Level</span><span class="method-info-val">${m.level}</span></div>
                <div class="method-info-row"><span class="method-info-key">Focus</span><span class="method-info-val">${m.tag}</span></div>
                <div class="method-info-row"><span class="method-info-key">Categories</span><span class="method-info-val">4 patterns</span></div>
                <div class="method-info-row"><span class="method-info-key">Minigames</span><span class="method-info-val">5 modes</span></div>
              </div>
              <div class="method-info-box" style="border-top-color:#1d6fa4;padding:20px">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);line-height:1.7;margin-bottom:10px">"${m.summary}"</div>
              </div>
              <button class="btn-scene-nav primary" onclick="switchVPTab('patterns')"
                style="width:100%;text-align:center;background:#1d6fa4;color:#fff;border-color:#1d6fa4;margin-top:12px">
                🔗 Explorar Padrões →
              </button>
              <button class="btn-scene-nav" onclick="switchVPTab('games')"
                style="width:100%;text-align:center;margin-top:8px">
                🎮 Minigames →
              </button>
            </aside>
          </div>`;

        setTimeout(() => {
          const ta = document.getElementById('log-vp');
          if (ta)
            ta.addEventListener('input', () => {
              store.notes['method-log-vp'] = ta.value;
              saveStore(store);
            });
        }, 100);
      }

      // ── PATTERNS VIEW ──
      function renderVPPatterns() {
        const m = METHODS.find((x) => x.id === 'vp');
        const container = document.getElementById('vp-tab-content');
        const cats = m.content.categories;

        const filter = vpState.categoryFilter;
        const activeCats = filter === 'all' ? cats : cats.filter((c) => c.id === filter);

        const filterBtns = ['all', ...cats.map((c) => c.id)]
          .map((id) => {
            const cat = cats.find((c) => c.id === id);
            const label = id === 'all' ? 'Todas' : cat?.label.split(' ')[0];
            const color = cat?.color || 'var(--red)';
            const isActive = filter === id;
            return `<button class="slvl-btn ${isActive ? 'active' : ''}"
            style="${isActive ? `background:${color}12;border-color:${color};color:${color}` : ''}"
            onclick="setVPCategoryFilter('${id}')">${label}</button>`;
          })
          .join('');

        const catsHtml = activeCats
          .map((cat) => {
            const examplesHtml = cat.examples
              .map((ex) => {
                const highlighted = ex.sentence.replace(ex.highlight, `<strong style="color:${cat.color};border-bottom:2px solid ${cat.color}44">${ex.highlight}</strong>`);
                return `
              <div style="display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid var(--border);cursor:pointer;transition:background 0.12s"
                onmouseover="this.style.background='var(--bg2)'" onmouseout="this.style.background=''"
                onclick="AudioEngine.speak('${ex.sentence.replace(/'/g, "\\'")}', ()=>{})">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;color:var(--ink);flex:1;line-height:1.5">
                  ${highlighted}${ex.note ? ` <em style="font-size:11px;color:var(--ink4)">${ex.note}</em>` : ''}
                </div>
                <div style="font-size:11px;color:var(--ink4);flex-shrink:0">▶</div>
              </div>`;
              })
              .join('');

            return `
            <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:20px">
              <div style="background:${cat.color};padding:14px 20px;display:flex;align-items:center;gap:12px">
                <span style="font-size:22px">${cat.icon}</span>
                <div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:#fff">${cat.label}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;color:rgba(255,255,255,0.7);letter-spacing:1.5px">${cat.desc}</div>
                </div>
                <div style="margin-left:auto;display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end;max-width:260px">
                  ${cat.verbs.map((v) => `<span style="font-size:9px;font-weight:700;letter-spacing:0.5px;padding:2px 7px;background:rgba(255,255,255,0.15);color:#fff;font-family:'Barlow Condensed',sans-serif">${v}</span>`).join('')}
                </div>
              </div>
              <div style="background:#fffbf0;border-bottom:1px solid #e8c84a44;border-left:4px solid #c4922a;padding:12px 18px;font-size:13px;color:var(--ink2);line-height:1.8">
                ${cat.explain_pt}
              </div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);padding:8px 16px;background:var(--bg2);border-bottom:1px solid var(--border)">
                Examples — tap any sentence to hear it
              </div>
              ${examplesHtml}
            </div>`;
          })
          .join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px">
            <div>
              <div class="sec-title" style="font-size:18px">Verb Pattern Categories</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Click any sentence to hear it</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">${filterBtns}</div>
          </div>
          ${catsHtml}
          <div style="text-align:center;margin-top:8px">
            <button class="btn-scene-nav primary" onclick="switchVPTab('games')"
              style="background:#1d6fa4;color:#fff;border-color:#1d6fa4">🎮 Practice with Minigames →</button>
          </div>`;
      }

      function setVPCategoryFilter(id) {
        vpState.categoryFilter = id;
        renderVPPatterns();
      }

      // ── MINIGAMES HUB ──
      function renderVPGames() {
        const container = document.getElementById('vp-tab-content');

        const games = [
          {
            id: 'detective',
            icon: '🔍',
            label: 'Pattern Detective',
            desc: 'Analisa frases e identifica o padrão comum entre elas.',
          },
          {
            id: 'builder',
            icon: '🔨',
            label: 'Pattern Builder',
            desc: 'Complete frases incompletas com a estrutura correta.',
          },
          {
            id: 'sorting',
            icon: '📋',
            label: 'Pattern Sorting',
            desc: 'Classifique frases nos grupos de padrões corretos.',
          },
          {
            id: 'errorfix',
            icon: '🐛',
            label: 'Error Fix Mode',
            desc: 'Encontre e corrija o erro em cada frase.',
          },
          {
            id: 'meaning',
            icon: '💡',
            label: 'Meaning Choice',
            desc: 'Escolha a frase correta de acordo com o contexto.',
          },
        ];

        const tabBtns = games
          .map(
            (g) => `
          <button class="la-nav-btn ${vpState.gameTab === g.id ? 'active' : ''}"
            id="vpg-btn-${g.id}"
            onclick="setVPGameTab('${g.id}')"
            style="${vpState.gameTab === g.id ? 'color:#1d6fa4;border-bottom-color:#1d6fa4' : ''}">
            ${g.icon} ${g.label}
          </button>`
          )
          .join('');

        container.innerHTML = `
          <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:28px;overflow-x:auto;scrollbar-width:none" id="vpg-nav">
            ${tabBtns}
          </div>
          <div id="vpg-content"></div>`;

        renderVPGameContent(vpState.gameTab);
      }

      function setVPGameTab(id) {
        vpState.gameTab = id;
        renderVPGames();
      }

      function renderVPGameContent(gameId) {
        if (gameId === 'detective') renderVPDetective();
        if (gameId === 'builder') renderVPBuilder();
        if (gameId === 'sorting') renderVPSorting();
        if (gameId === 'errorfix') renderVPErrorFix();
        if (gameId === 'meaning') renderVPMeaning();
      }

      // ── GAME 1: PATTERN DETECTIVE ──
      function renderVPDetective() {
        const container = document.getElementById('vpg-content');
        const idx = vpState.detectiveIdx;
        const total = VP_GAMES.length;

        if (idx >= total) {
          const correct = VP_GAMES.filter((g, i) => vpState.detectiveAnswers[i] === g.answer).length;
          const pct = Math.round((correct / total) * 100);
          container.innerHTML = `
            <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid #1d6fa4;padding:36px 32px;text-align:center">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:64px;font-weight:900;color:#1d6fa4;line-height:1">${pct}%</div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:16px">${correct}/${total} correct</div>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:380px;margin:0 auto 24px;line-height:1.7">
                ${pct === 100 ? 'Perfeito — você identificou todos os padrões.' : pct >= 75 ? 'Bom trabalho. Os padrões estão se tornando automáticos.' : 'Continue. Cada vez que você os encontrar, fica mais claro.'}
              </div>
              <button class="btn-check" style="background:#1d6fa4;border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                onclick="vpState.detectiveIdx=0;vpState.detectiveAnswers={};renderVPDetective()">Tentar novamente</button>
            </div>`;
          return;
        }

        const game = VP_GAMES[idx];
        const m = METHODS.find((x) => x.id === 'vp');
        const cat = m.content.categories.find((c) => c.id === game.category);
        const answered = vpState.detectiveAnswers[idx];

        const sentencesHtml = game.sentences
          .map(
            (s) => `
          <div style="background:var(--bg2);border-left:3px solid ${cat?.color || '#1d6fa4'};padding:10px 14px;margin-bottom:6px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;color:var(--ink);line-height:1.5">
            ${s}
          </div>`
          )
          .join('');

        const optionsHtml = game.options
          .map((opt, oi) => {
            let extra = '';
            if (answered !== undefined) {
              if (oi === game.answer) extra = 'background:rgba(45,106,79,0.1);border-color:#2d6a4f;color:#2d6a4f;';
              else if (oi === answered) extra = 'background:rgba(139,26,26,0.08);border-color:var(--red);color:var(--red);text-decoration:line-through;';
            }
            return `<button class="quiz-option" style="${extra}" onclick="selectVPDetective(${idx},${oi},${game.answer})">${opt}</button>`;
          })
          .join('');

        const feedbackHtml =
          answered !== undefined
            ? `<div style="margin-top:12px;font-size:13px;font-style:italic;padding:10px 14px;background:var(--bg2);border-left:3px solid ${answered === game.answer ? '#2d6a4f' : 'var(--red)'};color:${answered === game.answer ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
              ${answered === game.answer ? '✓ ' : '✗ '}${game.feedback}
             </div>`
            : '';

        container.innerHTML = `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#1d6fa4;padding:14px 24px;display:flex;align-items:center;justify-content:space-between">
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🔍 Pattern Detective</span>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;color:rgba(255,255,255,0.7)">${idx + 1} / ${total}</span>
            </div>
            <div style="padding:24px">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:14px">${game.title}</div>
              ${sentencesHtml}
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);margin:16px 0 10px">What is the pattern?</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">${optionsHtml}</div>
              ${feedbackHtml}
            </div>
            <div style="padding:12px 24px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end">
              <button class="btn-check" style="background:#1d6fa4;border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer;${answered === undefined ? 'opacity:0.4;cursor:not-allowed' : ''}"
                ${answered === undefined ? 'disabled' : ''} onclick="vpState.detectiveIdx++;renderVPDetective()">
                ${idx + 1 < total ? 'Next →' : 'See results →'}
              </button>
            </div>
          </div>`;
      }

      function selectVPDetective(idx, chosen, correct) {
        if (vpState.detectiveAnswers[idx] !== undefined) return;
        vpState.detectiveAnswers[idx] = chosen;
        renderVPDetective();
      }

      // ── GAME 2: PATTERN BUILDER ──
      function renderVPBuilder() {
        const container = document.getElementById('vpg-content');
        const catColors = {
          intention: '#1d6fa4',
          experience: '#2d6a4f',
          people: '#7b3fa0',
          mixed: '#8b1a1a',
        };

        const answeredCount = Object.values(vpState.builderAnswers).filter((v) => v).length;

        const itemsHtml = VP_BUILDER_ITEMS.map((item, i) => {
          const color = catColors[item.category] || '#1d6fa4';
          const val = vpState.builderAnswers[i] || '';
          const [before, after] = item.template.split('___');

          return `
            <div style="background:var(--surface);border:1px solid var(--border);padding:20px 24px;margin-bottom:10px">
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:2px 8px;background:${color}12;border:1px solid ${color}44;color:${color}">${item.category}</span>
              </div>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);line-height:1.7;margin-bottom:12px">
                ${before}<span style="border-bottom:3px solid ${color};padding:0 4px;min-width:100px;display:inline-block;color:${color};font-style:italic;text-align:center">${val || '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'}</span>${after || ''}
              </div>
              <div style="font-size:11px;color:var(--ink4);font-style:italic;margin-bottom:10px">${item.hint}</div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <input type="text" value="${val}"
                  style="flex:1;min-width:180px;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:8px 12px;font-size:14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;outline:none;transition:border-color 0.15s"
                  placeholder="Complete a frase..."
                  oninput="updateVPBuilder(${i}, this.value)"
                  onfocus="this.style.borderColor='${color}'"
                  onblur="this.style.borderColor='var(--border)'"
                  onkeydown="if(event.key==='Enter') playVPBuilderItem(${i})">
                <button onclick="playVPBuilderItem(${i})"
                  style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 14px;font-size:12px;cursor:pointer;transition:all 0.15s"
                  onmouseover="this.style.borderColor='${color}';this.style.color='${color}'"
                  onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--ink3)'">▶</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;color:var(--ink4);text-transform:uppercase;align-self:center">Try:</span>
                ${item.examples
                  .map(
                    (ex) => `<button onclick="setVPBuilderExample(${i}, '${ex.replace(/'/g, "\\'")}', '${color}')"
                  style="font-size:11px;padding:3px 10px;background:var(--bg2);border:1px solid var(--border);color:var(--ink3);cursor:pointer;font-style:italic">${ex}</button>`
                  )
                  .join('')}
              </div>
            </div>`;
        }).join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:var(--ink)">🔨 Pattern Builder</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Complete each sentence — then press ▶ to hear it</div>
            </div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;color:var(--ink4)">${answeredCount}/${VP_BUILDER_ITEMS.length} filled</div>
          </div>
          <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid #1d6fa4;padding:10px 18px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
            Não há resposta única certa. Complete com qualquer palavra que <strong>siga o padrão correto</strong>. Use os botões de sugestão se quiser exemplos. Pressione ▶ para ouvir sua frase.
          </div>
          ${itemsHtml}
          <div style="text-align:right;margin-top:8px">
            <button class="btn-reset" onclick="vpState.builderAnswers={};renderVPBuilder()">Clear all</button>
          </div>`;
      }

      function updateVPBuilder(idx, value) {
        vpState.builderAnswers[idx] = value;
        const items = document.querySelectorAll('#vpg-content [style*="Playfair Display"]');
      }

      function setVPBuilderExample(idx, value, color) {
        vpState.builderAnswers[idx] = value;
        // update input field and blank display
        const inputs = document.querySelectorAll('#vpg-content input[type="text"]');
        if (inputs[idx]) {
          inputs[idx].value = value;
          inputs[idx].dispatchEvent(new Event('input'));
        }
        renderVPBuilder();
      }

      function playVPBuilderItem(idx) {
        const item = VP_BUILDER_ITEMS[idx];
        const val = vpState.builderAnswers[idx]?.trim() || 'something';
        const sentence = item.template.replace('___', val);
        AudioEngine.stop();
        AudioEngine.speak(sentence, () => {});
      }

      // ── GAME 3: PATTERN SORTING ──
      function renderVPSorting() {
        const container = document.getElementById('vpg-content');
        const cats = [
          { id: 'intention', label: 'Intention', color: '#1d6fa4', desc: 'verb + to + verb' },
          { id: 'experience', label: 'Experience', color: '#2d6a4f', desc: 'verb + -ing' },
          { id: 'people', label: 'People', color: '#7b3fa0', desc: 'verb + person + to + verb' },
        ];

        const correct = VP_SORT_ITEMS.filter((it, i) => vpState.sortAssigned[i] === it.correct).length;
        const total = VP_SORT_ITEMS.length;
        const answered = Object.keys(vpState.sortAssigned).length;

        const sentencesHtml = VP_SORT_ITEMS.map((item, i) => {
          const assigned = vpState.sortAssigned[i];
          const isCorrect = assigned === item.correct;
          const cat = cats.find((c) => c.id === assigned);
          const correctCat = cats.find((c) => c.id === item.correct);

          return `
            <div style="background:var(--surface);border:1px solid ${assigned ? (isCorrect ? '#2d6a4f44' : 'var(--red)') : 'var(--border)'};padding:12px 16px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);flex:1">${item.sentence}</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap">
                ${cats
                  .map((c) => {
                    let style = `font-size:10px;font-weight:700;letter-spacing:1px;padding:4px 10px;cursor:pointer;border:1px solid ${c.color}44;font-family:'Barlow Condensed',sans-serif;text-transform:uppercase;transition:all 0.12s;`;
                    if (assigned === c.id) {
                      style += `background:${c.color};color:#fff;border-color:${c.color};`;
                    } else {
                      style += `background:${c.color}10;color:${c.color};`;
                    }
                    return `<button style="${style}" onclick="assignVPSort(${i},'${c.id}')">${c.label}</button>`;
                  })
                  .join('')}
              </div>
              ${assigned ? `<div style="font-size:11px;font-weight:700;color:${isCorrect ? '#2d6a4f' : 'var(--red)'};font-family:'Barlow Condensed',sans-serif;letter-spacing:1px;min-width:50px;text-align:right">${isCorrect ? '✓' : `✗ ${correctCat?.label}`}</div>` : ''}
            </div>`;
        }).join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:var(--ink)">📋 Pattern Sorting</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Classify each sentence into the correct pattern group</div>
            </div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;color:var(--ink4)">${answered > 0 ? correct + '/' + answered + ' corretas' : total + ' frases'}</div>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap">
            ${cats
              .map(
                (c) => `
              <div style="background:${c.color}10;border:1px solid ${c.color}44;padding:8px 14px;font-size:11px;font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:1px;color:${c.color}">
                ${c.label} <span style="opacity:0.6;font-weight:400">${c.desc}</span>
              </div>`
              )
              .join('')}
          </div>
          ${sentencesHtml}
          <div style="text-align:right;margin-top:12px">
            <button class="btn-reset" onclick="vpState.sortAssigned={};renderVPSorting()">Redefinir</button>
          </div>`;
      }

      function assignVPSort(idx, catId) {
        vpState.sortAssigned[idx] = catId;
        renderVPSorting();
      }

      // ── GAME 4: ERROR FIX ──
      function renderVPErrorFix() {
        const container = document.getElementById('vpg-content');
        const answered = vpState.errorAnswers;

        const itemsHtml = VP_ERROR_ITEMS.map((item, i) => {
          const chosen = answered[i];
          const isCorrect = chosen === 'correct';

          return `
            <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:12px">
              <div style="padding:16px 20px;border-bottom:1px solid var(--border)">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;color:var(--red);text-transform:uppercase;margin-bottom:8px">Sentence ${i + 1} — Fix the error</div>
                <div style="background:rgba(139,26,26,0.06);border-left:3px solid var(--red);padding:10px 14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;color:var(--red2);margin-bottom:14px;display:flex;align-items:center;gap:10px">
                  <span style="font-size:14px">✗</span> ${item.wrong}
                </div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;color:var(--ink3);text-transform:uppercase;margin-bottom:8px">What is the correct form?</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <button class="quiz-option ${chosen === 'correct' ? 'correct' : chosen === 'wrong' ? 'wrong' : ''}"
                    onclick="selectVPError(${i},'correct')">${item.correct}</button>
                  <button class="quiz-option ${chosen === 'wrong' ? 'wrong' : chosen === 'correct' ? '' : ''}"
                    onclick="selectVPError(${i},'wrong')">${item.wrong}</button>
                </div>
                ${
                  chosen !== undefined
                    ? `
                  <div style="margin-top:10px;font-size:13px;padding:10px 14px;background:var(--bg2);border-left:3px solid ${isCorrect ? '#2d6a4f' : 'var(--red)'};color:${isCorrect ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                    ${isCorrect ? '✓ Correto! ' : '✗ '} ${item.explain}
                  </div>`
                    : ''
                }
              </div>
            </div>`;
        }).join('');

        const correct = Object.entries(answered).filter(([, v]) => v === 'correct').length;

        container.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:var(--ink)">🐛 Error Fix Mode</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Choose the correct form</div>
            </div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;color:var(--ink4)">
              ${Object.keys(answered).length > 0 ? correct + '/' + Object.keys(answered).length + ' corretas' : VP_ERROR_ITEMS.length + ' frases'}
            </div>
          </div>
          ${itemsHtml}
          <div style="text-align:right;margin-top:8px">
            <button class="btn-reset" onclick="vpState.errorAnswers={};renderVPErrorFix()">Redefinir</button>
          </div>`;
      }

      function selectVPError(idx, choice) {
        if (vpState.errorAnswers[idx] !== undefined) return;
        vpState.errorAnswers[idx] = choice;
        renderVPErrorFix();
      }

      // ── GAME 5: MEANING CHOICE ──
      function renderVPMeaning() {
        const container = document.getElementById('vpg-content');
        const answered = vpState.meaningAnswers;

        const itemsHtml = VP_MEANING_ITEMS.map((item, i) => {
          const chosen = answered[i];

          const optionsHtml = item.options
            .map((opt, oi) => {
              let extra = '';
              if (chosen !== undefined) {
                if (opt.correct) extra = 'background:rgba(45,106,79,0.1);border-color:#2d6a4f;color:#2d6a4f;';
                else if (chosen === oi) extra = 'background:rgba(139,26,26,0.08);border-color:var(--red);color:var(--red);text-decoration:line-through;';
              }
              return `<button class="quiz-option" style="${extra}" onclick="selectVPMeaning(${i},${oi})">${opt.text}</button>`;
            })
            .join('');

          return `
            <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:16px">
              <div style="padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;color:#1d6fa4;text-transform:uppercase;margin-bottom:8px">Situation ${i + 1}</div>
                <div style="background:rgba(29,111,164,0.06);border-left:3px solid #1d6fa4;padding:12px 16px;margin-bottom:14px;font-size:14px;color:var(--ink2);line-height:1.8">
                  ${item.context}
                </div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;color:var(--ink3);text-transform:uppercase;margin-bottom:10px">Which sentence fits this situation?</div>
                <div style="display:flex;flex-direction:column;gap:8px">${optionsHtml}</div>
                ${
                  chosen !== undefined
                    ? `
                  <div style="margin-top:12px;font-size:13px;font-style:italic;padding:10px 14px;background:var(--bg2);border-left:3px solid ${item.options[chosen]?.correct ? '#2d6a4f' : 'var(--red)'};color:${item.options[chosen]?.correct ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                    ${item.options[chosen]?.correct ? '✓ ' : '✗ '}${item.explain}
                  </div>`
                    : ''
                }
              </div>
            </div>`;
        }).join('');

        const correct = Object.entries(answered).filter(([i, oi]) => VP_MEANING_ITEMS[Number(i)]?.options[Number(oi)]?.correct).length;

        container.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:1px;color:var(--ink)">💡 Meaning Choice</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Choose the right sentence for each context</div>
            </div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;color:var(--ink4)">
              ${Object.keys(answered).length > 0 ? correct + '/' + Object.keys(answered).length + ' corretas' : VP_MEANING_ITEMS.length + ' situações'}
            </div>
          </div>
          ${itemsHtml}
          <div style="text-align:right;margin-top:8px">
            <button class="btn-reset" onclick="vpState.meaningAnswers={};renderVPMeaning()">Redefinir</button>
          </div>`;
      }

      function selectVPMeaning(qi, oi) {
        if (vpState.meaningAnswers[qi] !== undefined) return;
        vpState.meaningAnswers[qi] = oi;
        renderVPMeaning();
      }

