// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 "Encontre o significado"
// Depende de dados/missing-meaning-jogo01-dados.js (os objetos de cada fase).
//
// Como o jogo funciona:
// - A partida sorteia 10 objetos. O jogador vê 10 imagens e 10 palavras em inglês,
//   cada grupo embaralhado separadamente (nenhuma palavra fica "alinhada" com a
//   própria imagem).
// - A ordem é livre. Toca-se numa palavra e depois na imagem (ou o contrário).
//   No computador também dá para arrastar a palavra até a imagem.
// - Tocar numa associação já feita desfaz ela, então dá para mudar de ideia.
// - Quando as 10 estão feitas, "Finalizar partida" confere. As certas ficam
//   travadas em verde; as erradas voltam para o jogador tentar de novo.
//   A partida só termina quando as 10 estiverem resolvidas.
// - O resultado conta quantas o jogador acertou de primeira.
// Esta função é chamada pelo menu de Minigames (renderCIGameContent).
// ═══════════════════════════════════════════════════════════════════

const MMJ_STORE_KEY = 'lingua-mmj01-v1';
const MMJ_CORES = [8, 28, 48, 100, 150, 180, 205, 235, 270, 320]; // um tom (hue) por associação

let mmj = null; // estado da partida atual (null = ainda não começou)
let mmjDragId = null; // palavra que está sendo arrastada (desktop)

function mmjLer() {
  try {
    return JSON.parse(localStorage.getItem(MMJ_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function mmjGravar(d) {
  try {
    localStorage.setItem(MMJ_STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}

function mmjEmbaralhar(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Primeira letra maiúscula (Chair / Cadeira), sem mexer no resto.
function mmjCap(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function mmjFase() {
  return MMJ_FASES[0];
}

// Sorteia 10 objetos, dando preferência aos que o jogador viu menos vezes.
function mmjNovaPartida() {
  const fase = mmjFase();
  const salvo = mmjLer();
  const stats = salvo.palavras || {};
  const sorteados = fase.pool
    .map((o) => ({ o, peso: ((stats[o.en] && stats[o.en].vistas) || 0) + Math.random() * 1.5 }))
    .sort((a, b) => a.peso - b.peso)
    .slice(0, fase.pares)
    .map((x) => x.o);
  const pares = sorteados.map((o, id) => ({ id, en: o.en, emoji: o.emoji, pt: o.pt }));
  const ids = pares.map((p) => p.id);
  // Embaralha imagens e palavras separadamente. Se alguma palavra cair na mesma
  // posição da própria imagem, embaralha de novo (a regra essencial do jogo).
  let imgs, palavras, tentativas = 0;
  do {
    imgs = mmjEmbaralhar(ids);
    palavras = mmjEmbaralhar(ids);
    tentativas++;
  } while (tentativas < 200 && imgs.some((id, i) => id === palavras[i]));
  mmj = {
    pares,
    imgs,
    palavras,
    links: {}, // id da palavra -> id da imagem escolhida
    num: {}, // id da palavra -> número do selo (1..10) dessa associação
    sel: null, // { tipo: 'palavra' | 'imagem', id }
    travadas: {}, // id -> true (acertou, não mexe mais)
    primeira: null, // quantas acertou de primeira
    erradasPrimeira: {}, // id -> true (errou na 1ª conferência)
    rodada: 1,
    aviso: '',
    erroPalavras: {},
    erroImgs: {},
    fim: false,
  };
}

function mmjQuantas() {
  return Object.keys(mmj.links).length;
}

function mmjNumeroLivre() {
  const usados = Object.keys(mmj.num).map((k) => mmj.num[k]);
  for (let n = 1; n <= 10; n++) if (usados.indexOf(n) < 0) return n;
  return 1;
}

function mmjDesfazerPalavra(w) {
  delete mmj.links[w];
  delete mmj.num[w];
}

function mmjDonoDaImagem(i) {
  const ks = Object.keys(mmj.links);
  for (let k = 0; k < ks.length; k++) if (mmj.links[ks[k]] === i) return Number(ks[k]);
  return null;
}

function mmjLigar(w, i) {
  if (mmj.travadas[w] || mmj.travadas[i]) return;
  mmjDesfazerPalavra(w);
  const dono = mmjDonoDaImagem(i);
  if (dono !== null) mmjDesfazerPalavra(dono);
  mmj.links[w] = i;
  mmj.num[w] = mmjNumeroLivre();
  mmj.sel = null;
}

function mmjLimparAviso() {
  mmj.aviso = '';
  mmj.erroPalavras = {};
  mmj.erroImgs = {};
}

function mmjToquePalavra(w) {
  if (!mmj || mmj.fim || mmj.travadas[w]) return;
  mmjLimparAviso();
  if (mmj.sel && mmj.sel.tipo === 'imagem') {
    mmjLigar(w, mmj.sel.id);
  } else if (mmj.links[w] !== undefined) {
    mmjDesfazerPalavra(w); // tocar numa associação feita desfaz
    mmj.sel = { tipo: 'palavra', id: w };
  } else if (mmj.sel && mmj.sel.tipo === 'palavra' && mmj.sel.id === w) {
    mmj.sel = null;
  } else {
    mmj.sel = { tipo: 'palavra', id: w };
  }
  renderCIMissingMeaning();
}

function mmjToqueImagem(i) {
  if (!mmj || mmj.fim || mmj.travadas[i]) return;
  mmjLimparAviso();
  const dono = mmjDonoDaImagem(i);
  if (mmj.sel && mmj.sel.tipo === 'palavra') {
    mmjLigar(mmj.sel.id, i);
  } else if (dono !== null) {
    mmjDesfazerPalavra(dono);
    mmj.sel = { tipo: 'imagem', id: i };
  } else if (mmj.sel && mmj.sel.tipo === 'imagem' && mmj.sel.id === i) {
    mmj.sel = null;
  } else {
    mmj.sel = { tipo: 'imagem', id: i };
  }
  renderCIMissingMeaning();
}

// Arrastar e soltar (computador)
function mmjArrastarInicio(ev, w) {
  if (!mmj || mmj.fim || mmj.travadas[w]) return ev.preventDefault();
  mmjDragId = w;
  try {
    ev.dataTransfer.setData('text/plain', String(w));
    ev.dataTransfer.effectAllowed = 'move';
  } catch (e) {}
}
function mmjSoltar(ev, i) {
  ev.preventDefault();
  if (mmjDragId === null || !mmj || mmj.fim) return;
  const w = mmjDragId;
  mmjDragId = null;
  mmjLimparAviso();
  mmjLigar(w, i);
  renderCIMissingMeaning();
}

function mmjReiniciar() {
  mmjNovaPartida();
  renderCIMissingMeaning();
}

function mmjFinalizar() {
  if (!mmj || mmj.fim || mmjQuantas() + Object.keys(mmj.travadas).length < mmj.pares.length) return;
  mmjLimparAviso();
  const livres = mmj.pares.filter((p) => !mmj.travadas[p.id]);
  let certas = 0;
  livres.forEach((p) => {
    if (mmj.links[p.id] === p.id) {
      mmj.travadas[p.id] = true;
      mmjDesfazerPalavra(p.id); // a certa fica só em 'travadas' (não conta duas vezes)
      certas++;
    } else {
      mmj.erradasPrimeira[p.id] = true; // lembra quem errou (usado no resultado)
      mmj.erroPalavras[p.id] = true;
      mmj.erroImgs[mmj.links[p.id]] = true;
      mmjDesfazerPalavra(p.id);
    }
  });
  if (mmj.rodada === 1) mmj.primeira = certas;
  const erradas = livres.length - certas;
  if (erradas === 0) {
    mmjConcluir();
  } else {
    mmj.rodada++;
    mmj.aviso =
      certas + (certas === 1 ? ' associação certa ficou travada em verde. ' : ' associações certas ficaram travadas em verde. ') +
      erradas + (erradas === 1 ? ' voltou' : ' voltaram') + ' para você tentar de novo.';
  }
  renderCIMissingMeaning();
}

function mmjConcluir() {
  mmj.fim = true;
  const d = mmjLer();
  d.partidas = (d.partidas || 0) + 1;
  d.melhor = Math.max(d.melhor || 0, mmj.primeira === null ? 0 : mmj.primeira);
  d.palavras = d.palavras || {};
  mmj.pares.forEach((p) => {
    const s = d.palavras[p.en] || { vistas: 0, erros: 0 };
    s.vistas++;
    if (mmj.erradasPrimeira[p.id]) s.erros++;
    d.palavras[p.en] = s;
  });
  mmjGravar(d);
}

// ── Desenho da tela ────────────────────────────────────────────────

function mmjCabecalho(fase) {
  fase = fase || mmjFase();
  return `
    <div class="mmj-topo">
      <span class="mmj-deco d1" aria-hidden="true" data-sem-icone>🔍</span>
      <span class="mmj-deco d2" aria-hidden="true" data-sem-icone>✨</span>
      <span class="mmj-deco d3" aria-hidden="true" data-sem-icone>🧩</span>
      <div class="mmj-kicker">Missing Meaning — Jogo 01</div>
      <div class="mmj-titulo">Encontre o significado</div>
      <div class="mmj-sub"><span class="mmj-fase">Fase ${String(fase.numero).padStart(2, '0')} · ${fase.titulo}</span><span class="mmj-pares">${fase.rotulo || fase.pares + ' associações por partida'}</span></div>
    </div>`;
}

function mmjSelo(n) {
  return `<span class="mmj-selo">${n}</span>`;
}

function mmjHtmlImagem(posicao, id) {
  const p = mmj.pares[id];
  const dono = mmjDonoDaImagem(id);
  const travada = !!mmj.travadas[id];
  const sel = mmj.sel && mmj.sel.tipo === 'imagem' && mmj.sel.id === id;
  const erro = !!mmj.erroImgs[id];
  const n = dono !== null ? mmj.num[dono] : null;
  const cls = ['mmj-img'];
  if (travada) cls.push('ok');
  else if (n !== null) cls.push('ligada');
  if (sel) cls.push('sel');
  if (erro) cls.push('erro');
  const estilo = n !== null && !travada ? ` style="--mmj-h:${MMJ_CORES[n - 1]}"` : '';
  const rotulo = travada
    ? `Imagem ${posicao + 1}: ${p.en}, certa`
    : n !== null
    ? `Imagem ${posicao + 1}, ligada à palavra ${mmj.pares[dono].en}`
    : `Imagem ${posicao + 1}`;
  return `<button type="button" class="${cls.join(' ')}"${estilo} aria-label="${rotulo}" ${travada ? 'disabled' : ''}
      onclick="mmjToqueImagem(${id})" ondragover="event.preventDefault()" ondrop="mmjSoltar(event, ${id})">
      <span class="mmj-emoji" data-sem-icone>${p.emoji}</span>
      ${n !== null && !travada ? mmjSelo(n) : ''}
      ${travada ? `<span class="mmj-legenda"><span class="mmj-leg-en">${mmjCap(p.en)}</span><span class="mmj-leg-pt">${mmjCap(p.pt)}</span></span><span class="mmj-check" aria-hidden="true">✓</span>` : ''}
    </button>`;
}

function mmjHtmlPalavra(id) {
  const p = mmj.pares[id];
  const travada = !!mmj.travadas[id];
  const n = mmj.num[id] !== undefined ? mmj.num[id] : null;
  const sel = mmj.sel && mmj.sel.tipo === 'palavra' && mmj.sel.id === id;
  const erro = !!mmj.erroPalavras[id];
  const cls = ['mmj-palavra'];
  if (travada) cls.push('ok');
  else if (n !== null) cls.push('ligada');
  if (sel) cls.push('sel');
  if (erro) cls.push('erro');
  const estilo = n !== null && !travada ? ` style="--mmj-h:${MMJ_CORES[n - 1]}"` : '';
  return `<button type="button" class="${cls.join(' ')}"${estilo} ${travada ? 'disabled' : 'draggable="true"'}
      ondragstart="mmjArrastarInicio(event, ${id})" onclick="mmjToquePalavra(${id})">
      ${n !== null && !travada ? mmjSelo(n) : ''}<span>${p.en}</span>
    </button>`;
}

function mmjTelaPartida() {
  const total = mmj.pares.length;
  const feitas = mmjQuantas() + Object.keys(mmj.travadas).length;
  const prontoParaConferir = Object.keys(mmj.travadas).length + mmjQuantas() === total;
  let dica;
  if (mmj.sel && mmj.sel.tipo === 'palavra') dica = `Palavra selecionada: <strong>${mmj.pares[mmj.sel.id].en.toUpperCase()}</strong>. Toque na imagem que corresponde a ela.`;
  else if (mmj.sel && mmj.sel.tipo === 'imagem') dica = 'Imagem selecionada. Toque na palavra que corresponde a ela.';
  else dica = 'Escolha uma palavra e depois toque na imagem correspondente. Pode começar por qualquer uma, e também vale começar pela imagem.';
  const imagens = mmj.imgs.map((id, pos) => mmjHtmlImagem(pos, id)).join('');
  const palavras = mmj.palavras.map((id) => mmjHtmlPalavra(id)).join('');
  const rodadaTxt = mmj.rodada > 1 ? `<span class="mmj-rodada">Tentativa ${mmj.rodada}</span>` : '';
  return `
    ${mmjCabecalho()}
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">A</span> Imagens dos objetos</div>
      <div class="mmj-grade-img">${imagens}</div>
    </div>
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">B</span> Palavras em inglês</div>
      <div class="mmj-grade-pal">${palavras}</div>
    </div>
    <div class="mmj-status" aria-live="polite">
      <div class="mmj-dica">${dica}</div>
      ${mmj.aviso ? `<div class="mmj-aviso">${mmj.aviso}</div>` : ''}
    </div>
    <div class="mmj-barra">
      <div class="mmj-contagem"><strong>${feitas}</strong> de ${total} associações realizadas ${rodadaTxt}
        <div class="mmj-progresso" aria-hidden="true">${mmj.pares.map((p, k) => `<i class="${k < Object.keys(mmj.travadas).length ? 'ok' : k < feitas ? 'on' : ''}"></i>`).join('')}</div>
      </div>
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="mmjReiniciar()">Reiniciar</button>
        <button type="button" class="mmj-btn prim" onclick="mmjFinalizar()" ${prontoParaConferir ? '' : 'disabled'}>Finalizar partida</button>
      </div>
    </div>
    ${prontoParaConferir ? '' : '<div class="mmj-nota">O botão Finalizar partida libera quando as ' + total + ' associações estiverem feitas.</div>'}`;
}

function mmjTelaResultado() {
  const total = mmj.pares.length;
  const acertos = mmj.primeira === null ? total : mmj.primeira;
  const salvo = mmjLer();
  const msg =
    acertos === total
      ? 'Todas de primeira. Excelente.'
      : acertos >= 7
      ? 'Muito bom. Só alguns objetos ainda escapam.'
      : acertos >= 4
      ? 'Bom começo. Rejogue para fixar as que ficaram para trás.'
      : 'Esses objetos são novos para você, e está tudo bem. Rejogue: eles voltam com prioridade.';
  const linhas = mmj.pares
    .map(
      (p) => `<div class="mmj-res-linha ${mmj.erradasPrimeira[p.id] ? 'rev' : ''}">
        <span class="mmj-res-emoji" data-sem-icone>${p.emoji}</span>
        <span class="mmj-res-en">${p.en}</span>
        <span class="mmj-res-pt">${p.pt}</span>
        <span class="mmj-res-tag">${mmj.erradasPrimeira[p.id] ? 'revisar' : '✓'}</span>
      </div>`
    )
    .join('');
  const confete = acertos >= 5
    ? '<div class="mmj-confete" aria-hidden="true" data-sem-icone>' +
      Array.from({ length: 16 }, (_, k) => `<span style="left:${(k * 6.4 + Math.random() * 4).toFixed(1)}%;animation-delay:${(Math.random() * 1.2).toFixed(2)}s">${['🎉', '⭐', '✨', '🎊'][k % 4]}</span>`).join('') +
      '</div>'
    : '';
  return `
    ${mmjCabecalho()}
    <div class="mmj-res">
      ${confete}
      <div class="mmj-res-trofeu" aria-hidden="true" data-sem-icone>${acertos === total ? '🏆' : acertos >= 5 ? '🎯' : '💪'}</div>
      <div class="mmj-res-kicker">Partida concluída</div>
      <div class="mmj-res-nota"><strong>${acertos}</strong> de ${total} de primeira</div>
      <div class="mmj-res-msg">${msg}</div>
      <div class="mmj-res-meta">${mmj.rodada} ${mmj.rodada === 1 ? 'tentativa' : 'tentativas'} nesta partida · melhor resultado: ${salvo.melhor || acertos}/${total} · partidas jogadas: ${salvo.partidas || 1}</div>
      <div class="mmj-res-lista">${linhas}</div>
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button>
        <button type="button" class="mmj-btn" onclick="mmjReiniciar()">Jogar outra partida</button>
        <button type="button" class="mmj-btn prim" onclick="mmjAvancarFase(2)">Avançar para a Fase 02 →</button>
      </div>
    </div>`;
}

// Fase aberta no momento (1 ou 2). Cada fase guarda a própria partida, então dá para
// trocar de aba sem perder o que estava fazendo.
let mmjFaseAtual = 1;

function mmjTrocarFase(n) {
  if (n === 2 && typeof mmj2Corpo !== 'function') return;
  if (n === 3 && typeof mmj3Corpo !== 'function') return;
  if (n === 4 && typeof mmj4Corpo !== 'function') return;
  if (n === 5 && typeof mmj5Corpo !== 'function') return;
  if (n === 6 && typeof mmj6Corpo !== 'function') return;
  if (n === 7 && typeof mmj7Corpo !== 'function') return;
  if (n === 8 && typeof mmj8Corpo !== 'function') return;
  mmjFaseAtual = n;
  renderCIMissingMeaning();
}

// Avanço automático entre fases: a tela de resultado de cada fase oferece a próxima (as abas de escolha foram removidas).
function mmjAvancarFase(n) {
  if (n === 2 && typeof mmj2NovaPartida === 'function') mmj2NovaPartida();
  if (n === 3 && typeof mmj3NovaPartida === 'function') mmj3NovaPartida();
  if (n === 4 && typeof mmj4 !== 'undefined' && mmj4) mmj4.view = 'menu';
  if (n === 5 && typeof mmj5 !== 'undefined' && mmj5) mmj5.view = 'menu';
  if (n === 6 && typeof mmj6 !== 'undefined' && mmj6) mmj6.view = 'menu';
  if (n === 7 && typeof mmj7 !== 'undefined' && mmj7) mmj7.view = 'menu';
  if (n === 8 && typeof mmj8 !== 'undefined' && mmj8) mmj8.view = 'menu';
  mmjTrocarFase(n);
}

function mmjAbasFase() {
  return `<div class="mmj-fases" role="tablist">${MMJ_FASES.map((f) => {
    const n = f.numero;
    return `<button type="button" role="tab" aria-selected="${n === mmjFaseAtual}" class="mmj-fase-tab${n === mmjFaseAtual ? ' ativa' : ''}" onclick="mmjTrocarFase(${n})"><b>Fase ${String(n).padStart(2, '0')}</b><span>${f.titulo}</span></button>`;
  }).join('')}</div>`;
}

// Chamada pelo menu de Minigames (id 'missingMeaning').
// ══════════════════════════════════════════════════════════════════
// CONTINUAR OU RECOMEÇAR
// Quando a pessoa volta ao Missing Meaning (depois de jogar outro jogo ou de sair para o menu),
// aparece um card perguntando se quer continuar de onde parou ou recomeçar do início.
//   • Na mesma visita ao site: continua exatamente onde estava (o estado fica na memória).
//   • Depois de recarregar a página: volta ao início do minijogo em que estava (o resto da partida não é salvo).
//   • Recomeçar volta à Fase 01 e apaga só o ponto em que a pessoa estava. Os melhores resultados e o
//     histórico de acertos (MMJ_STORE_KEY) NÃO são apagados.
// ══════════════════════════════════════════════════════════════════

const MMJ_PROG_KEY = 'lingua-mm-progresso-v1';
let mmjConfirmado = false; // true = a pessoa já passou pelo card nesta visita ao jogo
let mmjNaTela = false; // true = o Missing Meaning está aberto na tela

function mmjProgLer() {
  try {
    return JSON.parse(localStorage.getItem(MMJ_PROG_KEY)) || null;
  } catch (e) {
    return null;
  }
}
function mmjProgGravar(d) {
  try {
    if (d) localStorage.setItem(MMJ_PROG_KEY, JSON.stringify(d));
    else localStorage.removeItem(MMJ_PROG_KEY);
  } catch (e) {
    /* sem armazenamento: o card ainda funciona dentro da mesma visita */
  }
}

// Descreve onde a pessoa está agora (a partir do estado em memória). Devolve null se ainda não há progresso.
function mmjDescreverProgresso() {
  const fase = mmjFaseAtual;
  const fdef = typeof MMJ_FASES !== 'undefined' ? MMJ_FASES.find((f) => f.numero === fase) : null;
  const d = { fase: fase, faseNome: fdef ? fdef.titulo : '', ref: null, jogo: '', detalhe: '', feitos: 0, total: 0, ts: Date.now() };
  if (fase === 1) {
    const n = typeof mmj !== 'undefined' && mmj && typeof mmjQuantas === 'function' ? mmjQuantas() : 0;
    if (!n) return null;
    d.detalhe = 'Em andamento';
    return d;
  }
  if (fase === 2 || fase === 3) {
    const e = fase === 2 ? (typeof mmj2 !== 'undefined' ? mmj2 : null) : typeof mmj3 !== 'undefined' ? mmj3 : null;
    d.detalhe = e ? 'Em andamento' : 'Fase aberta';
    return d;
  }
  if (fase === 4 || fase === 5) {
    const e = fase === 4 ? (typeof mmj4 !== 'undefined' ? mmj4 : null) : typeof mmj5 !== 'undefined' ? mmj5 : null;
    const ordem = fase === 4 ? (typeof MMJ4_ORDEM !== 'undefined' ? MMJ4_ORDEM : []) : typeof MMJ5_ORDEM !== 'undefined' ? MMJ5_ORDEM : [];
    const modos = fase === 4 ? (typeof MMJ4_MODOS !== 'undefined' ? MMJ4_MODOS : {}) : typeof MMJ5_MODOS !== 'undefined' ? MMJ5_MODOS : {};
    if (!e || !e.modo || !modos[e.modo]) {
      d.detalhe = 'Fase aberta';
      return d;
    }
    d.ref = e.modo;
    d.jogo = modos[e.modo].nome;
    d.total = ordem.length;
    d.feitos = Math.max(0, ordem.indexOf(e.modo));
    d.detalhe = e.view === 'fim' ? 'Resultado da modalidade' : e.ds && e.ds.length ? 'Desafio ' + Math.min((e.idx || 0) + 1, e.ds.length) + ' de ' + e.ds.length : 'Modalidade aberta';
    return d;
  }
  // fases 6 e 7: lista de minijogos com lição e desafios
  const e = fase === 6 ? (typeof mmj6 !== 'undefined' ? mmj6 : null) : fase === 7 ? (typeof mmj7 !== 'undefined' ? mmj7 : null) : typeof mmj8 !== 'undefined' ? mmj8 : null;
  const jogos = fase === 6 ? (typeof MMJ6_JOGOS !== 'undefined' ? MMJ6_JOGOS : {}) : fase === 7 ? (typeof MMJ7_JOGOS !== 'undefined' ? MMJ7_JOGOS : {}) : typeof MMJ8_JOGOS !== 'undefined' ? MMJ8_JOGOS : {};
  const ids = Object.keys(jogos);
  if (!e || !e.id || !jogos[e.id]) {
    d.detalhe = 'Fase aberta';
    return d;
  }
  d.ref = e.id;
  d.jogo = jogos[e.id].num + ' ' + jogos[e.id].nome;
  d.total = ids.length;
  d.feitos = Math.max(0, ids.indexOf(e.id));
  d.detalhe = e.view === 'licao' ? 'Lição' : e.view === 'fim' ? 'Resultado do minijogo' : e.rs && e.rs.length ? 'Desafio ' + Math.min((e.i || 0) + 1, e.rs.length) + ' de ' + e.rs.length : 'Minijogo aberto';
  return d;
}

function mmjSalvarProgresso() {
  const d = mmjDescreverProgresso();
  mmjProgGravar(d);
}

// Chamada quando a pessoa sai do Missing Meaning (outro jogo, outra aba, outra tela do site).
function mmjSair() {
  if (!mmjNaTela) return;
  mmjSalvarProgresso();
  mmjNaTela = false;
  mmjConfirmado = false;
}

function mmjTempoAtras(ts) {
  const s = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (s < 90) return 'agora há pouco';
  const m = Math.round(s / 60);
  if (m < 60) return 'há ' + m + ' min';
  const h = Math.round(m / 60);
  if (h < 24) return 'há ' + h + (h === 1 ? ' hora' : ' horas');
  const dd = Math.round(h / 24);
  return 'há ' + dd + (dd === 1 ? ' dia' : ' dias');
}

function mmjCardContinuar(p, confirmando) {
  const fase = String(p.fase).padStart(2, '0');
  const pct = p.total ? Math.round((p.feitos / p.total) * 100) : Math.round(((p.fase - 1) / 8) * 100);
  const textoBarra = p.total ? p.feitos + ' de ' + p.total + (p.fase === 4 || p.fase === 5 ? ' modalidades concluídas' : ' minijogos concluídos') : 'Fase ' + fase + ' de 08';
  const acoes = confirmando
    ? `<div class="mmj-cont-aviso" role="alert"><strong>Recomeçar do início?</strong> Você volta para a Fase 01. Seus melhores resultados continuam salvos.</div>
       <div class="mmj-cont-botoes">
         <button type="button" class="mmj-btn" onclick="mmjContinuarCard(false)">Voltar</button>
         <button type="button" class="mmj-btn prim" onclick="mmjRecomecar()">Sim, recomeçar</button>
       </div>`
    : `<div class="mmj-cont-botoes">
         <button type="button" class="mmj-btn" onclick="mmjContinuarCard(true)">Recomeçar do início</button>
         <button type="button" class="mmj-btn prim" onclick="mmjContinuar()">Continuar de onde parou →</button>
       </div>`;
  return `<div class="mmj"><section class="mmj-cont" role="region" aria-label="Continuar ou recomeçar o Missing Meaning">
    <div class="mmj-cont-topo"><span class="mmj-cont-icone" aria-hidden="true">🔍</span><div><div class="mmj-cont-sup">Missing Meaning</div><h3 class="mmj-cont-tit">Bem-vindo de volta</h3></div></div>
    <p class="mmj-cont-sub">Você parou aqui${p.ts ? ' ' + mmjTempoAtras(p.ts) : ''}:</p>
    <div class="mmj-cont-onde">
      <div class="mmj-cont-fase">Fase ${fase}${p.faseNome ? ' · ' + p.faseNome : ''}</div>
      ${p.jogo ? `<div class="mmj-cont-jogo">${p.jogo}</div>` : ''}
      <div class="mmj-cont-det">${p.detalhe}</div>
    </div>
    <div class="mmj-cont-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
    <div class="mmj-cont-legenda">${textoBarra}</div>
    ${acoes}
  </section></div>`;
}

// Entrada do jogo a partir da tela de Minigames.
function mmjEntrar() {
  const container = document.getElementById('cig-content');
  if (!container) return;
  mmjNaTela = true;
  if (mmjConfirmado) {
    renderCIMissingMeaning();
    return;
  }
  const memoria = mmjDescreverProgresso();
  const p = memoria || mmjProgLer();
  if (!p) {
    mmjConfirmado = true;
    renderCIMissingMeaning();
    return;
  }
  p.emMemoria = !!memoria;
  window.mmjProgCard = p;
  container.innerHTML = mmjCardContinuar(p, false);
}

function mmjContinuarCard(confirmando) {
  const container = document.getElementById('cig-content');
  if (container && window.mmjProgCard) container.innerHTML = mmjCardContinuar(window.mmjProgCard, !!confirmando);
}

function mmjContinuar() {
  const p = window.mmjProgCard;
  mmjConfirmado = true;
  if (p && !p.emMemoria) mmjRestaurar(p);
  renderCIMissingMeaning();
}

// Depois de recarregar a página: volta ao início do minijogo/modalidade em que a pessoa estava.
function mmjRestaurar(p) {
  const f = p.fase;
  if (f >= 2 && typeof window['mmj' + f + 'Corpo'] === 'function') mmjFaseAtual = f;
  if (f === 2 && typeof mmj2NovaPartida === 'function') mmj2NovaPartida();
  else if (f === 3 && typeof mmj3NovaPartida === 'function') mmj3NovaPartida();
  else if ((f === 4 || f === 5) && p.ref) {
    const nova = window['mmj' + f + 'NovaPartida'];
    if (typeof nova === 'function') nova(p.ref);
  } else if ((f === 6 || f === 7 || f === 8) && p.ref) {
    const jogos = f === 6 ? (typeof MMJ6_JOGOS !== 'undefined' ? MMJ6_JOGOS : {}) : f === 7 ? (typeof MMJ7_JOGOS !== 'undefined' ? MMJ7_JOGOS : {}) : typeof MMJ8_JOGOS !== 'undefined' ? MMJ8_JOGOS : {};
    if (jogos[p.ref]) {
      const est = { view: 'licao', id: p.ref, slide: 0, dest: null, regs: [], aviso: '' };
      if (f === 6) mmj6 = est;
      else if (f === 7) mmj7 = est;
      else mmj8 = est;
    }
  }
}

function mmjRecomecar() {
  mmjProgGravar(null);
  window.mmjProgCard = null;
  mmjFaseAtual = 1;
  mmj = null;
  if (typeof mmj2 !== 'undefined') mmj2 = null;
  if (typeof mmj3 !== 'undefined') mmj3 = null;
  if (typeof mmj4 !== 'undefined') mmj4 = null;
  if (typeof mmj5 !== 'undefined') mmj5 = null;
  if (typeof mmj6 !== 'undefined') mmj6 = null;
  if (typeof mmj7 !== 'undefined') mmj7 = null;
  if (typeof mmj8 !== 'undefined') mmj8 = null;
  mmjConfirmado = true;
  renderCIMissingMeaning();
}

function renderCIMissingMeaning() {
  const container = document.getElementById('cig-content');
  if (!container) return;
  let corpo;
  if (mmjFaseAtual === 8 && typeof mmj8Corpo === 'function') {
    corpo = mmj8Corpo();
  } else if (mmjFaseAtual === 7 && typeof mmj7Corpo === 'function') {
    corpo = mmj7Corpo();
  } else if (mmjFaseAtual === 6 && typeof mmj6Corpo === 'function') {
    corpo = mmj6Corpo();
  } else if (mmjFaseAtual === 5 && typeof mmj5Corpo === 'function') {
    corpo = mmj5Corpo();
  } else if (mmjFaseAtual === 4 && typeof mmj4Corpo === 'function') {
    corpo = mmj4Corpo();
  } else if (mmjFaseAtual === 3 && typeof mmj3Corpo === 'function') {
    corpo = mmj3Corpo();
  } else if (mmjFaseAtual === 2 && typeof mmj2Corpo === 'function') {
    corpo = mmj2Corpo();
  } else {
    if (!mmj) mmjNovaPartida();
    corpo = mmj.fim ? mmjTelaResultado() : mmjTelaPartida();
  }
  container.innerHTML = `<div class="mmj">${corpo}</div>`;
  mmjNaTela = true;
  mmjSalvarProgresso();
}
