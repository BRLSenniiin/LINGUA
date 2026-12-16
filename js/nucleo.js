      // ═══════════════════════════════════
      // STATE
      // ═══════════════════════════════════

      const STORE_KEY = 'lingua-v1';

      function loadStore() {
        try {
          return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
        } catch (e) {
          return {};
        }
      }
      function saveStore(data) {
        localStorage.setItem(STORE_KEY, JSON.stringify(data));
      }

      let store = loadStore();
      if (!store.level) store.level = 'b1';
      if (!store.done) store.done = {};
      if (!store.notes) store.notes = {};
      if (!store.answers) store.answers = {};
      if (!store.wordBank) store.wordBank = {};
      if (!store.smResults) store.smResults = {};
      saveStore(store);

      let state = {
        view: 'home', // home | skill | lesson | progress
        skill: null,
        lesson: null,
        skillLevel: null,
      };

      // ═══════════════════════════════════
      // NAV BUILD
      // ═══════════════════════════════════

      function buildNav() {
        const nav = document.getElementById('nav-skills');
        SKILLS.forEach((s) => {
          const btn = document.createElement('button');
          btn.className = 'nav-skill';
          btn.dataset.skill = s.id;
          btn.textContent = s.icon + ' ' + s.name;
          btn.onclick = () => (s.isMethods ? showMethods() : showSkill(s.id));
          nav.appendChild(btn);
        });
      }

      // ═══════════════════════════════════
      // VIEW SWITCHING
      // ═══════════════════════════════════

      function showView(name) {
        if (typeof mmjSair === 'function') mmjSair();
        document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
        document.querySelectorAll('.progress-panel').forEach((p) => p.classList.remove('active'));
        document.querySelectorAll('.nav-skill').forEach((b) => b.classList.remove('active'));

        if (name === 'progress') {
          document.getElementById('panel-progress').classList.add('active');
          renderProgress();
        } else {
          document.getElementById('panel-' + name).classList.add('active');
        }

        state.view = name;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        updateStats();
      }

      // ═══════════════════════════════════
      // HOME
      // ═══════════════════════════════════

      function buildHome() {
        // skills grid
        const sg = document.getElementById('skills-grid');
        sg.innerHTML = '';
        SKILLS.forEach((s) => {
          const count = LESSONS.filter((l) => l.skill === s.id).length;
          const levels = [...new Set(LESSONS.filter((l) => l.skill === s.id).map((l) => l.level))];
          const dotsHtml = levels
            .map((lid) => {
              const lv = LEVELS.find((l) => l.id === lid);
              return `<span class="skill-level-dot" style="color:${lv.color};border-color:${lv.color}44;background:${lv.color}12">${lv.label}</span>`;
            })
            .join('');

          const card = document.createElement('div');
          card.className = 'skill-card';
          card.innerHTML = `
            <div class="skill-card-icon">${s.icon}</div>
            <div class="skill-card-name">${s.name}</div>
            <div class="skill-card-desc">${s.desc}</div>
            <div class="skill-card-levels">${dotsHtml}</div>
            <span class="skill-card-arrow">→</span>
          `;
          card.onclick = () => (s.isMethods ? showMethods() : showSkill(s.id));
          sg.appendChild(card);
        });

        renderRecentLessons();
        updateMyLevel();
        updateStats();
      }

      function renderRecentLessons() {
        const lv = store.level;
        const lvData = LEVELS.find((l) => l.id === lv);
        document.getElementById('recent-level-label').textContent = `— ${lvData?.label} ${lvData?.name}`;

        const items = LESSONS.filter((l) => l.level === lv).slice(0, 6);
        const grid = document.getElementById('recent-lessons');
        grid.innerHTML = '';
        if (!items.length) {
          grid.innerHTML = '<div style="color:var(--ink4);font-style:italic;grid-column:1/-1;padding:20px 0">Nenhuma lição neste nível ainda.</div>';
          return;
        }
        items.forEach((lesson) => renderLessonCard(lesson, grid));
      }

      function renderLessonCard(lesson, container) {
        const skill = SKILLS.find((s) => s.id === lesson.skill);
        const level = LEVELS.find((l) => l.id === lesson.level);
        const isDone = !!store.done[lesson.id];

        const card = document.createElement('div');
        card.className = 'lesson-card';
        card.innerHTML = `
          <div class="lesson-card-stripe" style="background:${skill?.color || 'var(--red)'}"></div>
          <div class="lesson-card-body">
            <div class="lesson-card-head">
              <span class="lesson-type-badge" style="color:${skill?.color};border-color:${skill?.color}44;background:${skill?.color}10">${lesson.type}</span>
              <span class="lesson-level-badge" style="background:${level?.color}">${level?.label}</span>
            </div>
            <div class="lesson-card-title">${lesson.title}</div>
            <div class="lesson-card-desc">${lesson.desc}</div>
            <div class="lesson-card-footer">
              <div class="lesson-card-meta">
                <span>${skill?.name}</span>
                <span>${level?.name}</span>
              </div>
              <span class="lesson-status ${isDone ? 'status-done' : 'status-new'}"><span class="lesson-seal ${isDone ? 'seal-done' : 'seal-new'}"></span>${isDone ? 'Feita' : 'Nova'}</span>
            </div>
          </div>
        `;
        card.onclick = () => showLesson(lesson.id);
        container.appendChild(card);
      }

