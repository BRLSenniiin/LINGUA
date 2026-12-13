// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 03 "Construa a interação"
// Depende de: dados/missing-meaning-fase03-dados.js (cenas, pessoas, verbos),
//             dados/missing-meaning-fase02-dados.js (MMJ_INDICE) e
//             js/missing-meaning-jogo01.js (cabeçalho, abas, mmjEmbaralhar, mmjCap).
//
// Uma partida = UMA cena (imagem) trabalhada em 4 etapas:
//   Etapa 1 — Participantes: marcar as pessoas que aparecem na cena.
//   Etapa 2 — Elementos: marcar os objetos, alimentos e bebidas que aparecem.
//   Etapa 3 — Interações: primeiro uma LIÇÃO curta dos verbos da cena (o verbo, a tradução,
//             a estrutura colorida e o porquê), depois 3 perguntas sobre a imagem.
//   Etapa 4 — Construa: montar frases em inglês tocando nas peças, na ordem certa.
// Em todas: errar não trava o jogo; o erro é explicado e dá para tentar de novo. O resultado
// final conta quantas decisões o jogador acertou de primeira (são 7 por partida).
// Instruções e explicações em português; o inglês é o conteúdo a reconhecer e construir.
// Chamada pelo corpo da tela em renderCIMissingMeaning (js/missing-meaning-jogo01.js).
// ═══════════════════════════════════════════════════════════════════

const MMJ3_STORE_KEY = 'lingua-mmj03-v1';
const MMJ3_ETAPAS = ['Participantes', 'Elementos', 'Interações', 'Construa'];
const MMJ3_PAPEL = { s: 'quem faz', v: 'ação', o: 'o quê', p: 'a quem / onde' };

let mmj3 = null; // estado da partida (null = ainda não começou)

function mmj3Ler() {
  try {
    return JSON.parse(localStorage.getItem(MMJ3_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function mmj3Gravar(d) {
  try {
    localStorage.setItem(MMJ3_STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}

// Procura uma palavra nos três bancos (pessoas, verbos, objetos/alimentos).
function mmj3Palavra(id) {
  if (MMJ_F3_IDX_PESSOAS[id]) return MMJ_F3_IDX_PESSOAS[id];
  if (MMJ_F3_IDX_VERBOS[id]) return { en: id, emoji: MMJ_F3_IDX_VERBOS[id].emoji, pt: MMJ_F3_IDX_VERBOS[id].pt };
  return MMJ_INDICE[id];
}

function mmj3Tokens(frase) {
  return frase.replace(/[.]/g, '').split(/\s+/).filter(Boolean);
}

// Peças de uma frase: junta as palavras de todas as formas certas (sem repetir além do
// necessário) e acrescenta 3 palavras a mais, que atrapalham.
function mmj3Pecas(inter) {
  const formas = [inter.en].concat(inter.alt || []).map(mmj3Tokens);
  const max = {};
  formas.forEach((tk) => {
    const cont = {};
    tk.forEach((t) => {
      const k = t.toLowerCase();
      cont[k] = (cont[k] || 0) + 1;
    });
    Object.keys(cont).forEach((k) => (max[k] = Math.max(max[k] || 0, cont[k])));
  });
  const lista = [];
  Object.keys(max).forEach((k) => {
    for (let i = 0; i < max[k]; i++) lista.push(k);
  });
  return mmjEmbaralhar(lista.concat(inter.dist));
}

function mmj3NovaPartida() {
  const d = mmj3Ler();
  const stats = d.cenas || {};
  const ultima = d.ultima;
  const cand = MMJ_F3_CENAS.map((c) => ({
    c,
    peso: ((stats[c.id] && stats[c.id].vistas) || 0) * 2 + (c.id === ultima ? 100 : 0) + c.nivel * 0.1 + Math.random() * 0.5,
  })).sort((a, b) => a.peso - b.peso);
  const cena = cand[0].c;
  const presentes = cena.pessoas;
  const optsPessoas = mmjEmbaralhar(presentes.concat(cena.pessoasDist.slice(0, 6 - presentes.length)));
  const itens = cena.objetos.concat(cena.alimentos);
  const optsItens = mmjEmbaralhar(itens.concat(cena.itensDist.slice(0, 4)));
  mmj3 = {
    cena,
    etapa: 1,
    fim: false,
    aviso: '',
    e1: { opts: optsPessoas, certos: presentes, sel: [], travado: [], tent: 0, ok: false, errou: false },
    e2: { opts: optsItens, certos: itens, sel: [], travado: [], tent: 0, ok: false, errou: false },
    e3: {
      licao: false,
      idx: 0,
      qs: cena.perguntas.map((q) => ({ q, opts: mmjEmbaralhar(q.opts), erradas: [], resolvido: false, tent: 0 })),
    },
    e4: {
      idx: 0,
      qs: cena.construir.map((id) => ({ id, inter: cena.interacoes[id], banco: null, mont: [], resolvido: false, tent: 0, erroTent: false })),
    },
    primeira: 0, // decisões acertadas de primeira
    total: 2 + cena.perguntas.length + cena.construir.length,
    errou: {}, // palavra -> true se errou
  };
  mmj3.e4.qs.forEach((x) => (x.banco = mmj3Pecas(x.inter)));
}

function mmj3Reiniciar() {
  mmj3NovaPartida();
  renderCIMissingMeaning();
}

function mmj3Atualizar() {
  renderCIMissingMeaning();
}

// ── Etapas 1 e 2: marcar o que aparece na imagem ──────────────────

function mmj3EtapaMarcar() {
  return mmj3.etapa === 1 ? mmj3.e1 : mmj3.e2;
}

function mmj3Marcar(id) {
  if (!mmj3 || mmj3.fim) return;
  const e = mmj3EtapaMarcar();
  if (e.ok || e.travado.indexOf(id) >= 0) return;
  mmj3.aviso = '';
  const i = e.sel.indexOf(id);
  if (i >= 0) e.sel.splice(i, 1);
  else e.sel.push(id);
  mmj3Atualizar();
}

function mmj3ConferirMarcar() {
  const e = mmj3EtapaMarcar();
  if (!mmj3 || e.ok || !e.sel.length) return;
  e.tent++;
  const erradas = e.sel.filter((id) => e.certos.indexOf(id) < 0);
  const certas = e.sel.filter((id) => e.certos.indexOf(id) >= 0);
  certas.forEach((id) => {
    if (e.travado.indexOf(id) < 0) e.travado.push(id);
  });
  e.sel = e.sel.filter((id) => e.certos.indexOf(id) >= 0 && e.travado.indexOf(id) < 0);
  const faltam = e.certos.filter((id) => e.travado.indexOf(id) < 0).length;
  const tipo = mmj3.etapa === 1 ? 'pessoa' : 'item';
  if (!erradas.length && !faltam) {
    e.ok = true;
    if (!e.errou) mmj3.primeira++;
    mmj3.aviso = '';
  } else {
    if (!e.errou) {
      e.errou = true;
    }
    erradas.forEach((id) => (mmj3.errou[id] = true));
    const partes = [];
    if (erradas.length) {
      partes.push(
        `${erradas.map((id) => mmjCap(id)).join(', ')} ${erradas.length > 1 ? 'não aparecem' : 'não aparece'} nesta cena. ${erradas.length > 1 ? 'Saíram' : 'Saiu'} da seleção.`
      );
    }
    if (faltam) {
      partes.push(
        tipo === 'pessoa'
          ? `As marcadas estão certas, mas ainda ${faltam > 1 ? 'faltam ' + faltam + ' pessoas' : 'falta 1 pessoa'}. Olhe de novo a imagem.`
          : `As marcadas estão certas, mas ainda ${faltam > 1 ? 'faltam ' + faltam + ' elementos' : 'falta 1 elemento'}. Procure sobre a mesa e nas mãos de cada um.`
      );
    }
    mmj3.aviso = partes.join(' ');
  }
  mmj3Atualizar();
}

// ── Etapa 3: lição dos verbos e perguntas ─────────────────────────

function mmj3LicaoOk() {
  mmj3.e3.licao = true;
  mmj3.aviso = '';
  mmj3Atualizar();
}

function mmj3Responder(i) {
  const e = mmj3.e3;
  const x = e.qs[e.idx];
  if (x.resolvido) return;
  const id = x.opts[i];
  if (x.erradas.indexOf(id) >= 0) return;
  x.tent++;
  if (id === x.q.resp) {
    x.resolvido = true;
    if (x.tent === 1) mmj3.primeira++;
    mmj3.aviso = '';
  } else {
    x.erradas.push(id);
    mmj3.errou[x.q.resp] = true;
    const v = x.q.tipo === 'verbo' ? MMJ_F3_IDX_VERBOS[id] : null;
    mmj3.aviso = v
      ? `Não é "${id}" (${v.pt}). Olhe de novo o gesto de cada pessoa na imagem.`
      : 'Não é essa. Olhe de novo a imagem: o que cada pessoa tem na mão e para onde a seta aponta?';
  }
  mmj3Atualizar();
}

function mmj3ProximaPergunta() {
  const e = mmj3.e3;
  mmj3.aviso = '';
  if (e.idx + 1 >= e.qs.length) mmj3.etapa = 4;
  else e.idx++;
  mmj3Atualizar();
}

// ── Etapa 4: construir a frase ────────────────────────────────────

function mmj3X4() {
  return mmj3.e4.qs[mmj3.e4.idx];
}

function mmj3Peca(pos) {
  const x = mmj3X4();
  if (x.resolvido || x.mont.indexOf(pos) >= 0) return;
  mmj3.aviso = '';
  x.erroTent = false;
  x.mont.push(pos);
  mmj3Atualizar();
}

function mmj3TirarPeca(k) {
  const x = mmj3X4();
  if (x.resolvido) return;
  mmj3.aviso = '';
  x.erroTent = false;
  x.mont.splice(k, 1);
  mmj3Atualizar();
}

function mmj3Limpar() {
  const x = mmj3X4();
  if (x.resolvido) return;
  mmj3.aviso = '';
  x.erroTent = false;
  x.mont = [];
  mmj3Atualizar();
}

// Explica o erro de forma específica (verbo sem -s, verbo errado, ordem).
function mmj3DicaFrase(inter, tokens) {
  const base = mmj3Tokens(inter.en);
  const verbo = MMJ_F3_IDX_VERBOS[inter.v];
  const s3 = verbo.s3.toLowerCase();
  const t = tokens.map((w) => w.toLowerCase());
  if (t.length < 3) return 'A frase ainda está curta. Ela precisa de quem faz, da ação e do resto da cena.';
  if (t[0] !== base[0].toLowerCase()) return 'Comece por QUEM FAZ a ação (o sujeito). Na imagem, quem está agindo?';
  if (t.indexOf(s3) < 0 && t.indexOf(verbo.en) >= 0) {
    return `O verbo está certo, mas falta o -s: com ele/ela, o verbo ganha -s no presente. É "${verbo.s3}", não "${verbo.en}".`;
  }
  if (t.indexOf(s3) < 0) return `O verbo desta cena é "${verbo.s3}" (${verbo.pt}).`;
  if (t.length !== base.length && !(inter.alt || []).some((a) => mmj3Tokens(a).length === t.length)) {
    return 'Faltam ou sobram peças. Lembre: há peças a mais de propósito, e nem todas entram.';
  }
  return 'As palavras estão quase todas certas, mas a ordem não: pense em sujeito + verbo + complemento.';
}

function mmj3Conferir() {
  const x = mmj3X4();
  if (x.resolvido || !x.mont.length) return;
  x.tent++;
  const tokens = x.mont.map((p) => x.banco[p]);
  const norm = tokens.join(' ').toLowerCase();
  const formas = [x.inter.en].concat(x.inter.alt || []).map((f) => mmj3Tokens(f).join(' ').toLowerCase());
  if (formas.indexOf(norm) >= 0) {
    x.resolvido = true;
    if (x.tent === 1) mmj3.primeira++;
    mmj3.aviso = '';
  } else {
    x.erroTent = true;
    mmj3.errou[x.inter.v] = true;
    mmj3.aviso = mmj3DicaFrase(x.inter, tokens);
  }
  mmj3Atualizar();
}

function mmj3ProximaFrase() {
  const e = mmj3.e4;
  mmj3.aviso = '';
  if (e.idx + 1 >= e.qs.length) mmj3Concluir();
  else e.idx++;
  mmj3Atualizar();
}

function mmj3Avancar() {
  mmj3.aviso = '';
  if (mmj3.etapa < 3) mmj3.etapa++;
  mmj3Atualizar();
}

function mmj3Concluir() {
  mmj3.fim = true;
  const d = mmj3Ler();
  d.partidas = (d.partidas || 0) + 1;
  d.melhor = Math.max(d.melhor || 0, mmj3.primeira);
  d.ultima = mmj3.cena.id;
  d.cenas = d.cenas || {};
  const s = d.cenas[mmj3.cena.id] || { vistas: 0, melhor: 0 };
  s.vistas++;
  s.melhor = Math.max(s.melhor, mmj3.primeira);
  d.cenas[mmj3.cena.id] = s;
  mmj3Gravar(d);
}

// ── Desenho da tela ───────────────────────────────────────────────

// Desenhar a cena com emojis (modo antigo). Desligado: a tela mostra o aviso da imagem a buscar.
const MMJ3_DESENHAR_EMOJIS = false;

// Sem imagem: mostra um AVISO com o que buscar (ID, arquivo, formato e descrição). Se o arquivo
// existir, a <img> cobre o aviso; se não existir, ela se remove (onerror) e o aviso continua.
function mmj3HtmlCena(cena) {
  if (!MMJ3_DESENHAR_EMOJIS) {
    const src = cena.imagem || cena.arquivo;
    return `<div class="mmj3-cena mmj3-aviso fundo-${cena.fundo}" role="img" aria-label="Imagem a inserir: ${cena.titulo}">
      <div class="mmj3-aviso-miolo">
        <span class="mmj3-aviso-tag">Imagem a inserir</span>
        <div class="mmj3-aviso-id">${cena.id} · ${cena.titulo}</div>
        <div class="mmj3-aviso-desc">${cena.descricao}</div>
        <div class="mmj3-aviso-meta"><b>Arquivo:</b> <code>${cena.arquivo}</code> · 16:9 · ilustração 2D educativa · sem nenhum texto dentro da imagem</div>
      </div>
      <img class="mmj3-img mmj3-img-real" src="${src}" alt="Ilustração: ${cena.titulo}" onerror="this.remove()">
    </div>`;
  }
  const pecas = cena.desenho
    .map((p) => {
      if (p.t) {
        return `<span class="mmj3-${p.t}" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%"></span>`;
      }
      return `<span class="mmj3-peca${p.a ? ' anim-' + p.a : ''}" data-sem-icone style="left:${p.x}%;top:${p.y}%;--s:${p.s}">${p.e}</span>`;
    })
    .join('');
  return `<div class="mmj3-cena fundo-${cena.fundo}" role="img" aria-label="Cena ilustrada: ${cena.titulo}"><span class="mmj3-local">${cena.local}</span>${pecas}</div>`;
}

function mmj3HtmlEtapas() {
  return `<div class="mmj3-etapas" aria-label="Etapas">${MMJ3_ETAPAS.map((n, i) => {
    const k = i + 1;
    const cls = mmj3.fim || k < mmj3.etapa ? 'feita' : k === mmj3.etapa ? 'atual' : '';
    return `<div class="mmj3-etapa ${cls}"><b data-sem-icone>${mmj3.fim || k < mmj3.etapa ? '✓' : k}</b><span>${n}</span></div>`;
  }).join('')}</div>`;
}

function mmj3HtmlChip(id, cls, onclick, disabled) {
  const p = mmj3Palavra(id);
  return `<button type="button" class="mmj-palavra mmj3-chip ${cls}" ${disabled ? 'disabled' : ''} onclick="${onclick}">
    ${p.emoji ? `<span class="mmj3-chip-emoji" data-sem-icone>${p.emoji}</span>` : ''}<span>${id}</span></button>`;
}

function mmj3TelaMarcar() {
  const e = mmj3EtapaMarcar();
  const pessoas = mmj3.etapa === 1;
  const chips = e.opts
    .map((id) => {
      const trav = e.travado.indexOf(id) >= 0;
      const sel = e.sel.indexOf(id) >= 0;
      return mmj3HtmlChip(id, trav ? 'certo' : sel ? 'sel' : '', `mmj3Marcar('${id}')`, e.ok || trav);
    })
    .join('');
  const titulo = pessoas ? 'Quem aparece na imagem?' : 'Que objetos, alimentos e bebidas aparecem na imagem?';
  const instr = pessoas
    ? 'Toque nas palavras das pessoas que você vê na cena. Há palavras que não correspondem a ninguém.'
    : 'Toque em tudo o que aparece: objetos das Fases 1 e 2 e alimentos e bebidas. Nem todas as palavras estão na cena.';
  const aprendeu = e.ok
    ? `<div class="mmj-aprendeu"><div class="mmj-aprendeu-titulo">${pessoas ? 'Participantes encontrados!' : 'Elementos encontrados!'}</div>
        <div class="mmj-aprendeu-grade">${e.certos
          .map((id) => {
            const p = mmj3Palavra(id);
            return `<div class="mmj-aprendeu-card"><span class="mmj-aprendeu-emoji" data-sem-icone>${p.emoji}</span><span class="mmj-aprendeu-en">${mmjCap(id)}</span><span class="mmj-aprendeu-pt">${mmjCap(p.pt)}</span></div>`;
          })
          .join('')}</div></div>`
    : '';
  const botao = e.ok
    ? `<button type="button" class="mmj-btn prim" onclick="mmj3Avancar()">${pessoas ? 'Etapa 2: elementos' : 'Etapa 3: interações'}</button>`
    : `<button type="button" class="mmj-btn prim" onclick="mmj3ConferirMarcar()" ${e.sel.length ? '' : 'disabled'}>Conferir</button>`;
  return `
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">${mmj3.etapa}</span> Etapa ${mmj3.etapa} · ${pessoas ? 'Identifique os participantes' : 'Identifique os elementos'}</div>
      <div class="mmj-instrucao">${titulo} ${instr}</div>
      ${e.ok ? '' : `<div class="mmj-grade-pal mmj-banco">${chips}</div>`}
    </div>
    ${aprendeu}
    <div class="mmj-status" aria-live="polite">${mmj3.aviso ? `<div class="mmj-aviso">${mmj3.aviso}</div>` : ''}</div>
    <div class="mmj-barra"><div class="mmj-contagem"><strong>${e.travado.length}</strong> de ${e.certos.length} encontrados</div>
      <div class="mmj-botoes">${botao}</div></div>`;
}

function mmj3HtmlParte(par) {
  return `<span class="mmj3-p ${par[1]}">${par[0]}</span>`;
}

function mmj3TelaLicao() {
  const cena = mmj3.cena;
  const cards = cena.verbos
    .map((id) => {
      const v = MMJ_F3_IDX_VERBOS[id];
      const usos = v.usos
        .map(
          (u) => `<div class="mmj3-uso"><div class="mmj3-uso-regra">${u.regra}</div>
            <div class="mmj3-uso-frase">${u.partes.map(mmj3HtmlParte).join(' ')}</div>
            <div class="mmj3-uso-pt">${u.pt}</div></div>`
        )
        .join('');
      return `<div class="mmj3-verbo">
        <div class="mmj3-verbo-topo"><span class="mmj3-verbo-emoji" data-sem-icone>${v.emoji}</span>
          <div><div class="mmj3-verbo-en">${v.en} <small>· ele/ela ${v.s3}</small></div><div class="mmj3-verbo-pt">${v.pt}</div></div></div>
        <p class="mmj3-verbo-dica">${v.dica}</p>${usos}</div>`;
    })
    .join('');
  return `
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">3</span> Etapa 3 · Descubra as interações</div>
      <div class="mmj-instrucao">Antes das perguntas, conheça as <strong>ações</strong> desta cena. Cada cor mostra o papel da palavra na frase.</div>
      <div class="mmj3-legenda">${Object.keys(MMJ3_PAPEL).map((k) => `<span class="mmj3-p ${k}">${MMJ3_PAPEL[k]}</span>`).join('')}</div>
      <div class="mmj3-verbos">${cards}</div>
      <div class="mmj-instrucao">Em inglês, com ele ou ela, o verbo ganha <strong>-s</strong> (<em>gives</em>, <em>holds</em>). Depois do verbo, o <em>give to</em> só aparece quando a COISA vem antes da pessoa.</div>
    </div>
    <div class="mmj-barra"><div class="mmj-contagem">Olhe a cena enquanto lê</div>
      <div class="mmj-botoes"><button type="button" class="mmj-btn prim" onclick="mmj3LicaoOk()">Entendi, ir às perguntas</button></div></div>`;
}

function mmj3TelaPerguntas() {
  const e = mmj3.e3;
  const x = e.qs[e.idx];
  const total = e.qs.length;
  const opts = x.opts
    .map((id, i) => {
      const errada = x.erradas.indexOf(id) >= 0;
      const certa = x.resolvido && id === x.q.resp;
      return mmj3HtmlChip(id, certa ? 'certo' : errada ? 'errado' : '', `mmj3Responder(${i})`, x.resolvido || errada);
    })
    .join('');
  const feedback = x.resolvido ? `<div class="mmj3-exp"><b>Isso mesmo.</b> ${x.q.exp}</div>` : '';
  const botao = x.resolvido
    ? `<button type="button" class="mmj-btn prim" onclick="mmj3ProximaPergunta()">${e.idx + 1 >= total ? 'Etapa 4: construa' : 'Próxima pergunta'}</button>`
    : '';
  const dica = x.q.tipo === 'verbo' ? 'Escolha o verbo em inglês.' : x.q.tipo === 'pessoa' ? 'Escolha a pessoa, em inglês.' : 'Escolha o elemento, em inglês.';
  return `
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">3</span> Etapa 3 · Pergunta ${e.idx + 1} de ${total}</div>
      <p class="mmj-frase mmj3-pergunta">${x.q.pt}</p>
      <div class="mmj-instrucao">${dica}</div>
      <div class="mmj-grade-pal mmj-banco">${opts}</div>
      ${feedback}
    </div>
    <div class="mmj-status" aria-live="polite">${mmj3.aviso && !x.resolvido ? `<div class="mmj-aviso">${mmj3.aviso}</div>` : ''}</div>
    <div class="mmj-barra"><div class="mmj-contagem"><strong>${e.idx + (x.resolvido ? 1 : 0)}</strong> de ${total} perguntas</div>
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="mmj3Reiniciar()">Reiniciar</button>${botao}</div></div>`;
}

function mmj3TelaConstruir() {
  const e = mmj3.e4;
  const x = e.qs[e.idx];
  const total = e.qs.length;
  const area = x.mont.length
    ? x.mont.map((p, k) => `<button type="button" class="mmj-palavra mmj3-montada ${x.resolvido ? 'certo' : x.erroTent ? 'errado' : ''}" ${x.resolvido ? 'disabled' : ''} onclick="mmj3TirarPeca(${k})"><span>${x.banco[p]}</span></button>`).join('')
    : '<span class="mmj3-vazio">Toque nas peças abaixo para montar a frase</span>';
  const banco = x.banco
    .map((w, p) => `<button type="button" class="mmj-palavra${x.mont.indexOf(p) >= 0 ? ' usada' : ''}" ${x.mont.indexOf(p) >= 0 || x.resolvido ? 'disabled' : ''} onclick="mmj3Peca(${p})"><span>${w}</span></button>`)
    .join('');
  const sucesso = x.resolvido
    ? `<div class="mmj3-exp"><b>Frase construída!</b> <span class="mmj3-ingles">${mmj3Tokens(x.inter.en).join(' ')}.</span><br>${x.inter.pt}${
        x.inter.alt && x.inter.alt.length ? `<br><small>Também está certo: ${x.inter.alt.join(' ')}</small>` : ''
      }</div>`
    : '';
  const botoes = x.resolvido
    ? `<button type="button" class="mmj-btn prim" onclick="mmj3ProximaFrase()">${e.idx + 1 >= total ? 'Ver resultado' : 'Próxima frase'}</button>`
    : `<button type="button" class="mmj-btn" onclick="mmj3Limpar()" ${x.mont.length ? '' : 'disabled'}>Limpar</button>
       <button type="button" class="mmj-btn prim" onclick="mmj3Conferir()" ${x.mont.length ? '' : 'disabled'}>Conferir frase</button>`;
  return `
    <div class="mmj-bloco">
      <div class="mmj-rotulo"><span class="mmj-letra">4</span> Etapa 4 · Frase ${e.idx + 1} de ${total}</div>
      <p class="mmj-frase mmj3-pergunta">Monte em inglês: <em>“${x.inter.pt}”</em></p>
      <div class="mmj-instrucao">Ordem: <span class="mmj3-p s">quem faz</span> + <span class="mmj3-p v">ação</span> + o resto. Há peças a mais, nem todas entram.</div>
      <div class="mmj3-area ${x.resolvido ? 'ok' : x.erroTent ? 'erro' : ''}">${area}</div>
      ${x.resolvido ? '' : `<div class="mmj-grade-pal mmj-banco">${banco}</div>`}
      ${sucesso}
    </div>
    <div class="mmj-status" aria-live="polite">${mmj3.aviso && !x.resolvido ? `<div class="mmj-aviso">${mmj3.aviso}</div>` : ''}</div>
    <div class="mmj-barra"><div class="mmj-contagem"><strong>${e.idx + (x.resolvido ? 1 : 0)}</strong> de ${total} frases</div>
      <div class="mmj-botoes">${botoes}</div></div>`;
}

function mmj3TelaPartida() {
  let corpo;
  if (mmj3.etapa <= 2) corpo = mmj3TelaMarcar();
  else if (mmj3.etapa === 3) corpo = mmj3.e3.licao ? mmj3TelaPerguntas() : mmj3TelaLicao();
  else corpo = mmj3TelaConstruir();
  return `
    ${mmjCabecalho(MMJ_FASES[2])}
    <div class="mmj3-titulo"><span>${mmj3.cena.titulo}</span><em>Nível ${mmj3.cena.nivel}</em></div>
    ${mmj3HtmlCena(mmj3.cena)}
    ${mmj3HtmlEtapas()}
    ${corpo}`;
}

function mmj3TelaResultado() {
  const salvo = mmj3Ler();
  const { primeira, total, cena } = mmj3;
  const msg =
    primeira === total
      ? 'Cena entendida de primeira. Excelente.'
      : primeira >= Math.ceil(total * 0.6)
      ? 'Muito bom. Algumas palavras ainda pedem revisão.'
      : primeira >= 3
      ? 'Bom começo. Rejogue para fixar o que ficou para trás.'
      : 'Descrever situações leva tempo, e está tudo bem. Rejogue: a lição dos verbos ajuda.';
  const frases = Object.keys(cena.interacoes)
    .map((k) => {
      const i = cena.interacoes[k];
      return `<div class="mmj3-res-frase"><span class="mmj3-ingles">${i.en}</span><span>${i.pt}</span></div>`;
    })
    .join('');
  const verbos = cena.verbos
    .map((id) => {
      const v = MMJ_F3_IDX_VERBOS[id];
      return `<div class="mmj-res-linha ${mmj3.errou[id] ? 'rev' : ''}"><span class="mmj-res-emoji" data-sem-icone>${v.emoji}</span><span class="mmj-res-en">${v.en} / ${v.s3}</span><span class="mmj-res-pt">${v.pt}</span><span class="mmj-res-tag">${mmj3.errou[id] ? 'revisar' : '✓'}</span></div>`;
    })
    .join('');
  const confete =
    primeira >= Math.ceil(total * 0.6)
      ? `<div class="mmj-confete" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<span style="left:${(i * 7 + 3) % 100}%;animation-delay:${(i % 5) * 0.15}s" data-sem-icone>${['🎉', '✨', '⭐', '🍎'][i % 4]}</span>`).join('')}</div>`
      : '';
  return `
    ${mmjCabecalho(MMJ_FASES[2])}
    <div class="mmj-res">
      ${confete}
      <div class="mmj-res-trofeu" data-sem-icone>${primeira === total ? '🏆' : primeira >= 4 ? '🎯' : '💪'}</div>
      <div class="mmj-res-kicker">${cena.titulo}</div>
      <div class="mmj-res-nota"><strong>${primeira}</strong> de ${total} decisões de primeira</div>
      <div class="mmj-res-msg">${msg}</div>
      <div class="mmj-res-meta">melhor resultado: ${Math.max(salvo.melhor || 0, primeira)}/${total} · partidas jogadas: ${salvo.partidas || 1}</div>
      <div class="mmj-res-lista">${verbos}</div>
      <div class="mmj-res-lista mmj3-res-frases">${frases}</div>
      <div class="mmj-botoes">
        <button type="button" class="mmj-btn" onclick="setCIGameTab(null)">← Jogos</button>
        <button type="button" class="mmj-btn" onclick="mmj3Reiniciar()">Jogar outra cena</button>
        <button type="button" class="mmj-btn prim" onclick="mmjAvancarFase(4)">Avançar para a Fase 04 →</button>
      </div>
    </div>`;
}

// Corpo da Fase 3 (as abas de fase ficam em renderCIMissingMeaning).
function mmj3Corpo() {
  if (!mmj3) mmj3NovaPartida();
  return mmj3.fim ? mmj3TelaResultado() : mmj3TelaPartida();
}
