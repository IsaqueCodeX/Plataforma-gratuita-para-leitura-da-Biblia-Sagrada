import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Search, BookOpen, Heart, Sparkles, Loader2 } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { bibleBooks, bibleThemes } from "@/data/bible";
import { searchVerses, getBookIdFromAbbrev } from "@/services/bibleApi";
import { devotionals } from "@/data/devotionals";
import { normalizeString } from "@/lib/utils";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface ApiSearchResult {
  book: {
    abbrev: { pt: string };
    name: string;
  };
  chapter: number;
  verse: number;
  text: string;
}

// Hook de Debounce para otimizar busca
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [search, setSearch] = useState("");
  const [apiResults, setApiResults] = useState<ApiSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  const debouncedSearch = useDebounce(search, 300);

  // Busca na API quando o valor debounced muda
  useEffect(() => {
    async function performSearch() {
      if (debouncedSearch.length < 3) {
        setApiResults([]);
        return;
      }

      setIsSearching(true);
      try {
        const results = await searchVerses(debouncedSearch);
        setApiResults(results);
      } catch (error) {
        console.error("Search error:", error);
        setApiResults([]);
      } finally {
        setIsSearching(false);
      }
    }

    performSearch();
  }, [debouncedSearch]);

  // Reseta o estado quando o diálogo fecha
  useEffect(() => {
    if (!open) {
      setSearch("");
      setApiResults([]);
    }
  }, [open]);

  // Resultados de Livros (busca local)
  const bookResults = search.length >= 2
    ? bibleBooks.filter((book) =>
      normalizeString(book.name).includes(normalizeString(search)) ||
      normalizeString(book.abbrev).includes(normalizeString(search))
    ).slice(0, 5)
    : [];

  // Resultados de Temas (busca local)
  const themeResults = search.length >= 2
    ? bibleThemes.filter((theme) =>
      normalizeString(theme.name).includes(normalizeString(search)) ||
      normalizeString(theme.description).includes(normalizeString(search))
    ).slice(0, 4)
    : [];

  // Resultados de Devocionais (busca local)
  const devotionalResults = search.length >= 2
    ? devotionals.filter((dev) =>
      normalizeString(dev.title).includes(normalizeString(search)) ||
      normalizeString(dev.verse.text).includes(normalizeString(search))
    ).slice(0, 3)
    : [];

  const handleSelect = (type: string, value: string) => {
    onOpenChange(false);
    setSearch("");

    switch (type) {
      case "book":
        navigate(`/ler/${value}/1`);
        break;
      case "chapter":
        navigate(value);
        break;
      case "theme":
        navigate(`/temas/${value}`);
        break;
      case "devotional":
        navigate("/devocional");
        break;
    }
  };

  const handleVerseSelect = (result: ApiSearchResult) => {
    // Mapeia abreviação da API para o nosso ID de livro
    const bookId = getBookIdFromAbbrev(result.book.abbrev.pt) ||
      bibleBooks.find(b =>
        b.name.toLowerCase() === result.book.name.toLowerCase()
      )?.id;

    if (bookId) {
      onOpenChange(false);
      setSearch("");
      navigate(`/ler/${bookId}/${result.chapter}`);
    }
  };

  // Atalho de teclado
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const hasLocalResults = bookResults.length > 0 || themeResults.length > 0 || devotionalResults.length > 0;
  const hasApiResults = apiResults.length > 0;
  const hasResults = hasLocalResults || hasApiResults;

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} shouldFilter={false}>
      <CommandInput
        placeholder="Busque por versículos, livros, temas..."
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        {search.length >= 2 && !hasResults && !isSearching && (
          <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
        )}

        {search.length < 2 && (
          <div className="p-6 text-center space-y-3">
            <Search className="h-10 w-10 mx-auto text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              Digite pelo menos 2 caracteres para buscar livros e temas,<br />
              ou 3 caracteres para buscar versículos.
            </p>
            <div className="flex flex-wrap gap-2 justify-center pt-2">
              {["amor", "fé", "esperança", "paz"].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearch(term)}
                  className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {isSearching && (
          <div className="p-4 flex items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="text-sm">Buscando versículos...</span>
          </div>
        )}

        {bookResults.length > 0 && (
          <CommandGroup heading="Livros">
            {bookResults.map((book) => (
              <CommandItem
                key={book.id}
                onSelect={() => handleSelect("book", book.id)}
                className="cursor-pointer"
              >
                <BookOpen className="mr-2 h-4 w-4 text-primary" />
                <span>{book.name}</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {book.chapters} capítulos
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {apiResults.length > 0 && (
          <CommandGroup heading="Versículos">
            {apiResults.map((result, idx) => (
              <CommandItem
                key={`verse-${idx}`}
                onSelect={() => handleVerseSelect(result)}
                className="cursor-pointer"
              >
                <Search className="mr-2 h-4 w-4 text-primary flex-shrink-0" />
                <div className="flex-1 overflow-hidden">
                  <p className="text-xs text-primary font-medium">
                    {result.book.name} {result.chapter}:{result.verse}
                  </p>
                  <p className="text-sm truncate text-foreground/80">{result.text}</p>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {themeResults.length > 0 && (
          <CommandGroup heading="Temas">
            {themeResults.map((theme) => (
              <CommandItem
                key={theme.id}
                onSelect={() => handleSelect("theme", theme.id)}
                className="cursor-pointer"
              >
                <Heart className="mr-2 h-4 w-4 text-primary" />
                <span>{theme.name}</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {theme.verses.length} versículos
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {devotionalResults.length > 0 && (
          <CommandGroup heading="Devocionais">
            {devotionalResults.map((dev) => (
              <CommandItem
                key={dev.id}
                onSelect={() => handleSelect("devotional", dev.id)}
                className="cursor-pointer"
              >
                <Sparkles className="mr-2 h-4 w-4 text-primary" />
                <span>{dev.title}</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {dev.verse.book} {dev.verse.chapter}:{dev.verse.verse}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
