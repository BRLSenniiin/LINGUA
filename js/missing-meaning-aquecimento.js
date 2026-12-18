// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — AQUECIMENTO (perguntas educativas ANTES de cada etapa)
//
// O que é: antes de começar qualquer etapa de uma fase, o jogo faz um aquecimento:
//   1) um cartão curto "O que você vai aprender nesta etapa";
//   2) 10 perguntas de múltipla escolha, com explicação logo depois de cada resposta;
//   3) as perguntas que você errou voltam UMA vez no fim (revisão), para grudar na mente.
//
// De onde vêm as perguntas: dados/missing-meaning-aquecimento-dados.js (MMQ_BANCOS).
// Cada etapa tem um BANCO maior que 10. A cada partida o jogo sorteia 10 do banco, dando
// preferência às que você ainda não viu e às que você já errou (guardado em localStorage,
// chave 'lingua-mmq-v1'). Assim as perguntas se alternam e nunca ficam iguais.
//
// Este arquivo NÃO conhece nenhuma fase: qualquer fase usa assim —
//   mmqIniciar('f04-1', function () { ...o que fazer quando o aquecimento acabar... }, 'Começar: Nome da etapa');
//   e, dentro da tela da fase:  mmqTela();
// ═══════════════════════════════════════════════════════════════════

const MMQ_STORE_KEY = 'lingua-mmq-v1';
const MMQ_TOTAL = 10; // quantas perguntas por aquecimento

let mmq = null; // estado do aquecimento aberto (null = nenhum)

// ── Armazenamento (o que já foi visto/errado) ─────────────────────

function mmqLer() {
  try {
    return JSON.parse(localStorage.getItem(MMQ_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function mmqGravar(d) {
  try {
    localStorage.setItem(MMQ_STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}

// ── Banco e sorteio ───────────────────────────────────────────────

// Junta as perguntas escritas à mão com as geradas por código (se a etapa tiver gerador).
function mmqBancoCompleto(chave) {
  const b = typeof MMQ_BANCOS !== 'undefined' ? MMQ_BANCOS[chave] : null;
  if (!b) return [];
  let todas = (b.perguntas || []).slice();
  if (typeof b.gerar === 'function') {
    try {
      todas = todas.concat(b.gerar());
    } catch (e) {}
  }
  return todas.filter((p) => p && p.q && p.o && p.o.length >= 2);
}

function mmqEmbaralhar(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = r[i];
    r[i] = r[j];
    r[j] = t;
  }
  return r;
}

// Quanto MENOR a nota, mais cedo a pergunta entra: não vistas e já erradas primeiro, com sorte no meio.
function mmqNota(p, hist) {
  const h = hist[p.id] || { v: 0, e: 0, u: 1 };
  return h.v * 1.0 - h.e * 2.0 - (h.u ? 0 : 2.5) + Math.random() * 3;
}

function mmqSortear(chave) {
  const hist = mmqLer().hist || {};
  const todas = mmqBancoCompleto(chave);
  const vistos = {};
  const unicas = todas.filter((p) => {
    if (vistos[p.id || p.q]) return false;
    vistos[p.id || p.q] = 1;
    if (!p.id) p.id = chave + ':' + p.q.slice(0, 40);
    return true;
  });
  return unicas
    .map((p) => ({ p, n: mmqNota(p, hist) }))
    .sort((a, b) => a.n - b.n)
    .slice(0, MMQ_TOTAL)
    .map((o) => {
      // o.p.o[0] é SEMPRE a resposta certa; as opções são embaralhadas só na tela
      const opts = mmqEmbaralhar(o.p.o.map((t, i) => ({ t, ok: i === 0 })));
      return { id: o.p.id, q: o.p.q, why: o.p.why || '', opts, resp: null, rev: false };
    });
}

// ── Entrada e navegação ───────────────────────────────────────────

// chave = código do banco (ex.: 'f04-1'); aoFim = função chamada ao tocar no botão final.
function mmqIniciar(chave, aoFim, rotuloBotao) {
  const b = typeof MMQ_BANCOS !== 'undefined' ? MMQ_BANCOS[chave] : null;
  const ds = b ? mmqSortear(chave) : [];
  mmq = { chave, b, ds, idx: 0, fase: 'aprender', acertos: 0, erradas: [], rotulo: rotuloBotao || 'Começar a etapa', aoFim, revisando: false };
  if (!ds.length) mmqTerminar(); // sem banco para esta etapa: segue direto
}
function mmqTemBanco(chave) {
  return typeof MMQ_BANCOS !== 'undefined' && !!MMQ_BANCOS[chave] && mmqBancoCompleto(chave).length > 0;
}
function mmqTerminar() {
  const fn = mmq && mmq.aoFim;
  mmq = null;
  if (typeof fn === 'function') fn();
}
function mmqComecar() {
  mmq.fase = 'perguntas';
  renderCIMissingMeaning();
}
function mmqResp(i) {
  const d = mmq.ds[mmq.idx];
  if (d.resp !== null) return;
  d.resp = i;
  const ok = d.opts[i].ok;
  const s = mmqLer();
  s.hist = s.hist || {};
  const h = s.hist[d.id] || { v: 0, e: 0, u: 1 };
  if (!d.rev) {
    h.v++;
    if (ok) h.u = 1;
    else {
      h.e++;
      h.u = 0;
    }
    s.hist[d.id] = h;
    mmqGravar(s);
  }
  if (ok && !d.rev) mmq.acertos++;
  if (!ok && !d.rev) mmq.erradas.push(d.id);
  renderCIMissingMeaning();
}
function mmqProx() {
  if (mmq.idx + 1 < mmq.ds.length) {
    mmq.idx++;
  } else if (!mmq.revisando && mmq.erradas.length) {
    // revisão: as erradas voltam uma vez, com as opções embaralhadas de novo
    mmq.revisando = true;
    const rev = mmq.ds
      .filter((d) => mmq.erradas.indexOf(d.id) >= 0)
      .map((d) => ({ id: d.id, q: d.q, why: d.why, opts: mmqEmbaralhar(d.opts.map((o) => ({ t: o.t, ok: o.ok }))), resp: null, rev: true }));
    mmq.ds = mmq.ds.concat(rev);
    mmq.idx++;
  } else {
    mmq.fase = 'fim';
  }
  renderCIMissingMeaning();
}

// ── Telas ─────────────────────────────────────────────────────────

function mmqTela() {
  if (!mmq) return '';
  if (mmq.fase === 'aprender') return mmqTelaAprender();
  if (mmq.fase === 'fim') return mmqTelaFim();
  return mmqTelaPergunta();
}

function mmqTelaAprender() {
  const b = mmq.b || {};
  const itens = (b.aprender || [])
    .map((x) => `<li><b>${x.t}</b>${x.ex ? ` <span class="mmj3-ingles">${x.ex}</span>` : ''}${x.pt ? ` <span class="mmj4-pt">${x.pt}</span>` : ''}</li>`)
    .join('');
  return `
    <div class="mmj-bloco mmq-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra" data-sem-icone>★</span> Aquecimento · ${b.titulo || ''}</div>
      <p class="mmj-frase mmj3-pergunta">O que você vai aprender nesta etapa</p>
      <ul class="mmq-aprender">${itens}</ul>
      <div class="mmj-instrucao">Antes de jogar, ${mmq.ds.length} perguntas rápidas para fixar isso na cabeça. Pode errar: a explicação vem logo depois de cada resposta, e o que você errar volta uma vez no fim. As perguntas mudam a cada partida.</div>
    </div>
    <div class="mmj-barra"><div class="mmj-contagem"><strong>${mmq.ds.length}</strong> perguntas</div>
      <div class="mmj-botoes"><button type="button" class="mmj-btn prim" onclick="mmqComecar()">Começar as perguntas →</button></div></div>`;
}

function mmqTelaPergunta() {
  const d = mmq.ds[mmq.idx];
  const resp = d.resp !== null;
  const ok = resp && d.opts[d.resp].ok;
  const certa = d.opts.find((o) => o.ok);
  const btns = d.opts
    .map((o, i) => {
      let cls = '';
      if (resp) cls = o.ok ? 'certo' : i === d.resp ? 'errado' : '';
      return `<button type="button" class="mmj-palavra mmj3-chip mmq-op ${cls}" ${resp ? 'disabled' : ''} onclick="mmqResp(${i})"><span>${o.t}</span></button>`;
    })
    .join('');
  const fb = resp
    ? `<div class="mmj3-exp mmq-fb ${ok ? 'ok' : 'erro'}"><b>${ok ? 'Isso mesmo.' : 'Quase. A resposta é:'}</b> ${ok ? '' : `<span class="mmj3-ingles">${certa.t}</span><br>`}${d.why}</div>`
    : '';
  const ult = mmq.idx + 1 >= mmq.ds.length;
  const prox = resp ? `<button type="button" class="mmj-btn prim" onclick="mmqProx()">${ult ? 'Ver resultado' : 'Próxima'}</button>` : '';
  const bol = mmq.ds.map((x, k) => `<i class="${k < mmq.idx ? 'ok' : k === mmq.idx ? 'on' : ''}"></i>`).join('');
  return `
    <div class="mmj-bloco mmq-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra" data-sem-icone>★</span> Aquecimento · ${mmq.b.titulo || ''}<span class="mmq-tag">${d.rev ? 'revisão do que errou' : 'pergunta ' + (mmq.idx + 1)}</span></div>
      <p class="mmj-frase mmj3-pergunta">${d.q}</p>
      <div class="mmj-grade-pal mmj-banco mmq-ops">${btns}</div>${fb}
    </div>
    <div class="mmj-barra"><div class="mmj-contagem"><strong>${mmq.idx + (resp ? 1 : 0)}</strong> de ${mmq.ds.length}<div class="mmj-progresso" aria-hidden="true">${bol}</div></div>
      <div class="mmj-botoes">${prox}</div></div>`;
}

function mmqTelaFim() {
  const base = mmq.ds.filter((d) => !d.rev).length;
  const a = mmq.acertos;
  const msg =
    a === base
      ? 'Aquecimento perfeito. Você já chega na etapa com a ideia firme.'
      : a >= Math.ceil(base * 0.6)
      ? 'Bom aquecimento. O que errou já foi revisado e volta em outras partidas.'
      : 'Tudo bem: o aquecimento serve para isso mesmo. Leia de novo o cartão do começo e vá para a etapa; as perguntas erradas voltam nas próximas vezes.';
  return `
    <div class="mmj-res mmq-res">
      <div class="mmj-res-trofeu" data-sem-icone>${a === base ? '🔥' : a >= Math.ceil(base * 0.6) ? '✨' : '💪'}</div>
      <div class="mmj-res-kicker">Aquecimento · ${mmq.b.titulo || ''}</div>
      <div class="mmj-res-nota"><strong>${a}</strong> de ${base} de primeira</div>
      <div class="mmj-res-msg">${msg}</div>
      <div class="mmj-botoes"><button type="button" class="mmj-btn prim" onclick="mmqTerminar();renderCIMissingMeaning()">${mmq.rotulo} →</button></div>
    </div>`;
}
