// Estrutura de dados da Bíblia - Almeida Revista e Corrigida (ARC)

export interface BibleVerse {
  number: number;
  text: string;
}

export interface BibleChapter {
  chapter: number;
  verses: BibleVerse[];
}

export interface BibleBook {
  id: string;
  name: string;
  abbrev: string;
  chapters: number;
  testament: "old" | "new";
}

export interface BibleTheme {
  id: string;
  name: string;
  icon: string;
  description: string;
  verses: { book: string; chapter: number; verse: number; text: string }[];
}

// Lista de livros da Bíblia
export const bibleBooks: BibleBook[] = [
  // Antigo Testamento
  { id: "genesis", name: "Gênesis", abbrev: "Gn", chapters: 50, testament: "old" },
  { id: "exodo", name: "Êxodo", abbrev: "Ex", chapters: 40, testament: "old" },
  { id: "levitico", name: "Levítico", abbrev: "Lv", chapters: 27, testament: "old" },
  { id: "numeros", name: "Números", abbrev: "Nm", chapters: 36, testament: "old" },
  { id: "deuteronomio", name: "Deuteronômio", abbrev: "Dt", chapters: 34, testament: "old" },
  { id: "josue", name: "Josué", abbrev: "Js", chapters: 24, testament: "old" },
  { id: "juizes", name: "Juízes", abbrev: "Jz", chapters: 21, testament: "old" },
  { id: "rute", name: "Rute", abbrev: "Rt", chapters: 4, testament: "old" },
  { id: "1samuel", name: "1 Samuel", abbrev: "1Sm", chapters: 31, testament: "old" },
  { id: "2samuel", name: "2 Samuel", abbrev: "2Sm", chapters: 24, testament: "old" },
  { id: "1reis", name: "1 Reis", abbrev: "1Rs", chapters: 22, testament: "old" },
  { id: "2reis", name: "2 Reis", abbrev: "2Rs", chapters: 25, testament: "old" },
  { id: "1cronicas", name: "1 Crônicas", abbrev: "1Cr", chapters: 29, testament: "old" },
  { id: "2cronicas", name: "2 Crônicas", abbrev: "2Cr", chapters: 36, testament: "old" },
  { id: "esdras", name: "Esdras", abbrev: "Ed", chapters: 10, testament: "old" },
  { id: "neemias", name: "Neemias", abbrev: "Ne", chapters: 13, testament: "old" },
  { id: "ester", name: "Ester", abbrev: "Et", chapters: 10, testament: "old" },
  { id: "jo", name: "Jó", abbrev: "Jó", chapters: 42, testament: "old" },
  { id: "salmos", name: "Salmos", abbrev: "Sl", chapters: 150, testament: "old" },
  { id: "proverbios", name: "Provérbios", abbrev: "Pv", chapters: 31, testament: "old" },
  { id: "eclesiastes", name: "Eclesiastes", abbrev: "Ec", chapters: 12, testament: "old" },
  { id: "cantares", name: "Cantares", abbrev: "Ct", chapters: 8, testament: "old" },
  { id: "isaias", name: "Isaías", abbrev: "Is", chapters: 66, testament: "old" },
  { id: "jeremias", name: "Jeremias", abbrev: "Jr", chapters: 52, testament: "old" },
  { id: "lamentacoes", name: "Lamentações", abbrev: "Lm", chapters: 5, testament: "old" },
  { id: "ezequiel", name: "Ezequiel", abbrev: "Ez", chapters: 48, testament: "old" },
  { id: "daniel", name: "Daniel", abbrev: "Dn", chapters: 12, testament: "old" },
  { id: "oseias", name: "Oseias", abbrev: "Os", chapters: 14, testament: "old" },
  { id: "joel", name: "Joel", abbrev: "Jl", chapters: 3, testament: "old" },
  { id: "amos", name: "Amós", abbrev: "Am", chapters: 9, testament: "old" },
  { id: "obadias", name: "Obadias", abbrev: "Ob", chapters: 1, testament: "old" },
  { id: "jonas", name: "Jonas", abbrev: "Jn", chapters: 4, testament: "old" },
  { id: "miqueias", name: "Miqueias", abbrev: "Mq", chapters: 7, testament: "old" },
  { id: "naum", name: "Naum", abbrev: "Na", chapters: 3, testament: "old" },
  { id: "habacuque", name: "Habacuque", abbrev: "Hc", chapters: 3, testament: "old" },
  { id: "sofonias", name: "Sofonias", abbrev: "Sf", chapters: 3, testament: "old" },
  { id: "ageu", name: "Ageu", abbrev: "Ag", chapters: 2, testament: "old" },
  { id: "zacarias", name: "Zacarias", abbrev: "Zc", chapters: 14, testament: "old" },
  { id: "malaquias", name: "Malaquias", abbrev: "Ml", chapters: 4, testament: "old" },
  // Novo Testamento
  { id: "mateus", name: "Mateus", abbrev: "Mt", chapters: 28, testament: "new" },
  { id: "marcos", name: "Marcos", abbrev: "Mc", chapters: 16, testament: "new" },
  { id: "lucas", name: "Lucas", abbrev: "Lc", chapters: 24, testament: "new" },
  { id: "joao", name: "João", abbrev: "Jo", chapters: 21, testament: "new" },
  { id: "atos", name: "Atos", abbrev: "At", chapters: 28, testament: "new" },
  { id: "romanos", name: "Romanos", abbrev: "Rm", chapters: 16, testament: "new" },
  { id: "1corintios", name: "1 Coríntios", abbrev: "1Co", chapters: 16, testament: "new" },
  { id: "2corintios", name: "2 Coríntios", abbrev: "2Co", chapters: 13, testament: "new" },
  { id: "galatas", name: "Gálatas", abbrev: "Gl", chapters: 6, testament: "new" },
  { id: "efesios", name: "Efésios", abbrev: "Ef", chapters: 6, testament: "new" },
  { id: "filipenses", name: "Filipenses", abbrev: "Fp", chapters: 4, testament: "new" },
  { id: "colossenses", name: "Colossenses", abbrev: "Cl", chapters: 4, testament: "new" },
  { id: "1tessalonicenses", name: "1 Tessalonicenses", abbrev: "1Ts", chapters: 5, testament: "new" },
  { id: "2tessalonicenses", name: "2 Tessalonicenses", abbrev: "2Ts", chapters: 3, testament: "new" },
  { id: "1timoteo", name: "1 Timóteo", abbrev: "1Tm", chapters: 6, testament: "new" },
  { id: "2timoteo", name: "2 Timóteo", abbrev: "2Tm", chapters: 4, testament: "new" },
  { id: "tito", name: "Tito", abbrev: "Tt", chapters: 3, testament: "new" },
  { id: "filemom", name: "Filemom", abbrev: "Fm", chapters: 1, testament: "new" },
  { id: "hebreus", name: "Hebreus", abbrev: "Hb", chapters: 13, testament: "new" },
  { id: "tiago", name: "Tiago", abbrev: "Tg", chapters: 5, testament: "new" },
  { id: "1pedro", name: "1 Pedro", abbrev: "1Pe", chapters: 5, testament: "new" },
  { id: "2pedro", name: "2 Pedro", abbrev: "2Pe", chapters: 3, testament: "new" },
  { id: "1joao", name: "1 João", abbrev: "1Jo", chapters: 5, testament: "new" },
  { id: "2joao", name: "2 João", abbrev: "2Jo", chapters: 1, testament: "new" },
  { id: "3joao", name: "3 João", abbrev: "3Jo", chapters: 1, testament: "new" },
  { id: "judas", name: "Judas", abbrev: "Jd", chapters: 1, testament: "new" },
  { id: "apocalipse", name: "Apocalipse", abbrev: "Ap", chapters: 22, testament: "new" },
];

export const oldTestamentBooks = bibleBooks.filter((b) => b.testament === "old");
export const newTestamentBooks = bibleBooks.filter((b) => b.testament === "new");

// Temas bíblicos populares
export const bibleThemes: BibleTheme[] = [
  {
    id: "ansiedade",
    name: "Ansiedade",
    icon: "Heart",
    description: "Versículos para momentos de aflição e preocupação",
    verses: [
      { book: "Filipenses", chapter: 4, verse: 6, text: "Não andeis ansiosos por coisa alguma; antes em tudo sejam os vossos pedidos conhecidos diante de Deus pela oração e súplica com ações de graças." },
      { book: "Mateus", chapter: 6, verse: 34, text: "Não vos inquieteis, pois, pelo dia de amanhã, porque o dia de amanhã cuidará de si mesmo. Basta a cada dia o seu mal." },
      { book: "1 Pedro", chapter: 5, verse: 7, text: "Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós." },
      { book: "Salmos", chapter: 55, verse: 22, text: "Lança o teu cuidado sobre o Senhor, e ele te susterá; não permitirá jamais que o justo seja abalado." },
    ],
  },
  {
    id: "medo",
    name: "Medo",
    icon: "Shield",
    description: "Coragem e paz para enfrentar os temores",
    verses: [
      { book: "Isaías", chapter: 41, verse: 10, text: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a destra da minha justiça." },
      { book: "Salmos", chapter: 23, verse: 4, text: "Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo; a tua vara e o teu cajado me consolam." },
      { book: "2 Timóteo", chapter: 1, verse: 7, text: "Porque Deus não nos deu o espírito de temor, mas de fortaleza, e de amor, e de moderação." },
      { book: "Josué", chapter: 1, verse: 9, text: "Não to mandei eu? Esforça-te e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor, teu Deus, é contigo, por onde quer que andares." },
    ],
  },
  {
    id: "gratidao",
    name: "Gratidão",
    icon: "Heart",
    description: "Louvores e agradecimentos ao Senhor",
    verses: [
      { book: "1 Tessalonicenses", chapter: 5, verse: 18, text: "Em tudo dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco." },
      { book: "Salmos", chapter: 100, verse: 4, text: "Entrai pelas portas dele com ação de graças, e em seus átrios com hinos; louvai-o e bendizei o seu nome." },
      { book: "Colossenses", chapter: 3, verse: 17, text: "E tudo quanto fizerdes por palavras ou por obras, fazei-o em nome do Senhor Jesus, dando por ele graças a Deus Pai." },
      { book: "Salmos", chapter: 107, verse: 1, text: "Louvai ao Senhor, porque ele é bom; porque a sua benignidade é para sempre." },
    ],
  },
  {
    id: "fe",
    name: "Fé",
    icon: "Sparkles",
    description: "Fortalecendo sua fé em Deus",
    verses: [
      { book: "Hebreus", chapter: 11, verse: 1, text: "Ora, a fé é o firme fundamento das coisas que se esperam, e a prova das coisas que se não veem." },
      { book: "Romanos", chapter: 10, verse: 17, text: "De sorte que a fé é pelo ouvir, e o ouvir pela palavra de Deus." },
      { book: "Marcos", chapter: 11, verse: 24, text: "Por isso vos digo que tudo o que pedirdes, orando, crede que o recebereis, e tê-lo-eis." },
      { book: "Mateus", chapter: 17, verse: 20, text: "Se tiverdes fé como um grão de mostarda, direis a este monte: Passa daqui para acolá, e há de passar; e nada vos será impossível." },
    ],
  },
  {
    id: "amor",
    name: "Amor",
    icon: "Heart",
    description: "O amor de Deus e o amor ao próximo",
    verses: [
      { book: "1 Coríntios", chapter: 13, verse: 4, text: "O amor é sofredor, é benigno; o amor não é invejoso; o amor não trata com leviandade, não se ensoberbece." },
      { book: "João", chapter: 3, verse: 16, text: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna." },
      { book: "Romanos", chapter: 8, verse: 38, text: "Porque estou certo de que nem a morte, nem a vida... nos poderá separar do amor de Deus, que está em Cristo Jesus, nosso Senhor." },
      { book: "1 João", chapter: 4, verse: 19, text: "Nós o amamos a ele porque ele nos amou primeiro." },
    ],
  },
  {
    id: "esperanca",
    name: "Esperança",
    icon: "Sun",
    description: "Esperança e promessas divinas",
    verses: [
      { book: "Jeremias", chapter: 29, verse: 11, text: "Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais." },
      { book: "Romanos", chapter: 15, verse: 13, text: "Ora, o Deus de esperança vos encha de todo o gozo e paz em crença, para que abundeis em esperança pela virtude do Espírito Santo." },
      { book: "Salmos", chapter: 42, verse: 11, text: "Por que estás abatida, ó minha alma, e por que te perturbas em mim? Espera em Deus, pois ainda o louvarei, ele que é a salvação da minha face e o meu Deus." },
      { book: "Isaías", chapter: 40, verse: 31, text: "Mas os que esperam no Senhor renovarão as suas forças; subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão." },
    ],
  },
];

// Versículos inspiradores do dia (rotativo)
export const dailyVerses = [
  { book: "Salmos", chapter: 23, verse: 1, text: "O Senhor é o meu pastor; nada me faltará." },
  { book: "Filipenses", chapter: 4, verse: 13, text: "Posso todas as coisas naquele que me fortalece." },
  { book: "Provérbios", chapter: 3, verse: 5, text: "Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento." },
  { book: "Isaías", chapter: 41, verse: 10, text: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus." },
  { book: "Mateus", chapter: 11, verse: 28, text: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei." },
  { book: "João", chapter: 14, verse: 27, text: "Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize." },
  { book: "Romanos", chapter: 8, verse: 28, text: "E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus." },
];

// Função para obter versículo do dia baseado na data
export function getDailyVerse() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return dailyVerses[dayOfYear % dailyVerses.length];
}

// Função para formatar referência
export function formatReference(book: string, chapter: number, verse?: number) {
  if (verse) {
    return `${book} ${chapter}:${verse}`;
  }
  return `${book} ${chapter}`;
}
