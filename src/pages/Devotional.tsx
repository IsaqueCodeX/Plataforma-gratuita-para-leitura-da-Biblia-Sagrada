import { MainLayout } from "@/components/layout";
import { getTodayDevotional, formatDatePtBr } from "@/data/devotionals";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, BookOpen, Heart } from "lucide-react";

const Devotional = () => {
  const devotional = getTodayDevotional();
  return (
    <MainLayout>
      <div className="container py-12 max-w-3xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-primary mb-2"><Calendar className="h-5 w-5" /><span className="capitalize">{formatDatePtBr(devotional.date)}</span></div>
          <h1 className="text-3xl font-biblical font-bold">{devotional.title}</h1>
        </div>
        <Card className="mb-8 border-primary/20 bg-primary/5">
          <CardContent className="p-6 text-center">
            <p className="font-biblical text-xl italic">"{devotional.verse.text}"</p>
            <p className="text-primary font-medium mt-2">— {devotional.verse.book} {devotional.verse.chapter}:{devotional.verse.verse}</p>
          </CardContent>
        </Card>
        <div className="space-y-8 font-biblical text-lg leading-relaxed">
          <div><h2 className="flex items-center gap-2 font-sans font-semibold text-xl mb-3"><BookOpen className="h-5 w-5 text-primary" />Reflexão</h2><p className="text-foreground/90">{devotional.reflection}</p></div>
          <div><h2 className="flex items-center gap-2 font-sans font-semibold text-xl mb-3"><Heart className="h-5 w-5 text-primary" />Oração</h2><p className="text-foreground/90 italic">{devotional.prayer}</p></div>
          <div className="bg-muted/50 p-6 rounded-lg"><h2 className="font-sans font-semibold text-lg mb-2">Aplicação Prática</h2><p className="text-foreground/80">{devotional.application}</p></div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Devotional;
