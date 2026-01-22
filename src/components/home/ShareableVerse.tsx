import { useState } from "react";
import { Copy, Share2, Check, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { getDailyVerse, formatReference } from "@/data/bible";

export function ShareableVerse() {
  const [copied, setCopied] = useState(false);
  const verse = getDailyVerse();
  const fullText = `"${verse.text}" — ${formatReference(verse.book, verse.chapter, verse.verse)}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    toast.success("Versículo copiado para a área de transferência!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: fullText, title: "Versículo Bíblico" });
      } catch {
        // User cancelled sharing
      }
    } else {
      handleCopy();
    }
  };

  return (
    <Card className="relative overflow-hidden border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-primary/10 shadow-xl shadow-primary/5">
      {/* Decorative elements */}
      <div className="absolute top-4 left-4 text-primary/10">
        <Quote className="h-16 w-16" />
      </div>
      <div className="absolute bottom-4 right-4 text-primary/10 rotate-180">
        <Quote className="h-16 w-16" />
      </div>
      
      <CardContent className="relative p-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
          <Share2 className="h-3.5 w-3.5" />
          Versículo para Compartilhar
        </div>
        
        <blockquote className="font-biblical text-xl md:text-2xl lg:text-3xl leading-relaxed text-foreground">
          "{verse.text}"
        </blockquote>
        
        <cite className="block text-primary font-semibold text-lg not-italic">
          — {formatReference(verse.book, verse.chapter, verse.verse)}
        </cite>
        
        <div className="flex justify-center gap-3 pt-2">
          <Button 
            variant="outline" 
            onClick={handleCopy} 
            className="gap-2 rounded-xl border-primary/30 hover:bg-primary hover:text-primary-foreground"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copiado!" : "Copiar"}
          </Button>
          <Button 
            onClick={handleShare} 
            className="gap-2 rounded-xl"
          >
            <Share2 className="h-4 w-4" />
            Compartilhar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
