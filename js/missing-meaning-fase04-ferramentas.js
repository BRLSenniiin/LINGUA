// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — FASE 04 — ETAPA "Oficina de frases · Ferramentas" (modalidade '6t')
// Depende de: dados/missing-meaning-ferramentas-dados.js, js/missing-meaning-fase04.js e js/missing-meaning-jogo01.js.
//
// POR QUE EXISTE: a Oficina de frases (Construção e Expressão) pede para você escrever. Antes disso,
// esta etapa ENSINA os termos que costuram as frases em inglês: que ninguém..., quase igual..., sabe quem...,
// através de..., isso ou..., e muitos outros (27 ferramentas, em 5 grupos).
//
// COMO FUNCIONA: para cada um dos 5 grupos, aparece primeiro a LIÇÃO (cada ferramenta com o termo em português,
// o molde em inglês, dois exemplos e o cuidado principal) e depois 3 EXERCÍCIOS sorteados do banco do grupo
// (escolher a frase certa, ou completar digitando). Total: 15 exercícios. Cada exercício errado recebe uma dica
// tirada da própria ferramenta; o exercício só avança quando é resolvido.
// Esta etapa vem DEPOIS da modalidade 5 e ANTES da Construção (6a). A ordem está em MMJ4_ORDEM (js/missing-meaning-fase04.js).
// ═══════════════════════════════════════════════════════════════════

// Monta os 15 exercícios (3 de cada grupo, sorteados). O primeiro de cada grupo abre com a lição.
function mmj4M6t() {
  const ds = [];
  MMJ_F4_FERRAMENTAS.forEach((g) => {
    const banco = MMJ_F4_PRATICAS[g.grupo] || [];
    mmjEmbaralhar(banco)
      .slice(0, 3)
      .forEach((p, k) => {
        ds.push({
          g, p, licao: k === 0, resolvido: false, tent: 0, txt: '', revelou: false, erradas: [],
          opts: p.t === 'mcq' ? mmjEmbaralhar(p.o) : null,
        });
      });
  });
  return ds;
}

function mmj4TPraticar() {
  mmj4D().licao = false;
  mmj4.aviso = '';
  renderCIMissingMeaning();
}
function mmj4TFerrDe(p) {
  return (p.f || []).map((id) => MMJ_F4_FERR_IDX[id]).filter(Boolean);
}
function mmj4TDica(p) {
  const f = mmj4TFerrDe(p)[0];
  return f ? `<b>${f.pt}</b> = <span class="mmj3-ingles">${f.en}</span>. ${f.dica}` : '';
}

function mmj4TResp(i) {
  const d = mmj4D();
  if (d.resolvido) return;
  const v = d.opts[i];
  if (d.erradas.indexOf(v) >= 0) return;
  d.tent++;
  if (v === d.p.o[0]) {
    d.resolvido = true;
    if (d.tent === 1) mmj4.primeira++;
    mmj4.aviso = '';
  } else {
    d.erradas.push(v);
    mmj4.aviso = `Essa ainda não. Veja a dica: ${mmj4TDica(d.p)}`;
  }
  renderCIMissingMeaning();
}
function mmj4TLacIn(t) {
  mmj4D().txt = t;
}
function mmj4TNorm(t) {
  return String(t).toLowerCase().replace(/[.,!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim();
}
function mmj4TLacEnviar() {
  const d = mmj4D();
  if (d.resolvido) return;
  const campo = document.getElementById('mmj4-in');
  if (campo) d.txt = campo.value;
  const n = mmj4TNorm(d.txt);
  if (!n) return;
  d.tent++;
  if (d.p.aceita.indexOf(n) >= 0) {
    d.resolvido = true;
    if (d.tent === 1) mmj4.primeira++;
    mmj4.aviso = '';
  } else {
    mmj4.aviso = `Ainda não. Veja a dica: ${mmj4TDica(d.p)}`;
  }
  renderCIMissingMeaning();
  if (!d.resolvido) mmj4Foco();
}
function mmj4TRevelar() {
  const d = mmj4D();
  d.resolvido = true;
  d.revelou = true;
  d.txt = d.p.aceita[0];
  mmj4.aviso = '';
  renderCIMissingMeaning();
}

function mmj4TCartaoFerr(f) {
  return `<div class="mmf-ferr">
    <div class="mmf-topo"><span class="mmf-pt">${f.pt}</span><span class="mmf-seta">→</span><span class="mmf-en mmj3-ingles">${f.en}</span></div>
    ${f.ex.map((e) => `<div class="mmf-ex"><span class="mmj3-ingles">${e[0]}</span><span class="mmj4-pt">${e[1]}</span></div>`).join('')}
    <div class="mmf-dica">${f.dica}</div>
  </div>`;
}

function mmj4TTela(d) {
  const g = d.g;
  const gi = MMJ_F4_FERRAMENTAS.indexOf(g) + 1;
  const total = MMJ_F4_FERRAMENTAS.length;
  const cont = `<strong>${mmj4.idx + (d.resolvido ? 1 : 0)}</strong> de ${mmj4.ds.length} exercícios`;
  if (d.licao) {
    return {
      rot: `Ferramentas ${gi} de ${total} · ${g.titulo}`,
      corpo: `<p class="mmj-frase mmj3-pergunta">${g.titulo}</p>
        <div class="mmj-instrucao">${g.intro} Leia com calma: logo depois vêm 3 exercícios sobre estas ferramentas.</div>
        <div class="mmf-lista">${g.itens.map(mmj4TCartaoFerr).join('')}</div>`,
      botao: `<button type="button" class="mmj-btn prim" onclick="mmj4TPraticar()">Praticar →</button>`,
      cont,
    };
  }
  const p = d.p;
  const rever = `<details class="mmf-rever"><summary>Rever as ferramentas deste grupo</summary>${g.itens.map((f) => `<div><b>${f.pt}</b> = <span class="mmj3-ingles">${f.en}</span></div>`).join('')}</details>`;
  let corpo;
  if (p.t === 'mcq') {
    const btns = d.opts
      .map((o) => {
        const cls = d.resolvido && o === p.o[0] ? 'ok' : d.erradas.indexOf(o) >= 0 ? 'impossivel' : '';
        return `<button type="button" class="mmj4-combo ${cls}" ${d.resolvido || d.erradas.indexOf(o) >= 0 ? 'disabled' : ''} onclick="mmj4TResp(${d.opts.indexOf(o)})"><span class="mmj4-combo-en">${o}</span></button>`;
      })
      .join('');
    corpo = `<p class="mmj-frase mmj3-pergunta">Como se diz em inglês: <strong>“${p.pt}”</strong></p>
      <div class="mmj-instrucao">Escolha a frase que diz exatamente isso.</div>
      <div class="mmj4-combos">${btns}</div>`;
  } else {
    corpo = `<p class="mmj-frase mmj3-pergunta">Complete a frase: <strong>“${p.pt}”</strong></p>
      <div class="mmj-instrucao">Escreva a palavra que falta no lugar do traço.</div>
      <p class="mmf-frase mmj3-ingles">${p.frase.replace('___', '<span class="mmf-lacuna">' + (d.resolvido ? p.aceita[0] : '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;') + '</span>')}</p>
      <div class="mmj4-digita"><input id="mmj4-in" class="mmj4-campo" type="text" placeholder="Escreva em inglês..." value="${mmj4Esc(d.txt)}" ${d.resolvido ? 'readonly' : ''} oninput="mmj4TLacIn(this.value)" onkeydown="if(event.key==='Enter')mmj4TLacEnviar()" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`;
  }
  const fb = d.resolvido
    ? `<div class="mmj3-exp"><b>${d.revelou ? 'A resposta é esta.' : 'Isso mesmo.'}</b> <span class="mmj3-ingles">${p.t === 'mcq' ? p.o[0] : p.frase.replace('___', p.aceita[0])}</span><br>${p.why}</div>`
    : '';
  let botoes = '';
  if (d.resolvido) botoes = mmj4BtnProx();
  else if (p.t === 'lac') botoes = `${d.tent >= 2 ? `<button type="button" class="mmj-btn" onclick="mmj4TRevelar()">Ver a resposta</button>` : ''}<button type="button" class="mmj-btn prim" onclick="mmj4TLacEnviar()">Conferir</button>`;
  return {
    rot: `Ferramentas ${gi} de ${total} · exercício`,
    corpo: `${corpo}${fb}${rever}`,
    botao: botoes,
    cont,
  };
}
