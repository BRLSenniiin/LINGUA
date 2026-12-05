      // ═══════════════════════════════════
      // LISTENING & SHADOWING SYSTEM
      // ═══════════════════════════════════

      // ── LS DATA ──
      // Each track: id, title, level, source, topic, duration_label
      // transcript: array of {id, text, chunks[], audio_text}
      // vocab: key words pre-activated in context setup
      // comprehension_q: questions after listening
      // shadow_linhas: linhas to shadow (subset of transcript, marked for rhythm practice)
      // chunk_targets: chunks to spot in Chunk Catcher game
      // gap_items: {pre, blank, post, answer, hint} for Missing Gap game

      const LS_TRACKS = [
        {
          id: 'ls-a2-01',
          title: 'A Busy Morning',
          level: 'a2',
          source: 'Everyday English',
          topic: 'Daily routines & morning habits',
          duration_label: '~45 sec',
          vocab: ['alarm', 'rush', 'skip', 'grab', 'commute'],
          transcript: [
            {
              id: 0,
              text: 'Every morning is the same for me.',
              audio_text: 'Every morning is the same for me.',
              chunks: ['Every morning'],
            },
            {
              id: 1,
              text: 'The alarm goes off at seven, and I always want to turn it off and go back to sleep.',
              audio_text: 'The alarm goes off at seven, and I always want to turn it off and go back to sleep.',
              chunks: ['goes off', 'go back to sleep'],
            },
            {
              id: 2,
              text: "But I can't do that. I have to be at work by nine.",
              audio_text: "But I can't do that. I have to be at work by nine.",
              chunks: ["can't do that", 'have to be'],
            },
            {
              id: 3,
              text: 'So I jump out of bed, make a quick coffee, and rush out the door.',
              audio_text: 'So I jump out of bed, make a quick coffee, and rush out the door.',
              chunks: ['jump out of bed', 'rush out the door'],
            },
            {
              id: 4,
              text: "Most days I skip breakfast. I know I shouldn't, but there's just no time.",
              audio_text: "Most days I skip breakfast. I know I shouldn't, but there's just no time.",
              chunks: ['skip breakfast', "there's just no time"],
            },
            {
              id: 5,
              text: "I grab my bag, lock the door, and I'm already thinking about the commute.",
              audio_text: "I grab my bag, lock the door, and I'm already thinking about the commute.",
              chunks: ['grab my bag', 'already thinking about'],
            },
          ],
          comprehension_q: [
            {
              q: 'What time does the alarm go off?',
              options: ["Six o'clock", "Seven o'clock", "Eight o'clock", 'Half past seven'],
              answer: 1,
              feedback: '"The alarm goes off at seven." — Linha 1 da transcrição.',
            },
            {
              q: "Why can't the speaker go back to sleep?",
              options: ['The coffee is ready', 'They have to be at work by nine', 'They feel too hungry', 'Their commute is long'],
              answer: 1,
              feedback: '"I have to be at work by nine." — A obrigação profissional impede.',
            },
            {
              q: 'What does the speaker usually skip?',
              options: ['Coffee', 'Shower', 'Breakfast', 'The commute'],
              answer: 2,
              feedback: '"Most days I skip breakfast." — skip = pular, não fazer.',
            },
            {
              q: 'Which chunk means "leave the house in a hurry"?',
              options: ['go back to sleep', 'grab my bag', 'rush out the door', 'jump out of bed'],
              answer: 2,
              feedback: '"Rush out the door" = sair correndo pela porta — expressão natural para sair com pressa.',
            },
          ],
          shadow_linhas: [1, 3, 4],
          chunk_targets: ['goes off', 'go back to sleep', 'rush out the door', 'skip breakfast', 'grab my bag'],
          gap_items: [
            {
              pre: 'The alarm',
              blank: 'goes off',
              post: 'at seven.',
              hint: 'phrasal verb: the alarm ___',
            },
            {
              pre: 'I always want to turn it off and',
              blank: 'go back to sleep',
              post: '.',
              hint: 'return to sleeping',
            },
            {
              pre: 'I',
              blank: 'jump out of bed',
              post: ', make a quick coffee...',
              hint: 'start the morning quickly',
            },
            { pre: 'Most days I', blank: 'skip breakfast', post: '.', hint: 'not eat breakfast' },
            {
              pre: 'I',
              blank: 'grab my bag',
              post: ', lock the door...',
              hint: 'take something quickly',
            },
          ],
        },
        {
          id: 'ls-a2-02',
          title: 'The Coffee Shop',
          level: 'a2',
          source: 'Everyday English',
          topic: 'Ordering & small talk',
          duration_label: '~40 sec',
          vocab: ['order', 'regular', 'take away', 'keep the change', 'catch up'],
          transcript: [
            {
              id: 0,
              text: 'I go to the same coffee shop every day.',
              audio_text: 'I go to the same coffee shop every day.',
              chunks: ['every day'],
            },
            {
              id: 1,
              text: 'The woman at the counter already knows my order.',
              audio_text: 'The woman at the counter already knows my order.',
              chunks: ['already knows my order'],
            },
            {
              id: 2,
              text: '"The usual?" she asks. "Yes please," I say. "To go."',
              audio_text: '"The usual?" she asks. "Yes please," I say. "To go."',
              chunks: ['The usual', 'To go'],
            },
            {
              id: 3,
              text: "While I wait, I check my phone. There's a message from a friend.",
              audio_text: "While I wait, I check my phone. There's a message from a friend.",
              chunks: ['While I wait', 'check my phone'],
            },
            {
              id: 4,
              text: 'She wants to meet for lunch and catch up. I write back: "Sounds good."',
              audio_text: 'She wants to meet for lunch and catch up. I write back: "Sounds good."',
              chunks: ['catch up', 'Sounds good'],
            },
            {
              id: 5,
              text: 'I pay for my coffee, tell her to keep the change, and head out into the street.',
              audio_text: 'I pay for my coffee, tell her to keep the change, and head out into the street.',
              chunks: ['keep the change', 'head out'],
            },
          ],
          comprehension_q: [
            {
              q: 'How does the barista know what to make?',
              options: ['She reads his name on the app', 'He always orders the same thing', 'He shows her his phone', 'She guesses'],
              answer: 1,
              feedback: '"Already knows my order" — ele é cliente regular e sempre pede o mesmo.',
            },
            {
              q: 'What does "catch up" mean in this context?',
              options: ['Run faster', 'Eat a meal', 'Talk and share news after time apart', 'Pay back money'],
              answer: 2,
              feedback: '"Catch up" = se atualizar, conversar depois de um tempo sem se ver.',
            },
            {
              q: 'What does "Sounds good" express?',
              options: ['Confusion', 'Agreement and enthusiasm', 'A question', 'Disappointment'],
              answer: 1,
              feedback: '"Sounds good" é uma resposta positiva e casual que significa "ótimo, topo" — muito comum na fala.',
            },
            {
              q: 'What does "to go" mean?',
              options: ['To walk there', 'To take away', 'To finish quickly', 'To order online'],
              answer: 1,
              feedback: '"To go" = para viagem, para levar — oposto de "for here" (para comer ali mesmo).',
            },
          ],
          shadow_linhas: [2, 4, 5],
          chunk_targets: ['The usual', 'catch up', 'Sounds good', 'keep the change', 'head out'],
          gap_items: [
            {
              pre: 'The woman at the counter already knows my',
              blank: 'order',
              post: '.',
              hint: 'what you ask for at a café',
            },
            {
              pre: '"',
              blank: 'The usual',
              post: '?" she asks.',
              hint: 'the same thing as always',
            },
            {
              pre: 'She wants to meet for lunch and',
              blank: 'catch up',
              post: '.',
              hint: 'talk after time apart',
            },
            {
              pre: 'I write back: "',
              blank: 'Sounds good',
              post: '."',
              hint: 'positive informal response',
            },
            {
              pre: 'I tell her to',
              blank: 'keep the change',
              post: '.',
              hint: 'give the extra money as tip',
            },
          ],
        },
        {
          id: 'ls-b1-01',
          title: 'Making a Decision',
          level: 'b1',
          source: 'Everyday English',
          topic: 'Weighing options & expressing uncertainty',
          duration_label: '~50 sec',
          vocab: ['weigh up', 'pros and cons', 'go with', 'gut feeling', 'commit'],
          transcript: [
            {
              id: 0,
              text: "I've been going back and forth on this for weeks now.",
              audio_text: "I've been going back and forth on this for weeks now.",
              chunks: ['going back and forth'],
            },
            {
              id: 1,
              text: "On one hand, it's a great opportunity. On the other hand, the timing isn't ideal.",
              audio_text: "On one hand, it's a great opportunity. On the other hand, the timing isn't ideal.",
              chunks: ['On one hand', 'On the other hand'],
            },
            {
              id: 2,
              text: "I've tried to weigh up the pros and cons, but I keep going in circles.",
              audio_text: "I've tried to weigh up the pros and cons, but I keep going in circles.",
              chunks: ['weigh up', 'pros and cons', 'going in circles'],
            },
            {
              id: 3,
              text: 'My gut feeling says go for it. My head says wait.',
              audio_text: 'My gut feeling says go for it. My head says wait.',
              chunks: ['gut feeling', 'go for it'],
            },
            {
              id: 4,
              text: "The thing is, I know that if I wait too long, I'll miss the window.",
              audio_text: "The thing is, I know that if I wait too long, I'll miss the window.",
              chunks: ['The thing is', 'miss the window'],
            },
            {
              id: 5,
              text: "So I'm going to stop overthinking it and just commit. Whatever happens, at least I tried.",
              audio_text: "So I'm going to stop overthinking it and just commit. Whatever happens, at least I tried.",
              chunks: ['stop overthinking', 'at least I tried'],
            },
          ],
          comprehension_q: [
            {
              q: 'What does "going back and forth" mean?',
              options: ['Travelling somewhere', 'Being unable to decide', 'Changing jobs', 'Moving forward'],
              answer: 1,
              feedback: '"Going back and forth" = ficar oscilando entre opções, sem chegar a uma decisão.',
            },
            {
              q: 'What does "gut feeling" refer to?',
              options: ['A stomach ache', 'A logical analysis', 'An instinctive reaction', "A friend's opinion"],
              answer: 2,
              feedback: '"Gut feeling" = instinto, sensação interna que não vem de análise racional.',
            },
            {
              q: 'Why is the speaker afraid of waiting too long?',
              options: ['The offer will cost more', 'They will miss the opportunity', 'Their friend will decide first', 'The timing will get worse'],
              answer: 1,
              feedback: '"Miss the window" = perder a janela de oportunidade — a chance vai fechar.',
            },
            {
              q: 'What decision does the speaker finally make?',
              options: ['To wait another week', 'To ask someone else', 'To commit and stop overthinking', 'To ignore the opportunity'],
              answer: 2,
              feedback: '"I\'m going to stop overthinking it and just commit." — decisão final de agir.',
            },
          ],
          shadow_linhas: [1, 3, 5],
          chunk_targets: ['going back and forth', 'weigh up', 'gut feeling', 'go for it', 'The thing is', 'miss the window'],
          gap_items: [
            {
              pre: "I've been",
              blank: 'going back and forth',
              post: 'on this for weeks.',
              hint: 'unable to decide',
            },
            {
              pre: "I've tried to",
              blank: 'weigh up',
              post: 'the pros and cons.',
              hint: 'carefully consider both sides',
            },
            {
              pre: 'My',
              blank: 'gut feeling',
              post: 'says go for it.',
              hint: 'your instinct / inner voice',
            },
            {
              pre: '',
              blank: 'The thing is',
              post: ", I know if I wait I'll miss the window.",
              hint: 'common opener to share a key point',
            },
            {
              pre: "I'm going to stop overthinking it and just",
              blank: 'commit',
              post: '.',
              hint: 'make a firm decision',
            },
          ],
        },
        {
          id: 'ls-b1-02',
          title: 'Working from Home',
          level: 'b1',
          source: 'Everyday English',
          topic: 'Work habits & balance',
          duration_label: '~50 sec',
          vocab: ['boundary', 'distracted', 'dedicated', 'switch off', 'productive'],
          transcript: [
            {
              id: 0,
              text: 'Working from home sounds like a dream — until you actually try it.',
              audio_text: 'Working from home sounds like a dream — until you actually try it.',
              chunks: ['sounds like a dream', 'until you actually'],
            },
            {
              id: 1,
              text: "The first thing I noticed is that it's really hard to set boundaries.",
              audio_text: "The first thing I noticed is that it's really hard to set boundaries.",
              chunks: ['The first thing I noticed', 'set boundaries'],
            },
            {
              id: 2,
              text: 'When your office is your bedroom, you never fully switch off.',
              audio_text: 'When your office is your bedroom, you never fully switch off.',
              chunks: ['switch off'],
            },
            {
              id: 3,
              text: 'I started getting distracted by everything — laundry, the fridge, my phone.',
              audio_text: 'I started getting distracted by everything — laundry, the fridge, my phone.',
              chunks: ['getting distracted', 'started getting'],
            },
            {
              id: 4,
              text: 'What worked for me was having a dedicated workspace — a desk that I only use for work.',
              audio_text: 'What worked for me was having a dedicated workspace — a desk that I only use for work.',
              chunks: ['What worked for me', 'dedicated workspace'],
            },
            {
              id: 5,
              text: "The moment I sit down there, my brain knows it's time to focus. It's a simple trick, but it works.",
              audio_text: "The moment I sit down there, my brain knows it's time to focus. It's a simple trick, but it works.",
              chunks: ['The moment I', "it's a simple trick"],
            },
          ],
          comprehension_q: [
            {
              q: 'What is the main challenge the speaker mentions about working from home?',
              options: ['Internet connection problems', 'Setting boundaries between work and rest', 'Not having a desk', 'Colleagues interrupting calls'],
              answer: 1,
              feedback: '"It\'s really hard to set boundaries" — a fronteira entre trabalho e vida pessoal se dissolve.',
            },
            {
              q: 'What does "switch off" mean in this context?',
              options: ['Turn off a device', 'Stop working mentally', 'Leave the building', 'Go to sleep'],
              answer: 1,
              feedback: '"Switch off" = desligar mentalmente do trabalho. Quando o escritório é em casa, é difícil parar de pensar no trabalho.',
            },
            {
              q: 'What solution did the speaker find?',
              options: ['Working at a café', 'Having a dedicated workspace', 'Turning off the phone', 'Starting earlier in the day'],
              answer: 1,
              feedback: '"Having a dedicated workspace" — um espaço físico dedicado ajuda o cérebro a entrar no modo de trabalho.',
            },
            {
              q: 'What does "The moment I sit down there, my brain knows..." suggest?',
              options: ["It's a coincidence", 'The brain responds to physical cues', 'The speaker is tired', 'It only works sometimes'],
              answer: 1,
              feedback: 'O cérebro associa um espaço físico a um comportamento — estímulo ambiental como gatilho de foco.',
            },
          ],
          shadow_linhas: [0, 2, 5],
          chunk_targets: ['sounds like a dream', 'set boundaries', 'switch off', 'getting distracted', 'What worked for me'],
          gap_items: [
            {
              pre: 'Working from home',
              blank: 'sounds like a dream',
              post: '— until you actually try it.',
              hint: 'seems perfect at first',
            },
            {
              pre: "It's really hard to",
              blank: 'set boundaries',
              post: '.',
              hint: 'establish clear limits',
            },
            {
              pre: 'You never fully',
              blank: 'switch off',
              post: '.',
              hint: 'stop thinking about work',
            },
            {
              pre: 'I started',
              blank: 'getting distracted',
              post: 'by everything.',
              hint: 'losing focus',
            },
            {
              pre: '',
              blank: 'What worked for me',
              post: 'was having a dedicated workspace.',
              hint: 'what was effective for this person',
            },
          ],
        },
      ];

      // ── LS STATE ──
      let lsState = {
        tab: 'about',
        trackId: null,
        phase: 'context', // context | listen | shadow | feedback
        lineIdx: 0,
        shadowIdx: 0,
        compAnswers: {},
        chunkFound: {},
        gapAnswers: {},
        listenLineRevealed: {},
      };

      // ── LS MAIN ──
      function renderLSMethod() {
        const m = METHODS.find((x) => x.id === 'ls');
        const container = document.getElementById('method-content');
        container.innerHTML = `
          <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:36px;overflow-x:auto;scrollbar-width:none" id="ls-nav">
            <button class="la-nav-btn active" id="ls-btn-about"    onclick="switchLSTab('about')">📖 Sobre</button>
            <button class="la-nav-btn"        id="ls-btn-tracks"   onclick="switchLSTab('tracks')">🎧 Tracks</button>
            <button class="la-nav-btn"        id="ls-btn-games"    onclick="switchLSTab('games')">🎮 Minigames</button>
          </div>
          <div id="ls-tab-content"></div>`;
        renderLSSobre(m);
      }

      function switchLSTab(tab) {
        AudioEngine.stop();
        lsState.tab = tab;
        ['about', 'tracks', 'games'].forEach((t) => {
          const btn = document.getElementById(`ls-btn-${t}`);
          if (btn) btn.classList.toggle('active', t === tab);
        });
        if (tab === 'about') renderLSSobre(METHODS.find((x) => x.id === 'ls'));
        if (tab === 'tracks') renderLSTrackList();
        if (tab === 'games') renderLSGamesHub();
      }

      // ── ABOUT ──
      function renderLSSobre(m) {
        const c = m.content;
        const container = document.getElementById('ls-tab-content');

        const phasesHtml = c.phases
          .map(
            (p) => `
          <div style="background:var(--surface);border:1px solid var(--border);border-left:4px solid ${p.color};padding:16px 20px;margin-bottom:8px;display:flex;gap:16px;align-items:flex-start">
            <div style="font-size:24px;flex-shrink:0">${p.icon}</div>
            <div>
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:5px">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${p.color};background:${p.color}12;border:1px solid ${p.color}44;padding:1px 8px">Phase ${p.step}</span>
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:0.5px;color:var(--ink)">${p.label}</span>
              </div>
              <div style="font-size:13px;font-weight:300;color:var(--ink3);line-height:1.8">${p.desc}</div>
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

        const logKey = 'method-log-ls';
        const logVal = store.notes[logKey] || '';

        container.innerHTML = `
          <div class="method-body">
            <div class="method-main">
              <p class="method-intro">${c.intro}</p>
              <p class="method-concept">${c.concept}</p>
              <div class="method-section-title">The 4 Phases</div>
              ${phasesHtml}
              <div class="method-section-title" style="margin-top:32px">The 4 Principles</div>
              <div class="rules-list">${rulesHtml}</div>
              <div class="method-section-title">Meu Diário de Shadowing</div>
              <div class="method-log-box">
                <div class="method-log-header">
                  <span class="method-log-title">Sessões que completei hoje</span>
                  <button class="btn-save-note" id="log-btn-ls" onclick="saveMethodLog('ls')">>Salvar</button>
                </div>
                <textarea class="notes-area" id="log-ls" placeholder="${c.log_placeholder}" style="min-height:140px">${logVal}</textarea>
              </div>
            </div>
            <aside class="method-sidebar">
              <div class="method-info-box">
                <div class="method-info-header">Ficha do Método</div>
                <div class="method-info-row"><span class="method-info-key">Method</span><span class="method-info-val">${m.name}</span></div>
                <div class="method-info-row"><span class="method-info-key">Based on</span><span class="method-info-val">${m.author}</span></div>
                <div class="method-info-row"><span class="method-info-key">Level</span><span class="method-info-val">${m.level}</span></div>
                <div class="method-info-row"><span class="method-info-key">Focus</span><span class="method-info-val">${m.tag}</span></div>
                <div class="method-info-row"><span class="method-info-key">Tracks</span><span class="method-info-val">${LS_TRACKS.length} available</span></div>
                <div class="method-info-row"><span class="method-info-key">Phases</span><span class="method-info-val">4 per track</span></div>
              </div>
              <div class="method-info-box" style="border-top-color:#1d6fa4;padding:20px">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);line-height:1.7;margin-bottom:10px">"${m.summary}"</div>
              </div>
              <button class="btn-scene-nav primary" onclick="switchLSTab('tracks')"
                style="width:100%;text-align:center;background:#1d6fa4;color:#fff;border-color:#1d6fa4;margin-top:12px">
                🎧 Explorar Trilhas →
              </button>
              <button class="btn-scene-nav" onclick="switchLSTab('games')"
                style="width:100%;text-align:center;margin-top:8px">
                🎮 Minigames →
              </button>
            </aside>
          </div>`;

        setTimeout(() => {
          const ta = document.getElementById('log-ls');
          if (ta)
            ta.addEventListener('input', () => {
              store.notes['method-log-ls'] = ta.value;
              saveStore(store);
            });
        }, 100);
      }

      // ── TRACK LIST ──
      function renderLSTrackList() {
        const container = document.getElementById('ls-tab-content');
        const lvColors = { a2: '#52796f', b1: '#1d6fa4', b2: '#7b3fa0' };

        const tracksHtml = LS_TRACKS.map((t) => {
          const done = store.done['ls-' + t.id];
          const color = lvColors[t.level] || '#1d6fa4';
          return `
            <div style="background:var(--surface);border:1px solid var(--border);cursor:pointer;transition:all 0.18s;overflow:hidden;display:flex;flex-direction:column"
              onmouseover="this.style.borderColor='#1d6fa4';this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 20px rgba(29,111,164,0.1)'"
              onmouseout="this.style.borderColor='var(--border)';this.style.transform='';this.style.boxShadow=''"
              onclick="openLSTrack('${t.id}')">
              <div style="background:#1d6fa4;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.7)">${t.source}</span>
                <div style="display:flex;gap:6px;align-items:center">
                  <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:800;color:#fff;background:rgba(255,255,255,0.2);padding:2px 8px">${t.level.toUpperCase()}</span>
                  <span style="font-size:10px;color:rgba(255,255,255,0.6)">${t.duration_label}</span>
                </div>
              </div>
              <div style="padding:16px 18px;flex:1">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:700;letter-spacing:0.3px;color:var(--ink);margin-bottom:4px">${t.title}</div>
                <div style="font-size:12px;color:var(--ink4);margin-bottom:10px">${t.topic}</div>
                <div style="display:flex;flex-wrap:wrap;gap:4px">
                  ${t.vocab.map((w) => `<span style="font-size:10px;font-style:italic;color:var(--ink4);background:var(--bg2);padding:2px 8px;border:1px solid var(--border)">${w}</span>`).join('')}
                </div>
              </div>
              <div style="padding:10px 18px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;background:var(--bg2)">
                <div style="display:flex;gap:12px">
                  <span style="font-size:10px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">${t.transcript.length} linhas</span>
                  <span style="font-size:10px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">${t.shadow_linhas.length} shadow linhas</span>
                  <span style="font-size:10px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">${t.comprehension_q.length} perguntas</span>
                </div>
                ${done ? '<span style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;color:#2d6a4f">✓ DONE</span>' : '<span style="font-size:11px;color:#1d6fa4">→</span>'}
              </div>
            </div>`;
        }).join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:10px">
            <div>
              <div class="sec-title" style="font-size:18px">Listening Tracks</div>
              <div style="font-size:12px;color:var(--ink4);margin-top:2px">Each track goes through 4 phases: Context → Listen → Shadow → Feedback</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px;margin-bottom:32px">
            ${tracksHtml}
          </div>
          <div style="text-align:center">
            <button class="btn-scene-nav primary" onclick="switchLSTab('games')" style="background:#1d6fa4;color:#fff;border-color:#1d6fa4">
              🎮 Jump to Minigames →
            </button>
          </div>`;
      }

      // ── OPEN TRACK ──
      function openLSTrack(trackId) {
        lsState.trackId = trackId;
        lsState.phase = 'context';
        lsState.lineIdx = 0;
        lsState.shadowIdx = 0;
        lsState.compAnswers = {};
        lsState.chunkFound = {};
        lsState.gapAnswers = {};
        lsState.listenLineRevealed = {};
        AudioEngine.stop();
        renderLSTrackView();
        scrollToCIContent();
      }

      function renderLSTrackView() {
        const track = LS_TRACKS.find((t) => t.id === lsState.trackId);
        if (!track) return;
        const container = document.getElementById('ls-tab-content');

        const phases = ['context', 'listen', 'shadow', 'feedback'];
        const phaseLabels = ['1 · Context', '2 · Listen', '3 · Shadow', '4 · Feedback'];
        const phaseColors = ['#1d6fa4', '#2d6a4f', '#7b3fa0', '#8b1a1a'];
        const cur = lsState.phase;
        const curIdx = phases.indexOf(cur);

        const phasePips = phases
          .map(
            (p, i) => `
          <div style="flex:1;height:4px;background:${i < curIdx ? phaseColors[i] : i === curIdx ? phaseColors[i] : 'var(--border)'};border-radius:2px;transition:background 0.3s"></div>
        `
          )
          .join('');

        const phaseNav = phases
          .map(
            (p, i) => `
          <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${i <= curIdx ? phaseColors[i] : 'var(--ink4)'}">
            ${phaseLabels[i]}
          </div>`
          )
          .join('');

        let phaseContent = '';
        if (cur === 'context') phaseContent = renderLSContext(track);
        if (cur === 'listen') phaseContent = renderLSListen(track);
        if (cur === 'shadow') phaseContent = renderLSShadow(track);
        if (cur === 'feedback') phaseContent = renderLSFeedback(track);

        container.innerHTML = `
          <div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap">
              <button class="btn-scene-nav" onclick="renderLSTrackList()">← Todas as trilhas</button>
              <div style="flex:1">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;letter-spacing:0.5px;color:var(--ink)">${track.title}</div>
                <div style="font-size:11px;color:var(--ink4)">${track.topic}</div>
              </div>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:800;background:#1d6fa4;color:#fff;padding:3px 10px">${track.level.toUpperCase()}</span>
            </div>
            <!-- phase progress -->
            <div style="display:flex;gap:4px;margin-bottom:8px">${phasePips}</div>
            <div style="display:flex;justify-content:space-between;margin-bottom:24px">${phaseNav}</div>
            <!-- phase body -->
            ${phaseContent}
          </div>`;
      }

      // ── PHASE 1: CONTEXT ──
      function renderLSContext(track) {
        return `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#1d6fa4;padding:14px 20px">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">📋 Phase 1 — Context Setup</div>
              <div style="font-size:12px;color:rgba(255,255,255,0.65);margin-top:3px">Before you listen, activate your vocabulary and prepare your mind.</div>
            </div>
            <div style="padding:24px">
              <div style="margin-bottom:20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">Topic</div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);font-style:italic">${track.topic}</div>
              </div>
              <div style="margin-bottom:24px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Key vocabulary — these words will appear in the audio</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px">
                  ${track.vocab
                    .map(
                      (w) => `
                    <div style="background:rgba(29,111,164,0.06);border:1px solid rgba(29,111,164,0.25);padding:8px 14px;cursor:pointer;transition:all 0.15s"
                      onclick="AudioEngine.speak('${w}',()=>{}); this.style.background='rgba(29,111,164,0.15)'; setTimeout(()=>this.style.background='rgba(29,111,164,0.06)',800)">
                      <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;color:#1d6fa4;font-style:italic">${w}</div>
                      <div style="font-size:9px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px;text-transform:uppercase;margin-top:2px">tap to hear</div>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>
              <div style="background:#fffbf0;border:1px solid #e8c84a44;border-left:3px solid var(--gold);padding:12px 18px;margin-bottom:24px;font-size:13px;color:var(--ink2);line-height:1.8">
                <strong>Antes de ouvir:</strong> O que você espera ouvir sobre este tema? Pense em situações, vocabulário e expressões prováveis. Isso vai ajudar seu cérebro a reconhecer os padrões mais rápido.
              </div>
              <button class="btn-check" style="background:#1d6fa4;border:none;color:#fff;padding:12px 32px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;cursor:pointer"
                onclick="lsState.phase='listen';renderLSTrackView();scrollToCIContent()">
                Iniciar Escuta →
              </button>
            </div>
          </div>`;
      }

      // ── PHASE 2: LISTEN ──
      function renderLSListen(track) {
        const linhas = track.transcript;
        const revealed = lsState.listenLineRevealed;

        const linhasHtml = linhas
          .map((line, i) => {
            const isRevealed = !!revealed[i];
            return `
            <div style="background:var(--surface);border:1px solid var(--border);border-left:3px solid #2d6a4f;padding:14px 18px;margin-bottom:8px">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <button onclick="AudioEngine.speak('${line.audio_text.replace(/'/g, "\\'")}',()=>{})"
                  style="background:#2d6a4f;color:#fff;border:none;padding:6px 14px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;flex-shrink:0">
                  ▶ Line ${i + 1}
                </button>
                ${
                  isRevealed
                    ? `<div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;color:var(--ink);line-height:1.6;flex:1">
                      ${line.text.replace(new RegExp(`(${line.chunks.map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi'), `<strong style="color:#2d6a4f;border-bottom:2px solid rgba(45,106,79,0.3)">$1</strong>`)}
                     </div>`
                    : `<button onclick="lsState.listenLineRevealed[${i}]=true;renderLSTrackView()"
                      style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:5px 14px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer">
                      Show text
                     </button>`
                }
              </div>
            </div>`;
          })
          .join('');

        return `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#2d6a4f;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">👂 Phase 2 — Active Listening</div>
                <div style="font-size:12px;color:rgba(255,255,255,0.65);margin-top:2px">Listen to each line. Focus on chunks, not individual words.</div>
              </div>
              <button onclick="lsPlayTodas('${track.id}')"
                style="background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);color:#fff;padding:8px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                ▶ Play Todas
              </button>
            </div>
            <div style="padding:20px">
              <div style="background:#fffbf0;border-left:3px solid var(--gold);padding:10px 16px;margin-bottom:18px;font-size:13px;color:var(--ink2);line-height:1.7">
                Ouça cada linha. Tente entender o sentido geral — não palavra por palavra. Use "Show text" só depois de tentar entender. Os <strong style="color:#2d6a4f">chunks</strong> ficam marcados ao revelar.
              </div>
              ${linhasHtml}
              <button class="btn-check" style="background:#2d6a4f;border:none;color:#fff;padding:12px 32px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;cursor:pointer;margin-top:12px"
                onclick="lsState.phase='shadow';lsState.shadowIdx=0;renderLSTrackView();scrollToCIContent()">
                Continue to Shadowing →
              </button>
            </div>
          </div>`;
      }

      function lsPlayTodas(trackId) {
        const track = LS_TRACKS.find((t) => t.id === trackId);
        if (!track) return;
        AudioEngine.stop();
        let i = 0;
        function playNext() {
          if (i >= track.transcript.length) return;
          AudioEngine.speak(track.transcript[i].audio_text, () => {
            i++;
            setTimeout(playNext, 500);
          });
        }
        playNext();
      }

      // ── PHASE 3: SHADOW ──
      function renderLSShadow(track) {
        const shadowIdxs = track.shadow_linhas;
        const cur = lsState.shadowIdx;
        const total = shadowIdxs.length;

        if (cur >= total) {
          return `
            <div style="background:var(--surface);border:1px solid var(--border);padding:36px 32px;text-align:center">
              <div style="font-size:36px;margin-bottom:12px">🗣️</div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:900;color:#7b3fa0;margin-bottom:6px">Todas linhas shadowed!</div>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink3);max-width:360px;margin:0 auto 24px;line-height:1.7">
                Repita cada linha quantas vezes precisar. Quando sentir o ritmo, siga em frente.
              </div>
              <button class="btn-check" style="background:#7b3fa0;border:none;color:#fff;padding:12px 32px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;cursor:pointer"
                onclick="lsState.phase='feedback';renderLSTrackView();scrollToCIContent()">
                Continue to Feedback →
              </button>
            </div>`;
        }

        const lineIdx = shadowIdxs[cur];
        const line = track.transcript[lineIdx];

        // highlight chunks
        const highlighted = line.text.replace(new RegExp(`(${line.chunks.map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi'), `<strong style="color:#7b3fa0;border-bottom:2px solid rgba(123,63,160,0.35)">$1</strong>`);

        return `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#7b3fa0;padding:14px 20px;display:flex;align-items:center;justify-content:space-between">
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🗣️ Phase 3 — Shadowing</div>
                <div style="font-size:12px;color:rgba(255,255,255,0.65);margin-top:2px">Copy rhythm, intonation, and natural speed.</div>
              </div>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;color:rgba(255,255,255,0.7)">${cur + 1} / ${total}</span>
            </div>
            <div style="padding:28px">
              <div style="background:#fffbf0;border-left:3px solid var(--gold);padding:10px 16px;margin-bottom:20px;font-size:13px;color:var(--ink2);line-height:1.7">
                <strong>Como fazer:</strong> Pressione ▶ e repita imediatamente a frase em voz alta. Tente copiar o <em>ritmo</em> e a <em>entonação</em> — não só as palavras. Repita até sentir o fluxo natural.
              </div>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:24px;color:var(--ink);line-height:1.8;margin-bottom:20px;text-align:center;padding:20px;background:var(--bg2);border:1px solid var(--border)">
                ${highlighted}
              </div>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:20px">
                <button onclick="AudioEngine.speak('${line.audio_text.replace(/'/g, "\\'")}',()=>{})"
                  style="background:#7b3fa0;color:#fff;border:none;padding:12px 28px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;cursor:pointer">
                  ▶ Ouvir
                </button>
                <button onclick="AudioEngine.speak('${line.audio_text.replace(/'/g, "\\'")}',()=>{})"
                  style="background:transparent;border:1px solid #7b3fa0;color:#7b3fa0;padding:12px 20px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                  ↺ Repeat
                </button>
              </div>
              <div style="font-size:12px;color:var(--ink4);text-align:center;margin-bottom:20px;font-style:italic">
                Pratique quantas vezes precisar — depois avance para a próxima linha.
              </div>
              <div style="display:flex;gap:10px;justify-content:space-between">
                <button class="btn-reset" onclick="lsState.shadowIdx=Math.max(0,lsState.shadowIdx-1);renderLSTrackView()">← Back</button>
                <button class="btn-check" style="background:#7b3fa0;border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                  onclick="lsState.shadowIdx++;AudioEngine.stop();renderLSTrackView();scrollToCIContent()">
                  ${cur + 1 < total ? 'Next line →' : 'Finish shadowing →'}
                </button>
              </div>
            </div>
          </div>`;
      }

      // ── PHASE 4: FEEDBACK ──
      function renderLSFeedback(track) {
        const answered = lsState.compAnswers;
        const total = track.comprehension_q.length;
        const correct = Object.entries(answered).filter(([i, a]) => Number(a) === track.comprehension_q[Number(i)]?.answer).length;
        const isDone = store.done['ls-' + track.id];

        const questionsHtml = track.comprehension_q
          .map((q, qi) => {
            const chosen = answered[qi];
            const isCorrect = Number(chosen) === q.answer;

            const optHtml = q.options
              .map((opt, oi) => {
                let extra = '';
                if (chosen !== undefined) {
                  if (oi === q.answer) extra = 'background:rgba(45,106,79,0.1);border-color:#2d6a4f;color:#2d6a4f;';
                  else if (oi === Number(chosen)) extra = 'background:rgba(139,26,26,0.08);border-color:var(--red);color:var(--red);text-decoration:line-through;';
                }
                return `<button class="quiz-option" style="${extra}" onclick="selectLSComp(${qi},${oi})">${opt}</button>`;
              })
              .join('');

            return `
            <div style="margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid var(--border)">
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;color:var(--ink);margin-bottom:12px;line-height:1.5">${qi + 1}. ${q.q}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">${optHtml}</div>
              ${
                chosen !== undefined
                  ? `
                <div style="margin-top:10px;font-size:13px;padding:10px 14px;background:var(--bg2);border-left:3px solid ${isCorrect ? '#2d6a4f' : 'var(--red)'};color:${isCorrect ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                  ${isCorrect ? '✓ ' : '✗ '}${q.feedback}
                </div>`
                  : ''
              }
            </div>`;
          })
          .join('');

        return `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#8b1a1a;padding:14px 20px;display:flex;align-items:center;justify-content:space-between">
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🔁 Phase 4 — Feedback Loop</div>
                <div style="font-size:12px;color:rgba(255,255,255,0.65);margin-top:2px">Check your understanding and reinforce what you heard.</div>
              </div>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;color:rgba(255,255,255,0.7)" id="ls-comp-score">
                ${Object.keys(answered).length ? correct + '/' + total + ' corretas' : total + ' perguntas'}
              </span>
            </div>
            <div style="padding:24px">
              <div style="background:#fffbf0;border-left:3px solid var(--gold);padding:10px 16px;margin-bottom:20px;font-size:13px;color:var(--ink2);line-height:1.7">
                Responda com base no que você <strong>entendeu do áudio</strong>. As explicações estão em PT-BR para ajudar na reflexão.
              </div>
              ${questionsHtml}
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
                <button class="btn-reset" onclick="lsState.compAnswers={};renderLSTrackView()">Tentar novamente</button>
                <button class="btn-check" style="background:var(--red);border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                  onclick="completeLSTrack('${track.id}')">
                  Concluir Trilha ✓
                </button>
              </div>
            </div>
          </div>`;
      }

      function selectLSComp(qi, oi) {
        if (lsState.compAnswers[qi] !== undefined) return;
        lsState.compAnswers[qi] = oi;
        const track = LS_TRACKS.find((t) => t.id === lsState.trackId);
        if (!track) return;
        renderLSTrackView();
        const el = document.getElementById('ls-comp-score');
        if (el) {
          const correct = Object.entries(lsState.compAnswers).filter(([i, a]) => Number(a) === track.comprehension_q[Number(i)]?.answer).length;
          el.textContent = correct + '/' + track.comprehension_q.length + ' corretas';
        }
      }

      function completeLSTrack(trackId) {
        store.done['ls-' + trackId] = true;
        saveStore(store);
        updateStats();
        const track = LS_TRACKS.find((t) => t.id === trackId);
        const correct = Object.entries(lsState.compAnswers).filter(([i, a]) => Number(a) === track?.comprehension_q[Number(i)]?.answer).length;
        const total = track?.comprehension_q.length || 0;
        const pct = total ? Math.round((correct / total) * 100) : 0;
        const container = document.getElementById('ls-tab-content');
        container.innerHTML = `
          <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid #1d6fa4;padding:40px 32px;text-align:center">
            <div style="font-size:40px;margin-bottom:12px">🎧</div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:64px;font-weight:900;color:#1d6fa4;line-height:1">${pct}%</div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:14px">${correct}/${total} comprehension questions</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:400px;margin:0 auto 24px;line-height:1.7">
              ${pct === 100 ? 'Compreensão perfeita. Faça o shadowing mais uma vez para fluência total.' : pct >= 75 ? 'Strong listening session. Revisit any difficult linhas before moving on.' : 'Bom esforço. Repita a fase de escuta mais uma vez e veja o que muda.'}
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn-scene-nav" onclick="openLSTrack('${trackId}')">Começar novamente</button>
              <button class="btn-scene-nav primary" onclick="renderLSTrackList()" style="background:#1d6fa4;color:#fff;border-color:#1d6fa4">← Todas as trilhas</button>
            </div>
          </div>`;
        scrollToCIContent();
      }

      // ── MINIGAMES HUB ──
      function renderLSGamesHub() {
        const container = document.getElementById('ls-tab-content');

        if (!lsState.trackId) lsState.trackId = LS_TRACKS[0].id;
        const track = LS_TRACKS.find((t) => t.id === lsState.trackId);

        const games = [
          {
            id: 'rebuild',
            icon: '🎧',
            label: 'Listen & Rebuild',
            desc: 'Listen to each line and reconstruct the meaning in your own words.',
          },
          {
            id: 'shadow',
            icon: '🗣️',
            label: 'Shadow Repeat',
            desc: 'Hear a line and repeat immediately — copy rhythm and intonation.',
          },
          {
            id: 'chunks',
            icon: '🧩',
            label: 'Chunk Catcher',
            desc: 'Identify the complete natural chunks hidden in each sentence.',
          },
          {
            id: 'gap',
            icon: '❓',
            label: 'Missing Gap',
            desc: 'Predict or complete the missing part of each sentence.',
          },
          {
            id: 'compare',
            icon: '🎤',
            label: 'Compare Your Voice',
            desc: 'Read a line aloud, then hear the original. Notice the rhythm difference.',
          },
        ];

        const trackSelect = LS_TRACKS.map(
          (t) => `
          <option value="${t.id}" ${t.id === lsState.trackId ? 'selected' : ''}>${t.title} (${t.level.toUpperCase()})</option>
        `
        ).join('');

        const gameBtns = games
          .map(
            (g) => `
          <div style="background:var(--surface);border:1px solid var(--border);padding:20px;cursor:pointer;transition:all 0.18s"
            onmouseover="this.style.borderColor='#1d6fa4';this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 16px rgba(29,111,164,0.1)'"
            onmouseout="this.style.borderColor='var(--border)';this.style.transform='';this.style.boxShadow=''"
            onclick="openLSGame('${g.id}')">
            <div style="font-size:28px;margin-bottom:10px">${g.icon}</div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:0.5px;color:var(--ink);margin-bottom:5px">${g.label}</div>
            <div style="font-size:12px;font-weight:300;color:var(--ink3);line-height:1.7">${g.desc}</div>
          </div>`
          )
          .join('');

        container.innerHTML = `
          <div style="margin-bottom:20px">
            <div class="sec-title" style="font-size:18px;margin-bottom:10px">🎮 Minigames</div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
              <label style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3)">Track:</label>
              <select onchange="lsState.trackId=this.value"
                style="background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:7px 12px;font-family:'Barlow',sans-serif;font-size:13px;outline:none;cursor:pointer">
                ${trackSelect}
              </select>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px">
            ${gameBtns}
          </div>`;
      }

      function openLSGame(gameId) {
        const container = document.getElementById('ls-tab-content');
        const track = LS_TRACKS.find((t) => t.id === lsState.trackId);
        if (!track) return;

        if (gameId === 'rebuild') renderLSGameRebuild(track);
        if (gameId === 'shadow') renderLSGameShadow(track);
        if (gameId === 'chunks') renderLSGameChunks(track);
        if (gameId === 'gap') renderLSGameGap(track);
        if (gameId === 'compare') renderLSGameCompare(track);
        scrollToCIContent();
      }

      // ── GAME 1: LISTEN & REBUILD ──
      function renderLSGameRebuild(track) {
        const container = document.getElementById('ls-tab-content');
        const inputs = lsState.gapAnswers['rebuild'] || {};

        const linhasHtml = track.transcript
          .map((line, i) => {
            const val = inputs[i] || '';
            return `
            <div style="background:var(--surface);border:1px solid var(--border);padding:16px 18px;margin-bottom:8px">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
                <button onclick="AudioEngine.speak('${line.audio_text.replace(/'/g, "\\'")}',()=>{})"
                  style="background:#1d6fa4;color:#fff;border:none;padding:6px 14px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;flex-shrink:0">
                  ▶ Line ${i + 1}
                </button>
                <span style="font-size:10px;color:var(--ink4);font-style:italic">Listen, then write what you understood</span>
              </div>
              <textarea rows="2"
                style="width:100%;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:10px 12px;font-size:13px;font-family:'Barlow',sans-serif;outline:none;resize:vertical;transition:border-color 0.15s;line-height:1.7"
                placeholder="Escreva o que você entendeu — com suas próprias palavras..."
                onfocus="this.style.borderColor='#1d6fa4'" onblur="this.style.borderColor='var(--border)'"
                oninput="if(!lsState.gapAnswers['rebuild'])lsState.gapAnswers['rebuild']={};lsState.gapAnswers['rebuild'][${i}]=this.value">${val}</textarea>
              <div id="ls-rb-reveal-${i}" style="display:none;margin-top:8px;background:var(--bg2);border-left:3px solid #1d6fa4;padding:10px 14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink2);line-height:1.6">
                ${line.text}
              </div>
              <button onclick="document.getElementById('ls-rb-reveal-${i}').style.display='block';this.style.display='none'"
                style="margin-top:6px;background:transparent;border:1px solid var(--border);color:var(--ink3);padding:4px 12px;font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer">
                Ver original
              </button>
            </div>`;
          })
          .join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
            <button class="btn-scene-nav" onclick="renderLSGamesHub()">← Minigames</button>
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:var(--ink)">🎧 Ouça e Reconstitua</div>
              <div style="font-size:12px;color:var(--ink4)">Trilha: ${track.title}</div>
            </div>
          </div>
          <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid #1d6fa4;padding:10px 18px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
            Ouça cada linha e escreva o que você entendeu — com suas próprias palavras. Não precisa ser perfeito. Depois, clique em "Ver original" para comparar. O objetivo é compreensão global, não tradução palavra por palavra.
          </div>
          ${linhasHtml}`;
      }

      // ── GAME 2: SHADOW REPEAT ──
      function renderLSGameShadow(track) {
        const container = document.getElementById('ls-tab-content');
        const linhas = track.shadow_linhas.map((i) => track.transcript[i]);

        const linhasHtml = linhas
          .map((line, i) => {
            const highlighted = line.text.replace(new RegExp(`(${line.chunks.map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi'), `<strong style="color:#7b3fa0;border-bottom:2px solid rgba(123,63,160,0.3)">$1</strong>`);
            return `
            <div style="background:var(--surface);border:1px solid var(--border);padding:18px 20px;margin-bottom:10px">
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);line-height:1.7;margin-bottom:14px;text-align:center">${highlighted}</div>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
                <button onclick="AudioEngine.speak('${line.audio_text.replace(/'/g, "\\'")}',()=>{})"
                  style="background:#7b3fa0;color:#fff;border:none;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                  ▶ Ouvir
                </button>
                <button onclick="AudioEngine.speak('${line.audio_text.replace(/'/g, "\\'")}',()=>{})"
                  style="background:transparent;border:1px solid #7b3fa0;color:#7b3fa0;padding:10px 18px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                  ↺ Repetir
                </button>
              </div>
              <div style="text-align:center;margin-top:10px;font-size:11px;color:var(--ink4);font-style:italic">Repita imediatamente depois de ouvir. Copie o ritmo — não só as palavras.</div>
            </div>`;
          })
          .join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
            <button class="btn-scene-nav" onclick="renderLSGamesHub()">← Minigames</button>
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:var(--ink)">🗣️ Repetição por Shadowing</div>
              <div style="font-size:12px;color:var(--ink4)">Track: ${track.title}</div>
            </div>
          </div>
          <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid #7b3fa0;padding:10px 18px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
            Ouça cada linha e repita imediatamente em voz alta. Tente copiar o ritmo, as pausas e a entonação — não apenas as palavras. Repita cada linha quantas vezes precisar.
          </div>
          ${linhasHtml}`;
      }

      // ── GAME 3: CHUNK CATCHER ──
      function renderLSGameChunks(track) {
        const container = document.getElementById('ls-tab-content');
        const targets = track.chunk_targets;
        const found = lsState.chunkFound;
        const foundCount = Object.values(found).filter(Boolean).length;

        const linhasHtml = track.transcript
          .map((line, li) => {
            let lineHtml = line.text;
            targets.forEach((chunk, ci) => {
              const safe = chunk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
              lineHtml = lineHtml.replace(new RegExp(`(${safe})`, 'gi'), (match) => {
                const isFound = !!found[ci];
                return `<span onclick="lsState.chunkFound[${ci}]=true;renderLSGameChunks(LS_TRACKS.find(t=>t.id==='${track.id}'))"
                  style="cursor:pointer;border-bottom:3px solid ${isFound ? '#2d6a4f' : 'rgba(196,146,42,0.5)'};color:${isFound ? '#2d6a4f' : 'inherit'};background:${isFound ? 'rgba(45,106,79,0.08)' : 'rgba(196,146,42,0.06)'};padding:0 2px;transition:all 0.2s"
                  title="${isFound ? 'Found! ✓' : 'Click if you spot a chunk'}">
                  ${match}${isFound ? ' ✓' : ''}
                </span>`;
              });
            });
            return `
            <div style="background:var(--surface);border:1px solid var(--border);padding:14px 18px;margin-bottom:8px;display:flex;align-items:flex-start;gap:12px">
              <button onclick="AudioEngine.speak('${line.audio_text.replace(/'/g, "\\'")}',()=>{})"
                style="background:#c4922a;color:#fff;border:none;padding:5px 12px;font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;flex-shrink:0;margin-top:2px">
                ▶ ${li + 1}
              </button>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;color:var(--ink);line-height:1.7;flex:1">${lineHtml}</div>
            </div>`;
          })
          .join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
            <button class="btn-scene-nav" onclick="renderLSGamesHub()">← Minigames</button>
            <div style="flex:1">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:var(--ink)">🧩 Caça-Chunks</div>
              <div style="font-size:12px;color:var(--ink4)">Track: ${track.title}</div>
            </div>
            <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:var(--ink4)">${foundCount}/${targets.length} found</span>
          </div>
          <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid var(--gold);padding:10px 18px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
            Ouça cada linha e clique nos <strong style="color:var(--gold2)">chunks</strong> — expressões completas que os nativos usam como unidades prontas. Procure por frases fixas, não palavras isoladas.
          </div>
          ${linhasHtml}
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:6px">
            ${targets
              .map(
                (c, i) => `<span style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;padding:3px 10px;background:${found[i] ? 'rgba(45,106,79,0.1)' : 'var(--bg2)'};border:1px solid ${found[i] ? '#2d6a4f44' : 'var(--border)'};color:${found[i] ? '#2d6a4f' : 'var(--ink4)'}">
              ${found[i] ? '✓ ' : ''}"${c}"
            </span>`
              )
              .join('')}
          </div>`;
      }

      // ── GAME 4: MISSING GAP ──
      function renderLSGameGap(track) {
        const container = document.getElementById('ls-tab-content');
        const answers = lsState.gapAnswers['gap'] || {};
        const correct = Object.entries(answers).filter(([i, v]) => v.trim().toLowerCase() === track.gap_items[Number(i)]?.blank.toLowerCase()).length;

        const itemsHtml = track.gap_items
          .map((item, i) => {
            const val = answers[i] || '';
            const isAnswered = !!val.trim();
            const isCorrect = val.trim().toLowerCase() === item.blank.toLowerCase();

            return `
            <div style="background:var(--surface);border:1px solid var(--border);padding:16px 20px;margin-bottom:10px">
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:18px;color:var(--ink);line-height:1.7;margin-bottom:12px">
                ${item.pre} <span style="border-bottom:3px solid ${isAnswered ? (isCorrect ? '#2d6a4f' : 'var(--red)') : 'var(--gold)'};padding:0 4px;color:${isAnswered ? (isCorrect ? '#2d6a4f' : 'var(--red)') : 'var(--gold2)'};font-style:italic;min-width:80px;display:inline-block;text-align:center">
                  ${isAnswered ? val : '___'}
                </span> ${item.post}
              </div>
              <div style="font-size:11px;color:var(--ink4);font-style:italic;margin-bottom:10px">💡 ${item.hint}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <input type="text" value="${val}"
                  placeholder="Complete a lacuna..."
                  style="flex:1;min-width:180px;background:var(--bg);border:1px solid ${isAnswered ? (isCorrect ? '#2d6a4f44' : 'rgba(139,26,26,0.3)') : 'var(--border)'};color:var(--ink);padding:8px 12px;font-size:14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;outline:none;transition:border-color 0.15s"
                  oninput="if(!lsState.gapAnswers['gap'])lsState.gapAnswers['gap']={};lsState.gapAnswers['gap'][${i}]=this.value;renderLSGameGap(LS_TRACKS.find(t=>t.id==='${track.id}'))"
                  onfocus="this.style.borderColor='#1d6fa4'" onblur="this.style.borderColor=''">
                <button onclick="AudioEngine.speak('${(item.pre + ' ' + item.blank + ' ' + item.post).trim().replace(/'/g, "\\'")}',()=>{})"
                  style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 14px;font-size:12px;cursor:pointer">▶</button>
              </div>
              ${isAnswered ? `<div style="margin-top:8px;font-size:12px;color:${isCorrect ? '#2d6a4f' : 'var(--red2)'};font-weight:600">${isCorrect ? '✓ Correct!' : '✗ Answer: "' + item.blank + '"'}</div>` : ''}
            </div>`;
          })
          .join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
            <button class="btn-scene-nav" onclick="renderLSGamesHub()">← Minigames</button>
            <div style="flex:1">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:var(--ink)">❓ Lacuna Oculta</div>
              <div style="font-size:12px;color:var(--ink4)">Track: ${track.title}</div>
            </div>
            <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:var(--ink4)">
              ${Object.keys(answers).length ? correct + '/' + Object.keys(answers).length + ' corretas' : track.gap_items.length + ' gaps'}
            </span>
          </div>
          <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid var(--gold);padding:10px 18px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
            Complete cada frase com a expressão ou chunk correto. Use a dica se precisar. Pressione ▶ para ouvir a frase completa.
          </div>
          ${itemsHtml}
          <div style="text-align:right;margin-top:8px">
            <button class="btn-reset" onclick="lsState.gapAnswers['gap']={};renderLSGameGap(LS_TRACKS.find(t=>t.id==='${track.id}'))">Redefinir</button>
          </div>`;
      }

      // ── GAME 5: COMPARE YOUR VOICE ──
      function renderLSGameCompare(track) {
        const container = document.getElementById('ls-tab-content');
        const linhas = track.shadow_linhas.map((i) => track.transcript[i]);

        const linhasHtml = linhas
          .map(
            (line, i) => `
          <div style="background:var(--surface);border:1px solid var(--border);padding:18px 20px;margin-bottom:12px">
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">Line ${i + 1}</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:18px;color:var(--ink);line-height:1.7;margin-bottom:14px">${line.text}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
              <button onclick="AudioEngine.speak('${line.audio_text.replace(/'/g, "\\'")}',()=>{})"
                style="background:#1d6fa4;color:#fff;border:none;padding:9px 20px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                ▶ Ouvir Original
              </button>
            </div>
            <div style="background:rgba(29,111,164,0.06);border:1px solid rgba(29,111,164,0.2);padding:12px 16px;font-size:13px;color:var(--ink2);line-height:1.8">
              <strong style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#1d6fa4;display:block;margin-bottom:6px">Como fazer:</strong>
              1. Pressione ▶ e ouça com atenção o ritmo e as pausas.<br>
              2. Leia a frase em voz alta — tente copiar o ritmo.<br>
              3. Pressione ▶ novamente e ouça. Perceba as diferenças.<br>
              4. Repita até o ritmo parecer natural.
            </div>
          </div>`
          )
          .join('');

        container.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
            <button class="btn-scene-nav" onclick="renderLSGamesHub()">← Minigames</button>
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:var(--ink)">🎤 Compare Sua Voz</div>
              <div style="font-size:12px;color:var(--ink4)">Track: ${track.title}</div>
            </div>
          </div>
          <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid #1d6fa4;padding:12px 18px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
            Ouça a linha original. Depois leia em voz alta e tente reproduzir o mesmo ritmo. Ouça novamente e perceba as diferenças. Esta consciência prosódica é o que separa um falante avançado de um fluente.
            <br><br>
            <strong>Nota:</strong> A gravação do microfone não está disponível nesta versão — o exercício usa comparação consciente: ouça → fale → ouça → ajuste.
          </div>
          ${linhasHtml}`;
      }

