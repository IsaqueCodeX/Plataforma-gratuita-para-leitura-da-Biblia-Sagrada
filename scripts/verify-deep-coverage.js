
// Simplified book data for verification with 3s delay
const bibleBooks = [
    // Antigo Testamento
    { id: "genesis", name: "Gênesis", chapters: 50 },
    { id: "exodo", name: "Êxodo", chapters: 40 },
    { id: "levitico", name: "Levítico", chapters: 27 },
    { id: "numeros", name: "Números", chapters: 36 },
    { id: "deuteronomio", name: "Deuteronômio", chapters: 34 },
    { id: "josue", name: "Josué", chapters: 24 },
    { id: "juizes", name: "Juízes", chapters: 21 },
    { id: "rute", name: "Rute", chapters: 4 },
    { id: "1samuel", name: "1 Samuel", chapters: 31 },
    { id: "2samuel", name: "2 Samuel", chapters: 24 },
    { id: "1reis", name: "1 Reis", chapters: 22 },
    { id: "2reis", name: "2 Reis", chapters: 25 },
    { id: "1cronicas", name: "1 Crônicas", chapters: 29 },
    { id: "2cronicas", name: "2 Crônicas", chapters: 36 },
    { id: "esdras", name: "Esdras", chapters: 10 },
    { id: "neemias", name: "Neemias", chapters: 13 },
    { id: "ester", name: "Ester", chapters: 10 },
    { id: "jo", name: "Jó", chapters: 42 },
    { id: "salmos", name: "Salmos", chapters: 150 },
    { id: "proverbios", name: "Provérbios", chapters: 31 },
    { id: "eclesiastes", name: "Eclesiastes", chapters: 12 },
    { id: "cantares", name: "Cantares", chapters: 8 },
    { id: "isaias", name: "Isaías", chapters: 66 },
    { id: "jeremias", name: "Jeremias", chapters: 52 },
    { id: "lamentacoes", name: "Lamentações", chapters: 5 },
    { id: "ezequiel", name: "Ezequiel", chapters: 48 },
    { id: "daniel", name: "Daniel", chapters: 12 },
    { id: "oseias", name: "Oseias", chapters: 14 },
    { id: "joel", name: "Joel", chapters: 3 },
    { id: "amos", name: "Amós", chapters: 9 },
    { id: "obadias", name: "Obadias", chapters: 1 },
    { id: "jonas", name: "Jonas", chapters: 4 },
    { id: "miqueias", name: "Miqueias", chapters: 7 },
    { id: "naum", name: "Naum", chapters: 3 },
    { id: "habacuque", name: "Habacuque", chapters: 3 },
    { id: "sofonias", name: "Sofonias", chapters: 3 },
    { id: "ageu", name: "Ageu", chapters: 2 },
    { id: "zacarias", name: "Zacarias", chapters: 14 },
    { id: "malaquias", name: "Malaquias", chapters: 4 },
    // Novo Testamento
    { id: "mateus", name: "Mateus", chapters: 28 },
    { id: "marcos", name: "Marcos", chapters: 16 },
    { id: "lucas", name: "Lucas", chapters: 24 },
    { id: "joao", name: "João", chapters: 21 },
    { id: "atos", name: "Atos", chapters: 28 },
    { id: "romanos", name: "Romanos", chapters: 16 },
    { id: "1corintios", name: "1 Coríntios", chapters: 16 },
    { id: "2corintios", name: "2 Coríntios", chapters: 13 },
    { id: "galatas", name: "Gálatas", chapters: 6 },
    { id: "efesios", name: "Efésios", chapters: 6 },
    { id: "filipenses", name: "Filipenses", chapters: 4 },
    { id: "colossenses", name: "Colossenses", chapters: 4 },
    { id: "1tessalonicenses", name: "1 Tessalonicenses", chapters: 5 },
    { id: "2tessalonicenses", name: "2 Tessalonicenses", chapters: 3 },
    { id: "1timoteo", name: "1 Timóteo", chapters: 6 },
    { id: "2timoteo", name: "2 Timóteo", chapters: 4 },
    { id: "tito", name: "Tito", chapters: 3 },
    { id: "filemom", name: "Filemom", chapters: 1 },
    { id: "hebreus", name: "Hebreus", chapters: 13 },
    { id: "tiago", name: "Tiago", chapters: 5 },
    { id: "1pedro", name: "1 Pedro", chapters: 5 },
    { id: "2pedro", name: "2 Pedro", chapters: 3 },
    { id: "1joao", name: "1 João", chapters: 5 },
    { id: "2joao", name: "2 João", chapters: 1 },
    { id: "3joao", name: "3 João", chapters: 1 },
    { id: "judas", name: "Judas", chapters: 1 },
    { id: "apocalipse", name: "Apocalipse", chapters: 22 },
];

const API_BASE = "https://bible-api.com";
const TRANSLATION = "almeida";

async function fetchChapter(bookName, chapter) {
    try {
        const res = await fetch(`${API_BASE}/${encodeURIComponent(bookName)}+${chapter}?translation=${TRANSLATION}`);
        if (!res.ok) {
            if (res.status === 429) {
                return { success: false, error: 'Too Many Requests (Rate Limit)' };
            }
            return { success: false, status: res.status, error: res.statusText };
        }
        const json = await res.json();

        // Validate that we actually have text in verses
        if (json.verses && json.verses.length > 0) {
            const hasText = json.verses.every(v => v.text && v.text.trim().length > 0);
            if (!hasText) return { success: false, error: 'Verses present but empty text' };
            return { success: true };
        }
        return { success: false, error: 'No verses returned' };
    } catch (e) {
        return { success: false, error: e.message };
    }
}

async function verifyDeep() {
    console.log("Starting Deep Verification (sampling chapters for all books)...");
    const report = { totalBooks: 0, passedBooks: 0, failedBooks: [] };

    for (const book of bibleBooks) {
        report.totalBooks++;
        process.stdout.write(`Checking ${book.name}... `);

        // Sample First, Middle (approx), Last chapter
        const chaptersToTest = [1];
        if (book.chapters > 1) chaptersToTest.push(book.chapters);
        if (book.chapters > 2) chaptersToTest.push(Math.ceil(book.chapters / 2));

        // Remove duplicates
        const uniqueChapters = [...new Set(chaptersToTest)].sort((a, b) => a - b);

        let bookFailed = false;
        for (const chap of uniqueChapters) {
            const result = await fetchChapter(book.name, chap);
            if (!result.success) {
                console.log(`\n  FAIL: Chapter ${chap} - ${result.error}`);
                if (!bookFailed) {
                    report.failedBooks.push(book.name);
                    bookFailed = true;
                }
            }
            // Increased delay to 3s to trigger less rate limits
            await new Promise(r => setTimeout(r, 3000));
        }

        if (!bookFailed) {
            console.log("OK");
            report.passedBooks++;
        }
    }

    console.log("\n=================================");
    console.log(`Deep Verification Complete.`);
    console.log(`Total Books: ${report.totalBooks}`);
    console.log(`Passed: ${report.passedBooks}`);
    console.log(`Failed: ${report.failedBooks.length}`);

    if (report.failedBooks.length > 0) {
        console.log(`Failed Books: ${report.failedBooks.join(", ")}`);
        process.exit(1);
    } else {
        console.log("All books verified successfully.");
        process.exit(0);
    }
}

verifyDeep();
