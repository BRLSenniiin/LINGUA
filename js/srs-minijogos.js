      // ═══════════════════════════════════
      // SRS PRACTICE MINIGAMES ("Pratique mais")
      // ═══════════════════════════════════

      let srsPracticeState = {
        term: null,
        tab: 'gap',
        gap: null,
        reverse: null,
        free: null,
      };

      function setSRSPracticeTab(tab) {
        srsPracticeState.tab = tab;
        ['gap', 'reverse', 'free'].forEach((t) => {
          const btn = document.getElementById(`srsp-btn-${t}`);
          if (btn) btn.classList.toggle('active', t === tab);
        });
        renderSRSPracticeGames();
      }

      // pick up to n sentences for the term that have both s and pt where possible
      function srsPracticePool(term) {
        const d = srsData[term];
        if (!d) return [];
        // prefer allSentences (full history), de-duped by sentence text
        const seen = new Set();
        const pool = [];
        d.allSentences.forEach((x) => {
          if (!seen.has(x.s)) {
            seen.add(x.s);
            pool.push(x);
          }
        });
        return pool;
      }

      // ── IMPROVEMENT 6A: ADAPTIVE GAME SELECTION ─────────────────────────
      function srsDecideGamePhase(term) {
        const h = srsGetItemHistory(term);
        const isFirstEncounter = h.correct === 0 && h.errors === 0 && h.gameHistory.length === 0;

        if (isFirstEncounter) {
          return 'personal'; // → Primeira Impressão, then Picture Block
        }
        if (h.correct <= 1) {
          return 'gap'; // 0–1 correct recalls → Gap Fill only
        }
        if (h.correct === 2) {
          return 'reverse'; // 2 correct recalls → Reverse Translation unlocks
        }
        // h.correct >= 3
        if (srsHasRecentError(term)) {
          return 'reverse'; // 3+ correct, any recent error → Reverse Translation
        }
        return 'free'; // 3+ correct, no recent errors → Free Use
      }

      function srsStartAdaptiveFlow(term) {
        srsAdaptiveState.term = term;
        const h = srsGetItemHistory(term);
        const isFirstEncounter = h.correct === 0 && h.errors === 0 && h.gameHistory.length === 0;
        srsAdaptiveState.firstEncounter = isFirstEncounter;
        srsAdaptiveState.personalInput = srsGetPersonalNote(term);
        srsAdaptiveState.pictureAnswered = null;
        srsAdaptiveState.errorWindow = null;
        srsAdaptiveState.connectionShown = false;
        if (!srsAdaptiveState.sessionReviewedTerms.includes(term)) {
          srsAdaptiveState.sessionReviewedTerms.push(term);
          const meta = srsGetMeta(term);
          const c = meta.semanticCluster;
          srsAdaptiveState.sessionClusterCounts[c] = (srsAdaptiveState.sessionClusterCounts[c] || 0) + 1;
        }
        srsAdaptiveState.phase = srsDecideGamePhase(term);
        renderSRSAdaptiveFlow();
      }

      function renderSRSAdaptiveFlow() {
        const container = document.getElementById('srs-practice-content');
        if (!container) return;
        const term = srsAdaptiveState.term;
        const phase = srsAdaptiveState.phase;

        const PHASE_LABELS = {
          personal: '✨ Primeira Impressão',
          pictureblock: '🖼️ Qual imagem representa?',
          gap: '🧩 Gap Fill',
          reverse: '🔄 Tradução Reversa',
          free: '✍️ Uso Livre',
          errorRetry: '🔁 Reforço imediato',
          connection: '✨ Conexão',
        };
        const labelHtml = PHASE_LABELS[phase] ? `<div style="display:inline-block;background:var(--bg2);border:1px solid var(--border);color:var(--ink4);font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:4px 10px;margin-bottom:10px">${PHASE_LABELS[phase]}</div>` : '';

        // "Sua memória" card — shown above every game on every review after the first encounter note exists
        const note = srsGetPersonalNote(term);
        const memoryCardHtml =
          note && phase !== 'personal'
            ? `<div style="background:var(--gold-dim);border:1px solid var(--gold);padding:12px 16px;margin-bottom:14px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--gold2);margin-bottom:5px">💭 Sua memória</div>
                    <div style="font-size:13px;color:var(--ink2);line-height:1.7;font-style:italic">${note}</div>
                  </div>`
            : '';

        let body = '';
        if (phase === 'personal') body = srsBodyPersonalAssociation(term);
        else if (phase === 'pictureblock') body = srsBodyPictureBlock(term);
        else if (phase === 'gap') body = srsBodyAdaptiveGap(term);
        else if (phase === 'reverse') body = srsBodyAdaptiveReverse(term);
        else if (phase === 'free') body = srsBodyAdaptiveFree(term);
        else if (phase === 'errorRetry') body = srsBodyErrorRetry(term);
        else if (phase === 'connection') body = srsBodyConnection();

        container.innerHTML = labelHtml + memoryCardHtml + body;
      }

      // ── IMPROVEMENT 6B: PRIMEIRA IMPRESSÃO (personal association) ───────
      function srsBodyPersonalAssociation(term) {
        return `
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink);margin-bottom:4px">✨ Primeira Impressão</div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:24px;font-weight:700;color:var(--red2);text-align:center;padding:14px;background:var(--bg2);border:1px solid var(--border);margin:10px 0 14px">${term}</div>
                <div style="font-size:13px;color:var(--ink3);margin-bottom:10px;line-height:1.7">Escreva uma memória pessoal ou associação com essa expressão (1–2 frases).</div>
                <textarea id="srs-personal-textarea" placeholder="Pode ser em português ou inglês — o que vier à mente..." style="width:100%;min-height:80px;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:12px 14px;font-size:14px;font-family:'Barlow',sans-serif;outline:none;resize:vertical;box-sizing:border-box">${srsAdaptiveState.personalInput}</textarea>
                <div style="display:flex;justify-content:flex-end;margin-top:10px">
                  <button onclick="srsSubmitPersonalAssociation()" style="background:var(--gold);border:none;color:#2a1c00;padding:9px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">SALVAR E CONTINUAR →</button>
                </div>
                <div style="font-size:11px;color:var(--ink4);margin-top:8px;font-style:italic">Sem validação certa/errada aqui — é só para criar uma âncora pessoal.</div>`;
      }

      function srsSubmitPersonalAssociation() {
        const ta = document.getElementById('srs-personal-textarea');
        const text = ta ? ta.value.trim() : '';
        srsAdaptiveState.personalInput = text;
        if (text) srsSavePersonalNote(srsAdaptiveState.term, text);
        srsAdaptiveState.phase = 'pictureblock';
        renderSRSAdaptiveFlow();
      }

      // ── IMPROVEMENT 6C: PICTURE BLOCK ────────────────────────────────────
      function srsBodyPictureBlock(term) {
        const meta = srsGetMeta(term);
        const imgs = meta.imageDescriptions;
        if (!srsAdaptiveState._pbOptions) {
          const options = shuffleArr([
            { text: imgs.correct, correct: true },
            { text: imgs.distractors[0], correct: false },
            { text: imgs.distractors[1], correct: false },
          ]);
          srsAdaptiveState._pbOptions = options;
        }
        const options = srsAdaptiveState._pbOptions;
        const answered = srsAdaptiveState.pictureAnswered;

        const optsHtml = options
          .map((opt, i) => {
            let cls = 'srs-mc-option';
            if (answered !== null) {
              cls += ' disabled';
              if (opt.correct) cls += ' correct';
              else if (i === answered) cls += ' wrong';
            }
            return `<button class="${cls}" ${answered !== null ? 'disabled' : ''} onclick="srsAnswerPictureBlock(${i})" style="text-align:left;display:block;width:100%">${opt.text}</button>`;
          })
          .join('');

        const feedback =
          answered !== null
            ? `<div style="margin-top:10px;padding:12px 16px;background:var(--bg2);border-left:3px solid ${options[answered].correct ? '#2d6a4f' : 'var(--red)'};font-size:13px;color:${options[answered].correct ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                    ${options[answered].correct ? '✓ Exatamente isso.' : '✗ Não é essa. A correta capta o sentido real:'}
                    ${!options[answered].correct ? `<div style="margin-top:6px;color:var(--ink2)">${imgs.correct}</div>` : ''}
                  </div>`
            : '';

        const nextBtn = answered !== null ? `<div style="display:flex;justify-content:flex-end;margin-top:12px"><button onclick="srsAfterPictureBlock()" style="background:var(--red2);border:none;color:#fff;padding:9px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">CONTINUAR →</button></div>` : '';

        return `
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink);margin-bottom:10px">🖼️ Qual imagem representa "${term}"?</div>
                <div style="font-size:12px;color:var(--ink4);margin-bottom:12px">Escolha a descrição que melhor representa o significado real da expressão.</div>
                <div style="display:flex;flex-direction:column;gap:8px">${optsHtml}</div>
                ${feedback}
                ${nextBtn}`;
      }

      function srsAnswerPictureBlock(i) {
        if (srsAdaptiveState.pictureAnswered !== null) return;
        srsAdaptiveState.pictureAnswered = i;
        renderSRSAdaptiveFlow();
      }

      function srsAfterPictureBlock() {
        srsAdaptiveState._pbOptions = null;
        srsAdaptiveState.pictureAnswered = null;
        // After first-encounter flow (personal + picture block), proceed to Gap Fill per rule 0–1 correct
        srsAdaptiveState.phase = 'gap';
        renderSRSAdaptiveFlow();
      }

      function renderSRSPracticeGames() {
        const term = srsPracticeState.term;
        const container = document.getElementById('srs-practice-content');
        if (!container) return;

        if (srsPracticeState.tab === 'gap') renderSRSGapFill(term, container);
        else if (srsPracticeState.tab === 'reverse') renderSRSReverseTranslation(term, container);
        else if (srsPracticeState.tab === 'free') renderSRSFreeUse(term, container);
      }

      // ── ADAPTIVE WRAPPERS: delegate to existing minigame renderers ──────
      function srsBodyAdaptiveGap(term) {
        srsPracticeState.term = term;
        if (!srsPracticeState.gap) srsPracticeState.gap = null;
        const tempDiv = document.createElement('div');
        renderSRSGapFill(term, tempDiv);
        return tempDiv.innerHTML;
      }

      function srsBodyAdaptiveReverse(term) {
        srsPracticeState.term = term;
        if (!srsPracticeState.reverse) srsPracticeState.reverse = null;
        const tempDiv = document.createElement('div');
        renderSRSReverseTranslation(term, tempDiv);
        return tempDiv.innerHTML;
      }

      function srsBodyAdaptiveFree(term) {
        srsPracticeState.term = term;
        if (!srsPracticeState.free) srsPracticeState.free = null;
        const tempDiv = document.createElement('div');
        renderSRSFreeUse(term, tempDiv);
        setTimeout(() => {
          const ta = document.getElementById('srs-free-textarea');
          if (ta)
            ta.addEventListener('input', () => {
              srsPracticeState.free.input = ta.value;
            });
        }, 50);
        return tempDiv.innerHTML;
      }

      // ── IMPROVEMENT 6E: ERROR EXPLOITATION — RETRY PRESENTATION ─────────
      function srsBodyErrorRetry(term) {
        const ew = srsAdaptiveState.errorWindow;
        if (!ew) {
          srsAdaptiveState.phase = srsDecideGamePhase(term);
          return '<div style="font-size:12px;color:var(--ink4);padding:12px 0">Carregando...</div>';
        }
        const banner = `<div style="background:var(--red-dim);border:1px solid rgba(139,26,26,0.25);border-left:3px solid var(--red);padding:10px 14px;font-size:12px;color:var(--red2);margin-bottom:12px;line-height:1.6">🔁 <strong>Reforço imediato:</strong> você errou esse item agora — vamos revisar com um formato diferente antes de seguir.</div>`;

        if (ew.failedGame === 'gap') {
          // re-present as Reverse Translation with scrambled word order (user arranges correctly)
          return banner + srsBodyScrambledReverse(term);
        }
        // if failed reverse or free, re-present as Gap Fill
        srsPracticeState.gap = null;
        const tempDiv = document.createElement('div');
        renderSRSGapFill(term, tempDiv);
        return banner + tempDiv.innerHTML;
      }

      // Scrambled-word reverse translation: user arranges words of the target sentence in order
      function srsBodyScrambledReverse(term) {
        if (!srsAdaptiveState._scrambled) {
          const pool = srsPracticePool(term).filter((x) => x.pt);
          const card = pool.length ? pool[Math.floor(Math.random() * pool.length)] : { s: term, pt: '', t: term };
          const words = card.s.replace(/[.?!]$/, '').split(' ');
          srsAdaptiveState._scrambled = {
            card,
            words: shuffleArr(words.map((w, i) => ({ w, i }))),
            correctOrder: words,
            placed: [],
            done: false,
          };
        }
        const sc = srsAdaptiveState._scrambled;
        const remaining = sc.words.filter((tok) => !sc.placed.some((p) => p.i === tok.i));
        const placedHtml = sc.placed.map((tok) => `<span style="display:inline-block;background:var(--bg2);border:1px solid var(--border);padding:6px 10px;margin:2px;font-family:'Libre Caslon Text', 'Playfair Display',serif">${tok.w}</span>`).join('');
        const remainingHtml = remaining.map((tok) => `<button onclick="srsScrambledPick(${tok.i})" style="display:inline-block;background:var(--surface);border:1px solid var(--red2);color:var(--ink);padding:6px 10px;margin:2px;font-family:'Libre Caslon Text', 'Playfair Display',serif;cursor:pointer">${tok.w}</button>`).join('');

        let resultHtml = '';
        if (sc.placed.length === sc.words.length) {
          const builtSentence = sc.placed.map((p) => p.w).join(' ');
          const isCorrect = builtSentence.toLowerCase() === sc.correctOrder.join(' ').toLowerCase();
          if (!sc.done) {
            sc.done = true;
            sc._wasCorrect = isCorrect;
            srsRecordGameResult(term, 'scrambled', isCorrect);
          }
          resultHtml = `<div style="margin-top:10px;padding:10px 14px;background:var(--bg2);border-left:3px solid ${sc._wasCorrect ? '#2d6a4f' : 'var(--red)'};font-size:13px;color:${sc._wasCorrect ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                  ${sc._wasCorrect ? '✓ Ordem correta!' : '✗ Ordem correta: ' + sc.correctOrder.join(' ')}
                </div>
                <div style="display:flex;justify-content:flex-end;margin-top:10px"><button onclick="srsFinishErrorRetry()" style="background:var(--red2);border:none;color:#fff;padding:9px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">CONTINUAR →</button></div>`;
        }

        return `
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Organize as palavras na ordem correta</div>
                <div class="srs-pt-prompt">"${sc.card.pt}"</div>
                <div style="min-height:46px;padding:10px;border:1px dashed var(--border);margin-bottom:10px">${placedHtml || '<span style="color:var(--ink4);font-size:12px">Toque nas palavras abaixo para montar a frase</span>'}</div>
                <div>${remainingHtml}</div>
                ${resultHtml}`;
      }

      function srsScrambledPick(i) {
        const sc = srsAdaptiveState._scrambled;
        if (!sc || sc.done) return;
        const tok = sc.words.find((w) => w.i === i);
        if (tok && !sc.placed.some((p) => p.i === i)) sc.placed.push(tok);
        renderSRSAdaptiveFlow();
      }

      function srsFinishErrorRetry() {
        srsAdaptiveState._scrambled = null;
        srsAdaptiveState.errorWindow = null; // cleared regardless of outcome
        srsAdaptiveState.phase = srsDecideGamePhase(srsAdaptiveState.term);
        renderSRSAdaptiveFlow();
      }

      // ── IMPROVEMENT 6D: SEMANTIC CLUSTERING — "CONEXÃO" INTERSTITIAL ────
      function srsBodyConnection() {
        const term = srsAdaptiveState.term;
        const meta = srsGetMeta(term);
        const cluster = meta.semanticCluster;
        // find another term reviewed this session sharing the same cluster
        const otherTerm = srsAdaptiveState.sessionReviewedTerms.find((t) => t !== term && srsGetMeta(t).semanticCluster === cluster);
        if (!otherTerm) {
          srsAdaptiveState.phase = srsDecideGamePhase(term);
          return '<div style="font-size:12px;color:var(--ink4);padding:12px 0">Carregando...</div>';
        }
        const d1 = srsData[term];
        const d2 = srsData[otherTerm];
        const ex1 = d1 && d1.allSentences && d1.allSentences[0] ? d1.allSentences[0].s : term;
        const ex2 = d2 && d2.allSentences && d2.allSentences[0] ? d2.allSentences[0].s : otherTerm;

        if (!srsAdaptiveState._connectionAnswered) srsAdaptiveState._connectionAnswered = null;
        const answered = srsAdaptiveState._connectionAnswered;
        const correctIdx = 0; // term (the more contextually fitting one for ex1 framing) — see explanation below

        const optsHtml = [term, otherTerm]
          .map((t, i) => {
            let cls = 'srs-mc-option';
            if (answered !== null) {
              cls += ' disabled';
              if (i === correctIdx) cls += ' correct';
              else if (i === answered) cls += ' wrong';
            }
            return `<button class="${cls}" ${answered !== null ? 'disabled' : ''} onclick="srsAnswerConnection(${i})">${t}</button>`;
          })
          .join('');

        const feedback =
          answered !== null
            ? `<div style="margin-top:10px;padding:12px 16px;background:var(--bg2);border-left:3px solid var(--gold);font-size:13px;color:var(--ink2);line-height:1.7">
                    💡 <strong>"${term}"</strong> e <strong>"${otherTerm}"</strong> compartilham território semântico (${cluster}), mas a escolha entre eles muda a nuance da frase — preste atenção ao contexto antes de escolher qual cabe melhor.
                  </div>`
            : '';

        const nextBtn = answered !== null ? `<div style="display:flex;justify-content:flex-end;margin-top:12px"><button onclick="srsAfterConnection()" style="background:var(--gold);border:none;color:#2a1c00;padding:9px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">CONTINUAR →</button></div>` : '';

        return `
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--ink);margin-bottom:4px">✨ Conexão</div>
                <div style="font-size:12px;color:var(--ink4);margin-bottom:14px">Dois itens da sua sessão compartilham território semântico: "<strong>${cluster}</strong>".</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">
                  <div style="background:var(--bg2);border:1px solid var(--border);padding:12px;text-align:center"><div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:18px;color:var(--red2);margin-bottom:4px">${term}</div><div style="font-size:12px;color:var(--ink3);font-style:italic">${ex1}</div></div>
                  <div style="background:var(--bg2);border:1px solid var(--border);padding:12px;text-align:center"><div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:18px;color:var(--red2);margin-bottom:4px">${otherTerm}</div><div style="font-size:12px;color:var(--ink3);font-style:italic">${ex2}</div></div>
                </div>
                <div style="font-size:13px;color:var(--ink2);margin-bottom:10px">Qual das duas expressões caberia melhor nesta frase: <em>"___ I just need a few more minutes to finish this."</em></div>
                <div style="display:flex;gap:8px">${optsHtml}</div>
                ${feedback}
                ${nextBtn}
                <div style="font-size:11px;color:var(--ink4);margin-top:10px;font-style:italic">Esta tela não afeta sua pontuação — é só para reforçar nuance.</div>`;
      }

      function srsAnswerConnection(i) {
        if (srsAdaptiveState._connectionAnswered !== null && srsAdaptiveState._connectionAnswered !== undefined) return;
        srsAdaptiveState._connectionAnswered = i;
        renderSRSAdaptiveFlow();
      }

      function srsAfterConnection() {
        srsAdaptiveState._connectionAnswered = null;
        srsAdaptiveState.connectionShown = true;
        srsAdaptiveState.phase = srsDecideGamePhase(srsAdaptiveState.term);
        renderSRSAdaptiveFlow();
      }

      // ── MINIGAME 1: GAP FILL ──
      function renderSRSGapFill(term, container) {
        if (!srsPracticeState.gap) {
          const pool = srsPracticePool(term);
          const items = shuffleArr(pool)
            .slice(0, Math.min(5, pool.length))
            .map((card) => {
              const target = card.t;
              const safe = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
              const re = new RegExp(`\\b(${safe})\\b`, 'i');
              let match = card.s.match(re);
              let actualTarget, blanked;
              if (match) {
                actualTarget = match[0];
                blanked = card.s.replace(re, '___');
              } else {
                // Fallback: target words may not be contiguous in the sentence
                // (separable constructions like "made a ___ point" or "let ___ get to you").
                // Allow up to 4 inserted words between each word of the target and blank the
                // whole matched span, instead of silently leaving the sentence unblanked.
                const words = target.split(/\s+/).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).filter(Boolean);
                let flexMatch = null;
                if (words.length > 1) {
                  let pattern = `\\b${words[0]}\\b`;
                  for (let wi = 1; wi < words.length; wi++) pattern += `(?:\\s+\\S+){0,4}?\\s+\\b${words[wi]}\\b`;
                  flexMatch = card.s.match(new RegExp(pattern, 'i'));
                }
                // Keep the clean vocabulary phrase as the answer choice (same form as the
                // distractors) — the flex match is only used to find what to blank out.
                actualTarget = target;
                blanked = flexMatch ? card.s.replace(flexMatch[0], '___') : card.s;
              }

              // build distractors: other targets in the pool + a couple of generic related words
              const otherTargets = [...new Set(pool.map((x) => x.t).filter((t) => t.toLowerCase() !== actualTarget.toLowerCase()))];
              let distractors = shuffleArr(otherTargets).slice(0, 3);
              const fillers = ['something', 'always', 'really', 'never', 'just', 'still'];
              let fi = 0;
              while (distractors.length < 3) {
                const f = fillers[fi % fillers.length];
                if (f.toLowerCase() !== actualTarget.toLowerCase() && !distractors.includes(f)) distractors.push(f);
                fi++;
                if (fi > 12) break;
              }

              const options = shuffleArr([actualTarget, ...distractors.slice(0, 3)]);

              return {
                card,
                blanked,
                actualTarget,
                options,
                answered: null,
              };
            });

          srsPracticeState.gap = { items, idx: 0 };
        }

        const state = srsPracticeState.gap;
        const total = state.items.length;

        if (!total) {
          container.innerHTML = `<div style="font-size:12px;color:var(--ink4);font-style:italic;padding:16px 0">Não há frases suficientes para este minijogo ainda.</div>`;
          return;
        }

        if (state.idx >= total) {
          const correct = state.items.filter((it) => it.answered === it.actualTarget).length;
          container.innerHTML = `
              <div style="background:var(--surface);border:1px solid var(--border);border-top:3px solid #2d6a4f;padding:24px;text-align:center">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:42px;font-weight:900;color:#2d6a4f;line-height:1">${correct}/${total}</div>
                <div style="font-size:12px;color:var(--ink4);margin-bottom:14px">corretas no Gap Fill</div>
                <button class="btn-scene-nav" onclick="srsPracticeState.gap=null;renderSRSGapFill('${term.replace(/'/g, "\\'")}',document.getElementById('srs-practice-content'))">Jogar novamente</button>
              </div>`;
          return;
        }

        const item = state.items[state.idx];
        const answered = item.answered;

        const optsHtml = item.options
          .map((opt) => {
            let cls = 'srs-mc-option';
            if (answered !== null) {
              cls += ' disabled';
              if (opt === item.actualTarget) cls += ' correct';
              else if (opt === answered) cls += ' wrong';
            }
            return `<button class="${cls}" ${answered !== null ? 'disabled' : ''} onclick="srsGapAnswer('${opt.replace(/'/g, "\\'")}')">${opt}</button>`;
          })
          .join('');

        const feedback =
          answered !== null
            ? `<div style="margin-top:8px;font-size:13px;padding:10px 14px;background:var(--bg2);border-left:3px solid ${answered === item.actualTarget ? '#2d6a4f' : 'var(--red)'};color:${answered === item.actualTarget ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                  ${answered === item.actualTarget ? '✓ ' : '✗ Resposta: ' + item.actualTarget + '. '}${item.card.pt ? `<em style="font-style:italic">${item.card.pt}</em>` : ''}
                </div>`
            : '';

        container.innerHTML = `
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Complete a frase · ${state.idx + 1}/${total}</div>
            <div class="srs-gap-sentence">${item.blanked.replace('___', '<span class="srs-gap-blank">___</span>')}</div>
            <div>${optsHtml}</div>
            ${feedback}
            <div style="display:flex;justify-content:flex-end;margin-top:10px">
              <button class="btn-check" style="background:#2d6a4f;border:none;color:#fff;padding:9px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer;${answered === null ? 'opacity:0.4;cursor:not-allowed' : ''}"
                ${answered === null ? 'disabled' : ''} onclick="srsGapNext()">
                ${state.idx + 1 < total ? 'Próxima →' : 'Ver resultado →'}
              </button>
            </div>`;
      }

      function srsGapAnswer(opt) {
        const state = srsPracticeState.gap;
        const item = state.items[state.idx];
        if (item.answered !== null) return;
        item.answered = opt;
        const wasCorrect = opt === item.actualTarget;
        if (wasCorrect) AudioEngine.speak(item.card.s, () => {});
        // Improvement 6A/6E: record per-item history; flag error window for re-presentation
        if (srsAdaptiveState.term === srsPracticeState.term) {
          srsRecordGameResult(srsPracticeState.term, 'gap', wasCorrect);
          if (!wasCorrect) srsAdaptiveState.errorWindow = { term: srsPracticeState.term, failedGame: 'gap' };
          renderSRSAdaptiveFlow();
        } else {
          renderSRSGapFill(srsPracticeState.term, document.getElementById('srs-practice-content'));
        }
      }

      function srsGapNext() {
        srsPracticeState.gap.idx++;
        const isLastInSet = srsPracticeState.gap.idx >= srsPracticeState.gap.items.length;
        if (srsAdaptiveState.term === srsPracticeState.term) {
          if (isLastInSet && srsAdaptiveState.errorWindow) {
            srsAdaptiveState.phase = 'errorRetry';
          } else if (isLastInSet) {
            srsAfterGameSet();
            return;
          }
          renderSRSAdaptiveFlow();
        } else {
          renderSRSGapFill(srsPracticeState.term, document.getElementById('srs-practice-content'));
        }
      }

      // After any game set completes cleanly (no pending error window), decide what's next:
      // Connection interstitial (if 2+ items from same cluster reviewed) → next adaptive phase.
      function srsAfterGameSet() {
        const term = srsAdaptiveState.term;
        const meta = srsGetMeta(term);
        const clusterCount = srsAdaptiveState.sessionClusterCounts[meta.semanticCluster] || 0;
        if (clusterCount >= 2 && !srsAdaptiveState.connectionShown) {
          srsAdaptiveState.phase = 'connection';
        } else {
          srsAdaptiveState.phase = srsDecideGamePhase(term);
        }
        renderSRSAdaptiveFlow();
      }

      // ── MINIGAME 2: REVERSE TRANSLATION ──
      function renderSRSReverseTranslation(term, container) {
        if (!srsPracticeState.reverse) {
          const pool = srsPracticePool(term).filter((x) => x.pt);
          if (pool.length < 2) {
            srsPracticeState.reverse = { items: [], idx: 0, insufficient: true };
          } else {
            const usable = shuffleArr(pool).slice(0, Math.min(4, pool.length));
            const allOptions = pool.map((x) => x.s);

            const items = usable.map((card) => {
              const distractors = shuffleArr(allOptions.filter((s) => s !== card.s)).slice(0, 3);
              const options = shuffleArr([card.s, ...distractors]);
              return { card, options, answered: null };
            });
            srsPracticeState.reverse = { items, idx: 0, insufficient: false };
          }
        }

        const state = srsPracticeState.reverse;
        const total = state.items.length;

        if (state.insufficient || !total) {
          container.innerHTML = `<div style="font-size:12px;color:var(--ink4);font-style:italic;padding:16px 0">Não há frases com tradução PT-BR suficientes para este minijogo ainda.</div>`;
          return;
        }

        if (state.idx >= total) {
          const correct = state.items.filter((it) => it.answered === it.card.s).length;
          container.innerHTML = `
              <div style="background:var(--surface);border:1px solid var(--border);border-top:3px solid #1d6fa4;padding:24px;text-align:center">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:42px;font-weight:900;color:#1d6fa4;line-height:1">${correct}/${total}</div>
                <div style="font-size:12px;color:var(--ink4);margin-bottom:14px">corretas na Tradução Reversa</div>
                <button class="btn-scene-nav" onclick="srsPracticeState.reverse=null;renderSRSReverseTranslation('${term.replace(/'/g, "\\'")}',document.getElementById('srs-practice-content'))">Jogar novamente</button>
              </div>`;
          return;
        }

        const item = state.items[state.idx];
        const answered = item.answered;

        function highlightTarget(sentence, target) {
          if (!target) return sentence;
          const safe = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return sentence.replace(new RegExp(`(${safe})`, 'gi'), `<strong style="color:var(--red2)">$1</strong>`);
        }

        const optsHtml = item.options
          .map((opt) => {
            let cls = 'srs-mc-option';
            if (answered !== null) {
              cls += ' disabled';
              if (opt === item.card.s) cls += ' correct';
              else if (opt === answered) cls += ' wrong';
            }
            const display = answered !== null && opt === item.card.s ? highlightTarget(opt, item.card.t) : opt;
            return `<button class="${cls}" ${answered !== null ? 'disabled' : ''} onclick="srsReverseAnswer('${opt.replace(/'/g, "\\'")}')">${display}</button>`;
          })
          .join('');

        const feedback = answered !== null ? `<div style="margin-top:8px;font-size:13px;padding:10px 14px;background:var(--bg2);border-left:3px solid ${answered === item.card.s ? '#2d6a4f' : 'var(--red)'};color:${answered === item.card.s ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">${answered === item.card.s ? '✓ Correto! ' : '✗ '}${highlightTarget(item.card.s, item.card.t)}</div>` : '';

        container.innerHTML = `
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Qual frase corresponde a esta tradução? · ${state.idx + 1}/${total}</div>
            <div class="srs-pt-prompt">"${item.card.pt}"</div>
            <div>${optsHtml}</div>
            ${feedback}
            <div style="display:flex;justify-content:flex-end;margin-top:10px">
              <button class="btn-check" style="background:#1d6fa4;border:none;color:#fff;padding:9px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer;${answered === null ? 'opacity:0.4;cursor:not-allowed' : ''}"
                ${answered === null ? 'disabled' : ''} onclick="srsReverseNext()">
                ${state.idx + 1 < total ? 'Próxima →' : 'Ver resultado →'}
              </button>
            </div>`;
      }

      function srsReverseAnswer(opt) {
        const state = srsPracticeState.reverse;
        const item = state.items[state.idx];
        if (item.answered !== null) return;
        item.answered = opt;
        const wasCorrect = opt === item.card.s;
        if (wasCorrect) AudioEngine.speak(item.card.s, () => {});
        if (srsAdaptiveState.term === srsPracticeState.term) {
          srsRecordGameResult(srsPracticeState.term, 'reverse', wasCorrect);
          if (!wasCorrect) srsAdaptiveState.errorWindow = { term: srsPracticeState.term, failedGame: 'reverse' };
          renderSRSAdaptiveFlow();
        } else {
          renderSRSReverseTranslation(srsPracticeState.term, document.getElementById('srs-practice-content'));
        }
      }

      function srsReverseNext() {
        srsPracticeState.reverse.idx++;
        const isLastInSet = srsPracticeState.reverse.idx >= srsPracticeState.reverse.items.length;
        if (srsAdaptiveState.term === srsPracticeState.term) {
          if (isLastInSet && srsAdaptiveState.errorWindow) {
            srsAdaptiveState.phase = 'errorRetry';
          } else if (isLastInSet) {
            srsAfterGameSet();
            return;
          }
          renderSRSAdaptiveFlow();
        } else {
          renderSRSReverseTranslation(srsPracticeState.term, document.getElementById('srs-practice-content'));
        }
      }

      // ── MINIGAME 3: FREE USE ──
      function renderSRSFreeUse(term, container) {
        if (!srsPracticeState.free) {
          srsPracticeState.free = { input: '', revealed: false };
        }
        const state = srsPracticeState.free;
        const pool = srsPracticePool(term);
        const examples = shuffleArr(pool).slice(0, Math.min(3, pool.length));

        const examplesHtml = state.revealed
          ? examples
              .map((ex) => {
                function highlightTarget(sentence, target) {
                  if (!target) return sentence;
                  const safe = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                  return sentence.replace(new RegExp(`(${safe})`, 'gi'), `<strong style="color:var(--red2)">$1</strong>`);
                }
                return `<div class="srs-example-card">${highlightTarget(ex.s, ex.t)}${ex.pt ? `<em>${ex.pt}</em>` : ''}</div>`;
              })
              .join('')
          : '';

        container.innerHTML = `
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Escreva sua própria frase</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:26px;font-weight:700;color:var(--red2);text-align:center;padding:14px;background:var(--bg2);border:1px solid var(--border);margin-bottom:14px">${term}</div>
            <textarea class="srs-free-input" id="srs-free-textarea" placeholder="Escreva uma frase em inglês usando &quot;${term}&quot;...">${state.input}</textarea>
            <div style="display:flex;justify-content:flex-end;margin-top:10px;margin-bottom:${state.revealed ? '14px' : '0'}">
              <button class="btn-check" style="background:#7b3fa0;border:none;color:#fff;padding:9px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                onclick="srsFreeUseReveal()">
                ${state.revealed ? 'Ver outros exemplos' : 'Comparar com exemplos →'}
              </button>
            </div>
            ${
              state.revealed
                ? `
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">Exemplos reais do banco</div>
            ${examplesHtml}
            <div style="font-size:12px;color:var(--ink4);font-style:italic;margin-top:8px">Compare sua frase com os exemplos. Não existe certo ou errado aqui — apenas observe se o uso faz sentido.</div>
            ${srsAdaptiveState.term === term ? `<div style="display:flex;justify-content:flex-end;margin-top:14px"><button onclick="srsFinishFreeUse()" style="background:#7b3fa0;border:none;color:#fff;padding:9px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">CONCLUIR →</button></div>` : ''}`
                : ''
            }`;

        setTimeout(() => {
          const ta = document.getElementById('srs-free-textarea');
          if (ta) {
            ta.addEventListener('input', () => {
              srsPracticeState.free.input = ta.value;
            });
          }
        }, 50);
      }

      function srsFreeUseReveal() {
        const ta = document.getElementById('srs-free-textarea');
        if (ta) srsPracticeState.free.input = ta.value;
        srsPracticeState.free.revealed = true;
        if (srsAdaptiveState.term === srsPracticeState.term) {
          renderSRSAdaptiveFlow();
        } else {
          renderSRSFreeUse(srsPracticeState.term, document.getElementById('srs-practice-content'));
        }
      }

      function srsFinishFreeUse() {
        // Free Use has no right/wrong answer — log as a successful recall to progress mastery rules
        srsRecordGameResult(srsPracticeState.term, 'free', true);
        srsAfterGameSet();
      }

