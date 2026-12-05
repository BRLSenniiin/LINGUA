      // ═══════════════════════════════════
      // SENTENCE MINING SYSTEM
      // ═══════════════════════════════════

      let smState = {
        view: 'deck', // deck | complete
        levelFilter: 'all',
        queue: [], // cartas na fila desta sessão
        currentIdx: 0,
        flipped: false,
        results: { again: 0, hard: 0, good: 0, easy: 0 },
      };

      // ═══════════════════════════════════
      // LEXICAL APPROACH SYSTEM
      // ═══════════════════════════════════

      let laState = {
        view: 'list', // list | chunk | madlibs
        chunk: null,
        selectedSlots: {}, // { slotIdx: optionValue }
        levelFilter: 'all',
        verbFilter: 'all',
        madlibAnswers: {},
      };

      function renderLAMethod() {
        const m = METHODS.find((x) => x.id === 'la');
        const container = document.getElementById('method-content');

        container.innerHTML = `
          <div class="la-nav" id="la-nav">
            <button class="la-nav-btn active" id="la-btn-about"  onclick="switchLATab('about')">📖 Sobre</button>
            <button class="la-nav-btn"        id="la-btn-chunks" onclick="switchLATab('chunks')">🧩 Chunks</button>
            <button class="la-nav-btn"        id="la-btn-game"   onclick="switchLATab('madlibs')">🎮 Mad Libs</button>
          </div>
          <div id="la-tab-content"></div>
        `;

        renderLASobre(m);
      }

      function switchLATab(tab) {
        AudioEngine.stop();
        ['about', 'chunks', 'madlibs'].forEach((t) => {
          const btn = document.getElementById(`la-btn-${t}`);
          if (btn) btn.classList.toggle('active', t === tab);
        });

        if (tab === 'about') renderLASobre(METHODS.find((x) => x.id === 'la'));
        if (tab === 'chunks') renderLAChunkList();
        if (tab === 'madlibs') renderLAMadLibs();
      }

      // ── ABOUT ──
      function renderLASobre(m) {
        const c = m.content;
        const container = document.getElementById('la-tab-content');

        const rulesHtml = c.rules
          .map(
            (r) => `
          <div class="rule-item">
            <div class="rule-title">${r.title}</div>
            <div class="rule-body">${r.body}</div>
          </div>`
          )
          .join('');

        const logKey = 'method-log-la';
        const logVal = store.notes[logKey] || '';

        container.innerHTML = `
          <div class="method-body">
            <div class="method-main">
              <p class="method-intro">${c.intro}</p>
              <p class="method-concept">${c.concept}</p>
              <div class="method-section-title">The 4 principles</div>
              <div class="rules-list">${rulesHtml}</div>
              <div class="method-section-title">Meu Diário de Chunks</div>
              <div class="method-log-box">
                <div class="method-log-header">
                  <span class="method-log-title">Chunks que notei hoje</span>
                  <button class="btn-save-note" id="log-btn-la" onclick="saveMethodLog('la')">>Salvar</button>
                </div>
                <textarea class="notes-area" id="log-la"
                  placeholder="${c.log_placeholder}"
                  style="min-height:160px">${logVal}</textarea>
              </div>
            </div>
            <aside class="method-sidebar">
              <div class="method-info-box">
                <div class="method-info-header">Ficha do Método</div>
                <div class="method-info-row"><span class="method-info-key">Method</span><span class="method-info-val">${m.name}</span></div>
                <div class="method-info-row"><span class="method-info-key">Author</span><span class="method-info-val">${m.author}</span></div>
                <div class="method-info-row"><span class="method-info-key">Level</span><span class="method-info-val">${m.level}</span></div>
                <div class="method-info-row"><span class="method-info-key">Focus</span><span class="method-info-val">${m.tag}</span></div>
                <div class="method-info-row"><span class="method-info-key">Chunks</span><span class="method-info-val">${LA_CHUNKS.length} patterns</span></div>
              </div>
              <div class="method-info-box" style="border-top-color:var(--gold);padding:20px">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);line-height:1.7;margin-bottom:10px">"${m.summary}"</div>
                <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);text-transform:uppercase;font-family:'Barlow Condensed',sans-serif">— Michael Lewis</div>
              </div>
              <button class="btn-scene-nav primary" onclick="switchLATab('chunks')"
                style="width:100%;text-align:center;background:var(--gold2);color:#fff;border-color:var(--gold2);margin-top:12px">
                🧩 Explorar Chunks →
              </button>
            </aside>
          </div>`;

        setTimeout(() => {
          const ta = document.getElementById('log-la');
          if (ta)
            ta.addEventListener('input', () => {
              store.notes['method-log-la'] = ta.value;
              saveStore(store);
            });
        }, 100);
      }

      // ── CHUNK LIST ──
      function renderLAChunkList() {
        const container = document.getElementById('la-tab-content');

        const verbs = ['all', ...new Set(LA_CHUNKS.map((c) => c.focus_verb))];

        let filtered = LA_CHUNKS;
        if (laState.levelFilter !== 'all') filtered = filtered.filter((c) => c.level === laState.levelFilter);
        if (laState.verbFilter !== 'all') filtered = filtered.filter((c) => c.focus_verb === laState.verbFilter);

        const verbFilterHtml = verbs
          .map(
            (v) => `
          <button class="slvl-btn ${laState.verbFilter === v ? 'active' : ''}"
            style="${laState.verbFilter === v ? 'background:rgba(196,146,42,0.12);border-color:var(--gold);color:var(--gold2)' : ''}"
            onclick="setLAVerbFilter('${v}')">
            ${v === 'all' ? 'Todas' : v}
          </button>`
          )
          .join('');

        container.innerHTML = `
          <div style="display:flex;gap:10px;align-items:flex-start;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap">
            <div>
              <div class="sec-title" style="font-size:18px">Chunk Patterns</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">${filtered.length} patterns · sorted by frequency</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end">
              <div class="histórias-level-filter">
                ${['all', 'a1', 'a2', 'b1']
                  .map(
                    (l) => `
                  <button class="slvl-btn ${laState.levelFilter === l ? 'active' : ''}"
                    style="${laState.levelFilter === l ? 'background:rgba(196,146,42,0.12);border-color:var(--gold);color:var(--gold2)' : ''}"
                    onclick="setLALevelFilter('${l}')">
                    ${l === 'all' ? 'Todas' : l.toUpperCase()}
                  </button>`
                  )
                  .join('')}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${verbFilterHtml}</div>
            </div>
          </div>
          <div class="chunks-grid" id="chunks-grid"></div>
        `;

        const grid = document.getElementById('chunks-grid');
        const sorted = [...filtered].sort((a, b) => b.frequency - a.frequency);

        sorted.forEach((chunk) => {
          const done = store.done['la-' + chunk.id];
          const card = document.createElement('div');
          card.className = 'chunk-card';

          // formata o anchor com slot em itálico
          const anchorHtml = chunk.anchor.replace(/___/g, '<span class="chunk-slot">___</span>');

          // frequência dots
          const freqDots = Array.from({ length: 5 }, (_, i) => `<div class="chunk-freq-dot ${i < chunk.frequency ? 'active' : ''}"></div>`).join('');

          card.innerHTML = `
            <div class="chunk-card-stripe" style="background:${chunk.color}"></div>
            <div class="chunk-card-body">
              <div class="chunk-meta">
                <span class="chunk-verb-badge" style="color:${chunk.color};border-color:${chunk.color}44;background:${chunk.color}12">
                  ${chunk.focus_verb}
                </span>
                <span class="história-level-badge" style="background:${['a1', 'a2'].includes(chunk.level) ? '#2d6a4f' : '#1d6fa4'}">${chunk.level.toUpperCase()}</span>
                <div class="chunk-freq">${freqDots}</div>
              </div>
              <div class="chunk-anchor">${anchorHtml}</div>
              <div class="chunk-examples-preview">${chunk.examples.slice(0, 2).join('<br>')}</div>
            </div>
            ${done ? '<div class="chunk-done-badge">✓ Studied</div>' : ''}
          `;
          card.onclick = () => openLAChunk(chunk.id);
          grid.appendChild(card);
        });
      }

      function setLALevelFilter(l) {
        laState.levelFilter = l;
        renderLAChunkList();
      }
      function setLAVerbFilter(v) {
        laState.verbFilter = v;
        renderLAChunkList();
      }

      // ── CHUNK DETAIL ──
      function openLAChunk(chunkId) {
        const chunk = LA_CHUNKS.find((c) => c.id === chunkId);
        if (!chunk) return;
        laState.chunk = chunk;
        laState.selectedSlots = {};
        laState.view = 'chunk';

        const container = document.getElementById('la-tab-content');

        const anchorDisplay = chunk.anchor.replace(/___/g, '<span class="slot-marker">___</span>');

        const freqDots = Array.from({ length: 5 }, (_, i) => `<div class="chunk-freq-dot ${i < chunk.frequency ? 'active' : ''}" style="width:7px;height:7px"></div>`).join('');

        // native examples
        const examplesHtml = chunk.examples
          .map(
            (ex, i) => `
          <div class="native-example-item" onclick="playLAExample('${ex.replace(/'/g, "\\'")}', ${i})">
            <div class="native-example-text">${ex}</div>
            <button class="example-play-btn" id="la-ex-btn-${i}">▶</button>
          </div>`
          )
          .join('');

        // slot explorer
        const slotsHtml = chunk.slots
          .map((s, si) => {
            const opts = s.options
              .map(
                (o) => `
            <button class="slot-option" onclick="selectLASlot(${si},'${o.replace(/'/g, "\\'")}')">
              ${o}
            </button>`
              )
              .join('');
            return `
            <div class="slot-group">
              <div class="slot-group-label">${s.label}</div>
              <div class="slot-options" id="slot-opts-${si}">${opts}</div>
            </div>`;
          })
          .join('');

        container.innerHTML = `
          <div class="chunk-detail">
            <button class="btn-scene-nav" onclick="renderLAChunkList()" style="margin-bottom:20px">← Todos os chunks</button>

            <div class="chunk-detail-header" data-anchor="${chunk.anchor}">
              <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap">
                <span class="chunk-verb-badge" style="color:${chunk.color};border-color:${chunk.color}55;background:${chunk.color}15">${chunk.focus_verb}</span>
                <span class="história-level-badge" style="background:${['a1', 'a2'].includes(chunk.level) ? '#2d6a4f' : '#1d6fa4'}">${chunk.level.toUpperCase()}</span>
                <div class="chunk-freq">${freqDots}</div>
              </div>
              <div class="chunk-detail-anchor">${anchorDisplay}</div>
            </div>

            <div class="chunk-explanation">
              <div class="chunk-explanation-label">💡 Explicação (PT-BR)</div>
              ${chunk.explanation_pt}
            </div>

            <div class="native-examples">
              <div class="native-examples-header">Native examples — tap to hear</div>
              ${examplesHtml}
            </div>

            <div class="slot-explorer">
              <div class="slot-explorer-header">🎛 Slot Explorer — build your own sentences</div>
              <div class="slot-explorer-body">
                <div class="slot-display" id="la-slot-display">
                  ${chunk.anchor.replace(/___/g, '<span class="slot-fill">___</span>')}
                </div>
                <div class="slot-groups">${slotsHtml}</div>
                <div style="display:flex;gap:8px;margin-top:16px">
                  <button class="btn-check" style="background:var(--gold2);border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                    onclick="playLABuilt()">▶ Ouvir minha frase</button>
                  <button class="btn-reset" onclick="clearLASlots()">Clear</button>
                </div>
              </div>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:40px">
              <button class="btn-scene-nav primary" style="background:var(--red);color:#fff;border-color:var(--red)"
                onclick="switchLATab('madlibs')">🎮 Practice with Mad Libs →</button>
              <button class="btn-scene-nav" onclick="markLAChunkDone('${chunk.id}')">✓ Mark as studied</button>
            </div>
          </div>`;

        scrollToCIContent();
      }

      function selectLASlot(slotIdx, value) {
        const chunk = laState.chunk;
        if (!chunk) return;

        laState.selectedSlots[slotIdx] = value;

        // atualiza visual dos botões
        const optsEl = document.getElementById(`slot-opts-${slotIdx}`);
        if (optsEl) {
          optsEl.querySelectorAll('.slot-option').forEach((btn) => {
            btn.classList.toggle('selected', btn.textContent.trim() === value);
          });
        }

        // atualiza display
        updateLASlotDisplay();
      }

      function updateLASlotDisplay() {
        const chunk = laState.chunk;
        if (!chunk) return;
        const display = document.getElementById('la-slot-display');
        if (!display) return;

        // pega o primeiro slot selecionado (estrutura simples com um slot)
        const firstSelected = Object.values(laState.selectedSlots)[0];

        const html = firstSelected ? chunk.anchor.replace(/___/, `<span class="slot-fill">${firstSelected}</span>`) : chunk.anchor.replace(/___/g, '<span class="slot-fill">___</span>');

        display.innerHTML = html;
      }

      function clearLASlots() {
        laState.selectedSlots = {};
        document.querySelectorAll('.slot-option').forEach((b) => b.classList.remove('selected'));
        updateLASlotDisplay();
      }

      function playLAExample(text, idx) {
        AudioEngine.stop();
        const btn = document.getElementById(`la-ex-btn-${idx}`);
        if (btn) btn.textContent = '■';
        AudioEngine.speak(text, () => {
          if (btn) btn.textContent = '▶';
        });
      }

      function playLABuilt() {
        const chunk = laState.chunk;
        if (!chunk) return;
        const fill = Object.values(laState.selectedSlots)[0];
        const text = fill ? chunk.anchor.replace(/___/, fill) : chunk.anchor.replace(/___/g, 'something');
        AudioEngine.stop();
        AudioEngine.speak(text, () => {});
      }

      function markLAChunkDone(id) {
        store.done['la-' + id] = true;
        saveStore(store);
        const btn = document.querySelector(`[onclick="markLAChunkDone('${id}')"]`);
        if (btn) {
          btn.textContent = '✓ Studied!';
          btn.style.borderColor = '#2d6a4f';
          btn.style.color = '#2d6a4f';
        }
      }

      // ── MAD LIBS MINIGAME ──
      function renderLAMadLibs() {
        const container = document.getElementById('la-tab-content');

        // coleta todos os madlibs de todos os chunks filtrados por nível
        const filtered = laState.levelFilter === 'all' ? LA_CHUNKS : LA_CHUNKS.filter((c) => c.level === laState.levelFilter);

        const allMadlibs = filtered.flatMap((chunk) => chunk.madlibs.map((ml) => ({ ...ml, chunk, chunkId: chunk.id })));

        if (!allMadlibs.length) {
          container.innerHTML = `<div style="color:var(--ink4);text-align:center;padding:60px;font-style:italic">No exercises at this level.</div>`;
          return;
        }

        const answeredCount = Object.keys(laState.madlibAnswers).filter((k) => laState.madlibAnswers[k]).length;

        const itemsHtml = allMadlibs
          .map((ml, i) => {
            const key = `${ml.chunkId}-${i}`;
            const userAns = laState.madlibAnswers[key] || '';
            const hasText = !!userAns.trim();

            // split do template em partes
            const [before, after] = ml.template.split('___');

            return `
            <div class="madlib-item" id="madlib-${i}">
              <div class="madlib-prompt">
                ${before}<span class="madlib-blank" id="ml-blank-${i}">${userAns || '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'}</span>${after || ''}
              </div>
              <div style="font-size:10px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px">
                ${ml.chunk.focus_verb} · ${ml.chunk.level.toUpperCase()}
              </div>
              <div class="madlib-input-wrap">
                <input class="madlib-input ${hasText ? 'has-text' : ''}"
                  id="ml-input-${i}"
                  type="text"
                  placeholder="Complete a frase..."
                  value="${userAns}"
                  oninput="updateMadlibBlank(${i}, '${key}', this.value)"
                  onkeydown="if(event.key==='Enter') playMadlib(${i})">
                <button class="madlib-audio-btn" onclick="playMadlib(${i})">▶</button>
              </div>
              <div class="madlib-feedback" id="ml-fb-${i}">
                💡 ${ml.chunk.explanation_pt.slice(0, 120)}...
              </div>
            </div>`;
          })
          .join('');

        container.innerHTML = `
          <div class="madlibs-wrap">
            <div class="madlibs-header">
              <span class="madlibs-title">🎮 Mad Libs — Structural Variation</span>
              <span class="madlibs-score">${answeredCount} / ${allMadlibs.length} filled</span>
            </div>
            <div style="background:var(--bg2);border-bottom:1px solid var(--border);padding:10px 20px;font-size:12px;color:var(--ink3);line-height:1.7">
              Complete cada frase com qualquer palavra ou expressão que faça sentido. Não há resposta única certa — o objetivo é <strong>variar o slot</strong> e ouvir como soa. Clique em ▶ para ouvir sua frase.
            </div>
            <div style="padding:8px 20px;border-bottom:1px solid var(--border);display:flex;gap:6px">
              ${['all', 'a1', 'a2', 'b1']
                .map(
                  (l) => `
                <button class="slvl-btn ${laState.levelFilter === l ? 'active' : ''}"
                  style="${laState.levelFilter === l ? 'background:rgba(196,146,42,0.12);border-color:var(--gold);color:var(--gold2)' : ''}"
                  onclick="setLALevelFilter('${l}');renderLAMadLibs()">
                  ${l === 'all' ? 'Todas' : l.toUpperCase()}
                </button>`
                )
                .join('')}
            </div>
            <div class="madlibs-body">${itemsHtml}</div>
            <div class="madlibs-footer">
              <button class="btn-reset" onclick="clearTodasMadlibs()">Clear all</button>
              <button class="btn-check" style="background:var(--gold2);border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                onclick="playTodasMadlibs()">▶ Read all aloud</button>
            </div>
          </div>`;
      }

      function updateMadlibBlank(idx, key, value) {
        laState.madlibAnswers[key] = value;
        const blank = document.getElementById(`ml-blank-${idx}`);
        const input = document.getElementById(`ml-input-${idx}`);
        if (blank) blank.textContent = value || '            ';
        if (input) input.classList.toggle('has-text', !!value.trim());

        // mostra dica PT-BR após digitar
        const fb = document.getElementById(`ml-fb-${idx}`);
        if (fb && value.trim().length > 2) fb.classList.add('show');
      }

      function playMadlib(idx) {
        const input = document.getElementById(`ml-input-${idx}`);
        if (!input) return;

        // pega o template do madlib correspondente
        const filtered = laState.levelFilter === 'all' ? LA_CHUNKS : LA_CHUNKS.filter((c) => c.level === laState.levelFilter);
        const allMadlibs = filtered.flatMap((chunk) => chunk.madlibs.map((ml) => ({ ...ml, chunk })));
        const ml = allMadlibs[idx];
        if (!ml) return;

        const userVal = input.value.trim() || 'something';
        const sentence = ml.template.replace('___', userVal);
        AudioEngine.stop();
        AudioEngine.speak(sentence, () => {});
      }

      async function playTodasMadlibs() {
        const filtered = laState.levelFilter === 'all' ? LA_CHUNKS : LA_CHUNKS.filter((c) => c.level === laState.levelFilter);
        const allMadlibs = filtered.flatMap((chunk) => chunk.madlibs.map((ml) => ({ ...ml, chunk, chunkId: chunk.id })));

        // lê um por um com pausa entre eles
        for (let i = 0; i < allMadlibs.length; i++) {
          const ml = allMadlibs[i];
          const key = `${ml.chunkId}-${i}`;
          const userVal = laState.madlibAnswers[key]?.trim() || 'something';
          const text = ml.template.replace('___', userVal);

          await new Promise((resolve) => {
            AudioEngine.speak(text, () => setTimeout(resolve, 400));
          });
        }
      }

      function clearTodasMadlibs() {
        laState.madlibAnswers = {};
        renderLAMadLibs();
      }

      function renderSMMethod() {
        const container = document.getElementById('method-content');
        const m = METHODS.find((x) => x.id === 'sm');

        container.innerHTML = `
          <div class="sm-nav" id="sm-nav">
            <button class="sm-nav-btn active" id="sm-btn-about"   onclick="switchSMTab('about')">📖 Sobre o Método</button>
            <button class="sm-nav-btn"        id="sm-btn-deck"    onclick="switchSMTab('deck')">⛏️ Practice</button>
            <button class="sm-nav-btn"        id="sm-btn-games"   onclick="switchSMTab('games')">🎮 Minigames</button>
          </div>
          <div id="sm-tab-content"></div>
        `;

        renderSMSobre(m);
      }

      function switchSMTab(tab) {
        AudioEngine.stop();
        document.getElementById('sm-btn-about').classList.toggle('active', tab === 'about');
        document.getElementById('sm-btn-deck').classList.toggle('active', tab === 'deck');
        const gBtn = document.getElementById('sm-btn-games');
        if (gBtn) gBtn.classList.toggle('active', tab === 'games');

        if (tab === 'about') {
          renderSMSobre(METHODS.find((x) => x.id === 'sm'));
        } else if (tab === 'games') {
          renderSMGamesHub();
        } else {
          smState.view = 'deck';
          startSMSession();
        }
      }

      // ── ABOUT ──
      function renderSMSobre(m) {
        const c = m.content;
        const container = document.getElementById('sm-tab-content');

        const rulesHtml = c.rules?.length
          ? `
          <div class="method-section-title">The 4 principles</div>
          <div class="rules-list">
            ${c.rules
              .map(
                (r) => `
              <div class="rule-item">
                <div class="rule-title">${r.title}</div>
                <div class="rule-body">${r.body}</div>
              </div>`
              )
              .join('')}
          </div>`
          : '';

        const logKey = 'method-log-sm';
        const logVal = store.notes[logKey] || '';

        container.innerHTML = `
          <div class="method-body">
            <div class="method-main">
              <p class="method-intro">${c.intro}</p>
              <p class="method-concept">${c.concept}</p>
              ${rulesHtml}
              <div class="method-section-title">Meu Diário de Mineração</div>
              <div class="method-log-box">
                <div class="method-log-header">
                  <span class="method-log-title">Frases que encontrei hoje</span>
                  <button class="btn-save-note" id="log-btn-sm" onclick="saveMethodLog('sm')">>Salvar</button>
                </div>
                <textarea class="notes-area" id="log-sm"
                  placeholder="${c.log_placeholder}"
                  style="min-height:160px">${logVal}</textarea>
              </div>
            </div>
            <aside class="method-sidebar">
              <div class="method-info-box">
                <div class="method-info-header">Ficha do Método</div>
                <div class="method-info-row"><span class="method-info-key">Method</span><span class="method-info-val">${m.name}</span></div>
                <div class="method-info-row"><span class="method-info-key">Author</span><span class="method-info-val">${m.author}</span></div>
                <div class="method-info-row"><span class="method-info-key">Level</span><span class="method-info-val">${m.level}</span></div>
                <div class="method-info-row"><span class="method-info-key">Approach</span><span class="method-info-val">${m.tag}</span></div>
                <div class="method-info-row"><span class="method-info-key">Cards</span><span class="method-info-val">${SM_SENTENCES.length} available</span></div>
              </div>
              <div class="method-info-box" style="border-top-color:var(--gold);padding:20px">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);line-height:1.7;margin-bottom:10px">"${m.summary}"</div>
                <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);text-transform:uppercase;font-family:'Barlow Condensed',sans-serif">— Sentence Mining</div>
              </div>
              <div style="margin-top:12px">
                <button class="btn-scene-nav primary" onclick="switchSMTab('deck')" style="width:100%;text-align:center;background:#7b3fa0;color:#fff;border-color:#7b3fa0">
                  ⛏️ Iniciar Prática →
                </button>
              </div>
            </aside>
          </div>`;

        setTimeout(() => {
          const ta = document.getElementById('log-sm');
          if (ta)
            ta.addEventListener('input', () => {
              store.notes['method-log-sm'] = ta.value;
              saveStore(store);
            });
        }, 100);
      }

      // ── DECK SESSION ──
      function startSMSession() {
        const filtered = smState.levelFilter === 'all' ? SM_SENTENCES : SM_SENTENCES.filter((s) => s.level === smState.levelFilter);

        // prioriza cartas marcadas como "again" ou "hard" primeiro
        const smResults = store.smResults || {};
        const again = filtered.filter((s) => smResults[s.id] === 'again');
        const hard = filtered.filter((s) => smResults[s.id] === 'hard');
        const rest = filtered.filter((s) => !['again', 'hard'].includes(smResults[s.id]));

        smState.queue = [...again, ...hard, ...rest];
        smState.currentIdx = 0;
        smState.flipped = false;
        smState.results = { again: 0, hard: 0, good: 0, easy: 0 };
        smState.view = 'deck';

        renderSMDeck();
      }

      function renderSMDeck() {
        const container = document.getElementById('sm-tab-content');
        const queue = smState.queue;
        const idx = smState.currentIdx;
        const total = queue.length;

        if (total === 0) {
          container.innerHTML = `
            <div class="sm-deck-wrap">
              <div style="color:var(--ink4);font-style:italic;text-align:center;padding:60px 20px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px">
                Nenhuma frase neste nível ainda.<br>
                <small style="font-family:'Barlow',sans-serif;font-size:13px;margin-top:8px;display:block">Selecione um nível diferente ou adicione frases ao SM_SENTENCES.</small>
              </div>
            </div>`;
          return;
        }

        if (idx >= total) {
          renderSMComplete();
          return;
        }

        const card = queue[idx];
        const pct = Math.round((idx / total) * 100);

        // highlight da palavra foco na frase
        function highlightFocus(sentence, focus) {
          const safe = focus.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return sentence.replace(new RegExp(`(${safe})`, 'gi'), `<span class="sm-focus">$1</span>`);
        }

        const typeLabels = {
          vocabulary: 'Vocabulary',
          structure: 'Gramática Structure',
          expression: 'Expression',
          phrasal: 'Phrasal Verb',
        };

        container.innerHTML = `
          <div class="sm-deck-wrap">

            <!-- header filtros -->
            <div class="sm-deck-header">
              <div class="sm-level-filter">
                ${['all', 'a1', 'a2', 'b1']
                  .map(
                    (l) => `
                  <button class="slvl-btn ${smState.levelFilter === l ? 'active' : ''}"
                    style="${smState.levelFilter === l ? 'background:rgba(123,63,160,0.12);border-color:#7b3fa0;color:#7b3fa0' : ''}"
                    onclick="setSMFilter('${l}')">
                    ${l === 'all' ? 'Todas' : l.toUpperCase()}
                  </button>`
                  )
                  .join('')}
              </div>
              <div class="sm-counter">${idx + 1} / ${total}</div>
            </div>

            <!-- progress bar -->
            <div class="sm-progress-bar">
              <div class="sm-progress-fill" style="transform:scaleX(${pct / 100})"></div>
            </div>

            <!-- card flip -->
            <div class="sm-card-container ${smState.flipped ? 'flipped' : ''}"
                 id="sm-card"
                 onclick="flipSMCard()">
              <div class="sm-card-inner">

                <!-- frente -->
                <div class="sm-card-front">
                  <div class="sm-card-front-header">
                    <span class="sm-source-badge">📍 ${card.source}</span>
                    <span class="sm-level-badge">${card.level.toUpperCase()}</span>
                  </div>
                  <div class="sm-card-front-body">
                    <span class="sm-type-badge">${typeLabels[card.focus_type] || card.focus_type}</span>
                    <div class="sm-sentence">${highlightFocus(card.sentence, card.focus_word)}</div>
                    <button class="sm-audio-btn" id="sm-audio-btn" onclick="event.stopPropagation();playSMAudio()">
                      ▶ Listen
                    </button>
                    <span id="sm-audio-clock" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;color:var(--ink4);margin-left:8px;vertical-align:middle"></span>
                  </div>
                  <div class="sm-card-front-footer">Tap to see explanation</div>
                </div>

                <!-- verso -->
                <div class="sm-card-back">
                  <div class="sm-card-back-header">
                    <span class="sm-card-back-label">⛏️ Explicação</span>
                    <span class="sm-source-badge" style="color:rgba(255,255,255,0.5)">${card.source}</span>
                  </div>
                  <div class="sm-card-back-body">
                    <div class="sm-sentence-replay">${highlightFocus(card.sentence, card.focus_word)}</div>
                    <div class="sm-context-box">
                      <div class="sm-context-label">Contexto (PT-BR)</div>
                      ${card.context}
                    </div>
                    <div class="sm-explanation-box">
                      <div class="sm-explanation-label">Explicação (PT-BR)</div>
                      ${card.explanation}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <!-- botões dificuldade — só aparecem depois de virar -->
            <div class="sm-difficulty-btns" id="sm-diff-btns" style="${smState.flipped ? '' : 'visibility:hidden'}">
              <button class="sm-diff-btn sm-diff-again" onclick="rateSMCard('again')" ${!smState.flipped ? 'disabled' : ''}>
                De novo
                <span>Ver novamente</span>
              </button>
              <button class="sm-diff-btn sm-diff-hard" onclick="rateSMCard('hard')" ${!smState.flipped ? 'disabled' : ''}>
                Difícil
                <span>Ainda travado</span>
              </button>
              <button class="sm-diff-btn sm-diff-good" onclick="rateSMCard('good')" ${!smState.flipped ? 'disabled' : ''}>
                Entendi
                <span>Compreendido</span>
              </button>
              <button class="sm-diff-btn sm-diff-easy" onclick="rateSMCard('easy')" ${!smState.flipped ? 'disabled' : ''}>
                Fácil
                <span>Muito fácil</span>
              </button>
            </div>

            <div style="font-size:11px;color:var(--ink4);text-align:center;margin-top:14px">
              ${smState.flipped ? 'Como você avaliaria sua compreensão desta frase?' : 'Leia a frase. Você entendeu naturalmente a palavra destacada?'}
            </div>
          </div>`;
      }

      function flipSMCard() {
        smState.flipped = !smState.flipped;
        if (smState.flipped) AudioEngine.stop();
        renderSMDeck();
      }

      function playSMAudio() {
        const card = smState.queue[smState.currentIdx];
        const btn = document.getElementById('sm-audio-btn');
        if (!btn) return;

        if (AudioEngine.isPlaying) {
          AudioEngine.stop();
          acStopElapsed('sm-audio-clock', true);
          btn.textContent = '▶ Listen';
          btn.classList.remove('playing');
          return;
        }

        btn.textContent = '■ Stop';
        btn.classList.add('playing');
        acStartElapsed('sm-audio-clock');
        AudioEngine.speak(card.audio_text, () => {
          acStopElapsed('sm-audio-clock', true);
          if (btn) {
            btn.textContent = '▶ Listen';
            btn.classList.remove('playing');
          }
        });
      }

      function rateSMCard(rating) {
        const card = smState.queue[smState.currentIdx];

        // salva resultado no store
        if (!store.smResults) store.smResults = {};
        store.smResults[card.id] = rating;
        saveStore(store);

        smState.results[rating]++;
        smState.flipped = false;
        smState.currentIdx++;
        AudioEngine.stop();

        renderSMDeck();
        scrollToCIContent();
      }

      function setSMFilter(level) {
        smState.levelFilter = level;
        startSMSession();
      }

      // ── SESSION COMPLETE ──
      function renderSMComplete() {
        const container = document.getElementById('sm-tab-content');
        const r = smState.results;
        const total = r.again + r.hard + r.good + r.easy;
        const known = r.good + r.easy;
        const pct = total ? Math.round((known / total) * 100) : 0;

        const msg = pct >= 80 ? 'Sessão forte. As frases que você achou difíceis voltarão primeiro na próxima vez.' : pct >= 50 ? 'Bom trabalho. A repetição vai fazer o resto — as difíceis ficam mais fáceis com o tempo.' : 'Tudo bem. São frases novas. Quanto mais você as encontrar em contexto, mais vão se fixar.';

        const ptMsg =
          pct < 60
            ? `<div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid #1d6fa4;padding:12px 18px;margin-bottom:20px;font-size:13px;color:var(--ink2);line-height:1.7">
              💡 <strong>Dica:</strong> Nas frases que você marcou "Again" ou "Hard", tente encontrá-las novamente em conteúdo real — séries, podcasts. O contexto natural ajuda muito mais que a revisão isolada.
             </div>`
            : '';

        container.innerHTML = `
          <div class="sm-deck-wrap">
            ${ptMsg}
            <div class="sm-session-complete">
              <div class="sm-session-num">${pct}%</div>
              <div class="sm-session-label">entendidas</div>
              <div class="sm-session-msg">${msg}</div>

              <!-- breakdown -->
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:8px;margin-bottom:24px">
                ${[
                  { label: 'Again', val: r.again, color: 'var(--red)' },
                  { label: 'Hard', val: r.hard, color: '#c4922a' },
                  { label: 'Good', val: r.good, color: '#1d6fa4' },
                  { label: 'Easy', val: r.easy, color: '#2d6a4f' },
                ]
                  .map(
                    (x) => `
                  <div style="background:var(--bg2);border:1px solid var(--border);padding:12px 8px;text-align:center">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:900;color:${x.color};line-height:1">${x.val}</div>
                    <div style="font-size:9px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);text-transform:uppercase;font-family:'Barlow Condensed',sans-serif;margin-top:3px">${x.label}</div>
                  </div>`
                  )
                  .join('')}
              </div>

              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                <button class="btn-scene-nav" onclick="startSMSession()">Praticar novamente</button>
                <button class="btn-scene-nav primary" style="background:#7b3fa0;color:#fff;border-color:#7b3fa0"
                  onclick="switchSMTab('about')">← Back</button>
              </div>
            </div>
          </div>`;

        scrollToCIContent();
      }

      function showSkill(skillId) {
        const skill = SKILLS.find((s) => s.id === skillId);
        state.skill = skillId;
        state.skillLevel = store.level;

        document.querySelectorAll('.nav-skill').forEach((b) => b.classList.toggle('active', b.dataset.skill === skillId));

        // header
        document.getElementById('skill-panel-header').dataset.skill = skill.name.toUpperCase();
        document.getElementById('skill-panel-icon').textContent = skill.icon;
        document.getElementById('skill-panel-title').textContent = skill.name;
        document.getElementById('skill-panel-desc').textContent = skill.desc;

        // tabs de nível
        const tabs = document.getElementById('skill-level-tabs');
        tabs.innerHTML = '';
        LEVELS.forEach((l) => {
          const count = LESSONS.filter((x) => x.skill === skillId && x.level === l.id).length;
          const btn = document.createElement('button');
          btn.className = 'level-tab' + (l.id === state.skillLevel ? ' active' : '');
          btn.innerHTML = `<span class="level-badge" style="background:${l.color}20;color:${l.color};border:1px solid ${l.color}44">${l.label}</span>${l.name} <span style="color:var(--ink4);font-size:10px">(${count})</span>`;
          btn.onclick = () => {
            document.querySelectorAll('.level-tab').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            state.skillLevel = l.id;
            renderSkillLessons(skillId, l.id);
          };
          tabs.appendChild(btn);
        });

        renderSkillLessons(skillId, state.skillLevel);
        showView('skill');
      }

      function renderSkillLessons(skillId, levelId) {
        const items = LESSONS.filter((l) => l.skill === skillId && l.level === levelId);
        const grid = document.getElementById('skill-lessons-grid');
        grid.innerHTML = '';

        if (!items.length) {
          grid.innerHTML = '<div style="color:var(--ink4);font-style:italic;grid-column:1/-1;padding:20px 0">Nenhuma lição aqui ainda.</div>';
          return;
        }
        items.forEach((lesson) => renderLessonCard(lesson, grid));
      }

