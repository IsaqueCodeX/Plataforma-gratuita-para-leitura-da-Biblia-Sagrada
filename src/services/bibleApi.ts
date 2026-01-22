// bible-api.com Service
// Free, open source API with Almeida translation
// https://bible-api.com/

import { bibleBooks } from "@/data/bible";
import { normalizeString } from "@/lib/utils";

const API_BASE = "https://bible-api.com";
const TRANSLATION = "almeida";

export interface ApiVerse {
  number: number;
  text: string;
}

export interface ApiChapter {
  book: {
    name: string;
    id: string; // Internal ID
  };
  chapter: number;
  verses: ApiVerse[];
  translation_id: string;
}

// Cache para capítulos buscados
const chapterCache: Map<string, ApiChapter> = new Map();

/**
 * Busca um capítulo específico da API da Bíblia
 */
export async function fetchChapter(bookId: string, chapter: number): Promise<{
  book: string;
  chapter: number;
  verses: ApiVerse[];
} | null> {
  const cacheKey = `${bookId}-${chapter}`;

  // Verifica o cache primeiro
  if (chapterCache.has(cacheKey)) {
    const cached = chapterCache.get(cacheKey)!;
    return {
      book: cached.book.name,
      chapter: cached.chapter,
      verses: cached.verses,
    };
  }

  // Encontra o nome do livro nos dados locais (Português)
  // bible-api.com com tradução=almeida suporta nomes de livros em Português
  const book = bibleBooks.find(b => b.id === bookId);
  const bookName = book ? book.name : null;

  if (!bookName) {
    console.error(`ID do livro desconhecido: ${bookId}`);
    return null;
  }

  try {
    // Chamada API: https://bible-api.com/João+3?translation=almeida
    const response = await fetch(`${API_BASE}/${encodeURIComponent(bookName)}+${chapter}?translation=${TRANSLATION}`);

    if (!response.ok) {
      console.error(`Erro da API: ${response.status}`);
      return null;
    }

    const data = await response.json();

    // Transforma a resposta para corresponder à nossa interface interna
    const verses: ApiVerse[] = data.verses.map((v: any) => ({
      number: v.verse,
      text: v.text.trim()
    }));

    const result: ApiChapter = {
      book: {
        name: data.reference ? data.reference.split(' ')[0] : bookName,
        id: bookId
      },
      chapter: chapter,
      verses: verses,
      translation_id: TRANSLATION
    };

    // Garante nome do livro preciso da resposta da API se disponível
    if (data.verses.length > 0 && data.verses[0].book_name) {
      result.book.name = data.verses[0].book_name;
    }

    // Armazena no cache
    chapterCache.set(cacheKey, result);

    return {
      book: result.book.name,
      chapter: result.chapter,
      verses: result.verses,
    };
  } catch (error) {
    console.error("Erro ao buscar capítulo:", error);
    return null;
  }
}

/**
 * Search functionality with smart filtering for books, chapters, and verses
 */
export async function searchVerses(query: string): Promise<any[]> {
  const normalizedQuery = normalizeString(query).trim();

  // Regex to match "Book Chapter:Verse" or "Book Chapter"
  // Uses .+? to capture book name lazily before the last number sequence
  // Matches "joao 3:16", "1 samuel 10", "genesis 1", "2 reis 3"
  const match = normalizedQuery.match(/^(.+?)\s+(\d+)(?::(\d+))?$/);

  if (match) {
    const bookPart = match[1].trim();
    const chapter = parseInt(match[2]);
    const verse = match[3] ? parseInt(match[3]) : null;

    // Find book by name or abbreviation (using normalized comparison)
    const book = bibleBooks.find(b =>
      normalizeString(b.name) === bookPart ||
      normalizeString(b.abbrev) === bookPart
    ) || bibleBooks.find(b => getBookIdFromAbbrev(bookPart) === b.id);

    if (book) {
      // Check if chapter is valid
      if (chapter > book.chapters) {
        return [];
      }

      // Fetch the chapter
      const chapterData = await fetchChapter(book.id, chapter);

      if (chapterData) {
        if (verse) {
          // Return specific verse
          const specificVerse = chapterData.verses.find(v => v.number === verse);
          if (specificVerse) {
            return [{
              book: { name: book.name, abbrev: { pt: book.abbrev } },
              chapter: chapter,
              verse: verse,
              text: specificVerse.text
            }];
          }
        } else {
          // Return first verse of the chapter or a summary
          return [{
            book: { name: book.name, abbrev: { pt: book.abbrev } },
            chapter: chapter,
            verse: 1,
            text: chapterData.verses[0]?.text || "Clique para ler o capítulo..."
          }];
        }
      }
    }
  }

  // Fallback: If no smart match, return empty (standard text search not supported by free API efficiently)
  // We rely on local searching for standard text in SearchDialog
  return [];
}

// Book abbreviation mapping (maintained for search compatibility legacy)
const bookAbbreviations: Record<string, string> = {
  genesis: "gn",
  exodo: "ex",
  levitico: "lv",
  numeros: "nm",
  deuteronomio: "dt",
  josue: "js",
  juizes: "jz",
  rute: "rt",
  "1samuel": "1sm",
  "2samuel": "2sm",
  "1reis": "1rs",
  "2reis": "2rs",
  "1cronicas": "1cr",
  "2cronicas": "2cr",
  esdras: "ed",
  neemias: "ne",
  ester: "et",
  jo: "jó",
  salmos: "sl",
  proverbios: "pv",
  eclesiastes: "ec",
  cantares: "ct",
  isaias: "is",
  jeremias: "jr",
  lamentacoes: "lm",
  ezequiel: "ez",
  daniel: "dn",
  oseias: "os",
  joel: "jl",
  amos: "am",
  obadias: "ob",
  jonas: "jn",
  miqueias: "mq",
  naum: "na",
  habacuque: "hc",
  sofonias: "sf",
  ageu: "ag",
  zacarias: "zc",
  malaquias: "ml",
  mateus: "mt",
  marcos: "mc",
  lucas: "lc",
  joao: "jo",
  atos: "at",
  romanos: "rm",
  "1corintios": "1co",
  "2corintios": "2co",
  galatas: "gl",
  efesios: "ef",
  filipenses: "fp",
  colossenses: "cl",
  "1tessalonicenses": "1ts",
  "2tessalonicenses": "2ts",
  "1timoteo": "1tm",
  "2timoteo": "2tm",
  tito: "tt",
  filemom: "fm",
  hebreus: "hb",
  tiago: "tg",
  "1pedro": "1pe",
  "2pedro": "2pe",
  "1joao": "1jo",
  "2joao": "2jo",
  "3joao": "3jo",
  judas: "jd",
  apocalipse: "ap",
};

/**
 * Get book ID from abbreviation (legacy support)
 */
export function getBookIdFromAbbrev(abbrev: string): string | null {
  const entry = Object.entries(bookAbbreviations).find(
    ([, value]) => value.toLowerCase() === abbrev.toLowerCase()
  );
  return entry ? entry[0] : null;
}
