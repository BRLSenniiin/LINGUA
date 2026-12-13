'use strict'

// ESTA É A LISTA DE ARQUIVOS DO SITE. O index.html carrega só este arquivo,
// e ele carrega o resto, na ordem abaixo. A ORDEM IMPORTA: não troque os arquivos de lugar
// (um arquivo usa coisas que foram definidas nos anteriores).
// Os arquivos em 'dados/' guardam conteúdo (lições, frases, cenas); os de 'js/' guardam o funcionamento.
// Para acrescentar um arquivo novo, escreva uma linha com o caminho dele ANTES de 'js/init.js', que deve ser o último.
const ARQUIVOS_DO_SITE = [
  'dados/base.js',
  'dados/ci-stories-dados.js',
  'dados/lexical-approach-dados.js',
  'dados/sentence-mining-dados.js',
  'js/nucleo.js',
  'js/habilidades.js',
  'js/ci-stories.js',
  'js/lexical-approach.js',
  'js/licoes.js',
  'js/pt-br.js',
  'js/verb-patterns.js',
  'js/connectors-flow.js',
  'dados/srs-banco.js',
  'js/srs-adaptativo.js',
  'js/srs-minijogos.js',
  'js/listening-shadowing.js',
  'js/output-practice.js',
  'dados/missing-meaning-dados.js',
  'js/missing-meaning.js',
  'dados/missing-meaning-jogo01-dados.js',
  'js/missing-meaning-jogo01.js',
  'dados/missing-meaning-fase02-dados.js',
  'js/missing-meaning-fase02.js',
  'dados/missing-meaning-fase03-dados.js',
  'js/missing-meaning-fase03.js',
  'dados/missing-meaning-fase04-dados.js',
  'js/missing-meaning-fase04.js',
  'js/word-branches.js',
  'js/minijogos-musicas.js',
  'dados/obras-scenes.js',
  'dados/cd-entries.js',
  'dados/context-choice-variantes.js',
  'js/stories-sets.js',
  'js/hear-it.js',
  'js/story-builder.js',
  'dados/story-builder-casos.js',
  'dados/story-builder-marcas.js',
  'js/story-builder-motor.js',
  'dados/living-worlds-dados.js',
  'js/living-worlds.js',
  'dados/icones.js',
  'js/icones.js',
  'js/init.js'
]
ARQUIVOS_DO_SITE.forEach(f => document.write('<script src="' + f + '"><\/script>'))
