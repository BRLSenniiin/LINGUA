// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 02 "Alimentos e bebidas"
// Depende de: dados/missing-meaning-jogo01-dados.js (objetos da Fase 1),
//             dados/missing-meaning-fase02-dados.js (alimentos e frases) e
//             js/missing-meaning-jogo01.js (cabeçalho, abas e funções de apoio).
//
// Como a fase funciona:
// - Cada partida tem 6 desafios, um de cada vez, das frases mais fáceis para as mais difíceis.
// - O desafio é uma situação escrita em português com 2 espaços vazios (tracejados).
//   Uma resposta é um objeto aprendido na Fase 1 e a outra é um alimento/bebida novo.
// - Embaixo há 9 alternativas em inglês (as 2 certas + 7 erradas, embaralhadas).
//   O inglês só aparece nas alternativas e nas respostas.
// - Toque numa alternativa para ela ir ao espaço vazio ativo. Toque num espaço preenchido
//   para devolver a palavra. No computador também dá para arrastar a palavra até o espaço.
// - "Conferir" (liberado com os 2 espaços cheios): a resposta certa trava em verde, a errada
//   volta para o banco e dá para tentar de novo. Quando as 2 estão certas, aparece o que o
//   jogador aprendeu (imagem, inglês e português) e o botão do próximo desafio.
// - O resultado conta em quantos desafios o jogador acertou as 2 de primeira.
// Chamada pelo corpo da tela em renderCIMissingMeaning (js/missing-meaning-jogo01.js).
// ═══════════════════════════════════════════════════════════════════

const MMJ2_STORE_KEY = 'lingua-mmj02-v1';

let mmj2 = null; // estado da partida da Fase 2 (null = ainda não começou)
let mmj2Drag = null; // posição (no banco) da palavra arrastada

function mmj2Ler() {
  try {
    return JSON.parse(localStorage.getItem(MMJ2_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function mmj2Gravar(d) {
  try {
    localStorage.setItem(MMJ2_STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}

function mmj2Fase() {
  return MMJ_FASES[1];
}

// Sorteia as frases da partida: prefere as menos vistas, nunca repete uma resposta
// dentro da mesma partida, e ordena das mais fáceis para as mais difíceis.
function mmj2NovaPartida() {
  const stats = mmj2Ler().frases || {};
  const candidatas = MMJ_F2_FRASES.map((f) => ({ f, peso: ((stats[f.id] && stats[f.id].vistas) || 0) + Math.random() * 1.5 })).sort(
    (a, b) => a.peso - b.peso
  );
  const escolhidas = [];
  const usadas = {};
  candidatas.forEach((c) => {
    if (escolhidas.length >= mmj2Fase().desafios) return;
    if (c.f.resp.some((r) => usadas[r])) return;
    c.f.resp.forEach((r) => (usadas[r] = true));
    escolhidas.push(c.f);
  });
  escolhidas.sort((a, b) => a.dif - b.dif || Math.random() - 0.5);
  const desafios = escolhidas.map((f) => {
    const erradas = mmjEmbaralhar(f.dist).slice(0, 7);
    return {
      f,
      banco: mmjEmbaralhar(f.resp.concat(erradas)), // 9 alternativas (ids "en")
      slots: [null, null], // palavra (id "en") em cada espaço vazio
      travada: [false, false],
      ativo: 0,
      resolvido: false,
      tentativas: 0,
    };
  });
  mmj2 = {
    desafios,
    idx: 0,
    primeira: 0, // desafios com as 2 certas na primeira conferência
    errou: {}, // palavra (id) -> true se errou na primeira conferência
    aviso: '',
    erroSlots: [false, false],
    fim: false,
  };
}

function mmj2D() {
  return mmj2.desafios[mmj2.idx];
}

function mmj2LimparAviso() {
  mmj2.aviso = '';
  mmj2.erroSlots = [false, false];
}

function mmj2ProximoVazio(d) {
  for (let i = 0; i < 2; i++) if (d.slots[i] === null && !d.travada[i]) return i;
  return -1;
}

function mmj2Colocar(posBanco, alvo) {
  const d = mmj2D();
  const id = d.banco[posBanco];
  if (d.slots.indexOf(id) >= 0) return; // já está num espaço
  let i = alvo;
  if (i === undefined || i === null || d.travada[i]) i = d.slots[d.ativo] === null && !d.travada[d.ativo] ? d.ativo : mmj2ProximoVazio(d);
  if (i < 0 || d.travada[i]) return;
  d.slots[i] = id;
  const prox = mmj2ProximoVazio(d);
  d.ativo = prox >= 0 ? prox : i;
}

function mmj2Escolher(posBanco) {
  if (!mmj2 || mmj2.fim || mmj2D().resolvido) return;
  mmj2LimparAviso();
  mmj2Colocar(posBanco);
  renderCIMissingMeaning();
}

function mmj2ToqueLacuna(i) {
  if (!mmj2 || mmj2.fim) return;
  const d = mmj2D();
  if (d.resolvido || d.travada[i]) return;
  mmj2LimparAviso();
  if (d.slots[i] !== null) d.slots[i] = null; // devolve a palavra ao banco
  d.ativo = i;
  renderCIMissingMeaning();
}

// Arrastar e soltar (computador)
function mmj2ArrastarInicio(ev, posBanco) {
  if (!mmj2 || mmj2.fim || mmj2D().resolvido) return ev.preventDefault();
  mmj2Drag = posBanco;
  try {
    ev.dataTransfer.setData('text/plain', String(posBanco));
    ev.dataTransfer.effectAllowed = 'move';
  } catch (e) {}
}
function mmj2Soltar(ev, i) {
  ev.preventDefault();
  if (mmj2Drag === null || !mmj2 || mmj2.fim || mmj2D().resolvido) return;
  const pos = mmj2Drag;
  mmj2Drag = null;
  mmj2LimparAviso();
  const d = mmj2D();
  if (d.travada[i]) return;
  mmj2Colocar(pos, i);
  renderCIMissingMeaning();
}

function mmj2Conferir() {
  if (!mmj2 || mmj2.fim) return;
  const d = mmj2D();
  if (d.resolvido) return;
  const livres = [0, 1].filter((i) => !d.travada[i]);
  if (livres.some((i) => d.slots[i] === null)) return;
  mmj2LimparAviso();
  const primeiraVez = d.tentativas === 0;
  const resp = d.f.resp;
  // palavras certas, mas na ordem trocada (só quando as 2 estão livres)
  const trocadas = livres.length === 2 && d.slots[0] === resp[1] && d.slots[1] === resp[0];
  let erradas = 0;
  livres.forEach((i) => {
    if (d.slots[i] === resp[i]) {
      d.travada[i] = true;
    } else {
      erradas++;
      mmj2.errou[resp[i]] = true;
      mmj2.erroSlots[i] = true;
      d.slots[i] = null; // volta para o banco
    }
  });
  d.tentativas++;
  if (erradas === 0) {
    d.resolvido = true;
    if (primeiraVez) mmj2.primeira++;
  } else {
    const prox = mmj2ProximoVazio(d);
    d.ativo = prox >= 0 ? prox : 0;
    if (trocadas) mmj2.aviso = 'Você escolheu as palavras certas, mas a ordem está trocada. Releia a frase e veja qual vai em cada espaço.';
    else if (erradas === 2) mmj2.aviso = 'Nenhuma das duas serve nesta situação. Releia a frase com calma e tente de novo.';
    else mmj2.aviso = 'Uma das respostas estava certa e ficou travada em verde. A outra voltou para você tentar de novo.';
  }
  renderCIMissingMeaning();
}

function mmj2Proximo() {
  if (!mmj2 || mmj2.fim || !mmj2D().resolvido) return;
  mmj2LimparAviso();
  if (mmj2.idx + 1 >= mmj2.desafios.length) mmj2Concluir();
  else mmj2.idx++;
  renderCIMissingMeaning();
}

function mmj2Concluir() {
  mmj2.fim = true;
  const d = mmj2Ler();
  d.partidas = (d.partidas || 0) + 1;
  d.melhor = Math.max(d.melhor || 0, mmj2.primeira);
  d.frases = d.frases || {};
  d.palavras = d.palavras || {};
  mmj2.desafios.forEach((x) => {
    const s = d.frases[x.f.id] || { vistas: 0, erros: 0 };
    s.vistas++;
    if (x.f.resp.some((r) => mmj2.errou[r])) s.erros++;
    d.frases[x.f.id] = s;
    x.f.resp.forEach((r) => {
      const p = d.palavras[r] || { vistas: 0, erros: 0 };
      p.vistas++;
      if (mmj2.errou[r]) p.erros++;
      d.palavras[r] = p;
    });
  });
  mmj2Gravar(d);
}

function mmj2Reiniciar() {
  mmj2NovaPartida();
  renderCIMissingMeaning();
}

// ── Desenho da tela ────────────────────────────────────────────────

function mmj2HtmlLacuna(d, i) {
  const id = d.slots[i];
  const travada = d.travada[i];
  const cls = ['mmj-lacuna'];
  if (travada) cls.push('ok');
  else if (id !== null) cls.push('cheia');
  if (!travada && d.ativo === i && !d.resolvido) cls.push('ativa');
  if (mmj2.erroSlots[i]) cls.push('erro');
  let conteudo = '<span class="mmj-lacuna-vazia">&nbsp;</span>';
  if (id !== null) {
    const p = MMJ_INDICE[id];
    conteudo = travada ? `<span class="mmj-lacuna-emoji" data-sem-icone>${p.emoji}</span><span>${p.en}</span>` : `<span>${p.en}</span>`;
  }
  const rot = id !== null ? `Espaço ${i + 1}: ${MMJ_INDICE[id].en}${travada ? ', certo' : ''}` : `Espaço vazio ${i + 1}`;
  return `<button type="button" class="${cls.join(' ')}" aria-label="${rot}" ${travada || d.resolvido ? 'disabled' : ''}
      onclick="mmj2ToqueLacuna(${i})" ondragover="event.preventDefault()" ondrop="mmj2Soltar(event, ${i})">${conteudo}</button>`;
}

function mmj2HtmlFrase(d) {
  const partes = d.f.texto.split('{}');
  return `<p class="mmj-frase">${partes[0]}${mmj2HtmlLacuna(d, 0)}${partes[1]}${mmj2HtmlLacuna(d, 1)}${partes[2]}</p>`;
}

function mmj2HtmlBanco(d) {
  return d.banco
    .map((id, k) => {
      const usada = d.slots.indexOf(id) >= 0;
      return `<button type="button" class="mmj-palavra${usada ? ' usada' : ''}" ${usada || d.resolvido ? 'disabled' : 'draggable="true"'}
        ondragstart="mmj2ArrastarInicio(event, ${k})" onclick="mmj2Escolher(${k})"><span>${MMJ_INDICE[id].en}</span></button>`;
    })
    .join('');
}

function mmj2HtmlAprendeu(d) {
  const cards = d.f.resp
    .map((id) => {
      const p = MMJ_INDICE[id];
      return `<div class="mmj-aprendeu-card">
        <span class="mmj-aprendeu-emoji" data-sem-icone>${p.emoji}</span>
        <span class="mmj-aprendeu-en">${mmjCap(p.en)}</span>
        <span class="mmj-aprendeu-pt">${mmjCap(p.pt)}</span>
        <span class="mmj-aprendeu-tag">${p.tipo === 'objeto' ? 'Objeto da Fase 1' : 'Novo na Fase 2'}</span>
      </div>`;
    })
    .join('');
  return `<div class="mmj-aprendeu"><div class="mmj-aprendeu-titulo">Situação completa!</div><div class="mmj-aprendeu-grade">${cards}</div></div>`;
}

function mmj2TelaPartida() {
  const d = mmj2D();
  const total = mmj2.desafios.length;
  const podeConferir = [0, 1].every((i) => d.travada[i] || d.slots[i] !== null); // todos os espaços livres preenchidos
  const bolinhas = mmj2.desafios.map((x, k) => `<i class="${x.resolvido ? 'ok' : k === mmj2.idx ? 'on' : ''}"></i>`).join('');
  const tentativa = d.tentativas > 0 && !d.resolvido ? `<span class="mmj-rodada">Tentativa ${d.tentativas + 1}</span>` : '';
  const botaoPrincipal = d.resolvido
    ? `<button type="button" class="mmj-btn prim" onclick="mmj2Proximo()">${mmj2.idx + 1 >= total ? 'Ver resultado' : 'Próximo desafio'}</button>`
    : `<button type="button" class="mmj-btn prim" onclick="mmj2Conferir()" ${podeConferir ? '' : 'disabled'}>Conferir</button>`;
  return `
    ${mmjCabecalho(mmj2Fase())}
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${mmj2.idx + 1}</span> Desafio ${mmj2.idx + 1} de ${total} · ${d.f.cat}</div>
      ${mmj2HtmlFrase(d)}
      <div class="mmj-instrucao">Identifique os dois elementos que completam a situação.</div>
    </div>
    ${d.resolvido ? mmj2HtmlAprendeu(d) : `<div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">B</span> Alternativas em inglês</div>
      <div class="mmj-grade-pal mmj-banco">${mmj2HtmlBanco(d)}</div>
    </div>`}
    <div class="mmj-status" aria-live="polite">
      ${d.resolvido ? '' : '<div class="mmj-dica">Toque numa alternativa para colocá-la no espaço ativo. Toque num espaço preenchido para devolver a palavra.</div>'}
      ${mmj2.aviso ? `<div class="mmj-aviso">${mmj2.aviso}</div>` : ''}
    </div>
    <div class="mmj-barra">
      <div class="mmj-contagem"><strong>${mmj2.idx + (d.resolvido ? 1 : 0)}</strong> de ${total} desafios resolvidos ${tentativa}
        <div class="mmj-progresso" aria-hidden="true">${bolinhas}</div>
      </div>
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="mmj2Reiniciar()">Reiniciar</button>
        ${botaoPrincipal}
      </div>
    </div>`;
}

function mmj2TelaResultado() {
  const total = mmj2.desafios.length;
  const acertos = mmj2.primeira;
  const salvo = mmj2Ler();
  const msg =
    acertos === total
      ? 'Todas as situações de primeira. Excelente.'
      : acertos >= Math.ceil(total * 0.6)
      ? 'Muito bom. Algumas palavras ainda pedem revisão.'
      : acertos >= 2
      ? 'Bom começo. Rejogue para fixar o que ficou para trás.'
      : 'Vocabulário novo leva tempo, e está tudo bem. Rejogue: as frases mais difíceis para você voltam com prioridade.';
  const palavras = [];
  mmj2.desafios.forEach((x) => x.f.resp.forEach((r) => palavras.push(r)));
  const linhas = palavras
    .map((id) => {
      const p = MMJ_INDICE[id];
      return `<div class="mmj-res-linha ${mmj2.errou[id] ? 'rev' : ''}">
        <span class="mmj-res-emoji" data-sem-icone>${p.emoji}</span>
        <span class="mmj-res-en">${p.en}</span>
        <span class="mmj-res-pt">${p.pt}</span>
        <span class="mmj-res-tag">${mmj2.errou[id] ? 'revisar' : '✓'}</span>
      </div>`;
    })
    .join('');
  const confete =
    acertos >= Math.ceil(total / 2)
      ? '<div class="mmj-confete" aria-hidden="true" data-sem-icone>' +
        Array.from({ length: 16 }, (_, k) => `<span style="left:${(k * 6.4 + Math.random() * 4).toFixed(1)}%;animation-delay:${(Math.random() * 1.2).toFixed(2)}s">${['🎉', '⭐', '✨', '🎊'][k % 4]}</span>`).join('') +
        '</div>'
      : '';
  return `
    ${mmjCabecalho(mmj2Fase())}
    <div class="mmj-res">
      ${confete}
      <div class="mmj-res-trofeu" aria-hidden="true" data-sem-icone>${acertos === total ? '🏆' : acertos >= Math.ceil(total / 2) ? '🎯' : '💪'}</div>
      <div class="mmj-res-kicker">Partida concluída</div>
      <div class="mmj-res-nota"><strong>${acertos}</strong> de ${total} desafios de primeira</div>
      <div class="mmj-res-msg">${msg}</div>
      <div class="mmj-res-meta">melhor resultado: ${Math.max(salvo.melhor || 0, acertos)}/${total} · partidas jogadas: ${salvo.partidas || 1}</div>
      <div class="mmj-res-lista">${linhas}</div>
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button>
        <button type="button" class="mmj-btn" onclick="mmj2Reiniciar()">Jogar outra partida</button>
        <button type="button" class="mmj-btn prim" onclick="mmjAvancarFase(3)">Avançar para a Fase 03 →</button>
      </div>
    </div>`;
}

// Corpo da Fase 2 (as abas de fase ficam em renderCIMissingMeaning).
function mmj2Corpo() {
  if (!mmj2) mmj2NovaPartida();
  return mmj2.fim ? mmj2TelaResultado() : mmj2TelaPartida();
}
