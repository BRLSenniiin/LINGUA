
      // ── LW FASE 2, JOGO 1 — "Combine os Verbos" (matching PT↔EN com timer/combo/confete) ──

      const LW_VM_Sound = {
        ctx: null,
        init() {
          if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
          }
        },
        playCorrect(comboLevel = 1) {
          this.init();
          if (!this.ctx) return;
          try {
            const baseFreq = 523.25;
            const pitchShift = Math.min(comboLevel * 60, 400);
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain); gain.connect(this.ctx.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(baseFreq + pitchShift, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(baseFreq + pitchShift + 300, this.ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.18);
            osc.start(); osc.stop(this.ctx.currentTime + 0.18);
          } catch (e) {}
        },
        playWrong() {
          this.init();
          if (!this.ctx) return;
          try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain); gain.connect(this.ctx.destination);
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, this.ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(90, this.ctx.currentTime + 0.2);
            gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.22);
            osc.start(); osc.stop(this.ctx.currentTime + 0.22);
          } catch (e) {}
        },
        playWinFanfare() {
          this.init();
          if (!this.ctx) return;
          try {
            const notes = [523.25, 659.25, 783.99, 1046.50];
            notes.forEach((freq, idx) => {
              const osc = this.ctx.createOscillator();
              const gain = this.ctx.createGain();
              osc.connect(gain); gain.connect(this.ctx.destination);
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.1);
              gain.gain.setValueAtTime(0.12, this.ctx.currentTime + idx * 0.1);
              gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + idx * 0.1 + 0.3);
              osc.start(this.ctx.currentTime + idx * 0.1);
              osc.stop(this.ctx.currentTime + idx * 0.1 + 0.3);
            });
          } catch (e) {}
        }
      };

      function lwVmSpeak(text, e) {
        if (e) e.stopPropagation();
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'en-US';
          utterance.rate = 0.9;
          window.speechSynthesis.speak(utterance);
        }
      }

      let lwVmMatched = new Set();
      let lwVmSelL = null;
      let lwVmSelR = null;
      let lwVmTimerInterval = null;
      let lwVmSecondsElapsed = 0;
      let lwVmTimerStarted = false;
      let lwVmCurrentCombo = 0;
      let lwVmMaxCombo = 0;
      let lwVmTotalErrors = 0;

      function lwVmShuffle(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
      }

      function lwVmFormatTime(sec) {
        const m = Math.floor(sec / 60).toString().padStart(2, '0');
        const s = (sec % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
      }

      function lwVmStartTimer() {
        if (lwVmTimerStarted) return;
        lwVmTimerStarted = true;
        lwVmSecondsElapsed = 0;
        clearInterval(lwVmTimerInterval);
        lwVmTimerInterval = setInterval(() => {
          lwVmSecondsElapsed++;
          const el = document.getElementById('v-timer');
          if (el) el.innerText = lwVmFormatTime(lwVmSecondsElapsed);
        }, 1000);
      }

      function lwVmStopTimer() {
        clearInterval(lwVmTimerInterval);
        lwVmTimerStarted = false;
      }

      function lwVmUpdateBottomBar(text, state = '') {
        const bar = document.getElementById('v-bottom-bar');
        if (!bar) return;
        bar.innerText = text;
        bar.className = 'bottom-bar ' + state;
      }

      function lwVmUpdateComboUI() {
        const badge = document.getElementById('v-combo-badge');
        const valSpan = document.getElementById('v-combo-val');
        if (!badge || !valSpan) return;
        if (lwVmCurrentCombo >= 2) {
          badge.style.display = 'flex';
          valSpan.innerText = `x${lwVmCurrentCombo}`;
        } else {
          badge.style.display = 'none';
        }
      }

      function lwVmLoadBestTime() {
        const best = localStorage.getItem('lwVm_bestTime_willows');
        const el = document.getElementById('header-best');
        if (!el) return;
        el.innerText = best ? `🏆 Recorde: ${lwVmFormatTime(parseInt(best))}` : `🏆 Recorde: --:--`;
      }

      function lwRenderVerbMatch(scene, content) {
        return `
        <div class="lw-vm">
          <header class="header">
            <div class="brand-block">
              <div class="brand-title">📖 ${scene.title} (FASE 2 JOGO 1)</div>
              <div class="brand-record" id="header-best">🏆 Recorde: --:--</div>
            </div>
            <div class="header-stats">
              <div class="stat-badge timer-badge">⏱️ <span id="v-timer">00:00</span></div>
              <div class="stat-badge score-badge">🎯 <span id="v-score">0</span>/10</div>
              <div class="stat-badge combo-badge" id="v-combo-badge">🔥 <span id="v-combo-val">x2</span></div>
              <button class="btn-restart" onclick="lwVmInit()" title="Reiniciar jogo">🔄</button>
            </div>
          </header>
          <div style="width:100%;max-width:850px;margin:8px auto 0;padding:0 12px;text-align:center">${lwP2XPBadgeHtml()}</div>
          <div style="width:100%;max-width:850px;margin:8px auto 0;padding:0 12px">
            <button onclick="ciGameState.lw.stage='p1-report';renderLivingWorlds();scrollToCIContent()" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--vm-text-muted);background:none;border:none;cursor:pointer;padding:6px 0">← Voltar</button>
          </div>
          <main class="game-container">
            <div class="grid-headers">
              <div class="col-title">1. Português & Contexto</div>
              <div class="col-title">2. Inglês & Pronúncia</div>
            </div>
            <div class="columns-grid">
              <div id="v-left" class="cards-list"></div>
              <div id="v-right" class="cards-list"></div>
            </div>
          </main>
          <div id="v-bottom-bar" class="bottom-bar">Toque em um cartão da esquerda e um da direita</div>
          <canvas id="v-confetti-canvas"></canvas>
          <div id="v-win-modal" class="win-overlay">
            <div class="win-card">
              <div class="win-stars" id="modal-stars">⭐⭐⭐</div>
              <div class="win-rank-badge" id="modal-rank">RANK S</div>
              <div class="win-title">EXCELENTE!</div>
              <div id="modal-new-record" class="win-record-tag" style="display:none">🎉 NOVO RECORDE PESSOAL!</div>
              <div class="win-stats-grid">
                <div class="win-stat-box"><div class="win-stat-val" id="modal-time">00:24</div><div class="win-stat-lbl">Tempo</div></div>
                <div class="win-stat-box"><div class="win-stat-val" id="modal-combo">x5</div><div class="win-stat-lbl">Maior Combo</div></div>
                <div class="win-stat-box"><div class="win-stat-val" id="modal-accuracy">100%</div><div class="win-stat-lbl">Precisão</div></div>
              </div>
              <button class="btn-win-restart" onclick="lwVmCloseWinModal();lwVmInit();">Jogar Novamente 🔄</button>
              <button class="btn-win-restart" style="background:linear-gradient(135deg,#d97706,#b45309);margin-top:8px" onclick="lwVmCloseWinModal();ciGameState.lw.stage='p2-teatrinho';renderLivingWorlds();scrollToCIContent()">Continuar →</button>
            </div>
          </div>
        </div>`;
      }

      function lwVmInit() {
        lwVmStopTimer();
        lwVmSecondsElapsed = 0;
        lwVmTimerStarted = false;
        const timerEl = document.getElementById('v-timer');
        if (timerEl) timerEl.innerText = '00:00';
        lwVmMatched.clear();
        lwVmSelL = null;
        lwVmSelR = null;
        lwVmCurrentCombo = 0;
        lwVmMaxCombo = 0;
        lwVmTotalErrors = 0;

        lwVmUpdateComboUI();
        lwVmLoadBestTime();
        const scoreEl = document.getElementById('v-score');
        if (scoreEl) scoreEl.innerText = '0';
        lwVmUpdateBottomBar('Toque em um cartão para começar!');

        const leftContainer = document.getElementById('v-left');
        const rightContainer = document.getElementById('v-right');
        if (!leftContainer || !rightContainer) return;
        leftContainer.innerHTML = '';
        rightContainer.innerHTML = '';

        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const vmVerbs = (sceneContent && sceneContent.phase2 && sceneContent.phase2.vmVerbs) || [];
        const leftItems = lwVmShuffle(vmVerbs);
        const rightItems = lwVmShuffle(vmVerbs);

        leftItems.forEach((item) => {
          const card = document.createElement('div');
          card.className = 'verb-card';
          card.dataset.id = item.id;
          card.innerHTML = `
            <div class="status-badge">—</div>
            <div class="card-pt-title">${item.pt}</div>
            <div class="card-pt-sent">"${item.ptSent}"</div>
          `;
          card.addEventListener('click', () => lwVmHandleMatch(card, item, 'left'));
          leftContainer.appendChild(card);
        });

        rightItems.forEach((item) => {
          const card = document.createElement('div');
          card.className = 'verb-card';
          card.dataset.id = item.id;
          card.innerHTML = `
            <div class="status-badge">—</div>
            <div class="card-en-header">
              <div class="card-en-title">${item.base}</div>
              <button class="btn-audio-speak" title="Ouvir pronúncia" onclick="lwVmSpeak('${item.base}', event)">🔊</button>
            </div>
            <div class="card-en-tense">${item.t}</div>
            <div class="card-en-sent">"${item.enSent}"</div>
          `;
          card.addEventListener('click', () => lwVmHandleMatch(card, item, 'right'));
          rightContainer.appendChild(card);
        });
      }

      function lwVmHandleMatch(cardEl, dataObj, side) {
        if (lwVmMatched.has(dataObj.id)) return;
        if (!lwVmTimerStarted) lwVmStartTimer();

        if (side === 'left') {
          if (lwVmSelL && lwVmSelL.el !== cardEl) lwVmSelL.el.classList.remove('selected');
          lwVmSelL = { el: cardEl, data: dataObj };
          cardEl.classList.add('selected');
        } else if (side === 'right') {
          if (lwVmSelR && lwVmSelR.el !== cardEl) lwVmSelR.el.classList.remove('selected');
          lwVmSelR = { el: cardEl, data: dataObj };
          cardEl.classList.add('selected');
        }

        if (lwVmSelL && !lwVmSelR) {
          lwVmUpdateBottomBar('👉 Selecione a correspondência em inglês');
        } else if (!lwVmSelL && lwVmSelR) {
          lwVmUpdateBottomBar('👈 Selecione a correspondência em português');
        }

        if (lwVmSelL && lwVmSelR) {
          const isMatch = lwVmSelL.data.id === lwVmSelR.data.id;

          if (isMatch) {
            lwVmCurrentCombo++;
            if (lwVmCurrentCombo > lwVmMaxCombo) lwVmMaxCombo = lwVmCurrentCombo;
            LW_VM_Sound.playCorrect(lwVmCurrentCombo);
            lwVmSpeak(lwVmSelR.data.base);

            const cardL = lwVmSelL.el;
            const cardR = lwVmSelR.el;

            [cardL, cardR].forEach((el) => {
              el.classList.remove('selected');
              el.classList.add('matched');
              el.querySelector('.status-badge').innerText = '✓';
            });

            lwVmMatched.add(dataObj.id);
            const scoreEl = document.getElementById('v-score');
            if (scoreEl) scoreEl.innerText = lwVmMatched.size;
            lwVmUpdateComboUI();
            lwP2AddTotalXP(25);
            lwP2RefreshXPBadges();

            const comboMsg = lwVmCurrentCombo >= 2 ? ` 🔥 COMBO x${lwVmCurrentCombo}!` : '';
            lwVmUpdateBottomBar(`✨ Correto! (+1)${comboMsg}`, lwVmCurrentCombo >= 2 ? 'combo-active' : 'success');

            lwVmSelL = null;
            lwVmSelR = null;

            if (lwVmMatched.size === 10) {
              lwVmStopTimer();
              setTimeout(lwVmShowWinModal, 500);
            } else {
              setTimeout(() => {
                if (lwVmMatched.size < 10) lwVmUpdateBottomBar('Escolha o próximo par!');
              }, 1200);
            }
          } else {
            lwVmCurrentCombo = 0;
            lwVmTotalErrors++;
            lwVmUpdateComboUI();
            LW_VM_Sound.playWrong();

            const tempL = lwVmSelL.el;
            const tempR = lwVmSelR.el;

            tempL.classList.add('wrong-flash');
            tempR.classList.add('wrong-flash');
            lwVmUpdateBottomBar('❌ Tente novamente!', 'error');

            document.body.style.pointerEvents = 'none';

            setTimeout(() => {
              tempL.classList.remove('selected', 'wrong-flash');
              tempR.classList.remove('selected', 'wrong-flash');
              document.body.style.pointerEvents = 'auto';
              lwVmSelL = null;
              lwVmSelR = null;
              lwVmUpdateBottomBar('Escolha outro par');
            }, 450);
          }
        }
      }

      function lwVmShowWinModal() {
        LW_VM_Sound.playWinFanfare();
        lwVmLaunchConfetti();

        const modal = document.getElementById('v-win-modal');
        if (!modal) return;
        const starsEl = document.getElementById('modal-stars');
        const rankEl = document.getElementById('modal-rank');
        const newRecTag = document.getElementById('modal-new-record');

        document.getElementById('modal-time').innerText = lwVmFormatTime(lwVmSecondsElapsed);
        document.getElementById('modal-combo').innerText = `x${lwVmMaxCombo}`;

        const totalAttempts = 10 + lwVmTotalErrors;
        const accuracy = Math.round((10 / totalAttempts) * 100);
        document.getElementById('modal-accuracy').innerText = `${accuracy}%`;

        let rank = 'C';
        let stars = '⭐';

        if (lwVmSecondsElapsed <= 30 && lwVmTotalErrors === 0) {
          rank = 'RANK S'; stars = '⭐⭐⭐';
        } else if (lwVmSecondsElapsed <= 45 && lwVmTotalErrors <= 1) {
          rank = 'RANK A'; stars = '⭐⭐⭐';
        } else if (lwVmSecondsElapsed <= 65) {
          rank = 'RANK B'; stars = '⭐⭐';
        } else {
          rank = 'RANK C'; stars = '⭐';
        }

        starsEl.innerText = stars;
        rankEl.innerText = rank;

        const prevBest = localStorage.getItem('lwVm_bestTime_willows');
        if (!prevBest || lwVmSecondsElapsed < parseInt(prevBest)) {
          localStorage.setItem('lwVm_bestTime_willows', lwVmSecondsElapsed);
          newRecTag.style.display = 'inline-block';
          lwVmLoadBestTime();
        } else {
          newRecTag.style.display = 'none';
        }

        modal.style.display = 'flex';
      }

      function lwVmCloseWinModal() {
        const modal = document.getElementById('v-win-modal');
        if (modal) modal.style.display = 'none';
      }

      function lwVmLaunchConfetti() {
        const canvas = document.getElementById('v-confetti-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#8b5cf6'];

        for (let i = 0; i < 70; i++) {
          particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 12,
            vy: (Math.random() - 0.8) * 12,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 10
          });
        }

        let frame = 0;
        function render() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.25;
            p.rotation += p.rotSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
          });

          frame++;
          if (frame < 120) {
            requestAnimationFrame(render);
          } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
        }
        render();
      }


      // ── LW FASE 2, JOGO 2 — "Teatrinho de Intenção" (cloze de idioms com feedback contrastivo PT/EN) ──

      let lwTiCurrentIndex = 0;
      let lwTiOptOrder = []; // ordem embaralhada das opções da cena atual: [posição visual] -> índice original em m1Options
      let lwTiMistakes = {}; // cenaIndex -> quantidade de erros nessa visita (pra dar dica progressiva e feedback vivo)

      // Busca o array tiData da cena atualmente ativa (LW_SCENE_CONTENT[sceneId].phase2.tiData).
      // Centralizado aqui porque nenhuma das funções abaixo recebe `content` como parâmetro.
      function lwTiGetData() {
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        return (sceneContent && sceneContent.phase2 && sceneContent.phase2.tiData) || [];
      }

      // Um "wrong" quase sempre é o targetIdiom de OUTRA cena do teatrinho (só
      // muda a forma verbal: "cutting"/"cuts", "wriggle"/"wriggling" etc.).
      // Normaliza removendo a primeira palavra (o verbo) e compara o resto —
      // assim acha de qual cena aquela expressão errada realmente é, pra dar
      // um feedback de erro que ensina algo em vez de só marcar vermelho.
      function lwTiFindSourceScene(wrongText) {
        const normalize = (s) => s.split(' ').slice(1).join(' ').toLowerCase().trim();
        const target = normalize(wrongText);
        if (!target) return null;
        const tiData = lwTiGetData();
        return tiData.find((d) => d.id !== tiData[lwTiCurrentIndex].id && normalize(d.targetIdiom) === target) || null;
      }

      function lwRenderTeatrinho(scene, content) {
        return `
        <div class="lw-ti">
          <div class="app-container">

            <header class="header-bar">
              <div class="top-info">
                <div class="app-title"><span>🎭</span> TEATRINHO DE INTENÇÃO (FASE 2 JOGO 2)</div>
                <span class="level-badge" id="ti-step-counter">Cena 1 de ${content.phase2.tiData.length}</span>
              </div>
              <div class="progress-outer"><div class="progress-inner" id="ti-progress-bar"></div></div>
              <div style="text-align:center;margin-top:8px">${lwP2XPBadgeHtml()}</div>
            </header>

            <div style="width:100%;padding:0 2px">
              <button onclick="ciGameState.lw.stage='p2-verbmatch';renderLivingWorlds();scrollToCIContent()" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ti-text-muted);background:none;border:none;cursor:pointer;padding:6px 0">← Voltar</button>
            </div>

            <main class="stage-card" id="ti-stage-card">
              <div class="scene-box">
                <span class="character-avatar" id="ti-character-avatar">🐀🧺🦔</span>
                <div class="scene-context" id="ti-scene-context"></div>
                <div class="speech-bubble" id="ti-speech-bubble"></div>
              </div>

              <div class="options-title-bar">Qual reação faz sentido emocional para a cena?</div>
              <div class="options-grid" id="ti-options-grid"></div>

              <div class="wrong-card" id="ti-wrong-card"></div>

              <div class="aha-card" id="ti-aha-card">
                <div class="aha-title-badge">✨ MOMENTO AHA! (CONEXÃO PROFUNDA)</div>
                <div class="fb-section">
                  <div class="fb-label">🎭 Intenção da Cena</div>
                  <div class="fb-text" id="ti-fb-intent">--</div>
                </div>
                <div class="fb-section">
                  <div class="fb-label">⚡ Comparativo de Expressão</div>
                  <div class="fb-contrast-box">
                    <div class="fb-contrast-item" id="ti-fb-common">--</div>
                    <div class="fb-contrast-item" id="ti-fb-vivid">--</div>
                  </div>
                </div>
                <div class="fb-section">
                  <div class="fb-label">👁️ Imagem Mental Instantânea</div>
                  <div class="fb-text" id="ti-fb-sensory">--</div>
                </div>
                <div class="fb-natural-box">
                  <div class="fb-label">🗣️ Como humanos falam na vida real</div>
                  <div class="fb-text" id="ti-fb-natural">--</div>
                  <div class="fb-human-tag" id="ti-fb-humantag">--</div>
                </div>
              </div>
            </main>

            <div class="summary-card" id="ti-summary-card">
              <div style="font-size:48px">🏆</div>
              <div class="summary-title">Mente Literária Conectada!</div>
              <div style="font-size:13px;color:var(--ti-text-muted)">Você decodificou todas as intenções emocionais das cenas sem precisar recorrer a traduções mecânicas:</div>
              <div class="recap-list" id="ti-recap-list"></div>
              <button class="btn-main" onclick="lwTiRestartLab()">REINICIAR TEATRINHO 🔄</button>
              <button class="btn-main" style="background:var(--red);margin-top:8px" onclick="ciGameState.lw.stage='p2-flash';renderLivingWorlds();scrollToCIContent()">JOGO 3: REAÇÃO RÁPIDA →</button>
            </div>

            <div class="action-bar" id="ti-action-bar">
              <button class="btn-main" id="ti-btn-next" onclick="lwTiNextScene()" disabled><span>SELECIONE UMA RESPOSTA</span></button>
            </div>

          </div>
        </div>`;
      }

      function lwTiRenderStage() {
        const tiData = lwTiGetData();
        const data = tiData[lwTiCurrentIndex];
        const stepEl = document.getElementById('ti-step-counter');
        if (!stepEl) return;

        stepEl.innerText = `Cena ${lwTiCurrentIndex + 1} de ${tiData.length}`;
        document.getElementById('ti-progress-bar').style.width = `${((lwTiCurrentIndex + 1) / tiData.length) * 100}%`;

        const avatarEl = document.getElementById('ti-character-avatar');
        avatarEl.innerText = data.sceneAvatar;
        avatarEl.classList.remove('pop');

        document.getElementById('ti-scene-context').innerText = data.sceneContext;

        const speechBubble = document.getElementById('ti-speech-bubble');
        const sentenceWithBlank = data.characterQuote.replace(
          '__________',
          `<span class="blank-slot" id="ti-blank-slot">?</span>`
        );
        speechBubble.innerHTML = `"${sentenceWithBlank}"`;

        document.getElementById('ti-aha-card').classList.remove('active');
        const wrongCardReset = document.getElementById('ti-wrong-card');
        wrongCardReset.classList.remove('active');
        wrongCardReset.innerHTML = '';
        document.getElementById('ti-stage-card').classList.remove('shake');

        const grid = document.getElementById('ti-options-grid');
        grid.innerHTML = '';

        lwTiOptOrder = shuffleArr(data.m1Options.map((_, i) => i));
        lwTiOptOrder.forEach((origIdx, visualIdx) => {
          const opt = data.m1Options[origIdx];
          const btn = document.createElement('div');
          btn.className = 'opt-btn';
          btn.id = `ti-opt-${visualIdx}`;
          btn.onclick = () => lwTiSelectOption(visualIdx);
          btn.innerHTML = `<span class="opt-num">${visualIdx + 1}</span><span>${opt.text}</span>`;
          grid.appendChild(btn);
        });

        const btnAction = document.getElementById('ti-btn-next');
        btnAction.disabled = true;
        btnAction.innerHTML = `<span>SELECIONE UMA RESPOSTA</span>`;
      }

      function lwTiSelectOption(visualIdx) {
        const data = lwTiGetData()[lwTiCurrentIndex];
        const selectedOpt = data.m1Options[lwTiOptOrder[visualIdx]];
        const avatarEl = document.getElementById('ti-character-avatar');
        const blankSlot = document.getElementById('ti-blank-slot');
        const ahaCard = document.getElementById('ti-aha-card');
        const btnAction = document.getElementById('ti-btn-next');

        avatarEl.classList.add('pop');

        if (selectedOpt.correct) {
          document.querySelectorAll('#ti-options-grid .opt-btn').forEach((btn, i) => {
            btn.className = i === visualIdx ? 'opt-btn correct' : 'opt-btn disabled';
          });

          blankSlot.innerText = selectedOpt.text;
          blankSlot.className = 'blank-slot filled';

          avatarEl.innerText = data.correctAvatar || '✨';

          document.getElementById('ti-fb-intent').innerHTML = data.intent;
          document.getElementById('ti-fb-common').innerHTML = data.commonExpr;
          document.getElementById('ti-fb-vivid').innerHTML = data.vividExpr;
          document.getElementById('ti-fb-sensory').innerHTML = data.sensory;
          document.getElementById('ti-fb-natural').innerHTML = data.naturalTalk;
          document.getElementById('ti-fb-humantag').innerHTML = data.humanTag;

          ahaCard.classList.add('active');
          lwP2AddTotalXP(25);
          lwP2RefreshXPBadges();

          btnAction.disabled = false;
          btnAction.innerHTML = `<span>PRÓXIMO CENÁRIO ➔</span>`;
        } else {
          const wrongBtn = document.getElementById(`ti-opt-${visualIdx}`);
          wrongBtn.className = 'opt-btn wrong disabled';
          avatarEl.innerText = data.wrongAvatar || '❓';

          document.getElementById('ti-stage-card').classList.remove('shake');
          void document.getElementById('ti-stage-card').offsetWidth; // reinicia a animação mesmo em erros seguidos
          document.getElementById('ti-stage-card').classList.add('shake');

          lwTiMistakes[lwTiCurrentIndex] = (lwTiMistakes[lwTiCurrentIndex] || 0) + 1;
          const misses = lwTiMistakes[lwTiCurrentIndex];

          const source = lwTiFindSourceScene(selectedOpt.text);
          let reasonHtml;
          if (source) {
            reasonHtml = `Essa expressão (<strong>"${selectedOpt.text}"</strong>) é de <strong>outro momento</strong> do rio — ${source.sceneAvatar} ${source.sceneContext} Aqui a emoção da cena é outra.`;
          } else {
            reasonHtml = `<strong>"${selectedOpt.text}"</strong> não combina com o que essa cena está sentindo agora. Repara na emoção do personagem antes de tentar de novo.`;
          }

          const hintHtml =
            misses >= 2
              ? `<div class="wrong-hint">💡 Dica: a resposta certa começa com "${data.targetIdiom.split(' ')[0]}..."</div>`
              : '';

          const wrongCard = document.getElementById('ti-wrong-card');
          wrongCard.innerHTML = `<div class="wrong-title">✗ Ainda não é essa</div><div class="wrong-text">${reasonHtml}</div>${hintHtml}`;
          wrongCard.classList.add('active');
        }
      }

      function lwTiNextScene() {
        if (lwTiCurrentIndex < lwTiGetData().length - 1) {
          lwTiCurrentIndex++;
          lwTiRenderStage();
          const stageEl = document.getElementById('ti-stage-card');
          if (stageEl) stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          lwTiShowSummary();
        }
      }

      function lwTiShowSummary() {
        document.getElementById('ti-stage-card').style.display = 'none';
        document.getElementById('ti-action-bar').style.display = 'none';

        const summaryCard = document.getElementById('ti-summary-card');
        summaryCard.classList.add('active');

        const recapList = document.getElementById('ti-recap-list');
        recapList.innerHTML = lwTiGetData().map((s) => `
          <div class="recap-item">
            <div class="recap-item-title">${s.sceneAvatar} ${s.targetIdiom}</div>
            <div class="recap-item-desc">${s.sensory}</div>
          </div>
        `).join('');
      }

      function lwTiRestartLab() {
        lwTiCurrentIndex = 0;
        lwTiMistakes = {};
        document.getElementById('ti-summary-card').classList.remove('active');
        document.getElementById('ti-stage-card').style.display = 'flex';
        document.getElementById('ti-action-bar').style.display = 'flex';
        lwTiRenderStage();
      }


      // ── LW FASE 2, JOGO 5 — "Edição Master" (leitura+glossário / quiz express / dial de irregulares) ──

      // ── XP PERSISTENTE DA FASE 2 (localStorage, acumula entre visitas — Jogos 3, 4 e 5) ──
      const LW_P2_XP_KEY = 'lwP2TotalXP_windWillowsRiverPicnic';
      // Curva de nível: níveis 1→10 custam 500 XP cada; a partir do nível 10, cada
      // nível seguinte custa 1000 XP (fica mais difícil upar depois do nível 10).
      const LW_P2_XP_TIER1_COST = 500;
      const LW_P2_XP_TIER1_MAX_LEVEL = 10;
      const LW_P2_XP_TIER2_COST = 1000;

      function lwP2GetTotalXP() {
        return parseInt(localStorage.getItem(LW_P2_XP_KEY) || '0', 10);
      }
      function lwP2CostForLevel(level) {
        return level < LW_P2_XP_TIER1_MAX_LEVEL ? LW_P2_XP_TIER1_COST : LW_P2_XP_TIER2_COST;
      }
      function lwP2GetLevel(xp) {
        return lwP2GetLevelProgress(xp).level;
      }
      // Retorna { level, xpIntoLevel, xpForNext, pct } — pra montar barra de progresso do nível atual
      function lwP2GetLevelProgress(xp) {
        let level = 1;
        let used = 0;
        while (true) {
          const cost = lwP2CostForLevel(level);
          if (used + cost > xp) break;
          used += cost;
          level++;
        }
        const xpForNext = lwP2CostForLevel(level);
        const xpIntoLevel = xp - used;
        return { level, xpIntoLevel, xpForNext, pct: Math.round((xpIntoLevel / xpForNext) * 100) };
      }
      function lwP2AddTotalXP(delta) {
        const before = lwP2GetTotalXP();
        const levelBefore = lwP2GetLevel(before);
        const updated = Math.max(0, before + delta);
        localStorage.setItem(LW_P2_XP_KEY, updated.toString());
        const levelAfter = lwP2GetLevel(updated);
        if (levelAfter > levelBefore) lwP2ShowLevelUp(levelAfter);
        return updated;
      }
      // Notificação de "subiu de nível", flutuante e independente de qual
      // minijogo disparou — some sozinha depois de alguns segundos. Um único
      // elemento reaproveitado (criado na primeira vez que é preciso).
      function lwP2ShowLevelUp(level) {
        let toast = document.getElementById('lw-p2-levelup-toast');
        if (!toast) {
          toast = document.createElement('div');
          toast.id = 'lw-p2-levelup-toast';
          toast.style.cssText =
            "position:fixed;top:14px;left:50%;transform:translateX(-50%) translateY(-12px);z-index:99999;background:linear-gradient(135deg,#c4922a,#8b1a1a);color:#fff;padding:12px 24px;border-radius:14px;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:14.5px;letter-spacing:0.5px;box-shadow:0 10px 28px rgba(0,0,0,.35);opacity:0;transition:opacity .35s ease, transform .35s ease;pointer-events:none;text-align:center";
          document.body.appendChild(toast);
        }
        toast.innerHTML = `🎉 SUBIU DE NÍVEL — Nível ${level} na Fase 2!`;
        requestAnimationFrame(() => {
          toast.style.opacity = '1';
          toast.style.transform = 'translateX(-50%) translateY(0)';
        });
        clearTimeout(window._lwP2ToastTimer);
        window._lwP2ToastTimer = setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transform = 'translateX(-50%) translateY(-12px)';
        }, 2600);
      }
      function lwP2XPBadgeHtml() {
        const xp = lwP2GetTotalXP();
        const prog = lwP2GetLevelProgress(xp);
        return `<div style="display:inline-flex;flex-direction:column;gap:3px;align-items:center">
          <div style="background:#1e293b;color:#fbbf24;padding:4px 12px;border-radius:20px;font-size:11px;font-weight:800;display:inline-flex;align-items:center;gap:8px;white-space:nowrap">
            <span>🎖️ Nv. <span id="lw-p2-level-badge">${prog.level}</span></span>
            <span style="opacity:.45">│</span>
            <span>🏆 XP Fase 2: <span id="lw-p2-xp-badge">${xp}</span></span>
          </div>
          <div style="width:150px;height:4px;background:rgba(0,0,0,.12);border-radius:2px;overflow:hidden">
            <div id="lw-p2-level-bar" style="height:100%;width:${prog.pct}%;background:#fbbf24;border-radius:2px;transition:width .3s"></div>
          </div>
        </div>`;
      }
      function lwP2RefreshXPBadges() {
        const xp = lwP2GetTotalXP();
        const prog = lwP2GetLevelProgress(xp);
        document.querySelectorAll('#lw-p2-xp-badge').forEach((el) => (el.innerText = xp));
        document.querySelectorAll('#lw-p2-level-badge').forEach((el) => (el.innerText = prog.level));
        document.querySelectorAll('#lw-p2-level-bar').forEach((el) => (el.style.width = `${prog.pct}%`));
      }

      let lwJ5CurrentQ = 0;
      let lwJ5TimerInt = null;
      let lwJ5Score = 0;
      let lwJ5Streak = 0;
      let lwJ5MaxStreak = 0;
      let lwJ5SelectedVerbIdx = 0;
      let lwJ5CurrentDial = 'present';
      let lwJ5QuizDone = false;

      // Busca os dados do Jogo 5 (extractions, quiz, verbs) da cena atualmente
      // ativa (LW_SCENE_CONTENT[sceneId].phase2). Centralizado aqui porque a
      // maioria das funções abaixo não recebe `content` como parâmetro.
      function lwJ5GetData() {
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const p2 = (sceneContent && sceneContent.phase2) || {};
        return {
          extractions: p2.j5Extractions || [],
          quiz: p2.j5Quiz || [],
          verbs: p2.j5Verbs || [],
        };
      }

      function lwRenderJogo5(scene, content) {
        const tokens = lwJ5StoryTemplate();
        return `
        <div class="lw-j5">
          <div class="app-container">
            <header>
              <div class="main-title">🧪 JOGO 5: VERBOS IRREGULARES, RECURSOS & CONTRAÇÕES (FASE 2 JOGO 5)</div>
              <div class="stats-bar">
                <div class="stat-item">⭐ Pontos: <span id="j5-score">0</span></div>
                <div class="stat-item">🔥 Combo: <span id="j5-streak">0</span></div>
                ${lwP2XPBadgeHtml()}
              </div>
              <div style="text-align:center">
                <button onclick="ciGameState.lw.stage='p2-connector';renderLivingWorlds();scrollToCIContent()" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--j5-text-muted);background:none;border:none;cursor:pointer;padding:4px 0">← Voltar</button>
              </div>
              <div class="game-nav">
                <div class="nav-btn active" id="j5-nav-1" onclick="lwJ5SwitchMode(1)">📖 Texto Completo</div>
                <div class="nav-btn" id="j5-nav-2" onclick="lwJ5SwitchMode(2)">⚡ Jogo Express (10Qs)</div>
                <div class="nav-btn" id="j5-nav-3" onclick="lwJ5SwitchMode(3)">⏳ Dial de Irregulares</div>
              </div>
            </header>

            <section class="story-card" id="j5-mod-1">
              <div style="font-family:'Cinzel',serif;font-weight:800;color:var(--j5-primary);font-size:15px;display:flex;justify-content:space-between;align-items:center">
                <span>📖 The River Bank Picnic (Texto Integral)</span>
                <small style="font-size:10px;font-weight:600;color:var(--j5-text-muted);font-family:sans-serif">Clique nos termos destacados</small>
              </div>
              <div class="story-text">${tokens}</div>
              <div class="legend-bar">
                <span class="legend-tag tk-present">■ Verbos no Presente</span>
                <span class="legend-tag tk-past">■ Formas de Passado / Particípio</span>
                <span class="legend-tag tk-contract">■ Contrações & Negações</span>
              </div>
            </section>

            <section class="quiz-card" id="j5-mod-2">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span style="font-family:'Cinzel',serif;font-size:14px;font-weight:800;color:var(--j5-primary)">⚡ Desafio Express sobre o Conto</span>
                <span style="font-size:12px;font-weight:700;color:var(--j5-accent)" id="j5-q-counter">Pergunta 1/${content.phase2.j5Quiz.length}</span>
              </div>
              <div class="timer-bar"><div class="timer-fill" id="j5-t-fill"></div></div>
              <div class="question-box" id="j5-q-text">Carregando pergunta...</div>
              <div class="options-grid" id="j5-q-options"></div>
              <div class="feedback-box" id="j5-fb-quiz"></div>
            </section>

            <section class="transform-card" id="j5-mod-3">
              <div style="font-family:'Cinzel',serif;font-size:14px;font-weight:800;color:var(--j5-primary)">⏳ Dial Temporal de Verbos Irregulares do Conto</div>
              <div style="font-size:12.5px;color:var(--j5-text-muted)">Selecione um verbo do texto e altere a chave temporal para ver as mutações irregulares:</div>
              <div class="verb-select-bar">
                ${content.phase2.j5Verbs.map((v, i) => `<div class="verb-chip${i === 0 ? ' active' : ''}" id="j5-chip-${i}" onclick="lwJ5SelectVerb(${i})">${v.base} (${lwJ5VerbPt(v.base)})</div>`).join('')}
              </div>
              <div class="question-box" id="j5-dial-sentence">"${content.phase2.j5Verbs[0].pres}"</div>
              <div class="dial-container">
                <div class="dial-btn selected" id="j5-dial-present" onclick="lwJ5SetDial('present')">Presente</div>
                <div class="dial-btn" id="j5-dial-past" onclick="lwJ5SetDial('past')">Passado Simples</div>
                <div class="dial-btn" id="j5-dial-participle" onclick="lwJ5SetDial('participle')">Particípio Passado</div>
              </div>
              <button class="action-btn" onclick="lwJ5ApplyDial()">ANALISAR ESTRUTURA IRREGULAR ⚡</button>
              <div class="feedback-box" id="j5-fb-dial"></div>
            </section>
          </div>

          <div class="modal-overlay" id="j5-modal">
            <div class="modal-content">
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--j5-border);padding-bottom:8px">
                <span style="font-family:'Cinzel',serif;font-size:16px;font-weight:800;color:var(--j5-primary)" id="j5-m-title">--</span>
                <button style="background:transparent;border:none;font-size:22px;cursor:pointer" onclick="lwJ5CloseModal()">&times;</button>
              </div>
              <div class="bilingual-box">
                <div class="lang-row"><span class="lang-tag lang-en">ENG</span><div id="j5-m-en-text" style="font-weight:700;color:var(--j5-primary)"></div></div>
                <div class="lang-row"><span class="lang-tag lang-pt">PT</span><div id="j5-m-pt-text" style="color:var(--j5-text-muted);font-style:italic"></div></div>
              </div>
              <div id="j5-m-rule" style="background:#faf6f0;border-left:3px solid var(--j5-accent);padding:10px;font-size:12.5px;line-height:1.6"></div>
              <button class="action-btn" onclick="lwJ5CloseModal()">ENTENDI A REGRA! CONTINUAR 👍</button>
            </div>
          </div>
        </div>`;
      }

      function lwJ5VerbPt(base) {
        const map = { come: 'vir', give: 'dar', spend: 'gastar/passar', lose: 'perder', keep: 'manter', cut: 'cortar' };
        return map[base] || base;
      }

      function lwJ5StoryTemplate() {
        const extractions = lwJ5GetData().extractions;
        const c = (i, cls) => `<span class="tk-v tk-${cls}" onclick="lwJ5Inspect(${i})">${extractions[i].t}</span>`;
        return `Before they ${c(0, 'present')}, Rat ${c(1, 'present')} for a moment and ${c(2, 'present')} staggering under a fat, wicker luncheon-basket.
          "${c(3, 'contract')} inside it?" ${c(4, 'present')} Mole, wriggling with curiosity.
          "${c(5, 'contract')} cold chicken inside it," ${c(6, 'present')} the Rat, and rattles off a list so long — cold ham, cold beef, pickled gherkins, salad, French rolls, cress sandwiches, ginger beer — that Mole ${c(7, 'present')} him to stop.
          "This is too much!" he ${c(8, 'present')}, in ecstasies.
          Rat just ${c(9, 'present')}; the other animals, he ${c(10, 'present')}, ${c(11, 'present')} him ${c(12, 'contract')} a mean beast who ${c(13, 'present')} it very fine.
          <br/><br/>
          As they drift along the river, Rat ${c(14, 'contract')} praising the simple pleasure of boats. "There is nothing — absolute nothing — half so much worth doing as simply messing about in boats," he says dreamily, and ${c(15, 'contract')} so ${c(16, 'past')} in the thought that he ${c(17, 'contract')} the boat ${c(18, 'present')} the bank until Mole shouts a warning. ${c(19, 'contract')} too late: Rat ${c(20, 'present')} backward with his heels in the air, laughing the whole time.
          <br/><br/>
          They finally stop at a quiet backwater to eat. Mole ${c(21, 'present')} everything himself, laying out the tablecloth and every mysterious package while Rat ${c(22, 'present')} on the grass. Halfway through the meal, a streak of bubbles on the water ${c(23, 'present')} a visitor: the Otter surfaces, already eyeing the food. "Greedy beggars!" he says. "Why ${c(24, 'contract')} me?" "This ${c(25, 'past')} an impromptu affair," Rat explains, introducing his new friend.
          <br/><br/>
          A little later, a striped head pokes out from a hedge — old Badger, come to see who's about. But the moment he spots company, he grunts "H'm! Company," turns around, and ${c(26, 'present')} without another word. "${c(27, 'contract')} just the sort of fellow he is," Rat says. "Simply hates Society!" They ${c(28, 'present')} the rest of the meal gossiping about Toad, who ${c(29, 'present')} hobbies and is currently obsessed with a brand-new rowing boat — new clothes and all.`;
      }

      function lwJ5Init() {
        lwJ5CurrentQ = 0;
        lwJ5Score = 0;
        lwJ5Streak = 0;
        lwJ5MaxStreak = 0;
        lwJ5SelectedVerbIdx = 0;
        lwJ5CurrentDial = 'present';
        lwJ5QuizDone = false;
        clearInterval(lwJ5TimerInt);
        clearTimeout(window._lwJ5AdvanceTimer);
        lwJ5SwitchMode(1);
      }

      function lwJ5AddScore(pts) {
        lwJ5Score += pts;
        lwJ5Streak++;
        if (lwJ5Streak > lwJ5MaxStreak) lwJ5MaxStreak = lwJ5Streak;
        const scoreEl = document.getElementById('j5-score');
        const streakEl = document.getElementById('j5-streak');
        if (scoreEl) scoreEl.innerText = lwJ5Score;
        if (streakEl) streakEl.innerText = lwJ5Streak;
      }

      function lwJ5ResetStreak() {
        lwJ5Streak = 0;
        const streakEl = document.getElementById('j5-streak');
        if (streakEl) streakEl.innerText = lwJ5Streak;
      }

      function lwJ5SwitchMode(num) {
        document.querySelectorAll('.lw-j5 .nav-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.lw-j5 .story-card, .lw-j5 .quiz-card, .lw-j5 .transform-card').forEach((c) => (c.style.display = 'none'));
        const navBtn = document.getElementById('j5-nav-' + num);
        if (navBtn) navBtn.classList.add('active');
        if (num === 1) document.getElementById('j5-mod-1').style.display = 'flex';
        if (num === 2) {
          document.getElementById('j5-mod-2').style.display = 'flex';
          lwJ5StartQuiz();
        }
        if (num === 3) document.getElementById('j5-mod-3').style.display = 'flex';
      }

      function lwJ5Inspect(idx) {
        const data = lwJ5GetData().extractions[idx];
        document.getElementById('j5-m-title').innerText = `${data.t} [${data.cat}]`;
        document.getElementById('j5-m-en-text').innerText = `"${data.en}"`;
        document.getElementById('j5-m-pt-text').innerText = `"${data.pt}"`;
        document.getElementById('j5-m-rule').innerHTML = data.r;
        document.getElementById('j5-modal').classList.add('active');
      }

      function lwJ5CloseModal() {
        document.getElementById('j5-modal').classList.remove('active');
      }

      function lwJ5StartQuiz() {
        lwJ5CurrentQ = 0;
        lwJ5QuizDone = false;
        lwJ5LoadQuestion();
      }

      function lwJ5LoadQuestion() {
        const j5Quiz = lwJ5GetData().quiz;
        clearTimeout(window._lwJ5AdvanceTimer);
        const fbEl = document.getElementById('j5-fb-quiz');
        if (fbEl) fbEl.classList.remove('active');

        if (lwJ5CurrentQ >= j5Quiz.length) {
          lwJ5QuizDone = true;
          document.getElementById('j5-q-counter').innerText = 'Concluído';
          document.getElementById('j5-q-text').innerHTML = `<div style="font-size:15px;font-weight:800;color:var(--j5-primary);margin-bottom:4px">🏆 Desafio Express Concluído!</div><div style="font-size:12.5px;font-weight:400;color:var(--j5-text-muted)">Você fez ${lwJ5Score} pontos, combo máximo de ${lwJ5MaxStreak}. O que vem a seguir?</div>`;
          document.getElementById('j5-q-options').innerHTML = `
            <button class="action-btn" onclick="lwJ5StartQuiz()">🔄 Praticar de novo</button>
            <button class="action-btn" style="background:var(--j5-accent);margin-top:8px" onclick="lwJ5SwitchMode(3)">⏳ Ir pro Dial de Irregulares</button>
            <button class="action-btn" style="background:#1e293b;margin-top:8px" onclick="ciGameState.lw.stage='p2-complete';renderLivingWorlds();scrollToCIContent()">🏁 Concluir Fase 2 →</button>
          `;
          return;
        }

        const q = j5Quiz[lwJ5CurrentQ];
        document.getElementById('j5-q-counter').innerText = `Pergunta ${lwJ5CurrentQ + 1}/${j5Quiz.length}`;
        document.getElementById('j5-q-text').innerText = q.q;

        const grid = document.getElementById('j5-q-options');
        grid.innerHTML = '';
        q.opts.forEach((opt, i) => {
          grid.innerHTML += `<button class="opt-btn" onclick="lwJ5CheckQuiz(${i})">${opt}</button>`;
        });

        const fill = document.getElementById('j5-t-fill');
        fill.style.width = '100%';
        const start = Date.now();
        clearInterval(lwJ5TimerInt);
        lwJ5TimerInt = setInterval(() => {
          const elapsed = Date.now() - start;
          const pct = Math.max(0, 100 - (elapsed / 10000) * 100);
          fill.style.width = pct + '%';
          if (pct <= 0) {
            clearInterval(lwJ5TimerInt);
            lwJ5ResetStreak();
            lwJ5CurrentQ++;
            lwJ5LoadQuestion();
          }
        }, 50);
      }

      function lwJ5CheckQuiz(idx) {
        clearInterval(lwJ5TimerInt);
        const q = lwJ5GetData().quiz[lwJ5CurrentQ];
        const btns = document.querySelectorAll('#j5-q-options .opt-btn');
        const fb = document.getElementById('j5-fb-quiz');

        btns.forEach((b) => (b.style.pointerEvents = 'none'));

        if (idx === q.ans) {
          btns[idx].classList.add('correct');
          fb.innerHTML = q.fbCorrect;
          fb.style.borderColor = 'var(--j5-green-correct)';
          lwJ5AddScore(30);
          lwP2AddTotalXP(30);
        } else {
          btns[idx].classList.add('wrong');
          btns[q.ans].classList.add('correct');
          fb.innerHTML = q.fbWrong;
          fb.style.borderColor = 'var(--j5-red-wrong)';
          lwJ5ResetStreak();
        }
        lwP2RefreshXPBadges();

        fb.innerHTML += `<button class="action-btn" style="margin-top:10px" onclick="lwJ5AdvanceNow()">Próxima pergunta →</button>`;
        fb.classList.add('active');

        clearTimeout(window._lwJ5AdvanceTimer);
        window._lwJ5AdvanceTimer = setTimeout(lwJ5AdvanceNow, 30000);
      }

      // Avança pra próxima pergunta do quiz express — chamado tanto pelo botão
      // manual quanto pelo timeout automático de 30s (o que vier primeiro).
      function lwJ5AdvanceNow() {
        clearTimeout(window._lwJ5AdvanceTimer);
        lwJ5CurrentQ++;
        lwJ5LoadQuestion();
      }

      function lwJ5SelectVerb(idx) {
        lwJ5SelectedVerbIdx = idx;
        lwJ5GetData().verbs.forEach((_, i) => {
          const chip = document.getElementById('j5-chip-' + i);
          if (chip) chip.classList.toggle('active', i === idx);
        });
        lwJ5UpdateDialSentence();
      }

      function lwJ5SetDial(mode) {
        lwJ5CurrentDial = mode;
        ['present', 'past', 'participle'].forEach((m) => {
          const btn = document.getElementById('j5-dial-' + m);
          if (btn) btn.classList.toggle('selected', m === mode);
        });
        lwJ5UpdateDialSentence();
      }

      function lwJ5UpdateDialSentence() {
        const v = lwJ5GetData().verbs[lwJ5SelectedVerbIdx];
        const sent = document.getElementById('j5-dial-sentence');
        if (!sent) return;
        if (lwJ5CurrentDial === 'present') sent.innerText = `"${v.pres}"`;
        if (lwJ5CurrentDial === 'past') sent.innerText = `"${v.past}"`;
        if (lwJ5CurrentDial === 'participle') sent.innerText = `"${v.part}"`;
      }

      function lwJ5ApplyDial() {
        const v = lwJ5GetData().verbs[lwJ5SelectedVerbIdx];
        const fb = document.getElementById('j5-fb-dial');
        let expText = '';
        if (lwJ5CurrentDial === 'present') expText = v.expPres;
        if (lwJ5CurrentDial === 'past') expText = v.expPast;
        if (lwJ5CurrentDial === 'participle') expText = v.expPart;

        fb.innerHTML = `
          <div style="font-family:'Cinzel',serif;font-weight:800;color:var(--j5-primary);font-size:14px;margin-bottom:6px">📌 ${v.title}</div>
          <div>${expText}</div>
          <div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--j5-border);font-size:12px;color:var(--j5-text-muted)">
            <strong>Tabela Rápida:</strong> Infinitive: <i>${v.base}</i> | Past Simple: <i>${v.past.split(' ')[1]}</i> | Past Participle: <i>${v.part.split(' ')[2]}</i>
          </div>
        `;
        fb.classList.add('active');
      }

      // ── TELA FINAL — "Fase 2 Completa!" (agrega os 5 jogos + XP persistente) ──
      function lwRenderPhase2Complete(scene, content) {
        const lw = ciGameState.lw;
        const vmBest = localStorage.getItem('lwVm_bestTime_willows');
        const flashTotal = content.phase2.flashTerms.length;
        const connTotal = content.phase2.connectorTerms.length;
        const totalXP = lwP2GetTotalXP();
        return `
          <div style="text-align:center;padding:20px 0">
            <div style="font-size:52px;margin-bottom:6px">🏆</div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:24px;font-weight:800;color:var(--red);margin-bottom:4px">Fase 2 Completa!</div>
            <div style="font-size:13px;color:var(--ink3);margin-bottom:22px">Você terminou os 5 jogos de "${scene.title}" — Fase 2.</div>

            <div style="background:linear-gradient(135deg,#1e293b,#0f172a);color:#fbbf24;border-radius:16px;padding:18px;margin-bottom:20px">
              <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#94a3b8;font-family:'Barlow Condensed',sans-serif">XP Total acumulado da Fase 2</div>
              <div style="font-size:36px;font-weight:800;font-family:'Barlow Condensed',sans-serif">${totalXP} XP</div>
              <div style="font-size:11px;color:#94a3b8;margin-top:4px">Esse número fica salvo no seu navegador — jogue de novo pra aumentar o recorde!</div>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px;text-align:left">
              <div style="border:1px solid var(--border);border-radius:12px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
                <div><div style="font-weight:800;font-size:13px;color:var(--ink)">🎯 Jogo 1 · Combine os Verbos</div><div style="font-size:11.5px;color:var(--ink4)">Melhor tempo</div></div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;color:var(--red)">${vmBest ? lwVmFormatTime(parseInt(vmBest)) : '--:--'}</div>
              </div>
              <div style="border:1px solid var(--border);border-radius:12px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
                <div><div style="font-weight:800;font-size:13px;color:var(--ink)">🎭 Jogo 2 · Teatrinho de Intenção</div><div style="font-size:11.5px;color:var(--ink4)">Cenas decodificadas</div></div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;color:var(--red)">8/8</div>
              </div>
              <div style="border:1px solid var(--border);border-radius:12px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
                <div><div style="font-weight:800;font-size:13px;color:var(--ink)">⚡ Jogo 3 · Reação Rápida</div><div style="font-size:11.5px;color:var(--ink4)">Acertos desta sessão · ${lw.flashXP || 0} XP</div></div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;color:var(--red)">${lw.flashCorrect || 0}/${flashTotal}</div>
              </div>
              <div style="border:1px solid var(--border);border-radius:12px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
                <div><div style="font-weight:800;font-size:13px;color:var(--ink)">⛵ Jogo 4 · Conectores do Piquenique</div><div style="font-size:11.5px;color:var(--ink4)">Acertos desta sessão · ${lw.connXP || 0} XP</div></div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;color:var(--red)">${lw.connCorrect || 0}/${connTotal}</div>
              </div>
              <div style="border:1px solid var(--border);border-radius:12px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
                <div><div style="font-weight:800;font-size:13px;color:var(--ink)">🧪 Jogo 5 · Edição Master</div><div style="font-size:11.5px;color:var(--ink4)">Pontos · combo máx. ${lwJ5MaxStreak || 0}</div></div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:800;color:var(--red)">${lwJ5Score || 0}</div>
              </div>
            </div>

            <button class="btn-check" style="margin-top:24px;background:var(--red);border:none;color:#fff;padding:12px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwBackToScenes()">← Voltar às Cenas</button>
          </div>
        `;
      }



      const LwBzAudio = {
        ctx: null,
        init() {
          if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
          }
        },
        playCorrect() {
          this.init();
          if (!this.ctx) return;
          try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(659.25, this.ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.1);
          } catch (e) {}
        },
        playWrong() {
          this.init();
          if (!this.ctx) return;
          try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(180, this.ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(110, this.ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.15);
          } catch (e) {}
        },
      };

      let lwBzState = {
        queue: [],
        queueIdx: 0,
        xp: 0,
        combo: 1,
        timeLeft: 10.0,
        maxTime: 10.0,
        timer: null,
        canAnswer: true,
        startTime: 0,
      };

      function lwRenderBlitz(scene, content) {
        return `
        <div class="lw-blitz">
          <div class="blitz-container" id="lw-bz-card">
            <div class="fast-answer-badge" id="lw-bz-fast-badge">⚡ FAST ANSWER! +50 XP</div>

            <div class="hud-header">
              <div class="badge-mode">1. Flash-Context Blitz (FASE 1 JOGO 1)</div>
              <div class="hud-stats">
                <div class="stat-pill">⚡ XP: <span id="lw-bz-xp">0</span></div>
                <div class="stat-pill">🔥 COMBO: <span id="lw-bz-combo">1x</span></div>
              </div>
            </div>

            <div style="margin-bottom:14px">
              <button onclick="ciGameState.lw.stage='p1-read';renderLivingWorlds();scrollToCIContent()" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--bz-ink-light);background:none;border:none;cursor:pointer;padding:2px 0">← Voltar pro texto</button>
            </div>

            <div class="timer-container">
              <div class="timer-bar" id="lw-bz-timer-bar"></div>
            </div>

            <div id="lw-bz-play-area">
              <div class="story-context-tag">
                <span>🛶</span> ${scene.title}
              </div>

              <div class="scene-box" id="lw-bz-scene-sentence"></div>

              <div class="cards-grid" id="lw-bz-cards-container"></div>

              <div class="feedback-panel" id="lw-bz-feedback-panel">
                <div class="fb-title" id="lw-bz-fb-title">✨ ANÁLISE NARRATIVA DA CENA</div>
                <div id="lw-bz-fb-content"></div>
                <button class="btn-next-step" onclick="lwBzAdvanceQuestion()">Próxima Pergunta ➔</button>
              </div>
            </div>

            <div class="modal-end" id="lw-bz-end-area">
              <div style="font-size: 48px; margin-bottom: 12px">🏆</div>
              <h2 style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:30px;color:var(--bz-ink);margin-bottom:12px">Blitz Concluído!</h2>
              <p style="color:var(--bz-ink-muted);font-size:15px;line-height:1.6" id="lw-bz-end-stats"></p>
              <button class="btn-action" onclick="lwBzRestart()">Jogar Novamente (Speedrun) ↺</button>
              <button class="btn-action" style="background:var(--bz-green);margin-left:10px" onclick="ciGameState.lw.stage='p1-sr';renderLivingWorlds();scrollToCIContent()">Continuar pra Fase 1 →</button>
            </div>
          </div>
        </div>`;
      }

      function lwBzInitQueue() {
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const sceneBlitzData = sceneContent && sceneContent.phase1 && sceneContent.phase1.blitzData;
        const source = sceneBlitzData || [];
        lwBzState.queue = source.map((q) => ({ ...q, failCount: 0 }));
        lwBzState.queueIdx = 0;
      }

      function lwBzStartTimer() {
        clearInterval(lwBzState.timer);
        lwBzState.timeLeft = lwBzState.maxTime;
        lwBzState.startTime = Date.now();
        lwBzUpdateTimerUI();

        lwBzState.timer = setInterval(() => {
          lwBzState.timeLeft -= 0.1;
          if (lwBzState.timeLeft <= 0) {
            lwBzState.timeLeft = 0;
            lwBzUpdateTimerUI();
            lwBzHandleTimeout();
          } else {
            lwBzUpdateTimerUI();
          }
        }, 100);
      }

      function lwBzUpdateTimerUI() {
        const bar = document.getElementById('lw-bz-timer-bar');
        if (!bar) return;
        const pct = Math.max(0, (lwBzState.timeLeft / lwBzState.maxTime) * 100);
        bar.style.width = pct + '%';
      }

      function lwBzRenderQuestion() {
        if (lwBzState.queueIdx >= lwBzState.queue.length) {
          lwBzEndGame();
          return;
        }

        lwBzState.canAnswer = true;
        const q = lwBzState.queue[lwBzState.queueIdx];

        document.getElementById('lw-bz-feedback-panel').style.display = 'none';
        document.getElementById('lw-bz-scene-sentence').innerHTML = `"${q.sentence}"`;

        const shuffledOpts = [...q.options].sort(() => Math.random() - 0.5);
        const container = document.getElementById('lw-bz-cards-container');
        container.innerHTML = '';

        shuffledOpts.forEach((opt) => {
          const card = document.createElement('div');
          card.className = 'opt-card';
          card.innerHTML = `<div class="opt-icon-wrapper">${opt.icon}</div><span>${opt.text}</span>`;
          card.onclick = () => lwBzCheckAnswer(card, opt, q);
          container.appendChild(card);
        });

        lwBzStartTimer();
      }

      function lwBzCheckAnswer(cardEl, selectedOpt, qData) {
        if (!lwBzState.canAnswer) return;
        lwBzState.canAnswer = false;
        clearInterval(lwBzState.timer);

        const timeTaken = (Date.now() - lwBzState.startTime) / 1000;
        document.querySelectorAll('.lw-blitz .opt-card').forEach((c) => c.classList.add('disabled'));

        const isCorrect = selectedOpt.correct;
        lwTrackAttempt('p1', 'flash-context-blitz', isCorrect);

        if (isCorrect) {
          LwBzAudio.playCorrect();
          cardEl.classList.add('correct');

          let gainedXP = 30 * lwBzState.combo;
          if (timeTaken <= 3.5) {
            gainedXP += 50;
            lwBzTriggerFastBadge();
          }

          lwBzState.xp += gainedXP;
          lwBzState.combo = Math.min(lwBzState.combo + 1, 4);

          lwBzShowFeedback(true, selectedOpt, qData, false);
        } else {
          LwBzAudio.playWrong();
          cardEl.classList.add('wrong');

          lwBzState.combo = 1;
          lwBzState.timeLeft = Math.max(0, lwBzState.timeLeft - 3.0);
          lwBzUpdateTimerUI();

          const container = document.getElementById('lw-bz-card');
          container.classList.add('timer-penalty-flash');
          setTimeout(() => container.classList.remove('timer-penalty-flash'), 350);

          qData.failCount++;
          let reinserted = false;

          if (qData.failCount < 3) {
            reinserted = true;
            const retryItem = { ...qData };
            const insertPos = Math.min(lwBzState.queueIdx + 2, lwBzState.queue.length);
            lwBzState.queue.splice(insertPos, 0, retryItem);
          }

          lwBzShowFeedback(false, selectedOpt, qData, reinserted);
        }

        lwBzUpdateHUD();
      }

      function lwBzHandleTimeout() {
        if (!lwBzState.canAnswer) return;
        lwBzState.canAnswer = false;
        clearInterval(lwBzState.timer);

        LwBzAudio.playWrong();
        lwBzState.combo = 1;
        lwBzUpdateHUD();
        lwTrackAttempt('p1', 'flash-context-blitz', false);

        document.querySelectorAll('.lw-blitz .opt-card').forEach((c) => c.classList.add('disabled'));

        const q = lwBzState.queue[lwBzState.queueIdx];
        q.failCount++;

        let reinserted = false;
        if (q.failCount < 3) {
          reinserted = true;
          const retryItem = { ...q };
          const insertPos = Math.min(lwBzState.queueIdx + 2, lwBzState.queue.length);
          lwBzState.queue.splice(insertPos, 0, retryItem);
        }

        const timeoutOpt = {
          text: 'Tempo Esgotado',
          whyWrong: 'O limite de 10 segundos terminou antes de escolher uma opção.',
        };

        lwBzShowFeedback(false, timeoutOpt, q, reinserted);
      }

      function lwBzTriggerFastBadge() {
        const badge = document.getElementById('lw-bz-fast-badge');
        badge.classList.add('show');
        setTimeout(() => badge.classList.remove('show'), 900);
      }

      function lwBzShowFeedback(isCorrect, selectedOpt, qData, reinserted) {
        const fbPanel = document.getElementById('lw-bz-feedback-panel');
        const fbTitle = document.getElementById('lw-bz-fb-title');
        const fbContent = document.getElementById('lw-bz-fb-content');

        fbTitle.innerHTML = isCorrect ? '✨ ACERTO! — ANÁLISE LINGUÍSTICA & NARRATIVA' : '❌ RESPOSTA INCORRETA — REVISÃO E FIXAÇÃO';
        fbTitle.style.color = isCorrect ? 'var(--bz-green)' : 'var(--bz-red)';

        let retryHtml = reinserted
          ? `<div class="retry-badge-info"><span>🔄 Repetição Ativa: Este termo retornará após a próxima pergunta (Tentativa ${qData.failCount}/2)</span></div>`
          : '';

        let errorBlock = !isCorrect
          ? `<div class="fb-block"><div class="fb-subtitle">⚠️ Por que a sua escolha ("${selectedOpt.text}") está incorreta?</div><div class="error-reason-box">${selectedOpt.whyWrong}</div></div>`
          : '';

        let examplesHTML = qData.examples
          .map((ex) => `<div class="example-box"><div class="example-en">🇬🇧 "${ex.en}"</div><div class="example-pt">🇧🇷 "${ex.pt}"</div></div>`)
          .join('');

        fbContent.innerHTML = `
          ${retryHtml}
          ${errorBlock}
          <div class="fb-block">
            <div class="fb-subtitle">💡 Gatilho Mental (Para Nunca Mais Errar)</div>
            <div class="memory-hook-box">${qData.memoryHook}</div>
          </div>
          <div class="fb-block">
            <div class="fb-subtitle">🔍 Formação da Expressão & Significados</div>
            <div class="breakdown-box">
              <div class="breakdown-item">📌 <strong>Palavras Isoladas:</strong> ${qData.linguisticBreakdown.isolated}</div>
              <div class="breakdown-item" style="margin-top:8px">🔗 <strong>Termo Combinado:</strong> ${qData.linguisticBreakdown.combined}</div>
            </div>
          </div>
          <div class="fb-block">
            <div class="fb-subtitle">📖 Contexto na História</div>
            <div class="fb-text">${qData.contextAnalysis}</div>
          </div>
          <div class="fb-block">
            <div class="fb-subtitle">💬 O Termo em Outros Contextos Práticos</div>
            ${examplesHTML}
          </div>
        `;

        fbPanel.style.display = 'block';

        // No celular, os cards de opção continuam ocupando espaço acima do
        // feedback (grid vira 1 coluna em telas estreitas), então o painel
        // nasce fora da área visível. Rola até ele automaticamente, com o
        // mesmo offset usado em scrollToCIContent() pra não ficar embaixo
        // da barra fixa do topo.
        const fbY = fbPanel.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: fbY, behavior: 'smooth' });
      }

      function lwBzAdvanceQuestion() {
        lwBzState.queueIdx++;
        lwBzRenderQuestion();
      }

      function lwBzUpdateHUD() {
        const xpEl = document.getElementById('lw-bz-xp');
        const comboEl = document.getElementById('lw-bz-combo');
        if (xpEl) xpEl.innerText = lwBzState.xp;
        if (comboEl) comboEl.innerText = lwBzState.combo + 'x';
      }

      function lwBzEndGame() {
        clearInterval(lwBzState.timer);
        document.getElementById('lw-bz-play-area').style.display = 'none';
        const endArea = document.getElementById('lw-bz-end-area');
        endArea.style.display = 'block';

        document.getElementById('lw-bz-end-stats').innerHTML = `
          Pontuação Final: <strong style="color:var(--bz-red);font-size:20px">${lwBzState.xp} XP</strong><br>
          Excelente retenção das nuances e expressões da cena!
        `;
      }

      function lwBzRestart() {
        lwBzState.xp = 0;
        lwBzState.combo = 1;
        lwBzInitQueue();
        lwBzUpdateHUD();

        document.getElementById('lw-bz-play-area').style.display = 'block';
        document.getElementById('lw-bz-end-area').style.display = 'none';
        lwBzRenderQuestion();
      }

      function lwBzInit() {
        clearInterval(lwBzState.timer);
        lwBzState = {
          queue: [],
          queueIdx: 0,
          xp: 0,
          combo: 1,
          timeLeft: 10.0,
          maxTime: 10.0,
          timer: null,
          canAnswer: true,
          startTime: 0,
        };
        lwBzInitQueue();
        lwBzRenderQuestion();
      }

      // ── LW FASE 1, JOGO 2 — "Sentence Repair: Manuscript Edition" ──
      // Cloze de reparo narrativo: cada cena mostra uma frase real do
      // piquenique com um trecho apagado (glow-slot) e 3 cartões de opção
      // (1 certa + 2 armadilhas). Sistema de vida (Coerência): +10% acerto,
      // -20% erro, alerta crítico entre 10-20%, reset total em 0%. Erros
      // voltam pro fim da fila (retried:true) até acertar. Bônus de XP em
      // dobro se terminar com Coerência > 50%.

      let lwSrQueue = [];
      let lwSrIdx = 0;
      let lwSrXP = 0;
      let lwSrRepaired = 0;
      let lwSrCoherence = 100;
      let lwSrCanChoose = true;
      let lwSrTotalOriginal = 0; // valor real definido em lwSrInit() ao carregar o jogo

      function lwRenderSentenceRepair(scene, content) {
        return `
          ${lwHeader('← Voltar', "ciGameState.lw.stage='p1-blitz';renderLivingWorlds();scrollToCIContent()", 'Jogo 2 · Sentence Repair (FASE 1 JOGO 2)')}
          <div class="lw-sr">
            <div class="container">
              <div class="hud-header">
                <div class="badge-mode">Sentence Repair — Manuscript Edition (FASE 1 JOGO 2)</div>
                <div class="hud-stats">
                  <div class="coherence-box">
                    <span>Coerência:</span>
                    <div class="coherence-bar-bg"><div class="coherence-bar-fill" id="sr-coherence-bar"></div></div>
                    <span id="sr-txt-coherence-val" style="color:var(--sr-ink);font-size:12px">100%</span>
                  </div>
                  <div class="stat-pill">⚡ XP: <span id="sr-txt-xp">0</span></div>
                  <div class="stat-pill">🎯 REPAROS: <span id="sr-txt-score">0/${content.phase1.srScenes.length}</span></div>
                </div>
              </div>

              <div id="sr-play-area">
                <div class="story-context-tag">
                  <span>${scene.title}</span>
                  <span class="retry-badge" id="sr-retry-tag" style="display:none">🔁 REPETIÇÃO DE REFORÇO</span>
                </div>

                <div class="scene-box" id="sr-narrative-container"></div>
                <div class="cards-grid" id="sr-options-container"></div>

                <div class="feedback-panel" id="sr-feedback-panel">
                  <div id="sr-critical-alert-container" style="display:none">
                    <div class="critical-alert-box">
                      <div class="critical-alert-title">⚠️ ESTADO CRÍTICO DE COERÊNCIA (<span id="sr-txt-crit-val">20%</span>)</div>
                      <div class="critical-alert-desc">
                        Sua integridade de sistema está extremamente baixa. Se você escolher <strong>continuar</strong> e cometer mais um erro, a Coerência chegará a <strong>0%</strong>, resultando em <strong>reset total do progresso e retorno à tela inicial</strong>.<br><br>
                        Deseja arriscar e prosseguir ou prefere recomeçar a jornada do zero com segurança agora?
                      </div>
                      <div class="critical-actions">
                        <button class="btn-critical-restart" onclick="lwSrRestart()">↺ Recomeçar Agora</button>
                        <button class="btn-critical-continue" onclick="lwSrDismissCriticalAlert()">⚠️ Assumir Risco e Continuar</button>
                      </div>
                    </div>
                  </div>

                  <div class="fb-title" id="sr-fb-title">✨ ANÁLISE DO REPARO NARRATIVO</div>
                  <div id="sr-error-container"></div>
                  <div id="sr-meaning-scope-container"></div>
                  <div class="mnemonic-img-box" id="sr-mnemonic-img-box" style="display:none"></div>

                  <div class="fb-tabs-nav">
                    <button class="tab-btn active" onclick="lwSrSwitchTab('breakdown')">🔍 Raio-X Literário</button>
                    <button class="tab-btn" onclick="lwSrSwitchTab('trap')">🧠 Armadilha Mental</button>
                  </div>
                  <div class="tab-content active" id="sr-tab-breakdown"><div class="breakdown-box" id="sr-content-breakdown"></div></div>
                  <div class="tab-content" id="sr-tab-trap"><div class="mind-trap-box" id="sr-content-trap"></div></div>

                  <button class="btn-next-step" id="sr-btn-next-step" onclick="lwSrNextScene()">Próxima Cena ➔</button>
                </div>
              </div>

              <div class="modal-end" id="sr-end-area">
                <div style="font-size:48px;margin-bottom:12px">🏆</div>
                <h2 style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:26px;color:var(--sr-ink);margin-bottom:12px">Cenas Restauradas com Sucesso!</h2>
                <p style="color:var(--sr-ink-muted);font-size:15px;line-height:1.6" id="sr-end-stats"></p>
                <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px">
                  <button class="btn-next-step" style="background:var(--sr-red)" onclick="lwSrRestart()">Restaurar Novamente ↺</button>
                  <button class="btn-next-step" style="background:#1e293b" onclick="ciGameState.lw.stage='p1-sorter';renderLivingWorlds();scrollToCIContent()">Continuar pra Fase 1 →</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      function lwSrInit() {
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const srScenes = (sceneContent && sceneContent.phase1 && sceneContent.phase1.srScenes) || [];
        lwSrQueue = srScenes.map((s) => ({ ...s, retried: false }));
        lwSrIdx = 0;
        lwSrXP = 0;
        lwSrRepaired = 0;
        lwSrCoherence = 100;
        lwSrCanChoose = true;
        lwSrTotalOriginal = srScenes.length;
        lwSrLoadScene();
      }

      function lwSrLoadScene() {
        lwSrCanChoose = true;
        const scene = lwSrQueue[lwSrIdx];
        document.getElementById('sr-feedback-panel').style.display = 'none';
        document.getElementById('sr-critical-alert-container').style.display = 'none';

        lwSrUpdateCoherenceHUD();
        document.getElementById('sr-retry-tag').style.display = scene.retried ? 'inline-block' : 'none';

        const container = document.getElementById('sr-narrative-container');
        container.innerHTML = `${scene.before}<span class="glow-slot" id="sr-narrative-slot">${scene.placeholder}</span>${scene.after}`;

        const optsContainer = document.getElementById('sr-options-container');
        optsContainer.innerHTML = '';
        const shuffled = shuffleArr(scene.options.slice());
        shuffled.forEach((opt) => {
          const card = document.createElement('div');
          card.className = 'opt-card';
          card.innerText = opt.word;
          card.onclick = () => lwSrSelectOption(card, opt, scene);
          optsContainer.appendChild(card);
        });
      }

      function lwSrSelectOption(cardEl, selectedOpt, scene) {
        if (!lwSrCanChoose) return;
        lwSrCanChoose = false;

        const slot = document.getElementById('sr-narrative-slot');
        slot.innerText = selectedOpt.word;
        document.querySelectorAll('.lw-sr .opt-card').forEach((c) => c.classList.add('disabled'));

        lwTrackAttempt('p1', 'sentence-repair', selectedOpt.correct);

        if (selectedOpt.correct) {
          slot.className = 'glow-slot filled-correct';
          lwSrXP += 150;
          if (!scene.retried) lwSrRepaired++;
          lwSrCoherence = Math.min(100, lwSrCoherence + 10);
          lwSrUpdateCoherenceHUD();
          lwSrUpdateHUD();
          lwSrShowFeedback(true, selectedOpt, scene);
        } else {
          slot.className = 'glow-slot filled-wrong';
          lwSrCoherence = Math.max(0, lwSrCoherence - 20);
          lwSrUpdateCoherenceHUD();

          if (lwSrCoherence <= 0) {
            setTimeout(() => {
              alert('💥 COERÊNCIA ZERADA (0%)!\n\nSua integridade de sistema colapsou. Como você continuou sem coerência, todo o progresso do jogo foi perdido e você voltará ao início.');
              lwSrRestart();
            }, 300);
            return;
          }

          if (!scene.retried) lwSrQueue.push({ ...scene, retried: true });
          lwSrShowFeedback(false, selectedOpt, scene);
        }
      }

      function lwSrUpdateCoherenceHUD() {
        const bar = document.getElementById('sr-coherence-bar');
        const txtVal = document.getElementById('sr-txt-coherence-val');
        bar.style.width = `${lwSrCoherence}%`;
        txtVal.innerText = `${lwSrCoherence}%`;
        if (lwSrCoherence <= 20) {
          bar.style.backgroundColor = 'var(--sr-red)';
          txtVal.style.color = 'var(--sr-red)';
        } else if (lwSrCoherence <= 50) {
          bar.style.backgroundColor = 'var(--sr-gold)';
          txtVal.style.color = 'var(--sr-gold)';
        } else {
          bar.style.backgroundColor = 'var(--sr-green)';
          txtVal.style.color = 'var(--sr-ink)';
        }
      }

      function lwSrShowFeedback(isCorrect, selectedOpt, scene) {
        const fbPanel = document.getElementById('sr-feedback-panel');
        const fbTitle = document.getElementById('sr-fb-title');
        const errContainer = document.getElementById('sr-error-container');
        const scopeContainer = document.getElementById('sr-meaning-scope-container');
        const imgBox = document.getElementById('sr-mnemonic-img-box');
        const critContainer = document.getElementById('sr-critical-alert-container');
        const btnNext = document.getElementById('sr-btn-next-step');

        fbTitle.innerHTML = isCorrect ? '✨ REPARO NARRATIVO PERFEITO!' : '❌ QUEBRA DE HARMONIA NARRATIVA';
        fbTitle.style.color = isCorrect ? 'var(--sr-green)' : 'var(--sr-red)';

        if (lwSrCoherence >= 10 && lwSrCoherence <= 20) {
          document.getElementById('sr-txt-crit-val').innerText = `${lwSrCoherence}%`;
          critContainer.style.display = 'block';
          btnNext.style.display = 'none';
        } else {
          critContainer.style.display = 'none';
          btnNext.style.display = 'inline-flex';
        }

        if (isCorrect) {
          errContainer.innerHTML = '';
          const scopeClass = scene.meaningType.isMultiple ? 'multiple' : 'single';
          scopeContainer.style.display = 'block';
          scopeContainer.innerHTML = `
            <div class="meaning-scope-card ${scopeClass}">
              <div class="meaning-scope-header">${scene.meaningType.title}</div>
              <div>${scene.meaningType.baseDescription}</div>
              <div style="margin-top:6px;border-top:1px dotted rgba(0,0,0,0.15);padding-top:6px">${scene.meaningType.formDescription}</div>
            </div>
          `;
          if (scene.image) {
            imgBox.style.display = 'block';
            imgBox.innerHTML = `<div class="mnemonic-img-title">"${scene.imgTitle}"</div><img src="${scene.image}" alt="${scene.imgTitle}" style="max-width:100%;max-height:280px;border-radius:6px;object-fit:contain" onerror="this.parentElement.style.display='none'" />`;
          } else {
            imgBox.style.display = 'none';
            imgBox.innerHTML = '';
          }
        } else {
          scopeContainer.style.display = 'none';
          scopeContainer.innerHTML = '';
          imgBox.style.display = 'none';
          imgBox.innerHTML = '';
          errContainer.innerHTML = `<div class="error-reason-box">${selectedOpt.whyWrong}</div>`;
        }

        const exHTML = scene.breakdown.examples
          .map((e) => `<div class="example-item"><div class="tag">${e.tag}</div><div class="eng-phrase">🇬🇧 ${e.eng}</div><div class="pt-phrase">🇧🇷 ${e.pt}</div></div>`)
          .join('');
        document.getElementById('sr-content-breakdown').innerHTML = `
          <div class="breakdown-analysis-text">${scene.breakdown.analysis}</div>
          <div style="font-weight:700;color:var(--sr-ink);margin-bottom:8px">💡 Uso em Outros Estilos de Frases (Eng/Pt-Br):</div>
          <div class="example-list">${exHTML}</div>
        `;
        document.getElementById('sr-content-trap').innerHTML = scene.mindTrap;

        lwSrSwitchTab('breakdown');
        fbPanel.style.display = 'block';
      }

      function lwSrDismissCriticalAlert() {
        document.getElementById('sr-critical-alert-container').style.display = 'none';
        document.getElementById('sr-btn-next-step').style.display = 'inline-flex';
      }

      function lwSrSwitchTab(tabName) {
        const btns = document.querySelectorAll('.lw-sr .tab-btn');
        btns.forEach((b) => b.classList.remove('active'));
        document.getElementById('sr-tab-breakdown').classList.remove('active');
        document.getElementById('sr-tab-trap').classList.remove('active');
        if (tabName === 'breakdown') {
          btns[0].classList.add('active');
          document.getElementById('sr-tab-breakdown').classList.add('active');
        } else {
          btns[1].classList.add('active');
          document.getElementById('sr-tab-trap').classList.add('active');
        }
      }

      function lwSrUpdateHUD() {
        document.getElementById('sr-txt-xp').innerText = lwSrXP;
        document.getElementById('sr-txt-score').innerText = `${lwSrRepaired}/${lwSrTotalOriginal}`;
      }

      function lwSrNextScene() {
        lwSrIdx++;
        if (lwSrIdx < lwSrQueue.length) {
          lwSrLoadScene();
          return;
        }
        document.getElementById('sr-play-area').style.display = 'none';
        const endArea = document.getElementById('sr-end-area');
        endArea.style.display = 'block';
        const srScene = LW_SCENES.find((s) => s.id === ciGameState.lw.sceneId);

        let finalXP = lwSrXP;
        let bonusMessage;
        if (lwSrCoherence > 50) {
          finalXP = lwSrXP * 2;
          bonusMessage = `<div style="background:var(--sr-green-bg);border:1px solid var(--sr-green-border);color:var(--sr-green);border-radius:6px;padding:12px;margin:16px 0;font-weight:700">🔥 BÔNUS DE RETENÇÃO CONQUISTADO! (Coerência de ${lwSrCoherence}% &gt; 50%)<br>Você sustentou uma alta coerência no sistema e manteve seu XP dobrado: <span style="font-size:22px">${finalXP} XP</span> (Base: ${lwSrXP} XP x 2)!</div>`;
        } else {
          bonusMessage = `<div style="background:var(--sr-gold-bg);border:1px solid var(--sr-gold-border);color:var(--sr-gold);border-radius:6px;padding:12px;margin:16px 0">⚠️ Coerência Final: <strong>${lwSrCoherence}%</strong> (Para dobrar todo o XP ganho no jogo, termine com mais de 50% de vida).</div>`;
        }
        lwSrXP = finalXP; // persiste o XP já com bônus aplicado (alimenta o total global da Fase 1)

        document.getElementById('sr-end-stats').innerHTML = `
          Você completou a restauração das frases de <strong>${srScene ? srScene.title : 'da cena'}</strong>!<br>
          Reparos Perfeitos na 1ª tentativa: <strong>${lwSrRepaired}/${lwSrTotalOriginal}</strong><br>
          Coerência/Vida Final Mantida: <strong>${lwSrCoherence}%</strong><br>
          ${bonusMessage}
        `;
      }

      function lwSrRestart() {
        document.getElementById('sr-play-area').style.display = 'block';
        document.getElementById('sr-end-area').style.display = 'none';
        lwSrInit();
      }


      // ── LW FASE 1, JOGO 3 — "Picnic Sorter" (substitui o antigo category-match com reset punitivo) ──

      let lwSorterState = {
        lives: 3,
        combo: 0,
        xp: 0,
        items: [],
        selectedId: null,
        autoCloseTimer: null,
      };

      function lwRenderSorter(scene, content) {
        return `
        <div class="lw-sorter">
          <div class="sorter-container">
            <div class="hud-header">
              <div class="badge-mode">🧺 ${(content.phase1.sorterTitle) || 'Sorter'} — XP Edition (FASE 1 JOGO 3)</div>
              <div class="hud-stats">
                <div class="hud-badge hud-xp">⭐ <span id="lw-srt-xp">0</span> XP</div>
                <div class="hud-badge hud-combo" id="lw-srt-combo-hud">🔥 Combo x<span id="lw-srt-combo">0</span></div>
                <div class="hud-lives" id="lw-srt-lives-hud">❤️ ❤️ ❤️</div>
              </div>
            </div>

            <div style="margin-bottom:14px">
              <button onclick="ciGameState.lw.stage='p1-read';renderLivingWorlds();scrollToCIContent()" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--srt-ink-light);background:none;border:none;cursor:pointer;padding:2px 0">← Voltar pro texto</button>
            </div>

            <div id="lw-srt-play-area">
              <div class="instructions-box">
                <span id="lw-srt-instruction">👇 1º Toque em um card abaixo para selecionar.</span>
                <span id="lw-srt-progress" style="font-weight: 700; color: var(--srt-gold);">0 / 8 Posicionados</span>
              </div>

              <div class="categories-grid">
                ${(
                  (content.phase1.sorterCategories) || [
                    { key: 'FOOD', icon: '🍏', label: 'FOOD (Comidas & Bebidas)' },
                    { key: 'ACTION', icon: '⚡', label: 'ACTION (Ações & Verbos)' },
                    { key: 'CHARACTER', icon: '🛶', label: 'CHARACTER (Personagens)' },
                    { key: 'EXPRESSION', icon: '💬', label: 'EXPRESSION (Expressões)' },
                  ]
                )
                  .map(
                    (c) => `
                <div class="category-box" id="lw-srt-cat-${c.key}" onclick="lwSorterSelectCategory('${c.key}')">
                  <div class="category-header">${c.icon} ${c.label}</div>
                  <div class="category-items-container" id="lw-srt-container-${c.key}"></div>
                </div>`
                  )
                  .join('')}
              </div>

              <div class="deck-section">
                <div class="deck-title">🎴 Deck de Itens para Classificar:</div>
                <div class="deck-cards-flex" id="lw-srt-deck-container"></div>
              </div>
            </div>

            <div class="reward-popup-overlay" id="lw-srt-reward-popup">
              <div class="reward-card">
                <div class="reward-tag">✨ Excelente Retenção!</div>
                <div class="reward-xp-badge" id="lw-srt-pop-xp">+15 XP</div>
                <div class="reward-en" id="lw-srt-pop-en">cold chicken</div>
                <div class="reward-pt" id="lw-srt-pop-pt">🇧🇷 frango frio</div>
                <div class="reward-context" id="lw-srt-pop-context"></div>
                <button class="btn-reward-close" onclick="lwSorterCloseReward()">Continuar ➔</button>
              </div>
            </div>

            <div class="end-modal" id="lw-srt-modal-win">
              <div style="font-size: 48px; margin-bottom: 10px">🏆</div>
              <h2 style="font-family:'Libre Caslon Text', 'Playfair Display',serif; font-size: 26px; margin-bottom: 8px">${(content.phase1.sorterWinTitle) || 'Tudo Organizado!'}</h2>
              <p style="color: var(--srt-ink-muted); font-size: 15px">Você dominou o vocabulário e garantiu um bônus de <strong>+50 XP</strong>!</p>
              <button class="btn-action" onclick="lwSorterFullReset()">Jogar Novamente ↺</button>
              <button class="btn-action" style="background:var(--srt-gold);margin-left:8px" onclick="ciGameState.lw.stage='p1-matcher';renderLivingWorlds();scrollToCIContent()">Continuar →</button>
            </div>

            <div class="end-modal" id="lw-srt-modal-checkpoint">
              <div style="font-size: 48px; margin-bottom: 10px">🛡️</div>
              <h2 style="font-family:'Libre Caslon Text', 'Playfair Display',serif; font-size: 26px; color: var(--srt-gold); margin-bottom: 8px">Checkpoint Ativado!</h2>
              <p style="color: var(--srt-ink-muted); font-size: 15px; line-height: 1.5; max-width: 480px; margin: 0 auto">
                Suas 3 vidas acabaram, mas <strong>seu XP acumulado e seus acertos permanecem intactos</strong>!<br>
                Recarregamos suas 3 vidas para você terminar o desafio.
              </p>
              <button class="btn-action" style="background: var(--srt-gold)" onclick="lwSorterContinueCheckpoint()">Continuar com Vidas Cheias 🔄</button>
            </div>
          </div>
        </div>`;
      }

      function lwSorterInit() {
        clearTimeout(lwSorterState.autoCloseTimer);
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const sorterItems = (sceneContent && sceneContent.phase1 && sceneContent.phase1.sorterItems) || [];
        lwSorterState = {
          lives: 3,
          combo: 0,
          xp: 0,
          items: JSON.parse(JSON.stringify(sorterItems)),
          selectedId: null,
          autoCloseTimer: null,
        };
        lwSorterState.items.sort(() => Math.random() - 0.5);

        const winEl = document.getElementById('lw-srt-modal-win');
        const checkEl = document.getElementById('lw-srt-modal-checkpoint');
        const playEl = document.getElementById('lw-srt-play-area');
        if (winEl) winEl.style.display = 'none';
        if (checkEl) checkEl.style.display = 'none';
        if (playEl) playEl.style.display = 'block';

        const sorterCategories = (sceneContent && sceneContent.phase1 && sceneContent.phase1.sorterCategories) || [
          { key: 'FOOD' },
          { key: 'ACTION' },
          { key: 'CHARACTER' },
          { key: 'EXPRESSION' },
        ];
        sorterCategories.forEach((c) => {
          const el = document.getElementById('lw-srt-container-' + c.key);
          if (el) el.innerHTML = '';
        });

        lwSorterRenderDeck();
        lwSorterUpdateHUD();
      }

      function lwSorterRenderDeck() {
        const deck = document.getElementById('lw-srt-deck-container');
        if (!deck) return;
        deck.innerHTML = '';

        lwSorterState.items.forEach((item) => {
          if (!item.placed) {
            const card = document.createElement('div');
            const isSelected = lwSorterState.selectedId === item.id;
            card.className = `touch-card ${isSelected ? 'selected' : ''}`;
            card.id = 'lw-srt-' + item.id;
            card.innerText = item.en;
            card.onclick = () => lwSorterCardClick(item.id);
            deck.appendChild(card);
          }
        });

        document.querySelectorAll('.lw-sorter .category-box').forEach((box) => {
          box.classList.toggle('waiting-selection', !!lwSorterState.selectedId);
        });

        const instructionTxt = document.getElementById('lw-srt-instruction');
        if (lwSorterState.selectedId) {
          const selectedItem = lwSorterState.items.find((i) => i.id === lwSorterState.selectedId);
          instructionTxt.innerHTML = `👉 Toque na <strong>categoria</strong> para enviar: <span style="color:var(--srt-gold)">"${selectedItem.en}"</span>`;
        } else {
          instructionTxt.innerText = '👇 1º Toque em um card abaixo para selecionar.';
        }
      }

      function lwSorterCardClick(id) {
        lwSorterState.selectedId = lwSorterState.selectedId === id ? null : id;
        lwSorterRenderDeck();
      }

      function lwSorterSelectCategory(targetCategory) {
        if (!lwSorterState.selectedId) return;

        const item = lwSorterState.items.find((i) => i.id === lwSorterState.selectedId);
        if (!item || item.placed) return;

        if (item.category === targetCategory) {
          item.placed = true;
          lwSorterState.combo++;
          lwTrackAttempt('p1', 'picnic-sorter', true);

          const earnedXp = 10 + (lwSorterState.combo > 1 ? lwSorterState.combo * 5 : 0);
          lwSorterState.xp += earnedXp;

          lwSorterLockItem(item, targetCategory);
          lwSorterOpenReward(item, earnedXp);
          lwSorterState.selectedId = null;
          lwSorterCheckWin();
        } else {
          lwSorterState.lives--;
          lwSorterState.combo = 0;
          lwTrackAttempt('p1', 'picnic-sorter', false);
          lwSorterShakeCard(lwSorterState.selectedId);

          const livesHUD = document.getElementById('lw-srt-lives-hud');
          livesHUD.classList.add('shake');
          setTimeout(() => livesHUD.classList.remove('shake'), 400);

          lwSorterState.selectedId = null;

          if (lwSorterState.lives <= 0) {
            setTimeout(lwSorterShowCheckpoint, 500);
          }
        }

        lwSorterRenderDeck();
        lwSorterUpdateHUD();
      }

      function lwSorterLockItem(item, category) {
        const container = document.getElementById('lw-srt-container-' + category);
        const card = document.createElement('div');
        card.className = 'placed-card';
        card.innerHTML = `<span class="placed-en">✓ ${item.en}</span><span class="placed-pt">🇧🇷 ${item.pt}</span>`;
        container.appendChild(card);
      }

      function lwSorterShakeCard(id) {
        const cardEl = document.getElementById('lw-srt-' + id);
        if (cardEl) {
          cardEl.classList.add('shake-error');
          setTimeout(() => cardEl.classList.remove('shake-error'), 450);
        }
      }

      function lwSorterOpenReward(item, earnedXp) {
        document.getElementById('lw-srt-pop-en').innerText = item.en;
        document.getElementById('lw-srt-pop-pt').innerText = `🇧🇷 ${item.pt}`;
        document.getElementById('lw-srt-pop-context').innerText = item.context;
        document.getElementById('lw-srt-pop-xp').innerText = `+${earnedXp} XP ${lwSorterState.combo > 1 ? '🔥 BÔNUS' : ''}`;

        const popup = document.getElementById('lw-srt-reward-popup');
        popup.style.display = 'flex';

        clearTimeout(lwSorterState.autoCloseTimer);
        lwSorterState.autoCloseTimer = setTimeout(lwSorterCloseReward, 2200);
      }

      function lwSorterCloseReward() {
        clearTimeout(lwSorterState.autoCloseTimer);
        const popup = document.getElementById('lw-srt-reward-popup');
        if (popup) popup.style.display = 'none';
      }

      function lwSorterUpdateHUD() {
        const xpEl = document.getElementById('lw-srt-xp');
        if (xpEl) xpEl.innerText = lwSorterState.xp;

        const hearts = '❤️ '.repeat(Math.max(0, lwSorterState.lives));
        const livesEl = document.getElementById('lw-srt-lives-hud');
        if (livesEl) livesEl.innerText = hearts || '💀';

        const comboHud = document.getElementById('lw-srt-combo-hud');
        if (comboHud) {
          if (lwSorterState.combo >= 2) {
            comboHud.style.display = 'inline-flex';
            document.getElementById('lw-srt-combo').innerText = lwSorterState.combo;
          } else {
            comboHud.style.display = 'none';
          }
        }

        const placedCount = lwSorterState.items.filter((i) => i.placed).length;
        const progressEl = document.getElementById('lw-srt-progress');
        if (progressEl) progressEl.innerText = `${placedCount} / ${lwSorterState.items.length} Posicionados`;
      }

      function lwSorterCheckWin() {
        const allPlaced = lwSorterState.items.every((i) => i.placed);
        if (allPlaced) {
          lwSorterState.xp += 50;
          lwSorterUpdateHUD();
          setTimeout(() => {
            document.getElementById('lw-srt-play-area').style.display = 'none';
            document.getElementById('lw-srt-modal-win').style.display = 'block';
          }, 500);
        }
      }

      function lwSorterShowCheckpoint() {
        document.getElementById('lw-srt-play-area').style.display = 'none';
        document.getElementById('lw-srt-modal-checkpoint').style.display = 'block';
      }

      function lwSorterContinueCheckpoint() {
        lwSorterState.lives = 3;
        lwSorterState.combo = 0;
        lwSorterState.selectedId = null;
        lwSorterState.items.sort(() => Math.random() - 0.5);

        document.getElementById('lw-srt-modal-checkpoint').style.display = 'none';
        document.getElementById('lw-srt-play-area').style.display = 'block';

        lwSorterRenderDeck();
        lwSorterUpdateHUD();
      }

      function lwSorterFullReset() {
        lwSorterInit();
      }


      // ── LW FASE 1, JOGO 4 — "Mole & Rat Literary Scene Matcher" (substitui o antigo image-choice) ──

      let lwMatcherState = {
        queue: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        pos: 0,
        xp: 0,
      };

      function lwRenderMatcher(scene, content) {
        return `
        <div class="lw-matcher">
          <div class="game-card">
            <div class="hud">
              <span class="hud-title">📖 Mole & Rat — Literary Scene Matcher (FASE 1 JOGO 4)</span>
              <div class="hud-stats">
                <span class="hud-badge" id="lw-mtc-queue-counter">Cena 1 / 12</span>
                <span class="hud-badge">⭐ <span id="lw-mtc-xp-val">0</span> XP</span>
              </div>
            </div>

            <div style="margin-bottom:14px">
              <button onclick="ciGameState.lw.stage='p1-read';renderLivingWorlds();scrollToCIContent()" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--mtc-ink-muted);background:none;border:none;cursor:pointer;padding:2px 0">← Voltar pro texto</button>
            </div>

            <div class="image-wrapper">
              <img id="lw-mtc-scene-img" src="" alt="Cena da história">
            </div>

            <div class="passage-box" id="lw-mtc-passage"></div>

            <div class="options-label">Selecione a expressão exata do trecho:</div>
            <div class="options-grid" id="lw-mtc-options"></div>

            <div class="feedback-panel" id="lw-mtc-feedback"></div>

            <button class="btn-next" id="lw-mtc-next-btn" onclick="lwMatcherNext()">Próxima Cena ➔</button>
          </div>
        </div>`;
      }

      function lwMatcherInit() {
        lwMatcherState = { queue: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], pos: 0, xp: 0 };
        lwMatcherLoadScene();
      }

      function lwMatcherLoadScene() {
        const sceneId = lwMatcherState.queue[lwMatcherState.pos];
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const matcherData = (sceneContent && sceneContent.phase1 && sceneContent.phase1.matcherData) || [];
        const data = matcherData.find((s) => s.id === sceneId);

        const counterEl = document.getElementById('lw-mtc-queue-counter');
        if (!counterEl) return;
        counterEl.innerText = `Cena ${lwMatcherState.pos + 1} / ${lwMatcherState.queue.length}`;
        document.getElementById('lw-mtc-scene-img').src = data.defaultImg;

        const panel = document.getElementById('lw-mtc-feedback');
        panel.style.display = 'none';
        panel.className = 'feedback-panel';
        document.getElementById('lw-mtc-next-btn').style.display = 'none';

        const passageBox = document.getElementById('lw-mtc-passage');
        passageBox.innerHTML = `${data.beforeText}<span class="blank-target" id="lw-mtc-blank-slot">_____</span>${data.afterText}`;

        const optionsGrid = document.getElementById('lw-mtc-options');
        optionsGrid.innerHTML = '';

        let allOptions = [data.correctPhrase, ...Object.keys(data.wrongDetails)];
        allOptions.sort(() => Math.random() - 0.5);

        allOptions.forEach((optionText) => {
          const btn = document.createElement('button');
          btn.className = 'opt-btn';
          btn.innerText = `"${optionText}"`;
          btn.onclick = () => lwMatcherChoice(btn, optionText, data);
          optionsGrid.appendChild(btn);
        });
      }

      function lwMatcherChoice(selectedBtn, chosenText, data) {
        const allBtns = document.querySelectorAll('.lw-matcher .opt-btn');
        allBtns.forEach((b) => (b.style.pointerEvents = 'none'));

        const blankSlot = document.getElementById('lw-mtc-blank-slot');
        const panel = document.getElementById('lw-mtc-feedback');

        const isCorrect = chosenText === data.correctPhrase;
        lwTrackAttempt('p1', 'scene-matcher', isCorrect);

        if (isCorrect) {
          selectedBtn.classList.add('correct');
          blankSlot.innerText = chosenText;
          blankSlot.style.color = 'var(--mtc-green)';

          lwMatcherState.xp += 20;
          document.getElementById('lw-mtc-xp-val').innerText = lwMatcherState.xp;

          panel.className = 'feedback-panel feedback-positive';
          panel.style.display = 'block';
          panel.innerHTML = `
            <div class="feedback-header">
              <span>✨ RESPOSTA CORRETA!</span>
              <span class="xp-tag xp-gain">+20 XP</span>
            </div>
            <div style="margin-bottom: 6px"><strong>${data.literal}</strong></div>
            <div>${data.meaning}</div>
            <div class="memory-hook-box">${data.hook}</div>
          `;
        } else {
          selectedBtn.classList.add('wrong');
          blankSlot.innerText = chosenText;
          blankSlot.style.color = 'var(--mtc-red)';

          lwMatcherState.xp = Math.max(0, lwMatcherState.xp - 10);
          document.getElementById('lw-mtc-xp-val').innerText = lwMatcherState.xp;

          const wrongInfo = data.wrongDetails[chosenText];

          const currentSceneId = lwMatcherState.queue[lwMatcherState.pos];
          const reinsertPos = lwMatcherState.pos + 2;

          if (reinsertPos >= lwMatcherState.queue.length) {
            lwMatcherState.queue.push(currentSceneId);
          } else {
            lwMatcherState.queue.splice(reinsertPos, 0, currentSceneId);
          }

          panel.className = 'feedback-panel feedback-negative';
          panel.style.display = 'block';
          panel.innerHTML = `
            <div class="feedback-header">
              <span>🚨 ANÁLISE DETALHADA DO ERRO</span>
              <span class="xp-tag xp-loss">-10 XP</span>
            </div>
            <div class="error-dossier">
              <div class="error-row">
                🔴 <strong>O que você marcou:</strong> "${chosenText}" (Significa: <em>${wrongInfo.meaning}</em>).
              </div>
              <div class="error-row">
                🤪 <strong>Por que não encaixa:</strong> ${wrongInfo.absurdity}
              </div>
              <div class="error-row" style="border-left-color: var(--mtc-gold)">
                🎯 <strong>Pista para a próxima:</strong> ${wrongInfo.hint}
              </div>
            </div>
            <div class="repeat-alert">
              🔄 REPETIÇÃO ESPAÇADA: Esta mesma cena vai reaparecer daqui a 2 cartas para você testar com a pista correta!
            </div>
          `;
        }

        document.getElementById('lw-mtc-next-btn').style.display = 'block';
      }

      function lwMatcherNext() {
        lwMatcherState.pos++;
        if (lwMatcherState.pos < lwMatcherState.queue.length) {
          lwMatcherLoadScene();
        } else {
          lwMatcherShowComplete();
        }
      }

      function lwMatcherShowComplete() {
        const card = document.querySelector('.lw-matcher .game-card');
        card.innerHTML = `
          <div style="text-align:center;padding:20px 0">
            <div style="font-size:48px;margin-bottom:10px">🎉</div>
            <h2 style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:24px;color:var(--mtc-ink);margin-bottom:10px">Excelente! Você dominou 100% das 12 expressões literárias de Mole & Rat!</h2>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:var(--mtc-gold);margin-bottom:20px">⭐ ${lwMatcherState.xp} XP final</div>
            <button class="btn-next" style="display:inline-block;width:auto;padding:12px 26px" onclick="renderLivingWorlds()">Jogar Novamente ↺</button>
            <button class="btn-next" style="display:inline-block;width:auto;padding:12px 26px;background:#1e293b;margin-left:8px" onclick="ciGameState.lw.stage='p1-vcm';renderLivingWorlds();scrollToCIContent()">Continuar pra Fase 1 →</button>
          </div>
        `;
      }

      // ── LW FASE 1, JOGO 5 — "Verb Context Matcher" ──
      // 18 verbos/expressões do piquenique. Cada rodada mostra o verbo em
      // inglês + categoria gramatical, e 3 frases em português embaralhadas
      // (1 tradução certa + 2 armadilhas que na verdade traduzem OUTRO verbo
      // do texto). Dica opcional (-5 XP) revela o trecho original em inglês.
      // Erro: -10 XP + reinsere o verbo 2 posições à frente na fila (repetição
      // espaçada de verdade) + dossiê explicando o que a frase errada
      // realmente traduz.

      let lwVcmQueue = [];
      let lwVcmPos = 0;
      let lwVcmXP = 0;

      function lwRenderVcm(scene, content) {
        return `
          ${lwHeader('← Voltar', "ciGameState.lw.stage='p1-matcher';renderLivingWorlds();scrollToCIContent()", 'Jogo 5 · Verb Context Matcher (FASE 1 JOGO 5)')}
          <div class="lw-vcm">
            <div class="game-card">
              <canvas id="vcm-confetti-canvas"></canvas>
              <div class="hud">
                <span class="hud-title">⚡ Mole & Rat — Verb Context Matcher (FASE 1 JOGO 5)</span>
                <div class="hud-stats">
                  <span class="hud-badge" id="vcm-queue-counter">Verbo 1 / ${content.phase1.vcmVerbs.length}</span>
                  <span class="hud-badge">⭐ <span id="vcm-xp-val">0</span> XP</span>
                </div>
              </div>
              <div class="progress-bar-container"><div class="progress-bar-fill" id="vcm-progress-bar"></div></div>
              <div class="target-verb-box">
                <div class="category-tag" id="vcm-category-tag">PHRASAL VERB</div>
                <div class="target-verb-label">Verbo / Expressão em Inglês:</div>
                <div class="target-verb-text" id="vcm-target-verb"></div>
                <div><button class="btn-hint" id="vcm-hint-btn" onclick="lwVcmUseHint()">💡 Pedir Dica de Contexto (-5 XP)</button></div>
                <div class="hint-box" id="vcm-hint-box"></div>
              </div>
              <div class="options-label">Qual das frases em Português contém a tradução exata deste verbo no contexto do texto?</div>
              <div class="sentences-grid" id="vcm-sentences-container"></div>
              <div class="feedback-panel" id="vcm-feedback-panel"></div>
              <button class="btn-next" id="vcm-next-btn" onclick="lwVcmNext()">Próximo Verbo ➔</button>
              <div class="win-modal" id="vcm-win-modal">
                <div style="font-size:50px;margin-bottom:10px">🏆</div>
                <h2>MASTER OF VERBS — 100% PERFECT!</h2>
                <p style="font-size:15px;color:var(--vcm-ink-muted);margin-bottom:20px">
                  Você dominou todos os 18 verbos e expressões do texto de <em>Mole &amp; Rat</em>!<br>
                  Pontuação Final Conquistada: <strong style="color:var(--vcm-gold)" id="vcm-final-xp">0 XP</strong>
                </p>
                <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                  <button class="btn-next" style="display:inline-block;width:auto;padding:12px 22px" onclick="lwVcmRestart()">Jogar Novamente 🔄</button>
                  <button class="btn-next" style="display:inline-block;width:auto;padding:12px 22px;background:#1e293b" onclick="ciGameState.lw.stage='p1-report';renderLivingWorlds();scrollToCIContent()">Continuar pra Fase 1 →</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      function lwVcmInit() {
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const vcmVerbs = (sceneContent && sceneContent.phase1 && sceneContent.phase1.vcmVerbs) || [];
        lwVcmQueue = Array.from({ length: vcmVerbs.length }, (_, i) => i + 1);
        lwVcmPos = 0;
        lwVcmXP = 0;
        lwVcmLoadCard();
      }

      function lwVcmLoadCard() {
        const verbId = lwVcmQueue[lwVcmPos];
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const vcmVerbs = (sceneContent && sceneContent.phase1 && sceneContent.phase1.vcmVerbs) || [];
        const data = vcmVerbs.find((v) => v.id === verbId);

        document.getElementById('vcm-queue-counter').innerText = `Verbo ${lwVcmPos + 1} / ${lwVcmQueue.length}`;
        document.getElementById('vcm-progress-bar').style.width = `${(lwVcmPos / lwVcmQueue.length) * 100}%`;
        document.getElementById('vcm-category-tag').innerText = data.category;
        document.getElementById('vcm-target-verb').innerText = data.verbEn;

        const hintBtn = document.getElementById('vcm-hint-btn');
        const hintBox = document.getElementById('vcm-hint-box');
        hintBtn.disabled = false;
        hintBtn.innerText = '💡 Pedir Dica de Contexto (-5 XP)';
        hintBox.style.display = 'none';
        hintBox.innerText = '';

        const panel = document.getElementById('vcm-feedback-panel');
        panel.style.display = 'none';
        panel.className = 'feedback-panel';
        document.getElementById('vcm-next-btn').style.display = 'none';

        const container = document.getElementById('vcm-sentences-container');
        container.innerHTML = '';

        const options = shuffleArr([
          { text: data.correctSentence, isCorrect: true },
          ...data.distractors.map((d) => ({ text: d.sentence, isCorrect: false, info: d })),
        ]);

        options.forEach((opt) => {
          const card = document.createElement('div');
          card.className = 'sentence-card';
          card.innerText = `"${opt.text}"`;
          card.onclick = () => lwVcmHandleChoice(card, opt, data);
          container.appendChild(card);
        });
      }

      function lwVcmUseHint() {
        const sceneContent = LW_SCENE_CONTENT[ciGameState.lw.sceneId];
        const vcmVerbs = (sceneContent && sceneContent.phase1 && sceneContent.phase1.vcmVerbs) || [];
        const data = vcmVerbs.find((v) => v.id === lwVcmQueue[lwVcmPos]);
        lwVcmXP = Math.max(0, lwVcmXP - 5);
        document.getElementById('vcm-xp-val').innerText = lwVcmXP;

        const hintBtn = document.getElementById('vcm-hint-btn');
        const hintBox = document.getElementById('vcm-hint-box');
        hintBtn.disabled = true;
        hintBtn.innerText = '💡 Dica Revelada (-5 XP)';
        hintBox.style.display = 'block';
        hintBox.innerHTML = `📖 <strong>Trecho em Inglês:</strong> "${data.originalEn}"`;
      }

      function lwVcmHandleChoice(selectedCard, optionObj, data) {
        document.querySelectorAll('.lw-vcm .sentence-card').forEach((c) => (c.style.pointerEvents = 'none'));
        const panel = document.getElementById('vcm-feedback-panel');

        lwTrackAttempt('p1', 'verb-context-matcher', optionObj.isCorrect);

        if (optionObj.isCorrect) {
          selectedCard.classList.add('correct');
          lwVcmXP += 20;
          document.getElementById('vcm-xp-val').innerText = lwVcmXP;

          panel.className = 'feedback-panel feedback-positive';
          panel.style.display = 'block';
          panel.innerHTML = `
            <div class="feedback-header"><span>✨ EXCELENTE! VOCÊ FIXOU ESTE VERBO</span><span class="xp-tag xp-gain">+20 XP</span></div>
            <div class="mem-card">
              <div class="mem-row">🎯 <strong>Tradução na Cena:</strong> "${data.translation}"</div>
              <div class="mem-row original-en">📖 <strong>Trecho Original no Livro (Inglês):</strong> "${data.originalEn}"</div>
              <div class="mem-row anchor">${data.anchor}</div>
              <div class="mem-row daily">${data.dailyUse}</div>
            </div>
          `;
        } else {
          selectedCard.classList.add('wrong');
          lwVcmXP = Math.max(0, lwVcmXP - 10);
          document.getElementById('vcm-xp-val').innerText = lwVcmXP;

          const currentId = lwVcmQueue[lwVcmPos];
          const reinsertPos = lwVcmPos + 2;
          if (reinsertPos >= lwVcmQueue.length) {
            lwVcmQueue.push(currentId);
          } else {
            lwVcmQueue.splice(reinsertPos, 0, currentId);
          }

          panel.className = 'feedback-panel feedback-negative';
          panel.style.display = 'block';
          panel.innerHTML = `
            <div class="feedback-header"><span>🚨 DOSSIÊ DO ERRO — ANÁLISE DE CONTEXTO</span><span class="xp-tag xp-loss">-10 XP</span></div>
            <div class="error-dossier">
              <div class="error-row">🔴 <strong>A frase que você escolheu:</strong> Traduz o verbo <em>"${optionObj.info.verbRepresented}"</em>.</div>
              <div class="error-row">🧐 <strong>Por que está errada:</strong> ${optionObj.info.reason}</div>
              <div class="error-row" style="border-left-color:var(--vcm-green)">🎯 <strong>Frase Correta para "${data.verbEn}":</strong> "${data.correctSentence}"</div>
              <div class="mem-row original-en" style="margin-top:4px">📖 <strong>Trecho Original no Livro (Inglês):</strong> "${data.originalEn}"</div>
            </div>
            <div style="margin-top:10px;font-weight:700;font-size:12px;color:var(--vcm-red);text-align:center">🔄 REPETIÇÃO ESPAÇADA: Este verbo reaparecerá daqui a 2 cartas para você testar com a regra fixa!</div>
          `;
        }

        document.getElementById('vcm-next-btn').style.display = 'block';
      }

      function lwVcmNext() {
        lwVcmPos++;
        if (lwVcmPos < lwVcmQueue.length) {
          lwVcmLoadCard();
        } else {
          document.getElementById('vcm-progress-bar').style.width = '100%';
          document.getElementById('vcm-final-xp').innerText = `${lwVcmXP} XP`;
          document.getElementById('vcm-win-modal').style.display = 'flex';
          lwVcmLaunchConfetti();
        }
      }

      function lwVcmRestart() {
        document.getElementById('vcm-win-modal').style.display = 'none';
        lwVcmInit();
      }

      function lwVcmLaunchConfetti() {
        const canvas = document.getElementById('vcm-confetti-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;

        const particles = [];
        const colors = ['#b7791f', '#276749', '#6b21a8', '#3182ce', '#dd6b20'];
        for (let i = 0; i < 90; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 8 + 4,
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
          });
        }
        function render() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          particles.forEach((p) => {
            p.y += p.speedY;
            p.x += p.speedX;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
          });
          if (particles.some((p) => p.y < canvas.height)) requestAnimationFrame(render);
        }
        render();
      }

      function lwHeader(backLabel, backOnclick, title) {
        return `<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <button onclick="${backOnclick}" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);background:none;border:none;cursor:pointer;padding:6px 0">${backLabel}</button>
          <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--red)">${title}</div>
        </div>`;
      }

      // Envolve, no texto, a primeira ocorrência de cada termo do glossário
      // num span clicável (.lw-gloss) que expande uma explicação (.lw-gloss-pop)
      // ao alternar a classe .lw-open — sem precisar guardar estado em JS.
      function lwApplyGloss(text, glossary) {
        let out = text;
        (glossary || []).forEach((g) => {
          const idx = out.indexOf(g.term);
          if (idx === -1) return;
          const before = out.slice(0, idx);
          const after = out.slice(idx + g.term.length);
          out = `${before}<span class="lw-gloss" onclick="this.classList.toggle('lw-open')">${g.term}<span class="lw-gloss-pop">${g.explain}</span></span>${after}`;
        });
        return out.replace(/\n\n/g, '</p><p style="margin:14px 0 0">').replace(/^/, '<p style="margin:0">') + '</p>';
      }

      function lwOpts(options, answer, answeredIdx, keyPrefix, qIdx, order) {
        const seq = order || options.map((_, i) => i);
        return seq
          .map((oi) => {
            const opt = options[oi];
            let s = "padding:10px 15px;border:1px solid var(--border);font-size:13px;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--bg);transition:all .15s;display:block;width:100%;text-align:left;margin-bottom:6px;";
            if (answeredIdx !== undefined) {
              if (oi === answer) s = "padding:10px 15px;border:1px solid #2d6a4f;background:rgba(45,106,79,.1);color:#2d6a4f;font-size:13px;font-family:'Barlow',sans-serif;cursor:default;display:block;width:100%;text-align:left;margin-bottom:6px;";
              else if (oi === answeredIdx) s = "padding:10px 15px;border:1px solid var(--red);background:rgba(139,26,26,.08);color:var(--red);font-size:13px;font-family:'Barlow',sans-serif;cursor:default;display:block;width:100%;text-align:left;margin-bottom:6px;text-decoration:line-through;";
            }
            return `<button style="${s}" onclick="lwAnsQuiz('${keyPrefix}',${qIdx},${oi})">${opt}</button>`;
          })
          .join('');
      }

      // Devolve (e guarda em cache, dentro de `store`) uma ordem embaralhada
      // de índices [0..n-1] pra uma chave específica. Gerada uma vez por
      // partida — muda de novo só quando a cena é reiniciada (lwStartScene).
      function lwOrder(store, key, n) {
        if (!store[key]) store[key] = shuffleArr(Array.from({ length: n }, (_, i) => i));
        return store[key];
      }

      function lwFb(answeredIdx, answer, q) {
        if (answeredIdx === undefined) return '';
        const ok = answeredIdx === answer;
        const vocabHtml =
          q.vocab && q.vocab.length
            ? `<div style="margin-top:10px;padding:11px 15px;background:var(--bg2);border-radius:6px">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">Aprendizado de inglês</div>
              ${q.vocab.map((v) => `<div style="font-size:12.5px;color:var(--ink2);line-height:1.6;margin-bottom:4px"><strong style="color:var(--ink)">${v.term}</strong> → ${v.explain}</div>`).join('')}
            </div>`
            : '';
        return `<div style="margin-top:8px;padding:11px 15px;background:${ok ? 'rgba(45,106,79,.06)' : 'var(--red-dim)'};border-left:3px solid ${ok ? '#2d6a4f' : 'var(--red)'};font-size:13px;color:${ok ? '#2d6a4f' : 'var(--red2)'};line-height:1.7;white-space:pre-line">${ok ? '✓ ' : '✗ '}${q.feedback}</div>${vocabHtml}`;
      }

      // Renderiza uma pergunta de expressão com 4 imagens como resposta
      // (tipo 'image-choice'). Mostra o trecho do texto onde a expressão
      // aparece, a pergunta, e uma grade 2x2 de imagens clicáveis (cada
      // imagem vem de um banco compartilhado — Images/WORLDS/idiom-bank —
      // reutilizado em outras cenas futuras). Se o arquivo ainda não
      // existir no caminho, cai num placeholder ilustrado com a descrição
      // (mesmo padrão de fallback de lwSceneImage/ccImg).
      function lwRenderImageChoice(q, keyPrefix, qIdx, answered) {
        const imagesHtml = q.images
          .map((img) => {
            const isAnswer = img.id === q.answerId;
            const isPicked = answered === img.id;
            let border = 'var(--border)';
            if (answered !== undefined) {
              if (isAnswer) border = '#2d6a4f';
              else if (isPicked) border = 'var(--red)';
            }
            const clickable = answered === undefined;
            const alt = (img.alt || '').replace(/"/g, '&quot;');
            return `<div ${clickable ? `onclick="lwAnsImageChoice('${keyPrefix}',${qIdx},'${img.id}')"` : ''} style="border:2px solid ${border};border-radius:10px;overflow:hidden;cursor:${clickable ? 'pointer' : 'default'};background:var(--surface)">
              <img src="${img.file}" alt="${alt}" style="width:100%;aspect-ratio:3/2;object-fit:cover;display:block" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
              <div style="display:none">${ccImg(img.alt)}</div>
              ${answered !== undefined && (isAnswer || isPicked) ? `<div style="padding:6px 8px;font-size:11px;color:${isAnswer ? '#2d6a4f' : 'var(--red2)'};text-align:center">${isAnswer ? '✓ certa' : '✗ sua escolha'}</div>` : ''}
            </div>`;
          })
          .join('');

        return `
          <div style="font-size:13.5px;color:var(--ink2);line-height:1.7;font-style:italic;padding:12px 15px;background:var(--bg2);border-left:3px solid var(--border);margin-bottom:14px">"${q.excerpt}"</div>
          <div style="font-size:15px;color:var(--ink);margin-bottom:14px;line-height:1.6">${q.prompt}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${imagesHtml}</div>
          ${answered !== undefined ? `<div style="margin-top:12px;padding:11px 15px;background:rgba(45,106,79,.06);border-left:3px solid #2d6a4f;font-size:13px;color:#2d6a4f;line-height:1.7">${q.explain}</div>` : ''}
        `;
      }

      function lwAnsImageChoice(keyPrefix, qIdx, imgId) {
        const lw = ciGameState.lw;
        const answersKey = keyPrefix + 'Answers';
        if (lw[answersKey][qIdx] !== undefined) return;
        lw[answersKey][qIdx] = imgId;
        const scene = LW_SCENES.find((s) => s.id === lw.sceneId);
        const content = LW_SCENE_CONTENT[scene.id];
        const questions = keyPrefix === 'p1' ? lwP1Questions(lw, content) : content.phase2.questions;
        lwTrackAttempt(keyPrefix, 'image-choice', imgId === questions[qIdx].answerId);
        renderLivingWorlds();
      }

      // Match de duas colunas (clica um card de cada lado pra ligar): pares
      // de expressão em inglês ↔ significado em português, sem conjugações.
      // Usado pelo tipo 'idiom-link-match'.
      function lwRenderIdiomLinkMatch(q, keyPrefix, qIdx) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        if (!lw[key][qIdx] || lw[key][qIdx].matched === undefined) {
          lw[key][qIdx] = { matched: {}, selLeft: null, selRight: null, mistake: null, order: shuffleArr(q.pairs.map((_, i) => i)) };
        } else if (!lw[key][qIdx].order) {
          lw[key][qIdx].order = shuffleArr(q.pairs.map((_, i) => i));
        }
        const st = lw[key][qIdx];
        const total = q.pairs.length;
        const doneCount = Object.keys(st.matched).length;
        const done = doneCount === total;

        const cardStyle = (isMatched, isSelected, isMistake) => {
          let border = 'var(--border)';
          let bg = 'var(--surface)';
          if (isMatched) {
            border = '#2d6a4f';
            bg = 'rgba(45,106,79,.08)';
          } else if (isMistake) {
            border = 'var(--red)';
            bg = 'var(--red-dim)';
          } else if (isSelected) {
            border = 'var(--gold)';
            bg = 'var(--gold-dim)';
          }
          return `border:2px solid ${border};border-radius:10px;padding:12px;margin-bottom:9px;transition:border-color .15s;background:${bg}`;
        };

        const leftCards = q.pairs
          .map((p) => {
            const isMatched = !!st.matched[p.id];
            const isSelected = st.selLeft === p.id;
            const isMistake = !!(st.mistake && st.mistake.left === p.id);
            const clickable = !isMatched;
            return `<div ${clickable ? `onclick="lwIdiomPick('${keyPrefix}',${qIdx},'left','${p.id}')"` : ''} style="${cardStyle(isMatched, isSelected, isMistake)};cursor:${clickable ? 'pointer' : 'default'}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                <div style="font-size:14px;color:var(--red);font-weight:700">${p.en}</div>
                <div style="font-size:11px;color:${isMatched ? '#2d6a4f' : 'var(--ink4)'};font-family:'Barlow Condensed',sans-serif;font-weight:700;white-space:nowrap">${isMatched ? '✓ OK' : '—'}</div>
              </div>
            </div>`;
          })
          .join('');

        const rightCards = st.order
          .map((oi) => {
            const p = q.pairs[oi];
            const isMatched = !!st.matched[p.id];
            const isSelected = st.selRight === p.id;
            const isMistake = !!(st.mistake && st.mistake.right === p.id);
            const clickable = !isMatched;
            return `<div ${clickable ? `onclick="lwIdiomPick('${keyPrefix}',${qIdx},'right','${p.id}')"` : ''} style="${cardStyle(isMatched, isSelected, isMistake)};cursor:${clickable ? 'pointer' : 'default'}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                <div style="font-size:12px;color:var(--ink2);line-height:1.6">${p.pt}</div>
                <div style="font-size:11px;color:${isMatched ? '#2d6a4f' : 'var(--ink4)'};font-family:'Barlow Condensed',sans-serif;font-weight:700;white-space:nowrap">${isMatched ? '✓ OK' : '—'}</div>
              </div>
            </div>`;
          })
          .join('');

        const mistakeBanner = st.mistake
          ? `<div style="margin-bottom:12px;padding:10px 14px;background:var(--red-dim);border-left:3px solid var(--red);font-size:12.5px;color:var(--red2);line-height:1.6">✗ Esse par não combina — os dois ficam marcados até o próximo clique. Tenta de novo!</div>`
          : '';

        return `
          <div style="font-size:12.5px;color:var(--ink3);margin-bottom:10px;line-height:1.6">${q.intro}</div>
          <div style="font-size:11px;color:var(--ink4);margin-bottom:14px;font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">Acertos: ${doneCount} / ${total}</div>
          ${mistakeBanner}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div>${leftCards}</div>
            <div>${rightCards}</div>
          </div>
          ${done ? `<div style="margin-top:4px;padding:10px 14px;background:rgba(45,106,79,.06);border-left:3px solid #2d6a4f;font-size:13px;color:#2d6a4f">✓ Todas as expressões associadas corretamente!</div>` : ''}
        `;
      }

      function lwIdiomPick(keyPrefix, qIdx, side, id) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        const st = lw[key][qIdx];
        if (!st || st.matched[id]) return;
        st.mistake = null;
        if (side === 'left') {
          st.selLeft = st.selLeft === id ? null : id;
        } else {
          st.selRight = st.selRight === id ? null : id;
        }
        if (st.selLeft && st.selRight) {
          if (st.selLeft === st.selRight) {
            st.matched[st.selLeft] = true;
            lwTrackAttempt(keyPrefix, 'idiom-link-match', true);
          } else {
            st.mistake = { left: st.selLeft, right: st.selRight };
            lwTrackAttempt(keyPrefix, 'idiom-link-match', false);
          }
          st.selLeft = null;
          st.selRight = null;
        }
        renderLivingWorlds();
      }

      // Monta a lista de perguntas da Fase 1 (content.phase1.questions) — o
      // antigo "Jogo 1" (pool de pergunta única) virou a tela standalone
      // 'p1-blitz' (Flash-Context Blitz), fora dessa sequência.
      // Jogo 2 da Fase 1 (antigo quiz cloze/category/image-choice) foi
      // removido — content.phase1.questions não existe mais. Retorna vazio
      // com segurança pra não quebrar o relatório final da Fase 2, que ainda
      // soma isso ao total geral de acertos.
      function lwP1Questions(lw, content) {
        return (content.phase1 && content.phase1.questions) || [];
      }

      // Conta acertos/total de uma lista de perguntas, considerando tanto
      // perguntas normais (1 pergunta = 1 ponto) quanto blocos 'cloze-group'
      // (cada lacuna dentro do bloco vale 1 ponto).
      function lwScoreQuestions(questions, answers) {
        let correct = 0;
        let total = 0;
        questions.forEach((q, i) => {
          if (q.type === 'cloze-group') {
            const a = answers[i] || {};
            q.parts.forEach((part, pi) => {
              total++;
              if (a[pi] === part.answer) correct++;
            });
          } else if (q.type === 'category-match') {
            const a = answers[i] || { linked: {} };
            total += q.items.length;
            correct += Object.keys(a.linked || {}).length;
          } else if (q.type === 'word-fill-match') {
            const a = answers[i] || { correctMap: {} };
            total += q.sentences.length;
            correct += Object.values(a.correctMap || {}).filter(Boolean).length;
          } else if (q.type === 'image-choice') {
            total++;
            if (answers[i] === q.answerId) correct++;
          } else if (q.type === 'idiom-link-match') {
            const a = answers[i] || { matched: {} };
            total += q.pairs.length;
            correct += Object.values(a.matched || {}).filter(Boolean).length;
          } else {
            total++;
            if (answers[i] === q.answer) correct++;
          }
        });
        return { correct, total };
      }

      function renderLivingWorlds() {
        const container = document.getElementById('cig-content');
        if (!container) return;
        const lw = ciGameState.lw;
        const oldMomentsBar = document.getElementById('lw-moments-bar');
        if (oldMomentsBar) oldMomentsBar.remove();
        if (lw.view === 'worlds') {
          container.innerHTML = lwRenderWorlds();
          return;
        }
        if (lw.view === 'areas') {
          container.innerHTML = lwRenderAreas();
          return;
        }
        if (lw.view === 'area') {
          container.innerHTML = lwRenderArea();
          return;
        }
        if (lw.view === 'scenes') {
          container.innerHTML = lwRenderScenesList();
          return;
        }
        if (lw.view === 'scene') {
          const scene = LW_SCENES.find((s) => s.id === lw.sceneId);
          if (!scene) {
            lw.view = 'worlds';
            container.innerHTML = lwRenderWorlds();
            return;
          }
          const content = LW_SCENE_CONTENT[scene.id];
          if (!content) {
            container.innerHTML = `${lwHeader('← Cenas', 'lwBackToScenes()', scene.title)}<div style="padding:20px;text-align:center;color:var(--ink4);font-size:13px">Conteúdo desta cena ainda está em construção.</div>`;
            return;
          }
          // botão fixo (fora do container) para voltar ao menu de escolhas de momentos
          container.insertAdjacentHTML(
            'beforebegin',
            `<div id="lw-moments-bar" style="display:flex;justify-content:flex-end;margin-bottom:10px"><button onclick="lwBackToMoments()" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);background:none;border:1px solid var(--border);border-radius:6px;cursor:pointer;padding:6px 12px">☰ Menu de momentos</button></div>`
          );
          if (lw.stage === 'p1-read') container.innerHTML = lwRenderP1Read(scene, content);
          else if (lw.stage === 'p1-blitz') { container.innerHTML = lwRenderBlitz(scene, content); lwBzInit(); }
          else if (lw.stage === 'p1-sr') { container.innerHTML = lwRenderSentenceRepair(scene, content); lwSrInit(); }
          else if (lw.stage === 'p1-sorter') { container.innerHTML = lwRenderSorter(scene, content); lwSorterInit(); }
          else if (lw.stage === 'p1-matcher') { container.innerHTML = lwRenderMatcher(scene, content); lwMatcherInit(); }
          else if (lw.stage === 'p1-vcm') { container.innerHTML = lwRenderVcm(scene, content); lwVcmInit(); }
          else if (lw.stage === 'p1-report') container.innerHTML = lwRenderP1Report(scene, content);
          else if (lw.stage === 'p2-teatrinho') { container.innerHTML = lwRenderTeatrinho(scene, content); lwTiCurrentIndex = 0; lwTiMistakes = {}; lwTiRenderStage(); }
          else if (lw.stage === 'p2-verbmatch') { container.innerHTML = lwRenderVerbMatch(scene, content); lwVmInit(); }
          else if (lw.stage === 'p2-read') container.innerHTML = lwRenderP2Read(scene, content);
          else if (lw.stage === 'p2-actions') container.innerHTML = lwRenderActions(scene, content);
          else if (lw.stage === 'p2-flash') container.innerHTML = lwRenderFlash(scene, content);
          else if (lw.stage === 'p2-connector') container.innerHTML = lwRenderConnector(scene, content);
          else if (lw.stage === 'p2-jogo5') { container.innerHTML = lwRenderJogo5(scene, content); lwJ5Init(); }
          else if (lw.stage === 'p2-complete') container.innerHTML = lwRenderPhase2Complete(scene, content);
          else if (lw.stage === 'p2-quiz') container.innerHTML = lwRenderQuiz(scene, content, 'phase2', 'p2');
          else if (lw.stage === 'progress') container.innerHTML = lwRenderProgress(scene, content);
        }
      }

      function lwRenderWorlds() {
        const cards = LW_WORLDS.map(
          (w) => `
          <div onclick="lwOpenWorld('${w.id}')" style="background:var(--surface);border:2px solid var(--border);border-radius:12px;padding:20px;cursor:pointer;display:flex;gap:14px;align-items:center;transition:border-color .15s" onmouseover="this.style.borderColor='var(--red)'" onmouseout="this.style.borderColor='var(--border)'">
            <div style="font-size:32px">${w.icon}</div>
            <div>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;color:var(--ink);margin-bottom:4px">${w.name}</div>
              <div style="font-size:12.5px;color:var(--ink3);line-height:1.5">${w.desc}</div>
            </div>
          </div>`
        ).join('');
        return `
          <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--ink4);margin-bottom:14px">Living Worlds</div>
          <div style="font-size:13px;color:var(--ink3);line-height:1.6;margin-bottom:18px">Explore cenários narrativos e aprenda inglês através de situações do dia a dia. Escolha um mundo pra começar.</div>
          <div style="display:grid;grid-template-columns:1fr;gap:12px">${cards}</div>
        `;
      }

      function lwRenderAreas() {
        const lw = ciGameState.lw;
        const world = LW_WORLDS.find((w) => w.id === lw.worldId);
        const areas = LW_AREAS.filter((a) => a.worldId === lw.worldId);
        const cards = areas
          .map((a) => {
            const situations = LW_SITUATIONS.filter((s) => s.areaId === a.id);
            const scenesCount = situations.reduce((acc, s) => acc + LW_SCENES.filter((sc) => sc.situationId === s.id).length, 0);
            return `
            <div onclick="lwOpenArea('${a.id}')" style="background:var(--surface);border:2px solid var(--border);border-radius:10px;padding:16px;cursor:pointer;display:flex;flex-direction:column;gap:6px;align-items:flex-start;transition:border-color .15s" onmouseover="this.style.borderColor='var(--red)'" onmouseout="this.style.borderColor='var(--border)'">
              <div style="font-size:26px">${a.icon}</div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:13.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--ink)">${a.name}</div>
              <div style="font-size:11px;color:var(--ink4)">${scenesCount ? scenesCount + ' cena(s) disponível(is)' : 'Em breve'}</div>
            </div>`;
          })
          .join('');
        return `
          ${lwHeader('← Mundos', 'lwBackToWorlds()', world ? world.name : '')}
          <div style="font-size:13px;color:var(--ink3);line-height:1.6;margin-bottom:16px">Escolha uma área do mapa pra explorar.</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${cards}</div>
        `;
      }

      function lwRenderArea() {
        const lw = ciGameState.lw;
        const area = LW_AREAS.find((a) => a.id === lw.areaId);
        const situations = LW_SITUATIONS.filter((s) => s.areaId === lw.areaId);
        const cards = situations.length
          ? situations
              .map((s) => {
                const scenesCount = LW_SCENES.filter((sc) => sc.situationId === s.id).length;
                return `
              <div onclick="lwOpenSituation('${s.id}')" style="background:var(--surface);border:2px solid var(--border);border-radius:10px;padding:14px 16px;cursor:pointer;display:flex;align-items:center;gap:10px;transition:border-color .15s" onmouseover="this.style.borderColor='var(--red)'" onmouseout="this.style.borderColor='var(--border)'">
                <div style="font-size:22px">${s.icon}</div>
                <div>
                  <div style="font-size:13.5px;color:var(--ink);margin-bottom:2px">${s.label}</div>
                  <div style="font-size:11px;color:var(--ink4)">${scenesCount ? scenesCount + ' cena(s)' : 'Em breve'}</div>
                </div>
              </div>`;
              })
              .join('')
          : `<div style="padding:20px;text-align:center;color:var(--ink4);font-size:12.5px">Nenhuma situação cadastrada ainda pra essa área.</div>`;
        return `
          ${lwHeader('← Mapa', 'lwBackToAreas()', area ? area.name : '')}
          <div style="font-size:13.5px;color:var(--ink2);line-height:1.7;margin-bottom:18px;padding:14px 16px;background:var(--bg2);border-left:3px solid var(--red);border-radius:4px">${area ? area.intro : ''}</div>
          <div style="display:flex;flex-direction:column;gap:10px">${cards}</div>
        `;
      }

      function lwRenderScenesList() {
        const lw = ciGameState.lw;
        const situation = LW_SITUATIONS.find((s) => s.id === lw.situationId);
        const scenes = LW_SCENES.filter((sc) => sc.situationId === lw.situationId);
        const cards = scenes.length
          ? scenes
              .map((sc) => {
                const done = !!lw.completed[sc.id];
                return `
              <div onclick="lwStartScene('${sc.id}')" style="background:var(--surface);border:2px solid ${done ? '#2d6a4f' : 'var(--border)'};border-radius:10px;padding:14px 16px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px;transition:border-color .15s">
                <div>
                  <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);margin-bottom:3px">${sc.title}</div>
                  <div style="font-size:12px;color:var(--ink3);line-height:1.4">${sc.subtitle}</div>
                </div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;color:${done ? '#2d6a4f' : 'var(--ink4)'};white-space:nowrap">${done ? '✔ Feita' : '▶ Jogar'}</div>
              </div>`;
              })
              .join('')
          : `<div style="padding:20px;text-align:center;color:var(--ink4);font-size:12.5px">Nenhuma cena cadastrada ainda pra essa situação.</div>`;
        return `
          ${lwHeader('← Situações', 'lwBackToArea()', situation ? situation.label : '')}
          <div style="display:flex;flex-direction:column;gap:10px">${cards}</div>
        `;
      }

      // Mostra a imagem real da cena (campo `image` em phase1/phase2), com
      // fallback automático pro placeholder ilustrado (ccImg) caso o
      // arquivo não seja encontrado no caminho informado.
      function lwSceneImage(phaseObj) {
        if (!phaseObj.image) return ccImg(phaseObj.imageDesc);
        const alt = (phaseObj.imageDesc || '').replace(/"/g, '&quot;');
        return `<div style="margin:4px 0">
          <img src="${phaseObj.image}" alt="${alt}" style="width:100%;display:block;border-radius:10px;object-fit:cover" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
          <div style="display:none">${ccImg(phaseObj.imageDesc)}</div>
        </div>`;
      }

      function lwRenderP1Read(scene, content) {
        const p1 = content.phase1;
        const text1 = lwApplyGloss(p1.textPart1, p1.glossary);
        const text2 = lwApplyGloss(p1.textPart2, p1.glossary);
        return `
          ${lwHeader('← Cenas', 'lwBackToScenes()', scene.title + ' — Fase 1')}
          <div style="font-size:14px;line-height:1.9;color:var(--ink2)">${text1}</div>
          ${lwSceneImage(p1)}
          <div style="font-size:14px;line-height:1.9;color:var(--ink2);margin-bottom:20px">${text2}</div>
          <div style="font-size:11px;color:var(--ink4);margin-bottom:14px;font-style:italic">Toque nas palavras sublinhadas pra ver a explicação.</div>
          <button class="btn-check" style="background:var(--red);border:none;color:#fff;padding:11px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="ciGameState.lw.stage='p1-blitz';renderLivingWorlds();scrollToCIContent()">Jogo 1: Flash-Context Blitz →</button>
        `;
      }

      function lwRenderP2Read(scene, content) {
        const p2 = content.phase2;
        const text1 = lwApplyGloss(p2.textPart1, p2.glossary);
        const text2 = lwApplyGloss(p2.textPart2, p2.glossary);
        return `
          ${lwHeader('← Cenas', 'lwBackToScenes()', scene.title + ' — Fase 2')}
          <div style="font-size:14px;line-height:1.9;color:var(--ink2)">${text1}</div>
          ${lwSceneImage(p2)}
          <div style="font-size:14px;line-height:1.9;color:var(--ink2);margin-bottom:20px">${text2}</div>
          <button class="btn-check" style="background:var(--red);border:none;color:#fff;padding:11px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="ciGameState.lw.stage='p2-actions';renderLivingWorlds();scrollToCIContent()">Continuar →</button>
        `;
      }

      function lwRenderQuiz(scene, content, phaseKey, keyPrefix) {
        const lw = ciGameState.lw;
        const questions = keyPrefix === 'p1' ? lwP1Questions(lw, content) : content[phaseKey].questions;
        if (!questions || !questions.length) {
          return `${lwHeader('← Cenas', 'lwBackToScenes()', scene.title)}<div style="padding:20px;text-align:center;color:var(--ink4);font-size:13px">O quiz desta fase ainda está em construção.</div>`;
        }
        const idx = lw[keyPrefix + 'QIdx'];
        const q = questions[idx];
        const isLast = idx === questions.length - 1;
        const header = lwHeader('← Cenas', 'lwBackToScenes()', scene.title + (keyPrefix === 'p1' ? ' — Perguntas (Fase 1)' : ' — Perguntas (Fase 2)'));
        const counter = `<div style="font-size:11px;color:var(--ink4);margin-bottom:10px;font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">Pergunta ${idx + 1}/${questions.length}</div>`;

        if (q.type === 'cloze-group') {
          const answered = lw[keyPrefix + 'Answers'][idx] || {};
          const allAnswered = q.parts.every((_, pi) => answered[pi] !== undefined);
          return `
            ${header}
            ${counter}
            ${lwRenderClozeGroup(q, keyPrefix, idx)}
            ${
              allAnswered
                ? `<button class="btn-check" style="margin-top:2px;background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwNextQuiz('${keyPrefix}')">${isLast ? (keyPrefix === 'p1' ? 'Ir para Fase 2 →' : 'Ver progresso →') : 'Próxima →'}</button>`
                : ''
            }
          `;
        }

        if (q.type === 'category-match') {
          const st = lw[keyPrefix + 'Answers'][idx];
          const done = st && st.linked && Object.keys(st.linked).length === q.items.length;
          return `
            ${header}
            ${counter}
            ${lwRenderCategoryMatch(q, keyPrefix, idx)}
            ${
              done
                ? `<button class="btn-check" style="margin-top:14px;background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwNextQuiz('${keyPrefix}')">${isLast ? (keyPrefix === 'p1' ? 'Ir para Fase 2 →' : 'Ver progresso →') : 'Próxima →'}</button>`
                : ''
            }
          `;
        }

        if (q.type === 'word-fill-match') {
          const st = lw[keyPrefix + 'Answers'][idx];
          const done = st && q.sentences.every((s) => st.correctMap[s.id] === true);
          return `
            ${header}
            ${counter}
            ${lwRenderWordMatch(q, keyPrefix, idx)}
            ${
              done
                ? `<button class="btn-check" style="margin-top:14px;background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwNextQuiz('${keyPrefix}')">${isLast ? (keyPrefix === 'p1' ? 'Ir para Fase 2 →' : 'Ver progresso →') : 'Próxima →'}</button>`
                : ''
            }
          `;
        }

        if (q.type === 'image-choice') {
          const answered = lw[keyPrefix + 'Answers'][idx];
          return `
            ${header}
            ${counter}
            ${lwRenderImageChoice(q, keyPrefix, idx, answered)}
            ${
              answered !== undefined
                ? `<button class="btn-check" style="margin-top:14px;background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwNextQuiz('${keyPrefix}')">${isLast ? (keyPrefix === 'p1' ? 'Ir para Fase 2 →' : 'Ver progresso →') : 'Próxima →'}</button>`
                : ''
            }
          `;
        }

        if (q.type === 'idiom-link-match') {
          const st = lw[keyPrefix + 'Answers'][idx];
          const done = st && st.matched && Object.keys(st.matched).length === q.pairs.length;
          return `
            ${header}
            ${counter}
            ${lwRenderIdiomLinkMatch(q, keyPrefix, idx)}
            ${
              done
                ? `<button class="btn-check" style="margin-top:14px;background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwNextQuiz('${keyPrefix}')">${isLast ? (keyPrefix === 'p1' ? 'Ir para Fase 2 →' : 'Ver progresso →') : 'Próxima →'}</button>`
                : ''
            }
          `;
        }

        const answered = lw[keyPrefix + 'Answers'][idx];
        const order = lwOrder(lw[keyPrefix + 'OptOrder'], String(idx), q.options.length);
        return `
          ${header}
          ${counter}
          <div style="font-size:15px;color:var(--ink);margin-bottom:14px;line-height:1.6">${q.q}</div>
          <div>${lwOpts(q.options, q.answer, answered, keyPrefix, idx, order)}</div>
          ${lwFb(answered, q.answer, q)}
          ${
            answered !== undefined
              ? `<button class="btn-check" style="margin-top:14px;background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwNextQuiz('${keyPrefix}')">${isLast ? (keyPrefix === 'p1' ? 'Ir para Fase 2 →' : 'Ver progresso →') : 'Próxima →'}</button>`
              : ''
          }
        `;
      }

      // Renderiza um bloco de lacunas (várias sub-perguntas "3-01", "3-02"...
      // juntas, uma embaixo da outra), usado por perguntas do tipo 'cloze-group'.
      function lwRenderClozeGroup(q, keyPrefix, qIdx) {
        const lw = ciGameState.lw;
        const answered = lw[keyPrefix + 'Answers'][qIdx] || {};
        const parts = q.parts
          .map((part, pi) => {
            const a = answered[pi];
            const filled = a !== undefined ? part.options[a] : '______';
            const sentence = `${part.before} <span style="display:inline-block;min-width:86px;border-bottom:2px solid var(--gold);text-align:center;color:var(--gold2);font-weight:700">${filled}</span>${part.after}`;
            const order = lwOrder(lw.clozeOrder, `${qIdx}-${pi}`, part.options.length);
            const chips = order
              .map((oi) => {
                const opt = part.options[oi];
                let s = "padding:7px 13px;border:1px solid var(--border);font-size:12.5px;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--bg);margin:3px 5px 3px 0;display:inline-block;";
                if (a !== undefined) {
                  if (oi === part.answer) s = "padding:7px 13px;border:1px solid #2d6a4f;background:rgba(45,106,79,.1);color:#2d6a4f;font-size:12.5px;font-family:'Barlow',sans-serif;cursor:default;margin:3px 5px 3px 0;display:inline-block;";
                  else if (oi === a) s = "padding:7px 13px;border:1px solid var(--red);background:rgba(139,26,26,.08);color:var(--red);font-size:12.5px;font-family:'Barlow',sans-serif;cursor:default;margin:3px 5px 3px 0;display:inline-block;text-decoration:line-through;";
                }
                return `<button style="${s}" onclick="lwAnsCloze('${keyPrefix}',${qIdx},${pi},${oi})">${opt}</button>`;
              })
              .join('');
            const fb =
              a !== undefined
                ? `<div style="margin-top:8px;padding:10px 13px;background:${a === part.answer ? 'rgba(45,106,79,.06)' : 'var(--red-dim)'};border-left:3px solid ${a === part.answer ? '#2d6a4f' : 'var(--red)'};font-size:12.5px;color:${a === part.answer ? '#2d6a4f' : 'var(--red2)'};line-height:1.65">${a === part.answer ? '✓ ' : '✗ '}${part.feedback}</div>`
                : '';
            return `<div style="margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid var(--border)">
              <div style="font-size:10.5px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px;margin-bottom:6px">PERGUNTA 3-0${pi + 1}</div>
              <div style="font-size:14.5px;color:var(--ink);margin-bottom:10px;line-height:1.6">${sentence}</div>
              <div>${chips}</div>
              ${fb}
            </div>`;
          })
          .join('');
        return `
          <div style="font-size:12.5px;color:var(--ink3);margin-bottom:16px;line-height:1.6">${q.intro}</div>
          ${parts}
        `;
      }

      function lwAnsCloze(keyPrefix, qIdx, partIdx, oi) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        if (!lw[key][qIdx]) lw[key][qIdx] = {};
        if (lw[key][qIdx][partIdx] !== undefined) return;
        lw[key][qIdx][partIdx] = oi;
        const scene = LW_SCENES.find((s) => s.id === lw.sceneId);
        const content = LW_SCENE_CONTENT[scene.id];
        const questions = keyPrefix === 'p1' ? lwP1Questions(lw, content) : content.phase2.questions;
        const part = questions[qIdx].parts[partIdx];
        lwTrackAttempt(keyPrefix, 'cloze-group', oi === part.answer);
        renderLivingWorlds();
      }

      // Renderiza o jogo de categorização: clica num item e numa categoria
      // (em qualquer ordem) pra ligá-los. Acertou: o item vira uma linha em
      // PT-BR embaixo da categoria. Errou: TODOS os vínculos são
      // reiniciados, mesmo os que já estavam certos.
      function lwRenderCategoryMatch(q, keyPrefix, qIdx) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        const st = lw[key][qIdx] && lw[key][qIdx].linked !== undefined ? lw[key][qIdx] : { linked: {}, selItem: null, selCat: null, mistake: null };
        const remaining = q.items.filter((it) => st.linked[it.term] === undefined);
        const done = remaining.length === 0;

        const catBoxes = q.categories
          .map((cat) => {
            const linkedItems = q.items.filter((it) => st.linked[it.term] === cat);
            const isSelected = st.selCat === cat;
            const rows = linkedItems
              .map((it) => `<div style="font-size:12.5px;color:#2d6a4f;padding:5px 9px;background:rgba(45,106,79,.08);border-radius:5px;margin-top:5px">${it.pt}</div>`)
              .join('');
            return `<div onclick="lwCatPick('${keyPrefix}',${qIdx},'cat','${cat}')" style="border:2px solid ${isSelected ? 'var(--gold)' : 'var(--border)'};border-radius:10px;padding:12px;cursor:pointer;background:${isSelected ? 'var(--gold-dim)' : 'var(--surface)'};min-height:86px;transition:border-color .15s">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;color:${isSelected ? 'var(--gold2)' : 'var(--ink3)'}">${cat}</div>
              ${rows}
            </div>`;
          })
          .join('');

        const chips = remaining
          .map((it) => {
            const isSelected = st.selItem === it.term;
            return `<button onclick="lwCatPick('${keyPrefix}',${qIdx},'item','${it.term}')" style="padding:8px 14px;border:1px solid ${isSelected ? 'var(--gold)' : 'var(--border)'};background:${isSelected ? 'var(--gold-dim)' : 'var(--bg)'};color:${isSelected ? 'var(--gold2)' : 'var(--ink2)'};font-size:12.5px;font-family:'Barlow',sans-serif;cursor:pointer;margin:3px 5px 3px 0;border-radius:6px">${it.term}</button>`;
          })
          .join('');

        const mistakeBanner = st.mistake
          ? `<div style="margin-bottom:12px;padding:10px 14px;background:var(--red-dim);border-left:3px solid var(--red);font-size:12.5px;color:var(--red2);line-height:1.6">✗ "${st.mistake.item}" não é da categoria "${st.mistake.category}" — os vínculos foram reiniciados. Tenta de novo!</div>`
          : '';

        return `
          <div style="font-size:12.5px;color:var(--ink3);margin-bottom:14px;line-height:1.6">${q.intro}</div>
          ${mistakeBanner}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">${catBoxes}</div>
          ${!done ? `<div style="display:flex;flex-wrap:wrap;gap:4px">${chips}</div>` : ''}
          ${done ? `<div style="padding:10px 14px;background:rgba(45,106,79,.06);border-left:3px solid #2d6a4f;font-size:13px;color:#2d6a4f">✓ Todos os itens ligados corretamente!</div>` : ''}
        `;
      }

      function lwCatPick(keyPrefix, qIdx, kind, value) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        const scene = LW_SCENES.find((s) => s.id === lw.sceneId);
        const content = LW_SCENE_CONTENT[scene.id];
        const questions = keyPrefix === 'p1' ? lwP1Questions(lw, content) : content.phase2.questions;
        const q = questions[qIdx];
        if (!lw[key][qIdx] || lw[key][qIdx].linked === undefined) {
          lw[key][qIdx] = { linked: {}, selItem: null, selCat: null, mistake: null };
        }
        const st = lw[key][qIdx];
        st.mistake = null;

        if (kind === 'item') {
          if (st.linked[value] !== undefined) return; // já ligado, ignora
          if (st.selCat) {
            const item = q.items.find((it) => it.term === value);
            if (item.category === st.selCat) {
              st.linked[value] = st.selCat;
              lwTrackAttempt(keyPrefix, 'category-match', true);
            } else {
              st.linked = {};
              st.mistake = { item: value, category: st.selCat };
              lwTrackAttempt(keyPrefix, 'category-match', false);
            }
            st.selItem = null;
            st.selCat = null;
          } else {
            st.selItem = st.selItem === value ? null : value;
          }
        } else {
          if (st.selItem) {
            const item = q.items.find((it) => it.term === st.selItem);
            if (item.category === value) {
              st.linked[st.selItem] = value;
              lwTrackAttempt(keyPrefix, 'category-match', true);
            } else {
              st.linked = {};
              st.mistake = { item: st.selItem, category: value };
              lwTrackAttempt(keyPrefix, 'category-match', false);
            }
            st.selItem = null;
            st.selCat = null;
          } else {
            st.selCat = st.selCat === value ? null : value;
          }
        }
        renderLivingWorlds();
      }

      // Renderiza o jogo de encaixe de palavras: 4 frases incompletas, cada
      // Renderiza o jogo de encaixe de palavras: os 4 blocos de palavra
      // ficam só de referência (não clicáveis) no TOPO, EM ORDEM
      // EMBARALHADA (cacheada por tentativa, ver wordOrder abaixo) —
      // leitura de cima pra baixo, prática em celular. Embaixo, 4 frases
      // incompletas, cada uma com um <input> pra digitar qual palavra
      // combina. CADA FRASE É CONFERIDA DE FORMA INDEPENDENTE: aperta
      // Enter (ou o botão "Verificar" da própria linha) e só AQUELA frase
      // é checada — as outras não são tocadas nem reveladas. Acertou:
      // trava, mostra a palavra + tradução em PT-BR + explicação da
      // forma/tempo verbal. Errou: mostra erro só ali, input continua
      // editável pra tentar de novo na hora, sem mexer nas demais.
      function lwRenderWordMatch(q, keyPrefix, qIdx) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        // inicializa (e cacheia) a ordem embaralhada das palavras já na
        // primeira renderização, senão ela mudaria a cada re-render —
        // mesma ideia do lwOrder usado nas opções de múltipla escolha.
        if (!lw[key][qIdx] || lw[key][qIdx].inputs === undefined) {
          lw[key][qIdx] = { inputs: {}, correctMap: {}, wrongFlash: {}, wordOrder: shuffleArr(q.words.map((_, i) => i)) };
        } else if (!lw[key][qIdx].wordOrder) {
          lw[key][qIdx].wordOrder = shuffleArr(q.words.map((_, i) => i));
        }
        const st = lw[key][qIdx];
        const orderedWords = st.wordOrder.map((i) => q.words[i]);

        const wordBank = `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;padding:12px 14px;background:var(--bg2);border-radius:8px">
          ${orderedWords.map((w) => `<span style="padding:6px 12px;border:1px solid var(--border);border-radius:6px;font-size:12.5px;color:var(--ink2);font-family:'Barlow',sans-serif;background:var(--surface)">${w}</span>`).join('')}
        </div>`;

        const sentenceBoxes = q.sentences
          .map((sent, si) => {
            const isCorrect = st.correctMap[sent.id] === true;
            const isWrong = st.wrongFlash[sent.id] === true;
            if (isCorrect) {
              const ptHighlighted = sent.ptWord && sent.pt.includes(sent.ptWord) ? sent.pt.replace(sent.ptWord, `<strong style="color:#2d6a4f">${sent.ptWord}</strong>`) : sent.pt;
              return `<div style="border:2px solid #2d6a4f;border-radius:10px;padding:14px;margin-bottom:10px;background:rgba(45,106,79,.05)">
                <div style="font-size:14.5px;color:var(--ink);line-height:1.6">${sent.before} <strong style="color:#2d6a4f">${sent.answer}</strong> ${sent.after}</div>
                <div style="margin-top:10px;padding:10px 13px;background:var(--bg2);border-radius:6px">
                  ${
                    sent.ptWord
                      ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:9px;flex-wrap:wrap">
                        <span style="padding:4px 11px;border-radius:5px;background:rgba(139,26,26,.08);color:var(--red2);font-size:12.5px;font-weight:700;font-family:'Barlow Condensed',sans-serif;letter-spacing:.5px">${sent.answer}</span>
                        <span style="color:var(--ink4);font-size:13px">=</span>
                        <span style="padding:4px 11px;border-radius:5px;background:rgba(45,106,79,.14);color:#2d6a4f;font-size:12.5px;font-weight:700;font-family:'Barlow Condensed',sans-serif;letter-spacing:.5px">${sent.ptWord}</span>
                      </div>`
                      : ''
                  }
                  <div style="font-size:12.5px;color:var(--ink2);line-height:1.6;margin-bottom:6px"><em>${ptHighlighted}</em></div>
                  <div style="font-size:12px;color:var(--ink3);line-height:1.65">${sent.explain}</div>
                </div>
              </div>`;
            }
            const val = (st.inputs[sent.id] || '').replace(/"/g, '&quot;');
            return `<div style="border:2px solid ${isWrong ? 'var(--red)' : 'var(--border)'};border-radius:10px;padding:14px;margin-bottom:10px">
              <div style="font-size:14.5px;color:var(--ink);line-height:1.6;margin-bottom:8px">${sent.before} ___ ${sent.after}</div>
              <div style="display:flex;gap:8px">
                <input type="text" id="wm-${keyPrefix}-${qIdx}-${si}" value="${val}" placeholder="digite a palavra..." style="flex:1;min-width:0;box-sizing:border-box;background:var(--bg);border:1px solid ${isWrong ? 'var(--red)' : 'var(--border)'};border-radius:6px;color:var(--ink);padding:9px 12px;font-size:13.5px;font-family:'Barlow',sans-serif;outline:none" oninput="lwWordInput('${keyPrefix}',${qIdx},'${sent.id}',this.value)" onkeydown="if(event.key==='Enter')lwCheckWordOne('${keyPrefix}',${qIdx},'${sent.id}')">
                <button onclick="lwCheckWordOne('${keyPrefix}',${qIdx},'${sent.id}')" style="background:var(--gold);border:none;color:#1a1a1a;padding:0 16px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;border-radius:6px;white-space:nowrap">OK</button>
              </div>
              ${isWrong ? `<div style="margin-top:8px;padding:10px 13px;background:var(--red-dim);border-left:3px solid var(--red);font-size:12px;color:var(--red2);line-height:1.6">✗ Não é essa — mas repara: ${sent.hint || 'confere o que vem antes e depois da lacuna e tenta de novo.'}</div>` : ''}
            </div>`;
          })
          .join('');

        return `
          <div style="font-size:12.5px;color:var(--ink3);margin-bottom:14px;line-height:1.6">${q.intro}</div>
          ${wordBank}
          ${sentenceBoxes}
        `;
      }

      // Guarda o texto digitado sem re-renderizar (evita perder foco do
      // input a cada tecla) — mesmo padrão de cdRewriteInput.
      function lwWordInput(keyPrefix, qIdx, sentId, value) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        if (!lw[key][qIdx] || lw[key][qIdx].inputs === undefined) {
          lw[key][qIdx] = { inputs: {}, correctMap: {}, wrongFlash: {} };
        }
        lw[key][qIdx].inputs[sentId] = value;
      }

      // Confere UMA ÚNICA frase, sem tocar nas outras — corrige o bug em
      // que apertar Enter numa frase acabava conferindo (e revelando a
      // resposta d) das outras 3 que ainda estavam em branco.
      function lwCheckWordOne(keyPrefix, qIdx, sentId) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        const scene = LW_SCENES.find((s) => s.id === lw.sceneId);
        const content = LW_SCENE_CONTENT[scene.id];
        const questions = keyPrefix === 'p1' ? lwP1Questions(lw, content) : content.phase2.questions;
        const q = questions[qIdx];
        if (!lw[key][qIdx] || lw[key][qIdx].inputs === undefined) {
          lw[key][qIdx] = { inputs: {}, correctMap: {}, wrongFlash: {} };
        }
        const st = lw[key][qIdx];
        if (st.correctMap[sentId]) return; // já travada, ignora
        const sent = q.sentences.find((s) => s.id === sentId);
        const norm = (s) => (s || '').trim().toLowerCase();
        const ok = norm(st.inputs[sentId]) === norm(sent.answer);
        st.correctMap[sentId] = ok;
        st.wrongFlash[sentId] = !ok;
        lwTrackAttempt(keyPrefix, 'word-fill-match', ok);
        renderLivingWorlds();
      }

      function lwRetryWordMatch(keyPrefix, qIdx) {
        const lw = ciGameState.lw;
        const key = keyPrefix + 'Answers';
        const prevWordOrder = lw[key][qIdx] && lw[key][qIdx].wordOrder;
        lw[key][qIdx] = { inputs: {}, checked: false, correctMap: {}, wordOrder: prevWordOrder };
        renderLivingWorlds();
      }

      function lwRenderActions(scene, content) {
        const lw = ciGameState.lw;
        const scenes = content.phase2.actionScenes;
        const cards = scenes
          .map((sc, i) => {
            const answered = lw.p2ActionAnswers[i];
            const order = (lw._actionShuffle && lw._actionShuffle[i]) || sc.options.map((_, oi) => oi);
            const opts = order
              .map((oi) => {
                let s = "padding:8px 13px;border:1px solid var(--border);font-size:12.5px;color:var(--ink2);cursor:pointer;font-family:'Barlow',sans-serif;background:var(--bg);margin:3px 4px 3px 0;display:inline-block;";
                if (answered !== undefined) {
                  if (oi === sc.answer) s = "padding:8px 13px;border:1px solid #2d6a4f;background:rgba(45,106,79,.1);color:#2d6a4f;font-size:12.5px;font-family:'Barlow',sans-serif;cursor:default;margin:3px 4px 3px 0;display:inline-block;";
                  else if (oi === answered) s = "padding:8px 13px;border:1px solid var(--red);background:rgba(139,26,26,.08);color:var(--red);font-size:12.5px;font-family:'Barlow',sans-serif;cursor:default;margin:3px 4px 3px 0;display:inline-block;text-decoration:line-through;";
                }
                return `<button style="${s}" onclick="lwPickAction(${i},${oi})">${sc.options[oi]}</button>`;
              })
              .join('');
            return `
            <div style="margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--border)">
              ${ccImg(sc.desc)}
              <div style="margin-top:8px">${opts}</div>
              ${
                answered !== undefined
                  ? `<div style="margin-top:8px;padding:10px 13px;background:${answered === sc.answer ? 'rgba(45,106,79,.06)' : 'var(--red-dim)'};border-left:3px solid ${answered === sc.answer ? '#2d6a4f' : 'var(--red)'};font-size:12.5px;color:${answered === sc.answer ? '#2d6a4f' : 'var(--red2)'};line-height:1.65">${answered === sc.answer ? '✓ ' : '✗ '}${sc.feedback}</div>`
                  : ''
              }
            </div>`;
          })
          .join('');
        const allAnswered = scenes.every((_, i) => lw.p2ActionAnswers[i] !== undefined);
        return `
          ${lwHeader('← Cenas', 'lwBackToScenes()', scene.title + ' — O que está acontecendo?')}
          <div class="lw-actions">
            <div style="font-size:12.5px;color:var(--ink3);margin-bottom:16px">Escolha a frase que descreve corretamente cada cena.</div>
            ${cards}
            ${
              allAnswered
                ? `<button class="btn-check" style="background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="ciGameState.lw.stage='p2-flash';renderLivingWorlds();scrollToCIContent()">Continuar →</button>`
                : ''
            }
          </div>
        `;
      }

      // ── Fase 2, Jogo 3 — "Flash Reaction" ────────────────────────────
      // Revisão cronometrada dos 15 phrasal verbs/expressões da própria
      // cena (content.phase2.flashTerms). Cada rodada só começa a contar
      // depois que o jogador clica em "Iniciar Rodada" (nunca sozinha).
      // Acerto: +25 XP, streak++. Erro ou tempo esgotado: 0 XP, streak
      // zera, e o card treme (reaproveita a classe .sb-shake já usada no
      // Story Builder). Barra do timer é atualizada direto no DOM a cada
      // 50ms (sem re-render completo) pra ficar suave; o resto da tela só
      // re-renderiza ao iniciar a rodada, responder ou estourar o tempo.
      function lwRenderFlash(scene, content) {
        const lw = ciGameState.lw;
        const terms = content.phase2.flashTerms;
        const order = lwOrder(lw, 'flashOrder', terms.length);
        if (lw.flashIdx >= terms.length) return lwRenderFlashResult(scene, content);

        const idx = lw.flashIdx;
        const term = terms[order[idx]];
        const optsPool = [term.meaning, term.wrong, term.wrong2, term.wrong3];
        if (!lw.flashOptOrder[idx]) lw.flashOptOrder[idx] = shuffleArr([0, 1, 2, 3]);
        const optOrder = lw.flashOptOrder[idx];
        const answered = lw.flashAnswered; // null | 'correct' | 'wrong' | 'timeout'
        const picked = lw.flashPicked;
        const letters = ['A', 'B', 'C', 'D'];

        const optsHtml = optOrder
          .map((oi, pos) => {
            const label = optsPool[oi];
            const isCorrectOpt = oi === 0;
            let style =
              "display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:13px 16px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--ink2);font-size:14px;font-family:'Barlow',sans-serif;cursor:pointer;margin-bottom:9px;line-height:1.5;";
            if (answered) {
              if (isCorrectOpt)
                style =
                  "display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:13px 16px;border-radius:10px;border:1px solid #2d6a4f;background:rgba(45,106,79,.1);color:#2d6a4f;font-size:14px;font-family:'Barlow',sans-serif;cursor:default;margin-bottom:9px;line-height:1.5;";
              else if (picked === oi)
                style =
                  "display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:13px 16px;border-radius:10px;border:1px solid var(--red);background:var(--red-dim);color:var(--red2);font-size:14px;font-family:'Barlow',sans-serif;cursor:default;margin-bottom:9px;line-height:1.5;text-decoration:line-through;";
              else
                style =
                  "display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:13px 16px;border-radius:10px;border:1px solid var(--border);background:var(--bg2);color:var(--ink4);font-size:14px;font-family:'Barlow',sans-serif;cursor:default;margin-bottom:9px;line-height:1.5;opacity:.6;";
            } else if (!lw.flashRunning) {
              style =
                "display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:13px 16px;border-radius:10px;border:1px solid var(--border);background:var(--bg2);color:var(--ink4);font-size:14px;font-family:'Barlow',sans-serif;cursor:default;margin-bottom:9px;line-height:1.5;opacity:.5;";
            }
            const clickable = lw.flashRunning && !answered;
            return `<button style="${style}" ${clickable ? `onclick="lwFlashAnswer(${oi})"` : 'disabled'}><span style="flex-shrink:0;width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,.06);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;font-family:'Barlow Condensed',sans-serif">${letters[pos]}</span><span>${label}</span></button>`;
          })
          .join('');

        const verdictLabel = answered === 'correct' ? '✓ Correto' : answered === 'timeout' ? '⏱ Tempo esgotado' : '✗ Não é bem isso';
        const verdictSub =
          answered === 'correct'
            ? `+25 XP · você identificou "${term.term}" corretamente.`
            : answered === 'timeout'
            ? `A rodada acabou antes de você responder — sem penalidade além de perder o combo.`
            : `A resposta certa está destacada em verde acima. Vamos entender o motivo:`;
        const feedbackHtml = answered
          ? `<div style="margin-top:4px;border-radius:10px;overflow:hidden;border:1px solid ${answered === 'correct' ? '#bfe3cf' : 'var(--red)'}">
              <div style="padding:11px 15px;background:${
                answered === 'correct' ? 'rgba(45,106,79,.12)' : 'var(--red-dim)'
              };color:${answered === 'correct' ? '#1e4d38' : 'var(--red2)'};font-weight:800;font-size:13.5px;font-family:'Barlow Condensed',sans-serif;letter-spacing:0.3px">
                ${verdictLabel}
              </div>
              <div style="padding:12px 15px;background:var(--surface);font-size:12.5px;color:var(--ink3);line-height:1.6">
                <div style="margin-bottom:${term.particleLogic ? '8px' : '0'}">${verdictSub}</div>
                ${
                  term.particleLogic
                    ? `<div style="padding-top:8px;border-top:1px dashed var(--border)"><div style="font-weight:700;color:var(--ink);font-size:10.5px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px">📎 Por trás da estrutura</div>${term.particleLogic}</div>`
                    : ''
                }
              </div>
            </div>`
          : '';

        const isLast = idx === terms.length - 1;

        return `
          ${lwHeader('← Cenas', 'lwBackToScenes()', scene.title + ' — Flash Reaction (FASE 2 JOGO 3)')}
          <div style="text-align:center;margin-bottom:10px">${lwP2XPBadgeHtml()}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <div style="font-size:11px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">Termo ${idx + 1}/${terms.length}</div>
            <div style="display:flex;gap:14px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px">
              <div style="color:var(--red)">⚡ ${lw.flashXP} XP</div>
              <div style="color:${lw.flashStreak >= 3 ? 'var(--gold)' : 'var(--ink4)'}">🔥 ${lw.flashStreak}</div>
            </div>
          </div>
          <div id="lw-flash-wrap" class="lw-flash" style="border:1px solid var(--border);border-radius:12px;padding:18px;background:var(--surface)">
            <div style="display:inline-block;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#fff;background:var(--red);padding:5px 14px;border-radius:20px;margin-bottom:10px">${term.type}</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:22px;color:var(--ink);margin:0 0 10px">${term.term}</div>
            <div style="font-size:13px;color:var(--ink3);font-style:italic;line-height:1.6;margin-bottom:16px;padding:10px 13px;background:var(--bg2);border-left:3px solid var(--border)">"${term.context}"</div>
            ${
              !lw.flashRunning && !answered
                ? `<button style="width:100%;padding:13px;border:none;border-radius:10px;background:var(--red);color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:1.5px;cursor:pointer;margin-bottom:14px" onclick="lwFlashStart()">▶ Iniciar Rodada (5s)</button>`
                : ''
            }
            ${
              lw.flashRunning
                ? `<div style="height:6px;background:var(--bg2);border-radius:3px;overflow:hidden;margin-bottom:14px"><div id="lw-flash-timer-fill" style="height:100%;width:100%;background:var(--red);transition:width .05s linear"></div></div>`
                : ''
            }
            <div>${optsHtml}</div>
            ${feedbackHtml}
            ${
              answered
                ? `<button class="btn-check" style="margin-top:6px;background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwFlashNext()">${
                    isLast ? 'Ver resultado →' : 'Próximo →'
                  }</button>`
                : ''
            }
          </div>
        `;
      }

      function lwRenderFlashResult(scene, content) {
        const lw = ciGameState.lw;
        const total = content.phase2.flashTerms.length;
        const pct = total ? Math.round((lw.flashCorrect / total) * 100) : 0;
        const passed = pct >= 50;
        return `
          ${lwHeader('← Cenas', 'lwBackToScenes()', scene.title + ' — Flash Reaction (FASE 2 JOGO 3)')}
          <div class="lw-flash-result" style="text-align:center;padding:24px 10px">
            <div style="font-size:44px;margin-bottom:8px">${passed ? '⚡' : '📖'}</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);margin-bottom:6px">${passed ? 'Reflexos afiados!' : 'Vale a pena reler'}</div>
            <div style="font-size:12.5px;color:var(--ink4);margin-bottom:20px">${
              passed ? 'Você mandou bem nos phrasal verbs e expressões da cena.' : 'O desempenho ficou baixo — dá uma olhada de novo no texto e tenta outra vez.'
            }</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:420px;margin:0 auto 22px">
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--red)">${lw.flashXP}</div><div style="font-size:10px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">XP</div></div>
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--red)">${lw.flashCorrect}/${total}</div><div style="font-size:10px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Acertos</div></div>
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--red)">${pct}%</div><div style="font-size:10px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Taxa</div></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn-check" style="background:var(--surface2);border:1px solid var(--border);color:var(--ink2);padding:11px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwFlashRetry()">↻ Tentar de novo</button>
              <button class="btn-check" style="background:var(--red);border:none;color:#fff;padding:11px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="ciGameState.lw.stage='p2-connector';renderLivingWorlds();scrollToCIContent()">JOGO 4: CONECTORES →</button>
            </div>
          </div>
        `;
      }

      // Dispara o efeito de tremor no card, reaproveitando a classe
      // .sb-shake (mesma técnica já usada no Story Builder).
      function lwFlashShake() {
        const wrap = document.getElementById('lw-flash-wrap');
        if (!wrap) return;
        wrap.classList.remove('sb-shake');
        void wrap.offsetWidth;
        wrap.classList.add('sb-shake');
        setTimeout(() => wrap.classList.remove('sb-shake'), 400);
      }

      function lwFlashStart() {
        const lw = ciGameState.lw;
        if (lw.flashRunning || lw.flashAnswered) return;
        lw.flashRunning = true;
        clearInterval(lw.flashTimerId);
        const totalMs = 5000;
        const startedAt = Date.now();
        lw.flashTimerId = setInterval(() => {
          const elapsed = Date.now() - startedAt;
          const pct = Math.max(0, 100 - (elapsed / totalMs) * 100);
          const fillEl = document.getElementById('lw-flash-timer-fill');
          if (fillEl) fillEl.style.width = pct + '%';
          if (pct <= 0) {
            clearInterval(lw.flashTimerId);
            lwFlashTimeout();
          }
        }, 50);
        renderLivingWorlds();
      }

      function lwFlashAnswer(oi) {
        const lw = ciGameState.lw;
        if (!lw.flashRunning || lw.flashAnswered) return;
        clearInterval(lw.flashTimerId);
        lw.flashRunning = false;
        lw.flashPicked = oi;
        const correct = oi === 0;
        lw.flashAnswered = correct ? 'correct' : 'wrong';
        if (correct) {
          lw.flashXP += 25;
          lwP2AddTotalXP(25);
          lw.flashStreak++;
          lw.flashCorrect++;
        } else {
          lw.flashStreak = 0;
        }
        renderLivingWorlds();
        if (!correct) lwFlashShake();
      }

      function lwFlashTimeout() {
        const lw = ciGameState.lw;
        if (lw.flashAnswered) return;
        lw.flashRunning = false;
        lw.flashAnswered = 'timeout';
        lw.flashPicked = null;
        lw.flashStreak = 0;
        renderLivingWorlds();
        lwFlashShake();
      }

      function lwFlashNext() {
        const lw = ciGameState.lw;
        clearInterval(lw.flashTimerId);
        lw.flashIdx++;
        lw.flashRunning = false;
        lw.flashAnswered = null;
        lw.flashPicked = null;
        renderLivingWorlds();
        scrollToCIContent();
      }

      function lwFlashRetry() {
        const lw = ciGameState.lw;
        clearInterval(lw.flashTimerId);
        lw.flashIdx = 0;
        lw.flashXP = 0;
        lw.flashStreak = 0;
        lw.flashCorrect = 0;
        lw.flashOrder = null;
        lw.flashRunning = false;
        lw.flashAnswered = null;
        lw.flashPicked = null;
        lw.flashOptOrder = {};
        renderLivingWorlds();
        scrollToCIContent();
      }

      // ═══════════════════════════════════
      // JOGO 4 (Fase 2) — "Conectores do Piquenique": leitura preditiva de
      // cloze. Cada rodada mostra uma frase real da história com uma lacuna
      // no lugar de um conector (before/and/so.../as/until/while/but/who) e
      // 4 opções (a certa + 3 distratoras). Sem timer — o ritmo é do próprio
      // jogador. Tem botão de dica opcional que custa XP, e cada acerto some
      // com o feedback pedagógico (tradução + lógica de posição do conector
      // + exemplo comparando início x meio de frase). Dados em
      // content.phase2.connectorTerms.
      // ═══════════════════════════════════
      function lwRenderConnector(scene, content) {
        const lw = ciGameState.lw;
        const terms = content.phase2 && content.phase2.connectorTerms;
        if (!terms || !terms.length) {
          return `${lwHeader('← Cenas', 'lwBackToScenes()', scene.title)}<div style="padding:20px;text-align:center;color:var(--ink4);font-size:13px">O Jogo 4 desta cena ainda está em construção.</div>`;
        }
        if (lw.connIdx >= terms.length) return lwRenderConnectorResult(scene, terms);

        const term = terms[lw.connIdx];
        if (!lw.connOptOrder[lw.connIdx]) {
          lw.connOptOrder[lw.connIdx] = shuffleArr([term.blank, ...term.distractors]);
        }
        const opts = lw.connOptOrder[lw.connIdx];
        const pct = Math.round((lw.connIdx / terms.length) * 100);
        const answered = lw.connAnswered;

        const header = `
          <div style="position:sticky;top:0;z-index:5;background:var(--surface);padding:10px 0 12px;margin-bottom:6px;border-bottom:1px solid var(--border)">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
              <button onclick="lwConnExit()" style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);background:none;border:none;cursor:pointer;padding:6px 0">← Progresso</button>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--red)">Jogo 4 · Conectores do Piquenique (FASE 2 JOGO 4)</div>
            </div>
            <div style="font-size:17px;font-weight:800;color:var(--gold2)">${lw.connXP} XP</div>
            <div style="margin-top:4px">${lwP2XPBadgeHtml()}</div>
          </div>
        `;

        const progressBar = `
          <div style="position:relative;margin:6px 0 16px;padding-top:16px">
            <div style="position:absolute;top:-2px;left:clamp(10px, ${pct}%, calc(100% - 10px));transform:translateX(-50%);font-size:18px;transition:left .4s">⛵</div>
            <div style="height:8px;background:var(--bg2);border-radius:4px">
              <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--gold),var(--red));border-radius:4px;transition:width .4s"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--ink4);margin-top:4px;font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">
              <span>Cena ${lw.connIdx + 1} de ${terms.length}</span><span>${pct}%</span>
            </div>
          </div>
        `;

        const sceneText = `"${term.before ? term.before + ' ' : ''}<span style="display:inline-block;border-bottom:2px dashed var(--gold);color:var(--gold2);font-weight:800;padding:0 8px">${answered ? lw.connPicked : '______'}</span> ${term.after}"`;

        const optionsHtml = opts
          .map((o, i) => {
            if (!answered) {
              return `<button onclick="lwConnAnswer(${i})" style="padding:12px;border:2px solid var(--border);border-radius:8px;background:var(--surface);font-family:'Barlow',sans-serif;font-size:13.5px;font-weight:700;color:var(--ink2);cursor:pointer;text-align:center">${o}</button>`;
            }
            const isCorrectOpt = o === term.blank;
            const isPicked = o === lw.connPicked;
            let border = 'var(--border)';
            let bg = 'var(--surface)';
            let color = 'var(--ink3)';
            if (isCorrectOpt) {
              border = '#2d6a4f';
              bg = 'rgba(45,106,79,.08)';
              color = '#2d6a4f';
            } else if (isPicked) {
              border = 'var(--red)';
              bg = 'var(--red-dim)';
              color = 'var(--red2)';
            }
            return `<div style="padding:12px;border:2px solid ${border};border-radius:8px;background:${bg};color:${color};font-weight:700;font-size:13.5px;text-align:center">${o}</div>`;
          })
          .join('');

        const hintBtn = !answered
          ? `<button onclick="lwConnHint()" ${lw.connHintUsed ? 'disabled' : ''} style="background:none;border:1px dashed var(--gold);color:var(--gold2);border-radius:8px;padding:8px 12px;font-size:11.5px;font-weight:700;cursor:${lw.connHintUsed ? 'default' : 'pointer'};opacity:${lw.connHintUsed ? '.75' : '1'};width:100%;margin-bottom:10px">${lw.connHintUsed ? '💡 ' + term.hint : '💡 Pedir dica pedagógica (−15 XP)'}</button>`
          : '';

        const feedback = answered
          ? `
            <div style="margin-top:14px;padding:14px;border-radius:10px;background:var(--surface2);border-left:3px solid var(--gold)">
              <div style="font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--red);margin-bottom:4px">📖 Tradução contextualizada</div>
              <div style="font-size:13px;color:var(--ink2);margin-bottom:10px">${term.translation}</div>
              <div style="font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--gold2);margin-bottom:4px">🧩 Posição e sentido do conector</div>
              <div style="font-size:12.5px;color:var(--ink3);line-height:1.6;margin-bottom:10px">${term.logic}</div>
              <div style="font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#2d6a4f;margin-bottom:4px">⛵ Equivalência de posições</div>
              <div style="font-size:12.5px;color:var(--ink3);line-height:1.6"><strong>Posicionamentos:</strong> ${term.exampleEn}<br><strong>Conclusão:</strong> ${term.examplePt}</div>
            </div>
            <button class="btn-check" style="margin-top:14px;background:var(--red);border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwConnNext()">${lw.connIdx === terms.length - 1 ? 'Ver resultado →' : 'Próxima cena →'}</button>
          `
          : '';

        return `<div class="lw-connector">${header}${progressBar}
          <div style="padding:16px;border-radius:12px;background:var(--surface2)">
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;line-height:1.75;color:var(--ink);margin-bottom:14px">${sceneText}</div>
            ${hintBtn}
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${optionsHtml}</div>
          </div>
          ${feedback}
        </div>`;
      }

      function lwRenderConnectorResult(scene, terms) {
        const lw = ciGameState.lw;
        return `
          ${lwHeader('← Cenas', 'lwBackToScenes()', scene.title + ' — Conectores (FASE 2 JOGO 4)')}
          <div class="lw-connector-result" style="text-align:center;padding:24px 10px">
            <div style="font-size:44px;margin-bottom:8px">🏆</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);margin-bottom:6px">Jornada concluída!</div>
            <div style="font-size:12.5px;color:var(--ink4);margin-bottom:20px">Você praticou o uso e a posição de todos os conectores da história do piquenique.</div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:340px;margin:0 auto 22px">
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--gold2)">${lw.connXP}</div><div style="font-size:10px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">XP nesta partida</div></div>
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--red)">${lw.connCorrect}/${terms.length}</div><div style="font-size:10px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Acertos</div></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn-check" style="background:var(--surface2);border:1px solid var(--border);color:var(--ink2);padding:11px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwConnRetry()">↻ Tentar de novo</button>
              <button class="btn-check" style="background:var(--red);border:none;color:#fff;padding:11px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="ciGameState.lw.stage='p2-jogo5';renderLivingWorlds();scrollToCIContent()">JOGO 5: Verbos Irregulares →</button>
            </div>
          </div>
        `;
      }

      function lwConnAnswer(visualIdx) {
        const lw = ciGameState.lw;
        if (lw.connAnswered) return;
        const content = LW_SCENE_CONTENT[lw.sceneId];
        const term = content.phase2.connectorTerms[lw.connIdx];
        const selected = lw.connOptOrder[lw.connIdx][visualIdx];
        const isCorrect = selected === term.blank;
        lw.connPicked = selected;
        lw.connAnswered = isCorrect ? 'correct' : 'wrong';
        if (isCorrect) {
          lw.connXP += 25;
          lwP2AddTotalXP(25);
          lw.connCorrect += 1;
        }
        renderLivingWorlds();
      }

      function lwConnHint() {
        const lw = ciGameState.lw;
        if (lw.connAnswered || lw.connHintUsed) return;
        lw.connHintUsed = true;
        lw.connXP -= 15;
        lwP2AddTotalXP(-15);
        renderLivingWorlds();
      }

      function lwConnNext() {
        const lw = ciGameState.lw;
        lw.connIdx += 1;
        lw.connAnswered = null;
        lw.connPicked = null;
        lw.connHintUsed = false;
        renderLivingWorlds();
        scrollToCIContent();
      }

      function lwConnRetry() {
        const lw = ciGameState.lw;
        lw.connIdx = 0;
        lw.connXP = 0;
        lw.connCorrect = 0;
        lw.connAnswered = null;
        lw.connPicked = null;
        lw.connHintUsed = false;
        lw.connOptOrder = {};
        renderLivingWorlds();
        scrollToCIContent();
      }

      function lwConnExit() {
        ciGameState.lw.stage = 'progress';
        renderLivingWorlds();
      }

      function lwRenderProgress(scene, content) {
        const lw = ciGameState.lw;
        const totalWords = content.phase1.glossary.length + content.phase2.glossary.length;
        const p1Questions = lwP1Questions(lw, content);
        const p1Score = lwScoreQuestions(p1Questions, lw.p1Answers);
        const p2Score = lwScoreQuestions(content.phase2.questions || [], lw.p2Answers);
        const actionsCorrect = content.phase2.actionScenes.filter((s, i) => lw.p2ActionAnswers[i] === s.answer).length;
        const flashTotal = content.phase2.flashTerms ? content.phase2.flashTerms.length : 0;
        const flashCorrect = lw.flashCorrect || 0;
        const connTotal = content.phase2.connectorTerms ? content.phase2.connectorTerms.length : 0;
        const connCorrect = lw.connCorrect || 0;
        const totalQuestions = p1Score.total + p2Score.total + content.phase2.actionScenes.length + flashTotal + connTotal;
        const totalCorrect = p1Score.correct + p2Score.correct + actionsCorrect + flashCorrect + connCorrect;
        const pct = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

        // XP unificado: soma de TODOS os 5 minijogos da Fase 2 (Combine os
        // Verbos, Teatrinho, Reação Rápida, Conectores, Edição Master),
        // acumulado via localStorage em lwP2AddTotalXP. O nível é derivado
        // direto desse total (150 XP por nível).
        const p2XP = lwP2GetTotalXP();
        const p2Prog = lwP2GetLevelProgress(p2XP);

        return `
          ${lwHeader('← Cenas', 'lwBackToScenes()', scene.title + ' — Progresso')}
          <div style="text-align:center;padding:24px 10px">
            <div style="font-size:44px;margin-bottom:8px">🏁</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);margin-bottom:6px">Cena concluída!</div>
            <div style="font-size:12.5px;color:var(--ink4);margin-bottom:18px">O caminho todo — Combine os Verbos, Teatrinho, Reação Rápida, Conectores e Edição Master — soma pro mesmo progresso.</div>

            <div style="max-width:340px;margin:0 auto 20px;background:#1e293b;border-radius:14px;padding:16px 18px">
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;color:#fbbf24">🎖️ NÍVEL ${p2Prog.level} NA FASE 2</div>
                <div style="font-size:11px;color:rgba(255,255,255,.6)">${p2Prog.xpIntoLevel}/${p2Prog.xpForNext} XP</div>
              </div>
              <div style="height:8px;background:rgba(255,255,255,.15);border-radius:4px;overflow:hidden;margin-bottom:8px">
                <div style="height:100%;width:${p2Prog.pct}%;background:linear-gradient(90deg,#fbbf24,#f59e0b);border-radius:4px"></div>
              </div>
              <div style="font-size:20px;font-weight:800;color:#fff">🏆 ${p2XP} XP total</div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:420px;margin:0 auto 20px">
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--red)">${pct}%</div><div style="font-size:10.5px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Desempenho</div></div>
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--red)">${totalWords}</div><div style="font-size:10.5px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Palavras/chunks</div></div>
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--red)">${totalCorrect}/${totalQuestions}</div><div style="font-size:10.5px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Acertos</div></div>
              <div style="background:var(--bg2);padding:14px;border-radius:10px"><div style="font-size:22px;font-weight:800;color:var(--red)">2</div><div style="font-size:10.5px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Fases completas</div></div>
            </div>
            <button class="btn-check" style="background:var(--red);border:none;color:#fff;padding:11px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="lwBackToScenes()">Voltar às cenas</button>
          </div>
        `;
      }

      // Relatório pós-fase 1: soma cliques certos e errados de TODOS os
      // minigames respondidos na fase (inclusive tentativas repetidas nos
      // tipos com retry, como category-match/word-fill-match/idiom-link-match),
      // calcula uma precisão "de verdade" (que pune reincidência de erro,
      // não só o resultado final de cada pergunta), e aponta qual minigame
      // saiu melhor e qual saiu pior. Usa lw.p1Stats.byType, alimentado por
      // lwTrackAttempt em cada handler de resposta.
      // ── XP GLOBAL DA FASE 1 (soma o XP dos 5 jogos, cada um com sua própria
      // variável de estado — não usa localStorage, é só o total da sessão
      // atual, reunido no relatório final). Reaproveita a mesma curva de
      // nível da Fase 2 (500 XP por nível até o 10, depois 1000 XP). ──
      function lwP1GameXPMap() {
        return {
          'flash-context-blitz': lwBzState.xp || 0,
          'sentence-repair': lwSrXP || 0,
          'picnic-sorter': lwSorterState.xp || 0,
          'scene-matcher': lwMatcherState.xp || 0,
          'verb-context-matcher': lwVcmXP || 0,
        };
      }
      function lwP1TotalXP() {
        const map = lwP1GameXPMap();
        return Object.values(map).reduce((a, b) => a + b, 0);
      }

      function lwRenderP1Report(scene, content) {
        const lw = ciGameState.lw;
        const byType = lw.p1Stats && lw.p1Stats.byType ? lw.p1Stats.byType : {};
        const types = Object.keys(byType);
        const xpByType = lwP1GameXPMap();
        let totalCorrect = 0;
        let totalWrong = 0;
        const rows = types.map((t) => {
          const s = byType[t];
          const attempts = s.correct + s.wrong;
          totalCorrect += s.correct;
          totalWrong += s.wrong;
          return { type: t, label: LW_TYPE_LABELS[t] || t, correct: s.correct, wrong: s.wrong, attempts, pct: attempts ? Math.round((s.correct / attempts) * 100) : 0, xp: xpByType[t] || 0 };
        });
        const totalAttempts = totalCorrect + totalWrong;
        const overallPct = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 100;
        const totalXP = lwP1TotalXP();
        const lvl = lwP2GetLevelProgress(totalXP); // mesma curva de nível da Fase 2 (função pura, não mexe em localStorage)

        const withAttempts = rows.filter((r) => r.attempts > 0);
        let best = null;
        let worst = null;
        withAttempts.forEach((r) => {
          if (!best || r.pct > best.pct || (r.pct === best.pct && r.correct > best.correct)) best = r;
          if (!worst || r.pct < worst.pct || (r.pct === worst.pct && r.wrong > worst.wrong)) worst = r;
        });
        const showWorst = withAttempts.length > 1 ? worst : null;

        const badge =
          overallPct >= 90
            ? { icon: '🧺', label: 'Piquenique impecável' }
            : overallPct >= 70
            ? { icon: '🚣', label: 'Só uma leve guinada' }
            : overallPct >= 50
            ? { icon: '🌊', label: 'Caiu no rio, mas voltou nadando' }
            : { icon: '🦡', label: 'Sumiu que nem o Badger' };

        const rowsHtml = rows
          .map(
            (r) => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 13px;border-bottom:1px solid var(--border)">
            <div style="font-size:13px;color:var(--ink2)">${r.label}</div>
            <div style="display:flex;align-items:center;gap:10px">
              <div style="font-size:11px;font-weight:700;color:var(--gold2)">⭐ ${r.xp} XP</div>
              <div style="font-size:11.5px;color:var(--ink4)">${r.correct} certos / ${r.wrong} errados</div>
              <div style="font-size:13px;font-weight:800;color:${r.pct >= 70 ? '#2d6a4f' : 'var(--red2)'};min-width:38px;text-align:right">${r.pct}%${r.pct === 100 ? ' 🏆' : ''}</div>
            </div>
          </div>`
          )
          .join('');

        return `
          ${lwHeader('← Cenas', 'lwBackToScenes()', scene.title + ' — Resultado da Fase 1')}
          <div style="text-align:center;padding:10px 10px 22px">
            <div style="font-size:40px;margin-bottom:6px">${badge.icon}</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:19px;color:var(--ink);margin-bottom:4px">${badge.label}</div>
            <div style="font-size:12px;color:var(--ink4)">Fase 1 concluída — vamos ver como foi</div>
          </div>

          <div style="background:linear-gradient(135deg,#1e293b,#0f172a);color:#fbbf24;border-radius:16px;padding:18px;margin-bottom:18px">
            <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px">
              <div>
                <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#94a3b8;font-family:'Barlow Condensed',sans-serif">XP Total da Fase 1</div>
                <div style="font-size:32px;font-weight:800;font-family:'Barlow Condensed',sans-serif">${totalXP} XP</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#94a3b8;font-family:'Barlow Condensed',sans-serif">Nível</div>
                <div style="font-size:26px;font-weight:800;font-family:'Barlow Condensed',sans-serif">${lvl.level}</div>
              </div>
            </div>
            <div style="height:8px;background:rgba(255,255,255,.12);border-radius:4px;overflow:hidden">
              <div style="height:100%;width:${lvl.pct}%;background:#fbbf24;border-radius:4px"></div>
            </div>
            <div style="font-size:10.5px;color:#94a3b8;margin-top:5px">${lvl.xpIntoLevel}/${lvl.xpForNext} XP pro nível ${lvl.level + 1}</div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px">
            <div style="background:var(--bg2);padding:14px 8px;border-radius:10px;text-align:center">
              <div style="font-size:20px;font-weight:800;color:#2d6a4f">${totalCorrect}</div>
              <div style="font-size:9.5px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Cliques certos</div>
            </div>
            <div style="background:var(--bg2);padding:14px 8px;border-radius:10px;text-align:center">
              <div style="font-size:20px;font-weight:800;color:var(--red2)">${totalWrong}</div>
              <div style="font-size:9.5px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Cliques errados</div>
            </div>
            <div style="background:var(--bg2);padding:14px 8px;border-radius:10px;text-align:center">
              <div style="font-size:20px;font-weight:800;color:var(--red)">${overallPct}%</div>
              <div style="font-size:9.5px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase">Precisão geral</div>
            </div>
          </div>
          ${
            best
              ? `<div style="display:flex;align-items:center;gap:10px;padding:12px 15px;background:rgba(45,106,79,.06);border-left:3px solid #2d6a4f;border-radius:6px;margin-bottom:10px">
                <div style="font-size:20px">${best.pct === 100 ? '💯' : '🏆'}</div>
                <div>
                  <div style="font-size:10px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase;font-family:'Barlow Condensed',sans-serif">Minigame que você mais mandou bem</div>
                  <div style="font-size:14px;color:var(--ink);font-weight:700">${best.label} <span style="color:#2d6a4f;font-weight:800">(${best.pct === 100 ? '100% completo!' : best.pct + '%'})</span></div>
                </div>
              </div>`
              : ''
          }
          ${
            showWorst
              ? `<div style="display:flex;align-items:center;gap:10px;padding:12px 15px;background:var(--red-dim);border-left:3px solid var(--red);border-radius:6px;margin-bottom:18px">
                <div style="font-size:20px">🎯</div>
                <div>
                  <div style="font-size:10px;color:var(--ink4);letter-spacing:1px;text-transform:uppercase;font-family:'Barlow Condensed',sans-serif">Minigame que mais te derrubou</div>
                  <div style="font-size:14px;color:var(--ink);font-weight:700">${showWorst.label} <span style="color:var(--red2);font-weight:800">(${showWorst.pct}%, ${showWorst.wrong} erro${showWorst.wrong === 1 ? '' : 's'})</span></div>
                </div>
              </div>`
              : ''
          }
          <div style="border:1px solid var(--border);border-radius:10px;overflow:hidden;margin-bottom:20px">
            <div style="padding:10px 13px;background:var(--bg2);font-family:'Barlow Condensed',sans-serif;font-size:10.5px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);text-transform:uppercase">Desempenho por minigame</div>
            ${rowsHtml}
          </div>
          <button class="btn-check" style="background:var(--red);border:none;color:#fff;padding:11px 26px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer" onclick="ciGameState.lw.stage='p2-verbmatch';renderLivingWorlds();scrollToCIContent()">Continuar pra Fase 2 →</button>
        `;
      }

      function lwOpenWorld(id) {
        ciGameState.lw.worldId = id;
        ciGameState.lw.view = 'areas';
        renderLivingWorlds();
      }
      function lwBackToWorlds() {
        ciGameState.lw.view = 'worlds';
        renderLivingWorlds();
      }
      function lwOpenArea(id) {
        ciGameState.lw.areaId = id;
        ciGameState.lw.view = 'area';
        renderLivingWorlds();
      }
      function lwBackToAreas() {
        ciGameState.lw.view = 'areas';
        renderLivingWorlds();
      }
      function lwOpenSituation(id) {
        ciGameState.lw.situationId = id;
        ciGameState.lw.view = 'scenes';
        renderLivingWorlds();
      }
      function lwBackToArea() {
        ciGameState.lw.view = 'area';
        renderLivingWorlds();
      }
      function lwBackToScenes() {
        ciGameState.lw.view = 'scenes';
        renderLivingWorlds();
      }
      function lwBackToMoments() {
        ciGameState.lw.view = 'area';
        renderLivingWorlds();
        typeof scrollToCIContent === 'function' && scrollToCIContent();
      }
      function lwStartScene(id) {
        const lw = ciGameState.lw;
        lw.sceneId = id;
        lw.stage = 'p1-read';
        lw.p1QIdx = 0;
        lw.p1Answers = {};
        lw.p1OptOrder = {};
        lw.p2QIdx = 0;
        lw.p2Answers = {};
        lw.p2OptOrder = {};
        lw.clozeOrder = {};
        lw.p2ActionAnswers = {};
        lw.p1Stats = { byType: {} };
        lw.p2Stats = { byType: {} };
        // Jogo 3 da Fase 2 — Flash Reaction
        if (lw.flashTimerId) clearInterval(lw.flashTimerId);
        lw.flashIdx = 0;
        lw.flashXP = 0;
        lw.flashStreak = 0;
        lw.flashCorrect = 0;
        lw.flashOrder = null;
        lw.flashRunning = false;
        lw.flashAnswered = null;
        lw.flashOptOrder = {};
        lw.flashTimerId = null;
        // Jogo 4 da Fase 2 — Conectores do Piquenique (leitura preditiva)
        lw.connIdx = 0;
        lw.connXP = 0;
        lw.connCorrect = 0;
        lw.connAnswered = null;
        lw.connPicked = null;
        lw.connHintUsed = false;
        lw.connOptOrder = {};
        const content = LW_SCENE_CONTENT[id];
        lw._actionShuffle = content && content.phase2 ? content.phase2.actionScenes.map((sc) => shuffleArr(sc.options.map((_, i) => i))) : [];
        lw.view = 'scene';
        renderLivingWorlds();
      }
      // Rótulos exibidos no relatório pós-fase pra cada tipo de minigame.
      const LW_TYPE_LABELS = {
        'flash-context-blitz': 'Flash-Context Blitz',
        'cloze-group': 'Complete as lacunas',
        'category-match': 'Categorização',
        'word-fill-match': 'Encaixe de palavras',
        'image-choice': 'Escolha de imagem',
        'idiom-link-match': 'Idioms do Conto',
        'sentence-repair': 'Sentence Repair',
        'picnic-sorter': 'Picnic Sorter',
        'scene-matcher': 'Scene Matcher',
        'verb-context-matcher': 'Verb Context Matcher',
        choice: 'Múltipla escolha',
      };

      // Registra UM clique (certo ou errado) num minigame específico da fase
      // atual. Chamado a cada tentativa nos handlers de resposta (lwAnsQuiz,
      // lwAnsCloze, lwCatPick, lwCheckWordOne, lwAnsImageChoice)
      // — inclusive tentativas repetidas nos tipos que permitem retry
      // (category-match, word-fill-match). Alimenta o
      // relatório pós-fase (lwRenderP1Report).
      function lwTrackAttempt(keyPrefix, qType, isCorrect) {
        const lw = ciGameState.lw;
        const statsKey = keyPrefix + 'Stats';
        if (!lw[statsKey]) lw[statsKey] = { byType: {} };
        if (!lw[statsKey].byType[qType]) lw[statsKey].byType[qType] = { correct: 0, wrong: 0 };
        if (isCorrect) lw[statsKey].byType[qType].correct++;
        else lw[statsKey].byType[qType].wrong++;
      }

      function lwAnsQuiz(keyPrefix, qIdx, oi) {
        const lw = ciGameState.lw;
        const answersKey = keyPrefix + 'Answers';
        if (lw[answersKey][qIdx] !== undefined) return;
        lw[answersKey][qIdx] = oi;
        const scene = LW_SCENES.find((s) => s.id === lw.sceneId);
        const content = LW_SCENE_CONTENT[scene.id];
        const questions = keyPrefix === 'p1' ? lwP1Questions(lw, content) : content.phase2.questions;
        const q = questions[qIdx];
        lwTrackAttempt(keyPrefix, q.type || 'choice', oi === q.answer);
        renderLivingWorlds();
      }
      function lwNextQuiz(keyPrefix) {
        const lw = ciGameState.lw;
        const scene = LW_SCENES.find((s) => s.id === lw.sceneId);
        const content = LW_SCENE_CONTENT[scene.id];
        const questions = keyPrefix === 'p1' ? lwP1Questions(lw, content) : content.phase2.questions;
        const qIdxKey = keyPrefix + 'QIdx';
        if (lw[qIdxKey] < questions.length - 1) {
          lw[qIdxKey]++;
        } else if (keyPrefix === 'p1') {
          lw.stage = 'p1-report';
        } else {
          lw.stage = 'progress';
          lw.completed[scene.id] = true;
        }
        renderLivingWorlds();
        scrollToCIContent();
      }
      function lwPickAction(i, oi) {
        const lw = ciGameState.lw;
        if (lw.p2ActionAnswers[i] !== undefined) return;
        lw.p2ActionAnswers[i] = oi;
        renderLivingWorlds();
      }

