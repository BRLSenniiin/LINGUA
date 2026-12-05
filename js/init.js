      // ═══════════════════════════════════
      // INIT
      // ═══════════════════════════════════

      buildNav();
      buildHome();
      updateStats();
      initDarkMode();

      // ESC volta
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (state.view === 'lesson') showSkill(state.skill || LESSONS.find((l) => l.id === state.lesson)?.skill);
          else if (state.view === 'skill') showView('home');
        }
      });