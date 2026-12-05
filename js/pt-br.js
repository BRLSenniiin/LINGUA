      // ═══════════════════════════════════
      // SISTEMA PT-BR — TRADUÇÃO INTELIGENTE
      // ═══════════════════════════════════

      // Dicionário de termos recorrentes do site
      // Palavra em inglês (lowercase) → tradução em PT-BR
      // Foca nos termos que aparecem repetidamente na interface e conteúdo
      const PT_DICT = {
        // navegação e interface
        study: 'estudo / estudar',
        studies: 'estudos',
        lesson: 'lição',
        lessons: 'lições',
        skill: 'habilidade',
        skills: 'habilidades',
        level: 'nível',
        levels: 'níveis',
        grammar: 'gramática',
        vocabulary: 'vocabulário',
        listening: 'compreensão auditiva',
        reading: 'leitura',
        writing: 'escrita',
        exercise: 'exercício',
        exercises: 'exercícios',
        practice: 'prática / praticar',
        complete: 'concluir / completo',
        completed: 'concluído',
        progress: 'progresso',
        notes: 'notas',
        explanation: 'explicação',
        example: 'exemplo',
        examples: 'exemplos',
        answer: 'resposta',
        answers: 'respostas',
        correct: 'correto',
        wrong: 'errado / incorreto',
        question: 'pergunta',
        questions: 'perguntas',
        reset: 'reiniciar',
        save: 'salvar',
        done: 'concluído / feito',
        back: 'voltar',
        home: 'início',
        chart: 'tabela / gráfico',
        tense: 'tempo verbal',
        tenses: 'tempos verbais',
        verb: 'verbo',
        verbs: 'verbos',
        noun: 'substantivo',
        nouns: 'substantivos',
        adjective: 'adjetivo',
        adverb: 'advérbio',
        sentence: 'frase',
        sentences: 'frases',
        phrase: 'expressão / frase',
        word: 'palavra',
        words: 'palavras',
        meaning: 'significado',
        translate: 'traduzir',
        translation: 'tradução',
        beginner: 'iniciante',
        intermediate: 'intermediário',
        advanced: 'avançado',
        elementary: 'elementar',
        choose: 'escolha',
        select: 'selecione',
        click: 'clique',
        tap: 'toque',
        flip: 'virar',
        check: 'verificar / checar',
        mark: 'marcar',
        feedback: 'comentário / retorno',
        habit: 'hábito',
        routine: 'rotina',
        fact: 'fato',
        state: 'estado',
        action: 'ação',
        temporary: 'temporário',
        permanent: 'permanente',
        formal: 'formal',
        informal: 'informal',
        greeting: 'saudação / cumprimento',
        greetings: 'saudações',
        introduction: 'apresentação / introdução',
        email: 'e-mail',
        subject: 'assunto',
        opening: 'abertura',
        closing: 'encerramento',
        fluent: 'fluente',
        fluency: 'fluência',
        pronunciation: 'pronúncia',
        phonetic: 'fonético',
        hypothesis: 'hipótese',
        consequence: 'consequência',
        condition: 'condição',
        reference: 'referência',
        singular: 'singular',
        plural: 'plural',
        subject: 'sujeito',
        object: 'objeto',
      };

      let ptMode = false;

      const ptCursor = document.getElementById('pt-cursor');
      const ptTooltip = document.getElementById('pt-tooltip');
      const ptBadge = document.getElementById('pt-badge');

      function togglePT() {
        ptMode = !ptMode;
        document.body.classList.toggle('pt-mode', ptMode);
        document.getElementById('pt-btn').classList.toggle('active', ptMode);
        ptBadge.classList.toggle('visible', ptMode);

        if (!ptMode) {
          ptCursor.classList.remove('visible', 'hit');
          ptTooltip.classList.remove('show');
        }
      }

      // ── MODO ESCURO ──────────────────────────────────────────────────
      // Alterna [data-theme="dark"] no <html> (ativa as variáveis de cor
      // escuras definidas no :root[data-theme='dark'] do CSS) e persiste
      // a escolha no localStorage, igual ao padrão já usado no site
      // (STORE_KEY, SRS_STORE_KEY etc.) para outras preferências salvas.
      const THEME_STORE_KEY = 'lingua-theme';

      function applyDarkMode(isDark) {
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        const btn = document.getElementById('theme-btn');
        if (btn) {
          btn.classList.toggle('active', isDark);
          btn.textContent = isDark ? '☀️' : '🌙';
          btn.title = isDark ? 'Modo claro' : 'Modo escuro';
        }
      }

      function initDarkMode() {
        applyDarkMode(localStorage.getItem(THEME_STORE_KEY) === 'dark');
      }

      function toggleDarkMode() {
        const isDark = document.documentElement.getAttribute('data-theme') !== 'dark';
        applyDarkMode(isDark);
        localStorage.setItem(THEME_STORE_KEY, isDark ? 'dark' : 'light');
      }

      // ── DESKTOP: cursor circular + tooltip ──────────────────────

      document.addEventListener('mousemove', (e) => {
        if (!ptMode) return;

        ptCursor.classList.add('visible');
        ptCursor.style.left = e.clientX + 'px';
        ptCursor.style.top = e.clientY + 'px';

        const word = getWordAtPoint(e.clientX, e.clientY);
        const translation = word ? PT_DICT[word] : null;

        if (translation) {
          ptCursor.classList.add('hit');
          ptTooltip.classList.add('show');
          ptTooltip.innerHTML = `<span style="font-size:8px;font-weight:800;letter-spacing:1.5px;background:rgba(255,255,255,0.2);padding:1px 5px;flex-shrink:0">PT</span>${word} = ${translation}`;

          const x = e.clientX;
          const y = e.clientY;
          ptTooltip.style.left = x + 'px';
          ptTooltip.style.top = y - 38 + 'px';

          requestAnimationFrame(() => {
            const rect = ptTooltip.getBoundingClientRect();
            if (rect.right > window.innerWidth - 8) ptTooltip.style.left = window.innerWidth - rect.width - 12 + 'px';
            if (rect.left < 8) ptTooltip.style.left = '8px';
          });
        } else {
          ptCursor.classList.remove('hit');
          ptTooltip.classList.remove('show');
        }
      });

      document.addEventListener('mouseleave', () => {
        if (!ptMode) return;
        ptCursor.classList.remove('visible');
        ptTooltip.classList.remove('show');
      });

      // ── MOBILE: LONG PRESS ──────────────────────────────────────

      let longPressTimer = null;
      let longPressActive = false;
      const LONG_PRESS_MS = 500;

      // popup mobile — separado do tooltip desktop
      const mobilePopup = document.createElement('div');
      mobilePopup.id = 'pt-mobile-popup';
      mobilePopup.style.cssText = `
        position: fixed;
        background: #6b1212;
        color: #fff;
        padding: 10px 16px;
        font-family: 'Barlow Condensed', sans-serif;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.5px;
        pointer-events: none;
        z-index: 99999;
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.15s ease, transform 0.15s ease;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        transform: translateY(6px);
        max-width: 80vw;
        white-space: normal;
        text-align: center;
        line-height: 1.4;
      `;
      document.body.appendChild(mobilePopup);

      function showMobilePopup(word, translation, touchX, touchY) {
        mobilePopup.innerHTML = `<span style="font-size:9px;font-weight:800;letter-spacing:2px;background:rgba(255,255,255,0.18);padding:1px 6px;display:inline-block;margin-bottom:4px">PT-BR</span><br>${word} = <strong>${translation}</strong>`;
        mobilePopup.style.opacity = '1';
        mobilePopup.style.transform = 'translateY(0)';

        // posiciona acima do toque
        const popW = 200;
        let left = touchX - popW / 2;
        let top = touchY - 70;

        if (left < 10) left = 10;
        if (left + popW > window.innerWidth - 10) left = window.innerWidth - popW - 10;
        if (top < 70) top = touchY + 20; // se muito em cima, coloca embaixo

        mobilePopup.style.left = left + 'px';
        mobilePopup.style.top = top + 'px';
        mobilePopup.style.width = popW + 'px';
      }

      function hideMobilePopup() {
        mobilePopup.style.opacity = '0';
        mobilePopup.style.transform = 'translateY(6px)';
      }

      document.addEventListener(
        'touchstart',
        (e) => {
          if (!ptMode) return;

          const touch = e.touches[0];
          longPressActive = false;

          longPressTimer = setTimeout(() => {
            longPressActive = true;

            // detecta palavra no ponto do toque
            const word = getWordAtPoint(touch.clientX, touch.clientY);
            if (word) {
              const translation = PT_DICT[word];
              if (translation) {
                showMobilePopup(word, translation, touch.clientX, touch.clientY);
                // vibra levemente se disponível
                if (navigator.vibrate) navigator.vibrate(30);
              }
            }
          }, LONG_PRESS_MS);
        },
        { passive: true }
      );

      document.addEventListener(
        'touchend',
        () => {
          clearTimeout(longPressTimer);
          if (longPressActive) {
            // esconde após 2 segundos
            setTimeout(hideMobilePopup, 2000);
          }
        },
        { passive: true }
      );

      document.addEventListener(
        'touchmove',
        () => {
          // cancela se arrastar
          clearTimeout(longPressTimer);
          hideMobilePopup();
        },
        { passive: true }
      );

      // detecta palavra por coordenada (compartilhado entre desktop e mobile)
      function getWordAtPoint(x, y) {
        let node, offset;

        if (document.caretRangeFromPoint) {
          const range = document.caretRangeFromPoint(x, y);
          if (!range) return null;
          node = range.startContainer;
          offset = range.startOffset;
        } else if (document.caretPositionFromPoint) {
          const pos = document.caretPositionFromPoint(x, y);
          if (!pos) return null;
          node = pos.offsetNode;
          offset = pos.offset;
        } else {
          return null;
        }

        if (!node || node.nodeType !== Node.TEXT_NODE) return null;

        const text = node.textContent;
        if (!text) return null;

        let start = offset;
        let end = offset;
        while (start > 0 && /[a-zA-Z'-]/.test(text[start - 1])) start--;
        while (end < text.length && /[a-zA-Z'-]/.test(text[end])) end++;
        if (start === end) return null;

        return text
          .slice(start, end)
          .toLowerCase()
          .replace(/[^a-z'-]/g, '');
      }

