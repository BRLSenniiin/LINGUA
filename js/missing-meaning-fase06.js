// ═════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 06 "Compreensão e comunicação através de imagens"
// Depende de: dados/missing-meaning-fase06-dados.js (cenas, histórias, os 16 minijogos),
//             js/missing-meaning-fase04.js (mmj4Esc) e js/missing-meaning-jogo01.js (cabeçalho, mmjEmbaralhar).
//
// COMO A FASE FUNCIONA
//   MENU   → 3 etapas, 16 minijogos. Cada cartão mostra o melhor resultado e quantos desafios têm erro para rever.
//   LIÇÃO  → antes de qualquer desafio, o minijogo ENSINA (telas com frases, tradução e imagens sinalizadas).
//   JOGO   → a metade inicial dos desafios é GUIADA (mostra a dica em português); a outra metade é
//            INDEPENDENTE (sem dica). Cada desafio é de um tipo: mcq, multi, order, build, match, fix ou livre.
//   FIM    → resultado separado por HABILIDADE (associar, compreender frases, perguntas e respostas,
//            conversar) e lista do que foi errado.
//
// REGISTRO (localStorage, chave lingua-mmj06-v1): melhor resultado por minijogo, total por habilidade e
// "erros registrados" (quantas vezes cada desafio foi errado). O jogo NÃO usa inteligência artificial: o único
// desafio de escrita livre ("livre") procura ideias-chave no texto e sempre mostra o modelo.
//
// IMAGENS: ainda não existem. O jogo mostra um AVISO com a descrição completa do que deve aparecer. Quando você
// colocar o arquivo indicado ("Arquivo:" no aviso), a <img> cobre o aviso sozinha (onerror remove a <img> se faltar).
// ═════════════════════════════════════════════════════════════════

const MMJ6_STORE_KEY = 'lingua-mmj06-v1';
let mmj6 = null; // estado da tela da Fase 6 (null = ainda não abriu)

// ── Armazenamento ─────────────────────────────────────────────────

function mmj6Ler() {
  try {
    return JSON.parse(localStorage.getItem(MMJ6_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function mmj6Gravar(d) {
  try {
    localStorage.setItem(MMJ6_STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}
function m6Reg(id) {
  const d = mmj6Ler();
  d.jogos = d.jogos || {};
  d.jogos[id] = d.jogos[id] || { partidas: 0, melhor: 0, e: {} };
  return { d: d, j: d.jogos[id] };
}
// Marca um erro no desafio (volta como "para rever" no menu).
function m6Erro(c) {
  const r = m6Reg(mmj6.id);
  r.j.e[c.idx] = (r.j.e[c.idx] || 0) + 1;
  mmj6Gravar(r.d);
}
function m6Acerto(c) {
  const r = m6Reg(mmj6.id);
  if (r.j.e[c.idx] && c.tent === 1) {
    r.j.e[c.idx]--;
    if (r.j.e[c.idx] <= 0) delete r.j.e[c.idx];
    mmj6Gravar(r.d);
  }
}

// ── Utilidades ────────────────────────────────────────────────────

function m6Norm(t) {
  return String(t).toLowerCase().replace(/[’']/g, '').replace(/[.,!?;:]/g, ' ').replace(/\s+/g, ' ').trim();
}
function m6Esc(t) {
  return typeof mmj4Esc === 'function' ? mmj4Esc(t) : String(t).replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
}
function m6Chip(texto, cls, onclick, disabled, longo) {
  return `<button type="button" class="mmj-palavra mmj3-chip ${cls || ''} ${longo ? 'mmj5-longo' : ''}" ${disabled ? 'disabled' : ''} onclick="${onclick}"><span>${texto}</span></button>`;
}
function m6Ing(t) {
  return `<span class="mmj3-ingles">${t}</span>`;
}
function m6EmbDiferente(n) {
  // permutação de 0..n-1 que não é a identidade
  const base = [];
  for (let i = 0; i < n; i++) base.push(i);
  let p = base,
    t = 0;
  do {
    p = mmjEmbaralhar(base.slice());
    t++;
  } while (t < 20 && p.every((v, i) => v === i));
  return p;
}
const M6_LETRAS = ['A', 'B', 'C', 'D'];

// ── Relógio analógico (desenhado por código) ──────────────────────

function m6Relogio(hm) {
  const pr = String(hm).split(':');
  const h = parseInt(pr[0], 10),
    m = parseInt(pr[1], 10);
  const xy = (ang, len) => {
    const r = (ang * Math.PI) / 180;
    return [(50 + len * Math.sin(r)).toFixed(1), (50 - len * Math.cos(r)).toFixed(1)];
  };
  let tiques = '';
  for (let i = 0; i < 12; i++) {
    const a = xy(i * 30, 40),
      b = xy(i * 30, 45);
    tiques += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="2"/>`;
  }
  const hh = xy(((h % 12) + m / 60) * 30, 24),
    mm = xy(m * 6, 36);
  return `<svg class="mmj6-relogio" viewBox="0 0 100 100" role="img" aria-label="Relógio marcando ${hm}"><circle cx="50" cy="50" r="47" fill="var(--bg)" stroke="currentColor" stroke-width="3"/>${tiques}<text x="50" y="23" text-anchor="middle" font-size="9" fill="currentColor">12</text><text x="80" y="53" text-anchor="middle" font-size="9" fill="currentColor">3</text><text x="50" y="86" text-anchor="middle" font-size="9" fill="currentColor">6</text><text x="20" y="53" text-anchor="middle" font-size="9" fill="currentColor">9</text><line x1="50" y1="50" x2="${hh[0]}" y2="${hh[1]}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${mm[0]}" y2="${mm[1]}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="currentColor"/></svg>`;
}

// ── Imagens sinalizadas (cenas e quadros) ─────────────────────────

function m6Cena(id, dest) {
  const c = MMJ6_CENAS[id];
  if (!c) return '';
  const els = Object.keys(c.els)
    .map((k) => `<li class="${dest === k ? 'dest' : ''}">${c.els[k]}</li>`)
    .join('');
  return `<div class="mmj3-cena mmj3-aviso mmj6-cena" role="img" aria-label="Imagem a inserir: ${c.titulo}">
      <div class="mmj3-aviso-miolo">
        <span class="mmj3-aviso-tag">Imagem a inserir</span>
        <div class="mmj3-aviso-id">${id} · ${c.titulo}</div>
        <div class="mmj3-aviso-desc"><b>Cena:</b> ${c.base}<ul class="mmj6-els">${els}</ul><b>Não deve aparecer:</b> ${c.nao}</div>
        <div class="mmj3-aviso-meta"><b>Arquivo:</b> <code>${c.arquivo}</code> · 16:9 · ilustração 2D educativa · sem nenhum texto dentro da imagem</div>
      </div>
      <img class="mmj3-img mmj3-img-real" src="${c.arquivo}" alt="Ilustração: ${c.titulo}" onerror="this.remove()">
    </div>`;
}
// mostrarNum = true na lição (o número do quadro e o arquivo aparecem); nos desafios ficam escondidos para não entregar a ordem.
function m6Quadro(h, i, letra, opc) {
  opc = opc || {};
  const H = MMJ6_HIST[h],
    q = H.q[i];
  const balao = opc.balao
    ? `<div class="mmj6-balao"><b>${q.quem}:</b> <span class="mmj3-ingles">${m6Esc(q.en)}</span>${opc.guiado ? `<small>${q.pt}</small>` : ''}</div>`
    : '';
  const nome = opc.mostrarNum ? `${h} · quadro ${i + 1}` : `${H.titulo}`;
  const meta = opc.mostrarNum ? `<div class="mmj3-aviso-meta"><b>Arquivo:</b> <code>${H.arquivo}${i + 1}.webp</code> · 16:9 · 2D · ${H.q[0].quem ? 'balão VAZIO (o jogo escreve a fala)' : 'sem texto'}</div>` : '';
  const src = `${H.arquivo}${i + 1}.webp`;
  return `<div class="mmj6-quadro ${opc.dest ? 'dest' : ''}" role="img" aria-label="Quadro ${letra || i + 1}">
      <div class="mmj6-quadro-topo">${letra ? `<b class="mmj6-letra">${letra}</b>` : `<b class="mmj6-letra">${i + 1}</b>`}<span class="mmj3-aviso-tag">Imagem a inserir</span></div>
      <div class="mmj3-aviso-id">${nome}</div>
      <div class="mmj3-aviso-desc">${q.desc}</div>
      ${balao}${meta}
      <img class="mmj3-img mmj3-img-real" src="${src}" alt="Quadro ${letra || i + 1}" onerror="this.remove()">
    </div>`;
}

// ── Contexto de um desafio (o que aparece acima da pergunta) ──────

function m6Ctx(c) {
  const x = c.ctx || {};
  let h = '';
  if (x.sit) h += `<div class="mmj5-pista"><b>Situação:</b> ${x.sit}</div>`;
  if (x.cena) h += m6Cena(x.cena, null);
  if (x.quadros) {
    const n = x.quadrosAte || 4;
    const perm = c.perm.slice(0, n);
    h += `<div class="mmj6-quadros">${perm.map((fi, p) => m6Quadro(x.quadros, fi, M6_LETRAS[p], { balao: x.balao, guiado: c.guiado })).join('')}</div>`;
  }
  if (x.relogio) h += `<div class="mmj6-relogio-cx">${m6Relogio(x.relogio)}</div>`;
  if (x.texto) h += `<div class="mmj6-texto">${m6Esc(x.texto)}</div>`;
  if (x.frase) h += `<div class="mmj6-frase">${m6Esc(x.frase)}</div>`;
  if (x.dialogo) {
    h += `<div class="mmj6-dialogo">${x.dialogo
      .map((l) => `<div class="mmj6-fala"><b>${l.q}:</b> ${l.gap ? '<span class="mmj5-lacuna">&nbsp;&nbsp;&nbsp;&nbsp;?&nbsp;&nbsp;&nbsp;&nbsp;</span>' : `<span class="mmj3-ingles">${m6Esc(l.t)}</span>`}</div>`)
      .join('')}</div>`;
  }
  return h;
}
function m6Dica(c) {
  return c.guiado && c.pt ? `<div class="mmj5-pista"><b>Dica:</b> ${c.pt}</div>` : '';
}
// letra do quadro f (para peças de ordem e pares)
function m6LetraDe(c, f) {
  return M6_LETRAS[c.perm.indexOf(f)];
}
function m6Rot(c) {
  return `${c.guiado ? 'Guiado' : 'Independente'} · ${MMJ6_HAB[c.hab]} · ${mmj6.i + 1} de ${mmj6.rs.length}`;
}

// ── Montagem da partida ───────────────────────────────────────────

function m6Preparar(j) {
  const n = j.rodadas.length;
  const metade = Math.ceil(n / 2);
  return j.rodadas.map((r, idx) => {
    const c = JSON.parse(JSON.stringify(r));
    c.idx = idx;
    c.guiado = idx < metade;
    c.tent = 0;
    c.resolvido = false;
    c.hab = c.hab || (c.k === 'match' ? 'assoc' : j.hab);
    c.erradas = [];
    if (c.ctx && c.ctx.quadros) c.perm = m6EmbDiferente(4);
    if (c.opts) c.opts = mmjEmbaralhar(c.opts);
    if (c.k === 'multi') c.sel = [];
    if (c.k === 'order') {
      c.emb = m6EmbDiferente(c.itens.length);
      c.sel = [];
    }
    if (c.k === 'build') {
      const tk = c.alvo.split(' ').concat(c.extras);
      c.tk = tk;
      let o;
      let t = 0;
      do {
        o = mmjEmbaralhar(tk.map((_, i) => i));
        t++;
      } while (t < 20 && o.every((v, i) => v === i));
      c.pool = o;
      c.sel = [];
    }
    if (c.k === 'match') {
      c.dir = m6EmbDiferente(c.pares.length);
      c.feitos = [];
      c.selL = null;
      c.selR = null;
    }
    if (c.k === 'fix') {
      c.passo = 1;
      c.opts2 = mmjEmbaralhar([c.certo].concat(c.outras));
      c.tokErr = [];
    }
    if (c.k === 'livre') c.txt = '';
    return c;
  });
}

// ── Navegação ─────────────────────────────────────────────────────

function mmj6Menu() {
  mmj6 = { view: 'menu', regs: [] };
  renderCIMissingMeaning();
}
function mmj6Abrir(id) {
  mmj6 = { view: 'licao', id: id, slide: 0, dest: null, regs: [], aviso: '' };
  renderCIMissingMeaning();
}
function mmj6Slide(d) {
  const j = MMJ6_JOGOS[mmj6.id];
  mmj6.slide = Math.max(0, Math.min(j.licao.length - 1, mmj6.slide + d));
  mmj6.dest = null;
  renderCIMissingMeaning();
}
function mmj6Dest(k) {
  mmj6.dest = mmj6.dest === k ? null : k;
  renderCIMissingMeaning();
}
function mmj6Comecar() {
  const j = MMJ6_JOGOS[mmj6.id];
  mmj6.view = 'jogo';
  mmj6.rs = m6Preparar(j);
  mmj6.i = 0;
  mmj6.primeira = 0;
  mmj6.regs = [];
  mmj6.aviso = '';
  renderCIMissingMeaning();
}
function m6C() {
  return mmj6.rs[mmj6.i];
}
function mmj6Prox() {
  mmj6.aviso = '';
  if (mmj6.i + 1 >= mmj6.rs.length) m6Concluir();
  else mmj6.i++;
  renderCIMissingMeaning();
}
function m6Resolver(c, primeira) {
  c.resolvido = true;
  mmj6.regs.push({ hab: c.hab, ok: primeira });
  if (primeira) {
    mmj6.primeira++;
    m6Acerto(c);
  }
  mmj6.aviso = '';
}
function m6Concluir() {
  mmj6.view = 'fim';
  const r = m6Reg(mmj6.id);
  r.j.partidas++;
  r.j.melhor = Math.max(r.j.melhor, mmj6.primeira);
  r.d.hab = r.d.hab || {};
  mmj6.regs.forEach((g) => {
    const h = (r.d.hab[g.hab] = r.d.hab[g.hab] || [0, 0]);
    h[1]++;
    if (g.ok) h[0]++;
  });
  mmj6Gravar(r.d);
}
function m6BtnProx() {
  const ult = mmj6.i + 1 >= mmj6.rs.length;
  return `<button type="button" class="mmj-btn prim" onclick="mmj6Prox()">${ult ? 'Ver resultado' : 'Próximo'}</button>`;
}
function m6Fb(c) {
  return c.resolvido ? `<div class="mmj3-exp"><b>Isso mesmo.</b> ${c.exp}</div>` : '';
}

// ── Escolha única ─────────────────────────────────────────────────

function mmj6Resp(i) {
  const c = m6C();
  if (c.resolvido || c.erradas.indexOf(i) >= 0) return;
  c.tent++;
  if (c.opts[i].ok) m6Resolver(c, c.tent === 1);
  else {
    c.erradas.push(i);
    m6Erro(c);
    mmj6.aviso = 'Essa não é a melhor. Releia a pista e tente outra.';
  }
  renderCIMissingMeaning();
}
function m6TelaMcq(c) {
  const longo = c.opts.some((o) => o.t.length > 24);
  const chips = c.opts.map((o, i) => m6Chip(m6Esc(o.t), c.resolvido && o.ok ? 'certo' : c.erradas.indexOf(i) >= 0 ? 'errado' : '', `mmj6Resp(${i})`, c.resolvido || c.erradas.indexOf(i) >= 0, longo)).join('');
  return `${m6Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m6Dica(c)}<div class="mmj-grade-pal mmj-banco ${longo ? 'mmj5-opcoes' : ''}">${chips}</div>${m6Fb(c)}`;
}

// ── Marcar várias ─────────────────────────────────────────────────

function mmj6Tog(i) {
  const c = m6C();
  if (c.resolvido) return;
  const p = c.sel.indexOf(i);
  if (p >= 0) c.sel.splice(p, 1);
  else c.sel.push(i);
  renderCIMissingMeaning();
}
function mmj6Conf() {
  const c = m6C();
  if (c.resolvido || !c.sel.length) return;
  c.tent++;
  const certas = c.opts.filter((o) => o.ok).length;
  const acertou = c.sel.filter((i) => c.opts[i].ok).length;
  const erradas = c.sel.length - acertou;
  if (acertou === certas && erradas === 0) m6Resolver(c, c.tent === 1);
  else {
    m6Erro(c);
    mmj6.aviso = erradas ? `Você marcou ${acertou} certa(s) e ${erradas} que não combina(m). Revise as marcadas.` : `Faltam ${certas - acertou} resposta(s) certa(s). Procure mais.`;
  }
  renderCIMissingMeaning();
}
function m6TelaMulti(c) {
  const chips = c.opts.map((o, i) => m6Chip(m6Esc(o.t), c.resolvido ? (o.ok ? 'certo' : '') : c.sel.indexOf(i) >= 0 ? 'mmj6-sel' : '', `mmj6Tog(${i})`, c.resolvido, true)).join('');
  return `${m6Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m6Dica(c)}<div class="mmj-grade-pal mmj-banco mmj5-opcoes">${chips}</div>${m6Fb(c)}`;
}

// ── Colocar em ordem ──────────────────────────────────────────────

function m6OLabel(c, it) {
  if (typeof it === 'string') return m6Esc(it);
  return `Quadro ${m6LetraDe(c, it.q[1])}`;
}
function mmj6OAdd(k) {
  const c = m6C();
  if (c.resolvido || c.sel.indexOf(k) >= 0) return;
  c.sel.push(k);
  renderCIMissingMeaning();
}
function mmj6ORem(p) {
  const c = m6C();
  if (c.resolvido) return;
  c.sel.splice(p, 1);
  renderCIMissingMeaning();
}
function mmj6OLimpar() {
  const c = m6C();
  if (c.resolvido) return;
  c.sel = [];
  renderCIMissingMeaning();
}
function mmj6OConf() {
  const c = m6C();
  if (c.resolvido || c.sel.length < c.itens.length) return;
  c.tent++;
  const certas = c.sel.filter((v, p) => v === p).length;
  if (certas === c.itens.length) m6Resolver(c, c.tent === 1);
  else {
    m6Erro(c);
    mmj6.aviso = `${certas} de ${c.itens.length} estão na posição certa. Mexa nas outras: toque numa peça colocada para tirá-la.`;
  }
  renderCIMissingMeaning();
}
function m6TelaOrder(c) {
  const longo = c.itens.some((t) => typeof t === 'string' && t.length > 22);
  const slots = c.itens.map((_, p) => (c.sel[p] !== undefined ? m6Chip(`${p + 1}. ${m6OLabel(c, c.itens[c.sel[p]])}`, c.resolvido ? 'certo' : '', `mmj6ORem(${p})`, c.resolvido, longo) : `<span class="mmj6-vazio">${p + 1}.</span>`)).join('');
  const pecas = c.emb.map((k) => m6Chip(m6OLabel(c, c.itens[k]), '', `mmj6OAdd(${k})`, c.resolvido || c.sel.indexOf(k) >= 0, longo)).join('');
  return `${m6Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m6Dica(c)}
    <div class="mmj5-pecas"><span>Sua ordem</span></div><div class="mmj-grade-pal mmj-banco ${longo ? 'mmj5-opcoes' : ''}">${slots}</div>
    <div class="mmj5-pecas"><span>Peças</span></div><div class="mmj-grade-pal mmj-banco ${longo ? 'mmj5-opcoes' : ''}">${pecas}</div>
    ${c.resolvido ? '' : `<div class="mmj-botoes"><button type="button" class="mmj-btn" onclick="mmj6OLimpar()">Limpar</button><button type="button" class="mmj-btn prim" onclick="mmj6OConf()" ${c.sel.length < c.itens.length ? 'disabled' : ''}>Conferir</button></div>`}${m6Fb(c)}`;
}

// ── Montar a frase com peças ──────────────────────────────────────

function mmj6BAdd(k) {
  const c = m6C();
  if (c.resolvido || c.sel.indexOf(k) >= 0) return;
  c.sel.push(k);
  renderCIMissingMeaning();
}
function mmj6BRem(p) {
  const c = m6C();
  if (c.resolvido) return;
  c.sel.splice(p, 1);
  renderCIMissingMeaning();
}
function mmj6BLimpar() {
  const c = m6C();
  if (c.resolvido) return;
  c.sel = [];
  renderCIMissingMeaning();
}
function mmj6BConf() {
  const c = m6C();
  if (c.resolvido || !c.sel.length) return;
  c.tent++;
  const txt = m6Norm(c.sel.map((k) => c.tk[k]).join(' '));
  const aceitas = [c.alvo].concat(c.alts).map(m6Norm);
  if (aceitas.indexOf(txt) >= 0) m6Resolver(c, c.tent === 1);
  else {
    m6Erro(c);
    const extras = c.sel.filter((k) => k >= c.alvo.split(' ').length).length;
    mmj6.aviso = extras ? 'Alguma peça não pertence a esta frase. Tire-a e confira a ordem.' : 'As peças estão certas, mas a ordem ou a quantidade ainda não está. Tente de novo.';
  }
  renderCIMissingMeaning();
}
function m6TelaBuild(c) {
  const slots = c.sel.length ? c.sel.map((k, p) => m6Chip(m6Esc(c.tk[k]), c.resolvido ? 'certo' : '', `mmj6BRem(${p})`, c.resolvido)).join('') : '<span class="mmj6-vazio">Toque nas peças abaixo, na ordem da frase.</span>';
  const pecas = c.pool.map((k) => m6Chip(m6Esc(c.tk[k]), '', `mmj6BAdd(${k})`, c.resolvido || c.sel.indexOf(k) >= 0)).join('');
  return `${m6Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m6Dica(c)}
    <div class="mmj5-pecas"><span>Sua frase</span></div><div class="mmj-grade-pal mmj-banco">${slots}</div>
    <div class="mmj5-pecas"><span>Peças</span></div><div class="mmj-grade-pal mmj-banco">${pecas}</div>
    ${c.resolvido ? '' : `<div class="mmj-botoes"><button type="button" class="mmj-btn" onclick="mmj6BLimpar()">Limpar</button><button type="button" class="mmj-btn prim" onclick="mmj6BConf()" ${c.sel.length ? '' : 'disabled'}>Conferir</button></div>`}${m6Fb(c)}`;
}

// ── Ligar pares ───────────────────────────────────────────────────

function mmj6Par(lado, i) {
  const c = m6C();
  if (c.resolvido || c.feitos.indexOf(i) >= 0) return;
  if (lado === 'L') c.selL = c.selL === i ? null : i;
  else c.selR = c.selR === i ? null : i;
  if (c.selL !== null && c.selR !== null) {
    if (c.selL === c.selR) {
      c.feitos.push(c.selL);
      mmj6.aviso = '';
      if (c.feitos.length === c.pares.length) m6Resolver(c, c.tent === 0);
    } else {
      c.tent++;
      m6Erro(c);
      mmj6.aviso = 'Esse par não combina. Tente outra ligação.';
    }
    c.selL = null;
    c.selR = null;
  }
  renderCIMissingMeaning();
}
function m6MatchLado(c, it) {
  if (typeof it === 'string') return m6Esc(it);
  if (it.clock) return m6Relogio(it.clock);
  return `Quadro ${m6LetraDe(c, it.q[1])}`;
}
function m6TelaMatch(c) {
  const esq = c.pares.map((p, i) => m6Chip(m6MatchLado(c, p[0]), c.feitos.indexOf(i) >= 0 ? 'certo' : c.selL === i ? 'mmj6-sel' : '', `mmj6Par('L',${i})`, c.feitos.indexOf(i) >= 0, true)).join('');
  const dir = c.dir.map((i) => m6Chip(m6MatchLado(c, c.pares[i][1]), c.feitos.indexOf(i) >= 0 ? 'certo' : c.selR === i ? 'mmj6-sel' : '', `mmj6Par('R',${i})`, c.feitos.indexOf(i) >= 0, true)).join('');
  return `${m6Ctx(c)}<div class="mmj-instrucao">${c.p} <small>Toque num item de cada coluna.</small></div>${m6Dica(c)}
    <div class="mmj6-colunas"><div class="mmj-grade-pal mmj-banco mmj5-opcoes">${esq}</div><div class="mmj-grade-pal mmj-banco mmj5-opcoes">${dir}</div></div>${m6Fb(c)}`;
}

// ── Achar a parte errada e corrigir ───────────────────────────────

function mmj6FTok(k) {
  const c = m6C();
  if (c.resolvido || c.passo !== 1 || c.tokErr.indexOf(k) >= 0) return;
  const tk = c.frase.split(' ');
  if (m6Norm(tk[k]) === m6Norm(c.erro)) {
    c.passo = 2;
    c.tokSel = k;
    mmj6.aviso = '';
  } else {
    c.tent++;
    c.tokErr.push(k);
    m6Erro(c);
    mmj6.aviso = 'Essa parte combina com a situação. Procure a que não combina.';
  }
  renderCIMissingMeaning();
}
function mmj6FOp(i) {
  const c = m6C();
  if (c.resolvido || c.passo !== 2 || c.erradas.indexOf(i) >= 0) return;
  if (c.opts2[i] === c.certo) {
    c.passo = 3;
    m6Resolver(c, c.tent === 0);
  } else {
    c.tent++;
    c.erradas.push(i);
    m6Erro(c);
    mmj6.aviso = 'Essa troca não combina com a situação. Tente outra.';
  }
  renderCIMissingMeaning();
}
function m6TelaFix(c) {
  const tk = c.frase.split(' ');
  const toks = tk
    .map((t, k) => {
      const cls = c.passo >= 2 && k === c.tokSel ? (c.passo === 3 ? 'certo' : 'mmj6-sel') : c.tokErr.indexOf(k) >= 0 ? 'errado' : '';
      const txt = c.passo === 3 && k === c.tokSel ? m6Esc(c.certo) : m6Esc(t);
      return m6Chip(txt, cls, `mmj6FTok(${k})`, c.passo !== 1);
    })
    .join('');
  const ops = c.passo === 2 ? `<div class="mmj-instrucao">Escolha a palavra que deve ficar no lugar de <b>${m6Esc(c.erro)}</b>:</div><div class="mmj-grade-pal mmj-banco">${c.opts2.map((o, i) => m6Chip(m6Esc(o), c.erradas.indexOf(i) >= 0 ? 'errado' : '', `mmj6FOp(${i})`, c.erradas.indexOf(i) >= 0)).join('')}</div>` : '';
  const final = c.passo === 3 ? `<div class="mmj6-frase">${m6Esc(c.frase.replace(c.erro, c.certo))}</div>` : '';
  return `${m6Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m6Dica(c)}<div class="mmj-grade-pal mmj-banco">${toks}</div>${ops}${final}${m6Fb(c)}`;
}

// ── Escrita livre (por palavras-chave) ────────────────────────────

function mmj6LivreIn(v) {
  m6C().txt = v;
}
function m6Achadas(c) {
  const t = ' ' + m6Norm(c.txt) + ' ';
  return c.chaves.map((g) => g.some((w) => t.indexOf(w.toLowerCase()) >= 0));
}
function mmj6LivreConf() {
  const c = m6C();
  if (c.resolvido) return;
  const el = document.getElementById('mmj6-livre');
  if (el) c.txt = el.value;
  if (!c.txt.trim()) {
    mmj6.aviso = 'Escreva a sua resposta antes de conferir.';
    renderCIMissingMeaning();
    return;
  }
  c.tent++;
  const ach = m6Achadas(c);
  const n = ach.filter(Boolean).length;
  if (n >= c.minimo) m6Resolver(c, c.tent === 1);
  else {
    m6Erro(c);
    mmj6.aviso = `Achei ${n} de ${c.minimo} ideia(s) necessária(s). Releia a pista e reescreva.${c.tent >= 2 ? ' Se quiser, veja o modelo.' : ''}`;
  }
  renderCIMissingMeaning();
}
function mmj6LivreModelo() {
  const c = m6C();
  if (c.resolvido) return;
  m6Resolver(c, false);
  renderCIMissingMeaning();
}
function m6TelaLivre(c) {
  const ver = c.resolvido ? '' : `<div class="mmj-botoes">${c.tent >= 2 ? '<button type="button" class="mmj-btn" onclick="mmj6LivreModelo()">Ver o modelo e continuar</button>' : ''}<button type="button" class="mmj-btn prim" onclick="mmj6LivreConf()">Conferir</button></div>`;
  const modelo = c.resolvido ? `<div class="mmj3-exp"><b>Modelo:</b> <span class="mmj3-ingles">${m6Esc(c.modelo)}</span><br>${c.exp}</div>` : '';
  return `${m6Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m6Dica(c)}
    <textarea id="mmj6-livre" class="mmj6-livre" rows="3" placeholder="Escreva em inglês" ${c.resolvido ? 'disabled' : ''} oninput="mmj6LivreIn(this.value)" autocapitalize="off" spellcheck="false">${m6Esc(c.txt)}</textarea>${ver}${modelo}`;
}

// ── Tela do jogo, lição, resultado e menu ─────────────────────────

function m6TelaJogo() {
  const j = MMJ6_JOGOS[mmj6.id];
  const c = m6C();
  const corpo = { mcq: m6TelaMcq, multi: m6TelaMulti, order: m6TelaOrder, build: m6TelaBuild, match: m6TelaMatch, fix: m6TelaFix, livre: m6TelaLivre }[c.k](c);
  const bol = mmj6.rs.map((x, k) => `<i class="${k < mmj6.i ? 'ok' : k === mmj6.i ? 'on' : ''}"></i>`).join('');
  return `
    ${mmjCabecalho(MMJ_FASES[5])}
    <div class="mmj4-topo"><button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button><div class="mmj4-topo-nome"><b>${j.num}</b> ${j.nome}</div></div>
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${j.num}</span> ${m6Rot(c)}</div>
      ${corpo}
    </div>
    <div class="mmj-status" aria-live="polite">${mmj6.aviso ? `<div class="mmj-aviso">${mmj6.aviso}</div>` : ''}</div>
    <div class="mmj-barra"><div class="mmj-contagem"><strong>${mmj6.i + (c.resolvido ? 1 : 0)}</strong> de ${mmj6.rs.length} desafios<div class="mmj-progresso" aria-hidden="true">${bol}</div></div>
      <div class="mmj-botoes">${c.resolvido ? m6BtnProx() : ''}</div></div>`;
}

function m6TelaLicao() {
  const j = MMJ6_JOGOS[mmj6.id];
  const s = j.licao[mmj6.slide];
  const ult = mmj6.slide === j.licao.length - 1;
  let img = '';
  if (s.cena) img = m6Cena(s.cena, mmj6.dest);
  if (s.hist) {
    const ehTir = !!s.ordem;
    img = `<div class="mmj6-quadros">${MMJ6_HIST[s.hist].q.map((_, i) => m6Quadro(s.hist, i, null, { mostrarNum: true, balao: ehTir, guiado: true, dest: mmj6.dest === i })).join('')}</div>`;
  }
  const itens = s.itens
    .map((it, k) => {
      const chave = it.el !== undefined ? it.el : it.q ? it.q[1] : null;
      const clic = chave !== null;
      const rel = it.clock ? `<span class="mmj6-mini">${m6Relogio(it.clock)}</span>` : '';
      return `<${clic ? 'button type="button"' : 'div'} class="mmj6-item ${clic ? 'clic' : ''} ${clic && mmj6.dest === chave ? 'dest' : ''}" ${clic ? `onclick="mmj6Dest(${typeof chave === 'number' ? chave : `'${chave}'`})"` : ''}>${rel}<span class="mmj3-ingles">${m6Esc(it.en)}</span>${it.pt ? `<small>${it.pt}</small>` : ''}</${clic ? 'button' : 'div'}>`;
    })
    .join('');
  const ficha = mmj6.slide === 0 ? `<details class="mmj6-ficha"><summary>Ficha pedagógica deste minijogo</summary><dl>${Object.keys(j.ficha).map((k) => `<dt>${k}</dt><dd>${j.ficha[k]}</dd>`).join('')}</dl></details>` : '';
  return `
    ${mmjCabecalho(MMJ_FASES[5])}
    <div class="mmj4-topo"><button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button><div class="mmj4-topo-nome"><b>${j.num}</b> ${j.nome}</div></div>
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${j.num}</span> Aprenda antes de jogar · ${mmj6.slide + 1} de ${j.licao.length}</div>
      <div class="mmj-instrucao"><strong>${s.tit}</strong></div>
      ${img}
      <div class="mmj6-itens">${itens}</div>
      ${s.nota ? `<div class="mmj5-pista">${s.nota}</div>` : ''}
      ${ficha}
    </div>
    <div class="mmj-barra"><div class="mmj-contagem">Nada é cobrado sem ter sido ensinado.</div>
      <div class="mmj-botoes">${mmj6.slide > 0 ? '<button type="button" class="mmj-btn" onclick="mmj6Slide(-1)">← Anterior</button>' : ''}${ult ? '<button type="button" class="mmj-btn prim" onclick="mmj6Comecar()">Começar os desafios</button>' : '<button type="button" class="mmj-btn prim" onclick="mmj6Slide(1)">Próxima →</button>'}</div></div>`;
}

function m6TelaResultado() {
  const j = MMJ6_JOGOS[mmj6.id];
  const total = mmj6.rs.length,
    p = mmj6.primeira;
  const salvo = mmj6Ler();
  const melhor = ((salvo.jogos || {})[mmj6.id] || {}).melhor || p;
  const msg = p === total ? 'Tudo de primeira. Excelente.' : p >= Math.ceil(total * 0.6) ? 'Muito bom. O que errou fica marcado para rever.' : 'Esse conteúdo leva tempo, e está tudo bem. Rejogue: a lição fica sempre disponível.';
  const hab = {};
  mmj6.regs.forEach((g) => {
    hab[g.hab] = hab[g.hab] || [0, 0];
    hab[g.hab][1]++;
    if (g.ok) hab[g.hab][0]++;
  });
  const habHtml = Object.keys(hab).map((k) => `<span class="mmj4-estado"><b>${hab[k][0]}/${hab[k][1]}</b> ${MMJ6_HAB[k]}</span>`).join('');
  const erros = mmj6.rs.filter((c) => c.tent > 0 || (c.k === 'livre' && c.tent > 0)).map((c) => `<div class="mmj3-res-frase"><span class="mmj3-ingles">${m6Esc(c.p)}</span><span>${c.exp}</span></div>`).join('');
  const ordem = Object.keys(MMJ6_JOGOS);
  const nx = ordem[ordem.indexOf(mmj6.id) + 1];
  return `
    ${mmjCabecalho(MMJ_FASES[5])}
    <div class="mmj-res">
      <div class="mmj-res-trofeu" data-sem-icone>${p === total ? '🏆' : p >= 3 ? '🎯' : '💪'}</div>
      <div class="mmj-res-kicker">${j.num} · ${j.nome}</div>
      <div class="mmj-res-nota"><strong>${p}</strong> de ${total} de primeira</div>
      <div class="mmj-res-msg">${msg}</div>
      <div class="mmj4-estados">${habHtml}<small>cada habilidade é registrada separadamente</small></div>
      <div class="mmj-res-meta">melhor resultado: ${melhor}/${total}</div>
      ${erros ? `<div class="mmj-res-lista"><div class="mmj4-nota">Para rever:</div>${erros}</div>` : ''}
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="mmj6Abrir('${mmj6.id}')">Ver a lição de novo</button>
        <button type="button" class="mmj-btn prim" onclick="mmj6Comecar()">Jogar de novo</button>
        ${nx ? `<button type="button" class="mmj-btn prim" onclick="mmj6Abrir('${nx}')">Próximo: ${MMJ6_JOGOS[nx].num} ${MMJ6_JOGOS[nx].nome} →</button>` : `<button type="button" class="mmj-btn prim" onclick="mmjAvancarFase(7)">Avançar para a Fase 07 →</button>`}
      </div>
    </div>`;
}

function m6TelaMenu() {
  const salvo = mmj6Ler();
  const js = salvo.jogos || {};
  const card = (id) => {
    const j = MMJ6_JOGOS[id];
    const s = js[id];
    const n = j.rodadas.length;
    const rever = s ? Object.keys(s.e || {}).length : 0;
    return `<button type="button" class="mmj4-modo" onclick="mmj6Abrir('${id}')">
      <span class="mmj4-modo-num" data-sem-icone>${j.num}</span>
      <span class="mmj4-modo-txt"><b>${j.nome}${j.imagem ? ' · com imagens' : ''}</b><span>${j.desc}</span><small>${s ? 'melhor: ' + s.melhor + '/' + n + ' · ' + s.partidas + ' partida(s)' + (rever ? ' · ' + rever + ' para rever' : '') : n + ' desafios · ainda não jogado'}</small></span>
    </button>`;
  };
  const hab = salvo.hab || {};
  const habHtml = Object.keys(MMJ6_HAB).map((k) => `<span class="mmj4-estado"><b>${hab[k] ? hab[k][0] + '/' + hab[k][1] : '—'}</b> ${MMJ6_HAB[k]}</span>`).join('');
  const etapas = MMJ6_ETAPAS.map((e) => `
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${e.n}</span> Etapa 0${e.n} · ${e.nome}</div>
      <div class="mmj-instrucao">${e.desc}</div>
      <div class="mmj4-modos">${Object.keys(MMJ6_JOGOS).filter((id) => MMJ6_JOGOS[id].etapa === e.n).map(card).join('')}</div>
    </div>`).join('');
  return `
    ${mmjCabecalho(MMJ_FASES[5])}
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">★</span> Como funciona</div>
      <div class="mmj-instrucao">Nesta fase você sai das palavras isoladas e passa a <strong>compreender mensagens</strong>: primeiro o que acontece (quem, o quê, onde), depois <strong>quando</strong> acontece (rotina, passado, horas) e por fim <strong>conversas</strong>. A ordem recomendada é 1 → 2 → 3. Cada minijogo ensina antes de cobrar: a primeira metade dos desafios tem dica em português; a segunda não tem. Os minijogos marcados com imagens mostram, por enquanto, um aviso com a descrição da imagem que deve ser inserida.</div>
      <div class="mmj4-estados">${habHtml}<small>acertos de primeira, por habilidade</small></div>
    </div>
    ${etapas}`;
}

// Corpo da Fase 6 (chamado por renderCIMissingMeaning).
function mmj6Corpo() {
  if (!mmj6 || mmj6.view === 'menu') mmj6 = { view: 'licao', id: Object.keys(MMJ6_JOGOS)[0], slide: 0, dest: null, regs: [], aviso: '' }; // fase contínua: abre direto no 1º minijogo, sem menu de escolha
  if (mmj6.view === 'licao') return m6TelaLicao();
  if (mmj6.view === 'jogo') return m6TelaJogo();
  if (mmj6.view === 'fim') return m6TelaResultado();
  return m6TelaMenu();
}
