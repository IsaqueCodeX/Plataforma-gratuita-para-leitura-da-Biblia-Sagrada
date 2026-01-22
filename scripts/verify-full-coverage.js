
const bookMapping = {
    genesis: "Genesis",
    exodo: "Exodus",
    levitico: "Leviticus",
    numeros: "Numbers",
    deuteronomio: "Deuteronomy",
    josue: "Joshua",
    juizes: "Judges",
    rute: "Ruth",
    "1samuel": "1 Samuel",
    "2samuel": "2 Samuel",
    "1reis": "1 Kings",
    "2reis": "2 Kings",
    "1cronicas": "1 Chronicles",
    "2cronicas": "2 Chronicles",
    esdras: "Ezra",
    neemias: "Nehemiah",
    ester: "Esther",
    jo: "Job",
    salmos: "Psalms",
    proverbios: "Proverbs",
    eclesiastes: "Ecclesiastes",
    cantares: "Song of Solomon",
    isaias: "Isaiah",
    jeremias: "Jeremiah",
    lamentacoes: "Lamentations",
    ezequiel: "Ezekiel",
    daniel: "Daniel",
    oseias: "Hosea",
    joel: "Joel",
    amos: "Amos",
    obadias: "Obadiah",
    jonas: "Jonah",
    miqueias: "Micah",
    naum: "Nahum",
    habacuque: "Habakkuk",
    sofonias: "Zephaniah",
    ageu: "Haggai",
    zacarias: "Zechariah",
    malaquias: "Malachi",
    mateus: "Matthew",
    marcos: "Mark",
    lucas: "Luke",
    joao: "John",
    atos: "Acts",
    romanos: "Romans",
    "1corintios": "1 Corinthians",
    "2corintios": "2 Corinthians",
    galatas: "Galatians",
    efesios: "Ephesians",
    filipenses: "Philippians",
    colossenses: "Colossians",
    "1tessalonicenses": "1 Thessalonians",
    "2tessalonicenses": "2 Thessalonians",
    "1timoteo": "1 Timothy",
    "2timoteo": "2 Timothy",
    tito: "Titus",
    filemom: "Philemon",
    hebreus: "Hebrews",
    tiago: "James",
    "1pedro": "1 Peter",
    "2pedro": "2 Peter",
    "1joao": "1 John",
    "2joao": "2 John",
    "3joao": "3 John",
    judas: "Jude",
    apocalipse: "Revelation"
};

async function fetchChapter(englishName) {
    try {
        const res = await fetch(`https://bible-api.com/${encodeURIComponent(englishName)}+1?translation=almeida`);
        if (!res.ok) return { success: false, status: res.status, error: res.statusText };
        const json = await res.json();
        if (json.verses && json.verses.length > 0) return { success: true };
        return { success: false, error: 'No verses' };
    } catch (e) {
        return { success: false, error: e.message };
    }
}

async function verifyAll() {
    console.log("Verifying all books (with delay)...");
    const results = { success: 0, failed: 0 };

    for (const [id, name] of Object.entries(bookMapping)) {
        process.stdout.write(`Testing ${name} (${id})... `);
        const result = await fetchChapter(name);
        if (result.success) {
            console.log("OK");
            results.success++;
        } else {
            console.log(`FAIL - ${result.error}`);
            results.failed++;
        }
        // 2 second delay to avoid rate limits
        await new Promise(r => setTimeout(r, 2000));
    }

    console.log(`\nVerification Complete.`);
    console.log(`Success: ${results.success}`);
    console.log(`Failed: ${results.failed}`);
}

verifyAll();
