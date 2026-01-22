import { Link } from "react-router-dom";
import { MainLayout } from "@/components/layout";
import { bibleThemes } from "@/data/bible";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Shield, Sparkles, Sun, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Heart,
  Shield,
  Sparkles,
  Sun,
};

const ThemesIndex = () => {
  return (
    <MainLayout>
      <div className="container py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-biblical font-bold mb-4">
            Temas Bíblicos
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Encontre versículos organizados por tema para momentos específicos da sua vida.
            Deixe a Palavra de Deus trazer paz e direção ao seu coração.
          </p>
        </div>

        {/* Themes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {bibleThemes.map((theme) => {
            const IconComponent = iconMap[theme.icon] || Heart;
            return (
              <Link key={theme.id} to={`/temas/${theme.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow group cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-xl">{theme.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{theme.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {theme.verses.length} versículos
                      </span>
                      <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Suggestion */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            Não encontrou o que procurava?{" "}
            <Link to="/ler" className="text-primary hover:underline">
              Explore a Bíblia completa
            </Link>
          </p>
        </div>
      </div>
    </MainLayout>
  );
};

export default ThemesIndex;
