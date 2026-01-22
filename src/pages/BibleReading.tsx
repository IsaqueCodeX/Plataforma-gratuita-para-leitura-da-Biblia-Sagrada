import { useState, useRef } from "react";
import { useParams, Link, useNavigate, useSearchParams } from "react-router-dom";
import { MainLayout } from "@/components/layout";
import { bibleBooks, oldTestamentBooks, newTestamentBooks } from "@/data/bible";
import { useBibleChapter } from "@/hooks/useBibleChapter";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Share2,
  Copy,
  Bookmark,
  Menu,
  X,
  Minus,
  Plus,
  RotateCcw,
  Loader2
} from "lucide-react";
import { useFontSize } from "@/contexts/FontSizeContext";
import { toast } from "sonner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface VerseActionsProps {
  verseNumber: number;
  verseText: string;
  bookName: string;
  chapter: number;
}

function VerseActions({ verseNumber, verseText, bookName, chapter }: VerseActionsProps) {
  const fullReference = `${bookName} ${chapter}:${verseNumber}`;
  const fullText = `"${verseText}" — ${fullReference}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullText);
    toast.success("Versículo copiado!");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: fullText, title: fullReference });
      } catch {
        // User cancelled
      }
    } else {
      handleCopy();
    }
  };

  const handleBookmark = () => {
    toast.success("Versículo marcado como favorito!");
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity ml-2 p-1 rounded hover:bg-primary/10 flex-shrink-0">
          <span className="sr-only">Ações do versículo</span>
          <div className="flex gap-0.5">
            <div className="w-1 h-1 rounded-full bg-primary" />
            <div className="w-1 h-1 rounded-full bg-primary" />
            <div className="w-1 h-1 rounded-full bg-primary" />
          </div>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2" side="top">
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={handleCopy} className="gap-2">
            <Copy className="h-4 w-4" />
            Copiar
          </Button>
          <Button variant="ghost" size="sm" onClick={handleBookmark} className="gap-2">
            <Bookmark className="h-4 w-4" />
            Marcar
          </Button>
          <Button variant="ghost" size="sm" onClick={handleShare} className="gap-2">
            <Share2 className="h-4 w-4" />
            Compartilhar
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

// Loading skeleton for chapter content
function ChapterSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: 15 }).map((_, i) => (
        <div key={i} className="flex gap-2">
          <Skeleton className="h-4 w-6 flex-shrink-0" />
          <Skeleton className="h-4 flex-1" style={{ width: `${70 + Math.random() * 30}%` }} />
        </div>
      ))}
    </div>
  );
}

// Sidebar component for book navigation
function BibleSidebar({
  currentBookId,
  onSelectChapter,
  className
}: {
  currentBookId?: string;
  onSelectChapter: (bookId: string, chapter: number) => void;
  className?: string;
}) {
  const [searchParams] = useSearchParams();
  const testament = searchParams.get("testament");

  const defaultOpen = testament === "new" ? "new-testament" :
    testament === "old" ? "old-testament" :
      currentBookId ? (bibleBooks.find(b => b.id === currentBookId)?.testament === "new" ? "new-testament" : "old-testament") :
        undefined;

  return (
    <ScrollArea className={cn("h-full", className)}>
      <div className="p-4">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2 text-foreground">
          <BookOpen className="h-5 w-5 text-primary" />
          Livros da Bíblia
        </h2>

        <Accordion type="multiple" defaultValue={defaultOpen ? [defaultOpen] : []} className="space-y-2">
          {/* Old Testament */}
          <AccordionItem value="old-testament" className="border rounded-lg overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 text-base font-medium">
              Antigo Testamento
              <span className="text-xs text-muted-foreground ml-2">(39)</span>
            </AccordionTrigger>
            <AccordionContent className="pt-0">
              <Accordion type="single" collapsible className="px-2 pb-2">
                {oldTestamentBooks.map((book) => (
                  <AccordionItem
                    key={book.id}
                    value={book.id}
                    className={cn(
                      "border-0",
                      currentBookId === book.id && "bg-primary/5 rounded-lg"
                    )}
                  >
                    <AccordionTrigger className="py-2 px-3 text-sm hover:no-underline hover:text-primary">
                      {book.name}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-5 gap-1.5 p-2">
                        {Array.from({ length: book.chapters }, (_, i) => (
                          <button
                            key={i + 1}
                            onClick={() => onSelectChapter(book.id, i + 1)}
                            className="p-2 text-xs text-center rounded-md border border-border/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AccordionContent>
          </AccordionItem>

          {/* New Testament */}
          <AccordionItem value="new-testament" className="border rounded-lg overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 text-base font-medium">
              Novo Testamento
              <span className="text-xs text-muted-foreground ml-2">(27)</span>
            </AccordionTrigger>
            <AccordionContent className="pt-0">
              <Accordion type="single" collapsible className="px-2 pb-2">
                {newTestamentBooks.map((book) => (
                  <AccordionItem
                    key={book.id}
                    value={book.id}
                    className={cn(
                      "border-0",
                      currentBookId === book.id && "bg-primary/5 rounded-lg"
                    )}
                  >
                    <AccordionTrigger className="py-2 px-3 text-sm hover:no-underline hover:text-primary">
                      {book.name}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-5 gap-1.5 p-2">
                        {Array.from({ length: book.chapters }, (_, i) => (
                          <button
                            key={i + 1}
                            onClick={() => onSelectChapter(book.id, i + 1)}
                            className="p-2 text-xs text-center rounded-md border border-border/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </ScrollArea>
  );
}

const BibleReading = () => {
  const { bookId, chapter } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { fontSize, increaseFontSize, decreaseFontSize, resetFontSize } = useFontSize();

  const book = bookId ? bibleBooks.find((b) => b.id === bookId) : null;
  const chapterNum = parseInt(chapter || "1", 10);

  // Use the custom hook for fetching chapter data
  const { data: chapterData, isLoading, isError } = useBibleChapter(bookId, chapterNum);

  const handleSelectChapter = (selectedBookId: string, selectedChapter: number) => {
    navigate(`/ler/${selectedBookId}/${selectedChapter}`);
    setSidebarOpen(false);
  };

  // Se estamos em /ler sem nenhum livro selecionado, mostra a tela de boas-vindas
  if (!bookId) {
    return (
      <MainLayout showFooter={false}>
        <div className="flex h-[calc(100vh-4rem)]">
          {/* Sidebar - sempre visível em desktop quando nenhum livro está selecionado */}
          <aside className="hidden lg:block w-80 border-r bg-sidebar">
            <BibleSidebar
              currentBookId={bookId}
              onSelectChapter={handleSelectChapter}
            />
          </aside>

          {/* Conteúdo Principal - Instruções */}
          <main className="flex-1 flex items-center justify-center p-6">
            <div className="text-center max-w-md space-y-6">
              <div className="inline-flex p-4 rounded-full bg-primary/10">
                <BookOpen className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-3xl font-biblical font-bold text-foreground">
                Ler a Bíblia
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Selecione um livro e capítulo no menu ao lado para começar sua leitura.
              </p>

              {/* Mobile button to open sidebar */}
              <Button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden gap-2"
                size="lg"
              >
                <Menu className="h-5 w-5" />
                Escolher Livro
              </Button>
            </div>
          </main>

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                onClick={() => setSidebarOpen(false)}
              />
              <aside className="absolute left-0 top-0 h-full w-80 bg-sidebar border-r shadow-xl animate-slide-up">
                <div className="flex items-center justify-between p-4 border-b">
                  <span className="font-semibold">Selecionar Livro</span>
                  <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <BibleSidebar
                  currentBookId={bookId}
                  onSelectChapter={handleSelectChapter}
                  className="h-[calc(100%-57px)]"
                />
              </aside>
            </div>
          )}
        </div>
      </MainLayout>
    );
  }

  // Book not found
  if (!book) {
    return (
      <MainLayout>
        <div className="container py-12 text-center">
          <h1 className="text-2xl font-biblical mb-4">Livro não encontrado</h1>
          <Button asChild>
            <Link to="/ler">Voltar à Bíblia</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  const hasPrev = chapterNum > 1;
  const hasNext = chapterNum < book.chapters;
  const bookIndex = bibleBooks.findIndex((b) => b.id === bookId);
  const prevBook = bookIndex > 0 ? bibleBooks[bookIndex - 1] : null;
  const nextBook = bookIndex < bibleBooks.length - 1 ? bibleBooks[bookIndex + 1] : null;

  const handlePrev = () => {
    if (hasPrev) {
      navigate(`/ler/${bookId}/${chapterNum - 1}`);
    } else if (prevBook) {
      navigate(`/ler/${prevBook.id}/${prevBook.chapters}`);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      navigate(`/ler/${bookId}/${chapterNum + 1}`);
    } else if (nextBook) {
      navigate(`/ler/${nextBook.id}/1`);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    const text = `${book.name} ${chapterNum} - Bíblia Online`;

    if (navigator.share) {
      try {
        await navigator.share({ title: text, url });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copiado!");
    }
  };

  const handleCopyChapter = async () => {
    if (!chapterData) return;
    const text = chapterData.verses
      .map((v) => `${v.number}. ${v.text}`)
      .join("\n");
    await navigator.clipboard.writeText(`${book.name} ${chapterNum}\n\n${text}`);
    toast.success("Capítulo copiado!");
  };

  return (
    <MainLayout showFooter={false}>
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-80 border-r bg-sidebar">
          <BibleSidebar
            currentBookId={bookId}
            onSelectChapter={handleSelectChapter}
          />
        </aside>

        {/* Main Reading Area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Top Controls Bar */}
          <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b bg-background/95 backdrop-blur">
            <div className="flex items-center gap-2">
              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>

              <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
                <Link to="/ler" className="gap-2">
                  <BookOpen className="h-4 w-4" />
                  Todos os Livros
                </Link>
              </Button>
            </div>

            {/* Font Size Controls */}
            <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={decreaseFontSize}
                className="h-8 w-8"
                title="Diminuir fonte"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={resetFontSize}
                className="h-8 w-8"
                title="Fonte padrão"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={increaseFontSize}
                className="h-8 w-8"
                title="Aumentar fonte"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" onClick={handleShare} title="Compartilhar">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleCopyChapter} title="Copiar capítulo" disabled={!chapterData}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Reading Content */}
          <ScrollArea className="flex-1">
            <div className="max-w-3xl mx-auto px-4 md:px-8 py-8 md:py-12">
              {/* Title */}
              <header className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-biblical font-bold text-foreground mb-2">
                  {book.name} {chapterNum}
                </h1>
                {chapterData?.title && (
                  <p className="text-muted-foreground italic text-lg">{chapterData.title}</p>
                )}
              </header>

              {/* Content */}
              {isLoading ? (
                <ChapterSkeleton />
              ) : isError ? (
                <div className="text-center py-16 text-muted-foreground">
                  <BookOpen className="h-16 w-16 mx-auto mb-6 opacity-30" />
                  <p className="text-xl mb-3 font-medium">Erro ao carregar capítulo</p>
                  <p className="text-base max-w-sm mx-auto mb-4">
                    Verifique sua conexão com a internet e tente novamente. A Bíblia completa requer acesso online.
                  </p>
                  <Button onClick={() => window.location.reload()}>
                    Tentar novamente
                  </Button>
                </div>
              ) : chapterData ? (
                <article className="font-biblical space-y-5" style={{ fontSize: `${fontSize}px` }}>
                  {chapterData.verses.map((verse) => (
                    <p
                      key={verse.number}
                      className="leading-relaxed text-foreground/90 group flex items-start"
                    >
                      <sup className="text-primary font-bold mr-2 text-[0.7em] mt-1 select-none flex-shrink-0">
                        {verse.number}
                      </sup>
                      <span className="flex-1">{verse.text}</span>
                      <VerseActions
                        verseNumber={verse.number}
                        verseText={verse.text}
                        bookName={book.name}
                        chapter={chapterNum}
                      />
                    </p>
                  ))}
                </article>
              ) : (
                <div className="text-center py-16 text-muted-foreground">
                  <BookOpen className="h-16 w-16 mx-auto mb-6 opacity-30" />
                  <p className="text-xl mb-3 font-medium">Capítulo não disponível</p>
                  <p className="text-base max-w-sm mx-auto">
                    Este capítulo ainda não está disponível. Por favor, tente outro capítulo.
                  </p>
                </div>
              )}

              {/* Bottom Navigation */}
              <nav className="flex items-center justify-between mt-12 pt-8 border-t">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={!hasPrev && !prevBook}
                  className="gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {hasPrev ? `Capítulo ${chapterNum - 1}` : prevBook ? `${prevBook.abbrev} ${prevBook.chapters}` : "Anterior"}
                  </span>
                  <span className="sm:hidden">Anterior</span>
                </Button>

                <span className="text-sm text-muted-foreground font-medium">
                  {chapterNum} de {book.chapters}
                </span>

                <Button
                  variant="outline"
                  onClick={handleNext}
                  disabled={!hasNext && !nextBook}
                  className="gap-2"
                >
                  <span className="hidden sm:inline">
                    {hasNext ? `Capítulo ${chapterNum + 1}` : nextBook ? `${nextBook.abbrev} 1` : "Próximo"}
                  </span>
                  <span className="sm:hidden">Próximo</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </nav>

              {/* Chapter Quick Grid */}
              <section className="mt-12">
                <h2 className="text-lg font-semibold mb-4 text-foreground">Ir para capítulo</h2>
                <div className="grid grid-cols-10 sm:grid-cols-15 gap-2">
                  {Array.from({ length: book.chapters }, (_, i) => (
                    <Link
                      key={i + 1}
                      to={`/ler/${bookId}/${i + 1}`}
                      className={cn(
                        "p-2 text-center text-sm rounded-lg border transition-all",
                        i + 1 === chapterNum
                          ? "bg-primary text-primary-foreground border-primary font-semibold shadow-md"
                          : "border-border/50 hover:bg-primary/10 hover:border-primary/50"
                      )}
                    >
                      {i + 1}
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          </ScrollArea>
        </main>

        {/* Overlay da Sidebar Mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="absolute left-0 top-0 h-full w-80 bg-sidebar border-r shadow-xl">
              <div className="flex items-center justify-between p-4 border-b">
                <span className="font-semibold">Selecionar Livro</span>
                <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <BibleSidebar
                currentBookId={bookId}
                onSelectChapter={handleSelectChapter}
                className="h-[calc(100%-57px)]"
              />
            </aside>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default BibleReading;
