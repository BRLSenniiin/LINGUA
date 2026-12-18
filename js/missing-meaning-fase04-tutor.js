// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — FASE 04 — TUTOR DE FRASES
// Depende de: dados/missing-meaning-fase04-tutor-dados.js (glossário), dados/missing-meaning-ferramentas-dados.js
//             (ferramentas de frase) e js/missing-meaning-fase04.js (Oficina de frases).
//
// O QUE FAZ: depois de cada "Conferir" na Oficina de frases (Construção e Expressão), mostra o painel
// "Entenda a sua frase", UMA FRASE POR VEZ, com:
//   • palavra por palavra: o que cada palavra é (verbo, adjetivo, preposição...) e o que significa;
//   • como a frase está montada: quem/o quê, a ação ou estado, e o resto;
//   • o que já está bom e o que ajustar, explicado com a regra;
//   • a SUA frase ajustada (só com o que dá para ter certeza);
//   • as ferramentas de frase que você usou e outras para tentar agora.
//
// COMO PENSA: por REGRAS e glossário, sem inteligência artificial. Ele só afirma o que consegue verificar.
// Palavra desconhecida vira "não conheço esta palavra" (nunca "erro"). Se a frase é válida mas diferente
// do esperado, ele não a marca como errada.
//
// COMO SE ENCAIXA: este arquivo apenas ACRESCENTA; não altera as regras antigas de aceitação.
//   mmj4TutorHtml(d, 'c' | 'e') é chamado pelas telas mmj4CTela (Construção) e mmj4ETela (Expressão).
// ═══════════════════════════════════════════════════════════════════

// ── Glossário em memória ──────────────────────────────────────────

const MMJ4T_ROTULOS = { art: 'artigo', det: 'determinante', pron: 'pronome', be: 'verbo BE', aux: 'auxiliar', verbo: 'verbo', subst: 'substantivo', adj: 'adjetivo', adv: 'advérbio', prep: 'preposição', conj: 'conector', neg: 'negação', quant: 'quantidade' };
const MMJ4T_G = {};
(function montarGlossario() {
  MMJ4T_GLOSSARIO.split('\n').forEach((l) => {
    const p = l.split('|');
    if (p.length < 3) return;
    const en = p[0].trim().toLowerCase();
    if (!en || MMJ4T_G[en]) return; // a primeira linha vale
    MMJ4T_G[en] = { en, pt: p[1].trim(), papeis: p[2].trim().split('/') };
  });
  // Substantivos das fases anteriores (objetos, alimentos, pessoas) entram sozinhos
  if (typeof MMJ_F4_PAL !== 'undefined') {
    Object.keys(MMJ_F4_PAL).forEach((en) => {
      const k = en.toLowerCase();
      if (en.indexOf(' ') < 0 && !MMJ4T_G[k]) MMJ4T_G[k] = { en: k, pt: MMJ_F4_PAL[en].pt, papeis: ['subst'] };
    });
  }
  // Palavras do vocabulário literário
  if (typeof MMJ_F4_LITERARIO !== 'undefined') {
    MMJ_F4_LITERARIO.forEach((x) => {
      const k = x.en.toLowerCase();
      if (k.indexOf(' ') < 0 && !MMJ4T_G[k]) MMJ4T_G[k] = { en: k, pt: x.pt, papeis: [/adjetivo/.test(x.classe) ? 'adj' : /preposição/.test(x.classe) ? 'prep' : 'subst'] };
    });
  }
  // As palavras do glossário passam a ser "conhecidas" pelo avaliador antigo (não viram "palavra do banco desconhecida")
  if (typeof MMJ4_LEX !== 'undefined') {
    Object.keys(MMJ4T_G).forEach((w) => (MMJ4_LEX[w] = 1));
    ['through', 'nobody', 'someone', 'something', 'almost', 'nearly', 'same', 'different', 'similar', 'while', 'when', 'because', 'between', 'inside', 'outside', 'without', 'always', 'never', 'sometimes', 'suddenly', 'who', 'that', 'than', 'know', 'where', 'what', 'near', 'far', 'next', 'front', 'looks', 'seems', 'like', 'there', 'one', 'no', 'darker', 'across', 'after', 'before', 'so', 'but', 'or', 'because'].forEach((w) => (MMJ4_LEX[w] = 1));
  }
})();

// Procura a palavra no glossário, entendendo plural, -s do verbo, -ed e -ing.
// Devolve { pt, papeis, nota, lema, forma } ou null.
function mmj4tBuscar(l) {
  if (MMJ4T_G[l]) return { pt: MMJ4T_G[l].pt, papeis: MMJ4T_G[l].papeis, nota: '', lema: l, forma: 'base' };
  const tenta = (lema, forma, nota) => {
    const g = MMJ4T_G[lema];
    return g ? { pt: g.pt, papeis: g.papeis, nota, lema, forma } : null;
  };
  const ehVerbo = (g) => g && g.papeis.indexOf('verbo') >= 0;
  const ehNome = (g) => g && g.papeis.indexOf('subst') >= 0;
  let r = null;
  if (/ies$/.test(l)) {
    const g = MMJ4T_G[l.slice(0, -3) + 'y'];
    if (g) r = tenta(l.slice(0, -3) + 'y', ehVerbo(g) ? 'terceira' : 'plural', ehVerbo(g) ? 'forma com -s (ele, ela, it) de ' + g.en : 'plural de ' + g.en);
  }
  if (!r && /es$/.test(l)) {
    const g = MMJ4T_G[l.slice(0, -2)];
    if (g) r = tenta(l.slice(0, -2), ehNome(g) ? 'plural' : 'terceira', ehNome(g) ? 'plural de ' + g.en : 'forma com -s (ele, ela, it) de ' + g.en);
  }
  if (!r && /s$/.test(l)) {
    const g = MMJ4T_G[l.slice(0, -1)];
    if (g) r = tenta(l.slice(0, -1), ehVerbo(g) && !ehNome(g) ? 'terceira' : ehNome(g) ? 'plural' : 'terceira', ehVerbo(g) && !ehNome(g) ? 'forma com -s (ele, ela, it) de ' + g.en : ehNome(g) ? 'plural de ' + g.en : 'forma com -s de ' + g.en);
  }
  if (!r && /ed$/.test(l)) {
    const g = MMJ4T_G[l.slice(0, -2)] || MMJ4T_G[l.slice(0, -1)];
    if (g && ehVerbo(g)) r = tenta(g.en, 'passado', 'passado de ' + g.en);
  }
  if (!r && /ing$/.test(l)) {
    const g = MMJ4T_G[l.slice(0, -3)] || MMJ4T_G[l.slice(0, -3) + 'e'];
    if (g && ehVerbo(g)) r = tenta(g.en, 'gerundio', 'forma -ing de ' + g.en + ' (ação em andamento)');
  }
  if (!r && /ly$/.test(l)) {
    const g = MMJ4T_G[l.slice(0, -2)];
    if (g && g.papeis.indexOf('adj') >= 0) r = { pt: g.pt + ' (+ -ly: de modo...)', papeis: ['adv'], nota: 'advérbio formado de ' + g.en, lema: l, forma: 'adverbio' };
  }
  return r;
}

// ── Utilidades ────────────────────────────────────────────────────

function mmj4tEsc(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}
function mmj4tPapel(t) {
  return t.g ? t.g.papeis[0] : null;
}
function mmj4tTem(t, p) {
  return !!(t.g && t.g.papeis.indexOf(p) >= 0);
}
function mmj4tTerceira(v) {
  if (/(s|sh|ch|x|z|o)$/.test(v)) return v + 'es';
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies';
  return v + 's';
}
// som de vogal para a/an (heurística simples e honesta)
function mmj4tVogal(p) {
  if (/^(hour|honest|heir)/.test(p)) return true;
  if (/^(uni|use|usu|eur|one|once|ubiq)/.test(p)) return false;
  return /^[aeiou]/.test(p);
}
function mmj4tSubstituir(txt, re, novo) {
  return txt.replace(re, novo);
}

// ── Análise de UMA frase ──────────────────────────────────────────

function mmj4tTokens(s) {
  const bruto = s.match(/[A-Za-z']+/g) || [];
  const toks = [];
  for (let i = 0; i < bruto.length; i++) {
    const l = bruto[i].toLowerCase();
    if (l === 'no' && (bruto[i + 1] || '').toLowerCase() === 'one') {
      toks.push({ w: bruto[i] + ' ' + bruto[i + 1], l: 'no one' });
      i++;
    } else toks.push({ w: bruto[i], l });
  }
  toks.forEach((t) => {
    t.g = mmj4tBuscar(t.l);
  });
  return toks;
}

// o token faz papel de verbo naquela posição?
function mmj4tEhVerbo(toks, i) {
  const t = toks[i];
  if (!t.g) return false;
  const prev = i > 0 ? toks[i - 1] : null;
  const pp = prev ? mmj4tPapel(prev) : null;
  if (mmj4tTem(t, 'be') || mmj4tTem(t, 'aux')) return true;
  if (!mmj4tTem(t, 'verbo')) return false;
  if (t.g.papeis[0] === 'verbo') return !(prev && ['art', 'det', 'adj', 'prep', 'quant'].indexOf(pp) >= 0);
  return !!(prev && ['pron', 'subst', 'adv', 'aux', 'be'].indexOf(pp) >= 0 && !(pp === 'be'));
}

const MMJ4T_ADJ_SO_PREDICATIVO = ['open', 'closed', 'ready', 'alone', 'awake', 'asleep', 'afraid', 'alive', 'same', 'different'];

function mmj4tAnalisar(sentenca) {
  const orig = sentenca.trim();
  const toks = mmj4tTokens(orig);
  const r = { orig, toks, sujeito: '', verbo: '', resto: '', prefixo: '', temVerbo: false, bons: [], ajustes: [], avisos: [], ferr: [], desc: [], corrigida: orig, mudou: false };
  if (!toks.length) return r;
  toks.forEach((t) => {
    if (!t.g) r.desc.push(t.w);
  });

  // — Ferramentas usadas
  const baixo = ' ' + orig.toLowerCase().replace(/[.!?]/g, ' ').replace(/\s+/g, ' ') + ' ';
  MMJ_F4_FERRAMENTAS.forEach((g) =>
    g.itens.forEach((f) => {
      if (f.re.test(baixo.trim())) r.ferr.push(f.id);
    })
  );

  // — Estrutura: acha o primeiro verbo
  let vi = -1;
  for (let i = 0; i < toks.length; i++) {
    if (mmj4tEhVerbo(toks, i)) {
      vi = i;
      break;
    }
  }
  // Frase que abre com when/while/because... e vírgula: o que vem depois da vírgula é a parte principal
  let ini = 0;
  const abre = ['when', 'while', 'because', 'if', 'after', 'before'].indexOf(toks[0].l) >= 0;
  const virg = orig.indexOf(',');
  if (abre && virg > 0) {
    const antes = mmj4tTokens(orig.slice(0, virg));
    const resto = mmj4tTokens(orig.slice(virg + 1));
    if (resto.length) {
      r.prefixo = antes.map((t) => t.w).join(' ');
      ini = antes.length;
      vi = -1;
      for (let i = ini; i < toks.length; i++) {
        if (mmj4tEhVerbo(toks, i)) {
          vi = i;
          break;
        }
      }
    }
  } else if (virg > 0) {
    // "Last night, I heard..." → o começo é um abridor de tempo
    const antes = orig.slice(0, virg).toLowerCase().replace(/[.!?]/g, '').trim();
    if (MMJ4T_ABRIDORES.indexOf(antes) >= 0) {
      r.prefixo = orig.slice(0, virg).trim();
      ini = mmj4tTokens(orig.slice(0, virg)).length;
      vi = -1;
      for (let i = ini; i < toks.length; i++) {
        if (mmj4tEhVerbo(toks, i)) {
          vi = i;
          break;
        }
      }
    }
  }
  if (vi >= 0) {
    r.temVerbo = true;
    r.sujeito = toks.slice(ini, vi).map((t) => t.w).join(' ');
    r.verbo = toks[vi].w;
    r.resto = toks.slice(vi + 1).map((t) => t.w).join(' ');
    r.vt = toks[vi];
  }

  // — Maiúscula, "I" e ponto final
  let s = orig;
  const primeira = orig.replace(/^[^A-Za-z]+/, '');
  if (primeira && primeira.charAt(0) !== primeira.charAt(0).toUpperCase()) {
    r.ajustes.push({ tipo: 'forma', msg: 'A frase começa com letra maiúscula: <i>' + mmj4tEsc(primeira.charAt(0).toUpperCase() + primeira.slice(1, 12)) + '...</i>' });
    s = s.replace(/[A-Za-z]/, (c) => c.toUpperCase());
  }
  if (toks.some((t) => t.w === 'i')) {
    r.ajustes.push({ tipo: 'forma', msg: 'O pronome <b>I</b> (eu) é sempre maiúsculo, em qualquer lugar da frase.' });
    s = s.replace(/(^|[^A-Za-z'])i(?![A-Za-z'])/g, '$1I');
  }
  const semPonto = !/[.!?]\s*$/.test(orig);
  if (semPonto) {
    r.avisos.push('Termine a frase com ponto final (.), ou ! ou ?.');
    s = s.replace(/\s+$/, '') + '.';
  }

  // — a / an
  const l1 = toks;
  for (let i = 0; i + 1 < l1.length; i++) {
    const a = l1[i].l;
    const p = l1[i + 1].l;
    if (a === 'a' && mmj4tVogal(p)) {
      r.ajustes.push({ tipo: 'gramática', msg: 'Antes de som de vogal usa-se <b>an</b>: <i>an ' + mmj4tEsc(p) + '</i>, e não "a ' + mmj4tEsc(p) + '".' });
      s = mmj4tSubstituir(s, new RegExp('\\b([Aa]) (?=' + p + '\\b)', 'i'), (m, x) => (x === 'A' ? 'An ' : 'an '));
    } else if (a === 'an' && !mmj4tVogal(p)) {
      r.ajustes.push({ tipo: 'gramática', msg: 'Antes de som de consoante usa-se <b>a</b>: <i>a ' + mmj4tEsc(p) + '</i>, e não "an ' + mmj4tEsc(p) + '".' });
      s = mmj4tSubstituir(s, new RegExp('\\b([Aa])n (?=' + p + '\\b)', 'i'), (m, x) => (x === 'A' ? 'A ' : 'a '));
    }
  }

  // — adjetivo depois do substantivo
  for (let i = 1; i + 1 < toks.length; i++) {
    const n = toks[i];
    const a = toks[i + 1];
    const ant = toks[i - 1];
    if (mmj4tPapel(n) === 'subst' && !n.g.nota && mmj4tPapel(a) === 'adj' && ['art', 'det', 'adj'].indexOf(mmj4tPapel(ant)) >= 0 && MMJ4T_ADJ_SO_PREDICATIVO.indexOf(a.l) < 0 && !mmj4tTem(a, 'verbo')) {
      r.ajustes.push({ tipo: 'gramática', msg: 'Em inglês o adjetivo vem <b>antes</b> do substantivo: <i>' + a.l + ' ' + n.l + '</i> (e não "' + n.l + ' ' + a.l + '").' });
      s = s.replace(new RegExp('\\b' + n.w + ' ' + a.w + '\\b'), a.w + ' ' + n.w);
    }
  }

  // — concordância sujeito + verbo
  for (let i = 0; i + 1 < toks.length; i++) {
    const su = toks[i];
    const v = toks[i + 1];
    const sing3 = ['he', 'she', 'it'].indexOf(su.l) >= 0;
    const plural = ['i', 'you', 'we', 'they'].indexOf(su.l) >= 0;
    const nomeSing = mmj4tPapel(su) === 'subst' && su.g && su.g.forma === 'base' && i > 0 && ['art', 'det', 'adj'].indexOf(mmj4tPapel(toks[i - 1])) >= 0;
    const verboPuro = v.g && v.g.papeis[0] === 'verbo' && !mmj4tTem(v, 'subst');
    if ((sing3 || nomeSing) && verboPuro && v.g.forma === 'base' && v.l === v.g.lema && ['have', 'be'].indexOf(v.l) < 0 && !/(ed|s)$/.test(v.l) && MMJ4T_G[v.l] && !/^(heard|found|saw|went|came|ran|stood|slept|wrote|ate|drank|wore|took|thought|felt|said|told|gave|made|hid|got|left|fell|broke|knew|read)$/.test(v.l)) {
      const sujeitoTxt = sing3 ? su.l : 'the ' + su.l;
      r.ajustes.push({ tipo: 'gramática', msg: 'Com ' + (sing3 ? 'he/she/it' : 'uma coisa só (' + mmj4tEsc(su.l) + ')') + ' o verbo leva <b>-s</b>: <i>' + mmj4tEsc(sujeitoTxt) + ' ' + mmj4tTerceira(v.l) + '</i>.' });
      s = s.replace(new RegExp('\\b(' + su.w + ') ' + v.w + '\\b'), '$1 ' + mmj4tTerceira(v.l));
    } else if (plural && verboPuro && v.g.forma === 'terceira' && ['has'].indexOf(v.l) < 0) {
      r.ajustes.push({ tipo: 'gramática', msg: 'Com <b>' + su.l.replace(/^i$/, 'I') + '</b> o verbo fica sem -s: <i>' + su.l.replace(/^i$/, 'I') + ' ' + v.g.lema + '</i>.' });
      s = s.replace(new RegExp('\\b(' + su.w + ') ' + v.w + '\\b'), '$1 ' + v.g.lema);
    }
    // verbo BE
    if (su.l === 'i' && (v.l === 'is' || v.l === 'are')) {
      r.ajustes.push({ tipo: 'gramática', msg: 'Com <b>I</b> o verbo BE é <b>am</b>: <i>I am</i>.' });
      s = s.replace(new RegExp('\\b(' + su.w + ') ' + v.w + '\\b'), '$1 am');
    } else if (sing3 && v.l === 'are') {
      r.ajustes.push({ tipo: 'gramática', msg: 'Com he/she/it o verbo BE é <b>is</b>.' });
      s = s.replace(new RegExp('\\b(' + su.w + ') are\\b'), '$1 is');
    } else if ((su.l === 'they' || su.l === 'we' || su.l === 'you') && v.l === 'is') {
      r.ajustes.push({ tipo: 'gramática', msg: 'Com ' + su.l + ' o verbo BE é <b>are</b>.' });
      s = s.replace(new RegExp('\\b(' + su.w + ') is\\b'), '$1 are');
    } else if (mmj4tPapel(su) === 'subst' && su.g.forma === 'plural' && v.l === 'is') {
      r.ajustes.push({ tipo: 'gramática', msg: '<b>' + mmj4tEsc(su.l) + '</b> está no plural: use <b>are</b>.' });
      s = s.replace(new RegExp('\\b(' + su.w + ') is\\b'), '$1 are');
    } else if (nomeSing && v.l === 'are') {
      r.ajustes.push({ tipo: 'gramática', msg: 'Uma coisa só (' + mmj4tEsc(su.l) + ') pede <b>is</b>, não are.' });
      s = s.replace(new RegExp('\\b(' + su.w + ') are\\b'), '$1 is');
    }
  }

  // — passados irregulares escritos como regulares (heared, finded...) e "it have"
  const IRREG = { heared: 'heard', finded: 'found', goed: 'went', runned: 'ran', eated: 'ate', taked: 'took', writed: 'wrote', seed: 'saw', knowed: 'knew', maked: 'made', thinked: 'thought', comed: 'came', gived: 'gave', telled: 'told', feeled: 'felt', standed: 'stood', sleeped: 'slept', drinked: 'drank', weared: 'wore', hided: 'hid', getted: 'got', leaved: 'left' };
  toks.forEach((t) => {
    if (IRREG[t.l]) {
      r.ajustes.push({ tipo: 'gramática', msg: 'O passado de <b>' + IRREG[t.l].replace(/^(.*)$/, '$1') + '</b> é irregular: escreve-se <i>' + IRREG[t.l] + '</i>, e não "' + mmj4tEsc(t.w) + '".' });
      s = s.replace(new RegExp('\\b' + t.w + '\\b'), IRREG[t.l]);
    }
  });
  for (let i = 0; i + 1 < toks.length; i++) {
    if (['he', 'she', 'it'].indexOf(toks[i].l) >= 0 && toks[i + 1].l === 'have') {
      r.ajustes.push({ tipo: 'gramática', msg: 'Com he/she/it o verbo <b>have</b> vira <b>has</b>: <i>' + toks[i].l + ' has</i>.' });
      s = s.replace(new RegExp('\\b(' + toks[i].w + ') have\\b'), '$1 has');
    }
  }

  // — nobody / no one
  for (let i = 0; i + 1 < toks.length; i++) {
    const n = toks[i];
    if (n.l !== 'nobody' && n.l !== 'no one') continue;
    const v = toks[i + 1];
    if (['don\'t', 'doesn\'t', 'didn\'t'].indexOf(v.l) >= 0) {
      r.ajustes.push({ tipo: 'gramática', msg: '<b>' + n.l + '</b> já é negativo (ninguém): não use ' + mmj4tEsc(v.w) + ' junto. O certo é <i>' + n.l + ' knows</i>, com o verbo no afirmativo.' });
      const mn = new RegExp('\\b(' + n.w + ') (don\'t|doesn\'t) (\\w+)', 'i').exec(orig);
      if (mn && MMJ4T_G[mn[3].toLowerCase()] && MMJ4T_G[mn[3].toLowerCase()].papeis[0] === 'verbo') s = s.replace(new RegExp(mn[0], 'i'), (x) => x.charAt(0) + mn[1].slice(1) + ' ' + mmj4tTerceira(mn[3].toLowerCase()));
    } else if (v.g && v.g.papeis[0] === 'verbo' && v.g.forma === 'base' && ['have'].indexOf(v.l) < 0 && !/s$/.test(v.l) && !/^(heard|found|saw|went|came|ran|stood|slept|wrote|ate|drank|wore|took|thought|felt|said|told|gave|made|hid|got|left|fell|broke|knew|read)$/.test(v.l) && !/ed$/.test(v.l)) {
      r.ajustes.push({ tipo: 'gramática', msg: 'Depois de <b>' + n.l + '</b> o verbo leva -s: <i>' + n.l + ' ' + mmj4tTerceira(v.l) + '</i>.' });
      s = s.replace(new RegExp('\\b(' + n.w + ') ' + v.w + '\\b'), '$1 ' + mmj4tTerceira(v.l));
    }
  }

  // — "know where is the key" → "know where the key is"
  let m = /\b(know|knows|knew|wonder)\s+(where|what|when|why|how)\s+(is|are|was|were)\s+(the|a|an|my|your|this|that)\s+(\w+)/i.exec(orig);
  if (m) {
    r.ajustes.push({ tipo: 'gramática', msg: 'Depois de <b>' + m[1] + ' ' + m[2] + '</b> a frase volta à ordem normal (sem pergunta): <i>' + m[2] + ' ' + m[4] + ' ' + m[5] + ' ' + m[3] + '</i>.' });
    s = s.replace(new RegExp('(' + m[2] + ')\\s+' + m[3] + '\\s+' + m[4] + '\\s+' + m[5], 'i'), '$1 ' + m[4] + ' ' + m[5] + ' ' + m[3]);
  } else {
    m = /\b(know|knows|knew|wonder)\s+(where|what|when|why|how)\s+(is|are|was|were)\s+(it|he|she|they|we|you)\b/i.exec(orig);
    if (m) {
      r.ajustes.push({ tipo: 'gramática', msg: 'Depois de <b>' + m[1] + ' ' + m[2] + '</b> a frase volta à ordem normal: <i>' + m[2] + ' ' + m[4] + ' ' + m[3] + '</i>.' });
      s = s.replace(new RegExp('(' + m[2] + ')\\s+' + m[3] + '\\s+' + m[4], 'i'), '$1 ' + m[4] + ' ' + m[3]);
    }
  }

  // — pares fixos
  const pares = [
    [/\bdifferent (of|than|to)\b/i, 'different from', 'different forma par com <b>from</b>: <i>different from</i>.'],
    [/\bsame of\b/i, 'same as', 'Depois de <b>the same</b> vem <b>as</b>: <i>the same as</i>.'],
    [/\bfar of\b/i, 'far from', 'far leva <b>from</b>: <i>far from</i>.'],
    [/\b(behind|under|beneath|through|near|between|inside|outside|above|below) of\b/i, null, 'Depois dessa preposição não se usa <b>of</b>.'],
    [/\balmost same\b/i, 'almost the same', '<b>The same</b> leva o THE: <i>almost the same</i>.'],
    [/\btrough\b/i, 'through', 'Escreve-se <b>through</b> (através de).'],
    [/\bthere (have|has)\b/i, null, 'Para dizer que algo existe, use <b>there is</b> (uma coisa) ou <b>there are</b> (várias), e não "there have".'],
    [/\blooks? like (old|dark|empty|strange|abandoned|silent|quiet|big|small|beautiful)\b/i, null, '<b>looks like</b> vem antes de um substantivo; antes de adjetivo use só <b>looks</b>: <i>looks empty</i>.'],
  ];
  pares.forEach((p) => {
    const mm = p[0].exec(orig);
    if (!mm) return;
    r.ajustes.push({ tipo: 'gramática', msg: p[2] });
    if (p[1]) s = s.replace(p[0], p[1]);
    else if (/of$/i.test(mm[0])) s = s.replace(p[0], (x, prep) => prep);
    else if (/there/i.test(mm[0])) s = s.replace(/\bthere (have|has)\b/i, (x, v) => (/s$/i.test(v) ? 'there is' : 'there are'));
    else s = s.replace(/\b(looks?) like (?=\w)/i, '$1 ');
  });

  // — falta de verbo
  if (!r.temVerbo && toks.length >= 2) {
    r.ajustes.push({ tipo: 'estrutura', msg: r.desc.length ? 'Não encontrei um verbo (pode estar numa palavra que não conheço). Em inglês, uma frase completa precisa de verbo: <i>is, has, lives, heard...</i>' : 'Não encontrei um verbo. Em inglês, uma frase completa precisa de um: <i>The door <b>is</b> old</i>, <i>I <b>heard</b> a whisper</i>.' });
  }

  // — o que já está bom
  if (r.temVerbo) r.bons.push('A frase tem <b>quem/o quê</b>' + (r.sujeito ? ' (<i>' + mmj4tEsc(r.sujeito) + '</i>)' : '') + ' e uma <b>ação ou estado</b> (<i>' + mmj4tEsc(r.verbo) + '</i>).');
  for (let i = 0; i + 1 < toks.length; i++) {
    if (mmj4tPapel(toks[i]) === 'adj' && mmj4tPapel(toks[i + 1]) === 'subst' && i > 0 && ['art', 'det'].indexOf(mmj4tPapel(toks[i - 1])) >= 0) {
      r.bons.push('O adjetivo está no lugar certo, <b>antes</b> do substantivo: <i>' + toks[i].l + ' ' + toks[i + 1].l + '</i>.');
      break;
    }
  }
  for (let i = 0; i + 1 < toks.length; i++) {
    if ((toks[i].l === 'an' && mmj4tVogal(toks[i + 1].l)) || (toks[i].l === 'a' && !mmj4tVogal(toks[i + 1].l))) {
      r.bons.push('Artigo certo: <i>' + toks[i].l + ' ' + toks[i + 1].l + '</i>.');
      break;
    }
  }
  if (r.vt && r.vt.g && r.vt.g.forma === 'terceira' && !r.ajustes.some((a) => /-s|is|are/.test(a.msg))) r.bons.push('O verbo <i>' + mmj4tEsc(r.verbo) + '</i> está com <b>-s</b>, combinando com he/she/it ou uma coisa só.');
  if (r.vt && r.vt.g && r.vt.g.forma === 'passado') r.bons.push('Você usou o <b>passado</b> (' + mmj4tEsc(r.verbo) + '), para contar algo que já aconteceu.');
  if (toks.some((t) => mmj4tPapel(t) === 'prep' && ['in', 'at', 'under', 'beneath', 'behind', 'inside', 'through', 'near', 'between', 'outside', 'above', 'below'].indexOf(t.l) >= 0)) r.bons.push('Você disse <b>onde</b> (lugar): detalhe que enriquece a frase.');
  if (!semPonto && /^[A-Z]/.test(primeira) && !toks.some((t) => t.w === 'i')) r.bons.push('Letra maiúscula no começo e pontuação final: tudo certo na forma.');
  r.ferr.forEach((id) => {
    const f = MMJ_F4_FERR_IDX[id];
    if (f && ['and', 'but', 'or'].indexOf(id) < 0) r.bons.push('Ferramenta usada: <b>' + f.pt + '</b> = <i>' + f.en + '</i>.');
  });

  r.corrigida = s;
  r.mudou = s.trim() !== orig;
  return r;
}

// ── Montagem da tela ──────────────────────────────────────────────

function mmj4tFrases(txt) {
  return (String(txt).match(/[^.!?]+[.!?]*/g) || []).map((x) => x.trim()).filter((x) => /[A-Za-z]/.test(x));
}

function mmj4tChips(r) {
  return `<div class="mmt-chips">${r.toks
    .map((t) => {
      if (!t.g) return `<span class="mmt-chip desc" title="Palavra que o jogo ainda não conhece"><b>${mmj4tEsc(t.w)}</b><i>?</i><small>não conheço</small></span>`;
      const pap = t.g.papeis.map((p) => MMJ4T_ROTULOS[p] || p).join(' ou ');
      return `<span class="mmt-chip p-${t.g.papeis[0]}" ${t.g.nota ? `title="${mmj4tEsc(t.g.nota)}"` : ''}><b>${mmj4tEsc(t.w)}</b><i>${mmj4tEsc(t.g.pt)}</i><small>${pap}</small></span>`;
    })
    .join('')}</div>`;
}

function mmj4tFerrChips(ids) {
  return ids
    .map((id) => {
      const f = MMJ_F4_FERR_IDX[id];
      return f ? `<span class="mmt-ferr"><b>${f.pt}</b> = <span class="mmj3-ingles">${f.en}</span></span>` : '';
    })
    .join('');
}

function mmj4tCartao(r, n, total) {
  const cab = total > 1 ? `<div class="mmt-frase-n">Frase ${n} de ${total}</div>` : '';
  let estrutura = '';
  if (r.temVerbo) {
    estrutura = `<div class="mmt-estr">
      ${r.prefixo ? `<div><b>Abertura</b><span class="mmj3-ingles">${mmj4tEsc(r.prefixo)}</span><small>contexto de tempo ou condição; a ideia principal vem depois da vírgula</small></div>` : ''}
      <div><b>Quem / o quê</b><span class="mmj3-ingles">${mmj4tEsc(r.sujeito || '(não achei)')}</span></div>
      <div><b>Ação ou estado</b><span class="mmj3-ingles">${mmj4tEsc(r.verbo)}</span>${r.vt && r.vt.g ? `<small>${mmj4tEsc(r.vt.g.pt)}${r.vt.g.nota ? ' · ' + mmj4tEsc(r.vt.g.nota) : ''}</small>` : ''}</div>
      <div><b>O resto</b><span class="mmj3-ingles">${mmj4tEsc(r.resto || '(nada depois do verbo)')}</span><small>mais informação: como, onde ou quando</small></div>
    </div>`;
  }
  const desc = r.desc.length ? `<div class="mmj4-nota">Não conheço: <b>${r.desc.map(mmj4tEsc).join(', ')}</b>. Se estiver certa em inglês, ótimo: não posso confirmar sozinho, então não marquei como erro.</div>` : '';
  const bons = r.bons.length ? `<div class="mmt-sec bom"><b>O que já está bom</b><ul>${r.bons.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : '';
  const aj = r.ajustes.concat(r.avisos.map((a) => ({ tipo: 'forma', msg: a })));
  const ajustar = aj.length ? `<div class="mmt-sec ajustar"><b>O que ajustar</b><ul>${aj.map((x) => `<li>${x.msg}</li>`).join('')}</ul></div>` : '';
  const corr = r.mudou ? `<div class="mmt-corr"><b>Sua frase ajustada</b><span class="mmj3-ingles">${mmj4tEsc(r.corrigida)}</span><small>Ajustei só o que tenho certeza. Compare com a sua e veja a diferença.</small></div>` : '';
  const ferr = r.ferr.length ? `<div class="mmt-usou"><b>Ferramentas que você usou</b>${mmj4tFerrChips(r.ferr)}</div>` : '';
  return `<div class="mmt-cartao">${cab}
    <div class="mmt-sec"><b>Você escreveu</b><span class="mmj3-ingles mmt-orig">${mmj4tEsc(r.orig)}</span></div>
    <div class="mmt-sec"><b>Palavra por palavra</b>${mmj4tChips(r)}</div>
    ${estrutura ? `<div class="mmt-sec"><b>Como a frase está montada</b>${estrutura}</div>` : ''}
    ${bons}${ajustar}${corr}${ferr}${desc}
  </div>`;
}

// Sugestões de ferramentas para o desafio atual (as que a pessoa ainda não usou)
function mmj4tSugerir(cid, usadasTodas) {
  const ids = (MMJ4T_SUGESTOES[cid] || []).filter((id) => usadasTodas.indexOf(id) < 0);
  if (!ids.length) return '';
  const lin = ids
    .map((id) => {
      const f = MMJ_F4_FERR_IDX[id];
      if (!f) return '';
      return `<li><b>${f.pt}</b> = <span class="mmj3-ingles">${f.en}</span><br><span class="mmj3-ingles">${f.ex[0][0]}</span> <span class="mmj4-pt">${f.ex[0][1]}</span><br><small>${f.dica}</small></li>`;
    })
    .join('');
  return `<div class="mmt-sec ferr"><b>Ferramentas para tentar agora</b><ul>${lin}</ul><small>Reescreva a sua frase usando uma delas. Sem pressa: o objetivo é ir enriquecendo.</small></div>`;
}

// Chamado pelas telas. d = desafio (tem d.res com o texto avaliado em d.res.txt); tipo = 'c' (Construção) ou 'e' (Expressão)
function mmj4TutorHtml(d, tipo) {
  const r = d && d.res;
  if (!r || !r.txt || r.status === 'curta') return '';
  const frases = mmj4tFrases(r.txt);
  if (!frases.length) return '';
  const analises = frases.map((f) => mmj4tAnalisar(f));
  const usadas = [];
  analises.forEach((a) => a.ferr.forEach((id) => usadas.indexOf(id) < 0 && usadas.push(id)));
  const cartoes = analises.map((a, i) => mmj4tCartao(a, i + 1, analises.length)).join('');
  return `<div class="mmt-tutor"><div class="mmt-titulo">🔎 Entenda a sua frase</div>${cartoes}${mmj4tSugerir(d.c.id, usadas)}</div>`;
}

// ── Ganchos nas avaliações (apenas acrescentam informação; não mudam o resultado) ──

// guarda o texto avaliado dentro do resultado, para o painel não mudar enquanto a pessoa digita
(function () {
  const aC = mmj4AvaliarConstrucao;
  mmj4AvaliarConstrucao = function (c, texto) {
    const r = aC(c, texto);
    r.txt = texto;
    return r;
  };
  const aE = mmj4AvaliarExpressao;
  mmj4AvaliarExpressao = function (c, texto) {
    const r = aE(c, texto);
    r.txt = texto;
    const norm = mmj4Normal(texto);
    r.grupos.forEach((g, i) => {
      const mm = c.grupos[i] && c.grupos[i].re.exec(norm);
      g.achou = mm ? mm[0] : '';
      g.dica = MMJ4T_DICAS_GRUPO[c.id + '|' + g.nome] || '';
    });
    return r;
  };
})();
