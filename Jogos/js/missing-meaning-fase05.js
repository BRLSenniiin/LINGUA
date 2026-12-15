// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 05 "Características, estados e descrições"
// Depende de: dados/missing-meaning-fase05-dados.js (palavras, elementos, contrastes, situações,
//             tabuleiros, detetive, oficina) e de js/missing-meaning-fase04.js (estado de domínio,
//             avaliação das frases) e js/missing-meaning-jogo01.js (cabeçalho, mmjEmbaralhar).
//
// A fase abre num MENU de 6 modalidades (a 6ª tem duas partes). Cada uma é uma partida curta:
//   1 Descubra a característica   — imagem, pista, frase para completar, marcar várias
//   2 Laboratório de contrastes   — oposto, comparar cenas, completar, achar o contraste inadequado
//   3 Descubra o estado           — por evidências, mudança de estado, relacionar
//   4 Relacione as características — tabuleiro de associação (toque na peça, depois no elemento)
//   5 Detetive das descrições     — erro, contradição, o que falta, preservar o sentido, corrigir
//   6 Oficina de descrições       — Construção (frases) e Expressão (escrita livre)
// Instruções em português; o inglês é o que se reconhece, recupera e escreve.
//
// REGISTRO: cada palavra tem estado (novo, em aprendizagem, em consolidação, dominado) guardado em
// localStorage; as palavras com erro voltam com prioridade nas próximas partidas.
// AVALIAÇÃO DAS FRASES (Modalidade 6): por REGRAS, sem inteligência artificial — a mesma da Fase 4.
// O jogo só afirma o que consegue verificar e, na dúvida, diz isso em vez de marcar como erro.
// ═══════════════════════════════════════════════════════════════════

const MMJ5_STORE_KEY = 'lingua-mmj05-v1';
const MMJ5_MODOS = {
  '1': { num: '1', nome: 'Descubra a característica', desc: 'Veja ou leia uma pista e escolha a palavra que descreve como algo é.', n: 6 },
  '2': { num: '2', nome: 'Laboratório de contrastes', desc: 'Entenda as palavras pelas diferenças: opostos, cenas lado a lado e pares que não funcionam.', n: 6 },
  '3': { num: '3', nome: 'Descubra o estado', desc: 'Leia a situação, interprete as pistas e descubra como alguém ou algo está.', n: 6 },
  '4': { num: '4', nome: 'Relacione as características', desc: 'Monte o tabuleiro: leve cada peça com uma palavra até o elemento que ela descreve.', n: 3 },
  '5': { num: '5', nome: 'Detetive das descrições', desc: 'Investigue descrições: ache o erro, a contradição, o que falta e a versão certa.', n: 6 },
  '6a': { num: '6', nome: 'Oficina de descrições · Construção', desc: 'Construa uma descrição a partir de uma situação e depois enriqueça-a com detalhes.', n: 5 },
  '6b': { num: '6', nome: 'Oficina de descrições · Expressão', desc: 'Escreva com as suas palavras. O apoio vai diminuindo a cada desafio.', n: 5 },
};
const MMJ5_GRUPO_CAT = { fome: 'fisico', sede: 'fisico', energia: 'fisico', emocao: 'emocional', abertura: 'objeto', conteudo: 'objeto', condicao: 'objeto', limpeza: 'objeto', luz: 'ambiente', som: 'ambiente' };

let mmj5 = null; // estado da tela da Fase 5 (null = ainda não abriu)

// A Oficina usa a avaliação da Fase 4; este léxico evita chamar de "desconhecida" uma palavra do banco desta fase.
(function ampliarLexico() {
  const add = (s) => String(s).toLowerCase().replace(/[.,!?]/g, ' ').split(/\s+/).forEach((w) => { if (w) MMJ4_LEX[w] = 1; });
  MMJ_F5_PALAVRAS.forEach((p) => add(p.en));
  MMJ_F5_ENTES.forEach((e) => add(e.en));
  MMJ_F5_CONSTRUCAO.forEach((c) => { c.apoio.forEach(add); add(c.sugestao); add(c.expansao); });
  MMJ_F5_EXPRESSAO.forEach((c) => { c.apoio.forEach(add); add(c.sugestao); });
  add('the a an is are was were and but also very too after before at in on under near inside behind with because when then really so not it he she they we i you my his her kitchen school garden street night morning day today yesterday visited place felt feel feeling nervous calm curious surprised scared sweet juicy shiny lonely wooden sleepy table bread milk water cup plate coffee rice mother father girl child kid man woman forest road wind trees');
})();

// ── Armazenamento e revisão ───────────────────────────────────────

function mmj5Ler() {
  try {
    return JSON.parse(localStorage.getItem(MMJ5_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function mmj5Gravar(d) {
  try {
    localStorage.setItem(MMJ5_STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}
// Quanto menor, mais cedo a palavra deve voltar (erros recentes primeiro, depois as menos vistas).
function mmj5Prio(w) {
  const r = (mmj5Ler().pal || {})[w] || null;
  const base = r ? r.c * 0.5 - r.e * 1.0 - (r.u ? 0 : 1.5) : -0.5;
  return base + Math.random();
}
function mmj5Reg(ws, ok) {
  if (!mmj5) return;
  [].concat(ws || []).forEach((w) => mmj5.regs.push({ k: w, ok: !!ok, modo: mmj5.modo }));
}
function mmj5Descarregar() {
  if (!mmj5 || !mmj5.regs || !mmj5.regs.length) return;
  const d = mmj5Ler();
  d.pal = d.pal || {};
  mmj5.regs.forEach((x) => {
    const r = d.pal[x.k] || { a: 0, c: 0, e: 0, u: 0, m: [] };
    r.a++;
    if (x.ok) r.c++;
    else r.e++;
    r.u = x.ok ? 1 : 0;
    if (x.ok && r.m.indexOf(x.modo) < 0) r.m.push(x.modo);
    d.pal[x.k] = r;
  });
  mmj5.regs = [];
  mmj5Gravar(d);
}

// ── Peças comuns ──────────────────────────────────────────────────

function mmj5Cat(en) {
  return MMJ_F5_IDX[en] ? MMJ_F5_IDX[en].cat : null;
}
function mmj5Pt(en) {
  return MMJ_F5_IDX[en] ? MMJ_F5_IDX[en].pt : en;
}
// Opção de resposta: uma palavra do banco (com a categoria, para explicar o erro)
function mmj5Op(en, ok, why) {
  const p = MMJ_F5_IDX[en] || { pt: '', cat: null };
  return { t: en, ok: !!ok, pt: p.pt, cat: p.cat, why: why || '' };
}
// n palavras que NÃO pertencem às categorias indicadas
function mmj5Distr(evitarCats, n, tipo, grupoDiferente) {
  const base = MMJ_F5_PALAVRAS.filter((p) => evitarCats.indexOf(p.cat) < 0 && (!tipo || p.tipo === tipo));
  let pool = base;
  if (grupoDiferente) {
    const outros = base.filter((p) => MMJ5_GRUPO_CAT[p.cat] !== grupoDiferente);
    if (outros.length >= n) pool = outros;
  }
  return mmjEmbaralhar(pool.slice()).slice(0, n).map((p) => p.en);
}
function mmj5Notas(ws) {
  const n = [];
  (ws || []).forEach((w) => {
    const p = MMJ_F5_IDX[w];
    if (p && p.nota && n.indexOf(p.nota) < 0) n.push(p.nota);
  });
  return n.length ? `<br><small>${n.join(' ')}</small>` : '';
}
function mmj5Cena(emoji, rotulo) {
  return `<div class="mmj5-cena"><span class="mmj5-emoji" data-sem-icone>${emoji}</span><b>${rotulo}</b></div>`;
}
function mmj5Ing(t) {
  return `<span class="mmj3-ingles">${t}</span>`;
}
function mmj5Chip(texto, cls, onclick, disabled, longo) {
  return `<button type="button" class="mmj-palavra mmj3-chip ${cls || ''} ${longo ? 'mmj5-longo' : ''}" ${disabled ? 'disabled' : ''} onclick="${onclick}"><span>${texto}</span></button>`;
}
function mmj5BtnProx() {
  const ult = mmj5.idx + 1 >= mmj5.ds.length;
  return `<button type="button" class="mmj-btn prim" onclick="mmj5Prox()">${ult ? 'Ver resultado' : 'Próximo'}</button>`;
}

// ── Montagem das partidas ─────────────────────────────────────────

function mmj5NovaPartida(modo) {
  const mk = { '1': mmj5M1, '2': mmj5M2, '3': mmj5M3, '4': mmj5M4, '5': mmj5M5, '6a': mmj5M6a, '6b': mmj5M6b }[modo];
  mmj5 = { view: 'jogo', modo, ds: mk(), idx: 0, primeira: 0, aviso: '', regs: [], txt: '' };
}

// Desafio de escolha única
function mmj5Mcq(rot, topo, opts, expl, ws, cat) {
  return { kind: 'mcq', rot, topo, opts: mmjEmbaralhar(opts), expl, ws, cat: cat || null, erradas: [], resolvido: false, tent: 0 };
}

// 1 · Descubra a característica
function mmj5M1() {
  const rels = [];
  MMJ_F5_ENTES.forEach((e) => Object.keys(e.rels).forEach((a) => rels.push({ e, a, r: e.rels[a] })));
  const ord = mmj4Ordenar(rels, (x) => mmj5Prio(x.a));
  const usados = {};
  const pega = (f) => {
    const x = ord.find((r) => f(r) && !usados[r.e.en + r.a]);
    if (x) usados[x.e.en + x.a] = 1;
    return x;
  };
  const cats = (e) => Object.keys(e.rels).map(mmj5Cat);
  const opcoes = (x) => [mmj5Op(x.a, true)].concat(mmj5Distr(cats(x.e), 3).map((w) => mmj5Op(w, false)));
  const multis = mmjEmbaralhar(MMJ_F5_MULTI.slice());
  const out = [];
  ['A', 'B', 'C', 'D', 'A', 'C'].forEach((f) => {
    let d = null;
    if (f === 'D') {
      const m = multis.shift();
      if (m) {
        const palavras = m.ok.concat(m.no);
        d = {
          kind: 'multi', rot: 'Formato D · várias características',
          topo: `${mmj5Cena(m.emoji, MMJ_F5_IDX_ENTES[m.ent].pt)}<p class="mmj5-pista">${m.cena}</p><p class="mmj-frase mmj3-pergunta">Marque <strong>todas</strong> as características que descrevem a cena.</p>`,
          opts: mmjEmbaralhar(palavras.map((w) => mmj5Op(w, m.ok.indexOf(w) >= 0))),
          expl: `${mmj5Ing(m.ok.join(', '))}: cada uma tem pista na cena. As outras contradizem a cena ou não aparecem nela.`,
          ws: m.ok.concat(m.no), sel: [], erradas: [], resolvido: false, tent: 0,
        };
      }
    } else if (f === 'A') {
      const x = pega((r) => r.r.v);
      if (x) {
        const cat = mmj5Cat(x.a);
        d = mmj5Mcq('Formato A · identificação visual', `${mmj5Cena(x.e.emoji, x.e.pt)}<p class="mmj-frase mmj3-pergunta">Observe a imagem. Que palavra descreve <strong>${MMJ_F5_CATS[cat]}</strong>?</p>`, opcoes(x), `${mmj5Ing('The ' + x.e.en + ' is ' + x.a + '.')} ${x.r.p}`, [x.a], cat);
      }
    } else if (f === 'C') {
      const x = pega(() => true);
      const cat = mmj5Cat(x.a);
      d = mmj5Mcq('Formato C · complete a descrição', `${mmj5Cena(x.e.emoji, x.e.pt)}<p class="mmj5-pista">${x.r.p}</p><p class="mmj-frase mmj3-pergunta">${mmj5Ing('The ' + x.e.en + ' is <span class="mmj5-lacuna">_____</span>.')}</p><p class="mmj-instrucao">Escolha a palavra que completa a frase, segundo a pista.</p>`, opcoes(x), `${mmj5Ing('The ' + x.e.en + ' is ' + x.a + '.')} ${x.r.p}`, [x.a], cat);
    }
    if (!d) {
      const x = pega(() => true);
      const cat = mmj5Cat(x.a);
      d = mmj5Mcq('Formato B · identificação pelo contexto', `${mmj5Cena(x.e.emoji, x.e.pt)}<p class="mmj5-pista">${x.r.p}</p><p class="mmj-frase mmj3-pergunta">Com essa pista, que palavra descreve <strong>${MMJ_F5_CATS[cat]}</strong> d${/a$/.test(x.e.pt) ? 'a' : 'o'} ${x.e.pt}?</p>`, opcoes(x), `${mmj5Ing('The ' + x.e.en + ' is ' + x.a + '.')} ${x.r.p}`, [x.a], cat);
    }
    out.push(d);
  });
  return out;
}

// 2 · Laboratório de contrastes
function mmj5M2() {
  const pares = mmj4Ordenar(MMJ_F5_CONTRASTES.slice(), (p) => Math.min(mmj5Prio(p.a), mmj5Prio(p.b)));
  const usados = {};
  const pega = (f) => {
    const x = pares.find((p) => f(p) && !usados[p.a]);
    if (x) usados[x.a] = 1;
    return x;
  };
  const nota = (p) => (p.rel === 'contexto' ? ' Este é um contraste de contexto: depende da situação.' : ' Nem toda palavra tem um oposto exato; aqui as duas se contrastam bem.');
  const out = [];
  ['A', 'B', 'C', 'D', 'A', 'C'].forEach((f) => {
    if (f === 'A') {
      const p = pega(() => true);
      const inv = Math.random() < 0.5;
      const x = inv ? p.b : p.a;
      const y = inv ? p.a : p.b;
      const evita = [mmj5Cat(p.a)];
      const opts = [mmj5Op(y, true)].concat(mmj5Distr(evita, 3).map((w) => mmj5Op(w, false, `<b>${w}</b> (${mmj5Pt(w)}) descreve ${MMJ_F5_CATS[mmj5Cat(w)]}, não é o contrário de <b>${x}</b>.`)));
      out.push(mmj5Mcq('Formato A · descubra o oposto', `<p class="mmj-frase mmj3-pergunta">${mmj5Ing(x.toUpperCase() + ' → ?')} <span class="mmj4-pt">(${mmj5Pt(x)})</span></p><p class="mmj-instrucao">Qual palavra é o contrário?</p>`, opts, `${mmj5Ing(x + ' × ' + y)}: ${mmj5Pt(x)} e ${mmj5Pt(y)}.${nota(p)}`, [x, y]));
    } else if (f === 'B') {
      const p = pega((q) => q.cenas);
      const outros = mmjEmbaralhar(MMJ_F5_CONTRASTES.filter((q) => q !== p)).slice(0, 3);
      const opts = [{ t: p.a + ' × ' + p.b, ok: true, why: '' }].concat(outros.map((q) => ({ t: q.a + ' × ' + q.b, ok: false, why: 'Esse par não descreve a diferença entre as duas cenas.' })));
      const cartoes = p.cenas.map((c, i) => `<div class="mmj5-cartao"><span class="mmj5-emoji" data-sem-icone>${c.e}</span><b>Cena ${i + 1}</b><small>${c.t}</small></div>`).join('');
      out.push(mmj5Mcq('Formato B · compare as cenas', `<div class="mmj5-duas">${cartoes}</div><p class="mmj-frase mmj3-pergunta">Que par de palavras descreve a diferença entre a cena 1 e a cena 2?</p>`, opts, `Cena 1: ${mmj5Ing(p.a)} (${mmj5Pt(p.a)}). Cena 2: ${mmj5Ing(p.b)} (${mmj5Pt(p.b)}).${nota(p)}${mmj5Notas([p.a, p.b])}`, [p.a, p.b]));
    } else if (f === 'C') {
      const dois = [pega(() => true), pega(() => true)].filter(Boolean);
      const ex = mmjEmbaralhar(MMJ_F5_CONTRASTES.filter((q) => dois.indexOf(q) < 0)).slice(0, 2);
      const linhas = dois.map((p) => ({ t: mmj5Ing(p.a + ' →'), ans: p.b, w: p.b, opts: mmjEmbaralhar([p.b].concat(mmj5Distr([mmj5Cat(p.a)], 3))), pick: null, fixa: false, erradas: [] }));
      out.push({
        kind: 'linhas', rot: 'Formato C · complete o contraste',
        topo: `<p class="mmj-instrucao">Veja como funciona: ${ex.map((q) => mmj5Ing(q.a + ' → ' + q.b)).join(' · ')}</p><p class="mmj-frase mmj3-pergunta">Agora complete os contrastes:</p>`,
        linhas, expl: dois.map((p) => mmj5Ing(p.a + ' × ' + p.b)).join(' · ') + '.' + (dois.some((p) => p.rel === 'contexto') ? ' Alguns contrastes dependem do contexto.' : ''), ws: dois.reduce((a, p) => a.concat([p.a, p.b]), []), resolvido: false, tent: 0,
      });
    } else {
      const validos = mmjEmbaralhar(MMJ_F5_CONTRASTES.slice()).slice(0, 3);
      const cats = Object.keys(MMJ_F5_CATS);
      const ca = cats[Math.floor(Math.random() * cats.length)];
      let cb = cats[Math.floor(Math.random() * cats.length)];
      while (cb === ca) cb = cats[Math.floor(Math.random() * cats.length)];
      const wa = mmjEmbaralhar(MMJ_F5_PALAVRAS.filter((w) => w.cat === ca))[0] || MMJ_F5_PALAVRAS[0];
      const wb = mmjEmbaralhar(MMJ_F5_PALAVRAS.filter((w) => w.cat === cb))[0] || MMJ_F5_PALAVRAS[1];
      const inad = wa.cat === wb.cat ? { a: 'big', b: 'dark' } : { a: wa.en, b: wb.en };
      const opts = validos.map((q) => ({ t: q.a + ' × ' + q.b, ok: false, why: `${q.a} e ${q.b} formam um contraste: essa combinação funciona.` })).concat([{ t: inad.a + ' × ' + inad.b, ok: true, why: '' }]);
      out.push(mmj5Mcq('Formato D · o contraste inadequado', `<p class="mmj-frase mmj3-pergunta">Quatro pares: três são contrastes de verdade. Qual <strong>não</strong> é?</p>`, opts, `${mmj5Ing(inad.a)} (${mmj5Pt(inad.a)}) descreve ${MMJ_F5_CATS[mmj5Cat(inad.a)]}, e ${mmj5Ing(inad.b)} (${mmj5Pt(inad.b)}) descreve ${MMJ_F5_CATS[mmj5Cat(inad.b)]}: são coisas diferentes, não um contraste.${validos.some((q) => q.rel === 'contexto') ? ' Já beautiful × ugly é um contraste de contexto: depende de quem olha.' : ''}`, [inad.a, inad.b].concat(validos.reduce((a, q) => a.concat([q.a, q.b]), []))));
    }
  });
  return out.filter(Boolean);
}

// 3 · Descubra o estado
function mmj5M3() {
  const sits = mmj4Ordenar(MMJ_F5_SITUACOES.slice(), (s) => mmj5Prio(s.ans));
  const muds = mmjEmbaralhar(MMJ_F5_MUDANCAS.slice());
  const ligs = mmjEmbaralhar(MMJ_F5_LIGAR.slice());
  const nota = ' Lembre: um estado pode mudar com o tempo.';
  const out = [];
  ['A', 'A', 'B', 'C', 'D', 'A'].forEach((f) => {
    if (f === 'A') {
      const s = sits.shift();
      const cat = mmj5Cat(s.ans);
      const opts = [mmj5Op(s.ans, true)].concat(mmj5Distr([cat], 3, 'estado', MMJ5_GRUPO_CAT[cat]).map((w) => mmj5Op(w, false)));
      out.push(mmj5Mcq(`Formato A · descubra pelas evidências (${s.grupo})`, `<p class="mmj5-pista">${s.pt}</p><p class="mmj-frase mmj3-pergunta">Como está? Use as pistas da situação.</p>`, opts, `${mmj5Ing(s.ans)} (${mmj5Pt(s.ans)}): as pistas da situação mostram isso.${nota}${mmj5Notas([s.ans])}`, [s.ans], cat));
    } else if (f === 'B') {
      const m = muds.shift();
      const outros = mmjEmbaralhar(MMJ_F5_MUDANCAS.filter((q) => q !== m)).slice(0, 2);
      const opts = [{ t: m.de + ' → ' + m.para, ok: true, why: '' }, { t: m.para + ' → ' + m.de, ok: false, why: 'Essa é a mudança no sentido contrário: releia o que era antes e o que é agora.' }].concat(outros.map((q) => ({ t: q.de + ' → ' + q.para, ok: false, why: 'Essa mudança é de outra situação.' })));
      out.push(mmj5Mcq('Formato B · a transformação', `<p class="mmj5-pista">${m.pt}</p><p class="mmj-frase mmj3-pergunta">Qual mudança de estado aconteceu? <small>(antes → depois)</small></p>`, opts, `Antes: ${mmj5Ing(m.de)} (${mmj5Pt(m.de)}). Depois: ${mmj5Ing(m.para)} (${mmj5Pt(m.para)}).${nota}`, [m.de, m.para]));
    } else if (f === 'C') {
      const m = muds.shift() || MMJ_F5_MUDANCAS[0];
      const opts = [mmj5Op(m.para, true), mmj5Op(m.de, false, `<b>${m.de}</b> era como estava ANTES. A pergunta é como está agora.`)].concat(mmj5Distr([mmj5Cat(m.para)], 4, 'estado').filter((w) => w !== m.de).slice(0, 2).map((w) => mmj5Op(w, false)));
      out.push(mmj5Mcq('Formato C · o que mudou?', `<p class="mmj5-pista">${m.pt}</p><p class="mmj-frase mmj3-pergunta">Como está <strong>agora</strong>?</p>`, opts, `Agora está ${mmj5Ing(m.para)} (${mmj5Pt(m.para)}); antes estava ${mmj5Ing(m.de)}.${nota}`, [m.para, m.de], mmj5Cat(m.para)));
    } else {
      const l = ligs.shift() || MMJ_F5_LIGAR[0];
      const linhas = l.linhas.map((x) => ({ t: x.t, ans: x.ans, w: x.ans, opts: mmjEmbaralhar([x.ans].concat(mmj5Distr([mmj5Cat(x.ans)], 3, 'estado', MMJ5_GRUPO_CAT[mmj5Cat(x.ans)]))), pick: null, fixa: false, erradas: [] }));
      out.push({ kind: 'linhas', rot: 'Formato D · relacione cada situação', topo: `<p class="mmj-frase mmj3-pergunta">Escolha o estado que combina com cada situação.</p>`, linhas, expl: l.linhas.map((x) => mmj5Ing(x.ans)).join(' · ') + '.' + nota, ws: l.linhas.map((x) => x.ans), resolvido: false, tent: 0 });
    }
  });
  return out;
}

// 4 · Relacione as características (tabuleiro)
function mmj5M4() {
  return [1, 2, 3].map((nv) => {
    const b = mmjEmbaralhar(MMJ_F5_TABULEIROS.filter((x) => x.nivel === nv))[0];
    return { kind: 'board', b, nivel: nv, pecas: mmjEmbaralhar(b.pecas.slice()), col: b.slots.map(() => []), hist: [], sel: null, res: null, resolvido: false, tent: 0 };
  });
}

// 5 · Detetive das descrições
function mmj5M5() {
  const rot = { A: 'Formato A · encontre o erro', B: 'Formato B · encontre a contradição', C: 'Formato C · descubra o que falta', D: 'Formato D · preserve o significado', E: 'Formato E · corrija a descrição', F: 'Formato F · e se houver mais de uma leitura?' };
  return ['A', 'B', 'C', 'D', 'E', 'F'].map((tp) => {
    const it = mmjEmbaralhar(MMJ_F5_DETETIVE.filter((x) => x.tipo === tp))[0];
    const opts = it.opts.map((o) => ({ t: o.t, ok: !!o.ok, why: o.ok ? '' : 'Essa opção não resolve: compare a frase com a cena de novo.', longo: o.t.length > 26 }));
    const topo = `${mmj5Cena(it.emoji, it.cena)}${tp === 'D' ? '' : `<p class="mmj5-descr">${mmj5Ing(it.frase)}</p>`}<p class="mmj-frase mmj3-pergunta">${it.perg}</p>`;
    const d = mmj5Mcq(rot[tp], topo, opts, it.expl + mmj5Notas(it.ws), it.ws);
    d.longo = opts.some((o) => o.longo);
    return d;
  });
}

// 6a/6b · Oficina
function mmj5M6a() {
  return MMJ_F5_CONSTRUCAO.map((c) => ({ kind: 'cons', c, txt: '', tent: 0, res: null, ok: false, expandindo: false, expandiu: false, primeiraOk: false }));
}
function mmj5M6b() {
  return MMJ_F5_EXPRESSAO.map((c) => ({ kind: 'expr', c, txt: '', tent: 0, res: null, ok: false, pulou: false }));
}

// ── Navegação ─────────────────────────────────────────────────────

// Ordem fixa das modalidades: terminou uma, a próxima vem em seguida; depois da última, a próxima fase.
const MMJ5_ORDEM = ['1', '2', '3', '4', '5', '6a', '6b'];
function mmj5Continuar() {
  const k = MMJ5_ORDEM.indexOf(mmj5.modo);
  if (k >= 0 && k + 1 < MMJ5_ORDEM.length) mmj5Abrir(MMJ5_ORDEM[k + 1]);
  else mmjAvancarFase(6);
}
function mmj5BtnContinuar() {
  const k = MMJ5_ORDEM.indexOf(mmj5.modo);
  const ha = k >= 0 && k + 1 < MMJ5_ORDEM.length;
  const rot = ha ? 'Continuar: ' + MMJ5_MODOS[MMJ5_ORDEM[k + 1]].nome : 'Avançar para a Fase 06';
  return `<button type="button" class="mmj-btn prim" onclick="mmj5Continuar()">${rot} →</button>`;
}
function mmj5Menu() {
  mmj5Descarregar();
  mmj5 = { view: 'menu', regs: [] };
  renderCIMissingMeaning();
}
function mmj5Abrir(modo) {
  mmj5NovaPartida(modo);
  renderCIMissingMeaning();
}
function mmj5Jogar() {
  mmj5Abrir(mmj5.modo);
}
function mmj5D() {
  return mmj5.ds[mmj5.idx];
}
function mmj5Prox() {
  mmj5.aviso = '';
  mmj5.txt = '';
  if (mmj5.idx + 1 >= mmj5.ds.length) mmj5Concluir();
  else mmj5.idx++;
  renderCIMissingMeaning();
}
function mmj5Concluir() {
  mmj5.view = 'fim';
  mmj5Descarregar();
  const d = mmj5Ler();
  d.modos = d.modos || {};
  const m = d.modos[mmj5.modo] || { partidas: 0, melhor: 0 };
  m.partidas++;
  m.melhor = Math.max(m.melhor, mmj5.primeira);
  d.modos[mmj5.modo] = m;
  mmj5Gravar(d);
}

// ── Escolha única ─────────────────────────────────────────────────

function mmj5Resp(i) {
  const d = mmj5D();
  if (d.resolvido || d.erradas.indexOf(i) >= 0) return;
  const o = d.opts[i];
  d.tent++;
  if (o.ok) {
    d.resolvido = true;
    if (d.tent === 1) mmj5.primeira++;
    mmj5Reg(d.ws, d.tent === 1);
    mmj5.aviso = '';
  } else {
    d.erradas.push(i);
    mmj5Reg(d.ws, false);
    const porCat = o.cat && d.cat && o.cat !== d.cat ? `<b>${o.t}</b> (${o.pt}) descreve ${MMJ_F5_CATS[o.cat]}, e a pista fala sobre ${MMJ_F5_CATS[d.cat]}.` : '';
    mmj5.aviso = o.why || porCat || `<b>${o.t}</b> não encaixa aqui. Releia a pista e tente outra.`;
  }
  renderCIMissingMeaning();
}
function mmj5TelaMcq(d) {
  const chips = d.opts.map((o, i) => mmj5Chip(o.t, d.resolvido && o.ok ? 'certo' : d.erradas.indexOf(i) >= 0 ? 'errado' : '', `mmj5Resp(${i})`, d.resolvido || d.erradas.indexOf(i) >= 0, d.longo)).join('');
  const fb = d.resolvido ? `<div class="mmj3-exp"><b>Isso mesmo.</b> ${d.expl}</div>` : '';
  return {
    rot: `${d.rot} · ${mmj5.idx + 1} de ${mmj5.ds.length}`,
    corpo: `${d.topo}<div class="mmj-grade-pal mmj-banco ${d.longo ? 'mmj5-opcoes' : ''}">${chips}</div>${fb}`,
    botao: d.resolvido ? mmj5BtnProx() : '',
    cont: `<strong>${mmj5.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj5.ds.length} desafios`,
  };
}

// ── Marcar várias ─────────────────────────────────────────────────

function mmj5Tog(i) {
  const d = mmj5D();
  if (d.resolvido) return;
  const k = d.sel.indexOf(i);
  if (k >= 0) d.sel.splice(k, 1);
  else d.sel.push(i);
  mmj5.aviso = '';
  renderCIMissingMeaning();
}
function mmj5Conferir() {
  const d = mmj5D();
  if (d.resolvido || !d.sel.length) return;
  d.tent++;
  const faltam = d.opts.filter((o, i) => o.ok && d.sel.indexOf(i) < 0).length;
  const sobram = d.sel.filter((i) => !d.opts[i].ok).length;
  if (!faltam && !sobram) {
    d.resolvido = true;
    if (d.tent === 1) mmj5.primeira++;
    mmj5Reg(d.ws, d.tent === 1);
    mmj5.aviso = '';
  } else {
    mmj5Reg(d.ws, false);
    mmj5.aviso = `${sobram ? `<b>${sobram}</b> palavra(s) marcada(s) não tem(têm) pista na cena. ` : ''}${faltam ? `Ainda ${faltam === 1 ? 'falta' : 'faltam'} <b>${faltam}</b>.` : ''} Releia a cena e ajuste.`;
  }
  renderCIMissingMeaning();
}
function mmj5VerResposta() {
  const d = mmj5D();
  d.resolvido = true;
  d.revelada = true;
  mmj5.aviso = '';
  renderCIMissingMeaning();
}
function mmj5TelaMulti(d) {
  const chips = d.opts.map((o, i) => mmj5Chip(o.t, d.resolvido ? (o.ok ? 'certo' : 'errado') : d.sel.indexOf(i) >= 0 ? 'sel' : '', `mmj5Tog(${i})`, d.resolvido)).join('');
  const fb = d.resolvido ? `<div class="mmj3-exp"><b>${d.revelada ? 'Esta era a resposta.' : 'Isso mesmo.'}</b> ${d.expl}</div>` : '';
  const botao = d.resolvido
    ? mmj5BtnProx()
    : `${d.tent >= 2 ? `<button type="button" class="mmj-btn" onclick="mmj5VerResposta()">Ver resposta</button>` : ''}<button type="button" class="mmj-btn prim" onclick="mmj5Conferir()" ${d.sel.length ? '' : 'disabled'}>Conferir</button>`;
  return {
    rot: `${d.rot} · ${mmj5.idx + 1} de ${mmj5.ds.length}`,
    corpo: `${d.topo}<div class="mmj-grade-pal mmj-banco">${chips}</div>${fb}`,
    botao,
    cont: `<strong>${mmj5.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj5.ds.length} desafios`,
  };
}

// ── Linhas (uma escolha por linha) ────────────────────────────────

function mmj5LPick(r, i) {
  const d = mmj5D();
  const l = d.linhas[r];
  if (d.resolvido || l.fixa || l.erradas.indexOf(l.opts[i]) >= 0) return;
  l.pick = l.opts[i];
  mmj5.aviso = '';
  renderCIMissingMeaning();
}
function mmj5LConferir() {
  const d = mmj5D();
  if (d.resolvido || d.linhas.some((l) => !l.fixa && !l.pick)) return;
  d.tent++;
  let erros = 0;
  d.linhas.forEach((l) => {
    if (l.fixa) return;
    if (l.pick === l.ans) {
      l.fixa = true;
      mmj5Reg(l.w, d.tent === 1);
    } else {
      l.erradas.push(l.pick);
      l.pick = null;
      erros++;
      mmj5Reg(l.w, false);
    }
  });
  if (!erros) {
    d.resolvido = true;
    if (d.tent === 1) mmj5.primeira++;
    mmj5.aviso = '';
  } else {
    mmj5.aviso = `${erros} linha(s) não encaixam. As respostas erradas ficaram riscadas: escolha outra.`;
  }
  renderCIMissingMeaning();
}
function mmj5TelaLinhas(d) {
  const linhas = d.linhas.map((l, r) => {
    const chips = l.opts.map((o, i) => mmj5Chip(o, l.fixa && o === l.ans ? 'certo' : l.erradas.indexOf(o) >= 0 ? 'errado' : l.pick === o ? 'sel' : '', `mmj5LPick(${r},${i})`, d.resolvido || l.fixa || l.erradas.indexOf(o) >= 0)).join('');
    return `<div class="mmj5-linha"><div class="mmj5-linha-txt">${l.t}</div><div class="mmj-grade-pal">${chips}</div></div>`;
  }).join('');
  const fb = d.resolvido ? `<div class="mmj3-exp"><b>Isso mesmo.</b> ${d.expl}</div>` : '';
  const pronto = d.linhas.every((l) => l.fixa || l.pick);
  return {
    rot: `${d.rot} · ${mmj5.idx + 1} de ${mmj5.ds.length}`,
    corpo: `${d.topo}${linhas}${fb}`,
    botao: d.resolvido ? mmj5BtnProx() : `<button type="button" class="mmj-btn prim" onclick="mmj5LConferir()" ${pronto ? '' : 'disabled'}>Conferir</button>`,
    cont: `<strong>${mmj5.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj5.ds.length} desafios`,
  };
}

// ── Tabuleiro ─────────────────────────────────────────────────────

function mmj5BUsada(d, i) {
  return d.col.some((c) => c.indexOf(i) >= 0);
}
function mmj5BSel(i) {
  const d = mmj5D();
  if (d.resolvido) return;
  if (!d.b.reus && mmj5BUsada(d, i)) return;
  d.sel = d.sel === i ? null : i;
  mmj5.aviso = '';
  renderCIMissingMeaning();
}
function mmj5BPut(s) {
  const d = mmj5D();
  if (d.resolvido) return;
  if (d.sel === null) {
    mmj5.aviso = 'Escolha primeiro uma peça com uma palavra, depois toque no elemento que ela descreve.';
    renderCIMissingMeaning();
    return;
  }
  if (d.col[s].indexOf(d.sel) < 0) {
    d.col[s].push(d.sel);
    d.hist.push([s, d.sel]);
  }
  d.sel = null;
  d.res = null;
  mmj5.aviso = '';
  renderCIMissingMeaning();
}
function mmj5BTirar(s, k) {
  const d = mmj5D();
  if (d.resolvido) return;
  const i = d.col[s][k];
  d.col[s].splice(k, 1);
  d.hist = d.hist.filter((h) => !(h[0] === s && h[1] === i));
  d.res = null;
  mmj5.aviso = '';
  renderCIMissingMeaning();
}
function mmj5BDesfazer() {
  const d = mmj5D();
  if (d.resolvido || !d.hist.length) return;
  const h = d.hist.pop();
  const k = d.col[h[0]].indexOf(h[1]);
  if (k >= 0) d.col[h[0]].splice(k, 1);
  d.res = null;
  mmj5.aviso = '';
  renderCIMissingMeaning();
}
function mmj5BConferir() {
  const d = mmj5D();
  if (d.resolvido || !d.hist.length) return;
  d.tent++;
  d.res = d.b.slots.map((sl, s) => {
    const pal = d.col[s].map((i) => d.pecas[i]);
    const erradas = pal.filter((w) => sl.ok.indexOf(w) < 0);
    const faltam = sl.ok.filter((w) => pal.indexOf(w) < 0);
    return { erradas, faltam, ok: !erradas.length && !faltam.length };
  });
  const certos = d.res.filter((r) => r.ok).length;
  if (certos === d.b.slots.length) {
    d.resolvido = true;
    if (d.tent === 1) mmj5.primeira++;
    d.b.slots.forEach((sl) => mmj5Reg(sl.ok, d.tent === 1));
    mmj5.aviso = '';
  } else {
    d.res.forEach((r, s) => {
      r.erradas.concat(r.faltam).forEach((w) => mmj5Reg(w, false));
    });
    mmj5.aviso = `<b>${certos}</b> de ${d.b.slots.length} elementos estão certos. Em vermelho: há peça que o contexto não sustenta. Marcados com "falta": ainda precisam de mais uma peça. Toque numa peça colocada para tirá-la.`;
  }
  renderCIMissingMeaning();
}
function mmj5TelaBoard(d) {
  const b = d.b;
  const slots = b.slots.map((sl, s) => {
    const r = d.res ? d.res[s] : null;
    const pecas = d.col[s].map((i, k) => {
      const w = d.pecas[i];
      const errada = r && r.erradas.indexOf(w) >= 0;
      return mmj5Chip(w, d.resolvido ? 'certo' : errada ? 'errado' : '', `event.stopPropagation();mmj5BTirar(${s},${k})`, d.resolvido);
    }).join('');
    const estado = d.resolvido || (r && r.ok) ? 'ok' : r && (r.erradas.length || r.faltam.length) ? 'erro' : '';
    const falta = r && !r.ok && r.faltam.length ? `<small class="mmj5-falta">falta ${r.faltam.length}</small>` : '';
    return `<div class="mmj5-slot ${estado} ${d.sel !== null ? 'alvo' : ''}" role="button" tabindex="0" onclick="mmj5BPut(${s})" onkeydown="if(event.key==='Enter')mmj5BPut(${s})">
      <div class="mmj5-slot-topo"><span class="mmj5-emoji" data-sem-icone>${sl.e}</span><b>${sl.t}</b>${falta}</div>
      <div class="mmj5-slot-pecas">${pecas || '<em>toque aqui para colocar a peça escolhida</em>'}</div>
    </div>`;
  }).join('');
  const pecas = d.pecas.map((w, i) => mmj5Chip(w, d.sel === i ? 'sel' : '', `mmj5BSel(${i})`, d.resolvido || (!b.reus && mmj5BUsada(d, i)))).join('');
  const fb = d.resolvido ? `<div class="mmj3-exp"><b>Tabuleiro completo.</b> ${b.slots.map((sl) => mmj5Ing(sl.ok.join(' + ')) + ' ' + sl.t).join(' · ')}.${b.reus ? ' Uma mesma peça pode servir para mais de um elemento, e um elemento pode receber várias peças.' : ''}</div>` : '';
  const nivel = { 1: 'Nível 1 · uma peça para cada elemento', 2: 'Nível 2 · mais elementos', 3: b.reus ? 'Nível 3 · relações múltiplas' : 'Nível 3 · mais peças do que elementos' }[d.nivel];
  return {
    rot: `${nivel} · tabuleiro ${mmj5.idx + 1} de ${mmj5.ds.length}`,
    corpo: `${b.ctx ? `<p class="mmj5-pista">${b.ctx}</p>` : ''}
      <div class="mmj-instrucao">Toque numa <strong>peça</strong> e depois no <strong>elemento</strong> que ela descreve. Toque numa peça já colocada para tirá-la.</div>
      <div class="mmj5-pecas"><span>Peças:</span> ${pecas}</div>
      <div class="mmj5-tabuleiro">${slots}</div>${fb}`,
    botao: d.resolvido ? mmj5BtnProx() : `<button type="button" class="mmj-btn" onclick="mmj5BDesfazer()" ${d.hist.length ? '' : 'disabled'}>Desfazer</button><button type="button" class="mmj-btn prim" onclick="mmj5BConferir()" ${d.hist.length ? '' : 'disabled'}>Conferir tabuleiro</button>`,
    cont: `<strong>${mmj5.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj5.ds.length} tabuleiros`,
  };
}

// ── Oficina · Construção ──────────────────────────────────────────

function mmj5CTxtIn(t) {
  mmj5D().txt = t;
}
function mmj5CAdd(i) {
  const d = mmj5D();
  if (d.ok && !d.expandindo) return;
  d.txt = (d.txt ? d.txt.replace(/\s+$/, '') + ' ' : '') + d.c.apoio[i] + ' ';
  mmj5.aviso = '';
  renderCIMissingMeaning();
  mmj4Foco();
}
function mmj5CLimpar() {
  const d = mmj5D();
  d.txt = '';
  d.res = null;
  d.ok = false;
  d.expandindo = false;
  mmj5.aviso = '';
  renderCIMissingMeaning();
  mmj4Foco();
}
function mmj5CConferir() {
  const d = mmj5D();
  const campo = document.getElementById('mmj4-in');
  if (campo) d.txt = campo.value;
  if (!String(d.txt).trim()) return;
  d.tent++;
  d.res = mmj4AvaliarConstrucao(d.c, d.txt);
  const aceita = d.res.status === 'aceita' || d.res.status === 'incerta';
  if (d.tent === 1 && aceita) {
    d.primeiraOk = true;
    mmj5.primeira++;
  }
  if (aceita) {
    d.ok = true;
    if (d.res.detalhes.length) d.expandiu = true;
    d.expandindo = false;
  } else d.ok = false;
  const ws = (d.txt.toLowerCase().match(/[a-z]+/g) || []).filter((w) => MMJ_F5_IDX[w]);
  mmj5Reg(ws, aceita);
  const s = mmj5Ler();
  s.escritas = (s.escritas || []).concat([{ id: d.c.id, texto: d.txt.trim(), status: d.res.status, data: new Date().toISOString().slice(0, 10) }]).slice(-30);
  mmj5Gravar(s);
  renderCIMissingMeaning();
}
function mmj5CExpandir() {
  const d = mmj5D();
  d.ok = false;
  d.expandindo = true;
  renderCIMissingMeaning();
  mmj4Foco();
}
function mmj5CFeedback(d) {
  const r = d.res;
  if (!r) return '';
  const avisos = r.avisos.length ? `<div class="mmj4-nota">${r.avisos.join(' ')}</div>` : '';
  if (r.status === 'curta') return `<div class="mmj-aviso">Escreva uma frase completa, com pelo menos duas palavras.</div>`;
  if (r.status === 'incompleta') return `<div class="mmj-aviso"><b>Ainda falta algo para comunicar a ideia:</b><br>${r.faltas.join('<br>')}${r.erros.length ? '<br><br><b>E atenção:</b><br>' + r.erros.map((e) => e.msg).join('<br>') : ''}</div>${avisos}`;
  if (r.status === 'erro') return `<div class="mmj-aviso"><b>A ideia está toda aqui, mas há algo a corrigir:</b><br>${r.erros.map((e) => `<i>${e.tipo}:</i> ${e.msg}`).join('<br>')}</div>${avisos}`;
  const incerta = r.status === 'incerta' ? `<div class="mmj4-nota">Há palavras que não conheço do banco (${r.desconhecidas.join(', ')}). Se estiverem corretas em inglês, ótimo: não posso confirmar sozinho, então não marquei como erro.</div>` : '';
  const exp = r.detalhes.length
    ? `<b>Descrição expandida.</b> Você acrescentou ${r.detalhes.join(' e ')}, e a ideia principal continua intacta.`
    : `<b>A ideia principal está certa.</b> Agora enriqueça a descrição: acrescente mais uma característica ou um detalhe de lugar.`;
  return `<div class="mmj3-exp">${exp}<br><small>Exemplo básico: ${mmj5Ing(d.c.sugestao)}<br>Exemplo expandido: ${mmj5Ing(d.c.expansao)}</small></div>${incerta}${avisos}`;
}
function mmj5TelaCons(d) {
  const c = d.c;
  const travado = d.ok && !d.expandindo;
  const chips = c.apoio.map((w, i) => `<button type="button" class="mmj-palavra" ${travado ? 'disabled' : ''} onclick="mmj5CAdd(${i})"><span>${w}</span></button>`).join('');
  let botoes;
  if (d.ok && !d.expandindo) {
    botoes = `${d.res && d.res.detalhes.length ? '' : `<button type="button" class="mmj-btn" onclick="mmj5CExpandir()">Expandir a descrição</button>`}${mmj5BtnProx()}`;
  } else {
    botoes = `<button type="button" class="mmj-btn" onclick="mmj5CLimpar()">Limpar</button><button type="button" class="mmj-btn prim" onclick="mmj5CConferir()">Conferir frase</button>`;
  }
  return {
    rot: `Construção ${mmj5.idx + 1} de ${mmj5.ds.length} · ${c.tema}`,
    corpo: `<p class="mmj-frase mmj3-pergunta">${c.intencao}</p>
      <div class="mmj-instrucao">Escreva a frase em inglês. Toque nas palavras de apoio ou digite. Você <strong>não precisa usar todas</strong>: algumas não servem. Depois da frase básica, você poderá enriquecê-la. Outras formas naturais também valem.</div>
      <div class="mmj4-digita"><input id="mmj4-in" class="mmj4-campo" type="text" placeholder="Escreva em inglês..." value="${mmj4Esc(d.txt)}" ${travado ? 'readonly' : ''} oninput="mmj5CTxtIn(this.value)" onkeydown="if(event.key==='Enter')mmj5CConferir()" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
      <div class="mmj-grade-pal mmj-banco">${chips}</div>${mmj5CFeedback(d)}${d.ok ? `<p class="mmj4-trab">${c.trabalha}</p>` : ''}`,
    botao: botoes,
    cont: `<strong>${mmj5.idx + (d.ok ? 1 : 0)}</strong> de ${mmj5.ds.length} descrições`,
  };
}

// ── Oficina · Expressão ───────────────────────────────────────────

function mmj5ETxtIn(t) {
  mmj5D().txt = t;
}
function mmj5EConferir() {
  const d = mmj5D();
  const campo = document.getElementById('mmj4-in');
  if (campo) d.txt = campo.value;
  if (!String(d.txt).trim()) return;
  d.tent++;
  d.res = mmj4AvaliarExpressao(d.c, d.txt);
  if (d.tent === 1 && d.res.limpa) mmj5.primeira++;
  if (d.res.ok) d.ok = true;
  const ws = (d.txt.toLowerCase().match(/[a-z]+/g) || []).filter((w) => MMJ_F5_IDX[w]);
  mmj5Reg(ws, d.res.ok);
  const s = mmj5Ler();
  s.escritas = (s.escritas || []).concat([{ id: d.c.id, texto: d.txt.trim(), status: d.res.status, data: new Date().toISOString().slice(0, 10) }]).slice(-30);
  mmj5Gravar(s);
  renderCIMissingMeaning();
}
function mmj5EReescrever() {
  const d = mmj5D();
  d.ok = false;
  d.res = null;
  renderCIMissingMeaning();
  mmj4Foco();
}
function mmj5EContinuar() {
  const d = mmj5D();
  d.ok = true;
  d.pulou = true;
  mmj5Prox();
}
function mmj5EFeedback(d) {
  const r = d.res;
  if (!r) return '';
  if (r.status === 'curta') return `<div class="mmj-aviso">Escreva um pouco mais: pelo menos ${d.c.minPalavras} palavras.</div>`;
  const sig = r.grupos.map((g) => `<li class="${g.ok ? 'ok' : 'falta'}">${g.ok ? '✓' : '○'} ${g.nome}</li>`).join('');
  const sigTxt =
    r.status === 'comunica'
      ? 'A sua descrição comunica a ideia pedida.'
      : r.status === 'faltaFrase'
      ? `A proposta pede ${d.c.minFrases} frases; encontrei ${r.frases}.`
      : 'Ainda não consegui encontrar toda a ideia pedida. Confira o que falta abaixo; uma paráfrase com outras palavras também vale.';
  const gram = r.erros.length ? r.erros.map((e) => `${e.msg}`).join('<br>') : 'Não encontrei problemas dos tipos que eu consigo verificar.';
  return `<div class="mmj4-aval">
      <div class="mmj4-aval-linha"><b>Significado</b><span>${sigTxt}<ul class="mmj4-checks">${sig}</ul></span></div>
      <div class="mmj4-aval-linha"><b>Gramática</b><span>${gram}${r.avisos.length ? '<br>' + r.avisos.join(' ') : ''}</span></div>
      <div class="mmj4-aval-linha"><b>Naturalidade</b><span>Esta parte eu não consigo julgar sozinho. Compare com uma sugestão: ${mmj5Ing(d.c.sugestao)}</span></div>
    </div>`;
}
function mmj5TelaExpr(d) {
  const c = d.c;
  const chips = c.apoio.length ? `<div class="mmj4-apoio"><span>Palavras de apoio:</span> ${c.apoio.map((w) => `<em>${w}</em>`).join(' ')}</div>` : '<div class="mmj4-apoio"><span>Sem palavras de apoio: use o que você já sabe.</span></div>';
  const botoes = d.ok
    ? `<button type="button" class="mmj-btn" onclick="mmj5EReescrever()">Reescrever</button>${mmj5BtnProx()}`
    : `${d.res ? `<button type="button" class="mmj-btn" onclick="mmj5EContinuar()">Ver sugestão e continuar</button>` : ''}<button type="button" class="mmj-btn prim" onclick="mmj5EConferir()">Conferir</button>`;
  return {
    rot: `Expressão ${mmj5.idx + 1} de ${mmj5.ds.length} · ${c.nivel}`,
    corpo: `<p class="mmj-frase mmj3-pergunta">${c.proposta}</p>
      ${chips}
      <textarea id="mmj4-in" class="mmj4-campo mmj4-area" rows="3" placeholder="Escreva em inglês..." ${d.ok ? 'readonly' : ''} oninput="mmj5ETxtIn(this.value)" autocomplete="off" spellcheck="false">${mmj4Esc(d.txt)}</textarea>
      ${mmj5EFeedback(d)}`,
    botao: botoes,
    cont: `<strong>${mmj5.idx + (d.ok ? 1 : 0)}</strong> de ${mmj5.ds.length} propostas`,
  };
}

// ── Telas ─────────────────────────────────────────────────────────

function mmj5TelaJogo() {
  const m = MMJ5_MODOS[mmj5.modo];
  const d = mmj5D();
  const t = { mcq: mmj5TelaMcq, multi: mmj5TelaMulti, linhas: mmj5TelaLinhas, board: mmj5TelaBoard, cons: mmj5TelaCons, expr: mmj5TelaExpr }[d.kind](d);
  const bol = mmj5.ds.map((x, k) => `<i class="${k < mmj5.idx ? 'ok' : k === mmj5.idx ? 'on' : ''}"></i>`).join('');
  return `
    ${mmjCabecalho(MMJ_FASES[4])}
    <div class="mmj4-topo"><button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button><div class="mmj4-topo-nome"><b>${m.num}</b> ${m.nome}</div></div>
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${m.num}</span> ${t.rot}</div>
      ${t.corpo}
    </div>
    <div class="mmj-status" aria-live="polite">${mmj5.aviso ? `<div class="mmj-aviso">${mmj5.aviso}</div>` : ''}</div>
    <div class="mmj-barra"><div class="mmj-contagem">${t.cont}<div class="mmj-progresso" aria-hidden="true">${bol}</div></div>
      <div class="mmj-botoes">${t.botao}</div></div>`;
}

function mmj5TelaResultado() {
  const m = MMJ5_MODOS[mmj5.modo];
  const salvo = mmj5Ler();
  const total = mmj5.ds.length;
  const p = mmj5.primeira;
  const msg = p === total ? 'Tudo de primeira. Excelente.' : p >= Math.ceil(total * 0.6) ? 'Muito bom. O que errou volta com prioridade nas próximas partidas.' : 'Esse conteúdo leva tempo, e está tudo bem. Rejogue: o que errou volta mais vezes.';
  let lista = '';
  if (mmj5.modo === '6a') {
    lista = `<div class="mmj-res-lista">${mmj5.ds.map((d) => `<div class="mmj3-res-frase"><span class="mmj3-ingles">${mmj4Esc(d.txt.trim() || d.c.sugestao)}</span><span>${d.c.tema}${d.expandiu ? ' · expandida' : ''}</span></div>`).join('')}</div>`;
  } else if (mmj5.modo === '6b') {
    lista = `<div class="mmj-res-lista">${mmj5.ds.map((d) => `<div class="mmj3-res-frase"><span class="mmj3-ingles">${mmj4Esc(d.txt.trim() || '—')}</span><span>${d.c.proposta}</span></div>`).join('')}</div>`;
  }
  return `
    ${mmjCabecalho(MMJ_FASES[4])}
    <div class="mmj-res">
      <div class="mmj-res-trofeu" data-sem-icone>${p === total ? '🏆' : p >= 3 ? '🎯' : '💪'}</div>
      <div class="mmj-res-kicker">${m.num} · ${m.nome}</div>
      <div class="mmj-res-nota"><strong>${p}</strong> de ${total} de primeira</div>
      <div class="mmj-res-msg">${msg}</div>
      <div class="mmj-res-meta">melhor resultado: ${Math.max(((salvo.modos || {})[mmj5.modo] || {}).melhor || 0, p)}/${total}</div>
      ${lista}
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="mmj5Jogar()">Jogar de novo</button>
        ${mmj5BtnContinuar()}
      </div>
    </div>`;
}

// ── Menu das modalidades ──────────────────────────────────────────

function mmj5Contagens() {
  const pal = mmj5Ler().pal || {};
  const c = { novo: 0, aprendizagem: 0, consolidacao: 0, dominado: 0 };
  MMJ_F5_PALAVRAS.forEach((p) => { c[mmj4Estado(pal[p.en])]++; });
  const reforco = MMJ_F5_PALAVRAS.filter((p) => pal[p.en] && pal[p.en].e > 0 && !pal[p.en].u).map((p) => p.en).slice(0, 6);
  return { c, total: MMJ_F5_PALAVRAS.length, reforco };
}

function mmj5TelaMenu() {
  const salvo = mmj5Ler();
  const modos = salvo.modos || {};
  const card = (k) => {
    const m = MMJ5_MODOS[k];
    const s = modos[k];
    return `<button type="button" class="mmj4-modo" onclick="mmj5Abrir('${k}')">
      <span class="mmj4-modo-num" data-sem-icone>${m.num}</span>
      <span class="mmj4-modo-txt"><b>${m.nome}</b><span>${m.desc}</span><small>${s ? 'melhor: ' + s.melhor + '/' + m.n + ' · ' + s.partidas + ' partida(s)' : m.n + ' desafios · ainda não jogada'}</small></span>
    </button>`;
  };
  const { c, total, reforco } = mmj5Contagens();
  const prog = Object.keys(MMJ4_ESTADOS).map((k) => `<span class="mmj4-estado ${k}"><b>${c[k]}</b> ${MMJ4_ESTADOS[k]}</span>`).join('');
  const ref = reforco.length ? `<div class="mmj4-nota">Para reforçar: ${reforco.map((w) => `<b>${w}</b>`).join(', ')}. Elas voltam com prioridade nas próximas partidas.</div>` : '';
  return `
    ${mmjCabecalho(MMJ_FASES[4])}
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">★</span> Como funciona</div>
      <div class="mmj-instrucao">Nesta fase você acrescenta <strong>informação sobre os elementos</strong>: como algo é (características), como está agora (estados) e como juntar tudo numa descrição. Ela aproveita o que você viu antes: objetos, alimentos, pessoas e ações. Cada modalidade treina uma habilidade diferente; escolha por onde começar.</div>
      <div class="mmj4-estados">${prog}<small>${total} palavras no banco</small></div>${ref}
    </div>
    <div class="mmj4-modos">${['1', '2', '3', '4', '5'].map(card).join('')}</div>
    <div class="mmj-bloco mmj4-oficina">
      <div class="mmj-rotulo"><span class="mmj-letra">6</span> Oficina de descrições</div>
      <div class="mmj-instrucao">Aqui o que você aprendeu vira descrição. <strong>Construção:</strong> monte uma ideia e enriqueça-a. <strong>Expressão:</strong> escreva com as suas palavras, com cada vez menos apoio.</div>
      <div class="mmj4-modos dois">${['6a', '6b'].map(card).join('')}</div>
    </div>
    <div class="mmj-botoes mmj4-avancar">
      <button type="button" class="mmj-btn prim" onclick="mmjAvancarFase(6)">Avançar para a Fase 06 →</button>
    </div>`;
}

// Corpo da Fase 5 (as fases avançam pelos botões das telas de resultado, em renderCIMissingMeaning).
function mmj5Corpo() {
  if (!mmj5 || mmj5.view === 'menu') mmj5NovaPartida(MMJ5_ORDEM[0]); // fase contínua: abre direto na 1ª modalidade, sem menu de escolha
  if (mmj5.view === 'jogo') return mmj5TelaJogo();
  if (mmj5.view === 'fim') return mmj5TelaResultado();
  return mmj5TelaMenu();
}
