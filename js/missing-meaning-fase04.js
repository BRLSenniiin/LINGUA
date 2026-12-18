// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 04 "Ações e relações entre palavras"
// Depende de: dados/missing-meaning-fase04-dados.js (verbos, tipos, frases),
//             dados/missing-meaning-fase02/03 (índices de palavras) e
//             js/missing-meaning-jogo01.js (cabeçalho, abas, mmjEmbaralhar, mmjCap).
//
// A fase abre num MENU de 6 modalidades (a 6ª tem duas partes). Cada modalidade é uma partida curta:
//   1 Descubra as combinações   — do verbo para as palavras (marcar várias)
//   2 Encontre a combinação     — da palavra para o verbo (escolher)
//   3 Combinações múltiplas     — ligar várias palavras a vários verbos
//   4 Descubra a relação que falta — completar por seleção e, depois, digitando
//   5 Encontre a combinação impossível — achar o par que não funciona
//   6 Oficina de frases — Construção (frases com expansão) e Expressão (escrita livre)
// Não usa imagens. Instruções em português; o inglês é o que se reconhece, recupera e escreve.
//
// REGISTRO DE REVISÃO: cada par verbo+palavra tem estado (novo, em aprendizagem, em
// consolidação, dominado) guardado em localStorage; os pares com erro voltam com prioridade.
// AVALIAÇÃO DAS FRASES (Modalidade 6): feita por REGRAS, sem inteligência artificial. Por isso o jogo
// só afirma o que consegue verificar (ideias presentes, erros conhecidos) e, quando não tem
// certeza, diz isso em vez de marcar como errado, e mostra uma sugestão para comparar.
// ═══════════════════════════════════════════════════════════════════

const MMJ4_STORE_KEY = 'lingua-mmj04-v1';
const MMJ4_MODOS = {
  '1': { num: '1', nome: 'Descubra as combinações', desc: 'Parta de um verbo e marque todas as palavras que combinam com ele.', n: 5 },
  '2': { num: '2', nome: 'Encontre a combinação correta', desc: 'Parta de uma palavra e escolha o verbo que combina com ela.', n: 6 },
  '3': { num: '3', nome: 'Combinações múltiplas', desc: 'Ligue várias palavras a vários verbos. Uma palavra pode ter mais de um verbo.', n: 3 },
  '4': { num: '4', nome: 'Descubra a relação que falta', desc: 'Complete a relação que está faltando: primeiro escolhendo, depois digitando.', n: 6 },
  '5': { num: '5', nome: 'Encontre a combinação impossível', desc: 'Entre quatro combinações, ache a que não faz sentido e entenda por quê.', n: 5 },
  '6t': { num: '6', nome: 'Oficina de frases · Ferramentas', desc: 'Aprenda os termos que costuram as frases: que ninguém, quase igual, sabe quem, através de, isso ou...', n: 15 },
  '6a': { num: '6', nome: 'Oficina de frases · Construção', desc: 'Construa uma frase a partir de uma intenção e depois enriqueça-a com detalhes.', n: 5 },
  '6b': { num: '6', nome: 'Oficina de frases · Expressão', desc: 'Escreva com as suas palavras. O apoio vai diminuindo a cada desafio.', n: 4 },
};
const MMJ4_ESTADOS = { novo: 'Novo', aprendizagem: 'Em aprendizagem', consolidacao: 'Em consolidação', dominado: 'Dominado' };

let mmj4 = null; // estado da tela da Fase 4 (null = ainda não abriu)

// ── Armazenamento e revisão ───────────────────────────────────────

function mmj4Ler() {
  try {
    return JSON.parse(localStorage.getItem(MMJ4_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function mmj4Gravar(d) {
  try {
    localStorage.setItem(MMJ4_STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}

// Estado de aprendizagem de um par (r = { a: tentativas, c: acertos, e: erros, u: último acertou, m: modalidades })
function mmj4Estado(r) {
  if (!r || !r.a) return 'novo';
  if (r.c >= 5 && r.c / r.a >= 0.8 && r.u) return 'dominado';
  if (r.c >= 2 && (r.m || []).length >= 2 && r.u) return 'consolidacao';
  return 'aprendizagem';
}

// Quanto menor, mais cedo o par deve voltar (erros recentes primeiro, depois os menos vistos).
function mmj4Prioridade(vid, w) {
  const r = ((mmj4Ler().rel || {})[vid + '|' + w]) || null;
  const base = r ? r.c * 0.5 - r.e * 1.0 - (r.u ? 0 : 1.5) : -0.5;
  return base + Math.random();
}

// Guarda os resultados da partida em lote (evita gravar a cada clique).
function mmj4Reg(vid, w, acertou) {
  if (!mmj4) return;
  mmj4.regs.push({ k: vid + '|' + w, ok: !!acertou, modo: mmj4.modo });
}
function mmj4Descarregar() {
  if (!mmj4 || !mmj4.regs.length) return;
  const d = mmj4Ler();
  d.rel = d.rel || {};
  mmj4.regs.forEach((x) => {
    const r = d.rel[x.k] || { a: 0, c: 0, e: 0, u: 0, m: [] };
    r.a++;
    if (x.ok) r.c++;
    else r.e++;
    r.u = x.ok ? 1 : 0;
    if (x.ok && r.m.indexOf(x.modo) < 0) r.m.push(x.modo);
    d.rel[x.k] = r;
  });
  mmj4.regs = [];
  mmj4Gravar(d);
}

// ── Palavras, verbos e combinações ────────────────────────────────

function mmj4Pal(en) {
  if (MMJ_F4_PAL[en]) return MMJ_F4_PAL[en];
  const v = typeof MMJ_INDICE !== 'undefined' ? MMJ_INDICE[en] : null;
  MMJ_F4_PAL[en] = { en, pt: v ? v.pt : en, tipos: [], plausivel: [], nc: false, obj: null, origem: v ? (v.tipo === 'objeto' ? 'Fase 1' : 'Fase 2') : 'Fase 4' };
  return MMJ_F4_PAL[en];
}

// 'natural' = o verbo aceita um tipo da palavra; 'contexto' = possível só em certos contextos; null = não combina.
function mmj4Rel(vid, w) {
  const v = MMJ_F4_IDX_VERBOS[vid];
  const p = mmj4Pal(w);
  if (p.tipos.some((t) => v.aceita.indexOf(t) >= 0)) return 'natural';
  if (p.plausivel.indexOf(vid) >= 0) return 'contexto';
  return null;
}
function mmj4Naturais(vid) {
  return Object.keys(MMJ_F4_TIPAGEM).filter((w) => mmj4Rel(vid, w) === 'natural');
}
function mmj4Contextuais(vid) {
  return Object.keys(MMJ_F4_TIPAGEM).filter((w) => mmj4Rel(vid, w) === 'contexto');
}
function mmj4VerbosDe(w) {
  return MMJ_F4_VERBOS.filter((v) => mmj4Rel(v.id, w) === 'natural').map((v) => v.id);
}
function mmj4Art(w) {
  return /^[aeiou]/.test(w) ? 'an ' + w : 'a ' + w;
}
// Como a palavra aparece depois do verbo: "a book", "water", "my friend", "the door"
function mmj4Obj(w) {
  const p = mmj4Pal(w);
  return p.obj || (p.nc ? w : mmj4Art(w));
}
function mmj4Forma(vid, w, semPrep) {
  const v = MMJ_F4_IDX_VERBOS[vid];
  return v.en + ' ' + (v.prep && !semPrep ? v.prep + ' ' : '') + mmj4Obj(w);
}
function mmj4Glosa(vid, w) {
  return MMJ_F4_IDX_VERBOS[vid].pt.split(',')[0] + ' ' + mmj4Pal(w).pt;
}
function mmj4Explica(vid, w) {
  const v = MMJ_F4_IDX_VERBOS[vid];
  const p = mmj4Pal(w);
  const tipo = p.tipos.length ? MMJ_F4_TIPOS[p.tipos[0]] : 'outro tipo de coisa';
  return `${w} é ${tipo}, e ${v.en} pede ${v.pede}.`;
}
// Frase de contraste entre dois verbos, se existir
function mmj4Contraste(a, b) {
  const c = MMJ_F4_CONTRASTES.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a));
  return c ? `${c.pt} (${c.exa} / ${c.exb})` : '';
}
function mmj4Ordenar(lista, chave) {
  return lista
    .map((x) => ({ x, p: chave(x) }))
    .sort((a, b) => a.p - b.p)
    .map((o) => o.x);
}
function mmj4PessoaPalavra(w) {
  return mmj4Pal(w).tipos.indexOf('pessoa') >= 0;
}
function mmj4Esc(t) {
  return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

// ── Montagem das partidas ─────────────────────────────────────────

function mmj4NovaPartida(modo) {
  const mk = { '1': mmj4M1, '2': mmj4M2, '3': mmj4M3, '4': mmj4M4, '5': mmj4M5, '6t': mmj4M6t, '6a': mmj4M6a, '6b': mmj4M6b }[modo];
  mmj4 = { view: 'jogo', modo, ds: mk(), idx: 0, primeira: 0, aviso: '', regs: [], erros: {}, txt: '' };
}

// 1 · do verbo para as palavras: 5 verbos, 3-4 certas e distratores (perto = parecem, longe = óbvios)
function mmj4M1() {
  const verbos = mmj4Ordenar(
    MMJ_F4_VERBOS.filter((v) => v.id !== 'sleep' && mmj4Naturais(v.id).length >= 4),
    (v) => {
      const n = mmj4Naturais(v.id);
      return n.reduce((s, w) => s + mmj4Prioridade(v.id, w), 0) / n.length + Math.random() * 1.5;
    }
  ).slice(0, MMJ4_MODOS['1'].n);
  return verbos.map((v, i) => {
    const certos = mmj4Ordenar(mmj4Naturais(v.id), (w) => mmj4Prioridade(v.id, w)).slice(0, i < 2 ? 3 : 4);
    const perto = i < 2 ? [] : mmjEmbaralhar(v.perto).slice(0, 2);
    const longe = mmjEmbaralhar(v.longe).slice(0, 8 - certos.length - perto.length);
    return { v: v.id, certos, opts: mmjEmbaralhar(certos.concat(perto, longe)), sel: [], travado: [], tent: 0, ok: false, errou: false };
  });
}

// 2 · da palavra para o verbo: um verbo natural + 3 que não combinam
function mmj4M2() {
  const palavras = mmj4Ordenar(
    Object.keys(MMJ_F4_TIPAGEM).filter((w) => mmj4VerbosDe(w).length),
    (w) => Math.min.apply(null, mmj4VerbosDe(w).map((v) => mmj4Prioridade(v, w))) + Math.random()
  );
  const vistos = {};
  const escolhidas = [];
  palavras.forEach((w) => {
    const t = mmj4Pal(w).tipos[0];
    if (escolhidas.length >= MMJ4_MODOS['2'].n || (vistos[t] || 0) >= 2) return;
    vistos[t] = (vistos[t] || 0) + 1;
    escolhidas.push(w);
  });
  return escolhidas.map((w) => {
    const corretos = mmj4VerbosDe(w);
    const certo = corretos[Math.floor(Math.random() * corretos.length)];
    const comida = mmj4PessoaPalavra(w) ? ['eat', 'drink', 'cook'] : [];
    const erradas = mmjEmbaralhar(MMJ_F4_VERBOS.filter((v) => !mmj4Rel(v.id, w) && comida.indexOf(v.id) < 0).map((v) => v.id)).slice(0, 3);
    return { w, certo, opts: mmjEmbaralhar([certo].concat(erradas)), erradas: [], resolvido: false, tent: 0 };
  });
}

// 3 · conjuntos de verbos e palavras: a resposta de cada palavra é calculada pelos tipos
function mmj4M3() {
  return mmjEmbaralhar(MMJ_F4_CONJUNTOS)
    .slice(0, MMJ4_MODOS['3'].n)
    .map((c) => ({
      verbos: c.verbos,
      linhas: mmjEmbaralhar(c.palavras).map((w) => ({ w, certos: c.verbos.filter((v) => mmj4Rel(v, w) === 'natural') })),
      sel: {},
      erradas: {},
      resolvido: false,
      tent: 0,
    }));
}

// 4 · relação que falta: 3 por seleção e 3 digitando; a lacuna cai ora na palavra, ora no verbo
function mmj4M4() {
  const pares = [];
  MMJ_F4_VERBOS.forEach((v) => mmj4Naturais(v.id).forEach((w) => pares.push([v.id, w])));
  const usados = {};
  const escolhidos = [];
  mmj4Ordenar(pares, (p) => mmj4Prioridade(p[0], p[1])).forEach((p) => {
    if (escolhidos.length >= MMJ4_MODOS['4'].n || usados[p[0]] || usados[p[1]]) return;
    usados[p[0]] = usados[p[1]] = true;
    escolhidos.push(p);
  });
  return escolhidos.map((p, i) => {
    const lado = i % 2 === 0 ? 'palavra' : 'verbo'; // o que está faltando
    const modo = i < 3 ? 'sel' : 'dig';
    const [vid, w] = p;
    let aceitas, certo, opts;
    if (lado === 'palavra') {
      aceitas = mmj4Naturais(vid).concat(mmj4Contextuais(vid));
      certo = w;
      const v = MMJ_F4_IDX_VERBOS[vid];
      opts = [w].concat(mmjEmbaralhar(v.perto).slice(0, 1), mmjEmbaralhar(v.longe).slice(0, 2));
    } else {
      aceitas = mmj4VerbosDe(w).concat(MMJ_F4_VERBOS.filter((v) => mmj4Rel(v.id, w) === 'contexto').map((v) => v.id));
      certo = vid;
      const sem = mmj4PessoaPalavra(w) ? ['eat', 'drink', 'cook'] : [];
      opts = [vid].concat(mmjEmbaralhar(MMJ_F4_VERBOS.filter((v) => !mmj4Rel(v.id, w) && sem.indexOf(v.id) < 0).map((v) => v.id)).slice(0, 3));
    }
    return { v: vid, w, lado, modo, aceitas, certo, opts: mmjEmbaralhar(opts), erradas: [], resolvido: false, tent: 0, digitou: '', dica: false, revelou: false };
  });
}

// 5 · três combinações naturais e uma que não funciona
function mmj4M5() {
  const verbos = mmjEmbaralhar(MMJ_F4_VERBOS.map((v) => v.id));
  const out = [];
  for (let i = 0; i < MMJ4_MODOS['5'].n; i++) {
    const naturais = mmjEmbaralhar(verbos.filter((v) => v !== 'sleep' && mmj4Naturais(v).length));
    const ruim = naturais[0];
    const vRuim = i % 2 === 0 ? ruim : 'sleep';
    const v = MMJ_F4_IDX_VERBOS[vRuim];
    const pool = i < 2 ? v.longe : v.perto.concat(v.longe.slice(0, 2));
    const wRuim = pool[Math.floor(Math.random() * pool.length)];
    const bons = mmj4Ordenar(naturais.filter((x) => x !== vRuim), () => Math.random()).slice(0, 3).map((x) => {
      const w = mmj4Ordenar(mmj4Naturais(x), (ww) => mmj4Prioridade(x, ww))[0];
      return { v: x, w, bom: true, txt: mmj4Forma(x, w) };
    });
    const combos = mmjEmbaralhar(bons.concat([{ v: vRuim, w: wRuim, bom: false, txt: mmj4Forma(vRuim, wRuim, true) }]));
    out.push({ combos, erradas: [], resolvido: false, tent: 0 });
  }
  return out;
}

// 6a · os cinco desafios de Construção
function mmj4M6a() {
  return MMJ_F4_CONSTRUCAO.map((c) => ({ c, txt: '', tent: 0, ok: false, res: null, expandiu: false, primeiraOk: false }));
}
// 6b · os desafios de Expressão (o apoio diminui)
function mmj4M6b() {
  return MMJ_F4_EXPRESSAO.map((c) => ({ c, txt: '', tent: 0, ok: false, res: null }));
}

// ── Navegação ─────────────────────────────────────────────────────

// Ordem fixa das modalidades: terminou uma, a próxima vem em seguida; depois da última, a próxima fase.
const MMJ4_ORDEM = ['1', '2', '3', '4', '5', '6t', '6a', '6b'];
function mmj4Continuar() {
  const k = MMJ4_ORDEM.indexOf(mmj4.modo);
  if (k >= 0 && k + 1 < MMJ4_ORDEM.length) mmj4Abrir(MMJ4_ORDEM[k + 1]);
  else mmjAvancarFase(5);
}
function mmj4BtnContinuar() {
  const k = MMJ4_ORDEM.indexOf(mmj4.modo);
  const ha = k >= 0 && k + 1 < MMJ4_ORDEM.length;
  const rot = ha ? 'Continuar: ' + MMJ4_MODOS[MMJ4_ORDEM[k + 1]].nome : 'Avançar para a Fase 05';
  return `<button type="button" class="mmj-btn prim" onclick="mmj4Continuar()">${rot} →</button>`;
}
function mmj4Menu() {
  mmj4Descarregar();
  mmj4 = { view: 'menu', regs: [] };
  renderCIMissingMeaning();
}
// Abre uma modalidade. Antes dela vem o AQUECIMENTO (perguntas educativas, js/missing-meaning-aquecimento.js),
// se houver banco para ela em dados/missing-meaning-aquecimento-dados.js (chave 'f04-' + modalidade).
function mmj4Preparar(modo) {
  const chave = 'f04-' + modo;
  if (typeof mmqTemBanco === 'function' && mmqTemBanco(chave)) {
    mmj4 = { view: 'aquec', modo, regs: [] };
    mmqIniciar(chave, function () { mmj4NovaPartida(modo); }, 'Começar: ' + MMJ4_MODOS[modo].nome);
  } else mmj4NovaPartida(modo);
}
function mmj4Abrir(modo) {
  mmj4Preparar(modo);
  renderCIMissingMeaning();
}
function mmj4Jogar() {
  mmj4Abrir(mmj4.modo);
}
function mmj4D() {
  return mmj4.ds[mmj4.idx];
}
function mmj4Prox() {
  mmj4.aviso = '';
  mmj4.txt = '';
  if (mmj4.idx + 1 >= mmj4.ds.length) mmj4Concluir();
  else mmj4.idx++;
  renderCIMissingMeaning();
}
function mmj4Concluir() {
  mmj4.view = 'fim';
  mmj4Descarregar();
  const d = mmj4Ler();
  d.modos = d.modos || {};
  const m = d.modos[mmj4.modo] || { partidas: 0, melhor: 0 };
  m.partidas++;
  m.melhor = Math.max(m.melhor, mmj4.primeira);
  d.modos[mmj4.modo] = m;
  mmj4Gravar(d);
}
function mmj4Foco() {
  setTimeout(() => {
    const e = document.getElementById('mmj4-in');
    if (e) {
      e.focus();
      try { e.setSelectionRange(e.value.length, e.value.length); } catch (x) {}
    }
  }, 30);
}

// ── Modalidade 1 ──────────────────────────────────────────────────

function mmj4M1Marcar(i) {
  const d = mmj4D();
  const w = d.opts[i];
  if (d.ok || d.travado.indexOf(w) >= 0) return;
  mmj4.aviso = '';
  const k = d.sel.indexOf(w);
  if (k >= 0) d.sel.splice(k, 1);
  else d.sel.push(w);
  renderCIMissingMeaning();
}
function mmj4M1Conferir() {
  const d = mmj4D();
  if (d.ok || !d.sel.length) return;
  d.tent++;
  const erradas = d.sel.filter((w) => d.certos.indexOf(w) < 0);
  d.sel.filter((w) => d.certos.indexOf(w) >= 0).forEach((w) => {
    if (d.travado.indexOf(w) < 0) d.travado.push(w);
  });
  d.sel = [];
  const faltam = d.certos.filter((w) => d.travado.indexOf(w) < 0).length;
  if (d.tent === 1) d.certos.forEach((w) => mmj4Reg(d.v, w, d.travado.indexOf(w) >= 0 && !erradas.length));
  if (!erradas.length && !faltam) {
    d.ok = true;
    if (d.tent === 1) mmj4.primeira++;
    mmj4.aviso = '';
  } else {
    const partes = [];
    erradas.forEach((w) => partes.push(`<b>${w}</b> não combina com ${d.v}: ${mmj4Explica(d.v, w)}`));
    if (faltam) partes.push(`As marcadas certas ficaram fixas, mas ainda ${faltam > 1 ? 'faltam ' + faltam + ' palavras' : 'falta 1 palavra'} que combina${faltam > 1 ? 'm' : ''} com ${d.v}.`);
    mmj4.aviso = partes.join('<br>');
  }
  renderCIMissingMeaning();
}
function mmj4M1Tela(d) {
  const v = MMJ_F4_IDX_VERBOS[d.v];
  const chips = d.opts.map((w, i) => mmj4Chip(w, d.travado.indexOf(w) >= 0 ? 'certo' : d.sel.indexOf(w) >= 0 ? 'sel' : '', `mmj4M1Marcar(${i})`, d.ok || d.travado.indexOf(w) >= 0)).join('');
  const ctx = mmj4Contextuais(d.v);
  const fb = d.ok
    ? `<div class="mmj3-exp"><b>Relações encontradas:</b><ul class="mmj4-lista">${d.certos
        .map((w) => `<li><span class="mmj3-ingles">${mmj4Forma(d.v, w)}</span> <span class="mmj4-pt">${mmj4Glosa(d.v, w)}</span></li>`)
        .join('')}</ul>${v.nota}${ctx.length ? `<br><small>Depende do contexto: ${ctx.map((w) => mmj4Forma(d.v, w)).join(', ')}.</small>` : ''}</div>`
    : '';
  return {
    rot: `Verbo ${mmj4.idx + 1} de ${mmj4.ds.length}`,
    corpo: `<p class="mmj-frase mmj3-pergunta">Verbo: <strong class="mmj4-verbo">${v.en.toUpperCase()}</strong> <span class="mmj4-pt">(${v.pt})</span></p>
      <div class="mmj-instrucao">Toque em <strong>todas</strong> as palavras que combinam com este verbo. Pode haver mais de uma, e algumas não combinam.</div>
      ${d.ok ? '' : `<div class="mmj-grade-pal mmj-banco">${chips}</div>`}${fb}`,
    botao: d.ok
      ? mmj4BtnProx()
      : `<button type="button" class="mmj-btn prim" onclick="mmj4M1Conferir()" ${d.sel.length ? '' : 'disabled'}>Conferir</button>`,
    cont: `<strong>${d.travado.length}</strong> de ${d.certos.length} encontradas`,
  };
}

// ── Modalidade 2 ──────────────────────────────────────────────────

function mmj4M2Resp(i) {
  const d = mmj4D();
  if (d.resolvido) return;
  const v = d.opts[i];
  if (d.erradas.indexOf(v) >= 0) return;
  d.tent++;
  if (v === d.certo) {
    d.resolvido = true;
    if (d.tent === 1) mmj4.primeira++;
    mmj4Reg(d.certo, d.w, d.tent === 1);
    mmj4.aviso = '';
  } else {
    d.erradas.push(v);
    mmj4Reg(d.certo, d.w, false);
    const c = mmj4Contraste(v, d.certo);
    mmj4.aviso = `<b>${v}</b> (${MMJ_F4_IDX_VERBOS[v].pt}) não combina: ${d.w} é ${mmj4Pal(d.w).tipos.length ? MMJ_F4_TIPOS[mmj4Pal(d.w).tipos[0]] : 'outro tipo de coisa'}, e ${v} pede ${MMJ_F4_IDX_VERBOS[v].pede}.${c ? '<br>' + c : ''}`;
  }
  renderCIMissingMeaning();
}
function mmj4M2Tela(d) {
  const p = mmj4Pal(d.w);
  const chips = d.opts.map((v, i) => mmj4Chip(v, d.resolvido && v === d.certo ? 'certo' : d.erradas.indexOf(v) >= 0 ? 'errado' : '', `mmj4M2Resp(${i})`, d.resolvido || d.erradas.indexOf(v) >= 0)).join('');
  const todos = mmj4VerbosDe(d.w);
  const fb = d.resolvido
    ? `<div class="mmj3-exp"><b>Isso mesmo.</b> <span class="mmj3-ingles">${mmj4Forma(d.certo, d.w)}</span> <span class="mmj4-pt">${mmj4Glosa(d.certo, d.w)}</span><br>${
        todos.length > 1 ? `${d.w} também combina com: ${todos.filter((x) => x !== d.certo).map((x) => mmj4Forma(x, d.w)).join(', ')}.` : mmj4Explica(d.certo, d.w)
      }</div>`
    : '';
  return {
    rot: `Palavra ${mmj4.idx + 1} de ${mmj4.ds.length}`,
    corpo: `<p class="mmj-frase mmj3-pergunta">Palavra: <strong class="mmj4-verbo">${d.w.toUpperCase()}</strong> <span class="mmj4-pt">(${p.pt})</span></p>
      <div class="mmj-instrucao">Qual verbo combina com esta palavra?</div>
      <div class="mmj-grade-pal mmj-banco">${chips}</div>${fb}`,
    botao: d.resolvido ? mmj4BtnProx() : '',
    cont: `<strong>${mmj4.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj4.ds.length} palavras`,
  };
}

// ── Modalidade 3 ──────────────────────────────────────────────────

function mmj4M3Tog(li, vid) {
  const d = mmj4D();
  if (d.resolvido) return;
  const w = d.linhas[li].w;
  const s = d.sel[w] || [];
  const k = s.indexOf(vid);
  if (k >= 0) s.splice(k, 1);
  else s.push(vid);
  d.sel[w] = s;
  d.erradas[w] = false;
  mmj4.aviso = '';
  renderCIMissingMeaning();
}
function mmj4M3Conferir() {
  const d = mmj4D();
  if (d.resolvido) return;
  d.tent++;
  let todas = true;
  d.linhas.forEach((l) => {
    const s = (d.sel[l.w] || []).slice().sort().join(',');
    const ok = s === l.certos.slice().sort().join(',');
    d.erradas[l.w] = !ok;
    if (!ok) todas = false;
    if (d.tent === 1) l.certos.forEach((v) => mmj4Reg(v, l.w, ok));
  });
  if (todas) {
    d.resolvido = true;
    if (d.tent === 1) mmj4.primeira++;
    mmj4.aviso = '';
  } else {
    mmj4.aviso = 'As linhas em vermelho têm algo errado: falta um verbo ou sobra um. Lembre que uma palavra pode combinar com mais de um verbo, e que algumas combinam com só um.';
  }
  renderCIMissingMeaning();
}
function mmj4M3Tela(d) {
  const linhas = d.linhas
    .map((l, i) => {
      const s = d.sel[l.w] || [];
      const bts = d.verbos
        .map((v) => `<button type="button" class="mmj4-vbtn${s.indexOf(v) >= 0 ? ' on' : ''}${d.resolvido && l.certos.indexOf(v) >= 0 ? ' certo' : ''}" ${d.resolvido ? 'disabled' : ''} onclick="mmj4M3Tog(${i},'${v}')">${v}</button>`)
        .join('');
      return `<div class="mmj4-linha${d.erradas[l.w] ? ' erro' : ''}${d.resolvido ? ' ok' : ''}"><span class="mmj4-palavra">${l.w}</span><span class="mmj4-vbtns">${bts}</span></div>`;
    })
    .join('');
  const fb = d.resolvido
    ? `<div class="mmj3-exp"><b>Tudo ligado.</b><ul class="mmj4-lista">${d.linhas
        .map((l) => `<li><span class="mmj3-ingles">${l.w}</span> → ${l.certos.map((v) => mmj4Forma(v, l.w)).join(' / ')} <span class="mmj4-pt">(${mmj4Pal(l.w).pt})</span></li>`)
        .join('')}</ul>As palavras com mais de um verbo mostram que a relação não é um para um.</div>`
    : '';
  return {
    rot: `Conjunto ${mmj4.idx + 1} de ${mmj4.ds.length}`,
    corpo: `<div class="mmj-instrucao">Verbos do conjunto: ${d.verbos.map((v) => `<strong>${v}</strong> (${MMJ_F4_IDX_VERBOS[v].pt})`).join(' · ')}.<br>Em cada palavra, ligue <strong>todos</strong> os verbos que combinam com ela.</div>
      <div class="mmj4-linhas">${linhas}</div>${fb}`,
    botao: d.resolvido ? mmj4BtnProx() : `<button type="button" class="mmj-btn prim" onclick="mmj4M3Conferir()">Conferir</button>`,
    cont: `<strong>${mmj4.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj4.ds.length} conjuntos`,
  };
}

// ── Modalidade 4 ──────────────────────────────────────────────────

function mmj4M4Norm(t) {
  let s = String(t).toLowerCase().trim().replace(/[.,!?]/g, '').replace(/\s+/g, ' ');
  s = s.replace(/^(a|an|the|to) /, '');
  return s;
}
// Devolve a resposta aceita que corresponde ao que foi digitado (ou null).
function mmj4M4Casada(d, t) {
  const n = mmj4M4Norm(t);
  if (!n) return null;
  const cand = [n, n.replace(/s$/, ''), n.replace(/es$/, '')];
  return d.aceitas.find((a) => cand.indexOf(a) >= 0) || null;
}
function mmj4M4Aceita(d, t) {
  return !!mmj4M4Casada(d, t);
}
// escolhida = a palavra que o jogador realmente marcou/digitou (o feedback mostra ESTA, não a resposta-modelo).
function mmj4M4Acertou(d, primeira, escolhida) {
  d.resolvido = true;
  d.escolhida = escolhida || d.certo;
  if (primeira) mmj4.primeira++;
  mmj4Reg(d.lado === 'palavra' ? d.v : d.escolhida, d.lado === 'palavra' ? d.escolhida : d.w, primeira);
  mmj4.aviso = '';
}
function mmj4M4Resp(i) {
  const d = mmj4D();
  if (d.resolvido) return;
  const x = d.opts[i];
  if (d.erradas.indexOf(x) >= 0) return;
  d.tent++;
  if (d.aceitas.indexOf(x) >= 0) mmj4M4Acertou(d, d.tent === 1, x);
  else {
    d.erradas.push(x);
    mmj4Reg(d.v, d.w, false);
    mmj4.aviso = d.lado === 'palavra' ? `<b>${x}</b> não combina com ${d.v}: ${mmj4Explica(d.v, x)}` : `<b>${x}</b> não combina com ${d.w}: ${mmj4Explica(x, d.w)}`;
  }
  renderCIMissingMeaning();
}
function mmj4M4TxtIn(t) {
  mmj4D().digitou = t;
}
function mmj4M4Enviar() {
  const d = mmj4D();
  if (d.resolvido || !String(d.digitou).trim()) return;
  d.tent++;
  const casada = mmj4M4Casada(d, d.digitou);
  if (casada) {
    mmj4M4Acertou(d, d.tent === 1, casada);
  } else {
    mmj4Reg(d.v, d.w, false);
    const ini = String(d.certo).charAt(0);
    mmj4.aviso = `Não encontrei essa resposta no banco. Pense na lógica: ${d.lado === 'palavra' ? d.v + ' pede ' + MMJ_F4_IDX_VERBOS[d.v].pede : d.w + ' é ' + (mmj4Pal(d.w).tipos.length ? MMJ_F4_TIPOS[mmj4Pal(d.w).tipos[0]] : 'outro tipo de coisa')}.${d.tent >= 2 ? ` Dica: começa com "${ini}".` : ''}`;
  }
  renderCIMissingMeaning();
  if (!d.resolvido) mmj4Foco();
}
function mmj4M4Revelar() {
  const d = mmj4D();
  if (d.resolvido) return;
  d.tent++;
  d.revelou = true;
  d.resolvido = true;
  mmj4Reg(d.v, d.w, false);
  mmj4.aviso = '';
  renderCIMissingMeaning();
}
function mmj4M4Tela(d) {
  const v = MMJ_F4_IDX_VERBOS[d.v];
  const p = mmj4Pal(d.w);
  const mostrada = d.revelou ? d.certo : d.escolhida || d.certo; // o que o jogador respondeu (ou, se pediu para mostrar, a resposta-modelo)
  const parV = d.lado === 'palavra' ? d.v : mostrada;
  const parW = d.lado === 'palavra' ? mostrada : d.w;
  const lac = d.resolvido ? `<span class="mmj4-lac ok">${mostrada}</span>` : '<span class="mmj4-lac">?</span>';
  const A = d.lado === 'palavra' ? `<span class="mmj4-no">${d.v}</span>` : lac;
  const B = d.lado === 'palavra' ? lac : `<span class="mmj4-no">${d.w}</span>`;
  const chips = d.modo === 'sel' ? `<div class="mmj-grade-pal mmj-banco">${d.opts.map((x, i) => mmj4Chip(x, d.resolvido && d.aceitas.indexOf(x) >= 0 ? 'certo' : d.erradas.indexOf(x) >= 0 ? 'errado' : '', `mmj4M4Resp(${i})`, d.resolvido || d.erradas.indexOf(x) >= 0)).join('')}</div>` : '';
  const campo =
    d.modo === 'dig' && !d.resolvido
      ? `<div class="mmj4-digita"><input id="mmj4-in" class="mmj4-campo" type="text" placeholder="Digite em inglês" value="${mmj4Esc(d.digitou)}" oninput="mmj4M4TxtIn(this.value)" onkeydown="if(event.key==='Enter')mmj4M4Enviar()" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`
      : '';
  const aceitaOutras = d.aceitas.filter((x) => x !== mostrada).slice(0, 4);
  const fb = d.resolvido
    ? `<div class="mmj3-exp"><b>${d.revelou ? 'A resposta era:' : 'Isso mesmo.'}</b> <span class="mmj3-ingles">${mmj4Forma(parV, parW)}</span> <span class="mmj4-pt">${mmj4Glosa(parV, parW)}</span>${
        aceitaOutras.length ? `<br><small>Também serviria: ${aceitaOutras.join(', ')}.</small>` : ''
      }</div>`
    : '';
  return {
    rot: `Relação ${mmj4.idx + 1} de ${mmj4.ds.length} · ${d.modo === 'sel' ? 'escolha' : 'digite'}`,
    corpo: `<p class="mmj-frase mmj3-pergunta mmj4-par">${A} <span class="mmj4-seta">→</span> ${B}</p>
      <div class="mmj-instrucao">${d.lado === 'palavra' ? `Que palavra combina com <strong>${d.v}</strong> (${v.pt})?` : `Que verbo combina com <strong>${d.w}</strong> (${p.pt})?`}${d.modo === 'dig' ? ' Digite a resposta.' : ''}</div>
      ${chips}${campo}${fb}`,
    botao: d.resolvido
      ? mmj4BtnProx()
      : d.modo === 'dig'
      ? `<button type="button" class="mmj-btn" onclick="mmj4M4Revelar()">Mostrar resposta</button><button type="button" class="mmj-btn prim" onclick="mmj4M4Enviar()">Conferir</button>`
      : '',
    cont: `<strong>${mmj4.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj4.ds.length} relações`,
  };
}

// ── Modalidade 5 ──────────────────────────────────────────────────

function mmj4M5Resp(i) {
  const d = mmj4D();
  if (d.resolvido) return;
  const c = d.combos[i];
  if (d.erradas.indexOf(i) >= 0) return;
  d.tent++;
  if (!c.bom) {
    d.resolvido = true;
    d.achada = i;
    if (d.tent === 1) mmj4.primeira++;
    mmj4.aviso = '';
  } else {
    d.erradas.push(i);
    mmj4Reg(c.v, c.w, true);
    mmj4.aviso = `<b>${c.txt}</b> funciona: ${mmj4Explica(c.v, c.w)} Procure a que NÃO faz sentido.`;
  }
  renderCIMissingMeaning();
}
function mmj4M5Tela(d) {
  const ruim = d.combos.find((c) => !c.bom);
  const btns = d.combos
    .map((c, i) => {
      const cls = d.resolvido ? (c.bom ? 'ok' : 'impossivel') : d.erradas.indexOf(i) >= 0 ? 'ok' : '';
      return `<button type="button" class="mmj4-combo ${cls}" ${d.resolvido || d.erradas.indexOf(i) >= 0 ? 'disabled' : ''} onclick="mmj4M5Resp(${i})"><span class="mmj4-combo-en">${mmjCap(c.txt)}</span>${d.resolvido || d.erradas.indexOf(i) >= 0 ? `<span class="mmj4-pt">${mmj4Glosa(c.v, c.w)}</span>` : ''}</button>`;
    })
    .join('');
  const alt = mmj4Verbos5(ruim.w);
  const fb = d.resolvido
    ? `<div class="mmj3-exp"><b>Achou.</b> <span class="mmj3-ingles">${mmjCap(ruim.txt)}</span> não funciona: ${mmj4Explica(ruim.v, ruim.w)}${alt ? `<br>Uma forma natural com ${ruim.w}: <span class="mmj3-ingles">${alt}</span>.` : ''}</div>`
    : '';
  return {
    rot: `Rodada ${mmj4.idx + 1} de ${mmj4.ds.length}`,
    corpo: `<div class="mmj-instrucao">Três combinações fazem sentido e <strong>uma não</strong>. Toque na que não funciona.</div>
      <div class="mmj4-combos">${btns}</div>${fb}`,
    botao: d.resolvido ? mmj4BtnProx() : '',
    cont: `<strong>${mmj4.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj4.ds.length} rodadas`,
  };
}
function mmj4Verbos5(w) {
  const vs = mmj4VerbosDe(w);
  return vs.length ? mmj4Forma(vs[0], w) : '';
}

// ── Modalidade 6 · avaliação por regras ───────────────────────────

// Erros que valem para qualquer frase (bloqueiam a aprovação)
const MMJ4_ERROS_GERAIS = [
  { re: /\ba (?!one\b|use|uni|eur)[aeiou]\w*/, tipo: 'gramática', msg: 'Antes de som de vogal usa-se AN, não A: "an ancient", "an old".' },
  { re: /\ban (?![aeiou]|hour|honest)\w+/, tipo: 'gramática', msg: 'Antes de som de consoante usa-se A, não AN: "a strange", "a dark".' },
  { re: /\b(door|house|room|book|creature|shadow|whisper|noise|place|night|man|woman|light|window) (old|ancient|strange|dark|abandoned|forgotten|silent|mysterious|eerie|dreadful|hidden|unknown)\b/, tipo: 'gramática', msg: 'Normalmente o adjetivo vem ANTES do substantivo: "old door", "strange noise".' },
];

// Palavras que o jogo conhece (para avisar de palavras fora do banco, sem chamá-las de erradas)
const MMJ4_LEX = (function () {
  const s = {};
  'the a an is are was were am be i you he she it we they and or but in on at of to with by from under behind beneath inside last night yesterday tonight this morning one day every my your his her its our their there here very not no old ancient strange dark darkness whisper creature shadow door house room book hear heard find found lives live moves move slowly open forgotten'.split(' ').forEach((w) => (s[w] = 1));
  MMJ_F4_LITERARIO.forEach((l) => l.en.split(' ').forEach((w) => (s[w] = 1)));
  Object.keys(MMJ_F4_TIPAGEM).forEach((w) => w.split(' ').forEach((x) => (s[x] = 1)));
  MMJ_F4_CONSTRUCAO.forEach((c) => c.apoio.concat(c.sugestao.split(' '), c.expansao.split(' ')).forEach((w) => (s[w.toLowerCase().replace(/[.,]/g, '')] = 1)));
  return s;
})();

function mmj4Normal(t) {
  return String(t).toLowerCase().replace(/[.!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim();
}

// Avalia uma frase de CONSTRUÇÃO. Retorna o status e o que ela contém, sem afirmar o que não sabe.
function mmj4AvaliarConstrucao(c, texto) {
  const raw = String(texto).trim();
  const norm = mmj4Normal(raw);
  const n = norm ? norm.split(' ').length : 0;
  const r = { status: 'curta', erros: [], faltas: [], avisos: [], detalhes: [], desconhecidas: [] };
  if (n < 2) return r;
  MMJ4_ERROS_GERAIS.concat(c.erros).forEach((e) => {
    if (e.re.test(norm)) r.erros.push(e);
  });
  c.nucleo.forEach((x) => {
    if (!x.re.test(norm)) r.faltas.push(x.dica);
  });
  c.detalhes.forEach((x) => {
    if (x.re.test(norm)) r.detalhes.push(x.label);
  });
  norm.split(' ').forEach((w) => {
    const l = w.replace(/,/g, '');
    if (l && !MMJ4_LEX[l] && r.desconhecidas.indexOf(l) < 0) r.desconhecidas.push(l);
  });
  if (/(^|[\s,])i(?=[\s,]|$)/.test(raw.replace(/[.!?]/g, ' '))) r.avisos.push('Escreva "I" sempre com letra maiúscula.');
  if (raw.charAt(0) && raw.charAt(0) !== raw.charAt(0).toUpperCase()) r.avisos.push('Comece a frase com letra maiúscula.');
  r.status = r.faltas.length ? 'incompleta' : r.erros.length ? 'erro' : r.desconhecidas.length ? 'incerta' : 'aceita';
  return r;
}

// Avalia uma resposta de EXPRESSÃO. Significado, gramática e naturalidade são vistos separadamente.
function mmj4AvaliarExpressao(c, texto) {
  const raw = String(texto).trim();
  const norm = mmj4Normal(raw);
  const n = norm ? norm.split(' ').length : 0;
  const frases = raw.split(/[.!?]+/).filter((s) => s.trim().length > 1).length;
  const r = { n, frases, grupos: [], erros: [], avisos: [], status: 'curta', ok: false, limpa: false };
  if (n < c.minPalavras) return r;
  c.grupos.forEach((g) => r.grupos.push({ nome: g.nome, ok: g.re.test(norm) }));
  MMJ4_ERROS_GERAIS.forEach((e) => {
    if (e.re.test(norm)) r.erros.push(e);
  });
  if (/(^|[\s,])i(?=[\s,]|$)/.test(raw.replace(/[.!?]/g, ' '))) r.avisos.push('Escreva "I" sempre com letra maiúscula.');
  const certos = r.grupos.filter((g) => g.ok).length;
  const precisa = c.grupos.length <= 2 ? c.grupos.length : c.grupos.length - 1;
  if (frases < c.minFrases) r.status = 'faltaFrase';
  else if (certos >= precisa) r.status = 'comunica';
  else r.status = 'parcial';
  r.ok = r.status === 'comunica';
  r.limpa = r.ok && !r.erros.length;
  return r;
}

// ── Modalidade 6a · Construção ────────────────────────────────────

function mmj4CTxtIn(t) {
  mmj4D().txt = t;
}
function mmj4CAdd(i) {
  const d = mmj4D();
  if (d.ok && !d.expandindo) return;
  const w = d.c.apoio[i];
  d.txt = (d.txt ? d.txt.replace(/\s+$/, '') + ' ' : '') + w + ' ';
  mmj4.aviso = '';
  renderCIMissingMeaning();
  mmj4Foco();
}
function mmj4CLimpar() {
  const d = mmj4D();
  d.txt = '';
  d.res = null;
  d.ok = false;
  d.expandindo = false;
  mmj4.aviso = '';
  renderCIMissingMeaning();
  mmj4Foco();
}
function mmj4CConferir() {
  const d = mmj4D();
  const campo = document.getElementById('mmj4-in');
  if (campo) d.txt = campo.value;
  if (!String(d.txt).trim()) return;
  d.tent++;
  d.res = mmj4AvaliarConstrucao(d.c, d.txt);
  const aceita = d.res.status === 'aceita' || d.res.status === 'incerta';
  if (d.tent === 1 && aceita) {
    d.primeiraOk = true;
    mmj4.primeira++;
  }
  if (aceita) {
    d.ok = true;
    if (d.res.detalhes.length) {
      d.expandiu = true;
      const s = mmj4Ler();
      s.expansoes = (s.expansoes || 0) + 1;
      mmj4Gravar(s);
    }
    d.expandindo = false;
  } else d.ok = false;
  const s = mmj4Ler();
  s.escritas = (s.escritas || []).concat([{ id: d.c.id, texto: d.txt.trim(), status: d.res.status, data: new Date().toISOString().slice(0, 10) }]).slice(-30);
  mmj4Gravar(s);
  renderCIMissingMeaning();
}
function mmj4CExpandir() {
  const d = mmj4D();
  d.ok = false;
  d.expandindo = true;
  renderCIMissingMeaning();
  mmj4Foco();
}
function mmj4CFeedback(d) {
  const r = d.res;
  if (!r) return '';
  const avisos = r.avisos.length ? `<div class="mmj4-nota">${r.avisos.join(' ')}</div>` : '';
  if (r.status === 'curta') return `<div class="mmj-aviso">Escreva uma frase completa, com pelo menos duas palavras.</div>`;
  if (r.status === 'incompleta') return `<div class="mmj-aviso"><b>Ainda falta algo para comunicar a ideia:</b><br>${r.faltas.join('<br>')}${r.erros.length ? '<br><br><b>E atenção:</b><br>' + r.erros.map((e) => e.msg).join('<br>') : ''}</div>${avisos}`;
  if (r.status === 'erro') return `<div class="mmj-aviso"><b>A ideia está toda aqui, mas há algo a corrigir:</b><br>${r.erros.map((e) => `<i>${e.tipo}:</i> ${e.msg}`).join('<br>')}</div>${avisos}`;
  const incerta = r.status === 'incerta' ? `<div class="mmj4-nota">Há palavras que não conheço do banco (${r.desconhecidas.join(', ')}). Se estiverem corretas em inglês, ótimo: não posso confirmar sozinho, então não marquei como erro.</div>` : '';
  const exp = r.detalhes.length
    ? `<b>Frase expandida.</b> Você acrescentou ${r.detalhes.join(' e ')}, e a ideia principal continua intacta.`
    : `<b>A ideia principal está certa.</b> Agora enriqueça a frase: acrescente ${d.c.id === 'k2' || d.c.id === 'k4' ? 'uma informação de tempo ou um adjetivo' : 'um adjetivo ou uma informação de lugar'}.`;
  return `<div class="mmj3-exp">${exp}<br><small>Exemplo de frase básica: <span class="mmj3-ingles">${d.c.sugestao}</span><br>Exemplo expandido: <span class="mmj3-ingles">${d.c.expansao}</span></small></div>${incerta}${avisos}`;
}
function mmj4CTela(d) {
  const c = d.c;
  const travado = d.ok && !d.expandindo;
  const chips = c.apoio.map((w, i) => `<button type="button" class="mmj-palavra" ${travado ? 'disabled' : ''} onclick="mmj4CAdd(${i})"><span>${w}</span></button>`).join('');
  const sug = d.ok ? `<p class="mmj4-trab">${c.trabalha}</p>` : '';
  let botoes;
  if (d.ok && !d.expandindo) {
    botoes = `${d.res && d.res.detalhes.length ? '' : `<button type="button" class="mmj-btn" onclick="mmj4CExpandir()">Expandir a frase</button>`}${mmj4BtnProx()}`;
  } else {
    botoes = `<button type="button" class="mmj-btn" onclick="mmj4CLimpar()">Limpar</button><button type="button" class="mmj-btn prim" onclick="mmj4CConferir()">Conferir frase</button>`;
  }
  return {
    rot: `Construção ${mmj4.idx + 1} de ${mmj4.ds.length} · ${c.tema}`,
    corpo: `<p class="mmj-frase mmj3-pergunta">${c.intencao}</p>
      <div class="mmj-instrucao">Escreva a frase em inglês. Toque nas palavras de apoio para usá-las, ou digite. Você <strong>não precisa usar todas</strong>: algumas são alternativas. Depois da frase básica, você poderá enriquecê-la.</div>
      <div class="mmj4-digita"><input id="mmj4-in" class="mmj4-campo" type="text" placeholder="Escreva em inglês..." value="${mmj4Esc(d.txt)}" ${travado ? 'readonly' : ''} oninput="mmj4CTxtIn(this.value)" onkeydown="if(event.key==='Enter')mmj4CConferir()" autocomplete="off" autocapitalize="sentences" spellcheck="false"></div>
      <div class="mmj-grade-pal mmj-banco">${chips}</div>${mmj4CFeedback(d)}${mmj4TutorHtml(d, 'c')}${sug}`,
    botao: botoes,
    cont: `<strong>${mmj4.idx + (d.ok ? 1 : 0)}</strong> de ${mmj4.ds.length} frases`,
  };
}

// ── Modalidade 6b · Expressão ─────────────────────────────────────

function mmj4ETxtIn(t) {
  mmj4D().txt = t;
}
function mmj4EConferir() {
  const d = mmj4D();
  const campo = document.getElementById('mmj4-in');
  if (campo) d.txt = campo.value;
  if (!String(d.txt).trim()) return;
  d.tent++;
  d.res = mmj4AvaliarExpressao(d.c, d.txt);
  if (d.tent === 1 && d.res.limpa) mmj4.primeira++;
  if (d.res.ok) d.ok = true;
  const s = mmj4Ler();
  s.escritas = (s.escritas || []).concat([{ id: d.c.id, texto: d.txt.trim(), status: d.res.status, data: new Date().toISOString().slice(0, 10) }]).slice(-30);
  mmj4Gravar(s);
  renderCIMissingMeaning();
}
function mmj4EReescrever() {
  const d = mmj4D();
  d.ok = false;
  d.res = null;
  renderCIMissingMeaning();
  mmj4Foco();
}
function mmj4EContinuar() {
  const d = mmj4D();
  d.ok = true;
  d.pulou = true;
  mmj4Prox();
}
function mmj4EFeedback(d) {
  const r = d.res;
  if (!r) return '';
  if (r.status === 'curta') return `<div class="mmj-aviso">Escreva um pouco mais: pelo menos ${d.c.minPalavras} palavras.</div>`;
  const sig = r.grupos.map((g) => `<li class="${g.ok ? 'ok' : 'falta'}">${g.ok ? '✓' : '○'} ${g.nome}${g.ok && g.achou ? ` <small>— encontrei <i>${mmj4Esc(g.achou)}</i></small>` : ''}${!g.ok && g.dica ? ` <small>— tente: <i>${g.dica}</i></small>` : ''}</li>`).join('');
  const sigTxt =
    r.status === 'comunica'
      ? 'A sua frase comunica a ideia pedida.'
      : r.status === 'faltaFrase'
      ? `A proposta pede ${d.c.minFrases} frases; encontrei ${r.frases}.`
      : 'Ainda não consegui encontrar toda a ideia pedida. Confira o que falta abaixo; uma paráfrase com outras palavras também vale.';
  const gram = r.erros.length ? r.erros.map((e) => `${e.msg}`).join('<br>') : 'Não encontrei problemas dos tipos que eu consigo verificar.';
  return `<div class="mmj4-aval">
      <div class="mmj4-aval-linha"><b>Significado</b><span>${sigTxt}<ul class="mmj4-checks">${sig}</ul></span></div>
      <div class="mmj4-aval-linha"><b>Gramática</b><span>${gram}${r.avisos.length ? '<br>' + r.avisos.join(' ') : ''}</span></div>
      <div class="mmj4-aval-linha"><b>Naturalidade</b><span>Esta parte eu não consigo julgar sozinho. Compare com uma sugestão: <span class="mmj3-ingles">${d.c.sugestao}</span></span></div>
    </div>`;
}
function mmj4ETela(d) {
  const c = d.c;
  const chips = c.apoio.length ? `<div class="mmj4-apoio"><span>Palavras de apoio:</span> ${c.apoio.map((w) => `<em>${w}</em>`).join(' ')}</div>` : '<div class="mmj4-apoio"><span>Sem palavras de apoio: use o que você já sabe.</span></div>';
  const botoes = d.ok
    ? `<button type="button" class="mmj-btn" onclick="mmj4EReescrever()">Reescrever</button>${mmj4BtnProx()}`
    : `${d.res ? `<button type="button" class="mmj-btn" onclick="mmj4EContinuar()">Ver sugestão e continuar</button>` : ''}<button type="button" class="mmj-btn prim" onclick="mmj4EConferir()">Conferir</button>`;
  return {
    rot: `Expressão ${mmj4.idx + 1} de ${mmj4.ds.length} · ${c.nivel}`,
    corpo: `<p class="mmj-frase mmj3-pergunta">${c.proposta}</p>
      ${chips}
      <textarea id="mmj4-in" class="mmj4-campo mmj4-area" rows="3" placeholder="Escreva em inglês..." ${d.ok ? 'readonly' : ''} oninput="mmj4ETxtIn(this.value)" autocomplete="off" spellcheck="false">${mmj4Esc(d.txt)}</textarea>
      ${mmj4EFeedback(d)}${mmj4TutorHtml(d, 'e')}`,
    botao: botoes,
    cont: `<strong>${mmj4.idx + (d.ok ? 1 : 0)}</strong> de ${mmj4.ds.length} propostas`,
  };
}

// ── Peças de tela comuns ──────────────────────────────────────────

function mmj4Chip(texto, cls, onclick, disabled) {
  return `<button type="button" class="mmj-palavra mmj3-chip ${cls}" ${disabled ? 'disabled' : ''} onclick="${onclick}"><span>${texto}</span></button>`;
}
function mmj4BtnProx() {
  const ult = mmj4.idx + 1 >= mmj4.ds.length;
  return `<button type="button" class="mmj-btn prim" onclick="mmj4Prox()">${ult ? 'Ver resultado' : 'Próximo'}</button>`;
}

function mmj4TelaJogo() {
  const m = MMJ4_MODOS[mmj4.modo];
  const d = mmj4D();
  const t = { '1': mmj4M1Tela, '2': mmj4M2Tela, '3': mmj4M3Tela, '4': mmj4M4Tela, '5': mmj4M5Tela, '6t': mmj4TTela, '6a': mmj4CTela, '6b': mmj4ETela }[mmj4.modo](d);
  const bol = mmj4.ds.map((x, k) => `<i class="${k < mmj4.idx ? 'ok' : k === mmj4.idx ? 'on' : ''}"></i>`).join('');
  return `
    ${mmjCabecalho(MMJ_FASES[3])}
    <div class="mmj4-topo"><button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button><div class="mmj4-topo-nome"><b>${m.num}</b> ${m.nome}</div></div>
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${m.num}</span> ${t.rot}</div>
      ${t.corpo}
    </div>
    <div class="mmj-status" aria-live="polite">${mmj4.aviso ? `<div class="mmj-aviso">${mmj4.aviso}</div>` : ''}</div>
    <div class="mmj-barra"><div class="mmj-contagem">${t.cont}<div class="mmj-progresso" aria-hidden="true">${bol}</div></div>
      <div class="mmj-botoes">${t.botao}</div></div>`;
}

// Tela do aquecimento: mesmo cabeçalho das telas de jogo, com o corpo vindo do módulo de aquecimento.
function mmj4TelaAquecimento() {
  const m = MMJ4_MODOS[mmj4.modo];
  return `
    ${mmjCabecalho(MMJ_FASES[3])}
    <div class="mmj4-topo"><button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button><div class="mmj4-topo-nome"><b>${m.num}</b> ${m.nome}</div></div>
    ${mmqTela()}`;
}

function mmj4TelaResultado() {
  const m = MMJ4_MODOS[mmj4.modo];
  const salvo = mmj4Ler();
  const total = mmj4.ds.length;
  const p = mmj4.primeira;
  const msg = p === total ? 'Tudo de primeira. Excelente.' : p >= Math.ceil(total * 0.6) ? 'Muito bom. O que errou volta com prioridade nas próximas partidas.' : 'Esse conteúdo leva tempo, e está tudo bem. Rejogue: o que errou volta mais vezes.';
  let lista = '';
  if (mmj4.modo === '6a') {
    const exp = mmj4.ds.filter((d) => d.expandiu).length;
    lista = `<div class="mmj-res-lista">${mmj4.ds.map((d) => `<div class="mmj3-res-frase"><span class="mmj3-ingles">${d.txt.trim() || d.c.sugestao}</span><span>${d.c.tema}${d.expandiu ? ' · expandida' : ''}</span></div>`).join('')}</div><div class="mmj-res-meta">Frases expandidas: ${exp} de ${total}</div>`;
  } else if (mmj4.modo === '6b') {
    lista = `<div class="mmj-res-lista">${mmj4.ds.map((d) => `<div class="mmj3-res-frase"><span class="mmj3-ingles">${d.txt.trim() || '—'}</span><span>${d.c.proposta}</span></div>`).join('')}</div>`;
  }
  return `
    ${mmjCabecalho(MMJ_FASES[3])}
    <div class="mmj-res">
      <div class="mmj-res-trofeu" data-sem-icone>${p === total ? '🏆' : p >= 3 ? '🎯' : '💪'}</div>
      <div class="mmj-res-kicker">${m.num} · ${m.nome}</div>
      <div class="mmj-res-nota"><strong>${p}</strong> de ${total} de primeira</div>
      <div class="mmj-res-msg">${msg}</div>
      <div class="mmj-res-meta">melhor resultado: ${Math.max(((salvo.modos || {})[mmj4.modo] || {}).melhor || 0, p)}/${total}</div>
      ${lista}
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="mmj4Jogar()">Jogar de novo</button>
        ${mmj4BtnContinuar()}
      </div>
    </div>`;
}

// ── Menu das modalidades ──────────────────────────────────────────

function mmj4Contagens() {
  const rel = mmj4Ler().rel || {};
  const c = { novo: 0, aprendizagem: 0, consolidacao: 0, dominado: 0 };
  let total = 0;
  MMJ_F4_VERBOS.forEach((v) => mmj4Naturais(v.id).forEach((w) => {
    total++;
    c[mmj4Estado(rel[v.id + '|' + w])]++;
  }));
  return { c, total };
}

function mmj4TelaMenu() {
  const salvo = mmj4Ler();
  const modos = salvo.modos || {};
  const card = (k) => {
    const m = MMJ4_MODOS[k];
    const s = modos[k];
    return `<button type="button" class="mmj4-modo" onclick="mmj4Abrir('${k}')">
      <span class="mmj4-modo-num" data-sem-icone>${m.num}</span>
      <span class="mmj4-modo-txt"><b>${m.nome}</b><span>${m.desc}</span><small>${s ? 'melhor: ' + s.melhor + '/' + m.n + ' · ' + s.partidas + ' partida(s)' : m.n + ' desafios · ainda não jogada'}</small></span>
    </button>`;
  };
  const { c, total } = mmj4Contagens();
  const prog = Object.keys(MMJ4_ESTADOS).map((k) => `<span class="mmj4-estado ${k}"><b>${c[k]}</b> ${MMJ4_ESTADOS[k]}</span>`).join('');
  const lit = MMJ_F4_LITERARIO.map((l) => `<li><b>${l.en}</b> · ${l.pt} <small>(${l.classe})</small></li>`).join('');
  return `
    ${mmjCabecalho(MMJ_FASES[3])}
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">★</span> Como funciona</div>
      <div class="mmj-instrucao">Nesta fase você aprende <strong>verbos em relação com outras palavras</strong>: o que se come, bebe, lê, abre, veste... Depois usa isso para construir frases e escrever. Não há imagens: tudo é palavra e contexto. Escolha uma modalidade; as palavras vêm das Fases 1, 2 e 3.</div>
      <div class="mmj4-estados">${prog}<small>${total} relações naturais no banco</small></div>
    </div>
    <div class="mmj4-modos">${['1', '2', '3', '4', '5'].map(card).join('')}</div>
    <div class="mmj-bloco mmj4-oficina">
      <div class="mmj-rotulo"><span class="mmj-letra">6</span> Oficina de frases</div>
      <div class="mmj-instrucao">Aqui o que você aprendeu vira frase. <strong>Construção:</strong> monte uma ideia e enriqueça-a com detalhes. <strong>Expressão:</strong> escreva com as suas palavras, com cada vez menos apoio.</div>
      <div class="mmj4-modos dois">${['6t', '6a', '6b'].map(card).join('')}</div>
      <details class="mmj4-lit"><summary>Vocabulário de mistério e atmosfera (opcional, para enriquecer a escrita)</summary><ul>${lit}</ul></details>
    </div>
    <div class="mmj-botoes mmj4-avancar">
      <button type="button" class="mmj-btn prim" onclick="mmjAvancarFase(5)">Avançar para a Fase 05 →</button>
    </div>`;
}

// Corpo da Fase 4 (as abas de fase ficam em renderCIMissingMeaning).
function mmj4Corpo() {
  if (!mmj4 || mmj4.view === 'menu') mmj4Preparar(MMJ4_ORDEM[0]); // fase contínua: abre direto na 1ª modalidade (com aquecimento), sem menu de escolha
  if (mmj4.view === 'aquec' && !mmq) mmj4NovaPartida(mmj4.modo); // aquecimento perdido (ex.: página recarregada): vai direto à etapa
  if (mmj4.view === 'aquec') return mmj4TelaAquecimento();
  if (mmj4.view === 'jogo') return mmj4TelaJogo();
  if (mmj4.view === 'fim') return mmj4TelaResultado();
  return mmj4TelaMenu();
}
