
      // Normalise a user query to find matching bank keys
      // ── SRS TERM METADATA (Improvement 6: clustering + image association) ──
      // Curated for built-in SRS_BANK terms. Unknown/custom terms fall back to srsGenericMeta().
      const SRS_TERM_META = {
        study: {
          semanticCluster: 'focused learning effort',
          imageDescriptions: { correct: 'Uma pessoa sentada à mesa, livros abertos, concentrada absorvendo informação de forma deliberada — o esforço de aprender algo novo.', distractors: ['Uma pessoa olhando casualmente para uma vitrine de loja, sem foco particular em nada.', 'Duas pessoas conversando animadamente em um café, sem nenhum material de leitura por perto.'] },
        },
        work: {
          semanticCluster: 'effort and function',
          imageDescriptions: { correct: 'Alguém realizando uma tarefa profissional ou esforço contínuo — pode ser um emprego, uma tentativa de fazer algo funcionar, ou esforço físico.', distractors: ['Uma pessoa dormindo profundamente em uma rede, sem nenhuma atividade.', 'Alguém comendo uma refeição tranquila em silêncio, sem nenhuma tarefa em mente.'] },
        },
        go: {
          semanticCluster: 'movement and transition',
          imageDescriptions: { correct: 'Uma pessoa se deslocando de um lugar para outro, ou uma situação progredindo / mudando de estado.', distractors: ['Uma pessoa parada, completamente imóvel, sem nenhuma intenção de se mover.', 'Um objeto guardado dentro de uma caixa, fechado e fora de uso.'] },
        },
        get: {
          semanticCluster: 'obtaining or becoming',
          imageDescriptions: { correct: 'Alguém obtendo algo (um objeto, um resultado, um estado emocional) ou passando para um novo estado — "se tornar" ou "conseguir".', distractors: ['Uma pessoa perdendo algo importante e ficando sem ele.', 'Um objeto permanecendo exatamente no mesmo lugar, sem nenhuma mudança.'] },
        },
        make: {
          semanticCluster: 'creation and causation',
          imageDescriptions: { correct: 'Alguém criando, produzindo ou causando algo a acontecer através de uma ação direta.', distractors: ['Uma pessoa destruindo um objeto que já existia.', 'Alguém apenas observando algo ser feito por outra pessoa, sem participar.'] },
        },
        take: {
          semanticCluster: 'acquiring or undergoing',
          imageDescriptions: { correct: 'Alguém pegando algo, aceitando uma situação, ou passando por uma experiência (como "take a risk" ou "take time").', distractors: ['Uma pessoa devolvendo um objeto que pegou de outra pessoa.', 'Alguém recusando completamente participar de qualquer atividade.'] },
        },
        think: {
          semanticCluster: 'mental processing',
          imageDescriptions: { correct: 'Uma pessoa em estado reflexivo, processando uma ideia ou opinião mentalmente, antes de agir ou falar.', distractors: ['Alguém agindo impulsivamente sem nenhuma pausa para refletir.', 'Uma pessoa dormindo profundamente, sem nenhuma atividade mental consciente.'] },
        },
        know: {
          semanticCluster: 'certainty and awareness',
          imageDescriptions: { correct: 'Alguém com certeza ou consciência de uma informação — já possui esse conhecimento internamente.', distractors: ['Uma pessoa completamente confusa, sem nenhuma pista sobre o assunto.', 'Alguém aprendendo algo absolutamente novo por pela primeira vez, sem familiaridade anterior.'] },
        },
        want: {
          semanticCluster: 'desire and intention',
          imageDescriptions: { correct: 'Uma pessoa expressando um desejo claro por algo que ainda não tem.', distractors: ['Alguém satisfeito, sem nenhum desejo pendente.', 'Uma pessoa rejeitando ativamente algo que lhe é oferecido.'] },
        },
        need: {
          semanticCluster: 'necessity',
          imageDescriptions: { correct: 'Alguém em uma situação onde algo é essencial, não apenas desejado — uma necessidade real.', distractors: ['Uma pessoa com excesso de recursos, sem nenhuma carência.', 'Alguém recusando ajuda porque não precisa de nada.'] },
        },
        feel: {
          semanticCluster: 'emotional or physical sensation',
          imageDescriptions: { correct: 'Uma pessoa experimentando uma sensação física ou emocional interna — tristeza, cansaço, frio, etc.', distractors: ['Alguém descrevendo um fato objetivo sem nenhuma carga emocional.', 'Uma pessoa completamente entorpecida, sem nenhuma sensação perceptível.'] },
        },
        give: {
          semanticCluster: 'transfer and offering',
          imageDescriptions: { correct: 'Alguém entregando ou oferecendo algo a outra pessoa — uma transferência ativa.', distractors: ['Uma pessoa guardando algo só para si, sem compartilhar.', 'Alguém roubando um objeto de outra pessoa.'] },
        },
        look: {
          semanticCluster: 'visual attention and appearance',
          imageDescriptions: { correct: 'Alguém direcionando o olhar para algo específico, ou uma coisa/pessoa aparentando determinado estado visualmente.', distractors: ['Uma pessoa de olhos fechados, sem nenhuma percepção visual no momento.', 'Alguém ouvindo música sem prestar atenção a nada visualmente.'] },
        },
        turn: {
          semanticCluster: 'change of direction or state',
          imageDescriptions: { correct: 'Algo girando, mudando de direção, ou se transformando em outro estado (como "turn into" ou "turn off").', distractors: ['Um objeto completamente estático, na mesma posição há muito tempo.', 'Uma pessoa repetindo exatamente a mesma ação sem nenhuma mudança.'] },
        },
        come: {
          semanticCluster: 'movement and transition',
          imageDescriptions: { correct: 'Alguém se aproximando ou chegando a um lugar, ou um evento que está acontecendo/surgindo.', distractors: ['Uma pessoa se afastando de um lugar definitivamente.', 'Algo que nunca existiu e não vai surgir.'] },
        },
        however: {
          semanticCluster: 'softening contrast',
          imageDescriptions: { correct: 'Duas ideias colocadas lado a lado, onde a segunda contradiz ou nuancia a primeira de forma educada e formal.', distractors: ['Duas ideias completamente desconectadas, sem nenhuma relação entre si.', 'Uma única ideia repetida duas vezes sem nenhuma variação.'] },
        },
        although: {
          semanticCluster: 'softening contrast',
          imageDescriptions: { correct: 'Uma situação onde algo acontece apesar de uma condição contrária existir ao mesmo tempo.', distractors: ['Duas situações que acontecem na sequência exata, sem nenhuma tensão entre elas.', 'Uma afirmação isolada sem nenhuma condição associada.'] },
        },
        therefore: {
          semanticCluster: 'logical consequence',
          imageDescriptions: { correct: 'Uma causa levando logicamente a uma conclusão — o resultado direto de algo que aconteceu antes.', distractors: ['Dois eventos aleatórios sem nenhuma relação causal.', 'Uma afirmação que contradiz o que veio antes dela.'] },
        },
        because: {
          semanticCluster: 'cause and reason',
          imageDescriptions: { correct: 'Uma explicação direta do motivo pelo qual algo aconteceu.', distractors: ['Um evento sem nenhuma explicação ou causa mencionada.', 'Duas situações apresentadas em ordem cronológica, sem relação causal.'] },
        },
        remember: {
          semanticCluster: 'memory and recall',
          imageDescriptions: { correct: 'Uma pessoa trazendo de volta à mente uma informação ou experiência do passado.', distractors: ['Alguém aprendendo uma informação totalmente nova, sem nenhuma lembrança envolvida.', 'Uma pessoa esquecendo completamente algo que sabia.'] },
        },
        actually: {
          semanticCluster: 'correcting an assumption',
          imageDescriptions: { correct: 'Alguém corrigindo gentilmente uma suposição equivocada, revelando o que é realmente verdade.', distractors: ['Uma pessoa confirmando exatamente o que já era esperado, sem nenhuma surpresa.', 'Alguém fazendo uma pergunta sem nenhuma intenção de corrigir nada.'] },
        },
        just: {
          semanticCluster: 'minimizing or limiting',
          imageDescriptions: { correct: 'Uma ação ou afirmação sendo apresentada como simples, recente ou limitada — sem grande importância.', distractors: ['Uma situação descrita como extremamente complexa e significativa.', 'Um evento que aconteceu há muito tempo no passado distante.'] },
        },
        even: {
          semanticCluster: 'emphasizing the unexpected',
          imageDescriptions: { correct: 'Uma situação surpreendente sendo destacada como indo além do esperado.', distractors: ['Uma situação completamente previsível, sem nenhum elemento surpreendente.', 'Um evento comum e esperado, sem nenhuma ênfase especial.'] },
        },
        still: {
          semanticCluster: 'persistence over time',
          imageDescriptions: { correct: 'Uma situação que continua acontecendo apesar do tempo passado ou de mudanças esperadas.', distractors: ['Uma situação que terminou definitivamente e não continua mais.', 'Um evento que está apenas começando, sem nenhuma duração anterior.'] },
        },
        worth: {
          semanticCluster: 'evaluating value',
          imageDescriptions: { correct: 'Uma avaliação de se algo merece o esforço, tempo ou dinheiro investido nele.', distractors: ['Uma descrição neutra de um objeto sem nenhuma avaliação de valor.', 'Uma comparação de tamanho entre dois objetos, sem relação com valor.'] },
        },
        'end up': {
          semanticCluster: 'unplanned outcomes',
          imageDescriptions: { correct: 'Uma sequência de decisões pequenas que levam a um resultado final que ninguém planejou diretamente — o destino inesperado de uma situação.', distractors: ['Uma pessoa terminando uma tarefa exatamente como planejou desde o início, sem nenhuma surpresa.', 'Uma lista de objetivos sendo marcada item por item, de forma totalmente controlada.'] },
        },
        'figure out': {
          semanticCluster: 'solving a problem',
          imageDescriptions: { correct: 'Uma pessoa testando possibilidades até finalmente entender como algo funciona ou o que fazer — o momento de "clique" mental.', distractors: ['Uma pessoa lendo um manual de instruções já pronto, sem precisar deduzir nada.', 'Alguém perguntando diretamente a resposta para outra pessoa, sem nenhum esforço de raciocínio.'] },
        },
        'i want to': {
          semanticCluster: 'expressing intention',
          imageDescriptions: { correct: 'Uma pessoa declarando claramente um desejo ou objetivo pessoal antes de agir — a intenção verbalizada antes da ação.', distractors: ['Uma pessoa relatando algo que já aconteceu no passado, sem nenhuma intenção futura envolvida.', 'Uma ordem dada por alguém a outra pessoa, sem expressar desejo próprio.'] },
        },
        'have been': {
          semanticCluster: 'continuous experience over time',
          imageDescriptions: { correct: 'Uma linha do tempo mostrando uma ação ou estado que começou no passado e continua relevante até agora — duração contínua.', distractors: ['Um único evento pontual que aconteceu e terminou completamente no passado.', 'Um plano para algo que só vai começar no futuro, sem nenhuma conexão com o presente.'] },
        },
      };

      // Fallback metadata generator for terms not in SRS_TERM_META (user-added custom terms).
      function srsGenericMeta(term) {
        return {
          semanticCluster: 'general usage',
          imageDescriptions: {
            correct: 'Uma cena cotidiana onde "' + term + '" é usado exatamente no sentido natural mostrado nas frases de exemplo deste termo.',
            distractors: ['Uma cena que parece relacionada à primeira vista, mas descreve uma ação ou sentimento diferente do que "' + term + '" realmente expressa.', 'Uma cena completamente neutra, sem nenhuma ligação direta com o sentido de "' + term + '".'],
          },
        };
      }

      function srsGetMeta(term) {
        return SRS_TERM_META[term] || srsGenericMeta(term);
      }
      function srsNormalise(str) {
        return str
          .trim()
          .toLowerCase()
          .replace(/[^a-z '\-]/g, '');
      }

      function srsFindSentences(query) {
        const q = srsNormalise(query);
        if (!q) return [];

        // 1. exact key match
        if (SRS_BANK[q]) return [...SRS_BANK[q]];

        // 2. key starts with query followed by word boundary (_  or end of string)
        let results = [];
        for (const key of Object.keys(SRS_BANK)) {
          if (key === q || key.startsWith(q + '_')) {
            results = results.concat(SRS_BANK[key]);
          }
        }
        if (results.length) return [...new Map(results.map((r) => [r.s, r])).values()];

        // 3. any sentence that contains the query term
        const allSentences = Object.values(SRS_BANK).flat();
        const termRe = new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
        results = allSentences.filter((r) => termRe.test(r.s));
        if (results.length) return [...new Map(results.map((r) => [r.s, r])).values()];

        // 4. unknown term — return empty; caller handles fallback UI
        return [];
      }

      // ── SRS STATE ──

      const SRS_STORE_KEY = 'lingua-srs-v1';

      function srsLoadData() {
        try {
          return JSON.parse(localStorage.getItem(SRS_STORE_KEY)) || {};
        } catch (e) {
          return {};
        }
      }
      function srsSaveData(d) {
        localStorage.setItem(SRS_STORE_KEY, JSON.stringify(d));
      }

      // srsData structure per term:
      // { term, allSentences, active, known, unknown, cyclesDone, addedBatches }

      let srsData = srsLoadData();

      // ── IMPROVEMENT 6A: PER-ITEM ERROR HISTORY (adaptive game selection) ──
      const SRS_ITEM_HISTORY_KEY = 'lingua_srs_item_history';

      function srsLoadItemHistory() {
        try {
          return JSON.parse(localStorage.getItem(SRS_ITEM_HISTORY_KEY)) || {};
        } catch (e) {
          return {};
        }
      }
      function srsSaveItemHistory(h) {
        localStorage.setItem(SRS_ITEM_HISTORY_KEY, JSON.stringify(h));
      }
      let srsItemHistory = srsLoadItemHistory();

      function srsGetItemHistory(term) {
        if (!srsItemHistory[term]) {
          srsItemHistory[term] = { correct: 0, errors: 0, lastSeen: null, gameHistory: [] };
        }
        return srsItemHistory[term];
      }

      function srsRecordGameResult(term, gameType, wasCorrect) {
        const h = srsGetItemHistory(term);
        if (wasCorrect) h.correct += 1;
        else h.errors += 1;
        h.lastSeen = Date.now();
        h.gameHistory.push({ game: gameType, correct: wasCorrect, ts: Date.now() });
        if (h.gameHistory.length > 30) h.gameHistory = h.gameHistory.slice(-30);
        srsSaveItemHistory(srsItemHistory);
      }

      function srsHasRecentError(term, windowMs) {
        const h = srsGetItemHistory(term);
        const cutoff = Date.now() - (windowMs || 7 * 24 * 60 * 60 * 1000); // default 7 days
        return h.gameHistory.some((g) => !g.correct && g.ts >= cutoff);
      }

      // ── IMPROVEMENT 6B: PERSONAL ASSOCIATION NOTES ──────────────────────
      function srsPersonalKey(term) {
        return 'lingua_srs_personal_' + term;
      }
      function srsGetPersonalNote(term) {
        try {
          return localStorage.getItem(srsPersonalKey(term)) || '';
        } catch (e) {
          return '';
        }
      }
      function srsSavePersonalNote(term, text) {
        try {
          localStorage.setItem(srsPersonalKey(term), text);
        } catch (e) {}
      }

      // ── ADAPTIVE GAME PHASE STATE (Improvement 6) ───────────────────────
      let srsAdaptiveState = {
        term: null,
        phase: null, // 'personal' | 'pictureblock' | 'gap' | 'reverse' | 'free' | 'connection' | 'errorRetry'
        firstEncounter: false,
        personalInput: '',
        pictureAnswered: null,
        sessionClusterCounts: {}, // cluster -> count of items reviewed this session (for Connection screen)
        sessionReviewedTerms: [], // terms reviewed in this SRS area during this visit
        errorWindow: null, // { term, failedGame } awaiting re-presentation, or null
        connectionShown: false,
      };

      let srsState = {
        activeTerm: null, // which term is currently in session
        queue: [], // cards in current round
        idx: 0,
        flipped: false,
        sessionKnown: 0,
        sessionUnknown: 0,
        view: 'home', // home | session | complete | fallback
        fallbackTerm: null, // term being added via fallback flow
        fallbackDraftSentences: [], // user sentences not yet saved to srsData
      };

      // ── ENTRY POINT ──
      function renderSRSMethod() {
        srsState.view = 'home';
        renderSRSHome();
      }

      function srsGetContainer() {
        return document.getElementById('method-content');
      }

      function srsCatalogFilter(q) {
        const term = q.trim().toLowerCase();
        const pills = document.querySelectorAll('[data-srs-pill]');
        const cats = document.querySelectorAll('[data-srs-cat]');
        let anyVisible = false;
        pills.forEach((el) => {
          if (!el.textContent.trim()) { el.style.display = 'inline-block'; return; } // decorative category bar, not a word chip
          const match = !term || el.textContent.toLowerCase().includes(term);
          el.style.display = match ? 'inline-block' : 'none';
          if (match) anyVisible = true;
        });
        cats.forEach((cat) => {
          const hasVisible = [...cat.querySelectorAll('[data-srs-pill]')].some((el) => el.textContent.trim() && el.style.display !== 'none');
          cat.style.display = hasVisible ? '' : 'none';
        });
        const noMatch = document.getElementById('srs-catalog-nomatch');
        if (noMatch) noMatch.style.display = anyVisible ? 'none' : 'block';
      }

      function renderSRSHome() {
        const container = srsGetContainer();
        const terms = Object.keys(srsData);

        // queue chips
        const chipsHtml = terms.length
          ? `
          <div class="srs-queue-box">
            <div class="srs-queue-header">
              <span>Sua fila de palavras</span>
              <span style="font-size:11px;font-weight:400;letter-spacing:0px;color:var(--ink4)">${terms.length} term${terms.length !== 1 ? 's' : ''}</span>
            </div>
            <div class="srs-queue-chips">
              ${terms
                .map((t) => {
                  const d = srsData[t];
                  const pct = d.allSentences.length ? Math.round((d.known.length / d.allSentences.length) * 100) : 0;
                  const cls = pct >= 80 ? 'mastered' : 'learning';
                  return `
                  <div class="srs-word-chip ${cls}" onclick="srsStartSession('${t.replace(/'/g, "\\'")}')">
                    ${t}
                    <span style="font-size:9px;opacity:0.7">${pct}%</span>
                    <span class="srs-word-chip-remove" onclick="event.stopPropagation();srsRemoveTerm('${t.replace(/'/g, "\\'")}')">✕</span>
                  </div>`;
                })
                .join('')}
            </div>
          </div>`
          : '';

        // stats
        const totalKnown = Object.values(srsData).reduce((a, d) => a + d.known.length, 0);
        const totalCards = Object.values(srsData).reduce((a, d) => a + d.allSentences.length, 0);

        container.innerHTML = `
          <!-- Input -->
          <div class="srs-input-wrap">
            <div class="srs-input-label">Adicione uma palavra ou expressão para estudar</div>
            <div class="srs-input-row">
              <input class="srs-input" id="srs-input" type="text"
                placeholder="study, go to, I want to, however..."
                onkeydown="if(event.key==='Enter') srsAddTerm()">
              <button class="btn-srs-start" onclick="srsAddTerm()">Start →</button>
            </div>
            <div style="font-size:11px;color:var(--ink4);margin-top:10px;line-height:1.7">
              O sistema busca frases reais no seu banco interno, monta seu baralho e adapta a repetição ao seu desempenho.
            </div>
          </div>

          ${chipsHtml}

          ${
            terms.length
              ? `
          <!-- Stats overview -->
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;margin-bottom:32px">
            <div class="progress-stat"><div class="progress-stat-num">${terms.length}</div><div class="progress-stat-label">Termos ativos</div></div>
            <div class="progress-stat"><div class="progress-stat-num">${totalCards}</div><div class="progress-stat-label">Total de cartões</div></div>
            <div class="progress-stat" style="border-top-color:#2d6a4f"><div class="progress-stat-num" style="color:#2d6a4f">${totalKnown}</div><div class="progress-stat-label">Dominados</div></div>
            <div class="progress-stat" style="border-top-color:var(--gold)"><div class="progress-stat-num" style="color:var(--gold2)">${totalCards - totalKnown}</div><div class="progress-stat-label">Em progresso</div></div>
          </div>
          `
              : `
          <!-- Empty state -->
          <div style="background:var(--surface);border:1px solid var(--border);padding:48px 32px;text-align:center;margin-bottom:32px">
            <div style="font-size:40px;margin-bottom:16px">🔁</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:20px;color:var(--ink);margin-bottom:10px;font-style:italic">Sua fila está vazia.</div>
            <div style="font-size:13px;color:var(--ink4);max-width:340px;margin:0 auto;line-height:1.8">Digite uma palavra acima e o sistema vai gerar um baralho de estudo personalizado na hora.</div>
          </div>
          `
          }

          <!-- How it works -->
          <div style="background:var(--surface);border:1px solid var(--border);border-top:3px solid var(--red);overflow:hidden">
            <div style="padding:14px 20px;background:var(--bg2);border-bottom:1px solid var(--border);font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3)">Como o sistema funciona</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0">
              ${[
                ['🔍', 'Digite qualquer termo', 'Uma palavra, expressão ou chunk. O sistema busca exemplos de uso natural no banco interno.'],
                ['🃏', '5 cartões por rodada', 'Cada rodada mostra 5 frases com a palavra-alvo destacada em contexto real.'],
                ['✓ / ✗', 'Avalie você mesmo', '"Eu sei" reduz a repetição. "Não lembro" adiciona mais frases ao baralho.'],
                ['🔁', 'Se adapta a você', 'Dominou → 3 cartões removidos, 2 mantidos para revisão. Travou → 5 novas frases adicionadas.'],
              ]
                .map(
                  ([icon, title, desc]) => `
                <div style="padding:18px 20px;border-right:1px solid var(--border);border-bottom:1px solid var(--border)">
                  <div style="font-size:24px;margin-bottom:8px">${icon}</div>
                  <div style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:700;letter-spacing:0.5px;color:var(--ink);margin-bottom:4px">${title}</div>
                  <div style="font-size:12px;font-weight:300;color:var(--ink3);line-height:1.7">${desc}</div>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <!-- Phrase Catalog -->
          <div style="background:var(--surface);border:1px solid var(--border);border-top:3px solid var(--gold2);overflow:hidden;margin-top:24px">
            <div style="padding:14px 20px;background:var(--bg2);border-bottom:1px solid var(--border)">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
                <span style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--ink3)">Frases disponíveis no banco</span>
                <span style="font-size:11px;color:var(--ink4)">Digite qualquer uma dessas no campo acima para começar</span>
              </div>
              <input id="srs-catalog-search" type="text" placeholder="Buscar no catálogo... ex: kn, feel, i can't"
                oninput="srsCatalogFilter(this.value)"
                style="width:100%;box-sizing:border-box;background:var(--bg);border:1px solid var(--border);color:var(--ink);font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:500;letter-spacing:0.3px;padding:8px 12px;outline:none;transition:border-color 0.15s"
                onfocus="this.style.borderColor='var(--red)'" onblur="this.style.borderColor='var(--border)'">
              <div id="srs-catalog-nomatch" style="display:none;font-size:12px;color:var(--ink4);font-style:italic;padding:8px 0 0">Nenhuma expressão encontrada.</div>
            </div>
              <div data-srs-cat id="srs-cat-1" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#c0392b;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#c0392b"></span>
                  Verbos e expressões essenciais
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">study</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">work</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">go</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">get</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">make</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">take</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">think</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">know</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">want</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">need</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">feel</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">give</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">look</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">turn</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">come</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">remember</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">end up</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">figure out</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i want to</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">have been</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">worth</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">most likely</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">would you</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i can sense</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i've been</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">be quite</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">need to fill</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">so much</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">lead to</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">point</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">point in getting</span></div>
              </div>
              <div data-srs-cat id="srs-cat-2" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#5c7a9e;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#5c7a9e"></span>
                  Conectores e advérbios
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">however</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">although</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">therefore</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">because</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">actually</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">just</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">even</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">still</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">ages ago</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">upon us</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">far from me</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">lot of time</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">takes it much longer</span></div>
              </div>
              <div data-srs-cat id="srs-cat-2b" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#a0664a;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#a0664a"></span>
                  Expressões com sentido
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">lead to</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">sound like</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">get mad at</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">freak someone out</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">some kind of</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">once</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">in shape</span></div>
              </div>
              <div data-srs-cat id="srs-cat-2c" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#7a5c8a;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#7a5c8a"></span>
                  Through / Though / Throughout
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">through</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">though</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">throughout</span></div>
              </div>
              <div data-srs-cat id="srs-cat-2d" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#3e7a6b;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#3e7a6b"></span>
                  Capturadas em mangá
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">onto</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">all along</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">ahold of</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">look into</span></div>
              </div>
              <div data-srs-cat id="srs-cat-2e" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#8a6a3e;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#8a6a3e"></span>
                  Capturadas em livro
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">does it matter</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">across</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">got up</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">headed over</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">left off</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">briefly</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">began to</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">caught</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">soundlessly</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">surrounded</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">unhurried</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">as if it</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">which</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">covered</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">so often</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">far-off</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">scurrying</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">themselves</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">bleak</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">place alongside</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">made into</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">agree that</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">at least</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">almost</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">it seems</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">warned</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">either</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">better than</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">wish</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">swear</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">resemblance</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">uncanny</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">eerie</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">quota</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">surpass</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">bite</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">chew</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">swallow</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">there are</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">which will</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">above</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">them up</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i'd like</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">sounds good</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">piece of cake</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">call it a day</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i'm running a little late</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">take me away</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">just keep</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">lures me in</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">another one</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">outta time</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">only real</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i knew</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">never lie</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">unparalleled</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">held to</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">all over</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">these</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">establishing</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">the most</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">thrive</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">that's gross</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">even better</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">regrettable</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">enough with that</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">this sucks</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">so gloomy</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">making it worse</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">complain so much</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">perhaps</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">look alive</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">not sure</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">would enjoy</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">around</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">weird stuff</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">howling wind</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">where's it even</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">shivering</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">big hair dryer</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">echoey</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">bring a ton</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">you'll</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">there any meaning</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">creepy stuff</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i see</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">stain on the wall</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">almost like</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">knock'em out</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">muscleheads</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">gets you down</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">lot too</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">refreshing</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">weaknesses</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">in a sense</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i've gotten</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">to be proud of</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">are but tools</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">meaningless</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">but prey</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">grow</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">backbone</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i could ask</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">look very close</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">somewhat</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">kinda freaky</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">their shapes</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">some ways</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">are there</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">we've been</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">hassle</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">tough</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">ailment</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">rubs</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">ran outta</span></div>
              </div>
              <div data-srs-cat id="srs-cat-2g" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#3e5c8a;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#3e5c8a"></span>
                  Capturadas em jogo
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">screwed up</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">call of the debt</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">amends</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">spoke of</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">spill it</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">who're</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">don't even bother</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">large one</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">gotten into him</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">briefcase</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">meant</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">oddly calming</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">prolly</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">quite</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">totes busted</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">busting</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">still each</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">splitting it</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">bring down</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">bothered</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">as well</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">mull it over</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">lay low</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">that seems likely</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">means</span></div>
              </div>
              <div data-srs-cat id="srs-cat-3" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#2d6a4f;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#2d6a4f"></span>
                  Expressões nativas do dia a dia
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">no worries</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">take it easy</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">you're good</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">hang tight</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">rest easy</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">no way</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">for real</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">that's wild</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">fair enough</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i got you</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">you've got this</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">that tracks</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i mean</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">to be honest</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">at the end of the day</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">long story short</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">either way</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">on top of that</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">gotta</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">kinda</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">you've gotta be kidding me</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">give me a break</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">what's the deal with</span></div>
              </div>
              <div data-srs-cat id="srs-cat-4" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#7b5ea7;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#7b5ea7"></span>
                  Expressões de filmes
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i have a bad feeling about this</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">we're not so different</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">it's not over yet</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">you had one job</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">plot twist</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">against all odds</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">the plot thickens</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">it's now or never</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">there's no turning back</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">this changes everything</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">we do this together</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i didn't sign up for this</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">this is personal</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">we're running out of time</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">this ends now</span></div>
              </div>
              <div data-srs-cat id="srs-cat-5" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#8b3a3a;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#8b3a3a"></span>
                  Horror / tensão
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">something's wrong here</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i need to get out</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">don't make a sound</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">it's right behind me</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i can't look back</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">keep moving</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">there's no way out</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">stay hidden</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i shouldn't be here</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">something is watching me</span></div>
              </div>
              <div data-srs-cat id="srs-cat-6" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#6b5c3e;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#6b5c3e"></span>
                  RPG de investigação
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">what do you make of this</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">it doesn't add up</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">there's more to this than meets the eye</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">follow the lead</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">what are you hiding</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">this changes the picture</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i need answers</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">piece it together</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">trust no one</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">something doesn't feel right</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">ring a bell</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">mull it over</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">plenty of questions</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">lost while</span></div>
              </div>
              <div data-srs-cat id="srs-cat-6b" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#5a5a8a;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#5a5a8a"></span>
                  Gírias e registros informais
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">be a cunt</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">holy cats</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">what're</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">get 'im</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">even mean</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">outta love</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">ma'am</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">don't even bother</span></div>
              </div>
              <div data-srs-cat id="srs-cat-6c" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#6b4a2a;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#6b4a2a"></span>
                  Expressões de tempo e situação
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">send-off</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">fully fledged</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">tuned up</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">turned up</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">warmth crosses</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">that bed</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">what else</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">agree that</span></div>
              <div data-srs-cat id="srs-cat-7" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#3a6b5c;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#3a6b5c"></span>
                  Aventura / RPG / jornada
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">we have to keep going</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">there's still time</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i won't let you down</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">this is our only chance</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">we came too far to stop now</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">stand your ground</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">it falls to us</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i owe you my life</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">whatever it takes</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">the journey ends here</span></div>
              </div>
              <div data-srs-cat id="srs-cat-8" style="border-bottom:1px solid var(--border);padding:16px 20px">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#4a6b8b;margin-bottom:10px;display:flex;align-items:center;gap:8px">
                  <span data-srs-pill style="display:inline-block;width:16px;height:2px;background:#4a6b8b"></span>
                  Diálogo social / slice of life
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px"><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i can tell something's on your mind</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">you can be honest with me</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">we're in this together</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">don't push yourself</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">that's not like you</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">i believe in you</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">say something, anything</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">what's gotten into you</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">you've changed</span><span data-srs-pill style="font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:500;color:var(--ink3);background:var(--bg2);border:1px solid var(--border);padding:4px 10px;line-height:1.4;display:inline-block">this is who i am</span></div>
              </div>
            <div style="padding:12px 20px;background:var(--bg2);font-size:11px;color:var(--ink4);text-align:center;line-height:1.8">
              O banco cresce conforme novas entradas são adicionadas ao código · Qualquer termo acima pode ser digitado no campo de busca para iniciar uma sessão
            </div>
          </div>
`;

        setTimeout(() => {
          const inp = document.getElementById('srs-fb-sentence');
          if (inp) {
            inp.focus();
            inp.onkeydown = (e) => {
              if (e.key === 'Enter') srsAddFallbackSentence();
            };
          }
        }, 80);
      }

      function srsAddFallbackSentence() {
        const term = srsState.fallbackTerm;
        const sInp = document.getElementById('srs-fb-sentence');
        const ptInp = document.getElementById('srs-fb-pt');
        if (!sInp) return;
        const s = sInp.value.trim();
        if (!s) return;
        const pt = (ptInp && ptInp.value.trim()) || '';

        if (!srsState.fallbackDraftSentences) srsState.fallbackDraftSentences = [];

        const entry = { s, t: term, pt };

        if (!srsData[term]) {
          srsState.fallbackDraftSentences.push(entry);
        } else {
          if (!srsData[term].userSentences) srsData[term].userSentences = [];
          srsData[term].userSentences.push(entry);
          srsSaveData(srsData);
        }

        sInp.value = '';
        if (ptInp) ptInp.value = '';
        renderSRSFallback();
        setTimeout(() => {
          const inp = document.getElementById('srs-fb-sentence');
          if (inp) inp.focus();
        }, 60);
      }

      function srsRemoveFallbackSentence(idx) {
        const term = srsState.fallbackTerm;
        if (srsData[term]) {
          if (!srsData[term].userSentences) srsData[term].userSentences = [];
          srsData[term].userSentences.splice(idx, 1);
          saveSRSDataAndKeepActive(term);
          srsSaveData(srsData);
        } else if (srsState.fallbackDraftSentences) {
          srsState.fallbackDraftSentences.splice(idx, 1);
        }
        renderSRSFallback();
      }

      // keep active/allSentences in sync after removing a user sentence
      function saveSRSDataAndKeepActive(term) {
        const d = srsData[term];
        if (!d) return;
        if (!d.userSentences) d.userSentences = [];
        const validSentences = new Set(d.userSentences.map((x) => x.s));
        d.allSentences = d.allSentences.filter((x) => x.t !== term || validSentences.has(x.s) || SRS_BANK_HAS_SENTENCE(x.s));
        d.active = d.active.filter((s) => d.allSentences.some((x) => x.s === s));
      }

      function SRS_BANK_HAS_SENTENCE(sentence) {
        return Object.values(SRS_BANK)
          .flat()
          .some((x) => x.s === sentence);
      }

      function srsAddTerm() {
        const input = document.getElementById('srs-input');
        if (!input) return;
        const raw = input.value;
        const term = srsNormalise(raw);
        if (!term) return;

        // already tracked — just resume/start it
        if (srsData[term]) {
          input.value = '';
          srsStartSession(term);
          return;
        }

        const found = srsFindSentences(raw);

        if (!found.length) {
          // unknown term — send to fallback flow so the user can add their own sentences
          input.value = '';
          srsState.fallbackTerm = term;
          srsState.view = 'fallback';
          srsState.fallbackDraftSentences = [];
          renderSRSFallback();
          scrollToCIContent();
          return;
        }

        srsData[term] = {
          term,
          allSentences: [...found],
          active: found.slice(0, 5).map((s) => s.s),
          known: [],
          unknown: [],
          cyclesDone: 0,
          addedBatches: 1,
          userSentences: [],
        };
        srsSaveData(srsData);

        input.value = '';
        srsStartSession(term);
      }

      function srsStudyFallbackSentences() {
        const term = srsState.fallbackTerm;
        const draft = srsState.fallbackDraftSentences || [];

        if (!srsData[term]) {
          srsData[term] = {
            term,
            allSentences: [...draft],
            active: draft.map((s) => s.s),
            known: [],
            unknown: [],
            cyclesDone: 0,
            addedBatches: 0,
            userSentences: [...draft],
          };
          srsSaveData(srsData);
        } else {
          // ensure userSentences are reflected in allSentences/active
          const d = srsData[term];
          if (!d.userSentences) d.userSentences = [];
          d.userSentences.forEach((entry) => {
            if (!d.allSentences.some((x) => x.s === entry.s)) d.allSentences.push(entry);
            if (!d.active.includes(entry.s)) d.active.push(entry.s);
          });
          srsSaveData(srsData);
        }

        srsState.fallbackDraftSentences = [];
        srsStartSession(term);
      }

      function srsRemoveTerm(term) {
        if (!confirm('Remove "' + term + '" from your queue?')) return;
        delete srsData[term];
        srsSaveData(srsData);
        renderSRSHome();
      }

      // ── SESSION ──
      function srsStartSession(term) {
        const d = srsData[term];
        if (!d) return;

        // guard: empty active deck (e.g. legacy term with no real sentences)
        if (!d.active || !d.active.length) {
          srsState.fallbackTerm = term;
          srsState.view = 'fallback';
          renderSRSFallback();
          scrollToCIContent();
          return;
        }

        // build this round's queue from active list
        srsState.activeTerm = term;
        srsState.queue = d.active.map((s) => {
          const match = d.allSentences.find((x) => x.s === s);
          return match || { s, t: term };
        });
        srsState.idx = 0;
        srsState.flipped = false;
        srsState.sessionKnown = 0;
        srsState.sessionUnknown = 0;
        srsState.view = 'session';
        AudioEngine.stop();
        renderSRSSession();
        scrollToCIContent();
      }

      function renderSRSSession() {
        const container = srsGetContainer();
        const term = srsState.activeTerm;
        const d = srsData[term];
        const queue = srsState.queue;
        const idx = srsState.idx;
        const total = queue.length;

        if (idx >= total) {
          renderSRSComplete();
          return;
        }

        const card = queue[idx];
        const overallPct = d.allSentences.length ? Math.round((d.known.length / d.allSentences.length) * 100) : 0;

        function highlightTarget(sentence, target) {
          if (!target) return sentence;
          const safe = target.replace(/[\[\]\{\}\(\)\*\+\?\^\$\.\|\\]/g, '\\$&');
          return sentence.replace(new RegExp('(' + safe + ')', 'gi'), '<strong style="color:var(--red2);border-bottom:2px solid rgba(139,26,26,0.35)">$1</strong>');
        }

        function buildMeaningText(c) {
          if (c.hint) return c.hint;
          if (c.pt) return 'A palavra <strong>"' + c.t + '"</strong> nesta frase corresponde ao sentido expresso na tradução acima.';
          return 'Observe como <strong>"' + c.t + '"</strong> é usado nesta frase - o contexto ajuda a fixar o significado.';
        }

        const pips = queue
          .map((_, i) => {
            const cls = i < idx ? (d.known.includes(queue[i]?.s) ? 'known' : 'unknown') : i === idx ? 'active' : '';
            return '<div class="srs-pip ' + cls + '"></div>';
          })
          .join('');

        const flipped = srsState.flipped;
        const cardText = highlightTarget(card.s, card.t);
        const safeSentence = card.s.replace(/'/g, "\\'");
        const audioSrcArg = card.audio ? "'" + card.audio.replace(/'/g, "\\'") + "'" : 'null';
        const mediaHtml =
          (card.img ? '<img src="' + card.img + '" style="max-width:100%;max-height:220px;object-fit:contain;margin-bottom:16px;border:1px solid var(--border)">' : '') +
          (card.gif ? '<img src="' + card.gif + '" style="max-width:100%;max-height:220px;object-fit:contain;margin-bottom:16px;border:1px solid var(--border)">' : '') +
          (card.video ? '<video src="' + card.video + '" controls style="max-width:100%;max-height:220px;margin-bottom:16px;border:1px solid var(--border)" onclick="event.stopPropagation()"></video>' : '');

        container.innerHTML =
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:10px">' +
          '<button class="btn-scene-nav" onclick="srsState.view=\'home\';renderSRSHome();AudioEngine.stop()">← Fila</button>' +
          '<div style="text-align:center">' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:18px;font-weight:900;letter-spacing:1px;color:var(--ink)">' +
          term +
          '</div>' +
          '<div style="font-size:10px;color:var(--ink4);font-family:\'Barlow Condensed\',sans-serif;letter-spacing:1.5px;text-transform:uppercase">' +
          d.active.length +
          ' cartões ativos · ' +
          overallPct +
          '% dominados</div>' +
          '</div>' +
          '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:12px;font-weight:700;color:var(--ink4)">' +
          (idx + 1) +
          ' / ' +
          total +
          '</div>' +
          '</div>' +
          '<div class="srs-progress-strip">' +
          pips +
          '</div>' +
          '<div class="srs-card-wrap ' +
          (flipped ? 'flipped' : '') +
          '" id="srs-card" onclick="srsFlipCard()">' +
          '<div class="srs-card-inner" id="srs-card-inner">' +
          '<div class="srs-card-front" style="background:var(--surface);display:flex;flex-direction:column">' +
          '<div style="background:var(--red2);padding:12px 20px;display:flex;align-items:center;justify-content:space-between">' +
          '<span style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.6)">Card ' +
          (idx + 1) +
          ' of ' +
          total +
          '</span>' +
          '<span style="font-family:\'Barlow Condensed\',sans-serif;font-size:9px;font-weight:800;letter-spacing:1px;color:#fff;background:rgba(255,255,255,0.15);padding:2px 8px">' +
          term.toUpperCase() +
          '</span>' +
          '</div>' +
          '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:36px 32px;text-align:center">' +
          '<div style="font-family:\'Libre Caslon Text\',\'Playfair Display\',serif;font-size:24px;color:var(--ink);line-height:1.7;margin-bottom:20px">' +
          cardText +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">' +
          '<button style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 20px;font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;transition:all 0.15s"' +
          " onmouseover=\"this.style.borderColor='var(--red)';this.style.color='var(--red)'\"" +
          " onmouseout=\"this.style.borderColor='var(--border)';this.style.color='var(--ink3)'\"" +
          ' onclick="event.stopPropagation();srsSpeakCard(\'' +
          safeSentence +
          "', null, 'srs-audio-clock-front')\" id=\"srs-audio-btn\">" +
          '▶ Listen' +
          '</button>' +
          '<span id="srs-audio-clock-front" style="font-family:\'Barlow Condensed\',sans-serif;font-size:11px;color:var(--ink4);align-self:center">' +
          '</span>' +
          '<button style="background:var(--red);border:1px solid var(--red);color:#fff;padding:8px 22px;font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;transition:all 0.15s"' +
          " onmouseover=\"this.style.background='var(--red2)';this.style.borderColor='var(--red2)'\"" +
          " onmouseout=\"this.style.background='var(--red)';this.style.borderColor='var(--red)'\"" +
          ' onclick="event.stopPropagation();srsFlipCard()">' +
          'Virar card →' +
          '</button>' +
          '</div>' +
          '</div>' +
          '<div style="padding:12px 20px;border-top:1px solid var(--border);text-align:center;font-size:11px;color:var(--ink4);font-family:\'Barlow Condensed\',sans-serif;letter-spacing:1px;text-transform:uppercase;cursor:pointer"' +
          ' onclick="event.stopPropagation();srsFlipCard()">' +
          'Toque aqui ou no card para avaliar sua compreensão' +
          '</div>' +
          '</div>' +
          '<div class="srs-card-back" style="background:var(--surface);display:flex;flex-direction:column">' +
          '<div style="background:var(--ink);padding:12px 20px;display:flex;align-items:center;justify-content:space-between">' +
          '<span style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.5)">Você sabia?</span>' +
          '</div>' +
          '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:36px 32px;text-align:center">' +
          mediaHtml +
          '<div style="font-family:\'Libre Caslon Text\',\'Playfair Display\',serif;font-size:24px;color:var(--ink);line-height:1.7;margin-bottom:16px;font-style:italic">' +
          (card.pt || cardText) +
          '</div>' +
          '<div style="font-size:13px;color:var(--ink3);line-height:1.6;margin-bottom:20px">' +
          buildMeaningText(card) +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">' +
          '<button style="background:transparent;border:1px solid var(--border);color:var(--ink3);padding:8px 20px;font-family:\'Barlow Condensed\',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;transition:all 0.15s"' +
          " onmouseover=\"this.style.borderColor='var(--red)';this.style.color='var(--red)'\"" +
          " onmouseout=\"this.style.borderColor='var(--border)';this.style.color='var(--ink3)'\"" +
          ' onclick="event.stopPropagation();srsSpeakCard(\'' +
          safeSentence +
          "', " +
          audioSrcArg +
          ", 'srs-audio-clock-back')\">" +
          '▶ Ouvir novamente' +
          '</button>' +
          '<span id="srs-audio-clock-back" style="font-family:\'Barlow Condensed\',sans-serif;font-size:11px;color:var(--ink3);align-self:center">' +
          '</span>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '<div class="srs-rate-row" style="' +
          (flipped ? '' : 'visibility:hidden') +
          '">' +
          '<button class="btn-srs-unknown" id="srs-btn-unknown" onclick="srsRate(\'unknown\')" ' +
          (!flipped ? 'disabled' : '') +
          '>' +
          '✗ Não lembro' +
          '<span>Preciso de mais exposição</span>' +
          '</button>' +
          '<button class="btn-srs-known" id="srs-btn-known" onclick="srsRate(\'known\')" ' +
          (!flipped ? 'disabled' : '') +
          '>' +
          '✓ Eu sei' +
          '<span>Reduzir repetição</span>' +
          '</button>' +
          '</div>' +
          '<div style="font-size:11px;color:var(--ink4);text-align:center;margin-top:-8px">' +
          (flipped ? 'Escolha sua avaliação para continuar' : 'Leia a frase. Você entendeu naturalmente a palavra destacada?') +
          '</div>';
      }

      function srsFlipCard() {
        srsState.flipped = !srsState.flipped;
        if (srsState.flipped) {
          const card = srsState.queue[srsState.idx];
          srsSpeakCard(card.s, card.audio || null);
        }
        renderSRSSession();
      }
      if (srsState.flipped) {
        const card = srsState.queue[srsState.idx];
        AudioEngine.speak(card.s, () => {});
      }
      function srsSyncCardHeight() {
        const inner = document.getElementById('srs-card-inner');
        if (!inner) return;
        const front = inner.querySelector('.srs-card-front');
        const back = inner.querySelector('.srs-card-back');
        if (!front || !back) return;
        const h = Math.max(front.scrollHeight, back.scrollHeight, 280);
        inner.style.minHeight = h + 'px';
      }

      function srsSpeakCard(text, audioSrc, clockId) {
        AudioEngine.stop();
        if (clockId) acStopElapsed(clockId, true);
        if (audioSrc) {
          const a = new Audio(audioSrc);
          if (clockId) {
            a.addEventListener('ended', () => acStopElapsed(clockId, true));
            acBindRealAudio(clockId, a);
          }
          a.play();
        } else if (clockId) {
          acStartElapsed(clockId);
          AudioEngine.speak(text, () => acStopElapsed(clockId, true));
        } else {
          AudioEngine.speak(text, () => {});
        }
      }

      function srsRate(rating) {
        const term = srsState.activeTerm;
        const d = srsData[term];
        const card = srsState.queue[srsState.idx];

        if (rating === 'known') {
          srsState.sessionKnown++;
          if (!d.known.includes(card.s)) d.known.push(card.s);
          d.unknown = d.unknown.filter((s) => s !== card.s);
        } else {
          srsState.sessionUnknown++;
          if (!d.unknown.includes(card.s)) d.unknown.push(card.s);
        }

        d.cyclesDone = (d.cyclesDone || 0) + (srsState.idx === srsState.queue.length - 1 ? 1 : 0);
        srsSaveData(srsData);

        AudioEngine.stop();

        // flash feedback before advancing
        const inner = document.getElementById('srs-card-inner');
        const btnKnown = document.getElementById('srs-btn-known');
        const btnUnknown = document.getElementById('srs-btn-unknown');
        if (btnKnown) btnKnown.disabled = true;
        if (btnUnknown) btnUnknown.disabled = true;

        if (inner) {
          inner.classList.add(rating === 'known' ? 'srs-flash-known' : 'srs-flash-unknown');
          setTimeout(() => {
            srsState.flipped = false;
            srsState.idx++;
            renderSRSSession();
            scrollToCIContent();
          }, 200);
        } else {
          srsState.flipped = false;
          srsState.idx++;
          renderSRSSession();
          scrollToCIContent();
        }
      }

      // ── SESSION COMPLETE + ADAPTIVE LOGIC ──
      function renderSRSComplete() {
        const term = srsState.activeTerm;
        const d = srsData[term];
        const total = srsState.queue.length;
        const known = srsState.sessionKnown;
        const unknown = srsState.sessionUnknown;
        const pct = total ? Math.round((known / total) * 100) : 0;
        const dominated = pct >= 80;

        // ── ADAPTIVE LOGIC ──
        if (dominated) {
          // Remove 3 mastered cards from active, keep 2 as periodic review
          const mastered = d.active.filter((s) => d.known.includes(s));
          const toRemove = mastered.slice(0, Math.min(3, mastered.length));
          d.active = d.active.filter((s) => !toRemove.includes(s));
          // ensure at least 2 stay in active for periodic review
          if (d.active.length < 2 && toRemove.length > 0) {
            d.active.push(toRemove[0]);
          }
        } else {
          // Add 5 new sentences the user hasn't seen yet
          const seen = new Set(d.allSentences.map((x) => x.s));
          const unseenFromBank = srsFindSentences(term).filter((x) => !seen.has(x.s));
          const toAdd = unseenFromBank.slice(0, 5);
          if (toAdd.length) {
            toAdd.forEach((x) => {
              d.allSentences.push(x);
              d.active.push(x.s);
            });
            d.addedBatches = (d.addedBatches || 0) + 1;
          } else {
            // recycle unknown sentences
            const recycled = d.unknown.slice(0, 5);
            recycled.forEach((s) => {
              if (!d.active.includes(s)) d.active.push(s);
            });
          }
        }
        srsSaveData(srsData);

        const overallPct = d.allSentences.length ? Math.round((d.known.length / d.allSentences.length) * 100) : 0;
        const container = srsGetContainer();

        const adaptMsg = dominated
          ? `<div style="background:rgba(45,106,79,0.08);border:1px solid rgba(45,106,79,0.3);border-left:3px solid #2d6a4f;padding:12px 18px;font-size:13px;color:#2d6a4f;line-height:1.7;margin-bottom:20px">
              ✓ <strong>Reduzindo exposição:</strong> 3 cartões dominados removidos do baralho ativo. 2 mantidos para revisão periódica. Bom trabalho.
             </div>`
          : `<div style="background:var(--red-dim);border:1px solid rgba(139,26,26,0.25);border-left:3px solid var(--red);padding:12px 18px;font-size:13px;color:var(--red2);line-height:1.7;margin-bottom:20px">
              🔁 <strong>Aumentando exposição:</strong> 5 novas frases adicionadas ao seu baralho para "${term}". Continue — a repetição é o motor.
             </div>`;

        const msg = pct === 100 ? 'Rodada perfeita. Você reconheceu cada frase naturalmente.' : pct >= 80 ? 'Desempenho forte. O padrão está se tornando automático.' : pct >= 50 ? 'Bom esforço. O sistema adicionou mais exposição.' : 'Tudo bem — são padrões novos. Mais frases foram adicionadas à fila. A repetição vai fazer o trabalho.';

        container.innerHTML = `
          <button class="btn-scene-nav" onclick="srsState.view='home';renderSRSHome();AudioEngine.stop()" style="margin-bottom:20px">← Voltar à fila</button>

          ${adaptMsg}

          <div class="srs-complete">
            <div class="srs-complete-num" style="color:${pct >= 80 ? '#2d6a4f' : 'var(--red)'}">${pct}%</div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--ink4);text-transform:uppercase;margin-bottom:10px">${known} of ${total} known · "${term}"</div>
            <div style="font-family:'Libre Caslon Text', 'Playfair Display',serif;font-size:16px;font-style:italic;color:var(--ink2);max-width:380px;margin:0 auto 24px;line-height:1.7">${msg}</div>

            <!-- breakdown -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:300px;margin:0 auto 28px">
              <div style="background:rgba(45,106,79,0.08);border:1px solid rgba(45,106,79,0.2);padding:14px 10px;text-align:center">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:32px;font-weight:900;color:#2d6a4f;line-height:1">${known}</div>
                <div style="font-size:9px;font-weight:700;letter-spacing:1.5px;color:#2d6a4f;text-transform:uppercase;font-family:'Barlow Condensed',sans-serif;margin-top:3px">Aprendi</div>
              </div>
              <div style="background:var(--red-dim);border:1px solid rgba(139,26,26,0.15);padding:14px 10px;text-align:center">
                <div style="font-family:'Barlow Condensed',sans-serif;font-size:32px;font-weight:900;color:var(--red);line-height:1">${unknown}</div>
                <div style="font-size:9px;font-weight:700;letter-spacing:1.5px;color:var(--red2);text-transform:uppercase;font-family:'Barlow Condensed',sans-serif;margin-top:3px">Aprendendo</div>
              </div>
            </div>

            <!-- overall progress bar -->
            <div style="margin-bottom:20px">
              <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink4);font-family:'Barlow Condensed',sans-serif;letter-spacing:1px;margin-bottom:6px">
                <span>Domínio geral: ${term}</span>
                <span>${overallPct}%</span>
              </div>
              <div style="height:6px;background:var(--border);overflow:hidden;border-radius:3px">
                <div style="height:100%;width:${overallPct}%;background:${overallPct >= 80 ? '#2d6a4f' : 'var(--red)'};transition:width 0.6s ease;border-radius:3px"></div>
              </div>
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn-srs-start" onclick="srsStartSession('${term.replace(/'/g, "\\'")}')" style="background:var(--red);padding:12px 24px">
                Praticar novamente
              </button>
              <button class="btn-scene-nav" onclick="srsState.view='home';renderSRSHome()">
                ← Fila
              </button>
            </div>
          </div>

          <!-- ── PRATIQUE MAIS — SELEÇÃO ADAPTATIVA (Improvement 6A) ── -->
          <div style="margin-top:8px">
            <div style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--ink);margin-bottom:4px">🎮 Pratique mais</div>
            <div style="font-size:12px;color:var(--ink4);margin-bottom:10px">O sistema escolhe automaticamente o melhor formato com base no seu histórico com "${term}".</div>
            <div id="srs-practice-content"></div>
          </div>`;

        // Improvement 6A: per-item adaptive flow decides the game, not a fixed tab sequence
        srsPracticeState.term = term;
        srsPracticeState.gap = null;
        srsPracticeState.reverse = null;
        srsPracticeState.free = null;
        setTimeout(() => srsStartAdaptiveFlow(term), 0);
      }

