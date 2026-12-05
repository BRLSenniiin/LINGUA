      // ══════════════════════════════════════════════════════════════════
      // STORY BUILDER — MOTOR DE FASES (O FORAGIDO — Fases 1-7)
      // ══════════════════════════════════════════════════════════════════

      var SB_COLOR = '#2d7a4a';
      var SB_COLOR_DIM = 'rgba(45,122,74,0.08)';
      var SB_COLOR_MID = 'rgba(45,122,74,0.18)';

      var SB_VOICE_PROFILES = {
        narrator: { rate: 0.95, pitch: 1.0 },
        bartender: { rate: 0.85, pitch: 0.82 },
        stranger: { rate: 0.9, pitch: 0.75 },
      };

      // CONTRATO DE ÁUDIO: audioFile presente → toca arquivo, nunca TTS.
      // audioFile null/ausente → TTS robotizado lendo textEN. Nunca os dois.
      var SBAudio = {
        synth: window.speechSynthesis || null,
        currentFileAudio: null,
        isPlaying: false,
        stop: function () {
          if (this.synth) this.synth.cancel();
          if (this.currentFileAudio) {
            this.currentFileAudio.pause();
            this.currentFileAudio = null;
          }
          this.isPlaying = false;
        },
        playNode: function (nodeId, btnEl) {
          this.stop();
          var node = sbGetNodeById(nodeId);
          if (!node) return;
          var tagEl = btnEl ? btnEl.querySelector('.sb-audio-tag') : null;
          if (btnEl) btnEl.classList.add('sb-playing');
          var onDone = function () {
            if (btnEl) btnEl.classList.remove('sb-playing');
            if (tagEl) tagEl.textContent = node.audioFile ? 'áudio' : 'tts';
          };
          if (node.audioFile) {
            var a = new Audio(node.audioFile);
            this.currentFileAudio = a;
            this.isPlaying = true;
            a.onended = onDone;
            a.onerror = onDone;
            a.play();
            return;
          }
          if (!this.synth) {
            onDone();
            return;
          }
          var text = node.audioText || node.textEN || '';
          var u = new SpeechSynthesisUtterance(text);
          u.lang = 'en-US';
          var profile = SB_VOICE_PROFILES[node.voice] || SB_VOICE_PROFILES.narrator;
          u.rate = profile.rate;
          u.pitch = profile.pitch;
          var voices = this.synth.getVoices();
          var enVoice =
            voices.find(function (v) {
              return v.lang.startsWith('en') && v.localService;
            }) ||
            voices.find(function (v) {
              return v.lang.startsWith('en');
            });
          if (enVoice) u.voice = enVoice;
          u.onend = onDone;
          this.isPlaying = true;
          this.synth.speak(u);
        },
      };

      // 5 mensagens de saída genérica (quando o jogador muda de trilha no meio)
      var SB_EXIT_MSGS = [
        { en: 'You realized you were losing your train of thought if you kept overthinking, so you decided to wait for the strong winds to pass.', pt: 'Você percebeu que estava se perdendo nos próprios pensamentos. Melhor esperar a tempestade passar.' },
        { en: 'The noise of the storm grew louder inside your head than outside. You let it go — for now.', pt: 'O barulho da tempestade era maior dentro da sua cabeça do que lá fora. Você deixou pra lá — por enquanto.' },
        { en: 'Something told you to hold still. You sat back down, let the cold settle, and said nothing more.', pt: 'Algo te disse pra ficar quieto. Você se sentou, deixou o frio pousar e não disse mais nada.' },
        { en: 'The moment passed. You breathed, ordered nothing, and watched the rain streak down the window.', pt: 'O momento passou. Você respirou, não pediu nada, e ficou olhando a chuva escorrer pela janela.' },
        { en: 'You pulled back. Smart move — or maybe just instinct. Either way, tonight ends here.', pt: 'Você recuou. Decisão inteligente — ou talvez só instinto. De qualquer forma, a noite termina aqui.' },
      ];

      // ── ESTADO GLOBAL ──
      var sbState = {
        view: 'menu', // 'menu' | 'play'
        caseId: null,
        node: null,
        focus: null, // 'bartender' | 'people' | 'paintings'
        branch: null, // 'A' | 'B' | 'C'
        subBranch: null, // 'A1' | 'A2' (fase 6 ato 3)
        memoryErrors: 0, // contador de erros no minijogo de memória (Fase 6 Ato 2)
        memoryLocked: [], // índices de cards travados por dica
        buildErrors: 0, // contador de erros no minijogo de montagem (Fase 6 Ato 1)
        blankErrors: 0, // contador de erros no minijogo de lacuna (Fase 6 Ato 3 / Fase 7)
        blankHintUsed: false,
        timer: null, // referência pro setInterval do timer da Fase 7
        exitIdx: 0, // índice rotativo das mensagens de saída
        p3WriteValue: '', // valor digitado no campo de escrita da Fase 3
        p4ImagePick: null, // imagem escolhida na Fase 4
        f7TimedChoice: null, // escolha feita no minijogo cronometrado da Fase 7
      };
