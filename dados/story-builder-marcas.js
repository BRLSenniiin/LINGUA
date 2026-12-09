// ════════════════════════════════════════════════════════════════════
// STORY BUILDER — PONTOS DE DIFICULDADE SUBLINHADOS (inglês + português)
// Formato: SB_MARCAS[id do caso][id do nó] = [ [trecho em inglês, trecho em português], ... ]
// Nos cards e finais, js/story-builder-motor.js sublinha cada trecho e usa a mesma cor
// no par, para ligar o inglês à tradução. Os trechos precisam ser cópias exatas do textEN
// e do textPT do nó. Nó que não está aqui (ou com lista vazia) não recebe sublinhado.
// ════════════════════════════════════════════════════════════════════
const SB_MARCAS = {
 "fugitivo_01": {
  "p2_card_storm": [
   [
    "than I've seen in years",
    "do que eu vejo há anos"
   ]
  ],
  "p3_card_people": [
   [
    "The people here seem strange",
    "As pessoas aqui parecem estranhas"
   ]
  ],
  "p3_card_paintings": [
   [
    "in the paintings",
    "nas pinturas"
   ]
  ],
  "p4_card_bartender": [
   [
    "he reminds me of someone",
    "ele me lembra alguém"
   ]
  ],
  "p4_card_people": [
   [
    "there's something off",
    "há algo errado"
   ]
  ],
  "p4_card_paintings": [
   [
    "continue to disrupt",
    "continuam perturbando"
   ]
  ],
  "p4_card_wrong": [
   [
    "the whole time",
    "desde o início"
   ]
  ],
  "p5_wrong_bartender": [
   [
    "That's pretty much it",
    "That's pretty much it"
   ]
  ],
  "p5_wrong_people": [
   [
    "Yes, that's true",
    "Yes, that's true"
   ]
  ],
  "p5_end_paintings": [
   [
    "perhaps you'll never see her again",
    "talvez nunca a veja de novo"
   ]
  ],
  "p6_recap_A1": [
   [
    "Everything's in order",
    "Tudo está em ordem"
   ],
   [
    "Considering the timing",
    "Dado o momento"
   ]
  ],
  "p6_recap_A2": [
   [
    "I shouldn't have done that",
    "não deveria ter feito isso"
   ]
  ],
  "p6_recap_B": [
   [
    "In case anyone asks",
    "Caso alguém pergunte"
   ]
  ],
  "p6_card_A1": [
   [
    "I noticed the movement beforehand",
    "percebi o movimento com antecedência"
   ]
  ],
  "p6_card_A2": [
   [
    "out of his line of sight",
    "fora do campo de visão dele"
   ]
  ],
  "p6_card_B": [
   [
    "wrench the knife from his grip",
    "arranco a faca do punho dele"
   ],
   [
    "sinking his teeth into my arm",
    "cravando os dentes no meu braço"
   ]
  ],
  "p7_final_A1_1": [
   [
    "that was the end of his escape",
    "esse foi o fim da fuga dele"
   ]
  ],
  "p7_final_A1_2": [
   [
    "Right after the shot",
    "Logo após o tiro"
   ]
  ],
  "p7_final_A2_1": [
   [
    "ended up going",
    "acabou indo"
   ]
  ],
  "p7_final_A2_3": [
   [
    "went straight from there",
    "Fui direto dali"
   ]
  ],
  "p7_final_B_2": [
   [
    "is still considered a human being",
    "ainda é considerado um ser humano"
   ]
  ]
 },
 "beast_01": {
  "p2_card_lost": [
   [
    "I'm completely lost",
    "Estou completamente perdido"
   ]
  ],
  "p2_card_bearings": [
   [
    "I've lost my bearings",
    "I've lost my bearings"
   ],
   [
    "You've lost your orientation",
    "Perdeu a orientação"
   ]
  ],
  "p2_card_torch": [
   [
    "I cannot believe I am",
    "Não posso acreditar que estou"
   ]
  ],
  "p4_card_guide": [
   [
    "Is someone there?",
    "Tem alguém aí?"
   ]
  ],
  "p4_card_beast": [
   [
    "soft and stealthy",
    "suave e furtivo"
   ]
  ],
  "p4_card_tourist": [
   [
    "Another tourist?",
    "Outro turista?"
   ]
  ],
  "p5_card_wait": [
   [
    "destined for realisation",
    "destinada a se realizar"
   ]
  ],
  "p5_card_throw": [
   [
    "Wonderful to relate",
    "Maravilhoso de relatar"
   ]
  ],
  "p6_card": [
   [
    "faint and glimmering light",
    "brilho fraco e tremeluzente"
   ]
  ],
  "p7_final_truth": [
   [
    "had at one time been",
    "tinha em algum momento sido"
   ]
  ],
  "p7_final_away": [
   [
    "succeeded in its place",
    "tomaram seu lugar"
   ]
  ]
 },
 "sullivan_01": {
  "p4_card_records": [
   [
    "Those records",
    "Os registros"
   ]
  ],
  "p4_card_desalvo_info": [
   [
    "That's not a victim number",
    "não é número de vítima"
   ],
   [
    "That's the ceremony",
    "é a Cerimônia da Assunção"
   ]
  ]
 },
 "machine_01": {
  "p2_card_told": [
   [
    "I had been told",
    "Tinha me dito"
   ]
  ],
  "p2_card_air": [
   [
    "I can breathe it",
    "consigo respirá-lo"
   ]
  ],
  "p2_card_ground": [
   [
    "I can feel the ground",
    "Consigo sentir o chão"
   ]
  ],
  "p3_card_result": [
   [
    "made me feel something",
    "me fizeram sentir algo"
   ]
  ],
  "p4_card_wrong": [
   [
    "second-hand ideas",
    "ideias de segunda mão"
   ]
  ],
  "p5_card_hills": [
   [
    "refuse to be dragged",
    "recuso a ser arrastado"
   ]
  ],
  "p5_card_touch": [
   [
    "I will have touched",
    "terei tocado"
   ]
  ],
  "p5_card_witness": [
   [
    "I was here",
    "estive aqui"
   ]
  ],
  "p6_ending_hills": [
   [
    "he saw the hills",
    "ele viu as colinas"
   ]
  ],
  "p6_ending_witness": [
   [
    "standing on the grass",
    "de pé na grama"
   ]
  ]
 },
 "stalker_01": {
  "p2_card_nuts": [
   [
    "Watch where I throw",
    "Observem onde eu jogo"
   ]
  ],
  "p2_card_casual": [
   [
    "I've done this",
    "já fiz isso"
   ]
  ],
  "p2_card_visors": [
   [
    "The farther into the Zone",
    "Quanto mais fundo na Zona"
   ],
   [
    "the closer to heaven",
    "mais perto do céu"
   ]
  ],
  "p4_card_correct": [
   [
    "so far he almost falls",
    "tanto que quase cai"
   ]
  ],
  "p4_card_wrong": [
   [
    "if you read that correctly",
    "se você leu isso corretamente"
   ],
   [
    "you live",
    "você vive"
   ]
  ],
  "p5_card_left": [
   [
    "to the left",
    "para a esquerda"
   ]
  ],
  "p5_card_look": [
   [
    "should go the other way",
    "deveria ir para o outro lado"
   ]
  ],
  "p5_card_ahead": [
   [
    "You do not",
    "Você não"
   ]
  ],
  "p5_card_kirill": [
   [
    "trained to see",
    "treinados para ver"
   ]
  ],
  "p7_final_truth": [
   [
    "Every entry is the first entry",
    "Toda entrada é a primeira entrada"
   ]
  ],
  "p7_final_zone": [
   [
    "The Zone let us pass",
    "A Zona nos deixou passar"
   ]
  ]
 },
 "zsasz_01": {
  "p1_card_wind": [
   [
    "windows rattle",
    "janelas chacoalham"
   ]
  ],
  "p1_card_someone": [
   [
    "Someone is in the house",
    "Alguém está na casa"
   ]
  ],
  "p1_card_door": [
   [
    "I left the back door unlocked",
    "Deixei a porta dos fundos destrancada"
   ]
  ],
  "p2_card_drawer": [
   [
    "took out a knife",
    "pegou uma faca"
   ]
  ],
  "p2_card_drawer_wrong": [
   [
    "A drawer slides",
    "Uma drawer desliza"
   ],
   [
    "A cabinet is a cupboard",
    "Um cabinet é um armário"
   ],
   [
    "A shelf is a flat surface",
    "Uma shelf é uma superfície plana"
   ]
  ],
  "p3_zsasz_speaks": [
   [
    "That's very sensible of you",
    "Muito sensato da sua parte"
   ]
  ],
  "p3_card_result": [
   [
    "under the bed",
    "embaixo da cama"
   ]
  ],
  "p4_card_knock": [
   [
    "He knocks on the door frame",
    "Ele bate na moldura da porta"
   ]
  ],
  "p4_card_slide": [
   [
    "slides something metal",
    "desliza algo de metal"
   ]
  ],
  "p4_card_stands": [
   [
    "Completely still",
    "Completamente imóvel"
   ]
  ],
  "p5_card_shout": [
   [
    "Call the police",
    "Chame a polícia"
   ]
  ],
  "p6_ending_jump": [
   [
    "and drop",
    "e cai"
   ]
  ],
  "p6_ending_lamp": [
   [
    "you aimed for the face",
    "você mirou no rosto"
   ]
  ],
  "p6_ending_freeze": [
   [
    "You freeze",
    "Você congela"
   ]
  ]
 },
 "moby_01": {
  "p2_card_practical": [
   [
    "no point in getting worked up",
    "Não tem sentido ficar difícil"
   ]
  ],
  "p2_card_ask": [
   [
    "daily struggles",
    "o peso do dia"
   ]
  ],
  "p2_card_refuse": [
   [
    "truly cannot",
    "simplesmente não consegue"
   ],
   [
    "truly poor decision",
    "decisão verdadeiramente ruim"
   ]
  ],
  "p2_card_tired": [
   [
    "Prolly fine",
    "Provavelmente tá bem"
   ]
  ],
  "p3_card_result": [
   [
    "Lukewarm tea",
    "Chá morno"
   ]
  ],
  "p4_card_correct": [
   [
    "stay up",
    "fica acordado"
   ]
  ],
  "p4_card_wrong": [
   [
    "Stay up",
    "Stay up"
   ],
   [
    "staying up",
    "está acordado"
   ]
  ],
  "p5_card_yell": [
   [
    "such kind words",
    "palavras tão gentis"
   ]
  ],
  "p5_card_still": [
   [
    "might end up being fine",
    "pode acabar ficando bem"
   ]
  ],
  "p7_final_friends": [
   [
    "Does this mean we sail together",
    "Isso significa que vamos navegar juntos"
   ]
  ],
  "p7_final_honest": [
   [
    "will be able to handle",
    "conseguirei lidar"
   ]
  ],
  "p7_final_through": [
   [
    "been through",
    "passou por"
   ]
  ]
 },
 "pinocchio_01": {
  "p1_card_port": [
   [
    "You've seen quite a bit",
    "Você já viu muita coisa"
   ]
  ],
  "p1_card_trick": [
   [
    "Perhaps it is a trick",
    "Talvez seja um truque"
   ]
  ],
  "p1_card_dream": [
   [
    "might be dreaming",
    "Talvez você esteja sonhando"
   ]
  ],
  "p2_card_follow": [
   [
    "I've had a very bad morning",
    "Tive uma manhã muito ruim"
   ],
   [
    "were watching",
    "estava olhando"
   ]
  ],
  "p2_card_stay": [
   [
    "Sure, you're curious",
    "Claro que está curioso"
   ],
   [
    "I notice though",
    "Percebi, porém"
   ]
  ],
  "p2_card_wave": [
   [
    "Come over here",
    "Vem até aqui"
   ],
   [
    "as well",
    "também"
   ]
  ],
  "p3_card_result": [
   [
    "must've been garnering",
    "Devo ter reunido"
   ],
   [
    "didn't mean to",
    "Não foi minha intenção"
   ]
  ],
  "p4_card_correct": [
   [
    "I've never even seen",
    "Nunca nem vi"
   ],
   [
    "never even made it",
    "Nem consegui chegar"
   ]
  ],
  "p4_card_wrong": [
   [
    "never even been inside",
    "never even been inside"
   ],
   [
    "perhaps sensing",
    "talvez sentindo"
   ]
  ],
  "p5_card_response": [
   [
    "look forward to trying",
    "estou com vontade de tentar"
   ],
   [
    "overcome",
    "superou"
   ],
   [
    "keep you here",
    "te prender aqui"
   ]
  ],
  "p6_card_nice": [
   [
    "Must've been nice",
    "Deve ter sido bom"
   ],
   [
    "a little bit",
    "um pouquinho"
   ]
  ],
  "p6_card_chase": [
   [
    "look forward to nothing",
    "não espera nada"
   ],
   [
    "quite a bit",
    "bastante tempo"
   ]
  ],
  "p6_card_own": [
   [
    "your own purposes",
    "seus próprios objetivos"
   ],
   [
    "Not even once",
    "Nem uma vez sequer"
   ]
  ]
 }
};
