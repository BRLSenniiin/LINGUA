      // ═══════════════════════════════════
      // OUTPUT PRACTICE SYSTEM
      // ═══════════════════════════════════

      // ── OP DATA ──

      // Story Retell prompts
      const OP_RETELL_PROMPTS = [
        {
          id: 'op-rt-01',
          level: 'a2',
          scene: 'A man comes home late at night. His partner is waiting in the living room, clearly upset. He says he had to work late. She points at his phone — he has 7 missed calls from her.',
          keywords: ['late', 'partner', 'upset', 'missed calls', 'explain'],
          points: ['He came home late.', 'His partner was waiting and upset.', 'He said he was working late.', 'She showed him the missed calls.'],
          model: 'He came home late at night and his partner was waiting for him in the living room. She looked upset. He tried to explain that he had to work late, but she pointed at his phone — there were seven missed calls from her. He had no answer for that.',
        },
        {
          id: 'op-rt-02',
          level: 'a2',
          scene: "Two friends are at a coffee shop. One of them looks nervous and keeps checking her phone. The other asks what's wrong. She says she has a job interview in an hour and she's completely forgotten to prepare.",
          keywords: ['nervous', 'interview', 'forgot', 'prepare', 'friend'],
          points: ['She was nervous and checking her phone.', 'Her friend asked what was wrong.', 'She had a job interview in an hour.', 'She had forgotten to prepare.'],
          model: 'Two friends were at a coffee shop. One of them seemed nervous and kept checking her phone. Her friend asked what was wrong. She explained that she had a job interview in an hour — and she had completely forgotten to prepare. Her friend tried to help her calm down.',
        },
        {
          id: 'op-rt-03',
          level: 'b1',
          scene: 'A developer presents a new feature at a team meeting. Everyone seems excited until the manager asks about security. The developer goes silent — he never tested that part. The launch gets delayed.',
          keywords: ['feature', 'excited', 'security', 'tested', 'delayed'],
          points: ['The developer presented a new feature.', 'The team was excited.', 'The manager asked about security.', "The developer hadn't tested it.", 'The launch was delayed.'],
          model: 'A developer was presenting a new feature to the team, and everyone seemed really excited. Then the manager asked about security. The developer went quiet — he had never actually tested that part. As a result, the launch was delayed until the issue could be addressed.',
        },
        {
          id: 'op-rt-04',
          level: 'b1',
          scene: 'A woman decides to take a different route to work. Because of that, she misses a serious accident on her usual road. Later, she sees the news. She sits down and just stares at the screen for a long time.',
          keywords: ['route', 'accident', 'avoided', 'news', 'realised'],
          points: ['She took a different route.', 'There was a serious accident on her usual road.', 'She saw it on the news.', 'She realised she could have been there.'],
          model: 'That morning, she decided to take a different route to work for no particular reason. Later, she saw on the news that there had been a serious accident on her usual road, right at the time she would normally pass by. She sat down and stared at the screen — she realised how close it had been.',
        },
      ];

      // Situation Response prompts
      const OP_SITUATIONS = [
        {
          id: 'op-sit-01',
          level: 'a2',
          situation: "You missed the last bus home. It's raining. Your phone is at 5%.",
          question: 'What do you do? What do you say to someone nearby?',
          starter: "Excuse me, I'm sorry to bother you but...",
          hints: ['missed the bus', 'need help', 'phone is dying', 'ask for directions / phone call'],
        },
        {
          id: 'op-sit-02',
          level: 'a2',
          situation: "Your friend asked you to water his plants while he's away. You forgot. Now they're dead.",
          question: 'He just texted asking "How are the plants?" What do you say?',
          starter: "I'm really sorry, I...",
          hints: ['I completely forgot', 'I should have', 'I feel terrible about it', 'make it right'],
        },
        {
          id: 'op-sit-03',
          level: 'b1',
          situation: 'You\'re in a job interview. The interviewer asks: "What\'s your biggest weakness?"',
          question: 'Give a genuine but professional answer.',
          starter: 'I think one of my weaknesses is...',
          hints: ['be honest', 'show self-awareness', "explain what you're doing about it", 'turn it into growth'],
        },
        {
          id: 'op-sit-04',
          level: 'b1',
          situation: "A colleague takes credit for your idea in a meeting. The manager praises him. You're frustrated but want to handle it professionally.",
          question: 'What do you say — in the meeting or after?',
          starter: 'Actually, I just wanted to mention that...',
          hints: ['stay calm', 'be direct but not aggressive', 'use "I" statements', 'focus on facts'],
        },
        {
          id: 'op-sit-05',
          level: 'b1',
          situation: 'You\'ve been studying English for a year and your friend asks: "Do you actually use it in real life?"',
          question: 'Explain your relationship with the language honestly.',
          starter: "It's complicated, actually. I...",
          hints: ['progress', 'challenges', 'what you enjoy', 'what you want to improve'],
        },
      ];

      // Dialogue Continuation prompts
      const OP_DIALOGUES = [
        {
          id: 'op-dl-01',
          level: 'a2',
          speaker: 'A',
          line: 'Are you sure you want to do this?',
          context: 'Two friends are about to make an important decision together.',
          continue_hint: 'Express doubt, confidence, or ask for more information.',
        },
        {
          id: 'op-dl-02',
          level: 'a2',
          speaker: 'A',
          line: "I've been thinking about quitting my job.",
          context: 'One friend tells another something unexpected.',
          continue_hint: 'React with surprise, ask why, or share your opinion.',
        },
        {
          id: 'op-dl-03',
          level: 'b1',
          speaker: 'A',
          line: "I don't think that's a good idea. I've seen this before.",
          context: 'A team discussion about a new plan. Someone is warning the group.',
          continue_hint: 'Disagree politely, ask for their reason, or agree and suggest an alternative.',
        },
        {
          id: 'op-dl-04',
          level: 'b1',
          speaker: 'A',
          line: 'What if we just stop pretending everything is fine?',
          context: 'Two people who have been avoiding a difficult conversation.',
          continue_hint: 'Acknowledge the tension, agree to talk, or express how you feel.',
        },
        {
          id: 'op-dl-05',
          level: 'b1',
          speaker: 'A',
          line: "You know what I realised? I've been doing this wrong the whole time.",
          context: "Someone has just had an important realisation about something they've been working on.",
          continue_hint: 'Ask what they mean, react with curiosity, or share a similar experience.',
        },
      ];

      // Chunk Challenge targets
      const OP_CHUNKS = [
        {
          id: 'op-ck-01',
          chunk: 'I ended up ___',
          pattern: 'end up + -ing',
          level: 'a2',
          examples: ['I ended up staying home.', 'I ended up loving it.', 'I ended up missing the train.'],
          hint: 'Something that happened as an unplanned result.',
        },
        {
          id: 'op-ck-02',
          chunk: "I've been ___ for ___",
          pattern: 'present perfect continuous',
          level: 'a2',
          examples: ["I've been studying for three hours.", "I've been waiting for you.", "I've been thinking about this for days."],
          hint: 'An action that started in the past and is still continuing.',
        },
        {
          id: 'op-ck-03',
          chunk: 'The thing is, ___',
          pattern: 'discourse opener',
          level: 'b1',
          examples: ["The thing is, I don't have time.", 'The thing is, I already knew.', "The thing is, it's more complicated than that."],
          hint: 'Introducing a complication or key point.',
        },
        {
          id: 'op-ck-04',
          chunk: 'What I really want is ___',
          pattern: 'cleft sentence',
          level: 'b1',
          examples: ['What I really want is more time.', 'What I really want is a clear answer.', 'What I really want is to understand.'],
          hint: 'Emphasising what matters most to you.',
        },
        {
          id: 'op-ck-05',
          chunk: "It's worth ___",
          pattern: 'worth + -ing',
          level: 'b1',
          examples: ["It's worth trying.", "It's worth the effort.", "It's worth giving it a shot."],
          hint: 'Something that deserves effort or attention.',
        },
        {
          id: 'op-ck-06',
          chunk: "One of the best ___ I've ever ___",
          pattern: 'superlative + present perfect',
          level: 'b1',
          examples: ["One of the best films I've ever seen.", "One of the best decisions I've ever made.", "One of the best meals I've ever had."],
          hint: 'Expressing a superlative personal experience.',
        },
      ];

      // Feynman Challenge topics
      const OP_FEYNMAN = [
        {
          id: 'op-fy-01',
          topic: 'Persona 5',
          category: 'Games',
          level: 'a2',
          prompt: "Explain what Persona 5 is to someone who has never played it. What happens in the game? Who are the characters? What's the main idea?",
          keywords: ['phantom thieves', 'palace', 'cognition', 'metaverse', 'social links', 'Joker'],
        },
        {
          id: 'op-fy-02',
          topic: 'Cats',
          category: 'Animals',
          level: 'a2',
          prompt: "Explain what cats are like as pets. What do they do? What's their personality? Why do people love them?",
          keywords: ['independent', 'curious', 'purr', 'nocturnal', 'territory', 'affectionate on their terms'],
        },
        {
          id: 'op-fy-03',
          topic: "Why it's hard to learn a language",
          category: 'Learning',
          level: 'b1',
          prompt: 'Explain why learning a language is difficult. What makes it hard? What do most people do wrong?',
          keywords: ['grammar rules', 'lack of exposure', 'fear of mistakes', 'no real context', 'passive vs active'],
        },
        {
          id: 'op-fy-04',
          topic: 'Video Games',
          category: 'Culture',
          level: 'b1',
          prompt: 'Explain what video games are and why so many people play them. Talk about their value beyond entertainment.',
          keywords: ['problem solving', 'narrative', 'community', 'escapism', 'skill development', 'immersion'],
        },
        {
          id: 'op-fy-05',
          topic: 'How SRS works',
          category: 'Learning',
          level: 'b1',
          prompt: 'Explain the concept of Spaced Repetition System (SRS) to someone who has never heard of it.',
          keywords: ['forgetting curve', 'spacing effect', 'intervals', 'active recall', 'efficiency'],
        },
        {
          id: 'op-fy-06',
          topic: 'A film or series you love',
          category: 'Personal',
          level: 'b1',
          prompt: 'Pick any film or series you love and explain it — plot, characters, why you recommend it — as if convincing a friend to watch it.',
          keywords: ['plot', 'character development', 'themes', 'atmosphere', 'would recommend because'],
        },
      ];

      // Natural model responses for Situation Response (for comparison)
      const OP_SIT_MODELS = {
        'op-sit-01': "Excuse me, I'm really sorry to bother you. I just missed the last bus and my phone is almost dead. Is there any chance I could make a quick call, or do you know if there's a taxi nearby? I really appreciate any help.",
        'op-sit-02': "Hey, I'm really sorry — I have some bad news. I completely forgot to water the plants and they didn't make it. I feel terrible about it. I'll replace them, I promise. I should have set a reminder.",
        'op-sit-03': "I think one of my weaknesses is that I sometimes take on too many things at once. I want everything done well, and that can slow me down. I've been working on it by being more deliberate about prioritising before I commit.",
        'op-sit-04': "Actually, I just wanted to mention that this idea came up during one of my sessions last week — I'm glad it resonated. I'd love to be involved in taking it forward if that's possible.",
        'op-sit-05': "It's complicated, actually. I understand a lot — I can read and follow conversations — but when I have to produce something on the spot, I still freeze sometimes. I'm working on fixing that by actually forcing myself to speak more.",
      };

      // ── OP STATE ──
      let opState = {
        tab: 'about',
        gameTab: 'feynman',
        retellIdx: 0,
        retellInput: '',
        retellRevealed: false,
        sitIdx: 0,
        sitInput: '',
        sitModelRevealed: false,
        dlIdx: 0,
        dlInput: '',
        dlModelRevealed: false,
        ckIdx: 0,
        ckInputs: {},
        fyIdx: 0,
        fyInput: '',
        fyTimer: 0,
        fyTimerInterval: null,
        fyFinished: false,
      };

      // ── OP MAIN ──
      function renderOPMethod() {
        const m = METHODS.find((x) => x.id === 'op');
        const container = document.getElementById('method-content');
        container.innerHTML = `
          <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:36px;overflow-x:auto;scrollbar-width:none" id="op-nav">
            <button class="la-nav-btn active" id="op-btn-about"  onclick="switchOPTab('about')">📖 Sobre</button>
            <button class="la-nav-btn"        id="op-btn-games"  onclick="switchOPTab('games')">🎮 Minigames</button>
          </div>
          <div id="op-tab-content"></div>`;
        renderOPSobre(m);
      }

      function switchOPTab(tab) {
        AudioEngine.stop();
        opState.tab = tab;
        ['about', 'games'].forEach((t) => {
          const btn = document.getElementById(`op-btn-${t}`);
          if (btn) btn.classList.toggle('active', t === tab);
        });
        if (tab === 'about') renderOPSobre(METHODS.find((x) => x.id === 'op'));
        if (tab === 'games') renderOPGamesHub();
      }

      // ── ABOUT ──
      function renderOPSobre(m) {
        const c = m.content;
        const container = document.getElementById('op-tab-content');

        const areasHtml = c.areas
          .map(
            (a) => `
          <div style="background:var(--surface);border:1px solid var(--border);border-left:4px solid ${a.color};padding:14px 20px;margin-bottom:8px;display:flex;gap:14px;align-items:flex-start">
            <div style="font-size:20px;flex-shrink:0">${a.icon}</div>
            <div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:1px;color:${a.color};text-transform:uppercase;margin-bottom:4px">${a.label}</div>
              <div style="font-size:13px;font-weight:300;color:var(--ink3);line-height:1.8">${a.desc}</div>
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

        const logKey = 'method-log-op';
        const logVal = store.notes[logKey] || '';

        container.innerHTML = `
          <div class="method-body">
            <div class="method-main">
              <p class="method-intro">${c.intro}</p>
              <p class="method-concept">${c.concept}</p>
              <div class="method-section-title">The 4 Areas</div>
              ${areasHtml}
              <div class="method-section-title" style="margin-top:32px">The 4 Principles</div>
              <div class="rules-list">${rulesHtml}</div>
              <div class="method-section-title">Meu Diário de Output</div>
              <div class="method-log-box">
                <div class="method-log-header">
                  <span class="method-log-title">O que produzi hoje</span>
                  <button class="btn-save-note" id="log-btn-op" onclick="saveMethodLog('op')">>Salvar</button>
                </div>
                <textarea class="notes-area" id="log-op" placeholder="${c.log_placeholder}" style="min-height:140px">${logVal}</textarea>
              </div>
            </div>
            <aside class="method-sidebar">
              <div class="method-info-box">
                <div class="method-info-header">Ficha do Método</div>
                <div class="method-info-row"><span class="method-info-key">Method</span><span class="method-info-val">${m.name}</span></div>
                <div class="method-info-row"><span class="method-info-key">Based on</span><span class="method-info-val">${m.author}</span></div>
                <div class="method-info-row"><span class="method-info-key">Level</span><span class="method-info-val">${m.level}</span></div>
                <div class="method-info-row"><span class="method-info-key">Focus</span><span class="method-info-val">${m.tag}</span></div>
                <div class="method-info-row"><span class="method-info-key">Minigames</span><span class="method-info-val">5 modes</span></div>
              </div>
              <div class="method-info-box" style="border-top-color:#c4922a;padding:20px">
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;font-style:italic;color:var(--ink2);line-height:1.7;margin-bottom:10px">"${m.summary}"</div>
              </div>
              <div style="margin-top:12px;background:var(--surface);border:1px solid var(--border);border-top:3px solid #c4922a;padding:16px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3);margin-bottom:10px">Best minigames to start</div>
                ${[
                  ['🏆', 'Feynman Challenge', '#c4922a'],
                  ['🥈', 'Story Retell', '#1d6fa4'],
                  ['🥉', 'Dialogue Continuation', '#2d6a4f'],
                ]
                  .map(
                    ([icon, label, color]) => `
                  <div style="display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid var(--border)">
                    <span style="font-size:16px">${icon}</span>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:${color}">${label}</span>
                  </div>`
                  )
                  .join('')}
              </div>
              <button class="btn-scene-nav primary" onclick="switchOPTab('games')"
                style="width:100%;text-align:center;background:#c4922a;color:#fff;border-color:#c4922a;margin-top:12px">
                🎮 Começar a Produzir →
              </button>
            </aside>
          </div>`;

        setTimeout(() => {
          const ta = document.getElementById('log-op');
          if (ta)
            ta.addEventListener('input', () => {
              store.notes['method-log-op'] = ta.value;
              saveStore(store);
            });
        }, 100);
      }

      // ── GAMES HUB ──
      function renderOPGamesHub() {
        const container = document.getElementById('op-tab-content');

        const games = [
          {
            id: 'feynman',
            icon: '🏆',
            label: 'Feynman Challenge',
            badge: 'Melhor',
            badgeColor: '#c4922a',
            desc: 'Escolha um tema. Explique em inglês por 2 minutos. Descubra o que você consegue — e o que ainda não consegue — dizer.',
          },
          {
            id: 'retell',
            icon: '🎬',
            label: 'Story Retell',
            badge: '',
            badgeColor: '',
            desc: 'Leia uma cena. Feche o texto. Reconte o que aconteceu com suas próprias palavras em inglês.',
          },
          {
            id: 'situation',
            icon: '💬',
            label: 'Situation Response',
            badge: '',
            badgeColor: '',
            desc: 'Uma situação real aparece. Você responde em inglês. Não existe uma única resposta certa — o objetivo é se comunicar.',
          },
          {
            id: 'dialogue',
            icon: '🗣️',
            label: 'Dialogue Continuation',
            badge: '',
            badgeColor: '',
            desc: 'Alguém diz algo. Você continua a conversa naturalmente em inglês.',
          },
          {
            id: 'chunk',
            icon: '🧩',
            label: 'Chunk Challenge',
            badge: '',
            badgeColor: '',
            desc: 'Receba um chunk. Crie o máximo de frases possível usando a mesma estrutura.',
          },
        ];

        const tabBtns = games
          .map(
            (g) => `
          <button class="la-nav-btn ${opState.gameTab === g.id ? 'active' : ''}"
            id="opg-btn-${g.id}"
            onclick="setOPGameTab('${g.id}')"
            style="${opState.gameTab === g.id ? 'color:#c4922a;border-bottom-color:#c4922a' : ''}">
            ${g.icon} ${g.label}
          </button>`
          )
          .join('');

        container.innerHTML = `
          <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:28px;overflow-x:auto;scrollbar-width:none">
            ${tabBtns}
          </div>
          <div id="opg-content"></div>`;

        renderOPGameContent(opState.gameTab);
      }

      function setOPGameTab(id) {
        AudioEngine.stop();
        clearOPTimer();
        opState.gameTab = id;
        renderOPGamesHub();
      }

      function renderOPGameContent(id) {
        if (id === 'feynman') renderOPFeynman();
        if (id === 'retell') renderOPRetell();
        if (id === 'situation') renderOPSituation();
        if (id === 'dialogue') renderOPDialogue();
        if (id === 'chunk') renderOPChunk();
      }

      // ── GAME 1: FEYNMAN CHALLENGE ──
      function renderOPFeynman() {
        const container = document.getElementById('opg-content');
        const item = OP_FEYNMAN[opState.fyIdx];
        const total = OP_FEYNMAN.length;
        const timerVal = opState.fyTimer;
        const isRunning = !!opState.fyTimerInterval;
        const finished = opState.fyFinished;

        const timeDisplay = () => {
          const m = Math.floor(timerVal / 60);
          const s = timerVal % 60;
          return `${m}:${s.toString().padStart(2, '0')}`;
        };

        container.innerHTML = `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#c4922a;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🏆 Desafio Feynman</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Explain the topic in English. Notice what you can and cannot yet say.</div>
              </div>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;color:rgba(255,255,255,0.7)">${opState.fyIdx + 1} / ${total}</span>
            </div>
            <div style="padding:24px">
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px;flex-wrap:wrap">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:2px 8px;background:rgba(196,146,42,0.1);border:1px solid rgba(196,146,42,0.3);color:#c4922a">${item.category}</span>
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:2px 8px;background:var(--bg2);border:1px solid var(--border);color:var(--ink4)">${item.level.toUpperCase()}</span>
              </div>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:28px;font-weight:700;color:var(--ink);margin-bottom:14px">${item.topic}</div>
              <div style="background:var(--bg2);border-left:3px solid #c4922a;padding:12px 18px;margin-bottom:18px;font-size:14px;color:var(--ink2);line-height:1.8">${item.prompt}</div>
              <div style="background:#fffbf0;border:1px solid #e8c84a44;border-left:3px solid var(--gold);padding:10px 16px;margin-bottom:18px;font-size:13px;color:var(--ink2);line-height:1.7">
                <strong>Vocabulário esperado:</strong> ${item.keywords.map((k) => `<em>${k}</em>`).join(', ')}
              </div>

              <!-- timer -->
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:36px;font-weight:900;color:${timerVal >= 120 ? '#2d6a4f' : timerVal >= 60 ? '#c4922a' : 'var(--ink)'};line-height:1;min-width:70px" id="op-fy-timer">${timeDisplay()}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button onclick="startOPTimer()" ${isRunning ? 'disabled' : ''} style="background:#c4922a;color:#fff;border:none;padding:8px 18px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;${isRunning ? 'opacity:0.4;cursor:not-allowed' : ''}">▶ Start</button>
                  <button onclick="stopOPTimer()" ${!isRunning ? 'disabled' : ''} style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 16px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;${!isRunning ? 'opacity:0.4;cursor:not-allowed' : ''}">■ Stop</button>
                  <button onclick="resetOPTimer()" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 16px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">↺ Redefinir</button>
                </div>
                <div style="font-size:11px;color:var(--ink4);font-style:italic">Target: 2 minutes (120 sec)</div>
              </div>

              <textarea id="op-fy-input" rows="5"
                style="width:100%;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:14px 16px;font-size:15px;font-family:'Barlow',sans-serif;outline:none;resize:vertical;transition:border-color 0.15s;line-height:1.8"
                placeholder="Fale em inglês — escreva o que você está dizendo, ou explique diretamente por escrito..."
                onfocus="this.style.borderColor='#c4922a'" onblur="this.style.borderColor='var(--border)'"
                oninput="opState.fyInput=this.value">${opState.fyInput}</textarea>

              <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between">
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <button class="btn-reset" onclick="opState.fyInput='';opState.fyTimer=0;opState.fyFinished=false;clearOPTimer();renderOPFeynman()">Clear</button>
                  <button onclick="opState.fyFinished=true;clearOPTimer();renderOPFeynman()"
                    style="background:#2d6a4f;color:#fff;border:none;padding:10px 20px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">
                    ✓ I'm done
                  </button>
                </div>
                <div style="display:flex;gap:8px">
                  <button class="btn-reset" onclick="prevOPFeynman()" ${opState.fyIdx === 0 ? 'disabled' : ''}>← Prev</button>
                  <button class="btn-check" style="background:#c4922a;border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                    onclick="nextOPFeynman()">
                    ${opState.fyIdx + 1 < total ? 'Next topic →' : 'Restart →'}
                  </button>
                </div>
              </div>

              ${
                finished
                  ? `
              <div style="margin-top:20px;background:rgba(196,146,42,0.06);border:1px solid rgba(196,146,42,0.25);border-left:3px solid #c4922a;padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#c4922a;margin-bottom:10px">Reflexão pessoal</div>
                <div style="font-size:13px;color:var(--ink2);line-height:1.9">
                  Pergunte a si mesmo:<br>
                  • Quais palavras-chave você usou naturalmente?<br>
                  • Em quais momentos você pausou ou travou?<br>
                  • O que você queria dizer mas não conseguiu?<br>
                  • O que você pesquisaria agora?
                </div>
                <div style="margin-top:12px;font-size:12px;color:var(--ink4);font-style:italic">
                  Essas lacunas — as coisas que você quis dizer mas não conseguiu — são seus próximos alvos de estudo.
                </div>
              </div>`
                  : ''
              }
            </div>
          </div>`;
      }

      function startOPTimer() {
        if (opState.fyTimerInterval) return;
        opState.fyTimerInterval = setInterval(() => {
          opState.fyTimer++;
          const el = document.getElementById('op-fy-timer');
          if (el) {
            const m = Math.floor(opState.fyTimer / 60);
            const s = opState.fyTimer % 60;
            el.textContent = `${m}:${s.toString().padStart(2, '0')}`;
            el.style.color = opState.fyTimer >= 120 ? '#2d6a4f' : opState.fyTimer >= 60 ? '#c4922a' : 'var(--ink)';
          }
        }, 1000);
      }
      function stopOPTimer() {
        clearInterval(opState.fyTimerInterval);
        opState.fyTimerInterval = null;
        renderOPFeynman();
      }
      function resetOPTimer() {
        clearOPTimer();
        opState.fyTimer = 0;
        renderOPFeynman();
      }
      function clearOPTimer() {
        clearInterval(opState.fyTimerInterval);
        opState.fyTimerInterval = null;
      }
      function nextOPFeynman() {
        clearOPTimer();
        opState.fyInput = '';
        opState.fyTimer = 0;
        opState.fyFinished = false;
        opState.fyIdx = (opState.fyIdx + 1) % OP_FEYNMAN.length;
        renderOPFeynman();
        scrollToCIContent();
      }
      function prevOPFeynman() {
        clearOPTimer();
        opState.fyInput = '';
        opState.fyTimer = 0;
        opState.fyFinished = false;
        opState.fyIdx = Math.max(0, opState.fyIdx - 1);
        renderOPFeynman();
        scrollToCIContent();
      }

      // ── GAME 2: STORY RETELL ──
      function renderOPRetell() {
        const container = document.getElementById('opg-content');
        const item = OP_RETELL_PROMPTS[opState.retellIdx];
        const total = OP_RETELL_PROMPTS.length;
        const revealed = opState.retellRevealed;

        container.innerHTML = `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#1d6fa4;padding:14px 20px;display:flex;align-items:center;justify-content:space-between">
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🎬 Recontar a História</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Read the scene. Then retell it in your own words.</div>
              </div>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;color:rgba(255,255,255,0.7)">${opState.retellIdx + 1} / ${total}</span>
            </div>
            <div style="padding:24px">
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">The Scene</div>
              <div style="background:var(--bg2);border-left:3px solid #1d6fa4;padding:16px 20px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;color:var(--ink);line-height:1.9;margin-bottom:18px">${item.scene}</div>

              <div style="background:#fffbf0;border-left:3px solid var(--gold);padding:10px 16px;margin-bottom:16px;font-size:13px;color:var(--ink2);line-height:1.7">
                Feche o texto acima e retome com suas palavras. Palavras-chave esperadas: ${item.keywords.map((k) => `<em>${k}</em>`).join(', ')}
              </div>

              <textarea id="op-rt-input" rows="5"
                style="width:100%;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:14px 16px;font-size:15px;font-family:'Barlow',sans-serif;outline:none;resize:vertical;transition:border-color 0.15s;line-height:1.8;margin-bottom:12px"
                placeholder="Reconte a cena com suas próprias palavras em inglês..."
                onfocus="this.style.borderColor='#1d6fa4'" onblur="this.style.borderColor='var(--border)'"
                oninput="opState.retellInput=this.value">${opState.retellInput}</textarea>

              <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
                <button onclick="opState.retellRevealed=true;renderOPRetell()"
                  style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 16px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                  💡 Ver pontos-chave
                </button>
                <button onclick="opState.retellRevealed=true;renderOPRetell();setTimeout(()=>{let m=document.getElementById('op-rt-model');if(m)m.style.display='block'},50)"
                  style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 16px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                  📖 Ver resposta modelo
                </button>
              </div>

              ${
                revealed
                  ? `
              <div style="margin-bottom:12px;background:rgba(45,106,79,0.06);border:1px solid rgba(45,106,79,0.2);border-left:3px solid #2d6a4f;padding:14px 18px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#2d6a4f;margin-bottom:8px">Key points to include</div>
                ${item.points
                  .map(
                    (p) => `<div style="font-size:13px;color:var(--ink2);padding:4px 0;display:flex;gap:8px">
                  <span style="color:#2d6a4f;flex-shrink:0">✓</span> ${p}
                </div>`
                  )
                  .join('')}
              </div>
              <div id="op-rt-model" style="display:none;background:rgba(29,111,164,0.06);border:1px solid rgba(29,111,164,0.2);border-left:3px solid #1d6fa4;padding:14px 18px;margin-bottom:12px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#1d6fa4;margin-bottom:8px">Resposta modelo natural</div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink2);line-height:1.8;font-style:italic">"${item.model}"</div>
              </div>`
                  : ''
              }

              <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:8px">
                <button class="btn-reset" onclick="opState.retellInput='';opState.retellRevealed=false;renderOPRetell()">Clear</button>
                <div style="display:flex;gap:8px">
                  <button class="btn-reset" onclick="opState.retellIdx=Math.max(0,opState.retellIdx-1);opState.retellInput='';opState.retellRevealed=false;renderOPRetell()" ${opState.retellIdx === 0 ? 'disabled' : ''}>← Prev</button>
                  <button class="btn-check" style="background:#1d6fa4;border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                    onclick="opState.retellIdx=(opState.retellIdx+1)%${total};opState.retellInput='';opState.retellRevealed=false;renderOPRetell();scrollToCIContent()">
                    ${opState.retellIdx + 1 < total ? 'Next →' : 'Restart →'}
                  </button>
                </div>
              </div>
            </div>
          </div>`;
      }

      // ── GAME 3: SITUATION RESPONSE ──
      function renderOPSituation() {
        const container = document.getElementById('opg-content');
        const item = OP_SITUATIONS[opState.sitIdx];
        const total = OP_SITUATIONS.length;
        const revealed = opState.sitModelRevealed;

        container.innerHTML = `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#2d6a4f;padding:14px 20px;display:flex;align-items:center;justify-content:space-between">
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">💬 Resposta à Situação</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">A real situation. What do you say?</div>
              </div>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;color:rgba(255,255,255,0.7)">${opState.sitIdx + 1} / ${total}</span>
            </div>
            <div style="padding:24px">
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:22px;color:var(--ink);line-height:1.7;margin-bottom:12px;padding:18px 20px;background:var(--bg2);border-left:3px solid #2d6a4f">${item.situation}</div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;letter-spacing:0.5px;color:var(--ink);margin-bottom:14px">${item.question}</div>

              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
                ${item.hints.map((h) => `<span style="font-size:11px;font-style:italic;color:var(--ink4);background:var(--bg2);border:1px solid var(--border);padding:3px 10px">${h}</span>`).join('')}
              </div>

              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:14px;color:var(--ink4);font-style:italic;margin-bottom:6px">Starter: "${item.starter}"</div>

              <textarea id="op-sit-input" rows="5"
                style="width:100%;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:14px 16px;font-size:15px;font-family:'Barlow',sans-serif;outline:none;resize:vertical;transition:border-color 0.15s;line-height:1.8;margin-bottom:12px"
                placeholder="Escreva sua resposta em inglês..."
                onfocus="this.style.borderColor='#2d6a4f'" onblur="this.style.borderColor='var(--border)'"
                oninput="opState.sitInput=this.value">${opState.sitInput}</textarea>

              <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
                <button onclick="opState.sitModelRevealed=true;renderOPSituation()"
                  style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 16px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                  📖 Ver resposta modelo
                </button>
                <button onclick="AudioEngine.speak('${(OP_SIT_MODELS[item.id] || '').replace(/'/g, "\\'")}',()=>{})"
                  style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 14px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                  ▶ Ouvir modelo
                </button>
              </div>

              ${
                revealed && OP_SIT_MODELS[item.id]
                  ? `
              <div style="background:rgba(45,106,79,0.06);border:1px solid rgba(45,106,79,0.2);border-left:3px solid #2d6a4f;padding:14px 18px;margin-bottom:14px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#2d6a4f;margin-bottom:8px">Resposta modelo natural</div>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink2);line-height:1.8;font-style:italic">"${OP_SIT_MODELS[item.id]}"</div>
                <div style="margin-top:10px;font-size:12px;color:var(--ink4)">Compare com sua resposta. Não se julgue — apenas observe. O que você expressou de forma diferente? O que soa mais natural no modelo?</div>
              </div>`
                  : ''
              }

              <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:8px">
                <button class="btn-reset" onclick="opState.sitInput='';opState.sitModelRevealed=false;renderOPSituation()">Clear</button>
                <div style="display:flex;gap:8px">
                  <button class="btn-reset" onclick="opState.sitIdx=Math.max(0,opState.sitIdx-1);opState.sitInput='';opState.sitModelRevealed=false;renderOPSituation()" ${opState.sitIdx === 0 ? 'disabled' : ''}>← Prev</button>
                  <button class="btn-check" style="background:#2d6a4f;border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                    onclick="opState.sitIdx=(opState.sitIdx+1)%${total};opState.sitInput='';opState.sitModelRevealed=false;renderOPSituation();scrollToCIContent()">
                    ${opState.sitIdx + 1 < total ? 'Next →' : 'Restart →'}
                  </button>
                </div>
              </div>
            </div>
          </div>`;
      }

      // ── GAME 4: DIALOGUE CONTINUATION ──
      function renderOPDialogue() {
        const container = document.getElementById('opg-content');
        const item = OP_DIALOGUES[opState.dlIdx];
        const total = OP_DIALOGUES.length;

        const lvColors = { a2: '#52796f', b1: '#1d6fa4' };
        const color = lvColors[item.level] || '#1d6fa4';

        container.innerHTML = `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:${color};padding:14px 20px;display:flex;align-items:center;justify-content:space-between">
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🗣️ Continuar o Diálogo</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Continue the conversation naturally.</div>
              </div>
              <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;color:rgba(255,255,255,0.7)">${opState.dlIdx + 1} / ${total}</span>
            </div>
            <div style="padding:24px">
              <div style="font-size:12px;color:var(--ink4);font-style:italic;margin-bottom:12px">${item.context}</div>

              <div style="background:var(--bg2);border-left:3px solid ${color};padding:14px 20px;margin-bottom:6px;display:flex;gap:12px;align-items:flex-start">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;color:${color};flex-shrink:0;margin-top:3px">${item.speaker}:</span>
                <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);line-height:1.6">${item.line}</div>
              </div>

              <div style="display:flex;gap:12px;align-items:flex-start;margin-bottom:16px">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;color:var(--red);flex-shrink:0;margin-top:16px">B:</span>
                <textarea id="op-dl-input" rows="4"
                  style="flex:1;background:var(--bg);border:1px solid var(--border);color:var(--ink);padding:12px 14px;font-size:15px;font-family:'Libre Caslon Text', 'Playfair Display',serif;outline:none;resize:vertical;transition:border-color 0.15s;line-height:1.8"
                  placeholder="${item.continue_hint}"
                  onfocus="this.style.borderColor='${color}'" onblur="this.style.borderColor='var(--border)'"
                  oninput="opState.dlInput=this.value">${opState.dlInput}</textarea>
              </div>

              <div style="background:#fffbf0;border-left:3px solid var(--gold);padding:10px 16px;margin-bottom:16px;font-size:12px;color:var(--ink3);line-height:1.7">
                💡 <strong>Hint:</strong> ${item.continue_hint}
              </div>

              ${
                opState.dlInput.trim()
                  ? `
              <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
                <button onclick="AudioEngine.speak(document.getElementById('op-dl-input').value,()=>{})"
                  style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 14px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer">
                  ▶ Ouvir sua resposta
                </button>
              </div>`
                  : ''
              }

              <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:8px">
                <button class="btn-reset" onclick="opState.dlInput='';renderOPDialogue()">Clear</button>
                <div style="display:flex;gap:8px">
                  <button class="btn-reset" onclick="opState.dlIdx=Math.max(0,opState.dlIdx-1);opState.dlInput='';renderOPDialogue()" ${opState.dlIdx === 0 ? 'disabled' : ''}>← Prev</button>
                  <button class="btn-check" style="background:${color};border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                    onclick="opState.dlIdx=(opState.dlIdx+1)%${total};opState.dlInput='';renderOPDialogue();scrollToCIContent()">
                    ${opState.dlIdx + 1 < total ? 'Next →' : 'Restart →'}
                  </button>
                </div>
              </div>
            </div>
          </div>`;
      }

      // ── GAME 5: CHUNK CHALLENGE ──
      function renderOPChunk() {
        const container = document.getElementById('opg-content');
        const item = OP_CHUNKS[opState.ckIdx];
        const total = OP_CHUNKS.length;
        const inputs = opState.ckInputs[opState.ckIdx] || ['', '', '', '', ''];
        const filledCount = inputs.filter((v) => v.trim()).length;

        const inputsHtml = inputs
          .map(
            (val, i) => `
          <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">
            <span style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;color:var(--ink4);min-width:18px">${i + 1}.</span>
            <input type="text" value="${val}"
              placeholder="Crie uma frase em inglês usando: ${item.chunk}"
              style="flex:1;background:var(--bg);border:1px solid ${val.trim() ? 'rgba(196,146,42,0.4)' : 'var(--border)'};color:var(--ink);padding:10px 14px;font-size:14px;font-family:'Libre Caslon Text', 'Playfair Display',serif;outline:none;transition:border-color 0.15s"
              oninput="if(!opState.ckInputs[${opState.ckIdx}])opState.ckInputs[${opState.ckIdx}]=['','','','',''];opState.ckInputs[${opState.ckIdx}][${i}]=this.value;document.getElementById('op-ck-count').textContent=opState.ckInputs[${opState.ckIdx}].filter(v=>v.trim()).length+'/5 frases'"
              onfocus="this.style.borderColor='#c4922a'" onblur="this.style.borderColor=this.value.trim()?'rgba(196,146,42,0.4)':'var(--border)'"
              onkeydown="if(event.key==='Enter'&&${i}<4){setTimeout(()=>document.querySelectorAll('#op-ck-inputs input')[${i + 1}]?.focus(),50)}">
            ${val.trim() ? `<button onclick="AudioEngine.speak('${val.trim().replace(/'/g, "\\'")}',()=>{})" style="background:transparent;border:1px solid var(--border);color:var(--ink4);padding:8px 10px;font-size:11px;cursor:pointer;flex-shrink:0">▶</button>` : ''}
          </div>`
          )
          .join('');

        container.innerHTML = `
          <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
            <div style="background:#c4922a;padding:14px 20px;display:flex;align-items:center;justify-content:space-between">
              <div>
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🧩 Desafio de Chunk</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.65);margin-top:2px">Build 5 sentences with the same structure.</div>
              </div>
              <span id="op-ck-count" style="font-family:'Barlow Condensed',sans-serif;font-size:12px;color:rgba(255,255,255,0.7)">${filledCount}/5 frases</span>
            </div>
            <div style="padding:24px">
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px;flex-wrap:wrap">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:2px 8px;background:rgba(196,146,42,0.1);border:1px solid rgba(196,146,42,0.3);color:#c4922a">${item.pattern}</span>
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:2px 8px;background:var(--bg2);border:1px solid var(--border);color:var(--ink4)">${item.level.toUpperCase()}</span>
              </div>
              <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:30px;font-weight:700;color:var(--ink);margin-bottom:8px">${item.chunk}</div>
              <div style="font-size:12px;color:var(--ink4);margin-bottom:18px">${item.hint}</div>

              <div style="background:var(--bg2);border-left:3px solid rgba(196,146,42,0.4);padding:10px 16px;margin-bottom:16px;font-size:12px;color:var(--ink3)">
                <strong>Examples to inspire (not copy):</strong> ${item.examples.map((e) => `<em>${e}</em>`).join(' · ')}
              </div>

              <div id="op-ck-inputs">${inputsHtml}</div>

              <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:12px">
                <button class="btn-reset" onclick="opState.ckInputs[${opState.ckIdx}]=['','','','',''];renderOPChunk()">Clear</button>
                <div style="display:flex;gap:8px">
                  <button class="btn-reset" onclick="opState.ckIdx=Math.max(0,opState.ckIdx-1);renderOPChunk()" ${opState.ckIdx === 0 ? 'disabled' : ''}>← Prev</button>
                  <button class="btn-check" style="background:#c4922a;border:none;color:#fff;padding:10px 22px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                    onclick="opState.ckIdx=(opState.ckIdx+1)%${total};renderOPChunk();scrollToCIContent()">
                    ${opState.ckIdx + 1 < total ? 'Next chunk →' : 'Restart →'}
                  </button>
                </div>
              </div>
            </div>
          </div>`;
      }

