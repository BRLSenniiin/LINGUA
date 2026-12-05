      // ═══════════════════════════════════
      // SKILL VIEW
      // ═══════════════════════════════════

      // ═══════════════════════════════════
      // MÉTODOS DE ESTUDO
      // ═══════════════════════════════════

      function showMethods() {
        document.querySelectorAll('.nav-skill').forEach((b) => b.classList.toggle('active', b.dataset.skill === 'metodos'));

        // build tabs
        const tabs = document.getElementById('method-tabs');
        tabs.innerHTML = '';
        METHODS.forEach((m, i) => {
          const btn = document.createElement('button');
          btn.className = 'method-tab' + (i === 0 ? ' active' : '');
          btn.innerHTML = `<span class="method-tab-icon">${m.icon}</span><span>${m.name}</span>`;
          const setActiveStyle = () => {
            btn.style.setProperty('--method-active-color', m.tagColor);
            btn.style.setProperty('--method-active-bg', m.tagColor + '1a');
          };
          if (i === 0) setActiveStyle();
          btn.onclick = () => {
            tabs.querySelectorAll('.method-tab').forEach((b) => {
              b.classList.remove('active');
              b.style.removeProperty('--method-active-color');
              b.style.removeProperty('--method-active-bg');
            });
            btn.classList.add('active');
            setActiveStyle();
            renderMethod(m.id);
          };
          tabs.appendChild(btn);
        });

        renderMethod(METHODS[0].id);

        // ativa panel-metodos
        document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
        document.querySelectorAll('.progress-panel').forEach((p) => p.classList.remove('active'));
        document.getElementById('panel-metodos').classList.add('active');
        state.view = 'metodos';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function _renderMethodGeneric(methodId) {
        const m = METHODS.find((x) => x.id === methodId);
        if (!m) return;
        const c = m.content;
        const container = document.getElementById('method-content');

        // fórmula
        const formulaHtml = c.formula
          ? `
          <div class="formula-box">
            <div class="formula-label">${c.formula.label}</div>
            <div class="formula-items">
              ${c.formula.items
                .map(
                  (f) => `
                <div class="formula-item">
                  <div class="formula-symbol">${f.symbol}</div>
                  <div class="formula-desc">${f.desc}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
          : '';

        // regras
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
              </div>
            `
              )
              .join('')}
          </div>
        `
          : '';

        // prática
        const practiceHtml = c.practice?.length
          ? `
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
              </div>
            `
              )
              .join('')}
          </div>
        `
          : '';

        // mitos
        const mythsHtml = c.myths?.length
          ? `
          <div class="method-section-title">Myths & truths</div>
          <div class="myth-list">
            ${c.myths
              .map(
                (x) => `
              <div class="myth-item">
                <div class="myth-wrong"><span style="font-size:14px;flex-shrink:0">✗</span> ${x.myth}</div>
                <div class="myth-right"><span style="font-size:14px;flex-shrink:0;color:#2d6a4f;margin-top:1px">✓</span> ${x.truth}</div>
              </div>
            `
              )
              .join('')}
          </div>
        `
          : '';

        // log pessoal
        const logKey = `method-log-${methodId}`;
        const savedLog = store.notes[logKey] || '';
        const logHtml = `
          <div class="method-section-title">Meu Diário de Estudo</div>
          <div class="method-log-box">
            <div class="method-log-header">
              <span class="method-log-title">O que estou consumindo agora</span>
              <button class="btn-save-note" id="log-btn-${methodId}" onclick="saveMethodLog('${methodId}')">>Salvar</button>
            </div>
            <textarea class="notes-area" id="log-${methodId}"
              placeholder="${c.log_placeholder}"
              style="min-height:160px">${savedLog}</textarea>
          </div>
        `;

        container.innerHTML = `
          setTimeout(() => srsSyncCardHeight(), 0);
          <div class="method-body">
            <div class="method-main">
              <p class="method-intro">${c.intro}</p>
              <p class="method-concept">${c.concept}</p>
              ${formulaHtml}
              ${rulesHtml}
              ${practiceHtml}
              ${mythsHtml}
              ${logHtml}
            </div>
            <aside class="method-sidebar">
              <div class="method-info-box">
                <div class="method-info-header">Ficha do Método</div>
                <div class="method-info-row">
                  <span class="method-info-key">Method</span>
                  <span class="method-info-val">${m.name}</span>
                </div>
                <div class="method-info-row">
                  <span class="method-info-key">Author</span>
                  <span class="method-info-val">${m.author}</span>
                </div>
                <div class="method-info-row">
                  <span class="method-info-key">Level</span>
                  <span class="method-info-val">${m.level}</span>
                </div>
                <div class="method-info-row">
                  <span class="method-info-key">Approach</span>
                  <span class="method-info-val">${m.tag}</span>
                </div>
              </div>
              <div class="method-info-box" style="border-top-color:var(--gold);padding:20px">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);line-height:1.7;margin-bottom:10px">"${m.summary}"</div>
                <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);text-transform:uppercase;font-family:'Barlow Condensed',sans-serif">— ${m.author}</div>
              </div>
            </aside>
          </div>
        `;

        // autosave log
        setTimeout(() => {
          const ta = document.getElementById(`log-${methodId}`);
          if (ta)
            ta.addEventListener('input', () => {
              store.notes[logKey] = ta.value;
              saveStore(store);
            });
        }, 100);
      }

      function saveMethodLog(methodId) {
        const ta = document.getElementById(`log-${methodId}`);
        if (!ta) return;
        store.notes[`method-log-${methodId}`] = ta.value;
        saveStore(store);
        const btn = document.getElementById(`log-btn-${methodId}`);
        if (btn) {
          btn.textContent = 'Salvo ✓';
          btn.classList.add('saved');
          setTimeout(() => {
            btn.textContent = 'Salvar';
            btn.classList.remove('saved');
          }, 1500);
        }
      }

