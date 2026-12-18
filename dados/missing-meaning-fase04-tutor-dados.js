// ═══════════════════════════════════════════════════════════════════
// MISSING MEANING — FASE 04 — TUTOR DE FRASES (dados)
//
// O tutor (js/missing-meaning-fase04-tutor.js) explica cada frase que você escreve na Oficina de frases.
// Ele NÃO é inteligência artificial: lê a frase por REGRAS e por este GLOSSÁRIO. Por isso só afirma o
// que consegue verificar; palavra que não está aqui é marcada como "não conheço", nunca como errada.
//
// GLOSSÁRIO: uma palavra por linha, no formato   inglês|português|papel
//   papéis: art det pron be aux verbo subst adj adv prep conj neg quant
//   "subst/verbo" = a palavra pode ser os dois; vale o PRIMEIRO papel como principal.
//   Escreva só a forma-base (door, live, old): plurais, -s do verbo, -ed e -ing o tutor encontra sozinho.
//   Formas irregulares (heard, found, was...) entram como linhas próprias.
// Para ensinar uma palavra nova ao tutor: acrescente uma linha. Todos os substantivos das fases
// anteriores (objetos, alimentos, pessoas) entram sozinhos, vindos de MMJ_F4_PAL.
// ═══════════════════════════════════════════════════════════════════

const MMJ4T_GLOSSARIO = `
the|o, a, os, as|art
a|um, uma|art
an|um, uma (antes de vogal)|art
my|meu, minha|det
your|seu, sua, teu|det
his|dele|det
her|dela / a ela|det
its|dele, dela (coisa)|det
our|nosso|det
their|deles|det
this|este, isto|det
that|que / aquele, isso|conj/det
these|estes|det
those|aqueles|det
i|eu|pron
you|você|pron
he|ele|pron
she|ela|pron
it|ele, ela (coisa), isso|pron
we|nós|pron
they|eles, elas|pron
me|me, mim|pron
him|o, ele|pron
us|nos, nós|pron
them|os, eles|pron
someone|alguém|pron
somebody|alguém|pron
something|algo|pron
nothing|nada|pron
anything|qualquer coisa, algo|pron
anyone|qualquer pessoa|pron
everything|tudo|pron
everyone|todos|pron
everybody|todo mundo|pron
nobody|ninguém|pron
no one|ninguém|pron
am|sou, estou|be
is|é, está|be
are|são, estão, és|be
was|era, estava, foi|be
were|eram, estavam|be
be|ser, estar|be
been|sido, estado|be
do|fazer / auxiliar|aux
does|faz / auxiliar (ele, ela)|aux
did|fez / auxiliar do passado|aux
don't|não (do not)|aux
doesn't|não (does not)|aux
didn't|não (did not)|aux
can|poder, conseguir|aux
can't|não conseguir|aux
will|vai (futuro)|aux
would|faria|aux
could|poderia|aux
must|dever|aux
have|ter|verbo
has|tem (ele, ela)|verbo
had|tinha, teve|verbo
hear|ouvir|verbo
heard|ouvi, ouviu (passado de hear)|verbo
see|ver|verbo
saw|vi, viu (passado de see)|verbo
find|encontrar|verbo
found|encontrei, encontrou (passado de find)|verbo
live|viver, morar|verbo
move|mover(-se)|verbo
open|abrir / aberto|verbo/adj
close|fechar|verbo
look|olhar, parecer|verbo
seem|parecer|verbo
know|saber, conhecer|verbo
knew|sabia, conheci (passado de know)|verbo
go|ir|verbo
went|fui, foi (passado de go)|verbo
come|vir|verbo
came|vim, veio (passado de come)|verbo
walk|andar, caminhar|verbo
run|correr|verbo
ran|correu (passado de run)|verbo
sit|sentar|verbo
stand|ficar em pé|verbo
stood|ficou em pé|verbo
sleep|dormir|verbo
slept|dormiu|verbo
read|ler|verbo
write|escrever|verbo
wrote|escreveu|verbo
eat|comer|verbo
ate|comeu|verbo
drink|beber|verbo
drank|bebeu|verbo
help|ajudar|verbo
visit|visitar|verbo
cook|cozinhar|verbo
wear|vestir, usar|verbo
wore|vestiu|verbo
play|jogar, brincar, tocar|verbo
take|pegar, levar|verbo
took|peguei, pegou|verbo
want|querer|verbo
need|precisar|verbo
think|pensar|verbo
thought|pensou, pensamento|verbo
feel|sentir|verbo
felt|sentiu|verbo
say|dizer|verbo
said|disse|verbo
tell|contar, dizer|verbo
told|contou|verbo
give|dar|verbo
gave|deu|verbo
make|fazer, criar|verbo
made|fez|verbo
hide|esconder|verbo
hid|escondeu|verbo
watch|assistir, observar|verbo
listen|escutar|verbo
sound|som / soar|subst/verbo
appear|aparecer|verbo
stay|ficar|verbo
call|chamar|verbo
get|conseguir, ficar|verbo
got|conseguiu|verbo
leave|sair, deixar|verbo
left|saiu, deixou|verbo
turn|virar|verbo
hold|segurar|verbo
bring|trazer|verbo
love|amar|verbo
like|como / gostar de|prep/verbo
wait|esperar|verbo
try|tentar|verbo
start|começar|verbo
end|fim / terminar|subst/verbo
knock|bater (à porta)|verbo
shine|brilhar|verbo
fall|cair|verbo
fell|caiu|verbo
break|quebrar|verbo
broke|quebrou|verbo
in|em, dentro de|prep
on|sobre, em|prep
at|em, a|prep
under|debaixo de|prep
beneath|debaixo de, sob|prep
below|abaixo de|prep
above|acima de|prep
behind|atrás de|prep
inside|dentro de|prep
outside|fora de|prep
between|entre|prep
near|perto de|prep
through|através de|prep
across|do outro lado de, por cima de|prep
around|ao redor de|prep
over|sobre, por cima de|prep
from|de, a partir de|prep
to|para, a|prep
of|de|prep
with|com|prep
without|sem|prep
by|por, ao lado de|prep
for|para, por|prep
about|sobre (assunto)|prep
after|depois de, depois|prep/conj
before|antes de, antes|prep/conj
during|durante|prep
into|para dentro de|prep
out|fora, para fora|prep
up|para cima|prep
down|para baixo|prep
along|ao longo de|prep
next|próximo|adj
and|e|conj
but|mas|conj
or|ou|conj
because|porque|conj
so|então, por isso, tão|conj
when|quando|conj
while|enquanto|conj
which|que, o qual|conj
who|quem, que (pessoa)|conj
what|o que|conj
where|onde|conj
why|por que|conj
how|como|conj
if|se|conj
as|como, tão|conj
than|do que|conj
then|então, depois|conj
there|ali, lá (there is = há)|adv
here|aqui|adv
no|nenhum, não|neg
not|não|neg
never|nunca|neg
some|algum, alguns|quant
any|algum, nenhum|quant
every|cada, todo|quant
all|todos, tudo|quant
one|um, uma|quant
two|dois|quant
three|três|quant
four|quatro|quant
many|muitos|quant
much|muito|quant
more|mais|quant
most|a maioria, mais|quant
other|outro|quant
another|outro|quant
each|cada|quant
very|muito|adv
too|também, demais|adv
also|também|adv
only|só, apenas|adv
just|apenas, só|adv
always|sempre|adv
sometimes|às vezes|adv
often|frequentemente|adv
now|agora|adv
today|hoje|adv
tonight|esta noite|adv
yesterday|ontem|adv
tomorrow|amanhã|adv
suddenly|de repente|adv
slowly|lentamente|adv
quickly|rapidamente|adv
quietly|em silêncio|adv
almost|quase|adv
nearly|quase|adv
again|de novo|adv
still|ainda|adv
ever|já, alguma vez|adv
last|último, passado|adj
old|antigo, velho|adj
ancient|antigo, ancestral|adj
new|novo|adj
strange|estranho|adj
dark|escuro|adj
mysterious|misterioso|adj
eerie|sinistro, arrepiante|adj
dreadful|terrível, assustador|adj
abandoned|abandonado|adj
silent|silencioso|adj
quiet|quieto, silencioso|adj
empty|vazio|adj
forgotten|esquecido|adj
hidden|escondido|adj
unknown|desconhecido|adj
secret|secreto|adj
big|grande|adj
small|pequeno|adj
little|pequeno, pouco|adj
long|longo, comprido|adj
tall|alto|adj
short|curto, baixo|adj
black|preto|adj
white|branco|adj
red|vermelho|adj
heavy|pesado|adj
wooden|de madeira|adj
dusty|empoeirado|adj
cold|frio|adj
hot|quente|adj
lonely|solitário|adj
broken|quebrado|adj
deserted|deserto|adj
beautiful|bonito, lindo|adj
ugly|feio|adj
happy|feliz|adj
sad|triste|adj
afraid|com medo|adj
hungry|com fome|adj
kind|gentil|adj
good|bom|adj
bad|ruim|adj
closed|fechado|adj
same|mesmo, igual|adj
different|diferente|adj
similar|parecido|adj
identical|idêntico|adj
equal|igual|adj
young|jovem|adj
late|tarde, atrasado|adj
early|cedo|adj
dead|morto|adj
alive|vivo|adj
sleepy|com sono|adj
loud|alto (som)|adj
soft|suave|adj
darker|mais escuro|adj
older|mais velho|adj
door|porta|subst
house|casa|subst
room|quarto, sala|subst
book|livro|subst
creature|criatura|subst
shadow|sombra|subst
whisper|sussurro / sussurrar|subst/verbo
darkness|escuridão|subst
noise|barulho, ruído|subst
night|noite|subst
day|dia|subst
morning|manhã|subst
light|luz / leve|subst/adj
window|janela|subst
voice|voz|subst
fear|medo|subst
key|chave|subst
box|caixa|subst
wall|parede|subst
floor|chão|subst
cellar|porão|subst
forest|floresta|subst
village|vila|subst
town|cidade|subst
street|rua|subst
church|igreja|subst
school|escola|subst
hospital|hospital|subst
hotel|hotel|subst
castle|castelo|subst
garden|jardim|subst
building|prédio, construção|subst
place|lugar|subst
thing|coisa|subst
monster|monstro|subst
animal|animal|subst
beast|fera|subst
being|ser (criatura)|subst
cat|gato|subst
dog|cachorro|subst
man|homem|subst
woman|mulher|subst
men|homens|subst
women|mulheres|subst
child|criança|subst
children|crianças|subst
friend|amigo, amiga|subst
people|pessoas|subst
eyes|olhos|subst
eye|olho|subst
hand|mão|subst
face|rosto|subst
bell|sino|subst
candle|vela|subst
lamp|abajur, lamparina|subst
bed|cama|subst
step|passo|subst
footsteps|passos|subst
footstep|passo|subst
scream|grito|subst
music|música|subst
story|história|subst
letter|carta|subst
word|palavra|subst
storm|tempestade|subst
rain|chuva|subst
wind|vento|subst
moon|lua|subst
sun|sol|subst
sky|céu|subst
water|água|subst
fire|fogo|subst
smoke|fumaça|subst
mirror|espelho|subst
stair|degrau|subst
stairs|escadas|subst
corridor|corredor|subst
attic|sótão|subst
kitchen|cozinha|subst
midnight|meia-noite|subst
silence|silêncio|subst
secret|segredo|subst
mystery|mistério|subst
ghost|fantasma|subst
spirit|espírito|subst
tree|árvore|subst
river|rio|subst
road|estrada|subst
path|caminho|subst
bridge|ponte|subst
`;

// Palavras de tempo/lugar que costumam abrir a frase seguidas de vírgula
const MMJ4T_ABRIDORES = ['last night', 'yesterday', 'tonight', 'this morning', 'one day', 'every night', 'suddenly', 'at night', 'in the night', 'in the morning', 'then'];

// Dicas por ideia faltante, na Expressão (id do desafio | nome do grupo)
const MMJ4T_DICAS_GRUPO = {
  'x1|o lugar': 'house, building, school, village, castle, hotel...',
  'x1|como ele parece': 'looks abandoned, looks empty, is silent, is old...',
  'x2|o que você ouviu': 'I heard... · I hear... · I could hear...',
  'x2|o som': 'noise, whisper, voice, steps, knock, scream...',
  'x2|quando (a noite)': 'at night · last night · during the night · in the dark',
  'x3|a criatura': 'creature, monster, animal, beast...',
  'x3|que ninguém conhece': 'that nobody knows · unknown · no one has seen it',
  'x3|uma característica ou ação': 'it has big eyes · it lives in... · it is tall and dark',
  'x4|a casa': 'the house, a house, this house...',
  'x4|o mistério': 'mysterious, old, strange, dark, silent, secret...',
  'x4|uma ação ou detalhe': 'there is a light · a shadow moves · I hear a voice · the door is open',
};

// Ferramentas (ids de MMJ_F4_FERRAMENTAS) para sugerir em cada desafio
const MMJ4T_SUGESTOES = {
  k1: ['and', 'inside'],
  k2: ['when', 'through'],
  k3: ['that', 'who'],
  k4: ['and', 'between'],
  k5: ['while', 'like'],
  x1: ['because', 'but'],
  x2: ['when', 'nobody'],
  x3: ['nobody', 'almost'],
  x4: ['there', 'but'],
};
