import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { getDailyVerse, formatReference } from "@/data/bible";
import { SearchDialog } from "@/components/search/SearchDialog";

export function HeroSection() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const dailyVerse = getDailyVerse();

  const heroImages = [
    "/hero-1.png",
    "/hero-2.png",
    "/hero-3.png"
  ];

  // Rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Rotating Background Images */}
      {heroImages.map((img, index) => (
        <div
          key={img}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImage ? "opacity-100" : "opacity-0"
            }`}
        >
          <div className="absolute inset-0 bg-black/60 z-10" /> {/* Dark overlay for readability */}
          <img
            src={img}
            alt={`Background ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="container relative z-20">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          {/* Daily verse quote */}
          <blockquote className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium border border-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Versículo do Dia
            </div>

            <p className="font-biblical text-2xl md:text-4xl lg:text-5xl leading-relaxed text-white drop-shadow-md">
              "{dailyVerse.text}"
            </p>

            <cite className="block text-lg md:text-xl text-white/90 font-medium not-italic drop-shadow-sm">
              — {formatReference(dailyVerse.book, dailyVerse.chapter, dailyVerse.verse)}
            </cite>
          </blockquote>

          {/* Search bar */}
          <div
            className="relative max-w-2xl mx-auto animate-slide-up cursor-pointer group"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            <Input
              type="text"
              placeholder="Busque por versículos, temas ou sentimentos..."
              className="pl-14 pr-20 h-16 text-base md:text-lg rounded-2xl border-2 border-white/20 bg-white/95 shadow-xl shadow-black/20 focus:border-primary focus:ring-primary cursor-pointer hover:bg-white transition-all text-foreground placeholder:text-muted-foreground"
              readOnly
            />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground bg-muted/20 px-2 py-1 rounded hidden sm:block border border-border/50">
              Ctrl+K
            </span>
          </div>
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </section>
  );
}
