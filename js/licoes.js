      // ═══════════════════════════════════
      // LESSON VIEW
      // ═══════════════════════════════════

      function showLesson(lessonId) {
        const lesson = LESSONS.find((l) => l.id === lessonId);
        if (!lesson) return;
        state.lesson = lessonId;

        const skill = SKILLS.find((s) => s.id === lesson.skill);
        const level = LEVELS.find((l) => l.id === lesson.level);

        // breadcrumb
        document.getElementById('lesson-breadcrumb').innerHTML = `
          <span class="bc-link" onclick="showView('home')">Início</span>
          <span class="bc-sep">›</span>
          <span class="bc-link" onclick="showSkill('${lesson.skill}')">${skill?.name}</span>
          <span class="bc-sep">›</span>
          <span style="color:var(--ink3)">${lesson.title}</span>
        `;

        document.getElementById('lesson-title').textContent = lesson.title;
        document.getElementById('lesson-meta').innerHTML = `
          <span class="lesson-type-badge" style="color:${skill?.color};border-color:${skill?.color}44;background:${skill?.color}10">${lesson.type}</span>
          <span class="lesson-level-badge" style="background:${level?.color}">${level?.label} — ${level?.name}</span>
          ${store.done[lessonId] ? '<span class="lesson-status status-done">✓ Concluída</span>' : ''}
        `;

        const body = document.getElementById('lesson-body');
        body.innerHTML = '';

        const c = lesson.content;

        // Explicação
        if (c.explanation) {
          const box = document.createElement('div');
          box.className = 'explanation-box';
          box.innerHTML = `
            <div class="exp-title">Explicação</div>
            <div class="exp-body">${c.explanation}</div>
          `;
          if (c.examples && c.examples.length) {
            c.examples.forEach((ex) => {
              box.querySelector('.exp-body').innerHTML += `
                <div class="example-block">${ex.sentence} <em style="color:var(--ink4);font-size:12px;margin-left:8px">— ${ex.note}</em></div>
              `;
            });
          }
          body.appendChild(box);
        }

        // Gramática chart
        if (c.chart) {
          const chartEl = document.createElement('div');
          chartEl.className = 'grammar-chart';
          const rowsHtml = c.chart.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('');
          chartEl.innerHTML = `
            <div class="grammar-chart-header">Tabela de Referência</div>
            <table>
              <thead><tr>${c.chart.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          `;
          body.appendChild(chartEl);
        }

        // Vocabulary flashcards
        if (c.vocab && c.vocab.length) {
          const vHead = document.createElement('div');
          vHead.className = 'sec-head';
          vHead.innerHTML = `<span class="sec-title">Vocabulário</span><span class="sec-sub">— clique em um cartão para ver a tradução</span>`;
          body.appendChild(vHead);

          const vGrid = document.createElement('div');
          vGrid.className = 'vocab-grid';
          c.vocab.forEach((v) => {
            const card = document.createElement('div');
            card.className = 'vocab-card';
            card.innerHTML = `
              <div class="vocab-front">
                <div class="vocab-word">${v.word}</div>
                <div class="vocab-phonetic">${v.phonetic}</div>
                <div class="vocab-type">${v.type}</div>
                <div class="vocab-example">${v.example}</div>
              </div>
              <div class="vocab-back">
                <div class="vocab-word">${v.word}</div>
                <div class="vocab-translation">${v.translation}</div>
                <div class="vocab-example">${v.example}</div>
              </div>
              <span class="vocab-flip-hint">toque para virar</span>
            `;
            card.onclick = () => card.classList.toggle('flipped');
            vGrid.appendChild(card);
          });
          body.appendChild(vGrid);
        }

        // Quiz
        if (c.quiz && c.quiz.length) {
          const savedAnswers = store.answers[lessonId] || {};

          const qHead = document.createElement('div');
          qHead.className = 'sec-head';
          qHead.innerHTML = `<span class="sec-title">Exercícios</span><span class="sec-sub">— escolha a resposta correta</span>`;
          body.appendChild(qHead);

          const quizEl = document.createElement('div');
          quizEl.className = 'quiz-box';
          quizEl.id = 'quiz-' + lessonId;

          const questionsHtml = c.quiz
            .map((q, qi) => {
              const optionsHtml = q.options
                .map((opt, oi) => {
                  let cls = 'quiz-option';
                  if (savedAnswers[qi] !== undefined) {
                    if (oi === q.answer) cls += ' corretas';
                    else if (oi === savedAnswers[qi]) cls += ' wrong';
                  }
                  return `<button class="${cls}" onclick="selectOption('${lessonId}',${qi},${oi},${q.answer})">${opt}</button>`;
                })
                .join('');

              const feedbackCls = savedAnswers[qi] !== undefined ? 'quiz-feedback show ' + (savedAnswers[qi] === q.answer ? 'ok' : 'bad') : 'quiz-feedback';
              const feedbackText = savedAnswers[qi] !== undefined ? (savedAnswers[qi] === q.answer ? '✓ ' : '✗ ') + q.feedback : '';

              return `
              <div class="quiz-question" id="qq-${lessonId}-${qi}">
                <div class="quiz-q-text">${qi + 1}. ${q.q}</div>
                <div class="quiz-options">${optionsHtml}</div>
                <div class="${feedbackCls}" id="qf-${lessonId}-${qi}">${feedbackText}</div>
              </div>
            `;
            })
            .join('');

          const correct = Object.entries(savedAnswers).filter(([qi, a]) => a === c.quiz[qi]?.answer).length;
          const total = c.quiz.length;

          quizEl.innerHTML = `
            <div class="quiz-header">
              <span class="quiz-title">Exercício Prático</span>
              <span class="quiz-score" id="quiz-score-${lessonId}">${Object.keys(savedAnswers).length ? correct + '/' + total + ' corretas' : total + ' perguntas'}</span>
            </div>
            <div class="quiz-body">${questionsHtml}</div>
            <div class="quiz-footer">
              <button class="btn-reset" onclick="resetQuiz('${lessonId}')">Redefinir</button>
              <button class="btn-check" onclick="markDone('${lessonId}')">Marcar como concluída ✓</button>
            </div>
          `;
          body.appendChild(quizEl);
        }

        // Notes
        const noteVal = store.notes[lessonId] || '';
        const notesEl = document.createElement('div');
        notesEl.className = 'notes-box';
        notesEl.innerHTML = `
          <div class="notes-header">
            <span class="notes-title">Minhas Anotações</span>
            <button class="btn-save-note" id="note-btn-${lessonId}" onclick="saveNote('${lessonId}')">Salvar</button>
          </div>
          <textarea class="notes-area" id="note-${lessonId}"
            placeholder="Escreva suas anotações, exemplos ou observações pessoais aqui...">${noteVal}</textarea>
        `;
        body.appendChild(notesEl);

        // Auto-save notes
        setTimeout(() => {
          const ta = document.getElementById('note-' + lessonId);
          if (ta)
            ta.addEventListener('input', () => {
              store.notes[lessonId] = ta.value;
              saveStore(store);
            });
        }, 100);

        showView('lesson');
      }

      // ═══════════════════════════════════
      // QUIZ LOGIC
      // ═══════════════════════════════════

      function selectOption(lessonId, qi, optIdx, correctIdx) {
        const lesson = LESSONS.find((l) => l.id === lessonId);
        if (!lesson) return;
        if (!store.answers[lessonId]) store.answers[lessonId] = {};
        if (store.answers[lessonId][qi] !== undefined) return; // already answered

        store.answers[lessonId][qi] = optIdx;
        saveStore(store);

        // update UI
        const qEl = document.getElementById(`qq-${lessonId}-${qi}`);
        qEl.querySelectorAll('.quiz-option').forEach((btn, oi) => {
          if (oi === correctIdx) btn.classList.add('correct');
          else if (oi === optIdx) btn.classList.add('wrong');
        });

        const fb = document.getElementById(`qf-${lessonId}-${qi}`);
        const isCorrect = optIdx === correctIdx;
        fb.textContent = (isCorrect ? '✓ ' : '✗ ') + lesson.content.quiz[qi].feedback;
        fb.className = 'quiz-feedback show ' + (isCorrect ? 'ok' : 'bad');

        // update score
        const answers = store.answers[lessonId] || {};
        const correct = Object.entries(answers).filter(([q, a]) => Number(a) === lesson.content.quiz[Number(q)]?.answer).length;
        const scoreEl = document.getElementById(`quiz-score-${lessonId}`);
        if (scoreEl) scoreEl.textContent = `${correct}/${lesson.content.quiz.length} correct`;
      }

      function resetQuiz(lessonId) {
        store.answers[lessonId] = {};
        saveStore(store);
        showLesson(lessonId);
      }

      function markDone(lessonId) {
        store.done[lessonId] = true;
        saveStore(store);
        updateStats();
        const btn = document.querySelector(`#quiz-${lessonId} .btn-check`);
        if (btn) {
          btn.textContent = '✓ Concluída!';
          btn.style.background = '#2d6a4f';
        }
      }

      function saveNote(lessonId) {
        const ta = document.getElementById('note-' + lessonId);
        if (!ta) return;
        store.notes[lessonId] = ta.value;
        saveStore(store);
        const btn = document.getElementById('note-btn-' + lessonId);
        if (btn) {
          btn.textContent = 'Salvo ✓';
          btn.classList.add('saved');
          setTimeout(() => {
            btn.textContent = 'Salvar';
            btn.classList.remove('saved');
          }, 1500);
        }
      }

      // ═══════════════════════════════════
      // LEVEL
      // ═══════════════════════════════════

      function setLevel(levelId) {
        store.level = levelId;
        saveStore(store);
        updateMyLevel();
        renderRecentLessons();

        // se estiver na view skill, atualiza as lições também
        if (state.view === 'skill' && state.skill) {
          state.skillLevel = levelId;
          renderSkillLessons(state.skill, levelId);
        }
      }

      function updateMyLevel() {
        const lv = LEVELS.find((l) => l.id === store.level);
        if (!lv) return;
        const box = document.getElementById('my-level-box');
        const title = document.getElementById('my-level-title');
        const sub = document.getElementById('my-level-sub');
        if (box) box.dataset.level = lv.label;
        if (title) title.textContent = `${lv.label} — ${lv.name}`;
        if (sub) sub.textContent = LEVEL_DESCS[store.level] || '';
      }

      function openLevelPicker() {
        // agora o nível é mudado dentro de cada skill ou pelo widget da home
        showView('home');
      }

      // ═══════════════════════════════════
      // STATS
      // ═══════════════════════════════════

      function updateStats() {
        const total = LESSONS.length;
        const done = Object.keys(store.done).filter((k) => store.done[k]).length;
        document.getElementById('stat-lessons').textContent = total;
        document.getElementById('stat-done').textContent = done;
        document.getElementById('progress-pill-text').textContent = done + ' concluídas';
      }

      // ═══════════════════════════════════
      // PROGRESS VIEW
      // ═══════════════════════════════════

      function renderProgress() {
        const total = LESSONS.length;
        const done = Object.keys(store.done).filter((k) => store.done[k]).length;
        const noted = Object.keys(store.notes).filter((k) => store.notes[k]).length;

        document.getElementById('progress-overview').innerHTML = `
          <div class="progress-stat"><div class="progress-stat-num">${total}</div><div class="progress-stat-label">📚 Total de lições</div></div>
          <div class="progress-stat"><div class="progress-stat-num">${done}</div><div class="progress-stat-label">✅ Concluídas</div></div>
          <div class="progress-stat"><div class="progress-stat-num">${total - done}</div><div class="progress-stat-label">⏳ Restantes</div></div>
          <div class="progress-stat"><div class="progress-stat-num">${noted}</div><div class="progress-stat-label">✍️ Com anotações</div></div>
        `;

        const bySkill = document.getElementById('progress-by-skill');
        bySkill.innerHTML = '';
        SKILLS.forEach((s) => {
          const skillLessons = LESSONS.filter((l) => l.skill === s.id);
          const skillDone = skillLessons.filter((l) => store.done[l.id]).length;
          const pct = skillLessons.length ? Math.round((skillDone / skillLessons.length) * 100) : 0;

          const row = document.createElement('div');
          row.className = 'skill-progress-row';
          row.innerHTML = `
            <div class="spr-head">
              <span class="spr-name">${s.icon} ${s.name}</span>
              <span class="spr-count">${skillDone} / ${skillLessons.length}</span>
            </div>
            <div class="spr-bar">
              <div class="spr-fill" style="width:0%;background:${s.color}" data-pct="${pct}"></div>
            </div>
          `;
          bySkill.appendChild(row);
          setTimeout(() => {
            row.querySelector('.spr-fill').style.transform = `scaleX(${pct / 100})`;
          }, 100);
        });
      }

