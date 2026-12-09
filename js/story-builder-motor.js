
      // ════════════════════════════════════════
      // HELPERS
      // ════════════════════════════════════════
      function sbGetCase(id) {
        return SB_CASES.find(function (c) {
          return c.id === id;
        });
      }
      function sbCurrentCase() {
        return sbGetCase(sbState.caseId);
      }
      function sbGetNodeById(nodeId) {
        var c = sbCurrentCase();
        return c ? c.nodes[nodeId] : null;
      }
      function sbCurrentNode() {
        return sbGetNodeById(sbState.node);
      }

      function sbOpenCase(id) {
        SBAudio.stop();
        sbState = { view: 'play', caseId: id, node: sbGetCase(id).startNode, focus: null, branch: null, subBranch: null, memoryErrors: 0, memoryLocked: [], buildErrors: 0, blankErrors: 0, blankHintUsed: false, timer: null, exitIdx: 0, p3WriteValue: '', p4ImagePick: null, f7TimedChoice: null };
        renderStoryBuilder();
        scrollToCIContent();
      }
      function sbGo(nodeId) {
        SBAudio.stop();
        if (sbState.timer) {
          clearInterval(sbState.timer);
          sbState.timer = null;
        }
        sbState.node = nodeId;
        renderStoryBuilder();
        scrollToCIContent();
      }
      function sbBackToMenu() {
        SBAudio.stop();
        if (sbState.timer) {
          clearInterval(sbState.timer);
          sbState.timer = null;
        }
        sbState.view = 'menu';
        sbState.caseId = null;
        sbState.node = null;
        renderStoryBuilder();
      }
      function sbExitMsg() {
        var m = SB_EXIT_MSGS[sbState.exitIdx % SB_EXIT_MSGS.length];
        sbState.exitIdx++;
        return m;
      }

      // ════════════════════════════════════════
      // RENDER HELPERS — THEMED
      // ════════════════════════════════════════

      // Retorna tema do caso ativo (ou fallback neutro)
      function sbTheme() {
        var c = sbCurrentCase();
        return {
          color: (c && c.color) || SB_COLOR,
          colorMid: (c && c.colorMid) || SB_COLOR_MID,
          colorDim: (c && c.colorDim) || SB_COLOR_DIM,
          emoji: (c && c.coverEmoji) || '📖',
          mood: (c && c.mood) || 'default',
          title: (c && c.title) || '',
          genre: (c && c.genre) || '',
        };
      }

      function sbMoodOverlay(mood, color, colorMid) {
        // SVG textures inline por gênero — sem dependência externa
        if (mood === 'noir') {
          // Chuva diagonal + névoa
          return (
            '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.18" xmlns="http://www.w3.org/2000/svg">' +
            '<defs><pattern id="rain" width="12" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-70)">' +
            '<line x1="6" y1="0" x2="4" y2="20" stroke="rgba(180,210,255,0.9)" stroke-width="0.8"/>' +
            '</pattern></defs>' +
            '<rect width="100%" height="100%" fill="url(#rain)"/>' +
            '<rect width="100%" height="100%" fill="url(\'#rain\')" x="6" y="10" opacity="0.5"/>' +
            '</svg>' +
            '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 20% 80%,rgba(0,0,0,0.7) 0%,transparent 70%);"></div>'
          );
        }
        if (mood === 'horror') {
          // Manchas orgânicas + vinheta pesada
          return (
            '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.22" xmlns="http://www.w3.org/2000/svg">' +
            '<defs><filter id="turb"><feTurbulence type="turbulence" baseFrequency="0.035" numOctaves="4" result="noise"/>' +
            '<feColorMatrix type="matrix" values="0 0 0 0 0.4 0 0 0 0 0 0 0 0 0 0 0 0 0 18 -7" in="noise" result="mask"/>' +
            '<feBlend in="SourceGraphic" in2="mask" mode="multiply"/></filter></defs>' +
            '<rect width="100%" height="100%" fill="' +
            colorMid +
            '" filter="url(#turb)" opacity="0.6"/>' +
            '</svg>' +
            '<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,transparent 30%,rgba(0,0,0,0.75) 100%);"></div>'
          );
        }
        if (mood === 'scifi') {
          // Grade de circuito + scanlines
          return (
            '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.2" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
            '<pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">' +
            '<path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(100,220,140,0.6)" stroke-width="0.5"/>' +
            '</pattern>' +
            '<pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">' +
            '<circle cx="20" cy="20" r="1.5" fill="rgba(100,220,140,0.8)"/>' +
            '</pattern>' +
            '</defs>' +
            '<rect width="100%" height="100%" fill="url(#grid)"/>' +
            '<rect width="100%" height="100%" fill="url(#dots)"/>' +
            '</svg>' +
            '<div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 0%,rgba(0,0,0,0.5) 100%);"></div>'
          );
        }
        if (mood === 'thriller') {
          // Manchas de sangue estilizadas + vinheta vermelha
          return (
            '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.25" xmlns="http://www.w3.org/2000/svg">' +
            '<defs><filter id="splat"><feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="3" result="n"/>' +
            '<feColorMatrix type="matrix" values="0 0 0 0 0.6 0 0 0 0 0 0 0 0 0 0 0 0 0 12 -5" in="n" result="m"/>' +
            '<feComposite in="m" in2="SourceGraphic"/></filter></defs>' +
            '<rect width="100%" height="100%" fill="' +
            color +
            '" filter="url(#splat)"/>' +
            '<circle cx="15%" cy="25%" r="8" fill="rgba(180,20,20,0.5)" filter="url(#splat)"/>' +
            '<circle cx="80%" cy="70%" r="5" fill="rgba(180,20,20,0.4)" filter="url(#splat)"/>' +
            '<circle cx="60%" cy="15%" r="3" fill="rgba(180,20,20,0.3)" filter="url(#splat)"/>' +
            '</svg>' +
            '<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,transparent 20%,rgba(80,0,0,0.6) 100%);"></div>' +
            '<div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:rgba(200,20,20,0.6);box-shadow:0 0 12px rgba(200,20,20,0.8);"></div>'
          );
        }
        if (mood === 'gothic') {
          // Pedra + névoa + vinheta profunda
          return (
            '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.2" xmlns="http://www.w3.org/2000/svg">' +
            '<defs><filter id="stone"><feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="4" result="n"/>' +
            '<feColorMatrix type="matrix" values="0 0 0 0 0.3 0 0 0 0 0.2 0 0 0 0 0.1 0 0 0 8 -3" in="n"/></filter></defs>' +
            '<rect width="100%" height="100%" filter="url(#stone)" fill="' +
            colorMid +
            '"/>' +
            '</svg>' +
            '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 100%,rgba(0,0,0,0.0) 0%,rgba(0,0,0,0.8) 100%);"></div>' +
            '<div style="position:absolute;top:0;left:0;right:0;height:1px;background:rgba(200,170,100,0.3);"></div>'
          );
        }
        // default — vinheta suave
        return '<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,transparent 40%,rgba(0,0,0,0.5) 100%);"></div>';
      }

      function sbMoodMenuOverlay(mood, color, colorMid) {
        // Versão menor para cards de menu (sem feTurbulence para performance)
        if (mood === 'noir') {
          return '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.15;pointer-events:none" xmlns="http://www.w3.org/2000/svg">' + '<defs><pattern id="rain-m" width="10" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-70)">' + '<line x1="5" y1="0" x2="3" y2="18" stroke="rgba(180,210,255,0.8)" stroke-width="0.7"/>' + '</pattern></defs>' + '<rect width="100%" height="100%" fill="url(#rain-m)"/>' + '</svg>';
        }
        if (mood === 'thriller') {
          return '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.2;pointer-events:none" xmlns="http://www.w3.org/2000/svg">' + '<line x1="0" y1="100%" x2="30%" y2="20%" stroke="rgba(180,0,0,0.4)" stroke-width="1"/>' + '<line x1="100%" y1="0" x2="65%" y2="80%" stroke="rgba(180,0,0,0.3)" stroke-width="0.8"/>' + '<circle cx="85%" cy="15%" r="12" fill="none" stroke="rgba(180,0,0,0.25)" stroke-width="1"/>' + '</svg>';
        }
        if (mood === 'scifi') {
          return '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.15;pointer-events:none" xmlns="http://www.w3.org/2000/svg">' + '<defs><pattern id="grid-m" width="16" height="16" patternUnits="userSpaceOnUse">' + '<path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(100,220,140,0.7)" stroke-width="0.5"/>' + '</pattern></defs>' + '<rect width="100%" height="100%" fill="url(#grid-m)"/>' + '</svg>';
        }
        if (mood === 'horror') {
          return '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.12;pointer-events:none" xmlns="http://www.w3.org/2000/svg">' + '<circle cx="20%" cy="50%" r="30" fill="rgba(60,0,0,0.6)"/>' + '<circle cx="80%" cy="30%" r="20" fill="rgba(60,0,0,0.5)"/>' + '<circle cx="60%" cy="80%" r="15" fill="rgba(60,0,0,0.4)"/>' + '</svg>';
        }
        if (mood === 'gothic') {
          return '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.15;pointer-events:none" xmlns="http://www.w3.org/2000/svg">' + '<defs><pattern id="stone-m" width="8" height="8" patternUnits="userSpaceOnUse">' + '<rect width="8" height="8" fill="none" stroke="rgba(200,170,100,0.3)" stroke-width="0.5"/>' + '</pattern></defs>' + '<rect width="100%" height="100%" fill="url(#stone-m)"/>' + '</svg>';
        }
        return '';
      }

      function sbImageHtml(node) {
        var th = sbTheme();
        if (node && node.image) return '<img src="' + node.image + '" alt="" style="width:100%;height:200px;object-fit:cover;display:block">';
        var icon = node && node.imageIcon ? node.imageIcon : th.emoji;
        var overlay = sbMoodOverlay(th.mood, th.color, th.colorMid);
        // Label especial por mood
        var sceneLabel = th.mood === 'noir' ? 'cena' : th.mood === 'thriller' ? '⚠ cena' : th.mood === 'horror' ? '▲ cena' : th.mood === 'scifi' ? '◈ cena' : th.mood === 'gothic' ? '✦ cena' : 'cena';
        return (
          '<div style="width:100%;height:160px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:' +
          th.color +
          ';position:relative;overflow:hidden">' +
          '<div style="position:absolute;inset:0;background:linear-gradient(135deg,' +
          th.color +
          ' 0%,' +
          th.colorMid +
          ' 100%);"></div>' +
          overlay +
          '<div style="position:relative;z-index:2;text-align:center">' +
          '<div style="font-size:52px;line-height:1;margin-bottom:8px;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.5))">' +
          icon +
          '</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:rgba(255,255,255,0.45)">' +
          sceneLabel +
          '</div>' +
          '</div></div>'
        );
      }

      function sbAudioBtn(nodeId) {
        var node = sbGetNodeById(nodeId);
        var th = sbTheme();
        var tag = node && node.audioFile ? 'áudio' : 'tts';
        return (
          '<button class="sb-audio-btn" onclick="SBAudio.playNode(\'' +
          nodeId +
          '\',this)" style="display:inline-flex;align-items:center;gap:7px;background:' +
          th.colorDim +
          ';border:1px solid ' +
          th.colorMid +
          ';color:' +
          th.color +
          ';padding:6px 13px;cursor:pointer;font-family:\'Barlow Condensed\',sans-serif;font-weight:700;font-size:11.5px;letter-spacing:1px;text-transform:uppercase">🔊 Narrar <span class="sb-audio-tag" style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;letter-spacing:1px;color:var(--ink4);text-transform:uppercase">' +
          tag +
          '</span></button>'
        );
      }

      function sbTopBar(phase) {
        var th = sbTheme();
        var c = sbCurrentCase();
        var totalPhases = 7;
        var pct = Math.round(((phase - 1) / totalPhases) * 100);
        var pips = '';
        for (var i = 1; i <= totalPhases; i++) {
          pips += '<div style="flex:1;height:3px;border-radius:2px;background:' + (i <= phase ? th.color : 'var(--border)') + ';transition:background 0.3s;opacity:' + (i <= phase ? '1' : '0.4') + '"></div>';
        }
        return (
          '<div style="margin-bottom:16px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
          '<div style="display:flex;align-items:center;gap:8px">' +
          "<span style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
          th.color +
          '">' +
          th.genre +
          '</span>' +
          '<span style="color:var(--border)">·</span>' +
          '<span style="font-family:\'Barlow Condensed\',sans-serif;font-weight:700;letter-spacing:1px;font-size:11px;color:var(--ink4)">Fase ' +
          phase +
          '</span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px">' +
          '<div id="sb-branch-badge" style="display:none"></div>' +
          '<span onclick="sbBackToMenu()" style="font-family:\'Barlow Condensed\',sans-serif;font-weight:700;letter-spacing:1px;font-size:11px;color:var(--ink4);cursor:pointer;text-decoration:underline">&#8592; Casos</span>' +
          '</div>' +
          '</div>' +
          '<div style="display:flex;gap:3px">' +
          pips +
          '</div>' +
          '</div>'
        );
      }

      function sbBtn(label, onclick, color) {
        var th = sbTheme();
        color = color || th.color;
        return '<button onclick="' + onclick + '" style="background:' + color + ";border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;transition:opacity 0.15s\" onmouseover=\"this.style.opacity='0.85'\" onmouseout=\"this.style.opacity='1'\">" + label + '</button>';
      }

      function sbFeedback(title, text) {
        var th = sbTheme();
        return (
          '<div style="margin-top:20px;border:1px solid ' +
          th.colorMid +
          ';border-left:4px solid ' +
          th.color +
          ';background:' +
          th.colorDim +
          '">' +
          '<div style="padding:8px 14px;background:' +
          th.color +
          ';display:flex;align-items:center;gap:8px">' +
          '<span style="font-size:13px">💡</span>' +
          '<span style="font-family:\'Barlow Condensed\',sans-serif;font-weight:800;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#fff">' +
          title +
          '</span>' +
          '</div>' +
          '<div style="padding:14px 16px;font-size:13px;line-height:1.7;color:var(--ink2)">' +
          text +
          '</div>' +
          '</div>'
        );
      }

      function sbDivider(label) {
        var th = sbTheme();
        var mood = th.mood;
        // Ornamento central por gênero
        var orn =
          mood === 'noir'
            ? '&#11042;' // hexágono — policial
            : mood === 'horror'
              ? '&#9673;' // círculo com ponto — lovecraft
              : '&#8212;'; // em-dash — default
        var ornStyle = 'font-size:10px;color:' + th.color + ';opacity:0.7';
        return '<div class="sb-divider-noir" style="--sb-line:' + th.colorMid + '">' + '<div style="flex:1;height:1px;background:' + th.colorMid + ';opacity:0.35"></div>' + '<span class="sb-div-icon" style="color:' + th.color + '"><span style="' + ornStyle + '">' + orn + '</span> ' + label + ' <span style="' + ornStyle + '">' + orn + '</span></span>' + '<div style="flex:1;height:1px;background:' + th.colorMid + ';opacity:0.35"></div>' + '</div>';
      }

      function sbEnText(t) {
        return '<div style="font-family:\'Libre Caslon Text\',\'Playfair Display\',serif;font-style:italic;font-weight:700;font-size:17px;line-height:1.75;color:var(--ink);white-space:pre-line;border-left:3px solid var(--border);padding-left:16px">' + t + '</div>';
      }

      function sbPtText(t) {
        return '<div class="sb-handwriting">' + t + '</div>';
      }

      // Inglês e português lado a lado (também no celular; ver .sb-lado em css/site.css).
      // Os pontos de dificuldade (SB_MARCAS) saem sublinhados nos dois textos, na mesma cor por par.
      var SB_MARCA_CORES = ['#c4922a', '#2d8f6f', '#b5483a'];
      function sbMarcar(texto, trechos, lado) {
        // lado: 0 = inglês, 1 = português. Acha as posições no texto original e só então monta o HTML.
        var pos = [];
        (trechos || []).forEach(function (par, i) {
          var t = par[lado];
          var ini = t ? texto.indexOf(t) : -1;
          if (ini >= 0) pos.push({ ini: ini, fim: ini + t.length, cor: i });
        });
        pos.sort(function (a, b) { return a.ini - b.ini; });
        var html = '';
        var cur = 0;
        pos.forEach(function (p) {
          if (p.ini < cur) return;
          html += texto.slice(cur, p.ini) + '<span class="sb-marca" style="--sb-m:' + SB_MARCA_CORES[p.cor % SB_MARCA_CORES.length] + '">' + texto.slice(p.ini, p.fim) + '</span>';
          cur = p.fim;
        });
        return html + texto.slice(cur);
      }
      function sbLadoALado(en, pt, nodeId) {
        var marcas = null;
        if (typeof SB_MARCAS !== 'undefined' && SB_MARCAS[sbState.caseId]) marcas = SB_MARCAS[sbState.caseId][nodeId] || null;
        var enHtml = marcas ? sbMarcar(en, marcas, 0) : en;
        var ptHtml = marcas ? sbMarcar(pt, marcas, 1) : pt;
        return (
          '<div class="sb-lado">' +
          '<div class="sb-lado-col"><div class="sb-lado-tag">English</div>' + sbEnText(enHtml) + '</div>' +
          '<div class="sb-lado-col sb-lado-col--pt"><div class="sb-lado-tag">Português</div>' + sbPtText(ptHtml) + '</div>' +
          '</div>' +
          (marcas ? '<div class="sb-lado-legenda"><span class="sb-marca" style="--sb-m:var(--ink3)">Sublinhado</span> = ponto de dificuldade. A mesma cor liga o inglês à tradução.</div>' : '')
        );
      }

      function sbEndingTag(kind) {
        var th = sbTheme();
        var isDeath = kind === 'death';
        var isPrestige = kind === 'prestige';
        var icon = kind === 'door' ? '🚪' : kind === 'prestige' ? '🥇' : kind === 'success' ? '✅' : kind === 'wounded' ? '🏥' : '🩸';
        var label = kind === 'door' ? 'SAÍDA' : kind === 'prestige' ? 'FINAL PRESTÍGIO' : kind === 'success' ? 'MISSÃO CONCLUÍDA' : kind === 'wounded' ? 'CONCLUÍDO — FERIDO' : 'FIM DE JOGO';
        var bg = isDeath ? '#8b1a1a' : isPrestige ? '#7c5c0a' : th.color;
        var border = isDeath ? '2px solid #ff6b6b' : isPrestige ? '2px solid #f6c94e' : 'none';
        return '<div class="sb-stamp" style="background:' + bg + ';border:' + border + ';box-shadow:' + (isDeath ? '0 0 18px rgba(185,28,28,0.35)' : isPrestige ? '0 0 18px rgba(246,201,78,0.3)' : 'none') + '">' + '<span style="font-size:16px">' + icon + '</span>' + '<span style="font-family:\'Barlow Condensed\',sans-serif;font-weight:800;font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:#fff">' + label + '</span>' + '</div>';
      }

      // ════════════════════════════════════════
      // MENU
      // ════════════════════════════════════════
      function renderStoryBuilder() {
        var container = document.getElementById('cig-content');
        if (!container) return;
        container.innerHTML = sbState.view === 'menu' ? sbRenderMenu() : sbRenderNode();
      }

      function sbRenderMenu() {
        var html = '<div style="margin-bottom:20px">' + '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:20px;font-weight:800;letter-spacing:1px;color:var(--ink);margin-bottom:4px">📖 Story Builder</div>' + '<div style="font-size:13px;color:var(--ink4);line-height:1.6">Casos narrativos ramificados. Toda escolha tem consequência — inclusive as erradas.</div>' + '</div>' + '<div style="display:flex;flex-direction:column;gap:14px">';
        SB_CASES.forEach(function (c) {
          var th_color = c.color || SB_COLOR;
          var th_mid = c.colorMid || SB_COLOR_MID;
          var th_dim = c.colorDim || SB_COLOR_DIM;
          var mood = c.mood || 'default';
          var emoji = c.coverEmoji || '📖';
          var overlay = sbMoodMenuOverlay(mood, th_color, th_mid);
          // Borda lateral por mood
          var accentBorder = mood === 'noir' ? '3px solid rgba(100,160,220,0.5)' : mood === 'thriller' ? '3px solid rgba(200,20,20,0.6)' : mood === 'horror' ? '3px solid rgba(100,0,0,0.5)' : mood === 'scifi' ? '3px solid rgba(80,200,120,0.5)' : mood === 'gothic' ? '3px solid rgba(180,140,60,0.4)' : '3px solid ' + th_mid;
          // Glow por mood no hover
          var hoverShadow = mood === 'noir' ? '0 6px 24px rgba(60,120,200,0.18)' : mood === 'thriller' ? '0 6px 24px rgba(180,0,0,0.22)' : mood === 'horror' ? '0 6px 24px rgba(80,0,0,0.2)' : mood === 'scifi' ? '0 6px 24px rgba(40,160,80,0.18)' : mood === 'gothic' ? '0 6px 24px rgba(140,100,30,0.15)' : '0 6px 20px rgba(0,0,0,0.12)';
          html +=
            '<div style="background:var(--surface);border:1px solid var(--border);border-left:' +
            accentBorder +
            ';overflow:hidden;cursor:pointer;transition:transform 0.15s,box-shadow 0.15s" ' +
            "onmouseover=\"this.style.transform='translateY(-2px)';this.style.boxShadow='" +
            hoverShadow +
            '\'" ' +
            "onmouseout=\"this.style.transform='';this.style.boxShadow=''\" " +
            'onclick="sbOpenCase(\'' +
            c.id +
            '\')">' +
            // Banner com textura
            '<div style="background:linear-gradient(135deg,' +
            th_color +
            ' 0%,' +
            th_mid +
            ' 100%);padding:20px 22px;display:flex;align-items:flex-end;justify-content:space-between;min-height:90px;position:relative;overflow:hidden">' +
            overlay +
            '<div style="position:relative;z-index:1">' +
            '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:rgba(255,255,255,0.55);margin-bottom:6px">' +
            c.genre +
            '</div>' +
            '<div style="font-family:\'Libre Caslon Text\',\'Playfair Display\',serif;font-weight:900;font-size:24px;color:#fff;line-height:1.1;text-shadow:0 2px 8px rgba(0,0,0,0.5)">' +
            c.title +
            '</div>' +
            '</div>' +
            '<div style="position:relative;z-index:1;font-size:44px;opacity:0.7;line-height:1;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.5))">' +
            emoji +
            '</div>' +
            '</div>' +
            // Corpo
            '<div style="padding:14px 22px 18px">' +
            '<div style="font-size:13px;color:var(--ink3);line-height:1.6;margin-bottom:12px">' +
            c.desc +
            '</div>' +
            '<div style="display:inline-flex;align-items:center;gap:6px;background:' +
            th_dim +
            ';border:1px solid ' +
            th_mid +
            ';padding:5px 12px">' +
            "<span style=\"font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:" +
            th_color +
            '">Jogar ›</span>' +
            '</div>' +
            '</div>' +
            '</div>';
        });
        return html + '</div>';
      }

      // ════════════════════════════════════════
      // RENDER PRINCIPAL
      // ════════════════════════════════════════
      function sbRenderNode() {
        var node = sbCurrentNode();
        if (!node) return '';
        var nodeId = sbState.node;
        var th = sbTheme();
        var top = sbTopBar(node.phase);

        // — PTBR intro —
        if (node.type === 'narrative_pt') {
          var isPhase1 = node.phase === 1;
          return (
            top +
            '<div class="sb-node-enter" style="background:var(--surface);border:1px solid var(--border);border-top:3px solid ' +
            th.color +
            ';padding:24px 26px">' +
            "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
            th.color +
            ';margin-bottom:14px">Contexto</div>' +
            (isPhase1 ? '<div id="sb-typing-target" class="sb-handwriting" style="min-height:60px"></div>' : sbPtText(node.textPT)) +
            '<div style="margin-top:22px;display:flex;justify-content:flex-end">' +
            sbBtn('Continuar &#8594;', "sbGo('" + node.next + "')") +
            '</div>' +
            '</div>'
          );
        }

        // — EN narrativa —
        if (node.type === 'narrative_en') {
          return (
            top +
            '<div class="sb-node-enter" style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
            sbImageHtml(node) +
            '<div style="padding:22px 24px">' +
            '<div style="margin-bottom:16px">' +
            sbAudioBtn(nodeId) +
            '</div>' +
            sbEnText(node.textEN) +
            (node.questionPT ? sbDivider('Pergunta') + '<div style="background:' + th.colorDim + ';border-left:3px solid ' + th.color + ";padding:12px 16px;font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:15px;color:var(--ink2);white-space:pre-line;line-height:1.55\">" + node.questionPT + '</div>' : '') +
            '<div style="margin-top:22px;display:flex;justify-content:flex-end">' +
            sbBtn('Ver opções &#8594;', "sbGo('" + node.next + "')") +
            '</div>' +
            '</div></div>'
          );
        }

        // — Escolha múltipla —
        if (node.type === 'choice') {
          return (
            top +
            '<div class="sb-node-enter" style="background:var(--surface);border:1px solid var(--border);padding:22px 24px">' +
            "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
            th.color +
            ';margin-bottom:14px">O que você faz?</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px">' +
            node.choices
              .map(function (c, ci) {
                var letter = ['A', 'B', 'C', 'D', 'E'][ci] || ci + 1;
                return (
                  '<button onclick="' +
                  (c.wrong ? "sbGo('" + c.next + "')" : "sbChoicePick('" + c.next + "','" + node.type + "')") +
                  '" ' +
                  'style="text-align:left;background:var(--surface2);border:1px solid var(--border);border-left:3px solid var(--border);padding:12px 16px;cursor:pointer;font-family:\'Barlow\',sans-serif;font-size:14px;color:var(--ink2);display:flex;gap:12px;align-items:flex-start;transition:border-color 0.15s,background 0.15s" ' +
                  'onmouseover="this.style.borderLeftColor=\'' +
                  th.color +
                  "';this.style.background='" +
                  th.colorDim +
                  '\'" ' +
                  "onmouseout=\"this.style.borderLeftColor='var(--border)';this.style.background='var(--surface2)'\">" +
                  "<span style=\"font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11px;color:" +
                  th.color +
                  ';min-width:16px;margin-top:2px">' +
                  letter +
                  '</span>' +
                  '<span>' +
                  c.label +
                  '</span>' +
                  '</button>'
                );
              })
              .join('') +
            '</div></div>'
          );
        }

        // — Card (consequência) — layout panfleto
        if (node.type === 'card') {
          return (
            top +
            '<div class="sb-paper" style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
            sbImageHtml(node) +
            // faixa de título do card
            '<div style="padding:14px 22px;background:' +
            th.colorDim +
            ';border-bottom:1px solid ' +
            th.colorMid +
            ';display:flex;align-items:center;gap:10px">' +
            '<div style="width:3px;height:28px;background:' +
            th.color +
            '"></div>' +
            '<div>' +
            "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
            th.color +
            '">Consequência</div>' +
            '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:11px;color:var(--ink4)">' +
            th.genre +
            '</div>' +
            '</div>' +
            '<div style="margin-left:auto">' +
            sbAudioBtn(nodeId) +
            '</div>' +
            '</div>' +
            // corpo
            '<div style="padding:22px 24px">' +
            sbLadoALado(node.textEN, node.textPT, nodeId) +
            sbFeedback('Por que funciona', node.feedback) +
            '<div style="margin-top:22px;display:flex;justify-content:flex-end">' +
            (node.next ? sbBtn('Próxima fase &#8594;', "sbGo('" + node.next + "')") : '') +
            '</div></div></div>'
          );
        }

        // — Ending —
        if (node.type === 'ending') {
          var isDeath = node.endingKind === 'death';
          var isGood = node.endingKind === 'success' || node.endingKind === 'prestige' || node.endingKind === 'wounded';
          var fbTitle = isGood ? 'Inglês do final' : 'Por que não funcionou';
          var headerBg = isDeath ? 'linear-gradient(135deg,#3a0a0a 0%,#8b1a1a 100%)' : 'linear-gradient(135deg,' + th.color + ' 0%,' + th.colorMid + ' 100%)';
          var borderC = isDeath ? '#8b1a1a' : th.color;
          var restartBtn = sbBtn('Recomeçar', "sbOpenCase('" + sbState.caseId + "')", isDeath ? '#8b1a1a' : th.color);
          var menuBtn = '<button onclick="sbBackToMenu()" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:10px 22px;font-family:\'Barlow Condensed\',sans-serif;font-weight:700;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer">&#8592; Casos</button>';
          return (
            top +
            '<div class="sb-paper" style="background:var(--surface);border:1px solid ' +
            borderC +
            ';overflow:hidden">' +
            // header do ending
            '<div style="background:' +
            headerBg +
            ';padding:20px 22px 18px;display:flex;align-items:flex-end;justify-content:space-between;min-height:70px">' +
            '<div>' +
            sbEndingTag(node.endingKind) +
            '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.5)">' +
            th.genre +
            '</div></div>' +
            '<div style="font-size:36px;opacity:0.5">' +
            th.emoji +
            '</div>' +
            '</div>' +
            // corpo
            '<div style="padding:22px 24px">' +
            '<div style="margin-bottom:16px">' +
            sbAudioBtn(nodeId) +
            '</div>' +
            sbLadoALado(node.textEN, node.textPT, nodeId) +
            sbFeedback(fbTitle, node.feedback) +
            '<div style="margin-top:22px;display:flex;justify-content:flex-end;gap:10px">' +
            menuBtn +
            restartBtn +
            '</div>' +
            '</div></div>'
          );
        }

        // — Escrita guiada (Fase 3) —
        if (node.type === 'write_guided') {
          return (
            top +
            '<div style="background:var(--surface);border:1px solid var(--border);padding:22px 24px">' +
            '<div style="font-family:\'Barlow Condensed\',sans-serif;font-weight:600;font-size:15px;color:var(--ink2);margin-bottom:14px">' +
            node.prompt +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:18px">' +
            node.options
              .map(function (o) {
                return '<button onclick="sbWritePick(\'' + o + "','" + nodeId + '\')" style="text-align:left;background:var(--surface2);border:1px solid var(--border);padding:10px 16px;cursor:pointer;font-family:\'Barlow\',sans-serif;font-size:14px;color:var(--ink2)">' + o + '</button>';
              })
              .join('') +
            '</div></div>'
          );
        }
        // — Associação visual (Fase 4) —
        if (node.type === 'visual_choice') {
          var pick = sbState.p4ImagePick;
          return (
            top +
            '<div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">' +
            sbImageHtml(node) +
            '<div style="padding:22px 24px">' +
            '<div style="margin-bottom:16px">' +
            sbAudioBtn(nodeId) +
            '</div>' +
            sbEnText(node.textEN) +
            sbDivider('Pergunta 1') +
            '<div style="background:' +
            th.colorDim +
            ';border-left:3px solid ' +
            th.color +
            ";padding:12px 16px;font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:15px;color:var(--ink2);margin-bottom:16px;line-height:1.5\">" +
            node.questionPT1 +
            '</div>' +
            '<div style="display:flex;gap:10px;margin-bottom:20px">' +
            node.images
              .map(function (img, i) {
                var selected = pick === i;
                return (
                  '<div onclick="sbImagePick(' +
                  i +
                  ",'" +
                  nodeId +
                  '\')" ' +
                  'style="flex:1;text-align:center;padding:16px 8px;border:2px solid ' +
                  (selected ? th.color : 'var(--border)') +
                  ';background:' +
                  (selected ? th.colorDim : 'var(--bg2)') +
                  ';cursor:pointer;transition:border-color 0.2s,background 0.2s" ' +
                  'onmouseover="this.style.borderColor=\'' +
                  th.color +
                  '\'" ' +
                  'onmouseout="this.style.borderColor=\'' +
                  (selected ? th.color : 'var(--border)') +
                  '\'">' +
                  '<div style="font-size:34px;margin-bottom:8px">' +
                  img.icon +
                  '</div>' +
                  '<div style="font-size:11px;color:var(--ink3);font-family:\'Barlow Condensed\',sans-serif;font-weight:600;letter-spacing:.5px">' +
                  img.label +
                  '</div>' +
                  (selected ? '<div style="width:18px;height:3px;background:' + th.color + ';margin:8px auto 0;border-radius:2px"></div>' : '') +
                  '</div>'
                );
              })
              .join('') +
            '</div>' +
            (pick !== null
              ? sbDivider('Pergunta 2') +
                '<div style="background:' +
                th.colorDim +
                ';border-left:3px solid ' +
                th.color +
                ";padding:12px 16px;font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:15px;color:var(--ink2);margin-bottom:16px;line-height:1.5\">" +
                node.questionPT2 +
                '</div>' +
                '<div style="display:flex;flex-direction:column;gap:8px">' +
                node.options
                  .map(function (o, oi) {
                    var letter = ['A', 'B', 'C', 'D'][oi] || oi + 1;
                    return (
                      '<button onclick="sbVisualAnswer(\'' +
                      o +
                      "','" +
                      nodeId +
                      '\')" ' +
                      'style="text-align:left;background:var(--surface2);border:1px solid var(--border);border-left:3px solid var(--border);padding:12px 16px;cursor:pointer;font-family:\'Barlow\',sans-serif;font-size:14px;color:var(--ink2);display:flex;gap:12px;align-items:flex-start;transition:border-color 0.15s,background 0.15s" ' +
                      'onmouseover="this.style.borderLeftColor=\'' +
                      th.color +
                      "';this.style.background='" +
                      th.colorDim +
                      '\'" ' +
                      "onmouseout=\"this.style.borderLeftColor='var(--border)';this.style.background='var(--surface2)'\">" +
                      "<span style=\"font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11px;color:" +
                      th.color +
                      ';min-width:16px;margin-top:2px">' +
                      letter +
                      '</span>' +
                      '<span>' +
                      o +
                      '</span></button>'
                    );
                  })
                  .join('') +
                '</div>'
              : '') +
            '</div></div>'
          );
        }

        // — Montagem de frase —
        if (node.type === 'sentence_build') {
          return sbRenderSentenceBuild(node, nodeId, top);
        }

        // — Ordem de memória —
        if (node.type === 'memory_order') {
          return sbRenderMemoryOrder(node, nodeId, top);
        }

        // — Lacuna dupla —
        if (node.type === 'blank_choice') {
          return sbRenderBlankChoice(node, nodeId, top);
        }

        // — Escolha cronometrada —
        if (node.type === 'timed_choice') {
          return sbRenderTimedChoice(node, nodeId, top);
        }

        return top + '<div style="padding:20px;color:var(--ink3)">Node em construção.</div>';
      }

      // ════════════════════════════════════════
      // INTERAÇÕES — ESCOLHA / ESCRITA / VISUAL
      // ════════════════════════════════════════
      function sbChoicePick(nextId) {
        var nextNode = sbGetNodeById(nextId);
        if (nextNode) {
          if (nextNode.focus) sbState.focus = nextNode.focus;
          if (nextNode.branch) sbState.branch = nextNode.branch;
        }
        sbGo(nextId);
      }
      function sbWritePick(value, nodeId) {
        sbState.p3WriteValue = value;
        var wNode = sbGetNodeById(nodeId);
        if (wNode && wNode.next && sbGetNodeById(wNode.next)) {
          sbGo(wNode.next);
          return;
        }
        var lower = value.toLowerCase();
        var next;
        if (lower.indexOf('bartender') >= 0) next = 'p3_card_bartender';
        else if (lower.indexOf('people') >= 0) next = 'p3_card_people';
        else if (lower.indexOf('painting') >= 0) next = 'p3_card_paintings';
        else next = 'p3_card_paintings';
        sbState.focus = next.replace('p3_card_', '');
        sbGo(next);
      }
      function sbImagePick(idx, nodeId) {
        sbState.p4ImagePick = idx;
        renderStoryBuilder();
      }
      function sbVisualAnswer(value, nodeId) {
        var node = sbGetNodeById(nodeId);
        var correct = value === node.correctOption;
        sbState.p4ImagePick = null;
        sbGo(correct ? node.next_correct : node.next_wrong);
      }

      // ════════════════════════════════════════
      // MONTAGEM DE FRASE (sentence_build)
      // ════════════════════════════════════════
      var sbBuildSelected = [];

      // ════════════════════════════════════════
      // DICAS PROGRESSIVAS — MONTAGEM DE FRASE
      // 5 dicas de tradução mental PT→EN, reveladas 1 a cada erro
      // ════════════════════════════════════════
      var SB_BUILD_HINTS = [
        {
          label: '💡 Dica 1 — Ordem básica: Sujeito → Verbo → Resto',
          text: 'Em inglês a ordem quase nunca muda: quem faz (sujeito) + o que faz (verbo) + o resto. ' + 'Sua mente pensa "Eu cheguei aqui recentemente" — em inglês vira <b>I arrived here recently</b>. ' + 'Nunca comece pela ação ou pelo lugar: não é "Arrived here I" nem "Here I arrived" no inglês do dia a dia.',
        },
        {
          label: '💡 Dica 2 — Não traduza palavra por palavra',
          text: 'Seu cérebro quer traduzir cada palavra. Resista. ' + '"Faz dois meses que ele está aqui" → não é "Makes two months that he is here". ' + 'É <b>He has been here for two months</b>. ' + 'Pense na <em>ideia</em>, não na frase em PT: quanto tempo? → <b>for + tempo</b>. Desde quando? → <b>since + data/evento</b>.',
        },
        {
          label: '💡 Dica 3 — Quando usar "have/has been" vs "was/were"',
          text: '"Was/were" = acabou, passado fechado. "Have/has been" = começou antes e ainda é verdade agora. ' + 'Ele escapou há dois meses e ainda está foragido → <b>He has been hiding for two months</b> (ainda acontece). ' + 'Se ele já foi preso: "He was hiding here" (acabou). ' + 'Na dúvida: a situação ainda é verdade agora? Use <b>have/has been</b>.',
        },
        {
          label: '💡 Dica 4 — Quem você coloca no início muda tudo',
          text: 'Colocar ele no início da frase soa como acusação. Colocar você ou o ambiente soa como observação natural. ' + '"You reek of alcohol" = acusação direta — perigoso. ' + '"The bar smells strange tonight" = observação — neutro, abre conversa. ' + 'Regra prática: em tensão, comece por <b>I</b>, <b>There</b> ou o <em>ambiente</em> — nunca por <b>You</b>.',
        },
        {
          label: '💡 Dica 5 — Use a frase-dica como esqueleto',
          text: 'Olhe o hint da frase correta: <b>"' + 'use node.targetSentences[0].hint' + '"</b>. ' + 'Esse é o começo certo. Agora complete: quem? fez o quê? onde? quando? ' + 'Tokens que completam a ideia do hint vêm depois — na ordem em que você falaria em voz alta. ' + 'Leia a frase montada em voz alta — se soar estranho, uma palavra está no lugar errado.',
        },
      ];

      function sbBuildHintsHtml(errors, node) {
        var th = sbTheme();
        // Quantas dicas revelar: 1 por erro, max 5
        var count = Math.min(errors, 5);
        if (count === 0) return '';
        // Usa dicas específicas do nó se existirem, senão fallback global
        var hintSource = node && node.hints && node.hints.length === 5 ? node.hints : SB_BUILD_HINTS;
        var html = '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:18px">';
        for (var i = 0; i < count; i++) {
          var h = hintSource[i];
          // Última dica (fallback global): substituir placeholder pelo hint real
          var htext = h.text;
          if (hintSource === SB_BUILD_HINTS && i === 4 && node && node.targetSentences && node.targetSentences[0]) {
            htext = htext.replace('use node.targetSentences[0].hint', node.targetSentences[0].hint);
          }
          var isNew = errors - 1 === i; // acabou de ser revelada
          html +=
            '<div style="border:1px solid ' +
            (isNew ? 'var(--gold)' : 'var(--border)') +
            ';border-left:3px solid ' +
            (isNew ? 'var(--gold)' : th.colorMid) +
            ';background:' +
            (isNew ? 'var(--gold-dim)' : 'var(--bg2)') +
            ';overflow:hidden">' +
            '<div style="padding:7px 13px;background:' +
            (isNew ? 'var(--gold-dim)' : th.colorDim) +
            ';border-bottom:1px solid ' +
            (isNew ? 'var(--gold)' : th.colorMid) +
            '">' +
            "<span style=\"font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:" +
            (isNew ? '#92400e' : th.color) +
            '">' +
            h.label +
            '</span>' +
            '</div>' +
            '<div style="padding:10px 14px;font-size:13px;line-height:1.7;color:var(--ink2)">' +
            htext +
            '</div>' +
            '</div>';
        }
        html += '</div>';
        // Indicador de progresso das dicas
        html += '<div style="display:flex;align-items:center;gap:6px;margin-bottom:16px">' + '<span style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4)">Dicas</span>' + '<div style="display:flex;gap:4px">';
        for (var j = 0; j < 5; j++) {
          html += '<div style="width:18px;height:4px;border-radius:2px;background:' + (j < count ? 'var(--gold)' : 'var(--border)') + '"></div>';
        }
        html += '</div>';
        if (count < 5) {
          html += '<span style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;color:var(--ink4)">' + count + '/5 — mais 1 dica a cada tentativa errada</span>';
        } else {
          html += '<span style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;color:var(--gold)">✓ Todas as dicas disponíveis</span>';
        }
        html += '</div>';
        return html;
      }

      function sbRenderSentenceBuild(node, nodeId, top) {
        var th = sbTheme();
        var targets = node.targetSentences;
        var errors = sbState.buildErrors;
        var allTokens = node.tokens.slice();

        return (
          top +
          '<div id="sb-build-wrap" style="background:var(--surface);border:1px solid var(--border);border-top:3px solid ' +
          th.color +
          ';overflow:hidden">' +
          // Header
          '<div style="padding:14px 22px;background:' +
          th.colorDim +
          ';border-bottom:1px solid ' +
          th.colorMid +
          ';display:flex;align-items:center;gap:8px">' +
          '<div style="width:3px;height:28px;background:' +
          th.color +
          '"></div>' +
          '<div style="flex:1">' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
          th.color +
          '">Produção Guiada</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:11px;color:var(--ink4)">Monte a frase. Errou? Recebe uma dica nova.</div>' +
          '</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--ink4)">Erros: ' +
          errors +
          '</div>' +
          '</div>' +
          '<div style="padding:20px 24px">' +
          // Dicas progressivas
          sbBuildHintsHtml(errors, node) +
          // Área de montagem
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">Sua frase</div>' +
          '<div id="sb-built" style="min-height:52px;border:2px dashed ' +
          th.colorMid +
          ';padding:12px 14px;margin-bottom:18px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:' +
          th.colorDim +
          ';cursor:pointer" onclick="sbBuildAreaClick(event)">' +
          (sbBuildSelected.length
            ? sbBuildSelected
                .map(function (t, i) {
                  return '<span data-token-built="' + i + '" style="background:' + th.color + ";color:#fff;padding:5px 11px;cursor:pointer;font-size:13px;font-family:'Barlow',sans-serif;border-radius:2px\" onmouseover=\"this.style.opacity='0.7'\" onmouseout=\"this.style.opacity='1'\">" + t + '</span>';
                })
                .join('')
            : '<span style="font-size:12px;color:var(--ink4);font-family:\'Barlow Condensed\',sans-serif;letter-spacing:1px">Clique nos tokens abaixo para montar...</span>') +
          '</div>' +
          // Banco de tokens
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Tokens disponíveis</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px">' +
          allTokens
            .map(function (t, i) {
              var used = sbBuildSelected.indexOf(t) >= 0;
              return (
                '<button data-token="' +
                i +
                '" onclick="sbAddToken(\'' +
                t.replace(/'/g, "\\'") +
                '\')" ' +
                'style="background:' +
                (used ? 'var(--bg2)' : 'var(--surface2)') +
                ';border:1px solid ' +
                (used ? 'var(--border)' : th.colorMid) +
                ';padding:7px 13px;cursor:' +
                (used ? 'default' : 'pointer') +
                ";font-size:13px;font-family:'Barlow',sans-serif;color:" +
                (used ? 'var(--ink4)' : th.color) +
                ';opacity:' +
                (used ? 0.3 : 1) +
                ';transition:all 0.15s" ' +
                (used ? '' : 'onmouseover="this.style.background=\'' + th.colorDim + '\'" onmouseout="this.style.background=\'var(--surface2)\'"') +
                '>' +
                t +
                '</button>'
              );
            })
            .join('') +
          '</div>' +
          '<div style="display:flex;gap:10px;justify-content:flex-end">' +
          '<button onclick="sbBuildClear()" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 18px;cursor:pointer;font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase">Limpar</button>' +
          sbBtn('Confirmar', "sbBuildConfirm('" + nodeId + "')") +
          '</div></div></div>'
        );
      }
      function sbAddToken(t) {
        sbBuildSelected.push(t);
        renderStoryBuilder();
      }
      function sbBuildClear() {
        sbBuildSelected = [];
        renderStoryBuilder();
      }
      function sbBuildAreaClick(e) {
        var el = e.target.closest('[data-token-built]');
        if (!el) return;
        sbBuildSelected.splice(parseInt(el.getAttribute('data-token-built')), 1);
        renderStoryBuilder();
      }
      function sbBuildConfirm(nodeId) {
        var node = sbGetNodeById(nodeId);
        var assembled = sbBuildSelected.join(' ');
        var isCorrect = node.targetSentences.some(function (s) {
          return assembled.trim() === s.text;
        });
        var isWrong = assembled.trim() === node.wrongSentence.text;
        if (isCorrect) {
          sbBuildSelected = [];
          sbState.buildErrors = 0;
          var cont = document.getElementById('sb-build-wrap');
          if (cont) {
            cont.innerHTML += sbFeedback('Inglês em Ação', node.feedback) + '<div style="margin-top:16px;display:flex;justify-content:flex-end">' + sbBtn('Continuar &#8594;', "sbGo('" + node.next_correct + "')") + '</div>';
          }
          return;
        }
        if (isWrong) {
          sbBuildSelected = [];
          var deathNodeId = nodeId + '_death';
          var c = sbCurrentCase();
          c.nodes[deathNodeId] = {
            phase: sbGetNodeById(nodeId).phase,
            type: 'ending',
            endingKind: 'death',
            voice: 'narrator',
            audioFile: null,
            image: null,
            imageIcon: '🩸',
            textEN: node.wrongSentence.deathEN,
            textPT: node.wrongSentence.deathText,
            feedback: sbGetNodeById(nodeId).feedback,
          };
          sbGo(deathNodeId);
          return;
        }
        sbState.buildErrors++;
        sbBuildSelected = [];
        renderStoryBuilder();
        // shake visual no container
        var wrap = document.getElementById('sb-build-wrap');
        if (wrap) {
          wrap.classList.remove('sb-shake');
          void wrap.offsetWidth; // reflow para reiniciar animação
          wrap.classList.add('sb-shake');
          setTimeout(function () {
            wrap.classList.remove('sb-shake');
          }, 400);
        }
      }

      // ════════════════════════════════════════
      // ORDEM DE MEMÓRIA (memory_order)
      // ════════════════════════════════════════
      var sbMemoryOrder = [];

      function sbRenderMemoryOrder(node, nodeId, top) {
        var th = sbTheme();
        if (!sbMemoryOrder.length) {
          sbMemoryOrder = node.cards.map(function (c, i) {
            return i;
          });
          for (var i = sbMemoryOrder.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = sbMemoryOrder[i];
            sbMemoryOrder[i] = sbMemoryOrder[j];
            sbMemoryOrder[j] = tmp;
          }
        }
        var errors = sbState.memoryErrors;
        var locked = sbState.memoryLocked;

        return (
          top +
          '<div style="background:var(--surface);border:1px solid var(--border);border-top:3px solid ' +
          th.color +
          ';overflow:hidden">' +
          '<div style="padding:14px 22px;background:' +
          th.colorDim +
          ';border-bottom:1px solid ' +
          th.colorMid +
          ';display:flex;align-items:center;gap:8px">' +
          '<div style="width:3px;height:24px;background:' +
          th.color +
          '"></div>' +
          '<div>' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
          th.color +
          '">Memória Sequencial</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:11px;color:var(--ink4)">Organize na ordem correta</div>' +
          '</div>' +
          '</div>' +
          '<div style="padding:22px 24px">' +
          (errors >= 2 ? '<div style="padding:10px 14px;background:var(--gold-dim);border-left:3px solid var(--gold);font-size:13px;color:var(--ink2);margin-bottom:16px;line-height:1.6">💡 ' + locked.length + ' card(s) travado(s) na posição correta.</div>' : '') +
          '<div id="sb-mem-cards" style="display:flex;flex-direction:column;gap:8px;margin-bottom:20px">' +
          sbMemoryOrder
            .map(function (cardIdx, pos) {
              var card = node.cards[cardIdx];
              var isLocked = locked.indexOf(cardIdx) >= 0;
              return (
                '<div style="display:flex;align-items:center;gap:12px;background:' +
                (isLocked ? th.colorDim : 'var(--bg2)') +
                ';border:1px solid ' +
                (isLocked ? th.color : 'var(--border)') +
                ';border-left:3px solid ' +
                (isLocked ? th.color : 'var(--border)') +
                ';padding:12px 14px;transition:border-color 0.2s">' +
                '<span style="font-size:28px;min-width:36px;text-align:center">' +
                card.icon +
                '</span>' +
                '<span style="font-family:\'Barlow\',sans-serif;font-size:14px;color:var(--ink2);flex:1;line-height:1.4">' +
                card.label +
                '</span>' +
                (card.decoy ? '<span style="font-size:9px;color:var(--ink4);font-family:\'Barlow Condensed\',sans-serif;letter-spacing:1px;text-transform:uppercase;border:1px solid var(--border);padding:2px 6px">DECOY</span>' : '') +
                (isLocked
                  ? '<span style="font-size:14px;color:' + th.color + '">🔒</span>'
                  : '<div style="display:flex;flex-direction:column;gap:4px">' +
                    (pos > 0 ? '<button onclick="sbMemMove(' + pos + ",-1,'" + nodeId + '\')" style="background:transparent;border:1px solid var(--border);padding:3px 10px;cursor:pointer;font-size:11px;color:var(--ink3);line-height:1" onmouseover="this.style.borderColor=\'' + th.color + '\'" onmouseout="this.style.borderColor=\'var(--border)\'">▲</button>' : '') +
                    (pos < sbMemoryOrder.length - 1 ? '<button onclick="sbMemMove(' + pos + ",1,'" + nodeId + '\')" style="background:transparent;border:1px solid var(--border);padding:3px 10px;cursor:pointer;font-size:11px;color:var(--ink3);line-height:1" onmouseover="this.style.borderColor=\'' + th.color + '\'" onmouseout="this.style.borderColor=\'var(--border)\'">▼</button>' : '') +
                    '</div>') +
                '</div>'
              );
            })
            .join('') +
          '</div>' +
          '<div style="display:flex;justify-content:flex-end">' +
          sbBtn('Confirmar ordem', "sbMemConfirm('" + nodeId + "')") +
          '</div>' +
          '</div></div>'
        );
      }

      function sbMemMove(pos, dir, nodeId) {
        var newPos = pos + dir;
        if (newPos < 0 || newPos >= sbMemoryOrder.length) return;
        var tmp = sbMemoryOrder[pos];
        sbMemoryOrder[pos] = sbMemoryOrder[newPos];
        sbMemoryOrder[newPos] = tmp;
        renderStoryBuilder();
      }
      function sbMemConfirm(nodeId) {
        var node = sbGetNodeById(nodeId);
        var correctSeq = node.cards
          .filter(function (c) {
            return !c.decoy;
          })
          .sort(function (a, b) {
            return a.correct_pos - b.correct_pos;
          })
          .map(function (c) {
            return node.cards.indexOf(c);
          });
        var currentNonDecoy = sbMemoryOrder.filter(function (idx) {
          return !node.cards[idx].decoy;
        });
        var correct = correctNonDecoy(currentNonDecoy, correctSeq);
        if (correct) {
          sbMemoryOrder = [];
          sbState.memoryErrors = 0;
          sbState.memoryLocked = [];
          var tierNext = sbState.branch === 'A' ? (sbState.memoryErrors === 0 ? node.next_opt1 : node.next_opt2) : node.next_single;
          sbGo(tierNext || node.next_opt1 || node.next_single);
          return;
        }
        sbState.memoryErrors++;
        var newHintCount = Math.floor(sbState.memoryErrors / 2);
        while (sbState.memoryLocked.length < newHintCount && sbState.memoryLocked.length < correctSeq.length) {
          var nextLock = correctSeq[sbState.memoryLocked.length];
          sbState.memoryLocked.push(nextLock);
          var correctP = node.cards[nextLock].correct_pos;
          var currentP = sbMemoryOrder.indexOf(nextLock);
          if (currentP !== correctP) {
            sbMemoryOrder.splice(currentP, 1);
            sbMemoryOrder.splice(correctP, 0, nextLock);
          }
        }
        renderStoryBuilder();
      }
      function correctNonDecoy(current, expected) {
        if (current.length !== expected.length) return false;
        for (var i = 0; i < current.length; i++) if (current[i] !== expected[i]) return false;
        return true;
      }

      // ════════════════════════════════════════
      // LACUNA COM ESCOLHA (blank_choice)
      // ════════════════════════════════════════
      var sbBlankPicks = {};

      function sbRenderBlankChoice(node, nodeId, top) {
        var th = sbTheme();
        var errors = sbState.blankErrors;
        var showHint = errors >= node.errors_before_hint;

        return (
          top +
          '<div style="background:var(--surface);border:1px solid var(--border);border-top:3px solid ' +
          th.color +
          ';overflow:hidden">' +
          '<div style="padding:14px 22px;background:' +
          th.colorDim +
          ';border-bottom:1px solid ' +
          th.colorMid +
          ';display:flex;align-items:center;gap:8px">' +
          '<div style="width:3px;height:24px;background:' +
          th.color +
          '"></div>' +
          '<div>' +
          "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:" +
          th.color +
          '">Preencha a Lacuna</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:11px;color:var(--ink4)">Escolha a opção mais natural</div>' +
          '</div>' +
          '</div>' +
          '<div style="padding:22px 24px">' +
          (showHint ? '<div style="padding:10px 14px;background:var(--gold-dim);border-left:3px solid var(--gold);font-size:13px;color:var(--ink2);margin-bottom:16px;line-height:1.6">💡 Dica: escolha comandos curtos e diretos — quanto menor a frase, mais autoridade.</div>' : '') +
          "<div style=\"font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;line-height:1.8;color:var(--ink);margin-bottom:20px;padding:16px;background:" +
          th.colorDim +
          ';border-left:3px solid ' +
          th.color +
          '">' +
          node.sentence +
          '</div>' +
          node.blanks
            .map(function (b, bi) {
              return (
                '<div style="margin-bottom:16px">' +
                "<div style=\"font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;color:" +
                th.color +
                ';text-transform:uppercase;margin-bottom:10px">Lacuna ' +
                (bi + 1) +
                '</div>' +
                '<div style="display:flex;flex-direction:column;gap:7px">' +
                b.options
                  .map(function (o, oi) {
                    var picked = sbBlankPicks['b' + bi] === oi;
                    var letter = ['A', 'B', 'C', 'D'][oi] || oi + 1;
                    return (
                      '<button onclick="sbBlankPick(' +
                      bi +
                      ',' +
                      oi +
                      ')" ' +
                      'style="text-align:left;background:' +
                      (picked ? th.colorDim : 'var(--surface2)') +
                      ';border:1px solid ' +
                      (picked ? th.color : 'var(--border)') +
                      ';border-left:3px solid ' +
                      (picked ? th.color : 'var(--border)') +
                      ";padding:11px 15px;cursor:pointer;font-family:'Barlow',sans-serif;font-size:14px;color:var(--ink2);display:flex;gap:12px;align-items:center;transition:all 0.15s\" " +
                      'onmouseover="this.style.borderLeftColor=\'' +
                      th.color +
                      '\'" ' +
                      'onmouseout="this.style.borderLeftColor=\'' +
                      (picked ? th.color : 'var(--border)') +
                      '\'">' +
                      "<span style=\"font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11px;color:" +
                      th.color +
                      ';min-width:16px">' +
                      letter +
                      '</span>' +
                      '<span>' +
                      o +
                      '</span>' +
                      (picked ? '<span style="margin-left:auto;font-size:12px;color:' + th.color + '">✓</span>' : '') +
                      '</button>'
                    );
                  })
                  .join('') +
                '</div></div>'
              );
            })
            .join('') +
          '<div style="display:flex;justify-content:flex-end;margin-top:8px">' +
          sbBtn('Confirmar', "sbBlankConfirm('" + nodeId + "')") +
          '</div>' +
          '</div></div>'
        );
      }

      function sbBlankPick(blankIdx, optIdx) {
        sbBlankPicks['b' + blankIdx] = optIdx;
        renderStoryBuilder();
      }
      function sbBlankConfirm(nodeId) {
        var node = sbGetNodeById(nodeId);
        var allCorrect = node.blanks.every(function (b, bi) {
          return sbBlankPicks['b' + bi] === b.correct;
        });
        if (allCorrect) {
          sbBlankPicks = {};
          sbState.blankErrors = 0;
          var cont = document.querySelector('#cig-content > div');
          if (cont) {
            cont.innerHTML += sbFeedback('Inglês em Ação', node.feedback) + '<div style="margin-top:16px;display:flex;justify-content:flex-end">' + sbBtn('Continuar &#8594;', "sbGo('" + node.next + "')") + '</div>';
          }
          return;
        }
        sbBlankPicks = {};
        sbState.blankErrors++;
        renderStoryBuilder();
      }

      // ════════════════════════════════════════
      // ESCOLHA CRONOMETRADA (timed_choice)
      // ════════════════════════════════════════
      function sbRenderTimedChoice(node, nodeId, top) {
        var th = sbTheme();
        var secs = node.seconds || 8;
        return (
          top +
          '<div id="sb-timed-wrap" style="background:var(--surface);border:1px solid var(--border);border-top:3px solid #b91c1c;overflow:hidden">' +
          // Header urgência
          '<div style="background:linear-gradient(135deg,#7f1d1d 0%,#b91c1c 100%);padding:16px 22px;display:flex;align-items:center;justify-content:space-between">' +
          '<div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.6);margin-bottom:4px">Decisão Rápida</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:13px;font-weight:600;color:#fff">Escolha antes que o tempo acabe</div>' +
          '</div>' +
          '<div style="text-align:center">' +
          '<div id="sb-timer-display" style="font-family:\'Barlow Condensed\',sans-serif;font-size:42px;font-weight:900;color:#fff;line-height:1">' +
          secs +
          '</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.5)">segundos</div>' +
          '</div>' +
          '</div>' +
          // Barra de progresso
          '<div id="sb-timer-bar" style="height:4px;background:#b91c1c;width:100%;transition:width 1s linear;transform-origin:left"></div>' +
          // Escolhas
          '<div style="padding:18px 22px;display:flex;flex-direction:column;gap:8px">' +
          node.choices
            .map(function (c, ci) {
              var letter = ['A', 'B', 'C'][ci] || ci + 1;
              return (
                '<button onclick="sbTimedPick(\'' +
                c.next +
                "','" +
                nodeId +
                '\')" ' +
                'style="text-align:left;background:var(--surface2);border:1px solid var(--border);border-left:3px solid #b91c1c;padding:13px 16px;cursor:pointer;font-family:\'Barlow\',sans-serif;font-size:14px;color:var(--ink2);display:flex;gap:12px;align-items:flex-start;transition:background 0.15s" ' +
                'onmouseover="this.style.background=\'rgba(185,28,28,0.06)\'" ' +
                'onmouseout="this.style.background=\'var(--surface2)\'">' +
                '<span style="font-family:\'Barlow Condensed\',sans-serif;font-weight:800;font-size:11px;color:#b91c1c;min-width:16px;margin-top:2px">' +
                letter +
                '</span>' +
                '<span>' +
                c.label +
                '</span>' +
                '</button>'
              );
            })
            .join('') +
          '</div></div>'
        );
      }

      function sbTimedStart(nodeId) {
        var node = sbGetNodeById(nodeId);
        if (!node || node.type !== 'timed_choice') return;
        var secs = node.seconds || 8;
        var remaining = secs;
        if (sbState.timer) clearInterval(sbState.timer);
        sbState.timer = setInterval(function () {
          remaining--;
          var el = document.getElementById('sb-timer-display');
          if (el) el.textContent = remaining;
          var bar = document.getElementById('sb-timer-bar');
          if (bar) bar.style.width = Math.max(0, (remaining / secs) * 100) + '%';
          if (remaining <= 3 && el) el.style.animation = 'sb-pulse 0.5s ease infinite alternate';
          if (remaining <= 0) {
            clearInterval(sbState.timer);
            sbState.timer = null;
            var m = sbExitMsg();
            var c = sbCurrentCase();
            var tmpId = 'sb_timeout_exit';
            c.nodes[tmpId] = { phase: node.phase || 7, type: 'ending', endingKind: 'door', voice: 'narrator', audioFile: null, image: null, imageIcon: '⏱️', textEN: m.en, textPT: m.pt, feedback: '"Time is up" e "time ran out" são as duas formas mais naturais de dizer que o tempo acabou em inglês. "I ran out of time" (eu fiquei sem tempo) coloca a responsabilidade no sujeito — mais honesto e mais coloquial do que a forma passiva.' };
            sbGo(tmpId);
          }
        }, 1000);
      }
      function sbTimedPick(nextId, nodeId) {
        if (sbState.timer) {
          clearInterval(sbState.timer);
          sbState.timer = null;
        }
        sbGo(nextId);
      }
      // ════════════════════════════════════════
      // ════════════════════════════════════════
      // HOOK: pós-render — timer + digitação + branch badge
      // ════════════════════════════════════════
      var _origRenderSB = renderStoryBuilder;
      renderStoryBuilder = function () {
        _origRenderSB();
        var node = sbCurrentNode();
        if (!node) return;

        // 7. Badge de branch — fase 3 em diante
        sbUpdateBranchBadge();

        // Timer para timed_choice
        if (node.type === 'timed_choice') {
          sbTimedStart(sbState.node);
        }

        // 8. Efeito de digitação na fase 1 (narrative_pt)
        if (node.type === 'narrative_pt' && node.phase === 1) {
          var el = document.getElementById('sb-typing-target');
          if (el) sbTypeText(el, node.textPT, 32);
        }
      };

      // 7. Badge de branch
      function sbUpdateBranchBadge() {
        var badge = document.getElementById('sb-branch-badge');
        var branch = sbState.branch;
        var phase = sbState.node ? (sbCurrentNode() || {}).phase || 0 : 0;
        if (!badge || phase < 3 || !branch || sbState.view === 'menu') return;
        var th = sbTheme();
        var isA = branch === 'A';
        badge.style.display = 'inline-flex';
        badge.style.color = isA ? '#1d4ed8' : '#7c3aed';
        badge.style.borderColor = isA ? '#1d4ed8' : '#7c3aed';
        badge.style.background = isA ? 'rgba(29,78,216,0.08)' : 'rgba(124,58,237,0.08)';
        badge.textContent = (isA ? '🔵 Ramo A' : '🟣 Ramo B') + ' — Fase ' + phase;
      }

      // 8. Digitação caractere a caractere
      function sbTypeText(el, text, delay) {
        el.innerHTML = '';
        var i = 0;
        var cursor = '<span class="sb-typing-cursor"></span>';
        function next() {
          if (i >= text.length) {
            el.innerHTML = text;
            return;
          }
          el.innerHTML = text.slice(0, i + 1).replace(/\n/g, '<br>') + cursor;
          i++;
          setTimeout(next, delay || 32);
        }
        next();
      }

      // ── CI Game 2: Missing Meaning ──
      // MISSING MEANING — FULL SYSTEM
      // ═══════════════════════════════════

      // ── Helpers ──────────────────────────────────────────────────────

      function mmGetSeasonItems(seasonId) {
        return MM_ITEM_BANK.filter((it) => it.season === seasonId);
      }

      function mmGetLevelItems(seasonId, level) {
        return MM_ITEM_BANK.filter((it) => it.season === seasonId && it.level === level);
      }

      function mmGetSessionItems(seasonId, level) {
        // Primary: items at current level; pad with nearby levels if < 5
        let items = mmGetLevelItems(seasonId, level);
        if (items.length < 5) {
          const extra = MM_ITEM_BANK.filter((it) => it.season === seasonId && it.level !== level);
          items = [...items, ...extra].slice(0, 5);
        }
        // Prioritise items the player struggles with (wrong > correct in mastery)
        items.sort((a, b) => {
          const ma = mmData.mastery[a.id] || { correct: 0, wrong: 0 };
          const mb = mmData.mastery[b.id] || { correct: 0, wrong: 0 };
          const scoreA = ma.wrong - ma.correct;
          const scoreB = mb.wrong - mb.correct;
          return scoreB - scoreA;
        });
        return items.slice(0, 5);
      }

      function mmMasteryPct(wordId) {
        const m = mmData.mastery[wordId] || { correct: 0, wrong: 0 };
        const total = m.correct + m.wrong;
        if (!total) return 0;
        return Math.round((m.correct / total) * 100);
      }

      function mmConsecutiveWrong(wordId) {
        const m = mmData.mastery[wordId];
        if (!m || !m.lastAnswers) return 0;
        let count = 0;
        for (let i = m.lastAnswers.length - 1; i >= 0; i--) {
          if (m.lastAnswers[i] === 'wrong') count++;
          else break;
        }
        return count;
      }

      function mmGetCurrentSeason() {
        return MM_SEASONS.find((s) => s.id === mmData.currentSeason) || MM_SEASONS[0];
      }

      function mmSessionCorrectCount() {
        const items = ciGameState.mmSessionItems;
        return items.filter((it, i) => {
          const ans = ciGameState.mmSessionAnswers[i];
          if (ans === undefined) return false;
          const shuffled = ciGameState.mmSessionShuffled[i];
          const chosenOption = shuffled[ans];
          return chosenOption === it.options[it.correctIdx];
        }).length;
      }

      function mmAllAnswered() {
        return ciGameState.mmSessionItems.every((_, i) => ciGameState.mmSessionAnswers[i] !== undefined);
      }

      // ── Entry point ──────────────────────────────────────────────────

      function renderCIMissingMeaning() {
        if (ciGameState.mmView === 'session') {
          renderMMSession();
          return;
        }
        if (ciGameState.mmView === 'calibration') {
          renderMMCalibration();
          return;
        }
        if (ciGameState.mmView === 'levelComplete') {
          renderMMLevelComplete();
          return;
        }
        if (ciGameState.mmView === 'seasonComplete') {
          renderMMSeasonComplete();
          return;
        }
        if (ciGameState.mmView === 'expansion') {
          renderMMExpansion();
          return;
        }
        renderMMHome();
      }

      // ── HOME ─────────────────────────────────────────────────────────

      function renderMMHome() {
        const container = document.getElementById('cig-content');
        const season = mmGetCurrentSeason();
        const level = mmData.currentLevel;
        const totalAnswered = mmData.totalAnswered || 0;
        const pct = totalAnswered ? Math.round(((mmData.totalCorrect || 0) / totalAnswered) * 100) : 0;

        // Season cards
        const seasonCardsHtml = MM_SEASONS.map((s, si) => {
          const sp = mmData.seasonProgress[s.id] || {};
          const isActive = s.id === mmData.currentSeason;
          const levelsCompleted = sp.levelsCompleted || 0;
          const isLocked = si > 0 && !(mmData.seasonProgress[MM_SEASONS[si - 1].id] || {}).completed;
          return `
                  <div onclick="${isLocked ? '' : `mmSelectSeason('${s.id}')`}"
                    style="background:var(--surface);border:1px solid ${isActive ? s.color : 'var(--border)'};padding:16px 18px;cursor:${isLocked ? 'default' : 'pointer'};transition:all 0.18s;opacity:${isLocked ? '0.4' : '1'};position:relative;overflow:hidden"
                    onmouseover="${isLocked ? '' : `this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 14px rgba(0,0,0,0.1)'`}"
                    onmouseout="this.style.transform='';this.style.boxShadow=''">
                    <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
                      <span style="font-size:22px">${s.emoji}</span>
                      <div>
                        <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:1px;color:${isActive ? s.color : 'var(--ink)'}">${s.name}</div>
                        <div style="font-size:10px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">${isLocked ? '🔒 BLOQUEADO' : isActive ? `Nível ${level} de ${s.levels}` : `${levelsCompleted}/${s.levels} níveis`}</div>
                      </div>
                      ${isActive ? `<span style="margin-left:auto;font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:800;background:${s.color};color:#fff;padding:2px 8px;letter-spacing:1px">ATUAL</span>` : ''}
                    </div>
                    <div style="height:3px;background:var(--border);border-radius:2px;overflow:hidden">
                      <div style="height:100%;background:${s.color};width:${Math.round((levelsCompleted / s.levels) * 100)}%;transition:width 0.5s ease"></div>
                    </div>
                  </div>`;
        }).join('');

        // Last session words (discovered)
        const discovered = Object.entries(mmData.discovered || {});
        const discoveredHtml = discovered.length
          ? `
                <div style="margin-bottom:20px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">Últimas palavras encontradas</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px">
                    ${discovered
                      .slice(-6)
                      .map(
                        ([w, count]) => `
                      <div style="background:rgba(45,106,79,0.07);border:1px solid rgba(45,106,79,0.25);padding:5px 12px">
                        <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:14px;font-style:italic;color:#2d6a4f">${w}</div>
                        <div style="font-size:9px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">${count}x · domínio: ${mmMasteryPct(w)}%</div>
                      </div>`
                      )
                      .join('')}
                  </div>
                </div>`
          : '';

        container.innerHTML = `
                <div>
                  <!-- Header stats -->
                  <div style="background:${season.color};padding:20px 24px;margin-bottom:20px">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
                      <div>
                        <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.65);margin-bottom:4px">🔍 Missing Meaning</div>
                        <div style="font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:900;color:#fff;letter-spacing:1px">${season.emoji} ${season.name}</div>
                        <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;color:rgba(255,255,255,0.7);margin-top:2px">Nível ${level} · ${totalAnswered} frases vistas · ${pct}% de acerto</div>
                      </div>
                      <button onclick="mmStartSession()"
                        style="background:#fff;color:${season.color};border:none;padding:14px 28px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:800;letter-spacing:2px;cursor:pointer;transition:all 0.15s;white-space:nowrap"
                        onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
                        ▶ Continuar — Nível ${level}
                      </button>
                    </div>
                  </div>

                  <!-- Info box -->
                  <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid ${season.color};padding:12px 18px;margin-bottom:20px;font-size:13px;color:var(--ink3);line-height:1.7">
                    Cada sessão tem 5 frases. Você avança de nível completando todas com compreensão. O sistema se adapta — palavras difíceis voltam com mais frequência.
                  </div>

                  ${discoveredHtml}

                  <!-- Season selector -->
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Temporadas</div>
                  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;margin-bottom:24px">
                    ${seasonCardsHtml}
                  </div>
                </div>`;
      }

      function mmSelectSeason(seasonId) {
        mmData.currentSeason = seasonId;
        mmData.currentLevel = (mmData.seasonProgress[seasonId] || {}).currentLevel || 1;
        mmSaveData(mmData);
        renderMMHome();
      }

      function mmStartSession() {
        const season = mmData.currentSeason;
        const level = mmData.currentLevel;
        const items = mmGetSessionItems(season, level);
        ciGameState.mmSessionItems = items;
        ciGameState.mmSessionIdx = 0;
        ciGameState.mmSessionAnswers = {};
        ciGameState.mmSessionShuffled = {};
        ciGameState.mmConfidence = {};
        ciGameState.mmConfidenceAsked = {};
        ciGameState.mmCalibrationShown = {};
        ciGameState.mmPendingExpansion = null;
        // Pre-shuffle all options
        items.forEach((it, i) => {
          ciGameState.mmSessionShuffled[i] = shuffleArr([...it.options]);
        });
        ciGameState.mmView = 'session';
        renderMMSession();
      }

      // ── SESSION ──────────────────────────────────────────────────────

      function renderMMSession() {
        // If expansion is pending, show it
        if (ciGameState.mmPendingExpansion) {
          ciGameState.mmView = 'expansion';
          renderMMExpansion();
          return;
        }

        const container = document.getElementById('cig-content');
        const items = ciGameState.mmSessionItems;
        const idx = ciGameState.mmSessionIdx;
        const season = mmGetCurrentSeason();

        if (idx >= items.length) {
          renderMMSessionEnd();
          return;
        }

        const item = items[idx];
        const answered = ciGameState.mmSessionAnswers[idx];
        const shuffled = ciGameState.mmSessionShuffled[idx];
        const correctOption = item.options[item.correctIdx];
        const confidenceAsked = ciGameState.mmConfidenceAsked[idx];
        const confidenceChosen = ciGameState.mmConfidence[idx];

        // Mastery info for this word
        const mastery = mmData.mastery[item.id] || { correct: 0, wrong: 0 };
        const mastPct = mmMasteryPct(item.id);
        const discCount = mmData.discovered[item.word] || 0;
        const isNewWord = discCount <= 1;

        // Highlight target word in sentence
        const safeWord = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const highlighted = item.sentence.replace(new RegExp(`(${safeWord})`, 'gi'), `<strong style="color:${season.color};border-bottom:3px solid ${season.color}55;padding:0 2px">$1</strong>`);

        // Progress pips
        const pips = items
          .map((_, i) => {
            let bg = 'var(--border)';
            if (i < idx) {
              const a = ciGameState.mmSessionAnswers[i];
              const sh = ciGameState.mmSessionShuffled[i];
              bg = a !== undefined && sh && sh[a] === items[i].options[items[i].correctIdx] ? '#2d6a4f' : 'var(--red)';
            } else if (i === idx) bg = season.color;
            return `<div style="flex:1;height:4px;border-radius:2px;background:${bg};transition:background 0.3s"></div>`;
          })
          .join('');

        // Answer options
        const optHtml = shuffled
          .map((opt, oi) => {
            let style = `width:100%;text-align:left;padding:12px 16px;font-size:14px;font-family:'Barlow',sans-serif;border:1px solid var(--border);background:var(--surface);color:var(--ink);cursor:pointer;transition:all 0.15s;margin-bottom:8px;display:block;`;
            if (answered !== undefined) {
              if (opt === correctOption) style += `background:rgba(45,106,79,0.1);border-color:#2d6a4f;color:#2d6a4f;font-weight:600;cursor:default;`;
              else if (oi === answered) style += `background:rgba(139,26,26,0.07);border-color:var(--red);color:var(--red);text-decoration:line-through;cursor:default;`;
              else style += `opacity:0.35;cursor:default;`;
            }
            const letter = ['A', 'B', 'C', 'D'][oi];
            const marker = answered !== undefined ? (opt === correctOption ? '✅' : oi === answered ? '❌' : `<span style="opacity:0.3">${letter}</span>`) : `<span style="font-family:'Barlow Condensed',sans-serif;font-weight:700;color:var(--ink4)">${letter}</span>`;
            return `<button style="${style}" onclick="selectCIMM(${oi})">${marker} &nbsp;${opt}</button>`;
          })
          .join('');

        // Feedback block (shown after answering)
        const isCorrect = answered !== undefined && shuffled[answered] === correctOption;
        const feedbackHtml =
          answered !== undefined
            ? `
                <div style="margin-top:4px;padding:16px 18px;background:${isCorrect ? 'rgba(45,106,79,0.06)' : 'rgba(139,26,26,0.05)'};border-left:3px solid ${isCorrect ? '#2d6a4f' : 'var(--red)'}">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;color:${isCorrect ? '#2d6a4f' : 'var(--red2)'};letter-spacing:1px;margin-bottom:8px">
                    ${isCorrect ? '✓ Correto!' : `✗ A resposta era: "${correctOption}"`}
                  </div>
                  <div style="font-size:13px;color:var(--ink2);line-height:1.8;margin-bottom:10px">${item.hint}</div>
                  <div style="background:var(--bg2);border-left:2px solid ${season.color}55;padding:10px 14px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink4);margin-bottom:5px">Novo exemplo</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);font-style:italic">${item.newExample}</div>
                    <div style="font-size:12px;color:var(--ink4);margin-top:3px">${item.newExamplePT}</div>
                  </div>
                </div>`
            : '';

        // Confidence prompt (shown after answering, before "next")
        const confidenceHtml =
          answered !== undefined && !confidenceAsked
            ? `
                <div style="margin-top:12px;background:var(--bg2);border:1px solid var(--border);padding:14px 18px">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Quão confiante você estava?</div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    ${['Chutei', 'Mais ou menos', 'Tenho certeza']
                      .map(
                        (label, ci) =>
                          `<button onclick="mmSetConfidence(${idx},${ci})"
                        style="padding:8px 16px;background:var(--surface);border:1px solid var(--border);color:var(--ink3);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer;transition:all 0.15s"
                        onmouseover="this.style.borderColor='${season.color}';this.style.color='${season.color}'"
                        onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--ink3)'">${label}</button>`
                      )
                      .join('')}
                  </div>
                </div>`
            : '';

        // Confidence chosen badge
        const confidenceBadge =
          confidenceChosen !== undefined
            ? `
                <div style="margin-top:8px;font-size:11px;color:var(--ink4);font-style:italic">
                  Confiança registrada: <strong>${['Chutei', 'Mais ou menos', 'Tenho certeza'][confidenceChosen]}</strong>
                </div>`
            : '';

        // Discovery notification
        const discoveryHtml = isNewWord
          ? `
                <div style="margin-bottom:14px;background:rgba(45,106,79,0.07);border:1px solid rgba(45,106,79,0.2);border-left:3px solid #2d6a4f;padding:10px 16px;display:flex;align-items:center;gap:10px">
                  <span style="font-size:18px">🔍</span>
                  <div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#2d6a4f">Nova palavra descoberta</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink);font-style:italic">${item.word}</div>
                  </div>
                </div>`
          : discCount > 1
            ? `
                <div style="margin-bottom:14px;font-size:11px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px">
                  "${item.word}" — ${discCount}ª vez · domínio atual: ${mastPct}%
                </div>`
            : '';

        // Next button condition — need confidence if answered but not yet asked
        const canAdvance = answered !== undefined && (confidenceAsked || confidenceChosen !== undefined);
        const isLastItem = idx === items.length - 1;

        container.innerHTML = `
                <div>
                  <!-- Back + header -->
                  <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap">
                    <button class="btn-scene-nav" onclick="ciGameState.mmView='home';renderCIMissingMeaning()">← Menu</button>
                    <div style="flex:1">
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${season.color}">${season.emoji} ${season.name} — Nível ${mmData.currentLevel}</div>
                    </div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:var(--ink4)">${idx + 1} / ${items.length}</div>
                  </div>

                  <!-- Progress pips -->
                  <div style="display:flex;gap:4px;margin-bottom:20px">${pips}</div>

                  <!-- Discovery notification -->
                  ${discoveryHtml}

                  <!-- Sentence card -->
                  <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden;margin-bottom:16px">
                    <!-- Image placeholder area -->
                    <div style="background:linear-gradient(135deg,${season.color}18,${season.color}06);border-bottom:1px solid var(--border);padding:20px 24px;display:flex;align-items:center;gap:16px;min-height:90px">
                      <span style="font-size:40px;opacity:0.65">${season.emoji}</span>
                      <div style="font-size:12px;font-style:italic;color:var(--ink3);line-height:1.7;flex:1">${item.image_desc}</div>
                    </div>
                    <!-- Sentence -->
                    <div style="padding:22px 24px;border-bottom:1px solid var(--border)">
                      <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:24px;color:var(--ink);line-height:1.7;margin-bottom:14px">${highlighted}</div>
                      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                        <span style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink3)">O que significa:</span>
                        <span style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:17px;font-weight:700;color:${season.color};background:${season.color}12;border:1px solid ${season.color}44;padding:3px 12px;font-style:italic">${item.word}</span>
                        <button onclick="AudioEngine.speak('${item.sentence.replace(/'/g, "\\'")}',()=>{})"
                          style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:5px 12px;font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer">▶ Ouvir</button>
                      </div>
                    </div>
                  </div>

                  <!-- Options -->
                  <div style="margin-bottom:4px">${optHtml}</div>
                  ${feedbackHtml}
                  ${confidenceHtml}
                  ${confidenceBadge}

                  <!-- Next button -->
                  <div style="display:flex;justify-content:flex-end;margin-top:16px">
                    <button onclick="mmAdvanceSession()"
                      style="background:${season.color};border:none;color:#fff;padding:11px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer;${canAdvance ? '' : 'opacity:0.35;cursor:not-allowed'}"
                      ${canAdvance ? '' : 'disabled'}>
                      ${isLastItem ? 'Ver resultado →' : 'Próxima →'}
                    </button>
                  </div>
                </div>`;
      }

      function selectCIMM(optionIdx) {
        const idx = ciGameState.mmSessionIdx;
        if (ciGameState.mmSessionAnswers[idx] !== undefined) return;

        ciGameState.mmSessionAnswers[idx] = optionIdx;
        const item = ciGameState.mmSessionItems[idx];
        const shuffled = ciGameState.mmSessionShuffled[idx];
        const correctOption = item.options[item.correctIdx];
        const isCorrect = shuffled[optionIdx] === correctOption;

        // Update mastery
        if (!mmData.mastery[item.id]) mmData.mastery[item.id] = { correct: 0, wrong: 0, lastAnswers: [] };
        const m = mmData.mastery[item.id];
        if (isCorrect) m.correct++;
        else m.wrong++;
        if (!m.lastAnswers) m.lastAnswers = [];
        m.lastAnswers.push(isCorrect ? 'correct' : 'wrong');
        if (m.lastAnswers.length > 10) m.lastAnswers.shift();

        // Update discovered
        if (!mmData.discovered[item.word]) mmData.discovered[item.word] = 0;
        mmData.discovered[item.word]++;

        // Update totals
        mmData.totalAnswered = (mmData.totalAnswered || 0) + 1;
        if (isCorrect) mmData.totalCorrect = (mmData.totalCorrect || 0) + 1;
        mmSaveData(mmData);

        // Check if expansion needed (3 consecutive wrong)
        if (!isCorrect && mmConsecutiveWrong(item.id) >= 3) {
          ciGameState.mmPendingExpansion = item.word;
          ciGameState.mmExpansionStep = 0;
        }

        // Speak sentence
        AudioEngine.speak(item.sentence, () => {});
        renderMMSession();
      }

      function mmSetConfidence(idx, level) {
        ciGameState.mmConfidence[idx] = level;
        ciGameState.mmConfidenceAsked[idx] = true;
        // Feed confidence back into mastery weight
        const item = ciGameState.mmSessionItems[idx];
        if (mmData.mastery[item.id]) {
          mmData.mastery[item.id].lastConfidence = level;
          // If "Chutei" (0) even on correct, treat as weaker mastery
          if (level === 0) mmData.mastery[item.id].wrong = (mmData.mastery[item.id].wrong || 0) + 1;
          mmSaveData(mmData);
        }
        renderMMSession();
      }

      function mmAdvanceSession() {
        const idx = ciGameState.mmSessionIdx;
        const items = ciGameState.mmSessionItems;

        // If expansion pending, redirect
        if (ciGameState.mmPendingExpansion) {
          ciGameState.mmView = 'expansion';
          renderMMExpansion();
          return;
        }

        // Show calibration panel before advancing, if not shown yet for this item
        const item = items[idx];
        if (item && item.contexts && item.contexts.length && !ciGameState.mmCalibrationShown[idx]) {
          ciGameState.mmView = 'calibration';
          renderMMCalibration();
          return;
        }

        if (idx >= items.length - 1) {
          renderMMSessionEnd();
          return;
        }
        ciGameState.mmSessionIdx++;
        renderMMSession();
        scrollToCIContent && scrollToCIContent();
      }

      // ── CALIBRATION PANEL ────────────────────────────────────────────

      function renderMMCalibration() {
        const container = document.getElementById('cig-content');
        const idx = ciGameState.mmSessionIdx;
        const items = ciGameState.mmSessionItems;
        const item = items[idx];
        const season = mmGetCurrentSeason();
        const answered = ciGameState.mmSessionAnswers[idx];
        const shuffled = ciGameState.mmSessionShuffled[idx];
        const correctOption = item.options[item.correctIdx];
        const isCorrect = answered !== undefined && shuffled[answered] === correctOption;

        const REGISTER_LABELS = { casual: '💬 Conversa casual', formal: '📄 Contexto formal / escrito', emotional: '❤️ Situação emocional / de alto impacto' };

        const scenesHtml = (item.contexts || [])
          .map((ctx) => {
            let sceneHtml = ctx.scene;
            if (!isCorrect && ctx.key) {
              const safeKey = ctx.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
              const underlineColor = ctx.register === 'formal' ? 'var(--gold)' : 'var(--red)';
              sceneHtml = sceneHtml.replace(new RegExp(`(${safeKey})`), `<span style="border-bottom:2px solid ${underlineColor};font-weight:700">$1</span>`);
            }
            return `
                  <div style="background:var(--surface);border:1px solid var(--border);padding:14px 16px;margin-bottom:10px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${season.color};margin-bottom:6px">${REGISTER_LABELS[ctx.register] || ctx.register}</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink2);line-height:1.8;font-style:italic">${sceneHtml}</div>
                  </div>`;
          })
          .join('');

        container.innerHTML = `
                <div>
                  <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap">
                    <button class="btn-scene-nav" onclick="ciGameState.mmView='home';renderCIMissingMeaning()">← Menu</button>
                    <div style="flex:1">
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${season.color}">${season.emoji} ${season.name} — Nível ${mmData.currentLevel}</div>
                    </div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;color:var(--ink4)">${idx + 1} / ${items.length}</div>
                  </div>

                  <div style="background:var(--bg2);border:1px solid var(--border);border-left:3px solid ${season.color};padding:14px 18px;margin-bottom:18px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink);margin-bottom:4px">A palavra em 3 mundos diferentes</div>
                    <div style="font-size:13px;color:var(--ink3);line-height:1.7">
                      Veja "<span style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-style:italic;color:${season.color}">${item.word}</span>" em três situações reais.
                      ${isCorrect ? 'Leia cada uma com atenção.' : 'Como você errou essa, preste atenção nos trechos destacados — eles mostram a pista que indica o sentido.'}
                    </div>
                  </div>

                  ${scenesHtml}

                  <div style="display:flex;justify-content:flex-end;margin-top:6px">
                    <button onclick="mmCompleteCalibration()"
                      style="background:${season.color};border:none;color:#fff;padding:11px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">
                      Entendi os três contextos
                    </button>
                  </div>
                </div>`;
      }

      function mmCompleteCalibration() {
        const idx = ciGameState.mmSessionIdx;
        ciGameState.mmCalibrationShown[idx] = true;
        ciGameState.mmView = 'session';
        mmAdvanceSession();
      }

      // ── SESSION END ───────────────────────────────────────────────────

      function renderMMSessionEnd() {
        const container = document.getElementById('cig-content');
        const season = mmGetCurrentSeason();
        const items = ciGameState.mmSessionItems;
        const correctCount = mmSessionCorrectCount();
        const total = items.length;
        const pct = Math.round((correctCount / total) * 100);
        const dominated = pct >= 80;

        // Advance level if dominated
        if (dominated) {
          const sp = mmData.seasonProgress[mmData.currentSeason] || {};
          sp.currentLevel = mmData.currentLevel;
          sp.levelsCompleted = Math.max(sp.levelsCompleted || 0, mmData.currentLevel);
          const maxLevel = mmGetCurrentSeason().levels;
          if (mmData.currentLevel < maxLevel) {
            mmData.currentLevel++;
            sp.currentLevel = mmData.currentLevel;
          } else {
            sp.completed = true;
            mmData.seasonProgress[mmData.currentSeason] = sp;
            mmSaveData(mmData);
            ciGameState.mmView = 'seasonComplete';
            renderMMSeasonComplete();
            return;
          }
          mmData.seasonProgress[mmData.currentSeason] = sp;
          mmSaveData(mmData);
          ciGameState.mmView = 'levelComplete';
          renderMMLevelComplete();
          return;
        }

        mmSaveData(mmData);

        const msg = pct === 100 ? 'Perfeito. Cada frase compreendida naturalmente.' : pct >= 80 ? 'Boa sessão. O padrão está se tornando automático.' : pct >= 60 ? 'Bom esforço. Continue — a exposição faz o trabalho.' : 'Tudo bem. Frases novas ficam mais claras com o tempo.';

        const breakdownHtml = items
          .map((it, i) => {
            const a = ciGameState.mmSessionAnswers[i];
            const sh = ciGameState.mmSessionShuffled[i];
            const correct = it.options[it.correctIdx];
            const isOk = a !== undefined && sh && sh[a] === correct;
            return `
                  <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
                    <span style="font-size:14px">${isOk ? '✅' : '❌'}</span>
                    <div style="flex:1">
                      <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:14px;color:var(--ink);font-style:italic">${it.sentence}</div>
                      <div style="font-size:11px;color:var(--ink4);margin-top:2px">${it.word} = ${correct}</div>
                    </div>
                  </div>`;
          })
          .join('');

        container.innerHTML = `
                <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid ${season.color};padding:40px 32px">
                  <div style="text-align:center;margin-bottom:28px">
                    <div style="font-size:44px;margin-bottom:8px">${season.emoji}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:64px;font-weight:900;color:${season.color};line-height:1">${pct}%</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:10px">${correctCount}/${total} corretas</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:380px;margin:0 auto 20px;line-height:1.7">${msg}</div>
                    ${!dominated ? `<div style="font-size:12px;color:var(--ink4);margin-bottom:20px">Você precisa de ≥80% para avançar ao nível ${mmData.currentLevel + 1}. Continue praticando este nível.</div>` : ''}
                  </div>
                  <!-- Breakdown -->
                  <div style="margin-bottom:24px">${breakdownHtml}</div>
                  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                    <button class="btn-scene-nav" onclick="ciGameState.mmView='home';renderCIMissingMeaning()">← Menu</button>
                    <button class="btn-check" style="background:${season.color};border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                      onclick="mmStartSession()">Praticar novamente</button>
                  </div>
                </div>`;
      }

      // ── LEVEL COMPLETE ────────────────────────────────────────────────

      function renderMMLevelComplete() {
        const container = document.getElementById('cig-content');
        const season = mmGetCurrentSeason();
        const newLevel = mmData.currentLevel;
        container.innerHTML = `
                <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid ${season.color};padding:48px 32px;text-align:center">
                  <div style="font-size:52px;margin-bottom:12px">🏆</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:900;color:${season.color};letter-spacing:2px;text-transform:uppercase;margin-bottom:6px">Nível ${newLevel - 1} Completo!</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;color:var(--ink4);text-transform:uppercase;margin-bottom:20px">Desbloqueado: Nível ${newLevel}</div>
                  <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:380px;margin:0 auto 28px;line-height:1.7">
                    Sua compreensão está crescendo. O próximo nível traz frases mais ricas e contextos mais complexos.
                  </div>
                  <!-- level bar -->
                  <div style="max-width:300px;margin:0 auto 28px">
                    <div style="display:flex;justify-content:space-between;font-size:11px;font-family:'Barlow Condensed',sans-serif;color:var(--ink4);letter-spacing:1px;margin-bottom:6px">
                      <span>Nível ${newLevel}</span>
                      <span>${season.name}</span>
                    </div>
                    <div style="height:8px;background:var(--border);border-radius:4px;overflow:hidden">
                      <div style="height:100%;background:${season.color};width:${Math.round((newLevel / season.levels) * 100)}%;transition:width 0.6s ease"></div>
                    </div>
                    <div style="font-size:10px;color:var(--ink4);margin-top:4px">${newLevel} de ${season.levels} níveis</div>
                  </div>
                  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                    <button class="btn-scene-nav" onclick="ciGameState.mmView='home';renderCIMissingMeaning()">← Menu</button>
                    <button class="btn-check" style="background:${season.color};border:none;color:#fff;padding:12px 32px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;cursor:pointer"
                      onclick="ciGameState.mmView='session';mmStartSession()">Avançar para Nível ${newLevel} →</button>
                  </div>
                </div>`;
      }

      // ── SEASON COMPLETE ───────────────────────────────────────────────

      function renderMMSeasonComplete() {
        const container = document.getElementById('cig-content');
        const season = mmGetCurrentSeason();
        const sp = mmData.seasonProgress[season.id] || {};
        const nextSeasonIdx = MM_SEASONS.findIndex((s) => s.id === season.id) + 1;
        const nextSeason = MM_SEASONS[nextSeasonIdx];

        container.innerHTML = `
                <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid ${season.color};padding:48px 32px;text-align:center">
                  <div style="font-size:56px;margin-bottom:12px">🏆</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:6px">Temporada Completa!</div>
                  <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:28px;font-weight:700;color:var(--ink);margin-bottom:20px">${season.emoji} ${season.name}</div>
                  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:400px;margin:0 auto 28px">
                    ${[
                      ['Níveis', season.levels],
                      ['Frases', mmData.totalAnswered || 0],
                      ['Acerto', (((mmData.totalCorrect || 0) / Math.max(mmData.totalAnswered || 1, 1)) * 100).toFixed(0) + '%'],
                    ]
                      .map(
                        ([label, val]) => `
                      <div style="background:var(--bg2);border:1px solid var(--border);padding:14px 10px;text-align:center">
                        <div style="font-family:'Barlow Condensed',sans-serif;font-size:24px;font-weight:900;color:${season.color};line-height:1">${val}</div>
                        <div style="font-size:9px;font-weight:700;letter-spacing:1.5px;color:var(--ink4);text-transform:uppercase;font-family:'Barlow Condensed',sans-serif;margin-top:3px">${label}</div>
                      </div>`
                      )
                      .join('')}
                  </div>
                  ${
                    nextSeason
                      ? `
                    <div style="background:${nextSeason.color}12;border:1px solid ${nextSeason.color}33;padding:16px 20px;max-width:360px;margin:0 auto 24px">
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${nextSeason.color};margin-bottom:6px">Desbloqueada</div>
                      <div style="font-size:22px;margin-bottom:4px">${nextSeason.emoji}</div>
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:800;color:${nextSeason.color}">${nextSeason.name}</div>
                      <div style="font-size:12px;color:var(--ink3);margin-top:4px;line-height:1.6">${nextSeason.description}</div>
                    </div>
                    <button class="btn-check" style="background:${nextSeason.color};border:none;color:#fff;padding:12px 32px;font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;cursor:pointer;margin-bottom:10px"
                      onclick="mmData.currentSeason='${nextSeason.id}';mmData.currentLevel=1;mmSaveData(mmData);ciGameState.mmView='home';renderCIMissingMeaning()">
                      Iniciar ${nextSeason.name} →
                    </button>`
                      : `
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:360px;margin:0 auto 24px;line-height:1.7">
                      Você completou todas as temporadas disponíveis. Novas temporadas em breve.
                    </div>`
                  }
                  <br>
                  <button class="btn-scene-nav" onclick="ciGameState.mmView='home';renderCIMissingMeaning()">← Menu</button>
                </div>`;
      }

      // ── EXPANSION (contextual progression for struggling words) ───────

      function renderMMExpansion() {
        const container = document.getElementById('cig-content');
        const word = ciGameState.mmPendingExpansion;
        const progression = MM_CONTEXT_PROGRESSIONS[word] || [`${word} is used in many contexts.`];
        const step = ciGameState.mmExpansionStep;
        const season = mmGetCurrentSeason();
        const isLast = step >= progression.length - 1;

        container.innerHTML = `
                <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
                  <div style="background:#c4922a;padding:14px 24px;display:flex;align-items:center;justify-content:space-between">
                    <div>
                      <div style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">💡 Progressão Contextual</div>
                      <div style="font-size:11px;color:rgba(255,255,255,0.7);margin-top:2px">Veja como esta palavra funciona em contextos crescentes</div>
                    </div>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;color:rgba(255,255,255,0.7)">${step + 1} / ${progression.length}</span>
                  </div>
                  <div style="padding:24px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:6px">Você errou esta palavra 3x seguidas</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;font-weight:700;color:#c4922a;margin-bottom:20px;font-style:italic">"${word}"</div>
                    <!-- Steps progression -->
                    <div style="display:flex;gap:3px;margin-bottom:20px">
                      ${progression.map((_, i) => `<div style="flex:1;height:4px;border-radius:2px;background:${i <= step ? '#c4922a' : 'var(--border)'};transition:background 0.3s"></div>`).join('')}
                    </div>
                    <!-- Active sentence -->
                    ${progression
                      .slice(0, step + 1)
                      .map((sentence, i) => {
                        const safeW = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        const hl = sentence.replace(new RegExp(`(${safeW})`, 'gi'), `<strong style="color:#c4922a;border-bottom:3px solid rgba(196,146,42,0.4);padding:0 2px">$1</strong>`);
                        const isActive = i === step;
                        return `
                        <div style="padding:14px 18px;margin-bottom:8px;background:${isActive ? 'rgba(196,146,42,0.07)' : 'var(--bg2)'};border-left:${isActive ? '4px solid #c4922a' : '2px solid var(--border)'};transition:all 0.3s">
                          <div style="font-size:10px;font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:1px;color:var(--ink4);margin-bottom:4px">Nível ${i + 1}</div>
                          <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:${isActive ? '20px' : '16px'};color:var(--ink);line-height:1.7;display:flex;align-items:center;gap:12px;flex-wrap:wrap">
                            ${hl}
                            <button onclick="AudioEngine.speak('${sentence.replace(/'/g, "\\'")}',()=>{})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:4px 10px;font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;flex-shrink:0">▶</button>
                          </div>
                        </div>`;
                      })
                      .join('')}
                  </div>
                  <div style="padding:14px 24px;border-top:1px solid var(--border);background:var(--bg2);display:flex;justify-content:flex-end">
                    <button onclick="${isLast ? 'mmFinishExpansion()' : 'ciGameState.mmExpansionStep++;renderMMExpansion();scrollToCIContent&&scrollToCIContent()'}"
                      style="background:#c4922a;border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer">
                      ${isLast ? 'Entendi — Continuar →' : 'Próximo contexto →'}
                    </button>
                  </div>
                </div>`;
      }

      function mmFinishExpansion() {
        ciGameState.mmPendingExpansion = null;
        ciGameState.mmExpansionStep = 0;
        // Reset consecutive wrong for this word so it doesn't retrigger immediately
        const items = ciGameState.mmSessionItems;
        const currentItem = items[ciGameState.mmSessionIdx];
        if (currentItem && mmData.mastery[currentItem.id]) {
          mmData.mastery[currentItem.id].lastAnswers = [];
          mmSaveData(mmData);
        }
        ciGameState.mmView = 'session';
        renderMMSession();
        scrollToCIContent && scrollToCIContent();
      }

      const SM_SAVE_PHRASES = [
        {
          sentence: "I have no idea what you're talking about.",
          target: 'have no idea',
          allChunks: ['have no idea', "what you're talking about", "you're talking about"],
          hint: 'Expressão fixa para dizer que não entende nada — muito natural na fala.',
        },
        {
          sentence: "It doesn't make sense to me.",
          target: 'make sense',
          allChunks: ['make sense', "doesn't make sense", 'to me'],
          hint: '"Make sense" = fazer sentido. Chunk essencial do inglês cotidiano.',
        },
        {
          sentence: 'I ended up staying home last night.',
          target: 'ended up',
          allChunks: ['ended up', 'staying home', 'last night'],
          hint: '"End up + -ing" = acabar fazendo algo que não era o plano original.',
        },
        {
          sentence: 'She took it personally.',
          target: 'took it personally',
          allChunks: ['took it personally', 'took it', 'personally'],
          hint: '"Take it personally" = levar para o lado pessoal.',
        },
        {
          sentence: "It's worth giving it a shot.",
          target: 'worth giving it a shot',
          allChunks: ['worth giving it a shot', 'giving it a shot', "it's worth"],
          hint: '"Give it a shot" = tentar. "Worth + -ing" = vale a pena fazer.',
        },
        {
          sentence: 'She brought it up out of nowhere.',
          target: 'out of nowhere',
          allChunks: ['out of nowhere', 'brought it up', 'she brought it up'],
          hint: '"Out of nowhere" = do nada, sem aviso prévio.',
        },
        {
          sentence: 'Could you do me a favour?',
          target: 'do me a favour',
          allChunks: ['do me a favour', 'could you', 'a favour'],
          hint: '"Do me a favour" = fazer um favor. "Could you" torna o pedido educado.',
        },
        {
          sentence: "I'm not sure I follow you.",
          target: 'follow',
          allChunks: ['follow you', "I'm not sure", 'not sure I follow'],
          hint: '"Follow" aqui = entender o raciocínio, acompanhar o que alguém diz.',
        },
      ];

      const SM_BUILD_CHUNK = [
        {
          translation: 'não faço ideia',
          options: ['have', 'no', 'idea', 'play', 'work', 'eat'],
          correct: ['have', 'no', 'idea'],
          hint: 'I ___ ___ ___ → "I have no idea."',
        },
        {
          translation: 'acabei ficando em casa',
          options: ['ended', 'up', 'staying', 'going', 'outside', 'never'],
          correct: ['ended', 'up', 'staying'],
          hint: 'I ___ ___ ___ home.',
        },
        {
          translation: 'vale a pena tentar',
          options: ["it's", 'worth', 'trying', 'always', 'never', 'hard'],
          correct: ["it's", 'worth', 'trying'],
          hint: '___ ___ ___ → vale a pena tentar.',
        },
        {
          translation: 'do nada / de repente',
          options: ['out', 'of', 'nowhere', 'everywhere', 'something', 'place'],
          correct: ['out', 'of', 'nowhere'],
          hint: '___ ___ ___ → sem aviso, de repente.',
        },
        {
          translation: 'fazer sentido',
          options: ['make', 'sense', 'noise', 'build', 'create', 'logic'],
          correct: ['make', 'sense'],
          hint: '___ ___ → ser lógico, ser compreensível.',
        },
        {
          translation: 'levar para o lado pessoal',
          options: ['take', 'it', 'personally', 'seriously', 'give', 'leave'],
          correct: ['take', 'it', 'personally'],
          hint: '___ ___ ___ → sentir como crítica direta.',
        },
        {
          translation: 'dar uma chance / tentar',
          options: ['give', 'it', 'a', 'shot', 'try', 'work'],
          correct: ['give', 'it', 'a', 'shot'],
          hint: '___ ___ ___ ___ → tentar algo, arriscar.',
        },
        {
          translation: 'manter o controle emocional',
          options: ['keep', 'it', 'together', 'apart', 'inside', 'hold'],
          correct: ['keep', 'it', 'together'],
          hint: '___ ___ ___ → não desmoronar sob pressão.',
        },
      ];

      // ── SM minigame state ──
      let smGameState = {
        gameTab: 'savePhrase',
        spIdx: 0,
        spSelected: null,
        spAnswered: {},
        bcIdx: 0,
        bcSelected: [],
        bcAnswered: {},
      };

      function renderSMGamesHub() {
        const container = document.getElementById('sm-tab-content');
        const games = [
          { id: 'savePhrase', icon: '💾', label: 'Save The Phrase', desc: 'Identifique o chunk mais útil na frase e salve-o no seu banco.' },
          { id: 'buildChunk', icon: '🔨', label: 'Build The Chunk', desc: 'Monte a expressão inglesa a partir da tradução em PT-BR.' },
        ];
        const tabBtns = games
          .map(
            (g) => `
                <button class="sm-nav-btn ${smGameState.gameTab === g.id ? 'active' : ''}"
                  id="smg-btn-${g.id}" onclick="setSMGameTab('${g.id}')">
                  ${g.icon} ${g.label}
                </button>`
          )
          .join('');
        container.innerHTML = `
                <div style="display:flex;gap:0;border-bottom:2px solid var(--border);margin-bottom:28px;overflow-x:auto;scrollbar-width:none">
                  ${tabBtns}
                </div>
                <div id="smg-content"></div>`;
        renderSMGameContent(smGameState.gameTab);
      }

      function setSMGameTab(id) {
        smGameState.gameTab = id;
        renderSMGamesHub();
      }

      function renderSMGameContent(id) {
        if (id === 'savePhrase') renderSMSavePhrase();
        if (id === 'buildChunk') renderSMBuildChunk();
      }

      // ── SM Game 1: Save The Phrase ──
      function renderSMSavePhrase() {
        const container = document.getElementById('smg-content');
        const idx = smGameState.spIdx;
        const total = SM_SAVE_PHRASES.length;

        if (idx >= total) {
          const saved = Object.keys(smGameState.spAnswered).length;
          container.innerHTML = `
                  <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid #7b3fa0;padding:40px 32px;text-align:center">
                    <div style="font-size:40px;margin-bottom:12px">💾</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:64px;font-weight:900;color:#7b3fa0;line-height:1">${saved}</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:16px">chunks identificados</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:400px;margin:0 auto 20px;line-height:1.7">
                      Você aprendeu a enxergar chunks — não palavras isoladas. É assim que os nativos armazenam o idioma.
                    </div>
                    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:24px">
                      ${Object.values(smGameState.spAnswered)
                        .map((ch) => `<span style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:14px;font-style:italic;background:rgba(123,63,160,0.08);border:1px solid rgba(123,63,160,0.3);color:#7b3fa0;padding:5px 14px">${ch}</span>`)
                        .join('')}
                    </div>
                    <button class="btn-check" style="background:#7b3fa0;border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                      onclick="smGameState.spIdx=0;smGameState.spSelected=null;smGameState.spAnswered={};renderSMSavePhrase()">Jogar novamente</button>
                  </div>`;
          return;
        }

        const item = SM_SAVE_PHRASES[idx];
        const answered = smGameState.spAnswered[idx];
        const selected = smGameState.spSelected;

        const chunkBtns = item.allChunks
          .map((ch) => {
            let extra = '';
            if (answered !== undefined) {
              if (ch === item.target) extra = 'background:#7b3fa0;color:#fff;border-color:#7b3fa0;';
              else if (ch === answered && ch !== item.target) extra = 'background:rgba(139,26,26,0.08);border-color:var(--red);color:var(--red);text-decoration:line-through;';
            } else if (selected === ch) {
              extra = 'background:rgba(123,63,160,0.12);border-color:#7b3fa0;color:#7b3fa0;';
            }
            return `<button class="quiz-option" style="${extra}font-size:14px;padding:10px 18px;font-family:'Libre Caslon Text', 'Playfair Display',serif;font-style:italic;"
                  onclick="smGameState.spSelected='${ch.replace(/'/g, "\\'")}';renderSMSavePhrase()">
                  "${ch}"
                </button>`;
          })
          .join('');

        const feedbackHtml =
          answered !== undefined
            ? `
                <div style="margin-top:14px;padding:12px 16px;background:${answered === item.target ? 'rgba(123,63,160,0.07)' : 'var(--red-dim)'};border-left:3px solid ${answered === item.target ? '#7b3fa0' : 'var(--red)'};font-size:13px;color:${answered === item.target ? '#7b3fa0' : 'var(--red2)'};line-height:1.7">
                  ${answered === item.target ? `💾 Salvo! ` : `✗ O chunk alvo era "<strong>${item.target}</strong>". `}${item.hint}
                </div>`
            : '';

        container.innerHTML = `
                <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
                  <div style="background:#7b3fa0;padding:14px 24px;display:flex;align-items:center;justify-content:space-between">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">💾 Save The Phrase</span>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;color:rgba(255,255,255,0.7)">${idx + 1} / ${total}</span>
                  </div>
                  <div style="padding:24px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:10px">Qual expressão parece mais útil para guardar?</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:22px;color:var(--ink);line-height:1.8;padding:18px 22px;background:var(--bg2);border-left:4px solid #7b3fa0;margin-bottom:8px">
                      ${item.sentence}
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
                      <button onclick="AudioEngine.speak('${item.sentence.replace(/'/g, "\\'")}',()=>{})" style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:5px 14px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;cursor:pointer">▶ Ouvir</button>
                      <span style="font-size:11px;color:var(--ink4);font-style:italic">Clique no chunk que você quer salvar</span>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:4px">${chunkBtns}</div>
                    ${feedbackHtml}
                  </div>
                  <div style="padding:12px 24px;border-top:1px solid var(--border);background:var(--bg2);display:flex;align-items:center;justify-content:space-between">
                    <span style="font-size:11px;color:var(--ink4);font-style:italic">
                      ${answered !== undefined ? `"${answered}" salvo no seu banco.` : selected ? `Selecionado: "${selected}"` : 'Selecione um chunk para salvar.'}
                    </span>
                    <button class="btn-check" style="background:#7b3fa0;border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer;${!selected && answered === undefined ? 'opacity:0.4;cursor:not-allowed' : ''}"
                      ${!selected && answered === undefined ? 'disabled' : ''}
                      onclick="${answered !== undefined ? `smGameState.spIdx++;smGameState.spSelected=null;renderSMSavePhrase();scrollToCIContent()` : `smGameState.spAnswered[${idx}]=smGameState.spSelected;renderSMSavePhrase()`}">
                      ${answered !== undefined ? (idx + 1 < total ? 'Próxima →' : 'Ver resultado →') : '💾 Salvar chunk'}
                    </button>
                  </div>
                </div>`;
      }

      // ── SM Game 2: Build The Chunk ──
      function renderSMBuildChunk() {
        const container = document.getElementById('smg-content');
        const idx = smGameState.bcIdx;
        const total = SM_BUILD_CHUNK.length;

        if (idx >= total) {
          const correct = Object.values(smGameState.bcAnswered).filter(Boolean).length;
          const pct = Math.round((correct / total) * 100);
          container.innerHTML = `
                  <div style="background:var(--surface);border:1px solid var(--border);border-top:4px solid #7b3fa0;padding:40px 32px;text-align:center">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:64px;font-weight:900;color:#7b3fa0;line-height:1">${pct}%</div>
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:16px">${correct}/${total} montados corretamente</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:380px;margin:0 auto 24px;line-height:1.7">
                      ${pct === 100 ? 'Perfeito — você conhece as estruturas por dentro.' : pct >= 75 ? 'Bom trabalho. Os padrões estão se formando.' : 'Continue. Cada chunk montado se fixa melhor do que uma palavra isolada.'}
                    </div>
                    <button class="btn-check" style="background:#7b3fa0;border:none;color:#fff;padding:10px 28px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer"
                      onclick="smGameState.bcIdx=0;smGameState.bcSelected=[];smGameState.bcAnswered={};renderSMBuildChunk()">Tentar novamente</button>
                  </div>`;
          return;
        }

        const item = SM_BUILD_CHUNK[idx];
        const answered = smGameState.bcAnswered[idx];
        const selected = answered !== undefined ? item.correct : smGameState.bcSelected || [];

        // shuffle options once per item
        if (!smGameState.bcShuffled) smGameState.bcShuffled = {};
        if (!smGameState.bcShuffled[idx]) smGameState.bcShuffled[idx] = shuffleArr(item.options);
        const opts = smGameState.bcShuffled[idx];

        const isCorrect = answered !== undefined && JSON.stringify([...smGameState.bcSelected].sort()) === JSON.stringify([...item.correct].sort()) && smGameState.bcSelected.length === item.correct.length;
        const actualCorrect = answered === true;

        const builtDisplay =
          selected.length > 0
            ? selected
                .map(
                  (w) => `<span style="display:inline-flex;align-items:center;gap:4px;background:#7b3fa0;color:#fff;padding:6px 12px;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;letter-spacing:0.5px;cursor:${answered !== undefined ? 'default' : 'pointer'}"
                    onclick="${answered !== undefined ? '' : `smBCRemove('${w.replace(/'/g, "\\'")}',${idx})`}">${w}${answered !== undefined ? '' : ' <span style="font-size:10px;opacity:0.7">✕</span>'}</span>`
                )
                .join(' ')
            : `<span style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:15px;color:var(--ink4);font-style:italic">Clique nas palavras abaixo para montar…</span>`;

        const optBtns = opts
          .map((w) => {
            const isUsed = selected.includes(w);
            return `<button onclick="${answered !== undefined || isUsed ? '' : `smBCAdd('${w.replace(/'/g, "\\'")}',${idx})`}"
                  style="padding:8px 16px;background:${isUsed ? 'var(--bg2)' : 'var(--surface)'};border:1px solid ${isUsed ? 'var(--border)' : 'rgba(123,63,160,0.4)'};color:${isUsed ? 'var(--ink4)' : '#7b3fa0'};font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:0.5px;cursor:${answered !== undefined || isUsed ? 'default' : 'pointer'};transition:all 0.15s;${isUsed ? 'text-decoration:line-through;' : ''}opacity:${isUsed ? '0.4' : '1'}">
                  ${w}
                </button>`;
          })
          .join('');

        const feedbackHtml =
          answered !== undefined
            ? `
                <div style="margin-top:12px;padding:12px 16px;background:${actualCorrect ? 'rgba(45,106,79,0.08)' : 'var(--red-dim)'};border-left:3px solid ${actualCorrect ? '#2d6a4f' : 'var(--red)'};font-size:13px;color:${actualCorrect ? '#2d6a4f' : 'var(--red2)'};line-height:1.7">
                  ${actualCorrect ? '✓ Correto! ' : `✗ A resposta era: <strong>${item.correct.join(' ')}</strong>. `}${item.hint}
                </div>`
            : '';

        container.innerHTML = `
                <div style="background:var(--surface);border:1px solid var(--border);overflow:hidden">
                  <div style="background:#7b3fa0;padding:14px 24px;display:flex;align-items:center;justify-content:space-between">
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff">🔨 Build The Chunk</span>
                    <span style="font-family:'Barlow Condensed',sans-serif;font-size:13px;color:rgba(255,255,255,0.7)">${idx + 1} / ${total}</span>
                  </div>
                  <div style="padding:24px">
                    <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink4);margin-bottom:8px">Monte a expressão em inglês:</div>
                    <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:26px;font-weight:700;color:var(--ink);padding:16px 20px;background:var(--bg2);border-left:4px solid #7b3fa0;margin-bottom:18px;font-style:italic">
                      ${item.translation}
                    </div>
                    <!-- construction area -->
                    <div style="min-height:52px;padding:12px 16px;background:${answered !== undefined ? (actualCorrect ? 'rgba(45,106,79,0.06)' : 'var(--red-dim)') : 'var(--bg2)'};border:2px dashed ${answered !== undefined ? (actualCorrect ? '#2d6a4f44' : 'rgba(139,26,26,0.3)') : 'rgba(123,63,160,0.3)'};margin-bottom:16px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;transition:all 0.2s">
                      ${builtDisplay}
                    </div>
                    <!-- word bank -->
                    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:4px">${optBtns}</div>
                    ${feedbackHtml}
                  </div>
                  <div style="padding:12px 24px;border-top:1px solid var(--border);background:var(--bg2);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                    <button class="btn-reset" onclick="smGameState.bcSelected=[];renderSMBuildChunk()" ${answered !== undefined ? 'disabled' : ''} style="${answered !== undefined ? 'opacity:0.4;cursor:not-allowed' : ''}">Limpar</button>
                    <button class="btn-check" style="background:#7b3fa0;border:none;color:#fff;padding:10px 24px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;cursor:pointer;${answered === undefined && selected.length === 0 ? 'opacity:0.4;cursor:not-allowed' : ''}"
                      ${answered === undefined && selected.length === 0 ? 'disabled' : ''}
                      onclick="${answered !== undefined ? `smGameState.bcIdx++;smGameState.bcSelected=[];renderSMBuildChunk();scrollToCIContent()` : `smBCCheck(${idx})`}">
                      ${answered !== undefined ? (idx + 1 < total ? 'Próxima →' : 'Ver resultado →') : 'Verificar ✓'}
                    </button>
                  </div>
                </div>`;
      }

      function smBCAdd(word, idx) {
        if (!smGameState.bcSelected) smGameState.bcSelected = [];
        if (!smGameState.bcSelected.includes(word)) {
          smGameState.bcSelected.push(word);
          renderSMBuildChunk();
        }
      }

      function smBCRemove(word, idx) {
        smGameState.bcSelected = (smGameState.bcSelected || []).filter((w) => w !== word);
        renderSMBuildChunk();
      }

      function smBCCheck(idx) {
        const item = SM_BUILD_CHUNK[idx];
        const sel = smGameState.bcSelected || [];
        const isCorrect = sel.length === item.correct.length && item.correct.every((w, i) => w === sel[i]);
        smGameState.bcAnswered[idx] = isCorrect;
        if (isCorrect) AudioEngine.speak(item.correct.join(' '), () => {});
        renderSMBuildChunk();
      }

