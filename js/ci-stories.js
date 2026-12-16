      // ═══════════════════════════════════
      // CI STORIES SYSTEM
      // ═══════════════════════════════════

      let ciState = {
        view: 'list',
        história: null,
        scene: 0,
        answers: {},
        levelFilter: 'all',
        listenMode: false,
      };

      // Audio engine — Web Speech API com arquitetura trocável
      const AudioEngine = {
        synth: window.speechSynthesis || null,
        utterance: null,
        isPlaying: false,

        speak(text, onEnd) {
          if (!this.synth) return;
          this.stop();
          this.utterance = new SpeechSynthesisUtterance(text);
          this.utterance.lang = 'en-US';
          this.utterance.rate = 0.88;
          this.utterance.pitch = 1;

          // escolhe a voz inglesa mais natural disponível no aparelho
          const enVoice = this.pickVoice();
          if (enVoice) this.utterance.voice = enVoice;

          this.utterance.onend = () => {
            this.isPlaying = false;
            if (onEnd) onEnd();
          };
          this.isPlaying = true;
          this.synth.speak(this.utterance);
        },

        // Pontua as vozes em inglês do aparelho: prefere neurais/naturais
        // (Edge "Natural/Online", Google US English, Apple Samantha/Ava...),
        // en-US antes de outros sotaques, e evita vozes de novidade/robóticas.
        pickVoice() {
          if (!this.synth) return null;
          const voices = (this.synth.getVoices() || []).filter((v) => /^en(-|_|$)/i.test(v.lang));
          if (!voices.length) return null;
          const score = (v) => {
            const n = v.name || '';
            let sc = 0;
            if (/^en[-_]US$/i.test(v.lang)) sc += 30;
            else if (/^en[-_](GB|AU|CA)$/i.test(v.lang)) sc += 10;
            if (/natural|neural|online/i.test(n)) sc += 60;
            if (/google us english/i.test(n)) sc += 45;
            if (/\b(samantha|ava|allison|evan|nathan|zoe|jenny|aria|guy|ana|emma|andrew|brian)\b/i.test(n)) sc += 35;
            if (/premium|enhanced/i.test(n)) sc += 25;
            if (v.localService) sc += 5;
            if (/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i.test(n)) sc -= 80;
            return sc;
          };
          return voices.slice().sort((x, y) => score(y) - score(x))[0];
        },

        stop() {
          if (this.synth) this.synth.cancel();
          this.isPlaying = false;
        },

        // ponto de extensão — trocar por ElevenLabs, Google TTS, etc.
        // basta sobrescrever AudioEngine.speak(text, onEnd) externamente
      };

      // ── Relógio genérico de áudio (usado por todo player clicável do site) ──
      // acFormatTime: segundos → "m:ss".
      // acStartElapsed/acStopElapsed: cronômetro aproximado (contagem
      // crescente desde o clique) pra TTS, que não expõe duração real.
      // acBindRealAudio: liga um <audio> de arquivo real num elemento de
      // relógio, mostrando "atual / total" via timeupdate/loadedmetadata.
      function acFormatTime(totalSeconds) {
        if (!isFinite(totalSeconds) || totalSeconds < 0) totalSeconds = 0;
        const m = Math.floor(totalSeconds / 60);
        const s = Math.floor(totalSeconds % 60);
        return m + ':' + String(s).padStart(2, '0');
      }
      const acElapsedTimers = {};
      function acStartElapsed(clockId) {
        acStopElapsed(clockId, true);
        const startedAt = Date.now();
        acElapsedTimers[clockId] = setInterval(() => {
          const el = document.getElementById(clockId);
          if (!el) return;
          el.textContent = '~' + acFormatTime((Date.now() - startedAt) / 1000);
        }, 250);
      }
      function acStopElapsed(clockId, reset) {
        if (acElapsedTimers[clockId]) {
          clearInterval(acElapsedTimers[clockId]);
          delete acElapsedTimers[clockId];
        }
        if (reset) {
          const el = document.getElementById(clockId);
          if (el) el.textContent = '0:00';
        }
      }
      function acBindRealAudio(clockId, audioEl) {
        const el = document.getElementById(clockId);
        if (!el || !audioEl) return;
        const update = () => {
          const dur = isFinite(audioEl.duration) ? audioEl.duration : 0;
          el.textContent = acFormatTime(audioEl.currentTime) + ' / ' + acFormatTime(dur);
        };
        audioEl.addEventListener('timeupdate', update);
        audioEl.addEventListener('loadedmetadata', update);
        update();
      }

      function showCIStories() {
        ciState.view = 'list';
        ciState.história = null;
        ciState.scene = 0;
        ciState.answers = {};
        ciState.listenMode = false;
        AudioEngine.stop();
        renderCIStories();
      }

      function renderMethod(methodId) {
        if (methodId === 'ci') {
          const m = METHODS.find((x) => x.id === 'ci');
          if (!m) return;
          const container = document.getElementById('method-content');
          container.innerHTML = `
            <div class="ci-nav" id="ci-nav">
              <button class="ci-nav-btn active" id="ci-btn-about"   onclick="switchCITab('about')">📖 Sobre o Método</button>
              <button class="ci-nav-btn"        id="ci-btn-games"   onclick="switchCITab('games')">🎮 Minigames</button>
            </div>
            <div id="ci-tab-content"></div>
          `;
          renderCISobre(m);
          return;
        }
        if (methodId === 'sm') {
          renderSMMethod();
          return;
        }
        if (methodId === 'la') {
          renderLAMethod();
          return;
        }
        if (methodId === 'vp') {
          renderVPMethod();
          return;
        }
        if (methodId === 'cf') {
          renderCFMethod();
          return;
        }
        if (methodId === 'srs') {
          renderSRSMethod();
          return;
        }
        if (methodId === 'ls') {
          renderLSMethod();
          return;
        }
        if (methodId === 'op') {
          renderOPMethod();
          return;
        }
        _renderMethodGeneric(methodId);
      }

      function switchCITab(tab) {
        AudioEngine.stop();
        if (tab !== 'games' && typeof mmjSair === 'function') mmjSair();
        document.getElementById('ci-btn-about').classList.toggle('active', tab === 'about');
        const gBtn = document.getElementById('ci-btn-games');
        if (gBtn) gBtn.classList.toggle('active', tab === 'games');

        if (tab === 'about') {
          const m = METHODS.find((x) => x.id === 'ci');
          renderCISobre(m);
        } else if (tab === 'games') {
          renderCIGamesHub();
        }
      }

      function renderCISobre(m) {
        const c = m.content;
        const container = document.getElementById('ci-tab-content');

        const formulaHtml = `
          <div class="formula-box">
            <div class="formula-label">${c.formula.label}</div>
            <div class="formula-items">
              ${c.formula.items
                .map(
                  (f) => `
                <div class="formula-item">
                  <div class="formula-symbol">${f.symbol}</div>
                  <div class="formula-desc">${f.desc}</div>
                </div>`
                )
                .join('')}
            </div>
          </div>`;

        const rulesHtml = `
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
          </div>`;

        const practiceHtml = `
          <div class="method-section-title">How to apply in practice</div>
          <div class="practice-grid">
            ${c.practice
              .map(
                (p) => `
              <div class="practice-card">
                <div class="practice-icon">${p.icon}</div>
                <div>
                  <div class="practice-level-badge">${p.level}</div>
                  <div class="practice-title">${p.title}</div>
                  <div class="practice-desc">${p.desc}</div>
                </div>
              </div>`
              )
              .join('')}
          </div>`;

        const mythsHtml = `
          <div class="method-section-title">Myths & truths</div>
          <div class="myth-list">
            ${c.myths
              .map(
                (x) => `
              <div class="myth-item">
                <div class="myth-wrong"><span style="font-size:14px;flex-shrink:0">✗</span> ${x.myth}</div>
                <div class="myth-right"><span style="font-size:14px;flex-shrink:0;color:#2d6a4f;margin-top:1px">✓</span> ${x.truth}</div>
              </div>`
              )
              .join('')}
          </div>`;

        const logKey = 'method-log-ci';
        const logVal = store.notes[logKey] || '';
        const logHtml = `
          <div class="method-section-title">Meu Diário de Estudo</div>
          <div class="method-log-box">
            <div class="method-log-header">
              <span class="method-log-title">O que estou consumindo agora</span>
              <button class="btn-save-note" id="log-btn-ci" onclick="saveMethodLog('ci')">>Salvar</button>
            </div>
            <textarea class="notes-area" id="log-ci"
              placeholder="${c.log_placeholder}"
              style="min-height:160px">${logVal}</textarea>
          </div>`;

        container.innerHTML = `
          <div class="method-body">
            <div class="method-main">
              <p class="method-intro">${c.intro}</p>
              <p class="method-concept">${c.concept}</p>
              ${formulaHtml}${rulesHtml}${practiceHtml}${mythsHtml}${logHtml}
            </div>
            <aside class="method-sidebar">
              <div class="method-info-box">
                <div class="method-info-header">Ficha do Método</div>
                <div class="method-info-row"><span class="method-info-key">Method</span><span class="method-info-val">${m.name}</span></div>
                <div class="method-info-row"><span class="method-info-key">Author</span><span class="method-info-val">${m.author}</span></div>
                <div class="method-info-row"><span class="method-info-key">Level</span><span class="method-info-val">${m.level}</span></div>
                <div class="method-info-row"><span class="method-info-key">Approach</span><span class="method-info-val">${m.tag}</span></div>
              </div>
              <div class="method-info-box" style="border-top-color:var(--gold);padding:20px">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);line-height:1.7;margin-bottom:10px">"${m.summary}"</div>
                <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);text-transform:uppercase;font-family:'Barlow Condensed',sans-serif">— ${m.author}</div>
              </div>
            </aside>
          </div>`;

        setTimeout(() => {
          const ta = document.getElementById('log-ci');
          if (ta)
            ta.addEventListener('input', () => {
              store.notes['method-log-ci'] = ta.value;
              saveStore(store);
            });
        }, 100);
      }

      // ── LISTA DE HISTÓRIAS ──
      function renderCIStories() {
        const container = document.getElementById('ci-tab-content');
        const filtered = ciState.levelFilter === 'all' ? CI_STORIES : CI_STORIES.filter((s) => s.level === ciState.levelFilter);

        const lvColors = { a1: '#2d6a4f', a2: '#52796f', b1: '#1d6fa4' };

        container.innerHTML = `
          <div class="histórias-header">
            <div>
              <div class="sec-title" style="font-size:18px">Stories</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">${filtered.length} ${filtered.length === 1 ? 'história' : 'histórias'} available</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <div class="histórias-level-filter">
                ${['all', 'a1', 'a2', 'b1']
                  .map(
                    (l) => `
                  <button class="slvl-btn ${ciState.levelFilter === l ? 'active' : ''}"
                    onclick="setCIFilter('${l}')">${l === 'all' ? 'Todas' : l.toUpperCase()}</button>
                `
                  )
                  .join('')}
              </div>
              <button class="btn-scene-nav" onclick="showWordBank()" style="font-size:11px">
                📚 Banco de Palavras (${Object.keys(store.wordBank).length})
              </button>
            </div>
          </div>
          <div class="histórias-grid">
            ${filtered
              .map((s) => {
                const done = store.done['ci-' + s.id];
                const color = lvColors[s.level] || '#8b1a1a';
                const typeIcon = s.type === 'comic' ? '🗂️' : s.type === 'dialogue' ? '💬' : '📖';
                return `
                <div class="história-card" onclick="openStory('${s.id}')">
                  <div class="história-card-img">
                    ${s.scenes[0]?.image ? `<img src="${s.scenes[0].image}" alt="${s.title}">` : `<div class="scene-image-placeholder" style="font-size:36px">📖</div>`}
                  </div>
                  <div class="história-card-body">
                    <div class="história-card-badges">
                      <span class="história-level-badge" style="background:${color}">${s.level.toUpperCase()}</span>
                      <span class="história-type-badge">${typeIcon} ${s.type}</span>
                    </div>
                    <div class="história-card-title">${s.title}</div>
                    <div class="história-vocab-preview">
                      ${s.vocab
                        .slice(0, 4)
                        .map((w) => `<span class="vocab-chip">${w}</span>`)
                        .join('')}
                      ${s.vocab.length > 4 ? `<span class="vocab-chip">+${s.vocab.length - 4}</span>` : ''}
                    </div>
                  </div>
                  ${done ? `<div class="história-card-done">✓ Done</div>` : ''}
                </div>`;
              })
              .join('')}
          </div>`;
      }

      function setCIFilter(level) {
        ciState.levelFilter = level;
        renderCIStories();
      }

      // ── STORY READER ──
      function openStory(históriaId) {
        const história = CI_STORIES.find((s) => s.id === históriaId);
        if (!história) return;
        ciState.história = história;
        ciState.scene = 0;
        ciState.answers = store.answers['ci-' + históriaId] || {};
        ciState.view = 'reader';
        ciState.listenMode = false;
        renderStoryReader();
        scrollToCIContent();
      }

      function renderStoryReader() {
        const história = ciState.história;
        const sceneIdx = ciState.scene;
        const scene = história.scenes[sceneIdx];
        const total = história.scenes.length;
        const lvColors = { a1: '#2d6a4f', a2: '#52796f', b1: '#1d6fa4' };
        const isLast = sceneIdx === total - 1;
        const isFirst = sceneIdx === 0;
        const isListen = ciState.listenMode;
        const container = document.getElementById('ci-tab-content');

        function highlightVocab(text) {
          let r = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          história.vocab.forEach((w) => {
            const re = new RegExp(`\\b(${w}s?|${w.charAt(0).toUpperCase() + w.slice(1)}s?)\\b`, 'g');
            r = r.replace(re, `<span class="new-word" title="${w}">$1</span>`);
          });
          return r;
        }

        const pipsHtml = história.scenes.map((_, i) => `<div class="scene-pip ${i < sceneIdx ? 'done' : i === sceneIdx ? 'active' : ''}"></div>`).join('');

        // word bank — palavras já encontradas
        if (!store.wordBank) store.wordBank = {};
        história.vocab.forEach((w) => {
          if (!store.wordBank[w]) store.wordBank[w] = [];
          if (!store.wordBank[w].includes(história.id)) store.wordBank[w].push(história.id);
        });
        saveStore(store);

        const totalWords = Object.keys(store.wordBank).length;

        container.innerHTML = `
          <div class="história-reader">
            <!-- header -->
            <div class="história-reader-header">
              <button class="btn-scene-nav" onclick="showCIStories()">← Todas as histórias</button>
              <div class="história-reader-title">${história.title}</div>
              <span class="história-level-badge" style="background:${lvColors[história.level] || '#8b1a1a'}">${história.level.toUpperCase()}</span>
            </div>

            <!-- modo de leitura/escuta -->
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:18px;flex-wrap:wrap">
              <button class="slvl-btn ${!isListen ? 'active' : ''}" onclick="setListenMode(false)">📖 Ler</button>
              <button class="slvl-btn ${isListen ? 'active' : ''}" onclick="setListenMode(true)">🎧 Só ouvir</button>
              <span style="font-size:11px;color:var(--ink4);margin-left:4px">
                ${isListen ? 'O texto está oculto — tente entender só pelo áudio e pela imagem.' : ''}
              </span>
              <div style="margin-left:auto;font-size:11px;color:var(--ink4)">📚 ${totalWords} palavras encontradas</div>
            </div>

            <!-- pips -->
            <div class="scene-progress">${pipsHtml}</div>

            <!-- vocab box -->
            <div class="história-vocab-box">
              <div class="história-vocab-title">Nova words in this história</div>
              <div class="história-vocab-list">
                ${história.vocab.map((w) => `<span class="história-vocab-word">${w}</span>`).join('')}
              </div>
            </div>

            <!-- cena -->
            <div class="scene-wrap" id="scene-wrap">
              <div class="scene-image-box">
                ${
                  scene.image
                    ? `<img src="${scene.image}" alt="${scene.image_desc}">`
                    : `<div class="scene-image-placeholder">
                      <span>🖼️</span>
                      <span>${scene.image_desc}</span>
                     </div>`
                }
              </div>
              <div class="scene-text-box" id="scene-text-box">
                ${
                  isListen
                    ? `<div style="text-align:center;padding:20px;color:var(--ink4);font-style:italic;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px">
                      🎧 Listen carefully...<br>
                      <button class="btn-scene-nav" style="margin-top:12px;font-size:11px" onclick="revealText()">Show text</button>
                     </div>`
                    : `<div class="scene-text">${highlightVocab(scene.text)}</div>`
                }
              </div>
            </div>

            <!-- hint PT-BR -->
            ${
              scene.hint
                ? `
              <div style="margin-bottom:16px">
                <button class="btn-scene-nav" id="hint-btn" onclick="toggleHint()" style="font-size:11px;width:100%;text-align:center">
                  💡 Need help? (PT-BR)
                </button>
                <div id="hint-box" style="display:none;background:#fffbf0;border:1px solid #e8c84a44;border-left:3px solid #c4922a;padding:16px 18px;margin-top:6px;font-size:13px;color:var(--ink2);line-height:1.9;white-space:pre-line;font-family:'Barlow',sans-serif">${scene.hint}</div>
              </div>
            `
                : ''
            }

            <!-- controles -->
            <div class="scene-controls">
              <div class="scene-controls-left">
                <button class="btn-audio" id="btn-audio" onclick="playSceneAudio()">▶ Listen</button>
                <span id="btn-audio-clock" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;color:var(--ink4);margin-left:8px;vertical-align:middle"></span>
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn-scene-nav" onclick="prevScene()" ${isFirst ? 'disabled' : ''}>← Back</button>
                <button class="btn-scene-nav primary" onclick="${isLast ? 'showComprehension()' : 'nextScene()'}" id="btn-next">
                  ${isLast ? 'Check understanding →' : 'Next →'}
                </button>
              </div>
            </div>

            <div style="font-size:11px;color:var(--ink4);text-align:center;margin-top:-16px;margin-bottom:24px">
              Scene ${sceneIdx + 1} of ${total}
            </div>
          </div>`;
      }

      function toggleHint() {
        const box = document.getElementById('hint-box');
        const btn = document.getElementById('hint-btn');
        if (!box) return;
        const open = box.style.display === 'block';
        box.style.display = open ? 'none' : 'block';
        btn.textContent = open ? '💡 Need help? (PT-BR)' : '💡 Esconder dica';
      }

      function revealText() {
        const box = document.getElementById('scene-text-box');
        if (!box) return;
        const scene = ciState.história.scenes[ciState.scene];
        function highlightVocab(text) {
          let r = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          ciState.história.vocab.forEach((w) => {
            const re = new RegExp(`\\b(${w}s?|${w.charAt(0).toUpperCase() + w.slice(1)}s?)\\b`, 'g');
            r = r.replace(re, `<span class="new-word" title="${w}">$1</span>`);
          });
          return r;
        }
        box.innerHTML = `<div class="scene-text">${highlightVocab(scene.text)}</div>`;
      }

      function setListenMode(on) {
        ciState.listenMode = on;
        AudioEngine.stop();
        renderStoryReader();
      }

      function playSceneAudio() {
        const scene = ciState.história.scenes[ciState.scene];
        const btn = document.getElementById('btn-audio');
        if (!btn) return;
        if (AudioEngine.isPlaying) {
          AudioEngine.stop();
          acStopElapsed('btn-audio-clock', true);
          btn.innerHTML = '▶ Listen';
          btn.classList.remove('playing');
          return;
        }
        btn.innerHTML = '■ Stop';
        btn.classList.add('playing');
        acStartElapsed('btn-audio-clock');
        AudioEngine.speak(scene.audio_text, () => {
          acStopElapsed('btn-audio-clock', true);
          if (btn) {
            btn.innerHTML = '▶ Listen';
            btn.classList.remove('playing');
          }
        });
      }

      function nextScene() {
        AudioEngine.stop();
        if (ciState.scene < ciState.história.scenes.length - 1) {
          ciState.scene++;
          renderStoryReader();
          scrollToCIContent();
        }
      }

      function prevScene() {
        AudioEngine.stop();
        if (ciState.scene > 0) {
          ciState.scene--;
          renderStoryReader();
          scrollToCIContent();
        }
      }

      function scrollToCIContent() {
        // Versão inteligente: só rola a tela se o container realmente
        // saiu (ou nunca entrou) da área visível. Evita o "push pra cima"
        // a cada clique quando o conteúdo já está à vista, mas resolve o
        // caso em que uma fase mais curta (ex: fase 10) substitui uma
        // fase mais longa (ex: fase 9) e o usuário fica "preso" rolado
        // além do novo conteúdo, com a impressão de que nada avançou.
        const el = document.getElementById('ci-tab-content');
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const outOfView = rect.bottom < 80 || rect.top > window.innerHeight * 0.6;
        if (outOfView) {
          window.scrollTo({ top: el.offsetTop - 120, behavior: 'smooth' });
        }
      }

      // ── COMPREHENSION QUIZ ──
      function showComprehension() {
        AudioEngine.stop();
        ciState.view = 'quiz';
        const história = ciState.história;
        const container = document.getElementById('ci-tab-content');
        const savedAns = ciState.answers;
        const lvColors = { a1: '#2d6a4f', a2: '#52796f', b1: '#1d6fa4' };

        // type labels PT-BR
        const typeLabel = {
          detail: '🔍 Detalhe',
          inference: '💭 Inferência',
          sequence: '📋 Sequência',
        };

        const questionsHtml = história.questions
          .map((q, qi) => {
            const optHtml = q.options
              .map((opt, oi) => {
                let cls = 'comp-option';
                if (savedAns[qi] !== undefined) {
                  if (oi === q.answer) cls += ' corretas';
                  else if (oi === savedAns[qi]) cls += ' wrong';
                }
                return `<button class="${cls}" onclick="selectCompOption(${qi},${oi},${q.answer})">${opt}</button>`;
              })
              .join('');

            const fbCls = savedAns[qi] !== undefined ? 'comp-feedback show ' + (savedAns[qi] === q.answer ? 'ok' : 'bad') : 'comp-feedback';
            const fbText = savedAns[qi] !== undefined ? (savedAns[qi] === q.answer ? '✓ ' : '✗ ') + q.feedback : '';

            const typeBadge = q.type ? `<span style="font-size:9px;font-weight:700;letter-spacing:1px;font-family:'Barlow Condensed',sans-serif;color:var(--ink4);text-transform:uppercase;display:block;margin-bottom:8px">${typeLabel[q.type] || q.type}</span>` : '';

            return `
            <div class="comp-question" id="cq-${qi}">
              ${typeBadge}
              <div class="comp-q-text">${qi + 1}. ${q.q}</div>
              <div class="comp-options">${optHtml}</div>
              <div class="${fbCls}" id="cf-${qi}">${fbText}</div>
            </div>`;
          })
          .join('');

        const correct = Object.entries(savedAns).filter(([i, a]) => Number(a) === história.questions[Number(i)]?.answer).length;

        container.innerHTML = `
          <div class="história-reader">
            <div class="história-reader-header">
              <button class="btn-scene-nav" onclick="openStory('${história.id}')">← Voltar à história</button>
              <div class="história-reader-title">${história.title}</div>
              <span class="história-level-badge" style="background:${lvColors[história.level] || '#8b1a1a'}">${história.level.toUpperCase()}</span>
            </div>

            <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid #1d6fa4;padding:12px 18px;margin-bottom:24px;font-size:13px;color:var(--ink3)">
              Responda em inglês com base no que <strong>você entendeu da história</strong>. As explicações do gabarito estão em PT-BR para ajudar na compreensão.
            </div>

            <div class="comprehension-box">
              <div class="comprehension-header">
                <span class="comprehension-title">Did you understand the história?</span>
                <span class="comprehension-score" id="comp-score">
                  ${Object.keys(savedAns).length ? correct + '/' + história.questions.length + ' corretas' : história.questions.length + ' perguntas'}
                </span>
              </div>
              <div class="comprehension-body" id="comp-body">${questionsHtml}</div>
              <div class="comprehension-footer">
                <button class="btn-reset" onclick="resetStoryQuiz()">Tentar novamente</button>
                <button class="btn-check" style="background:var(--ink);color:#fff;border:none;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                  onclick="finishStory()">Finish ✓</button>
              </div>
            </div>
          </div>`;

        scrollToCIContent();
      }

      function selectCompOption(qi, optIdx, correctIdx) {
        const história = ciState.história;
        if (ciState.answers[qi] !== undefined) return;
        ciState.answers[qi] = optIdx;
        if (!store.answers['ci-' + história.id]) store.answers['ci-' + história.id] = {};
        store.answers['ci-' + história.id][qi] = optIdx;
        saveStore(store);

        const qEl = document.getElementById(`cq-${qi}`);
        qEl.querySelectorAll('.comp-option').forEach((btn, oi) => {
          if (oi === correctIdx) btn.classList.add('correct');
          else if (oi === optIdx) btn.classList.add('wrong');
        });

        const fb = document.getElementById(`cf-${qi}`);
        const isCorrect = optIdx === correctIdx;
        fb.textContent = (isCorrect ? '✓ ' : '✗ ') + história.questions[qi].feedback;
        fb.className = 'comp-feedback show ' + (isCorrect ? 'ok' : 'bad');

        const correct = Object.entries(ciState.answers).filter(([i, a]) => Number(a) === história.questions[Number(i)]?.answer).length;
        const scoreEl = document.getElementById('comp-score');
        if (scoreEl) scoreEl.textContent = `${correct}/${história.questions.length} correct`;
      }

      function resetStoryQuiz() {
        ciState.answers = {};
        if (store.answers['ci-' + ciState.história.id]) delete store.answers['ci-' + ciState.história.id];
        saveStore(store);
        showComprehension();
      }

      function finishStory() {
        const história = ciState.história;
        const correct = Object.entries(ciState.answers).filter(([i, a]) => Number(a) === história.questions[Number(i)]?.answer).length;
        const total = história.questions.length;
        const pct = total ? Math.round((correct / total) * 100) : 0;
        const low = pct < 60;

        store.done['ci-' + história.id] = true;
        saveStore(store);
        updateStats();

        // mensagens PT-BR no resultado
        const msg = pct === 100 ? 'Perfeito! Você entendeu cada parte da história.' : pct >= 60 ? 'Bom trabalho. Continue lendo — cada história vai ficando mais clara.' : 'Tudo bem. Leia a história de novo — na segunda vez você vai entender muito mais.';

        const replaySuggestion = low
          ? `
          <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid #1d6fa4;padding:14px 18px;margin-bottom:20px;font-size:13px;color:var(--ink2);line-height:1.7">
            💡 <strong>Sugestão:</strong> Você acertou menos de 60%. Que tal ouvir a história de novo antes de continuar? Clique em "Ler novamente" e use o modo 🎧 Só ouvir.
          </div>`
          : '';

        const container = document.getElementById('ci-tab-content');
        container.innerHTML = `
          <div class="história-reader">
            ${replaySuggestion}
            <div class="história-result">
              <div class="história-result-num">${pct}%</div>
              <div class="história-result-label">${correct} de ${total} perguntas corretas</div>
              <div class="história-result-msg">${msg}</div>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:8px">
                <button class="btn-scene-nav" onclick="openStory('${história.id}')">Ler novamente</button>
                <button class="btn-scene-nav primary" onclick="showWordBank()">📚 Meu Banco de Palavras</button>
                <button class="btn-scene-nav primary" onclick="showCIStories()">Voltar às histórias</button>
              </div>
            </div>
          </div>`;

        scrollToCIContent();
      }

      // ── WORD BANK ──
      function showWordBank() {
        const container = document.getElementById('ci-tab-content');
        const wb = store.wordBank || {};
        const words = Object.keys(wb).sort();

        container.innerHTML = `
          <div class="história-reader">
            <div class="história-reader-header">
              <button class="btn-scene-nav" onclick="showCIStories()">← Back</button>
              <div class="história-reader-title">Meu Banco de Palavras</div>
              <span style="font-size:12px;color:var(--ink4)">${words.length} palavras encontradas</span>
            </div>

            <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid var(--red);padding:12px 18px;margin-bottom:24px;font-size:13px;color:var(--ink3);line-height:1.7">
              Estas são as palavras que você já encontrou nas histórias. Você não precisa memorizá-las agora — elas vão aparecer de novo em contextos diferentes e se fixar naturalmente.
            </div>

            ${
              words.length === 0
                ? `<div style="color:var(--ink4);font-style:italic;text-align:center;padding:40px">Complete sua primeira história para começar seu banco de palavras.</div>`
                : `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px">
                  ${words
                    .map(
                      (w) => `
                    <div style="background:var(--surface);border:1px solid var(--border);padding:12px 14px">
                      <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;color:var(--ink);font-style:italic;margin-bottom:4px">${w}</div>
                      <div style="font-size:10px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">
                        vista em ${wb[w].length} ${wb[w].length === 1 ? 'história' : 'histórias'}
                      </div>
                    </div>`
                    )
                    .join('')}
                 </div>`
            }
          </div>`;

        scrollToCIContent();
      }

