// ═══════════════════════════════════════════════════════════════════
// TROCA DE EMOJIS POR ÍCONES SVG PRÓPRIOS
// Depende de dados/icones.js (os desenhos e a lista de quais emojis trocar).
//
// Como funciona: este arquivo "vigia" a página. Sempre que aparece um texto com um
// emoji da lista (LINGUA_ICONES_MAPA), ele troca o emoji pelo ícone SVG correspondente.
// O emoji continua escondido dentro do ícone (invisível), então o texto da página,
// leitores de tela e qualquer código que leia o texto continuam enxergando o mesmo.
// Emojis que NÃO estão na lista (animais, comida, cenas...) ficam como estavam.
// Para um trecho nunca ser trocado, coloque data-sem-icone no elemento HTML dele.
// ═══════════════════════════════════════════════════════════════════
;(function () {
  const SEM_VS = (s) => s.replace(/️/g, '')
  const MAPA = {}
  Object.keys(LINGUA_ICONES_MAPA).forEach((e) => { MAPA[SEM_VS(e)] = LINGUA_ICONES_MAPA[e] })
  const chaves = Object.keys(MAPA).sort((a, b) => b.length - a.length)
  const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const PADRAO = new RegExp(chaves.map((k) => escapar(k) + '\\uFE0F?').join('|'), 'g')
  const IGNORAR = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, OPTION: 1, SELECT: 1, INPUT: 1, TITLE: 1, NOSCRIPT: 1 }

  function criarIcone(emoji) {
    const nome = MAPA[SEM_VS(emoji)]
    const span = document.createElement('span')
    span.className = 'ico' + (nome.indexOf('bandeira-') === 0 ? ' ico--bandeira' : '') + (/^(seta|chevron)/.test(nome) ? ' ico--seta' : '')
    span.innerHTML = LINGUA_ICONES[nome] + '<span class="ico-t">' + emoji + '</span>'
    return span
  }

  function trocarNoTexto(no) {
    const pai = no.parentNode
    if (!pai || pai.nodeType !== 1 || IGNORAR[pai.tagName]) return
    if (pai.closest('svg, [data-sem-icone], .ico-t')) return
    const texto = no.nodeValue
    PADRAO.lastIndex = 0
    if (!PADRAO.test(texto)) return
    PADRAO.lastIndex = 0
    const partes = document.createDocumentFragment()
    let ultimo = 0
    let m
    while ((m = PADRAO.exec(texto))) {
      if (m.index > ultimo) partes.appendChild(document.createTextNode(texto.slice(ultimo, m.index)))
      partes.appendChild(criarIcone(m[0]))
      ultimo = m.index + m[0].length
    }
    if (ultimo < texto.length) partes.appendChild(document.createTextNode(texto.slice(ultimo)))
    pai.replaceChild(partes, no)
  }

  function varrer(raiz) {
    if (raiz.nodeType === 3) return trocarNoTexto(raiz)
    if (raiz.nodeType !== 1 || IGNORAR[raiz.tagName]) return
    if (raiz.classList && raiz.classList.contains('ico')) return
    const andador = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT)
    const nos = []
    while (andador.nextNode()) nos.push(andador.currentNode)
    nos.forEach(trocarNoTexto)
  }

  const vigia = new MutationObserver((mudancas) => {
    mudancas.forEach((mu) => {
      if (mu.type === 'characterData') trocarNoTexto(mu.target)
      else mu.addedNodes.forEach(varrer)
    })
  })

  varrer(document.body)
  vigia.observe(document.body, { childList: true, subtree: true, characterData: true })
})()
