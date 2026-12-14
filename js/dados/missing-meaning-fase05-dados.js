// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — JOGO 01 — FASE 05 "Características, estados e descrições"
// Dados da fase. Segue o plano de FASE_05.txt: os bancos novos ficam aqui e os
// elementos (objetos, alimentos, pessoas) são citados por "en", sem copiar as fases 1 a 4.
//
//   MMJ_F5_CATS        = o que cada categoria de característica descreve (para as perguntas)
//   MMJ_F5_PALAVRAS    = ATTRIBUTES + STATES (tipo: caracteristica | estado), cada uma com categoria
//   MMJ_F5_ENTES       = elementos que podem ser descritos e as relações válidas (ATTRIBUTE_RELATIONS)
//   MMJ_F5_MULTI       = situações em que várias características são verdadeiras ao mesmo tempo
//   MMJ_F5_CONTRASTES  = CONTRASTS (oposição direta ou contraste de contexto)
//   MMJ_F5_SITUACOES   = situações para descobrir o estado por evidências
//   MMJ_F5_MUDANCAS    = mudanças de estado (antes → depois)
//   MMJ_F5_LIGAR       = conjuntos de "relacione cada situação ao estado"
//   MMJ_F5_TABULEIROS  = tabuleiros de associação por nível
//   MMJ_F5_DETETIVE    = desafios de investigação de descrições
//   MMJ_F5_CONSTRUCAO / MMJ_F5_EXPRESSAO = Oficina de descrições (mesmo formato da Oficina da Fase 4)
//
// Regra do plano: as relações NÃO são verdades universais. Uma resposta só vale quando há
// uma pista na situação (imagem ou texto). Quando a pista não existe, o jogo diz isso.
// ═══════════════════════════════════════════════════════════════════

MMJ_FASES.push({
  id: 'f05',
  numero: 5,
  titulo: 'Características, estados e descrições',
  tipo: 'descricoes',
  rotulo: '6 modalidades',
});

const MMJ_F5_CATS = {
  tamanho: 'o tamanho',
  idade: 'a idade',
  peso: 'o peso',
  aparencia: 'a aparência',
  estranheza: 'o quanto algo é fora do comum',
  cor: 'a cor',
  frescor: 'o frescor',
  limpeza: 'a limpeza',
  temperatura: 'a temperatura',
  velocidade: 'a velocidade',
  fome: 'a fome',
  sede: 'a sede',
  energia: 'o nível de energia',
  emocao: 'a emoção',
  abertura: 'se está aberto ou fechado',
  conteudo: 'se tem algo dentro',
  condicao: 'a condição, se funciona ou não',
  luz: 'a luz do ambiente',
  som: 'o barulho do ambiente',
};

// ATTRIBUTES + STATES. "tipo" organiza a aprendizagem (característica = como é; estado = como está agora).
const MMJ_F5_PALAVRAS = [
  { en: 'big', pt: 'grande', cat: 'tamanho', tipo: 'caracteristica' },
  { en: 'small', pt: 'pequeno', cat: 'tamanho', tipo: 'caracteristica' },
  { en: 'old', pt: 'velho, antigo', cat: 'idade', tipo: 'caracteristica' },
  { en: 'new', pt: 'novo', cat: 'idade', tipo: 'caracteristica' },
  { en: 'heavy', pt: 'pesado', cat: 'peso', tipo: 'caracteristica' },
  { en: 'light', pt: 'leve', cat: 'peso', tipo: 'caracteristica', nota: 'Atenção: light também pode significar "luz". Aqui ele aparece com o sentido de leve.' },
  { en: 'beautiful', pt: 'bonito', cat: 'aparencia', tipo: 'caracteristica' },
  { en: 'ugly', pt: 'feio', cat: 'aparencia', tipo: 'caracteristica' },
  { en: 'strange', pt: 'estranho', cat: 'estranheza', tipo: 'caracteristica' },
  { en: 'red', pt: 'vermelho', cat: 'cor', tipo: 'caracteristica' },
  { en: 'green', pt: 'verde', cat: 'cor', tipo: 'caracteristica' },
  { en: 'fresh', pt: 'fresco, recém-colhido', cat: 'frescor', tipo: 'caracteristica' },
  { en: 'hot', pt: 'quente', cat: 'temperatura', tipo: 'caracteristica' },
  { en: 'cold', pt: 'frio', cat: 'temperatura', tipo: 'caracteristica' },
  { en: 'fast', pt: 'rápido', cat: 'velocidade', tipo: 'caracteristica' },
  { en: 'slow', pt: 'lento', cat: 'velocidade', tipo: 'caracteristica' },
  { en: 'clean', pt: 'limpo', cat: 'limpeza', tipo: 'estado' },
  { en: 'dirty', pt: 'sujo', cat: 'limpeza', tipo: 'estado' },
  { en: 'hungry', pt: 'com fome', cat: 'fome', tipo: 'estado' },
  { en: 'thirsty', pt: 'com sede', cat: 'sede', tipo: 'estado' },
  { en: 'tired', pt: 'cansado', cat: 'energia', tipo: 'estado' },
  { en: 'rested', pt: 'descansado', cat: 'energia', tipo: 'estado' },
  { en: 'happy', pt: 'feliz', cat: 'emocao', tipo: 'estado' },
  { en: 'sad', pt: 'triste', cat: 'emocao', tipo: 'estado' },
  { en: 'angry', pt: 'com raiva', cat: 'emocao', tipo: 'estado' },
  { en: 'afraid', pt: 'com medo', cat: 'emocao', tipo: 'estado' },
  { en: 'open', pt: 'aberto', cat: 'abertura', tipo: 'estado', nota: 'Atenção: open também é verbo (abrir). Aqui ele descreve como algo está.' },
  { en: 'closed', pt: 'fechado', cat: 'abertura', tipo: 'estado' },
  { en: 'full', pt: 'cheio', cat: 'conteudo', tipo: 'estado' },
  { en: 'empty', pt: 'vazio', cat: 'conteudo', tipo: 'estado' },
  { en: 'broken', pt: 'quebrado', cat: 'condicao', tipo: 'estado' },
  { en: 'dark', pt: 'escuro', cat: 'luz', tipo: 'estado' },
  { en: 'bright', pt: 'claro, iluminado', cat: 'luz', tipo: 'estado' },
  { en: 'quiet', pt: 'silencioso', cat: 'som', tipo: 'estado' },
  { en: 'noisy', pt: 'barulhento', cat: 'som', tipo: 'estado' },
];

// Elementos descritos. "rels" = relações válidas com a pista em português; v:1 = a imagem sozinha já basta.
const MMJ_F5_ENTES = [
  { en: 'elephant', pt: 'elefante', emoji: '🐘', rels: { big: { p: 'É enorme perto dos outros animais.', v: 1 }, heavy: { p: 'Pesa várias toneladas.', v: 1 } } },
  { en: 'mouse', pt: 'rato', emoji: '🐭', rels: { small: { p: 'Cabe na palma da sua mão.', v: 1 }, light: { p: 'Quase não pesa nada.' } } },
  { en: 'house', pt: 'casa', emoji: '🏠', rels: { old: { p: 'Existe há mais de cem anos.' }, big: { p: 'Tem muitos cômodos e um jardim enorme.' } } },
  { en: 'vase', pt: 'vaso', emoji: '🏺', rels: { old: { p: 'Foi feito há muitos séculos.' }, broken: { p: 'Está em vários pedaços no chão.' } } },
  { en: 'apple', pt: 'maçã', emoji: '🍎', rels: { red: { p: 'Tem a cor de um morango.', v: 1 }, small: { p: 'Cabe numa mão pequena.' }, fresh: { p: 'Foi colhida hoje de manhã.' } } },
  { en: 'door', pt: 'porta', emoji: '🚪', rels: { open: { p: 'Dá para passar sem abrir nada.' }, closed: { p: 'Está trancada: ninguém passa.' }, old: { p: 'A madeira tem séculos.' }, broken: { p: 'A dobradiça caiu.' } } },
  { en: 'glass', pt: 'copo', emoji: '🥛', rels: { full: { p: 'O leite chega até a borda.' }, empty: { p: 'Não tem nem uma gota dentro.' }, clean: { p: 'Brilha: acabou de ser lavado.' }, dirty: { p: 'Está cheio de marcas de dedo.' } } },
  { en: 'boy', pt: 'menino', emoji: '👦', rels: { hungry: { p: 'Não come desde ontem.' }, thirsty: { p: 'Está com a boca seca.' }, tired: { p: 'Correu o dia todo.' }, happy: { p: 'Está sorrindo e pulando.' }, sad: { p: 'Está chorando baixinho.' } } },
  { en: 'room', pt: 'quarto', emoji: '🛏️', rels: { dark: { p: 'Não há nenhuma luz acesa.' }, quiet: { p: 'Não se ouve nenhum barulho.' }, strange: { p: 'Tem objetos que ninguém sabe explicar.' } } },
  { en: 'car', pt: 'carro', emoji: '🚗', rels: { new: { p: 'Saiu da loja ontem.' }, fast: { p: 'Passa dos 200 km por hora.' }, dirty: { p: 'Está coberto de lama.' } } },
  { en: 'ice', pt: 'gelo', emoji: '🧊', rels: { cold: { p: 'Congela os dedos de quem toca.', v: 1 } } },
  { en: 'fire', pt: 'fogo', emoji: '🔥', rels: { hot: { p: 'Queima quem chega perto.', v: 1 } } },
  { en: 'turtle', pt: 'tartaruga', emoji: '🐢', rels: { slow: { p: 'Leva uma hora para atravessar o jardim.', v: 1 } } },
  { en: 'cheetah', pt: 'guepardo', emoji: '🐆', rels: { fast: { p: 'Alcança uma presa em poucos segundos.', v: 1 } } },
];

// Formato D da Modalidade 1: várias características verdadeiras ao mesmo tempo.
const MMJ_F5_MULTI = [
  { ent: 'apple', emoji: '🍎', cena: 'Uma maçã verde, pequena, colhida hoje de manhã.', ok: ['green', 'small', 'fresh'], no: ['red', 'old', 'big'] },
  { ent: 'house', emoji: '🏚️', cena: 'Uma casa grande e velha, escura à noite.', ok: ['old', 'big', 'dark'], no: ['new', 'small', 'bright'] },
  { ent: 'boy', emoji: '👦', cena: 'Um menino que correu o dia todo e ainda não almoçou.', ok: ['tired', 'hungry'], no: ['rested', 'full', 'new'] },
];

// Contrastes. rel: 'oposicao' (par direto) ou 'contexto' (depende da situação). "cenas" quando há imagem simples.
const MMJ_F5_CONTRASTES = [
  { a: 'big', b: 'small', rel: 'oposicao', cenas: [{ e: '🐘', t: 'um elefante' }, { e: '🐭', t: 'um rato' }] },
  { a: 'old', b: 'new', rel: 'oposicao', cenas: [{ e: '🏚️', t: 'uma casa velha' }, { e: '🏠', t: 'uma casa nova' }] },
  { a: 'heavy', b: 'light', rel: 'oposicao', cenas: [{ e: '🪨', t: 'uma pedra' }, { e: '🪶', t: 'uma pena' }] },
  { a: 'hot', b: 'cold', rel: 'oposicao', cenas: [{ e: '☕', t: 'um café fumegante' }, { e: '🧊', t: 'um cubo de gelo' }] },
  { a: 'full', b: 'empty', rel: 'oposicao' },
  { a: 'open', b: 'closed', rel: 'oposicao', cenas: [{ e: '📖', t: 'um livro aberto' }, { e: '📕', t: 'um livro fechado' }] },
  { a: 'happy', b: 'sad', rel: 'oposicao', cenas: [{ e: '😀', t: 'um rosto sorrindo' }, { e: '😢', t: 'um rosto chorando' }] },
  { a: 'fast', b: 'slow', rel: 'oposicao', cenas: [{ e: '🐆', t: 'um guepardo' }, { e: '🐢', t: 'uma tartaruga' }] },
  { a: 'clean', b: 'dirty', rel: 'oposicao' },
  { a: 'dark', b: 'bright', rel: 'oposicao' },
  { a: 'quiet', b: 'noisy', rel: 'oposicao' },
  { a: 'tired', b: 'rested', rel: 'oposicao' },
  { a: 'beautiful', b: 'ugly', rel: 'contexto' },
];

// Descubra o estado por evidências (formato A).
const MMJ_F5_SITUACOES = [
  { pt: 'Pedro correu durante muito tempo. Está suando, respirando rápido e precisa descansar.', ans: 'tired', grupo: 'Físico' },
  { pt: 'Ana não bebe nada desde o café da manhã. A boca está seca e ela procura uma garrafa.', ans: 'thirsty', grupo: 'Físico' },
  { pt: 'Léo não come desde ontem. O estômago está roncando e ele olha para a geladeira.', ans: 'hungry', grupo: 'Físico' },
  { pt: 'Mia ganhou o primeiro lugar na competição e não para de sorrir.', ans: 'happy', grupo: 'Emocional' },
  { pt: 'O menino perdeu o cachorro e chora baixinho num canto da sala.', ans: 'sad', grupo: 'Emocional' },
  { pt: 'O cachorro viu um lobo, se escondeu atrás do sofá e não para de tremer.', ans: 'afraid', grupo: 'Emocional' },
  { pt: 'O pai chegou em casa, bateu a porta e começou a gritar com todo mundo.', ans: 'angry', grupo: 'Emocional' },
  { pt: 'O copo foi virado de cabeça para baixo e não saiu nem uma gota.', ans: 'empty', grupo: 'Objeto' },
  { pt: 'O copo está com leite até a borda. Mais um pouco e transborda.', ans: 'full', grupo: 'Objeto' },
  { pt: 'O vaso caiu da mesa e se partiu em vários pedaços.', ans: 'broken', grupo: 'Objeto' },
  { pt: 'A porta não está aberta. A chave está na fechadura e ninguém consegue passar.', ans: 'closed', grupo: 'Objeto' },
  { pt: 'No quarto não há nenhuma lâmpada acesa e as cortinas estão fechadas. Não dá para ver nada.', ans: 'dark', grupo: 'Ambiente' },
  { pt: 'Na biblioteca, às 7 da manhã, ninguém fala e só se ouve o vento.', ans: 'quiet', grupo: 'Ambiente' },
  { pt: 'Na rua, em horário de pico, há buzinas, obras e gente gritando.', ans: 'noisy', grupo: 'Ambiente' },
];

// Mudança de estado (formatos B e C).
const MMJ_F5_MUDANCAS = [
  { pt: 'Ontem à noite o Tom estava exausto. Depois de dormir dez horas, acordou disposto.', de: 'tired', para: 'rested' },
  { pt: 'O Sam não tinha comido nada. Depois do almoço, ele já não sente mais fome.', de: 'hungry', para: 'full' },
  { pt: 'O copo estava sem nada. A mãe encheu de suco até a borda.', de: 'empty', para: 'full' },
  { pt: 'A porta estava trancada. A Julia girou a chave e agora dá para passar.', de: 'closed', para: 'open' },
  { pt: 'A menina chorava porque perdeu o brinquedo. Quando o encontrou, voltou a sorrir.', de: 'sad', para: 'happy' },
  { pt: 'O quarto estava sem luz. Alguém apertou o interruptor e agora dá para ver tudo.', de: 'dark', para: 'bright' },
];

// Formato D da Modalidade 3: relacionar cada situação ao estado.
const MMJ_F5_LIGAR = [
  { linhas: [{ t: 'Uma pessoa acabou de correr.', ans: 'tired' }, { t: 'Um copo sem água.', ans: 'empty' }, { t: 'Uma porta que não está aberta.', ans: 'closed' }] },
  { linhas: [{ t: 'Uma criança que não almoçou.', ans: 'hungry' }, { t: 'Um vaso que caiu e se partiu.', ans: 'broken' }, { t: 'Um cachorro tremendo de medo.', ans: 'afraid' }] },
  { linhas: [{ t: 'Uma sala sem nenhum barulho.', ans: 'quiet' }, { t: 'Um copo com leite até a borda.', ans: 'full' }, { t: 'Uma menina que acaba de ganhar um presente.', ans: 'happy' }] },
];

// Tabuleiros de associação (nível 1 a 3). reus:true = a mesma peça pode ser usada em mais de um elemento.
const MMJ_F5_TABULEIROS = [
  { nivel: 1, slots: [{ e: '🐘', t: 'um elefante', ok: ['big'] }, { e: '🐭', t: 'um rato', ok: ['small'] }, { e: '🏚️', t: 'uma casa antiga', ok: ['old'] }, { e: '🏺', t: 'um vaso em pedaços', ok: ['broken'] }], pecas: ['big', 'small', 'old', 'broken'] },
  { nivel: 1, slots: [{ e: '🧊', t: 'um cubo de gelo', ok: ['cold'] }, { e: '🔥', t: 'uma fogueira', ok: ['hot'] }, { e: '🐢', t: 'uma tartaruga', ok: ['slow'] }, { e: '🐆', t: 'um guepardo', ok: ['fast'] }], pecas: ['cold', 'hot', 'slow', 'fast'] },
  { nivel: 2, slots: [{ e: '🐘', t: 'um elefante', ok: ['big'] }, { e: '🐭', t: 'um rato', ok: ['small'] }, { e: '🧊', t: 'um cubo de gelo', ok: ['cold'] }, { e: '🔥', t: 'uma fogueira', ok: ['hot'] }, { e: '🐢', t: 'uma tartaruga', ok: ['slow'] }, { e: '🐆', t: 'um guepardo', ok: ['fast'] }], pecas: ['big', 'small', 'cold', 'hot', 'slow', 'fast'] },
  { nivel: 2, slots: [{ e: '😀', t: 'um rosto sorrindo', ok: ['happy'] }, { e: '😢', t: 'um rosto chorando', ok: ['sad'] }, { e: '🏚️', t: 'uma casa velha', ok: ['old'] }, { e: '🏠', t: 'uma casa nova', ok: ['new'] }, { e: '📖', t: 'um livro aberto', ok: ['open'] }, { e: '📕', t: 'um livro fechado', ok: ['closed'] }], pecas: ['happy', 'sad', 'old', 'new', 'open', 'closed'] },
  { nivel: 3, ctx: 'Uma maçã vermelha, pequena e recém-colhida. Uma casa antiga. Mais peças do que imagens: algumas imagens recebem duas ou mais.', slots: [{ e: '🍎', t: 'a maçã', ok: ['red', 'small', 'fresh'] }, { e: '🏚️', t: 'a casa', ok: ['old'] }], pecas: ['red', 'small', 'fresh', 'old', 'new'] },
  { nivel: 3, reus: true, ctx: 'Uma maçã vermelha. Uma casa antiga e enorme. Um menino que correu o dia todo e não almoçou. Uma mesma peça pode servir para mais de um elemento, e um elemento pode receber várias peças. Só vale o que o contexto sustenta.', slots: [{ e: '🍎', t: 'a maçã', ok: ['red'] }, { e: '🏚️', t: 'a casa', ok: ['old', 'big'] }, { e: '👦', t: 'o menino', ok: ['tired', 'hungry'] }], pecas: ['red', 'old', 'hungry', 'big', 'beautiful', 'tired'] },
];

// Detetive das descrições. tipo: A erro · B contradição · C o que falta · D preservar o significado · E corrigir · F depende da interpretação
const MMJ_F5_DETETIVE = [
  { tipo: 'A', emoji: '🍎', cena: 'Imagem: uma maçã pequena e vermelha.', frase: 'The small apple is green.', perg: 'Qual palavra não combina com a imagem?', opts: [{ t: 'small' }, { t: 'apple' }, { t: 'green', ok: 1 }, { t: 'is' }], expl: 'A imagem mostra uma maçã vermelha: o certo seria red. A cor está incorreta; small e apple estão certos.', ws: ['red', 'green', 'small'] },
  { tipo: 'A', emoji: '🏠', cena: 'Imagem: uma casa grande e muito antiga.', frase: 'The new house is big.', perg: 'Qual palavra não combina com a imagem?', opts: [{ t: 'new', ok: 1 }, { t: 'house' }, { t: 'is' }, { t: 'big' }], expl: 'A casa é antiga, então new (novo) contradiz a imagem. O certo seria old.', ws: ['old', 'new', 'big'] },
  { tipo: 'A', emoji: '🐘', cena: 'Imagem: um elefante enorme.', frase: 'The elephant is small.', perg: 'Qual palavra não combina com a imagem?', opts: [{ t: 'elephant' }, { t: 'small', ok: 1 }, { t: 'the' }, { t: 'is' }], expl: 'Um elefante enorme é big, não small. O erro está na característica.', ws: ['big', 'small'] },
  { tipo: 'B', emoji: '🥛', cena: 'Um único copo, no mesmo momento.', frase: 'The glass is full and empty.', perg: 'Quais palavras se contradizem?', opts: [{ t: 'full e empty', ok: 1 }, { t: 'glass e full' }, { t: 'is e and' }, { t: 'glass e empty' }], expl: 'Full (cheio) e empty (vazio) não podem ser verdade ao mesmo tempo para o mesmo copo. Em momentos diferentes, tudo bem.', ws: ['full', 'empty'] },
  { tipo: 'B', emoji: '🚪', cena: 'Uma única porta, no mesmo momento.', frase: 'The door is open and closed.', perg: 'Quais palavras se contradizem?', opts: [{ t: 'door e open' }, { t: 'open e closed', ok: 1 }, { t: 'is e and' }, { t: 'door e closed' }], expl: 'Open (aberta) e closed (fechada) descrevem condições que se excluem: a mesma porta não está nas duas ao mesmo tempo.', ws: ['open', 'closed'] },
  { tipo: 'B', emoji: '🛏️', cena: 'Um único quarto, no mesmo momento.', frase: 'The room is dark and bright.', perg: 'Quais palavras se contradizem?', opts: [{ t: 'room e dark' }, { t: 'is e and' }, { t: 'dark e bright', ok: 1 }, { t: 'room e bright' }], expl: 'Dark (escuro) e bright (iluminado) se excluem para o mesmo quarto no mesmo momento.', ws: ['dark', 'bright'] },
  { tipo: 'C', emoji: '🍎', cena: 'Imagem: duas maçãs pequenas, uma vermelha e uma verde.', frase: 'The apple is small.', perg: 'O que falta nessa descrição?', opts: [{ t: 'Nada: a frase está completa.' }, { t: 'Não diz qual das duas maçãs: falta algo que diferencie, como red ou green.', ok: 1 }, { t: 'Falta o verbo.' }, { t: 'A frase está gramaticalmente errada.' }], expl: 'A frase pode até ser verdadeira, mas as duas maçãs são pequenas. Sem red ou green, não dá para saber de qual se fala.', ws: ['small', 'red', 'green'] },
  { tipo: 'C', emoji: '🚪', cena: 'Imagem: duas portas velhas, uma aberta e uma fechada.', frase: 'The old door is open.', perg: 'Esta frase identifica claramente a porta?', opts: [{ t: 'Sim: open diferencia a porta aberta da fechada.', ok: 1 }, { t: 'Não: old não diz nada.' }, { t: 'Não: falta o artigo.' }, { t: 'Não: precisa de mais um adjetivo.' }], expl: 'As duas portas são velhas, então old não separa uma da outra. Mas open separa: só uma está aberta. A frase identifica a porta.', ws: ['open', 'old'] },
  { tipo: 'D', emoji: '🏚️', cena: 'Frase original: The old house is dark.', frase: 'The old house is dark.', perg: 'Qual frase acrescenta informação sem mudar o significado original?', opts: [{ t: 'The old house is dark and quiet.', ok: 1 }, { t: 'The old house is bright and quiet.' }, { t: 'The new house is dark.' }, { t: 'The old house is not dark.' }], expl: 'Acrescentar and quiet inclui uma informação nova e mantém old e dark. As outras opções trocam ou negam algo da frase original.', ws: ['old', 'dark', 'quiet'] },
  { tipo: 'D', emoji: '👦', cena: 'Frase original: The tired boy is hungry.', frase: 'The tired boy is hungry.', perg: 'Qual frase acrescenta informação sem mudar o significado original?', opts: [{ t: 'The rested boy is hungry.' }, { t: 'The tired boy is full.' }, { t: 'The tired boy is hungry and sad.', ok: 1 }, { t: 'The tired boy is not hungry.' }], expl: 'Acrescentar and sad preserva tired e hungry. As outras versões mudam o estado do menino.', ws: ['tired', 'hungry', 'sad'] },
  { tipo: 'E', emoji: '🐘', cena: 'Imagem: um elefante enorme e pesado.', frase: 'The small elephant is heavy.', perg: 'Qual é a versão corrigida?', opts: [{ t: 'The big elephant is heavy.', ok: 1 }, { t: 'The small elephant is light.' }, { t: 'The big elephant is light.' }, { t: 'The elephant small is heavy.' }], expl: 'Pela imagem, o elefante é big e heavy. O erro estava só em small; o resto da frase já estava certo.', ws: ['big', 'heavy', 'small'] },
  { tipo: 'E', emoji: '🥛', cena: 'Imagem: um copo sem nada dentro.', frase: 'The glass is full.', perg: 'Qual é a versão corrigida?', opts: [{ t: 'The glass is empty.', ok: 1 }, { t: 'The glass is dirty.' }, { t: 'The glass is not empty.' }, { t: 'The empty is glass.' }], expl: 'O copo não tem nada dentro, então a característica certa é empty. A estrutura da frase já estava correta.', ws: ['empty', 'full'] },
  { tipo: 'F', emoji: '🏚️', cena: 'Imagem: uma casa antiga de pedra, cercada de flores.', frase: 'The house is beautiful.', perg: 'Esta descrição está errada?', opts: [{ t: 'Não: é uma interpretação possível, e as pistas (pedra, flores) a sustentam.', ok: 1 }, { t: 'Sim: o certo seria ugly.' }, { t: 'Sim: falta o artigo.' }, { t: 'Sim: beautiful só vale para pessoas.' }], expl: 'Beautiful depende de quem olha, e a imagem tem pistas a favor. O jogo não marca como erro uma descrição que o contexto permite. Old ou stone também seriam boas escolhas.', ws: ['beautiful', 'old'] },
];

// Oficina de descrições — Parte 1: Construção (mesmo formato da Fase 4, avaliado pelas mesmas regras)
const MMJ_F5_CONSTRUCAO = [
  {
    id: 'd1', tema: 'A casa antiga', intencao: 'Descreva uma casa antiga e grande.',
    apoio: ['The', 'house', 'old', 'big', 'is', 'small', 'new'],
    nucleo: [
      { re: /\bhouse\b/, dica: 'Falta a coisa descrita: a casa (house).' },
      { re: /\b(is|was)\b/, dica: 'Falta o verbo BE: "The house IS big".' },
      { re: /\bold\b/, dica: 'Falta dizer que ela é antiga: old.' },
      { re: /\b(big|large)\b/, dica: 'Falta dizer que ela é grande: big.' },
    ],
    erros: [
      { re: /\bhouse (old|big|large|new|small)\b/, tipo: 'gramática', msg: 'O adjetivo vem ANTES do substantivo: "old house", não "house old".' },
      { re: /\b(small|new)\b/, tipo: 'sentido', msg: 'A proposta pede uma casa antiga e grande: small e new dizem o contrário.' },
    ],
    detalhes: [
      { re: /\b(beautiful|dark|quiet|strange|empty|wooden)\b/, label: 'mais uma característica' },
      { re: /\b(in|near|at|behind) the\b/, label: 'um detalhe de lugar' },
    ],
    sugestao: 'The old house is big.', expansao: 'The old house is big and quiet.',
    trabalha: 'verbo BE e dois adjetivos antes e depois do substantivo.',
  },
  {
    id: 'd2', tema: 'O menino cansado', intencao: 'Descreva um menino cansado e triste.',
    apoio: ['The', 'boy', 'tired', 'sad', 'is', 'happy', 'and'],
    nucleo: [
      { re: /\bboy\b/, dica: 'Falta a pessoa descrita: o menino (boy).' },
      { re: /\b(is|was)\b/, dica: 'Falta o verbo BE: "The boy IS sad".' },
      { re: /\btired\b/, dica: 'Falta dizer que ele está cansado: tired.' },
      { re: /\b(sad|unhappy)\b/, dica: 'Falta dizer que ele está triste: sad.' },
    ],
    erros: [
      { re: /\bboy (tired|sad)\b/, tipo: 'gramática', msg: 'O adjetivo vem ANTES do substantivo: "tired boy", não "boy tired".' },
      { re: /\bhappy\b/, tipo: 'sentido', msg: 'A proposta pede um menino triste: happy diz o contrário.' },
      { re: /\b(are)\b/, tipo: 'gramática', msg: 'Um só menino pede "is", não "are".' },
    ],
    detalhes: [
      { re: /\b(hungry|thirsty|quiet|lonely|small)\b/, label: 'mais um estado ou característica' },
      { re: /\b(at|in|on) (the )?(home|school|door|room|street|house)\b/, label: 'um detalhe de lugar' },
    ],
    sugestao: 'The tired boy is sad.', expansao: 'The tired boy is sad and hungry.',
    trabalha: 'estados juntos e adjetivo antes do substantivo.',
  },
  {
    id: 'd3', tema: 'A maçã', intencao: 'Descreva uma maçã vermelha e pequena.',
    apoio: ['The', 'apple', 'red', 'small', 'is', 'green', 'big'],
    nucleo: [
      { re: /\bapple\b/, dica: 'Falta a coisa descrita: a maçã (apple).' },
      { re: /\b(is|was)\b/, dica: 'Falta o verbo BE: "The apple IS small".' },
      { re: /\bred\b/, dica: 'Falta a cor: red.' },
      { re: /\bsmall\b/, dica: 'Falta o tamanho: small.' },
    ],
    erros: [
      { re: /\bapple (red|small)\b/, tipo: 'gramática', msg: 'O adjetivo vem ANTES do substantivo: "red apple", não "apple red".' },
      { re: /\b(green|big)\b/, tipo: 'sentido', msg: 'A proposta pede uma maçã vermelha e pequena: green e big dizem outra coisa.' },
    ],
    detalhes: [
      { re: /\b(fresh|sweet|juicy|shiny)\b/, label: 'mais uma característica' },
      { re: /\b(on|in|under) the\b/, label: 'um detalhe de lugar' },
    ],
    sugestao: 'The red apple is small.', expansao: 'The red apple is small and fresh.',
    trabalha: 'cor e tamanho juntos, com a ordem certa.',
  },
  {
    id: 'd4', tema: 'O vaso quebrado', intencao: 'Descreva um vaso antigo que está quebrado.',
    apoio: ['The', 'vase', 'old', 'broken', 'is', 'new', 'and'],
    nucleo: [
      { re: /\bvase\b/, dica: 'Falta a coisa descrita: o vaso (vase).' },
      { re: /\b(is|was)\b/, dica: 'Falta o verbo BE: "The vase IS broken".' },
      { re: /\b(old|ancient)\b/, dica: 'Falta dizer que ele é antigo: old.' },
      { re: /\bbroken\b/, dica: 'Falta dizer que ele está quebrado: broken.' },
    ],
    erros: [
      { re: /\bvase (old|ancient|broken)\b/, tipo: 'gramática', msg: 'O adjetivo vem ANTES do substantivo: "old vase", não "vase old".' },
      { re: /\bnew\b/, tipo: 'sentido', msg: 'A proposta pede um vaso antigo: new diz o contrário.' },
    ],
    detalhes: [
      { re: /\b(beautiful|small|heavy|dirty|empty)\b/, label: 'mais uma característica' },
      { re: /\b(on|under|near) the\b/, label: 'um detalhe de lugar' },
    ],
    sugestao: 'The old vase is broken.', expansao: 'The old vase is broken and dirty.',
    trabalha: 'característica (old) e estado (broken) na mesma frase.',
  },
  {
    id: 'd5', tema: 'O quarto estranho', intencao: 'Descreva um quarto estranho, escuro e silencioso.',
    apoio: ['The', 'room', 'strange', 'dark', 'quiet', 'is', 'and', 'noisy'],
    nucleo: [
      { re: /\broom\b/, dica: 'Falta o lugar descrito: o quarto (room).' },
      { re: /\b(is|was)\b/, dica: 'Falta o verbo BE: "The room IS dark".' },
      { re: /\bstrange\b/, dica: 'Falta dizer que ele é estranho: strange.' },
      { re: /\bdark\b/, dica: 'Falta dizer que ele está escuro: dark.' },
      { re: /\b(quiet|silent)\b/, dica: 'Falta dizer que ele está silencioso: quiet.' },
    ],
    erros: [
      { re: /\broom (strange|dark|quiet)\b/, tipo: 'gramática', msg: 'O adjetivo vem ANTES do substantivo: "strange room", não "room strange".' },
      { re: /\bnoisy\b/, tipo: 'sentido', msg: 'A proposta pede um quarto silencioso: noisy diz o contrário.' },
    ],
    detalhes: [
      { re: /\b(old|cold|empty|small|big)\b/, label: 'mais uma característica' },
      { re: /\b(in|at|inside) the (house|night|dark|darkness)\b/, label: 'um detalhe de lugar ou tempo' },
    ],
    sugestao: 'The strange room is dark and quiet.', expansao: 'The strange room is dark and quiet at night.',
    trabalha: 'característica e estados combinados com and.',
  },
];

// Oficina de descrições — Parte 2: Expressão
const MMJ_F5_EXPRESSAO = [
  {
    id: 'e1', nivel: 'Descrição simples (com apoio)', proposta: 'Descreva uma casa abandonada: como ela é.',
    apoio: ['old', 'abandoned', 'dark', 'house', 'big', 'is'],
    grupos: [
      { nome: 'o lugar', re: /\b(house|home|building|place|room|cottage)\b/ },
      { nome: 'como ele é', re: /\b(old|abandoned|dark|strange|quiet|empty|broken|big|large|ugly|dirty|silent|ancient)\b/ },
    ],
    minPalavras: 3, minFrases: 1,
    sugestao: 'The old house is big and abandoned.',
  },
  {
    id: 'e2', nivel: 'Duas frases relacionadas', proposta: 'Descreva uma casa abandonada: diga como ela é e como está o ambiente ao redor.',
    apoio: ['old', 'abandoned', 'dark', 'strange', 'quiet', 'large'],
    grupos: [
      { nome: 'o lugar', re: /\b(house|home|building|place|room|cottage)\b/ },
      { nome: 'como ele é', re: /\b(old|abandoned|dark|strange|quiet|empty|broken|big|large|ugly|dirty|silent|ancient)\b/ },
      { nome: 'o ambiente ao redor', re: /\b(quiet|silent|dark|cold|strange|empty|wind|trees?|garden|street|night|forest|road)\b/ },
    ],
    minPalavras: 6, minFrases: 2,
    sugestao: 'The house is old and abandoned. The garden is dark and quiet.',
  },
  {
    id: 'e3', nivel: 'Uma pessoa e o seu estado', proposta: 'Descreva uma criança e conte como ela está depois de um dia na escola.',
    apoio: ['tired', 'hungry', 'happy', 'boy', 'girl'],
    grupos: [
      { nome: 'a pessoa', re: /\b(boy|girl|child|kid|student|he|she)\b/ },
      { nome: 'o estado dela', re: /\b(tired|hungry|happy|sad|thirsty|sleepy|angry|afraid|rested)\b/ },
    ],
    minPalavras: 4, minFrases: 1,
    sugestao: 'The girl is tired and hungry after school.',
  },
  {
    id: 'e4', nivel: 'Uma situação completa', proposta: 'Descreva a cozinha de manhã: quem está lá, como essa pessoa está e o que há na mesa.',
    apoio: ['kitchen', 'table', 'mother', 'bread', 'hungry'],
    grupos: [
      { nome: 'o lugar', re: /\b(kitchen|house|home|room)\b/ },
      { nome: 'a pessoa', re: /\b(mother|father|boy|girl|child|man|woman|grandmother|grandfather|brother|sister|he|she)\b/ },
      { nome: 'o estado ou a característica', re: /\b(hungry|tired|happy|sad|thirsty|sleepy|empty|full|fresh|hot|cold|big|small|old|clean|dirty)\b/ },
      { nome: 'o que há na mesa', re: /\b(table|bread|milk|apple|cup|glass|plate|coffee|rice|water)\b/ },
    ],
    minPalavras: 8, minFrases: 2,
    sugestao: 'The kitchen is bright. The hungry boy is at the large table. The bread is fresh.',
  },
  {
    id: 'e5', nivel: 'Sem palavras de apoio', proposta: 'Escreva um pequeno texto sobre um lugar estranho que você visitou: como ele era e como você se sentiu.',
    apoio: [],
    grupos: [
      { nome: 'o lugar', re: /\b(house|room|place|building|forest|street|city|town|village|hotel|school|hospital|church|castle|park|garden)\b/ },
      { nome: 'como ele era', re: /\b(strange|dark|old|quiet|big|small|empty|noisy|ugly|beautiful|cold|dirty|abandoned)\b/ },
      { nome: 'como você se sentiu', re: /\b(afraid|scared|happy|tired|sad|angry|nervous|calm|curious|surprised)\b/ },
    ],
    minPalavras: 8, minFrases: 2,
    sugestao: 'The place was strange and dark. I was afraid, but I was also curious.',
  },
];

// Índices de apoio
const MMJ_F5_IDX = {};
MMJ_F5_PALAVRAS.forEach((p) => { MMJ_F5_IDX[p.en] = p; });
const MMJ_F5_IDX_ENTES = {};
MMJ_F5_ENTES.forEach((e) => { MMJ_F5_IDX_ENTES[e.en] = e; });
