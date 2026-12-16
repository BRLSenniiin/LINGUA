// ═════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 08 "Descubra, interprete e conecte o mundo"
// Depende de: dados/missing-meaning-fase08-dados.js (mapas e os 18 minijogos),
//             js/missing-meaning-fase04.js (mmj4Esc) e js/missing-meaning-jogo01.js (cabeçalho, mmjEmbaralhar).
// Mesmo motor da Fase 07: lição (apresentação antes do desafio) → desafios guiados → desafios independentes
// → resultado por habilidade. Cada erro mostra a explicação do porquê, e a pessoa pode tentar de novo.
// A fase é CONTÍNUA: abre direto no minijogo 1.1 e cada resultado leva ao próximo, até o caso final (6.3).
// Não usa inteligência artificial: a escrita livre é conferida por palavras-chave e sempre mostra o modelo.
// ═════════════════════════════════════════════════════════════════

const MMJ8_STORE_KEY = 'lingua-mmj08-v1';
let mmj8 = null; // estado da tela da Fase 7 (null = ainda não abriu)

// ── Armazenamento ─────────────────────────────────────────────────

function mmj8Ler() {
  try {
    return JSON.parse(localStorage.getItem(MMJ8_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function mmj8Gravar(d) {
  try {
    localStorage.setItem(MMJ8_STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}
function m8Reg(id) {
  const d = mmj8Ler();
  d.jogos = d.jogos || {};
  d.jogos[id] = d.jogos[id] || { partidas: 0, melhor: 0, e: {} };
  return { d: d, j: d.jogos[id] };
}
// Marca um erro no desafio (volta como "para rever" no menu).
function m8Erro(c) {
  const r = m8Reg(mmj8.id);
  r.j.e[c.idx] = (r.j.e[c.idx] || 0) + 1;
  mmj8Gravar(r.d);
}
function m8Acerto(c) {
  const r = m8Reg(mmj8.id);
  if (r.j.e[c.idx] && c.tent === 1) {
    r.j.e[c.idx]--;
    if (r.j.e[c.idx] <= 0) delete r.j.e[c.idx];
    mmj8Gravar(r.d);
  }
}

// ── Utilidades ────────────────────────────────────────────────────

function m8Norm(t) {
  return String(t).toLowerCase().replace(/[’']/g, '').replace(/[.,!?;:]/g, ' ').replace(/\s+/g, ' ').trim();
}
function m8Esc(t) {
  return typeof mmj4Esc === 'function' ? mmj4Esc(t) : String(t).replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
}
function m8Chip(texto, cls, onclick, disabled, longo) {
  return `<button type="button" class="mmj-palavra mmj3-chip ${cls || ''} ${longo ? 'mmj5-longo' : ''}" ${disabled ? 'disabled' : ''} onclick="${onclick}"><span>${texto}</span></button>`;
}
function m8Ing(t) {
  return `<span class="mmj3-ingles">${t}</span>`;
}
function m8EmbDiferente(n) {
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
const M8_LETRAS = ['A', 'B', 'C', 'D'];

// ── Relógio analógico (desenhado por código) ──────────────────────

function m8Relogio(hm) {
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

function m8Cena(id, dest) {
  const c = MMJ8_CENAS[id];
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
function m8Quadro(h, i, letra, opc) {
  opc = opc || {};
  const H = MMJ8_HIST[h],
    q = H.q[i];
  const balao = opc.balao
    ? `<div class="mmj6-balao"><b>${q.quem}:</b> <span class="mmj3-ingles">${m8Esc(q.en)}</span>${opc.guiado ? `<small>${q.pt}</small>` : ''}</div>`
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

// ── Áudio (voz do navegador) e mapas desenhados por código ────────

let M8_VOZ = null;
function m8TemVoz() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function';
}
function m8Voz() {
  if (M8_VOZ) return M8_VOZ;
  const vs = (window.speechSynthesis.getVoices && window.speechSynthesis.getVoices()) || [];
  M8_VOZ = vs.find((v) => /^en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
  return M8_VOZ;
}
// linhas: texto ou lista de { q, t } (q = quem fala). devagar = velocidade menor.
function mmj8Falar(id, devagar) {
  if (!m8TemVoz()) return;
  const el = document.getElementById(id);
  if (!el) return;
  let linhas;
  try { linhas = JSON.parse(el.getAttribute('data-linhas')); } catch (e) { return; }
  const ss = window.speechSynthesis;
  ss.cancel();
  const quem = {};
  linhas.forEach((l) => {
    const u = new SpeechSynthesisUtterance(l.t);
    u.lang = 'en-US';
    const v = m8Voz();
    if (v) u.voice = v;
    u.rate = devagar ? 0.65 : 0.9;
    if (l.q) {
      if (quem[l.q] === undefined) quem[l.q] = Object.keys(quem).length;
      u.pitch = quem[l.q] % 2 === 0 ? 1 : 0.7;
    }
    ss.speak(u);
  });
}
// Fala o texto de um botão 🔊 da lição (tira nomes de quem fala, como "Ben:").
function mmj8Dizer(el) {
  if (!m8TemVoz()) return;
  const t = (el.getAttribute('data-t') || '').replace(/^[A-Za-z]+:\s*/, '');
  const ss = window.speechSynthesis;
  ss.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = 'en-US';
  const v = m8Voz();
  if (v) u.voice = v;
  u.rate = 0.85;
  ss.speak(u);
}
let M8_AUDIO_N = 0;
function m8Audio(o) {
  const linhas = (Array.isArray(o) ? o : [o]).map((l) => (typeof l === 'string' ? { t: l } : l));
  const id = 'mmj7-aud-' + ++M8_AUDIO_N;
  if (!m8TemVoz()) {
    return `<div class="mmj5-pista"><b>Sem voz neste navegador.</b> Texto do áudio: ${linhas.map((l) => (l.q ? l.q + ': ' : '') + m8Esc(l.t)).join(' / ')}</div>`;
  }
  return `<div class="mmj7-audio" id="${id}" data-linhas="${m8Esc(JSON.stringify(linhas))}">
    <button type="button" class="mmj-btn prim" onclick="mmj8Falar('${id}', false)">▶ Ouvir</button>
    <button type="button" class="mmj-btn" onclick="mmj8Falar('${id}', true)">Ouvir devagar</button>
  </div>`;
}
// Mapa em grade: MMJ8_MAPAS[id] = { linhas: [ { rua: 'texto' } | { cel: [ { e, n, s? } ] } ] }
function m8Mapa(id, dest) {
  const m = MMJ8_MAPAS[id];
  if (!m) return '';
  const linhas = m.linhas
    .map((l) => {
      if (l.rua !== undefined) return `<div class="mmj7-rua">${l.rua}</div>`;
      return `<div class="mmj7-fila">${l.cel
        .map((c) => (c ? `<div class="mmj7-cel${dest && dest === c.n ? ' dest' : ''}"><span class="mmj7-emo" ${c.s ? `style="font-size:${c.s}px"` : ''}>${c.e}</span><small>${c.n}</small></div>` : '<div class="mmj7-cel vazia"></div>'))
        .join('')}</div>`;
    })
    .join('');
  return `<div class="mmj7-mapa" role="img" aria-label="${m8Esc(m.titulo)}"><div class="mmj7-mapa-tit">${m.titulo}</div>${linhas}</div>`;
}

// ── Contexto de um desafio (o que aparece acima da pergunta) ──────

function m8Ctx(c) {
  const x = c.ctx || {};
  let h = '';
  if (x.sit) h += `<div class="mmj5-pista"><b>Situação:</b> ${x.sit}</div>`;
  if (x.cena) h += m8Cena(x.cena, null);
  if (x.quadros) {
    const n = x.quadrosAte || 4;
    const perm = c.perm.slice(0, n);
    h += `<div class="mmj6-quadros">${perm.map((fi, p) => m8Quadro(x.quadros, fi, M8_LETRAS[p], { balao: x.balao, guiado: c.guiado })).join('')}</div>`;
  }
  if (x.ouvir) h += m8Audio(x.ouvir);
  if (x.mapa) h += m8Mapa(x.mapa, x.mapaDest);
  if (x.relogio) h += `<div class="mmj6-relogio-cx">${m8Relogio(x.relogio)}</div>`;
  if (x.texto) h += `<div class="mmj6-texto mmj7-pre">${m8Esc(x.texto)}</div>`;
  if (x.frase) h += `<div class="mmj6-frase">${m8Esc(x.frase)}</div>`;
  if (x.dialogo) {
    h += `<div class="mmj6-dialogo">${x.dialogo
      .map((l) => `<div class="mmj6-fala"><b>${l.q}:</b> ${l.gap ? '<span class="mmj5-lacuna">&nbsp;&nbsp;&nbsp;&nbsp;?&nbsp;&nbsp;&nbsp;&nbsp;</span>' : `<span class="mmj3-ingles">${m8Esc(l.t)}</span>`}</div>`)
      .join('')}</div>`;
  }
  return h;
}
function m8Dica(c) {
  return c.guiado && c.pt ? `<div class="mmj5-pista"><b>Dica:</b> ${c.pt}</div>` : '';
}
// letra do quadro f (para peças de ordem e pares)
function m8LetraDe(c, f) {
  return M8_LETRAS[c.perm.indexOf(f)];
}
function m8Rot(c) {
  return `${c.guiado ? 'Guiado' : 'Independente'} · ${MMJ8_HAB[c.hab]} · ${mmj8.i + 1} de ${mmj8.rs.length}`;
}

// ── Montagem da partida ───────────────────────────────────────────

function m8Preparar(j) {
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
    if (c.ctx && c.ctx.quadros) c.perm = m8EmbDiferente(4);
    if (c.opts) c.opts = mmjEmbaralhar(c.opts);
    if (c.k === 'multi') c.sel = [];
    if (c.k === 'order') {
      c.emb = m8EmbDiferente(c.itens.length);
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
      c.dir = m8EmbDiferente(c.pares.length);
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

function mmj8Abrir(id) {
  mmj8 = { view: 'licao', id: id, slide: 0, dest: null, regs: [], aviso: '' };
  renderCIMissingMeaning();
}
function mmj8Slide(d) {
  const j = MMJ8_JOGOS[mmj8.id];
  mmj8.slide = Math.max(0, Math.min(j.licao.length - 1, mmj8.slide + d));
  mmj8.dest = null;
  renderCIMissingMeaning();
}
function mmj8Dest(k) {
  mmj8.dest = mmj8.dest === k ? null : k;
  renderCIMissingMeaning();
}
function mmj8Comecar() {
  const j = MMJ8_JOGOS[mmj8.id];
  mmj8.view = 'jogo';
  mmj8.rs = m8Preparar(j);
  mmj8.i = 0;
  mmj8.primeira = 0;
  mmj8.regs = [];
  mmj8.aviso = '';
  renderCIMissingMeaning();
}
function m8C() {
  return mmj8.rs[mmj8.i];
}
function mmj8Prox() {
  mmj8.aviso = '';
  if (mmj8.i + 1 >= mmj8.rs.length) m8Concluir();
  else mmj8.i++;
  renderCIMissingMeaning();
}
function m8Resolver(c, primeira) {
  c.resolvido = true;
  mmj8.regs.push({ hab: c.hab, ok: primeira });
  if (primeira) {
    mmj8.primeira++;
    m8Acerto(c);
  }
  mmj8.aviso = '';
}
function m8Concluir() {
  mmj8.view = 'fim';
  const r = m8Reg(mmj8.id);
  r.j.partidas++;
  r.j.melhor = Math.max(r.j.melhor, mmj8.primeira);
  r.d.hab = r.d.hab || {};
  mmj8.regs.forEach((g) => {
    const h = (r.d.hab[g.hab] = r.d.hab[g.hab] || [0, 0]);
    h[1]++;
    if (g.ok) h[0]++;
  });
  mmj8Gravar(r.d);
}
function m8BtnProx() {
  const ult = mmj8.i + 1 >= mmj8.rs.length;
  return `<button type="button" class="mmj-btn prim" onclick="mmj8Prox()">${ult ? 'Ver resultado' : 'Próximo'}</button>`;
}
// O erro precisa ensinar: na escolha única a explicação aparece já no primeiro erro;
// nos demais tipos, a partir da segunda tentativa errada.
function m8Porque(c, ja) {
  return c && c.exp && (ja || c.tent >= 2) ? ' <b>Por quê:</b> ' + c.exp : '';
}
function m8Fb(c) {
  return c.resolvido ? `<div class="mmj3-exp"><b>Isso mesmo.</b> ${c.exp}</div>` : '';
}

// ── Escolha única ─────────────────────────────────────────────────

function mmj8Resp(i) {
  const c = m8C();
  if (c.resolvido || c.erradas.indexOf(i) >= 0) return;
  c.tent++;
  if (c.opts[i].ok) m8Resolver(c, c.tent === 1);
  else {
    c.erradas.push(i);
    m8Erro(c);
    mmj8.aviso = 'Essa não é a melhor.' + m8Porque(c, true) + ' Tente outra.';
  }
  renderCIMissingMeaning();
}
function m8TelaMcq(c) {
  const longo = c.opts.some((o) => o.t.length > 24);
  const chips = c.opts.map((o, i) => m8Chip(m8Esc(o.t), c.resolvido && o.ok ? 'certo' : c.erradas.indexOf(i) >= 0 ? 'errado' : '', `mmj8Resp(${i})`, c.resolvido || c.erradas.indexOf(i) >= 0, longo)).join('');
  return `${m8Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m8Dica(c)}<div class="mmj-grade-pal mmj-banco ${longo ? 'mmj5-opcoes' : ''}">${chips}</div>${m8Fb(c)}`;
}

// ── Marcar várias ─────────────────────────────────────────────────

function mmj8Tog(i) {
  const c = m8C();
  if (c.resolvido) return;
  const p = c.sel.indexOf(i);
  if (p >= 0) c.sel.splice(p, 1);
  else c.sel.push(i);
  renderCIMissingMeaning();
}
function mmj8Conf() {
  const c = m8C();
  if (c.resolvido || !c.sel.length) return;
  c.tent++;
  const certas = c.opts.filter((o) => o.ok).length;
  const acertou = c.sel.filter((i) => c.opts[i].ok).length;
  const erradas = c.sel.length - acertou;
  if (acertou === certas && erradas === 0) m8Resolver(c, c.tent === 1);
  else {
    m8Erro(c);
    mmj8.aviso = erradas ? `Você marcou ${acertou} certa(s) e ${erradas} que não combina(m). Revise as marcadas.` + m8Porque(c) : `Faltam ${certas - acertou} resposta(s) certa(s). Procure mais.` + m8Porque(c);
  }
  renderCIMissingMeaning();
}
function m8TelaMulti(c) {
  const chips = c.opts.map((o, i) => m8Chip(m8Esc(o.t), c.resolvido ? (o.ok ? 'certo' : '') : c.sel.indexOf(i) >= 0 ? 'mmj6-sel' : '', `mmj8Tog(${i})`, c.resolvido, true)).join('');
  return `${m8Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m8Dica(c)}<div class="mmj-grade-pal mmj-banco mmj5-opcoes">${chips}</div>${c.resolvido ? '' : `<div class="mmj-botoes"><button type="button" class="mmj-btn prim" onclick="mmj8Conf()" ${c.sel.length ? '' : 'disabled'}>Conferir</button></div>`}${m8Fb(c)}`;
}

// ── Colocar em ordem ──────────────────────────────────────────────

function m8OLabel(c, it) {
  if (typeof it === 'string') return m8Esc(it);
  return `Quadro ${m8LetraDe(c, it.q[1])}`;
}
function mmj8OAdd(k) {
  const c = m8C();
  if (c.resolvido || c.sel.indexOf(k) >= 0) return;
  c.sel.push(k);
  renderCIMissingMeaning();
}
function mmj8ORem(p) {
  const c = m8C();
  if (c.resolvido) return;
  c.sel.splice(p, 1);
  renderCIMissingMeaning();
}
function mmj8OLimpar() {
  const c = m8C();
  if (c.resolvido) return;
  c.sel = [];
  renderCIMissingMeaning();
}
function mmj8OConf() {
  const c = m8C();
  if (c.resolvido || c.sel.length < c.itens.length) return;
  c.tent++;
  const certas = c.sel.filter((v, p) => v === p).length;
  if (certas === c.itens.length) m8Resolver(c, c.tent === 1);
  else {
    m8Erro(c);
    mmj8.aviso = `${certas} de ${c.itens.length} estão na posição certa. Mexa nas outras: toque numa peça colocada para tirá-la.` + m8Porque(c);
  }
  renderCIMissingMeaning();
}
function m8TelaOrder(c) {
  const longo = c.itens.some((t) => typeof t === 'string' && t.length > 22);
  const slots = c.itens.map((_, p) => (c.sel[p] !== undefined ? m8Chip(`${p + 1}. ${m8OLabel(c, c.itens[c.sel[p]])}`, c.resolvido ? 'certo' : '', `mmj8ORem(${p})`, c.resolvido, longo) : `<span class="mmj6-vazio">${p + 1}.</span>`)).join('');
  const pecas = c.emb.map((k) => m8Chip(m8OLabel(c, c.itens[k]), '', `mmj8OAdd(${k})`, c.resolvido || c.sel.indexOf(k) >= 0, longo)).join('');
  return `${m8Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m8Dica(c)}
    <div class="mmj5-pecas"><span>Sua ordem</span></div><div class="mmj-grade-pal mmj-banco ${longo ? 'mmj5-opcoes' : ''}">${slots}</div>
    <div class="mmj5-pecas"><span>Peças</span></div><div class="mmj-grade-pal mmj-banco ${longo ? 'mmj5-opcoes' : ''}">${pecas}</div>
    ${c.resolvido ? '' : `<div class="mmj-botoes"><button type="button" class="mmj-btn" onclick="mmj8OLimpar()">Limpar</button><button type="button" class="mmj-btn prim" onclick="mmj8OConf()" ${c.sel.length < c.itens.length ? 'disabled' : ''}>Conferir</button></div>`}${m8Fb(c)}`;
}

// ── Montar a frase com peças ──────────────────────────────────────

function mmj8BAdd(k) {
  const c = m8C();
  if (c.resolvido || c.sel.indexOf(k) >= 0) return;
  c.sel.push(k);
  renderCIMissingMeaning();
}
function mmj8BRem(p) {
  const c = m8C();
  if (c.resolvido) return;
  c.sel.splice(p, 1);
  renderCIMissingMeaning();
}
function mmj8BLimpar() {
  const c = m8C();
  if (c.resolvido) return;
  c.sel = [];
  renderCIMissingMeaning();
}
function mmj8BConf() {
  const c = m8C();
  if (c.resolvido || !c.sel.length) return;
  c.tent++;
  const txt = m8Norm(c.sel.map((k) => c.tk[k]).join(' '));
  const aceitas = [c.alvo].concat(c.alts).map(m8Norm);
  if (aceitas.indexOf(txt) >= 0) m8Resolver(c, c.tent === 1);
  else {
    m8Erro(c);
    const extras = c.sel.filter((k) => k >= c.alvo.split(' ').length).length;
    mmj8.aviso = extras ? 'Alguma peça não pertence a esta frase. Tire-a e confira a ordem.' + m8Porque(c) : 'As peças estão certas, mas a ordem ou a quantidade ainda não está. Tente de novo.' + m8Porque(c);
  }
  renderCIMissingMeaning();
}
function m8TelaBuild(c) {
  const slots = c.sel.length ? c.sel.map((k, p) => m8Chip(m8Esc(c.tk[k]), c.resolvido ? 'certo' : '', `mmj8BRem(${p})`, c.resolvido)).join('') : '<span class="mmj6-vazio">Toque nas peças abaixo, na ordem da frase.</span>';
  const pecas = c.pool.map((k) => m8Chip(m8Esc(c.tk[k]), '', `mmj8BAdd(${k})`, c.resolvido || c.sel.indexOf(k) >= 0)).join('');
  return `${m8Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m8Dica(c)}
    <div class="mmj5-pecas"><span>Sua frase</span></div><div class="mmj-grade-pal mmj-banco">${slots}</div>
    <div class="mmj5-pecas"><span>Peças</span></div><div class="mmj-grade-pal mmj-banco">${pecas}</div>
    ${c.resolvido ? '' : `<div class="mmj-botoes"><button type="button" class="mmj-btn" onclick="mmj8BLimpar()">Limpar</button><button type="button" class="mmj-btn prim" onclick="mmj8BConf()" ${c.sel.length ? '' : 'disabled'}>Conferir</button></div>`}${m8Fb(c)}`;
}

// ── Ligar pares ───────────────────────────────────────────────────

function mmj8Par(lado, i) {
  const c = m8C();
  if (c.resolvido || c.feitos.indexOf(i) >= 0) return;
  if (lado === 'L') c.selL = c.selL === i ? null : i;
  else c.selR = c.selR === i ? null : i;
  if (c.selL !== null && c.selR !== null) {
    if (c.selL === c.selR) {
      c.feitos.push(c.selL);
      mmj8.aviso = '';
      if (c.feitos.length === c.pares.length) m8Resolver(c, c.tent === 0);
    } else {
      c.tent++;
      m8Erro(c);
      mmj8.aviso = 'Esse par não combina. Tente outra ligação.' + m8Porque(c);
    }
    c.selL = null;
    c.selR = null;
  }
  renderCIMissingMeaning();
}
function m8MatchLado(c, it) {
  if (typeof it === 'string') return m8Esc(it);
  if (it.clock) return m8Relogio(it.clock);
  return `Quadro ${m8LetraDe(c, it.q[1])}`;
}
function m8TelaMatch(c) {
  const esq = c.pares.map((p, i) => m8Chip(m8MatchLado(c, p[0]), c.feitos.indexOf(i) >= 0 ? 'certo' : c.selL === i ? 'mmj6-sel' : '', `mmj8Par('L',${i})`, c.feitos.indexOf(i) >= 0, true)).join('');
  const dir = c.dir.map((i) => m8Chip(m8MatchLado(c, c.pares[i][1]), c.feitos.indexOf(i) >= 0 ? 'certo' : c.selR === i ? 'mmj6-sel' : '', `mmj8Par('R',${i})`, c.feitos.indexOf(i) >= 0, true)).join('');
  return `${m8Ctx(c)}<div class="mmj-instrucao">${c.p} <small>Toque num item de cada coluna.</small></div>${m8Dica(c)}
    <div class="mmj6-colunas"><div class="mmj-grade-pal mmj-banco mmj5-opcoes">${esq}</div><div class="mmj-grade-pal mmj-banco mmj5-opcoes">${dir}</div></div>${m8Fb(c)}`;
}

// ── Achar a parte errada e corrigir ───────────────────────────────

function mmj8FTok(k) {
  const c = m8C();
  if (c.resolvido || c.passo !== 1 || c.tokErr.indexOf(k) >= 0) return;
  const tk = c.frase.split(' ');
  if (m8Norm(tk[k]) === m8Norm(c.erro)) {
    c.passo = 2;
    c.tokSel = k;
    mmj8.aviso = '';
  } else {
    c.tent++;
    c.tokErr.push(k);
    m8Erro(c);
    mmj8.aviso = 'Essa parte combina com a situação. Procure a que não combina.' + m8Porque(c);
  }
  renderCIMissingMeaning();
}
function mmj8FOp(i) {
  const c = m8C();
  if (c.resolvido || c.passo !== 2 || c.erradas.indexOf(i) >= 0) return;
  if (c.opts2[i] === c.certo) {
    c.passo = 3;
    m8Resolver(c, c.tent === 0);
  } else {
    c.tent++;
    c.erradas.push(i);
    m8Erro(c);
    mmj8.aviso = 'Essa troca não combina com a situação. Tente outra.' + m8Porque(c);
  }
  renderCIMissingMeaning();
}
function m8TelaFix(c) {
  const tk = c.frase.split(' ');
  const toks = tk
    .map((t, k) => {
      const cls = c.passo >= 2 && k === c.tokSel ? (c.passo === 3 ? 'certo' : 'mmj6-sel') : c.tokErr.indexOf(k) >= 0 ? 'errado' : '';
      const txt = c.passo === 3 && k === c.tokSel ? m8Esc(c.certo) : m8Esc(t);
      return m8Chip(txt, cls, `mmj8FTok(${k})`, c.passo !== 1);
    })
    .join('');
  const ops = c.passo === 2 ? `<div class="mmj-instrucao">Escolha a palavra que deve ficar no lugar de <b>${m8Esc(c.erro)}</b>:</div><div class="mmj-grade-pal mmj-banco">${c.opts2.map((o, i) => m8Chip(m8Esc(o), c.erradas.indexOf(i) >= 0 ? 'errado' : '', `mmj8FOp(${i})`, c.erradas.indexOf(i) >= 0)).join('')}</div>` : '';
  const final = c.passo === 3 ? `<div class="mmj6-frase">${m8Esc(c.frase.replace(c.erro, c.certo))}</div>` : '';
  return `${m8Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m8Dica(c)}<div class="mmj-grade-pal mmj-banco">${toks}</div>${ops}${final}${m8Fb(c)}`;
}

// ── Escrita livre (por palavras-chave) ────────────────────────────

function mmj8LivreIn(v) {
  m8C().txt = v;
}
function m8Achadas(c) {
  const t = ' ' + m8Norm(c.txt) + ' ';
  return c.chaves.map((g) => g.some((w) => t.indexOf(w.toLowerCase()) >= 0));
}
function mmj8LivreConf() {
  const c = m8C();
  if (c.resolvido) return;
  const el = document.getElementById('mmj6-livre');
  if (el) c.txt = el.value;
  if (!c.txt.trim()) {
    mmj8.aviso = 'Escreva a sua resposta antes de conferir.';
    renderCIMissingMeaning();
    return;
  }
  c.tent++;
  const ach = m8Achadas(c);
  const n = ach.filter(Boolean).length;
  if (n >= c.minimo) m8Resolver(c, c.tent === 1);
  else {
    m8Erro(c);
    mmj8.aviso = `Achei ${n} de ${c.minimo} ideia(s) necessária(s). Releia a pista e reescreva.${c.tent >= 2 ? ' Se quiser, veja o modelo.' : ''}`;
  }
  renderCIMissingMeaning();
}
function mmj8LivreModelo() {
  const c = m8C();
  if (c.resolvido) return;
  m8Resolver(c, false);
  renderCIMissingMeaning();
}
function m8TelaLivre(c) {
  const ver = c.resolvido ? '' : `<div class="mmj-botoes">${c.tent >= 2 ? '<button type="button" class="mmj-btn" onclick="mmj8LivreModelo()">Ver o modelo e continuar</button>' : ''}<button type="button" class="mmj-btn prim" onclick="mmj8LivreConf()">Conferir</button></div>`;
  const modelo = c.resolvido ? `<div class="mmj3-exp"><b>Modelo:</b> <span class="mmj3-ingles">${m8Esc(c.modelo)}</span><br>${c.exp}</div>` : '';
  return `${m8Ctx(c)}<div class="mmj-instrucao">${c.p}</div>${m8Dica(c)}
    <textarea id="mmj6-livre" class="mmj6-livre" rows="3" placeholder="Escreva em inglês" ${c.resolvido ? 'disabled' : ''} oninput="mmj8LivreIn(this.value)" autocapitalize="off" spellcheck="false">${m8Esc(c.txt)}</textarea>${ver}${modelo}`;
}

// ── Tela do jogo, lição, resultado e menu ─────────────────────────

function m8TelaJogo() {
  const j = MMJ8_JOGOS[mmj8.id];
  const c = m8C();
  const corpo = { mcq: m8TelaMcq, multi: m8TelaMulti, order: m8TelaOrder, build: m8TelaBuild, match: m8TelaMatch, fix: m8TelaFix, livre: m8TelaLivre }[c.k](c);
  const bol = mmj8.rs.map((x, k) => `<i class="${k < mmj8.i ? 'ok' : k === mmj8.i ? 'on' : ''}"></i>`).join('');
  return `
    ${mmjCabecalho(MMJ_FASES[7])}
    <div class="mmj4-topo"><button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button><div class="mmj4-topo-nome"><b>${j.num}</b> ${j.nome}</div></div>
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${j.num}</span> ${m8Rot(c)}</div>
      ${corpo}
    </div>
    <div class="mmj-status" aria-live="polite">${mmj8.aviso ? `<div class="mmj-aviso">${mmj8.aviso}</div>` : ''}</div>
    <div class="mmj-barra"><div class="mmj-contagem"><strong>${mmj8.i + (c.resolvido ? 1 : 0)}</strong> de ${mmj8.rs.length} desafios<div class="mmj-progresso" aria-hidden="true">${bol}</div></div>
      <div class="mmj-botoes">${c.resolvido ? m8BtnProx() : ''}</div></div>`;
}

function m8TelaLicao() {
  const j = MMJ8_JOGOS[mmj8.id];
  const s = j.licao[mmj8.slide];
  const ult = mmj8.slide === j.licao.length - 1;
  let img = '';
  if (s.cena) img = m8Cena(s.cena, mmj8.dest);
  if (s.mapa) img = m8Mapa(s.mapa, null);
  if (s.hist) {
    const ehTir = !!s.ordem;
    img = `<div class="mmj6-quadros">${MMJ8_HIST[s.hist].q.map((_, i) => m8Quadro(s.hist, i, null, { mostrarNum: true, balao: ehTir, guiado: true, dest: mmj8.dest === i })).join('')}</div>`;
  }
  const itens = s.itens
    .map((it, k) => {
      const chave = it.el !== undefined ? it.el : it.q ? it.q[1] : null;
      const clic = chave !== null;
      const rel = it.clock ? `<span class="mmj6-mini">${m8Relogio(it.clock)}</span>` : '';
      return `<${clic ? 'button type="button"' : 'div'} class="mmj6-item ${clic ? 'clic' : ''} ${clic && mmj8.dest === chave ? 'dest' : ''}" ${clic ? `onclick="mmj8Dest(${typeof chave === 'number' ? chave : `'${chave}'`})"` : ''}>${rel}<span class="mmj3-ingles">${m8Esc(it.en)}</span>${it.pt ? `<small>${it.pt}</small>` : ''}${!clic && m8TemVoz() ? `<button type="button" class="mmj7-fala" aria-label="Ouvir" data-t="${m8Esc(it.en)}" onclick="mmj8Dizer(this)">🔊</button>` : ''}</${clic ? 'button' : 'div'}>`;
    })
    .join('');
  const ficha = mmj8.slide === 0 ? `<details class="mmj6-ficha"><summary>Ficha pedagógica deste minijogo</summary><dl>${Object.keys(j.ficha).map((k) => `<dt>${k}</dt><dd>${j.ficha[k]}</dd>`).join('')}</dl></details>` : '';
  return `
    ${mmjCabecalho(MMJ_FASES[7])}
    <div class="mmj4-topo"><button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button><div class="mmj4-topo-nome"><b>${j.num}</b> ${j.nome}</div></div>
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${j.num}</span> Aprenda antes de jogar · ${mmj8.slide + 1} de ${j.licao.length}</div>
      ${mmj8.slide === 0 ? `<div class="mmj-instrucao"><small>Etapa 0${j.etapa} · ${MMJ8_ETAPAS[j.etapa - 1].nome}</small></div>` : ''}
      <div class="mmj-instrucao"><strong>${s.tit}</strong></div>
      ${img}
      <div class="mmj6-itens">${itens}</div>
      ${s.nota ? `<div class="mmj5-pista">${s.nota}</div>` : ''}
      ${ficha}
    </div>
    <div class="mmj-barra"><div class="mmj-contagem">Nada é cobrado sem ter sido ensinado.</div>
      <div class="mmj-botoes">${mmj8.slide > 0 ? '<button type="button" class="mmj-btn" onclick="mmj8Slide(-1)">← Anterior</button>' : ''}${ult ? '<button type="button" class="mmj-btn prim" onclick="mmj8Comecar()">Começar os desafios</button>' : '<button type="button" class="mmj-btn prim" onclick="mmj8Slide(1)">Próxima →</button>'}</div></div>`;
}

function m8TelaResultado() {
  const j = MMJ8_JOGOS[mmj8.id];
  const total = mmj8.rs.length,
    p = mmj8.primeira;
  const salvo = mmj8Ler();
  const melhor = ((salvo.jogos || {})[mmj8.id] || {}).melhor || p;
  const msg = p === total ? 'Tudo de primeira. Excelente.' : p >= Math.ceil(total * 0.6) ? 'Muito bom. O que errou fica marcado para rever.' : 'Esse conteúdo leva tempo, e está tudo bem. Rejogue: a lição fica sempre disponível.';
  const hab = {};
  mmj8.regs.forEach((g) => {
    hab[g.hab] = hab[g.hab] || [0, 0];
    hab[g.hab][1]++;
    if (g.ok) hab[g.hab][0]++;
  });
  const habHtml = Object.keys(hab).map((k) => `<span class="mmj4-estado"><b>${hab[k][0]}/${hab[k][1]}</b> ${MMJ8_HAB[k]}</span>`).join('');
  const erros = mmj8.rs.filter((c) => c.tent > 0 || (c.k === 'livre' && c.tent > 0)).map((c) => `<div class="mmj3-res-frase"><span class="mmj3-ingles">${m8Esc(c.p)}</span><span>${c.exp}</span></div>`).join('');
  const ordem = Object.keys(MMJ8_JOGOS);
  const nx = ordem[ordem.indexOf(mmj8.id) + 1];
  return `
    ${mmjCabecalho(MMJ_FASES[7])}
    <div class="mmj-res">
      <div class="mmj-res-trofeu" data-sem-icone>${p === total ? '🏆' : p >= 3 ? '🎯' : '💪'}</div>
      <div class="mmj-res-kicker">${j.num} · ${j.nome}</div>
      <div class="mmj-res-nota"><strong>${p}</strong> de ${total} de primeira</div>
      <div class="mmj-res-msg">${msg}</div>
      <div class="mmj4-estados">${habHtml}<small>cada habilidade é registrada separadamente</small></div>
      <div class="mmj-res-meta">melhor resultado: ${melhor}/${total}</div>
      ${erros ? `<div class="mmj-res-lista"><div class="mmj4-nota">Para rever:</div>${erros}</div>` : ''}
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="mmj8Abrir('${mmj8.id}')">Ver a lição de novo</button>
        <button type="button" class="mmj-btn prim" onclick="mmj8Comecar()">Jogar de novo</button>
        ${nx ? `<button type="button" class="mmj-btn prim" onclick="mmj8Abrir('${nx}')">${MMJ8_JOGOS[nx].etapa !== j.etapa ? 'Próxima etapa' : 'Próximo'}: ${MMJ8_JOGOS[nx].num} ${MMJ8_JOGOS[nx].nome} →</button>` : `<button type="button" class="mmj-btn prim" onclick="setCIGameTab(null)">Fase 08 concluída · ← Jogos</button>`}
      </div>
    </div>`;
}

// Corpo da Fase 7 (chamado por renderCIMissingMeaning).
function mmj8Corpo() {
  if (!mmj8 || mmj8.view === 'menu') mmj8 = { view: 'licao', id: Object.keys(MMJ8_JOGOS)[0], slide: 0, dest: null, regs: [], aviso: '' }; // fase contínua: abre direto no 1º minijogo, sem menu de escolha
  if (mmj8.view === 'licao') return m8TelaLicao();
  if (mmj8.view === 'jogo') return m8TelaJogo();
  if (mmj8.view === 'fim') return m8TelaResultado();
  return m8TelaLicao();
}
