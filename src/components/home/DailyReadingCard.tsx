import { Link } from "react-router-dom";
import { Calendar, BookOpen, ArrowRight, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { bibleBooks } from "@/data/bible";
import { fetchChapter } from "@/services/bibleApi";

export function DailyReadingCard() {
  const [reading, setReading] = useState<{
    book: string;
    chapter: number;
    text: string;
    title: string;
    bookId: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const today = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  useEffect(() => {
    async function loadDailyReading() {
      try {
        const date = new Date();
        const dayOfYear = Math.floor(
          (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
        );

        // Select book based on circular index
        const bookIndex = dayOfYear % bibleBooks.length;
        const book = bibleBooks[bookIndex];

        // Select chapter based on day (simple hash to vary per book)
        const chapter = (dayOfYear % book.chapters) + 1;

        const data = await fetchChapter(book.id, chapter);

        if (data && data.verses.length > 0) {
          // Combine first two verses for preview
          const previewText = data.verses.slice(0, 2).map(v => v.text).join(" ");

          setReading({
            book: book.name,
            bookId: book.id,
            chapter: chapter,
            text: previewText,
            title: `Leitura Diária: ${book.name} ${chapter}`
          });
        }
      } catch (error) {
        console.error("Failed to load daily reading", error);
      } finally {
        setLoading(false);
      }
    }

    loadDailyReading();
  }, []);

  return (
    <Card className="overflow-hidden border border-border/50 bg-card shadow-xl shadow-primary/5 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300">
      <CardContent className="p-0">
        {/* Header with date */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-5 flex items-center justify-between border-b border-primary/10">
          <div className="flex items-center gap-3 text-foreground">
            <div className="p-2 rounded-lg bg-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Leitura do Dia</p>
              <p className="font-medium capitalize">{today}</p>
            </div>
          </div>
          <BookOpen className="h-6 w-6 text-primary/50" />
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary/50" />
            </div>
          ) : reading ? (
            <>
              <div>
                <h3 className="font-biblical text-2xl md:text-3xl font-semibold text-foreground mb-1">
                  {reading.book} {reading.chapter}
                </h3>
                <p className="text-muted-foreground italic">{reading.title}</p>
              </div>

              <p className="font-biblical text-foreground/80 leading-relaxed text-lg line-clamp-3">
                "{reading.text}..."
              </p>

              <Button asChild className="w-full gap-2 h-12 text-base rounded-xl group">
                <Link to={`/ler/${reading.bookId}/${reading.chapter}`}>
                  Ler Capítulo Completo
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </>
          ) : (
            <div className="text-center py-4 text-muted-foreground">
              Não foi possível carregar a leitura de hoje.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
