// Devocionais diários
export interface Devotional {
  id: string;
  date: string;
  title: string;
  verse: {
    book: string;
    chapter: number;
    verse: number;
    text: string;
  };
  reflection: string;
  prayer: string;
  application: string;
}

export const devotionals: Devotional[] = [
  {
    id: "dev-001",
    date: "2024-01-01",
    title: "O Pastor que Cuida",
    verse: {
      book: "Salmos",
      chapter: 23,
      verse: 1,
      text: "O Senhor é o meu pastor; nada me faltará.",
    },
    reflection:
      "Davi, que foi pastor antes de ser rei, conhecia bem o cuidado constante que um pastor dedica às suas ovelhas. Ele compreendeu que Deus cuida de nós da mesma forma — com atenção, provisão e amor incondicional. Quando declaramos que o Senhor é nosso pastor, reconhecemos nossa dependência dEle e nossa confiança em Sua provisão. Não é que não teremos dificuldades, mas que em meio a elas, nada essencial nos faltará.",
    prayer:
      "Senhor, obrigado por ser meu Pastor. Ajuda-me a confiar plenamente em Ti e a descansar na certeza de que Tu supres todas as minhas necessidades. Guia meus passos hoje. Amém.",
    application:
      "Faça uma lista de três áreas da sua vida onde você precisa confiar mais no cuidado de Deus. Ore sobre cada uma delas.",
  },
  {
    id: "dev-002",
    date: "2024-01-02",
    title: "Força que Vem do Alto",
    verse: {
      book: "Filipenses",
      chapter: 4,
      verse: 13,
      text: "Posso todas as coisas naquele que me fortalece.",
    },
    reflection:
      "Paulo escreveu estas palavras enquanto estava preso, enfrentando condições difíceis. Mesmo assim, declarou que podia todas as coisas — não por sua própria força, mas pela força que Cristo lhe dava. Este versículo não é uma promessa de sucesso mundano, mas uma declaração de suficiência espiritual. Em Cristo, temos a força para enfrentar qualquer circunstância com paz e propósito.",
    prayer:
      "Pai Celestial, reconheço que minha força é limitada. Derrama sobre mim Tua força para enfrentar os desafios de hoje. Que eu viva dependente de Ti. Amém.",
    application:
      "Identifique um desafio que você está enfrentando e medite: como a força de Cristo pode te ajudar a superá-lo?",
  },
  {
    id: "dev-003",
    date: "2024-01-03",
    title: "Confiança Inabalável",
    verse: {
      book: "Provérbios",
      chapter: 3,
      verse: 5,
      text: "Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento.",
    },
    reflection:
      "Vivemos em uma era que valoriza a independência e a razão humana. Porém, a sabedoria divina nos convida a um caminho diferente: confiar plenamente em Deus, mesmo quando não entendemos Seus caminhos. Isso não significa abandonar a razão, mas reconhecer que nossa perspectiva é limitada. O Senhor vê o quadro completo e Seus planos são sempre para o nosso bem.",
    prayer:
      "Senhor, perdoa-me pelas vezes em que confiei mais em minha sabedoria do que na Tua. Ensina-me a entregar cada decisão em Tuas mãos. Amém.",
    application:
      "Há alguma área da sua vida onde você está tentando controlar tudo? Entregue-a a Deus em oração hoje.",
  },
  {
    id: "dev-004",
    date: "2024-01-04",
    title: "Não Temas",
    verse: {
      book: "Isaías",
      chapter: 41,
      verse: 10,
      text: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a destra da minha justiça.",
    },
    reflection:
      "O medo é uma das emoções mais paralisantes que podemos experimentar. Mas Deus, conhecendo nossa fragilidade, repete inúmeras vezes nas Escrituras: 'Não temas'. A razão? Ele está conosco. Não enfrentamos nada sozinhos. O Deus Todo-Poderoso promete nos fortalecer, ajudar e sustentar. Que conforto saber que estamos seguros em Suas mãos!",
    prayer:
      "Deus de paz, quando o medo tentar me dominar, lembra-me de Tua presença constante. Tu és minha força e meu refúgio. Amém.",
    application:
      "Escreva Isaías 41:10 em um papel e coloque em um lugar visível. Memorize este versículo esta semana.",
  },
  {
    id: "dev-005",
    date: "2024-01-05",
    title: "Descanso para a Alma",
    verse: {
      book: "Mateus",
      chapter: 11,
      verse: 28,
      text: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",
    },
    reflection:
      "Jesus faz um convite amoroso a todos os que carregam pesos — sejam físicos, emocionais ou espirituais. Ele não promete remover todas as dificuldades, mas oferece algo maior: descanso para nossa alma. O alívio que Cristo oferece vem quando entregamos nossas cargas a Ele e aprendemos Seu caminho de mansidão e humildade.",
    prayer:
      "Jesus, trago a Ti meu cansaço e minhas preocupações. Recebo Teu convite de descanso e entrego minha vida em Tuas mãos. Amém.",
    application:
      "Reserve 10 minutos hoje para silêncio e oração. Entregue suas preocupações a Jesus, uma por uma.",
  },
  {
    id: "dev-006",
    date: "2024-01-06",
    title: "Paz que Transcende",
    verse: {
      book: "João",
      chapter: 14,
      verse: 27,
      text: "Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.",
    },
    reflection:
      "A paz que o mundo oferece é temporária e condicional — depende de circunstâncias favoráveis. Mas a paz de Cristo é diferente. Ela permanece mesmo em meio às tempestades, porque não depende do externo, mas da certeza interior de que Deus está no controle. Esta paz é um dom gratuito que Jesus deixou para cada um de nós.",
    prayer:
      "Senhor Jesus, obrigado pelo dom da Tua paz. Quando a ansiedade bater à porta, ajuda-me a lembrar que Tu já venceste o mundo. Amém.",
    application:
      "Pratique respirar profundamente e repetir: 'A paz de Cristo está em mim' sempre que sentir ansiedade hoje.",
  },
  {
    id: "dev-007",
    date: "2024-01-07",
    title: "Tudo Coopera para o Bem",
    verse: {
      book: "Romanos",
      chapter: 8,
      verse: 28,
      text: "E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.",
    },
    reflection:
      "Este é um dos versículos mais consoladores das Escrituras. Ele não diz que tudo o que acontece é bom, mas que Deus, em Sua soberania, pode usar todas as circunstâncias — mesmo as dolorosas — para realizar Seus bons propósitos em nossa vida. Quando amamos a Deus e nos submetemos ao Seu chamado, podemos confiar que nada é desperdiçado.",
    prayer:
      "Pai, mesmo quando não entendo, escolho confiar que Tu estás trabalhando em meu favor. Usa cada experiência para me moldar à imagem de Cristo. Amém.",
    application:
      "Pense em uma situação difícil do passado. Você consegue ver como Deus a usou para crescimento ou bênção?",
  },
  {
    id: "dev-008",
    date: "2024-01-08",
    title: "Alegria no Senhor",
    verse: {
      book: "Filipenses",
      chapter: 4,
      verse: 4,
      text: "Regozijai-vos sempre no Senhor; outra vez digo: regozijai-vos.",
    },
    reflection:
      "Paulo não sugere alegria — ele ordena! E ele sabia do que falava: escreveu essas palavras da prisão. A alegria cristã não depende das circunstâncias, mas está ancorada em quem Deus é e no que Ele fez por nós. Quando nossa fonte de alegria é o Senhor, ela não pode ser roubada por nenhuma tempestade.",
    prayer:
      "Senhor, ensina-me a encontrar minha alegria em Ti, não nas circunstâncias. Que meu coração transborde de gratidão pelo Teu amor. Amém.",
    application:
      "Liste três razões para se alegrar hoje, independentemente das dificuldades que você enfrenta.",
  },
  {
    id: "dev-009",
    date: "2024-01-09",
    title: "O Bom Pastor",
    verse: {
      book: "João",
      chapter: 10,
      verse: 11,
      text: "Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.",
    },
    reflection:
      "Jesus não é apenas um pastor — Ele é o BOM Pastor. A diferença? Ele deu Sua vida por nós. Enquanto um mercenário foge do perigo, Jesus enfrentou a cruz para nos salvar. Seu amor por nós é tão profundo que nenhum sacrifício foi grande demais. Quando nos sentimos perdidos ou ameaçados, podemos confiar que nosso Pastor nos protege.",
    prayer:
      "Jesus, meu Bom Pastor, obrigado por dar Tua vida por mim. Ajuda-me a ouvir Tua voz e seguir Teus passos hoje. Amém.",
    application:
      "Reflita: você está ouvindo a voz do Bom Pastor ou sendo distraído por outras vozes?",
  },
  {
    id: "dev-010",
    date: "2024-01-10",
    title: "Luz do Mundo",
    verse: {
      book: "João",
      chapter: 8,
      verse: 12,
      text: "Eu sou a luz do mundo; quem me segue não andará em trevas, mas terá a luz da vida.",
    },
    reflection:
      "Em um mundo cheio de confusão e escuridão, Jesus se apresenta como a luz. Seguir a Cristo significa sair das trevas da ignorância, do pecado e do medo, para caminhar na clareza, verdade e esperança. A luz de Cristo não apenas ilumina nosso caminho, mas também nos transforma para sermos luz para outros.",
    prayer:
      "Senhor Jesus, Tu és minha luz. Guia-me pelos caminhos de justiça e faze de mim uma luz para aqueles ao meu redor. Amém.",
    application:
      "Como você pode ser luz para alguém hoje? Pense em uma ação concreta de bondade ou encorajamento.",
  },
  {
    id: "dev-011",
    date: "2024-01-11",
    title: "Novidade de Vida",
    verse: {
      book: "2 Coríntios",
      chapter: 5,
      verse: 17,
      text: "Assim que, se alguém está em Cristo, nova criatura é: as coisas velhas já passaram; eis que tudo se fez novo.",
    },
    reflection:
      "Em Cristo, não somos reformados — somos recriados! O passado, com seus erros e vergonhas, não define mais quem somos. Temos uma nova identidade, um novo propósito e um novo futuro. Cada dia é uma oportunidade de viver essa novidade de vida que Cristo nos deu.",
    prayer:
      "Pai, obrigado por me fazer nova criatura em Cristo. Ajuda-me a viver de acordo com minha nova identidade e a deixar para trás o que ficou no passado. Amém.",
    application:
      "Há algum peso do passado que você ainda carrega? Entregue-o a Deus hoje e receba Sua graça renovadora.",
  },
  {
    id: "dev-012",
    date: "2024-01-12",
    title: "Fidelidade de Deus",
    verse: {
      book: "Lamentações",
      chapter: 3,
      verse: 23,
      text: "Novas são cada manhã; grande é a tua fidelidade.",
    },
    reflection:
      "Jeremias escreveu essas palavras em meio à destruição de Jerusalém. Mesmo na dor, ele reconheceu a fidelidade de Deus. Cada novo dia é uma prova do amor constante do Senhor. Suas misericórdias são renovadas todas as manhãs — não importa o que ontem trouxe, hoje é um novo começo.",
    prayer:
      "Senhor, obrigado por Tua fidelidade que nunca falha. Ajuda-me a começar cada dia com gratidão por Tuas misericórdias renovadas. Amém.",
    application:
      "Comece amanhã agradecendo a Deus por Sua fidelidade antes de qualquer outra atividade.",
  },
  {
    id: "dev-013",
    date: "2024-01-13",
    title: "O Amor de Deus",
    verse: {
      book: "Romanos",
      chapter: 5,
      verse: 8,
      text: "Mas Deus prova o seu amor para conosco em que Cristo morreu por nós, sendo nós ainda pecadores.",
    },
    reflection:
      "O amor humano geralmente é condicional — amamos quem nos ama de volta. Mas o amor de Deus é radicalmente diferente. Ele nos amou primeiro, quando ainda éramos Seus inimigos. A cruz é a prova definitiva desse amor. Não há nada que possamos fazer para merecer esse amor — e nada que possamos fazer para perdê-lo.",
    prayer:
      "Pai, obrigado por me amar mesmo quando eu não merecia. Ajuda-me a viver na segurança desse amor e a compartilhá-lo com outros. Amém.",
    application:
      "Medite na cruz hoje. Permita que o amor de Deus demonstrado ali transforme como você vê a si mesmo e aos outros.",
  },
  {
    id: "dev-014",
    date: "2024-01-14",
    title: "Sabedoria Celestial",
    verse: {
      book: "Tiago",
      chapter: 1,
      verse: 5,
      text: "E, se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente e não o lança em rosto; e ser-lhe-á dada.",
    },
    reflection:
      "Enfrentamos decisões difíceis todos os dias. A boa notícia é que Deus oferece sabedoria generosamente a quem pede. Ele não nos critica por não saber — Ele nos convida a buscar Sua direção. A sabedoria divina nos ajuda a ver além do imediato e a tomar decisões que honram a Deus.",
    prayer:
      "Senhor, preciso de Tua sabedoria. Ilumina minha mente e direciona meus passos para que eu tome decisões que Te glorifiquem. Amém.",
    application:
      "Há uma decisão importante que você precisa tomar? Dedique tempo específico para pedir a sabedoria de Deus sobre ela.",
  },
  {
    id: "dev-015",
    date: "2024-01-15",
    title: "Perdão e Graça",
    verse: { book: "1 João", chapter: 1, verse: 9, text: "Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados, e nos purificar de toda a injustiça." },
    reflection: "O peso da culpa pode nos afastar de Deus, mas Ele criou um caminho de volta: a confissão. Não precisamos esconder nossos erros; podemos trazê-los à luz. Quando somos honestos com Deus, encontramos não condenação, mas purificação e um novo começo.",
    prayer: "Pai, confesso minhas falhas diante de Ti. Obrigado porque Teu perdão é maior que meus erros. Purifica meu coração. Amém.",
    application: "Existe algo que você precisa confessar a Deus? Tire um momento agora para fazer isso e receba Seu perdão.",
  },
  {
    id: "dev-016",
    date: "2024-01-16",
    title: "O Cuidado nos Detalhes",
    verse: { book: "Lucas", chapter: 12, verse: 7, text: "Até os cabelos da vossa cabeça estão todos contados. Não temais pois; mais valeis vós do que muitos passarinhos." },
    reflection: "Às vezes pensamos que Deus só se importa com as 'grandes coisas', mas Jesus nos lembra que o Pai conhece os mínimos detalhes sobre nós. Se Ele cuida das aves e das flores, quanto mais cuidará de nós, Seus filhos amados? Não precisamos viver ansiosos.",
    prayer: "Senhor, ajuda-me a descansar no Teu cuidado detalhado. Tu me conheces melhor do que eu mesmo. Eu confio em Ti. Amém.",
    application: "Quando sentir ansiedade por pequenos detalhes hoje, lembre-se: Deus conta até os fios de cabelo.",
  },
  {
    id: "dev-017",
    date: "2024-01-17",
    title: "Semente da Palavra",
    verse: { book: "Lucas", chapter: 8, verse: 15, text: "E a que caiu em boa terra, esses são os que, ouvindo a palavra, a conservam num coração honesto e bom, e dão fruto com perseverança." },
    reflection: "Nosso coração é como um solo. Para que a Palavra de Deus produza frutos em nós, precisamos cultivá-lo com honestidade e bondade. Não basta ouvir; é preciso reter e perseverar. O fruto vem com o tempo, através da constância em permanecer ligado a Jesus.",
    prayer: "Senhor, prepara o solo do meu coração. Que eu não seja apenas ouvinte, mas praticante da Tua Palavra, dando frutos para Teu Reino. Amém.",
    application: "O que você tem feito para 'cultivar' seu coração? Leitura, oração, jejum? Escolha uma prática para reforçar hoje.",
  },
  {
    id: "dev-018",
    date: "2024-01-18",
    title: "Refúgio Seguro",
    verse: { book: "Salmos", chapter: 46, verse: 1, text: "Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia." },
    reflection: "Refúgio é um lugar de proteção contra a tempestade. Fortaleza é um lugar de defesa contra ataques. Deus é ambos para nós. Ele não é um socorro distante ou atrasado, mas 'bem presente'. Nos momentos de angústia, não precisamos correr para longe, mas correr para Ele.",
    prayer: "Deus, Tu és meu abrigo seguro. Quando o mundo ao meu redor tremer, eu me esconderei em Ti. Obrigado por estares sempre presente. Amém.",
    application: "Em momentos de estresse hoje, visualize-se entrando em uma fortaleza segura — a presença de Deus.",
  },
  {
    id: "dev-019",
    date: "2024-01-19",
    title: "Caminho da Humildade",
    verse: { book: "Tiago", chapter: 4, verse: 10, text: "Humilhai-vos perante o Senhor, e ele vos exaltará." },
    reflection: "O mundo nos diz para nos auto-promovermos, mas o Reino de Deus funciona de forma oposta: o caminho para cima é para baixo. A humildade não é pensar menos de si mesmo, mas pensar menos em si mesmo e mais em Deus e nos outros. É na dependência que encontramos a verdadeira honra.",
    prayer: "Senhor, livra-me do orgulho. Ensina-me a mansidão e a humildade de Cristo. Que a minha vida aponte para Ti, não para mim. Amém.",
    application: "Procure uma oportunidade hoje de servir alguém sem esperar reconhecimento ou aplausos.",
  },
  {
    id: "dev-020",
    date: "2024-01-20",
    title: "Amor Fraternal",
    verse: { book: "Romanos", chapter: 12, verse: 10, text: "Amai-vos cordialmente uns aos outros com amor fraternal, preferindo-vos em honra uns aos outros." },
    reflection: "A marca do cristão é o amor. Não um amor teórico, mas cordial, prático e que coloca o outro à frente. Preferir o outro em honra significa valorizar e levantar as pessoas ao nosso redor. Imagine como o mundo seria diferente se competíssemos para ver quem serve e honra mais!",
    prayer: "Pai, enche meu coração com Teu amor. Ajuda-me a ver as pessoas como Tu as vês e a tratá-las com honra e carinho. Amém.",
    application: "Elogie ou encoraje sinceramente três pessoas hoje. Faça alguém se sentir valorizado.",
  },
  {
    id: "dev-021",
    date: "2024-01-21",
    title: "Luz na Escuridão",
    verse: { book: "Mateus", chapter: 5, verse: 16, text: "Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem a vosso Pai, que está nos céus." },
    reflection: "Nossa vida deve ser como uma cidade iluminada em um monte. Nossas ações, palavras e atitudes devem refletir o caráter de Deus. O objetivo não é sermos vistos para nossa própria glória, mas para que, através de nós, as pessoas possam perceber a bondade de Deus.",
    prayer: "Senhor, que minha vida seja um reflexo da Tua luz. Usa-me para iluminares os lugares escuros onde eu passar hoje. Amém.",
    application: "Pense: suas ações de hoje estão apontando para Deus? Faça algo que glorifique ao Pai.",
  },
  {
    id: "dev-022",
    date: "2024-01-22",
    title: "Consolo Divino",
    verse: { book: "2 Coríntios", chapter: 1, verse: 3, text: "Bendito seja o Deus e Pai de nosso Senhor Jesus Cristo, o Pai das misericórdias e o Deus de toda a consolação." },
    reflection: "Deus não é indiferente à nossa dor. Ele é o Pai das misericórdias e a fonte de TODA a consolação. Ele nos conforta não apenas para nos sentirmos melhor, mas para que possamos confortar outros com a mesma consolação que recebemos dEle. Nossa dor pode se tornar um ministério de cura.",
    prayer: "Pai, obrigado pelo Teu consolo. Cura minhas feridas e usa-me para levar esperança e conforto a quem precisa hoje. Amém.",
    application: "Você conhece alguém que está sofrendo? Envie uma mensagem de conforto ou faça uma oração por essa pessoa.",
  },
  {
    id: "dev-023",
    date: "2024-01-23",
    title: "Coragem para Agir",
    verse: { book: "1 Coríntios", chapter: 16, verse: 13, text: "Vigiai, estai firmes na fé; portai-vos varonilmente, e fortalecei-vos." },
    reflection: "A vida cristã exige vigilância e coragem. Não fomos chamados para a passividade, mas para estar firmes na fé. 'Portar-se varonilmente' (ou com coragem) significa enfrentar os desafios sem recuar, confiando na força que vem do Senhor. Seja forte no Senhor!",
    prayer: "Senhor, dá-me coragem para permanecer firme na fé, mesmo diante das oposições. Que eu não vacile, mas confie na Tua força. Amém.",
    application: "Identifique uma área onde você tem sido passivo e decida tomar uma atitude de fé hoje.",
  },
  {
    id: "dev-024",
    date: "2024-01-24",
    title: "O Poder da Palavra",
    verse: { book: "Hebreus", chapter: 4, verse: 12, text: "Porque a palavra de Deus é viva e eficaz, e mais penetrante do que espada alguma de dois gumes." },
    reflection: "A Bíblia não é um livro comum; é viva. Ela tem o poder de penetrar no mais profundo do nosso ser, discernindo nossos pensamentos e intenções. Quando lemos a Palavra, permitimos que Deus faça uma 'cirurgia' em nossa alma, removendo o que é ruim e curando o que precisa de cura.",
    prayer: "Deus, obrigado pela Tua Palavra viva. Que ela examine meu coração hoje e me transforme de dentro para fora. Amém.",
    application: "Leia um capítulo da Bíblia hoje pedindo especificamente: 'Senhor, o que queres mudar em mim através deste texto?'",
  },
  {
    id: "dev-025",
    date: "2024-01-25",
    title: "Bondade de Deus",
    verse: { book: "Salmos", chapter: 34, verse: 8, text: "Provai, e vede que o Senhor é bom; bem-aventurado o homem que nele confia." },
    reflection: "Deus nos convida a experimentar Sua bondade pessoalmente. Não basta ouvir falar de Deus; precisamos 'provar'. Isso acontece através da experiência diária de confiança e relacionamento. Aqueles que confiam nEle descobrem uma bondade que satisfaz a alma.",
    prayer: "Senhor, eu quero provar e ver a Tua bondade. Aumenta minha confiança em Ti para que eu experimente a alegria de ser Teu filho. Amém.",
    application: "Faça uma pausa para relembrar três momentos específicos em que você sentiu a bondade de Deus em sua vida.",
  },
  {
    id: "dev-026",
    date: "2024-01-26",
    title: "Vitória na Tentação",
    verse: { book: "1 Coríntios", chapter: 10, verse: 13, text: "Não veio sobre vós tentação, senão humana; mas fiel é Deus, que não vos deixará tentar acima do que podeis." },
    reflection: "Nenhuma tentação é única ou insuportável. Deus é fiel e promete sempre prover um escape. Ele não remove a tentação, mas nos dá a capacidade de suportar e vencer. A vitória não vem da nossa força de vontade, mas de confiar na fidelidade e no escape que Deus provê.",
    prayer: "Pai, obrigado porque não estou sozinho na luta contra o pecado. Mostra-me o escape quando a tentação vier e dá-me força para escolher a santidade. Amém.",
    application: "Se você tem lutado com uma tentação recorrente, memorize este versículo e use-o como arma quando for tentado.",
  },
  {
    id: "dev-027",
    date: "2024-01-27",
    title: "Amigo Fiel",
    verse: { book: "Provérbios", chapter: 18, verse: 24, text: "O homem que tem muitos amigos pode congratular-se, mas há amigo mais chegado do que um irmão." },
    reflection: "Amizades verdadeiras são raras e preciosas. Mas, acima de todas as amizades humanas, temos Jesus, o amigo que é mais chegado que um irmão. Ele nunca nos abandona, nunca trai nossa confiança e nos ama como somos. N'Ele encontramos a companhia perfeita.",
    prayer: "Jesus, obrigado por seres meu melhor amigo. Ajuda-me a cultivar nossa amizade através da oração e do tempo contigo. Amém.",
    application: "Converse com Jesus hoje como você conversaria com seu melhor amigo. Conte-lhe seu dia, seus medos e alegrias.",
  },
  {
    id: "dev-028",
    date: "2024-01-28",
    title: "Planos de Paz",
    verse: { book: "Jeremias", chapter: 29, verse: 11, text: "Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais." },
    reflection: "O futuro pode parecer incerto, mas Deus já esteve lá. Ele tem planos para nós, e são planos bons, de paz e esperança. Mesmo quando passamos por vales escuros, podemos confiar que o destino final que Deus preparou é bom. O Arquiteto da nossa vida sabe o que faz.",
    prayer: "Senhor, confio o meu futuro em Tuas mãos. Quando a ansiedade sobre o amanhã vier, lembra-me de que Teus planos para mim são de paz. Amém.",
    application: "Entregue uma preocupação sobre o futuro a Deus e declare: 'Eu confio nos Teus planos de paz para mim'.",
  },
  {
    id: "dev-029",
    date: "2024-01-29",
    title: "A Videira Verdadeira",
    verse: { book: "João", chapter: 15, verse: 5, text: "Eu sou a videira, vós as varas; quem está em mim, e eu nele, esse dá muito fruto; porque sem mim nada podeis fazer." },
    reflection: "A vida cristã é uma vida de conexão. Assim como um galho seca se for cortado do tronco, nós secamos espiritualmente se nos desconectarmos de Jesus. A chave para uma vida frutífera não é o esforço frenético, mas a permanência tranquila e constante na presença de Cristo.",
    prayer: "Jesus, eu quero permanecer em Ti. Sem Ti, nada posso fazer. Conecta-me profundamente à Tua vida para que eu possa dar frutos que permaneçam. Amém.",
    application: "Qual atividade está drenando sua vida espiritual? Considere podá-la para permanecer mais conectado a Jesus.",
  },
  {
    id: "dev-030",
    date: "2024-01-30",
    title: "Perseverança",
    verse: { book: "Gálatas", chapter: 6, verse: 9, text: "E não nos cansemos de fazer bem, porque a seu tempo ceifaremos, se não houvermos desfalecido." },
    reflection: "Fazer o bem pode ser cansativo, especialmente quando não vemos resultados imediatos. Mas Deus promete uma colheita. A lei da semeadura é infalível. Se perseverarmos em plantar sementes de amor, bondade e verdade, a colheita virá no tempo certo. Não desista agora!",
    prayer: "Senhor, renova minhas forças quando eu estiver cansado de fazer o bem. Ajuda-me a olhar para a colheita eterna e não desfalecer. Amém.",
    application: "Sente-se desanimado em alguma área? Peça força a Deus para continuar fazendo o bem, confiando na promessa da colheita.",
  },
  {
    id: "dev-031",
    date: "2024-01-31",
    title: "A Grande Comissão",
    verse: { book: "Marcos", chapter: 16, verse: 15, text: "E disse-lhes: Ide por todo o mundo, pregai o evangelho a toda criatura." },
    reflection: "O evangelho não é um segredo para ser guardado, mas uma boa notícia para ser espalhada. Cada um de nós tem um papel na Grande Comissão. Não precisamos ir para países distantes para ser missionários; nosso campo missionário começa em nossa casa, escola e trabalho. Fale do amor de Jesus!",
    prayer: "Senhor, dá-me ousadia para compartilhar o Teu amor. Que minha vida seja uma carta aberta do evangelho para todos que me rodeiam. Amém.",
    application: "Pense em uma pessoa que precisa ouvir sobre o amor de Jesus e ore por uma oportunidade de compartilhar com ela.",
  }
];

// Função para obter devocional do dia
export function getTodayDevotional(): Devotional {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return devotionals[dayOfYear % devotionals.length];
}

// Função para obter todos os devocionais
export function getAllDevotionals(): Devotional[] {
  return devotionals;
}

// Função para formatar data em português
export function formatDatePtBr(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
