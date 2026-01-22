import { useParams, Link } from "react-router-dom";
import { MainLayout } from "@/components/layout";
import { bibleThemes } from "@/data/bible";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Share2, Copy, Heart, Shield, Sparkles, Sun } from "lucide-react";
import { toast } from "sonner";

const iconMap: Record<string, React.ElementType> = {
  Heart,
  Shield,
  Sparkles,
  Sun,
};

const ThemePage = () => {
  const { themeId } = useParams();
  const theme = bibleThemes.find((t) => t.id === themeId);

  if (!theme) {
    return (
      <MainLayout>
        <div className="container py-12 text-center">
          <h1 className="text-2xl font-biblical mb-4">Tema não encontrado</h1>
          <Button asChild>
            <Link to="/temas">Ver todos os temas</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  const IconComponent = iconMap[theme.icon] || Heart;

  const handleShare = async () => {
    const url = window.location.href;
    const text = `Versículos sobre ${theme.name} - Bíblia Online`;

    if (navigator.share) {
      try {
        await navigator.share({ title: text, url });
      } catch (err) {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copiado!");
    }
  };

  const handleCopyVerse = async (verse: typeof theme.verses[0]) => {
    const text = `"${verse.text}" - ${verse.book} ${verse.chapter}:${verse.verse}`;
    await navigator.clipboard.writeText(text);
    toast.success("Versículo copiado!");
  };

  return (
    <MainLayout>
      <div className="container py-12 max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/temas" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Todos os Temas
            </Link>
          </Button>
          <Button variant="ghost" size="icon" onClick={handleShare}>
            <Share2 className="h-4 w-4" />
          </Button>
        </div>

        {/* Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
            <IconComponent className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-biblical font-bold mb-2">{theme.name}</h1>
          <p className="text-muted-foreground">{theme.description}</p>
        </div>

        {/* Verses */}
        <div className="space-y-6">
          {theme.verses.map((verse, index) => (
            <Card key={index} className="group">
              <CardContent className="py-6 relative">
                <blockquote className="text-lg leading-relaxed mb-4 font-biblical">
                  "{verse.text}"
                </blockquote>
                <div className="flex items-center justify-between">
                  <cite className="text-primary font-semibold not-italic">
                    {verse.book} {verse.chapter}:{verse.verse}
                  </cite>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyVerse(verse)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity gap-2"
                  >
                    <Copy className="h-4 w-4" />
                    Copiar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Related themes */}
        <div className="mt-12">
          <h2 className="text-lg font-semibold mb-4">Outros temas</h2>
          <div className="flex flex-wrap gap-2">
            {bibleThemes
              .filter((t) => t.id !== themeId)
              .map((t) => {
                const Icon = iconMap[t.icon] || Heart;
                return (
                  <Button key={t.id} variant="outline" size="sm" asChild>
                    <Link to={`/temas/${t.id}`} className="gap-2">
                      <Icon className="h-4 w-4" />
                      {t.name}
                    </Link>
                  </Button>
                );
              })}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ThemePage;
