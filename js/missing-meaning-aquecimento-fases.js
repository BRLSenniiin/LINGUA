// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — AQUECIMENTO — "PORTEIRO" DAS FASES SEM MODALIDADES (Fases 01, 02 e 03)
// Depende de: js/missing-meaning-aquecimento.js (o motor) e dados/missing-meaning-aquecimento-fases01-03-dados.js.
//
// O QUE FAZ: antes de cada ETAPA dessas fases aparece o aquecimento (cartão + 10 perguntas + revisão dos erros).
//   • Fase 01: 1 etapa (associar palavras e imagens)  → banco 'f01-1'
//   • Fase 02: 1 etapa (completar as frases)          → banco 'f02-1'
//   • Fase 03: 4 etapas (Participantes, Elementos, Interações, Construa) → bancos 'f03-1' a 'f03-4'
//   • Fase 05: 7 modalidades (1, 2, 3, 4, 5, 6a, 6b)  → bancos 'f05-1' a 'f05-6b'
//   • Fase 06: 3 etapas (cada etapa tem vários minijogos) → bancos 'f06-1' a 'f06-3'
//   • Fase 07: 6 etapas                                  → bancos 'f07-1' a 'f07-6'
//   • Fase 08: 6 etapas                                  → bancos 'f08-1' a 'f08-6'
//   (A Fase 04 tem o próprio aquecimento, dentro de js/missing-meaning-fase04.js.)
//   Nas Fases 06, 07 e 08 o aquecimento aparece UMA vez por etapa (não a cada minijogo): o porteiro lembra
//   a última etapa aquecida em MMQ_VISTA e esquece quando a pessoa entra na fase de novo.
//
// COMO FUNCIONA, SEM MEXER NOS ARQUIVOS DAS FASES: a cada vez que a tela é desenhada, o porteiro olha em que
// etapa a partida está. Se é uma etapa nova (ou uma partida nova, como em "Jogar de novo"), ele mostra o
// aquecimento antes. Ao terminar, a etapa aparece normalmente. A etapa só pede aquecimento UMA vez por partida
// (o porteiro guarda isso dentro da própria partida, no campo _aq).
// Quem escolhe "Continuar de onde parei" NÃO passa de novo pelo aquecimento da etapa em que já estava.
//
// PARA PROTEGER OUTRA FASE, acrescente uma linha em MMQ_PORTEIROS: estado (a partida atual), chave (o banco da
// etapa em que ela está) e o texto do botão.
// ═══════════════════════════════════════════════════════════════════

// Fases 06, 07 e 08: o aquecimento é por ETAPA (uma etapa reúne vários minijogos, ex.: "1.1", "1.2"…).
// MMQ_VISTA guarda a última etapa já aquecida de cada fase, para não repetir a cada minijogo.
const MMQ_VISTA = {};
function mmqPorteiroEtapas(f, ler, gravar, jogos, etapas) {
  const zero = () => ({ view: 'licao', id: Object.keys(jogos())[0], slide: 0, dest: null, regs: [], aviso: '' });
  return {
    persist: true,
    estado: () => {
      if (!ler() || ler().view === 'menu') gravar(zero());
      return ler();
    },
    nova: () => gravar(zero()),
    chave: (s) => {
      const j = jogos()[s.id];
      return j ? 'f0' + f + '-' + j.etapa : null;
    },
    rotulo: (k) => {
      const n = +k.slice(4);
      return 'Começar: Etapa ' + n + ' · ' + etapas()[n - 1].nome;
    },
  };
}

const MMQ_PORTEIROS = {
  1: { estado: () => mmj, nova: () => mmjNovaPartida(), chave: (s) => (s.fim ? null : 'f01-1'), rotulo: () => 'Começar: Fase 01 · Objetos e coisas' },
  2: { estado: () => mmj2, nova: () => mmj2NovaPartida(), chave: (s) => (s.fim ? null : 'f02-1'), rotulo: () => 'Começar: Fase 02 · Alimentos e bebidas' },
  3: { estado: () => mmj3, nova: () => mmj3NovaPartida(), chave: (s) => (s.fim ? null : 'f03-' + s.etapa), rotulo: (k) => 'Começar: Etapa ' + k.slice(-1) + ' · ' + MMJ3_ETAPAS[+k.slice(-1) - 1] },
  5: {
    estado: () => {
      if (!mmj5 || mmj5.view === 'menu') mmj5NovaPartida(MMJ5_ORDEM[0]);
      return mmj5;
    },
    nova: () => mmj5NovaPartida(MMJ5_ORDEM[0]),
    chave: (s) => (s.view === 'jogo' ? 'f05-' + s.modo : null),
    rotulo: (k) => 'Começar: ' + MMJ5_MODOS[k.slice(4)].num + ' · ' + MMJ5_MODOS[k.slice(4)].nome,
  },
  6: mmqPorteiroEtapas(6, () => mmj6, (v) => (mmj6 = v), () => MMJ6_JOGOS, () => MMJ6_ETAPAS),
  7: mmqPorteiroEtapas(7, () => mmj7, (v) => (mmj7 = v), () => MMJ7_JOGOS, () => MMJ7_ETAPAS),
  8: mmqPorteiroEtapas(8, () => mmj8, (v) => (mmj8 = v), () => MMJ8_JOGOS, () => MMJ8_ETAPAS),
};

(function () {
  const desenhar = renderCIMissingMeaning;
  renderCIMissingMeaning = function () {
    const f = mmjFaseAtual;
    const p = MMQ_PORTEIROS[f];
    const container = document.getElementById('cig-content');
    if (p && container) {
      let s = p.estado();
      if (!s) {
        p.nova();
        s = p.estado();
      }
      const k = s && p.chave(s);
      const visto = p.persist ? MMQ_VISTA[f] : s._aq;
      if (k && visto !== k) {
        if (p.persist) MMQ_VISTA[f] = k;
        else s._aq = k;
        if (mmqTemBanco(k)) {
          mmqIniciar(k, function () {}, p.rotulo(k));
          mmq.gate = f;
        }
      }
      if (mmq && mmq.gate === f) {
        container.innerHTML = `<div class="mmj">${mmjCabecalho(MMJ_FASES[f - 1])}${mmqTela()}</div>`;
        mmjNaTela = true;
        return;
      }
    }
    desenhar();
  };

  // Continuar de onde parou: a etapa em que a pessoa já estava não pede aquecimento outra vez.
  const restaurar = mmjRestaurar;
  mmjRestaurar = function (prog) {
    restaurar(prog);
    Object.keys(MMQ_PORTEIROS).forEach((f) => {
      const p = MMQ_PORTEIROS[f];
      const s = p.estado();
      const k = s && p.chave(s);
      if (k) {
        if (p.persist) MMQ_VISTA[f] = k;
        else s._aq = k;
      }
    });
  };

  // Entrar numa fase (pelo avanço automático ou pela aba) começa o aquecimento de novo na primeira etapa.
  const trocar = mmjTrocarFase;
  mmjTrocarFase = function (n) {
    if (n !== mmjFaseAtual) delete MMQ_VISTA[n];
    trocar(n);
  };
  const avancar = mmjAvancarFase;
  mmjAvancarFase = function (n) {
    delete MMQ_VISTA[n];
    avancar(n);
  };
})();
