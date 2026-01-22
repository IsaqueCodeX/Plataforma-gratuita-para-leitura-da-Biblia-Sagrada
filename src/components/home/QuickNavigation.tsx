import { Link } from "react-router-dom";
import { BookOpen, BookMarked, Heart, Sparkles, Shield, Sun, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const quickLinks = [
  { 
    href: "/ler?testament=old", 
    label: "Antigo Testamento", 
    icon: BookOpen, 
    description: "39 livros",
    color: "from-amber-500/10 to-orange-500/10",
    iconColor: "text-amber-600 dark:text-amber-400"
  },
  { 
    href: "/ler?testament=new", 
    label: "Novo Testamento", 
    icon: BookMarked, 
    description: "27 livros",
    color: "from-blue-500/10 to-indigo-500/10",
    iconColor: "text-blue-600 dark:text-blue-400"
  },
  { 
    href: "/temas/ansiedade", 
    label: "Ansiedade", 
    icon: Heart, 
    description: "Paz para o coração",
    color: "from-rose-500/10 to-pink-500/10",
    iconColor: "text-rose-600 dark:text-rose-400"
  },
  { 
    href: "/temas/fe", 
    label: "Fé", 
    icon: Sparkles, 
    description: "Fortaleça sua fé",
    color: "from-purple-500/10 to-violet-500/10",
    iconColor: "text-purple-600 dark:text-purple-400"
  },
  { 
    href: "/temas/medo", 
    label: "Medo", 
    icon: Shield, 
    description: "Coragem em Deus",
    color: "from-slate-500/10 to-gray-500/10",
    iconColor: "text-slate-600 dark:text-slate-400"
  },
  { 
    href: "/temas/esperanca", 
    label: "Esperança", 
    icon: Sun, 
    description: "Promessas divinas",
    color: "from-yellow-500/10 to-amber-500/10",
    iconColor: "text-yellow-600 dark:text-yellow-400"
  },
];

export function QuickNavigation() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">
            Navegação Rápida
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Acesse rapidamente os testamentos ou encontre versículos por tema
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {quickLinks.map((link) => (
            <Link key={link.href} to={link.href} className="block">
              <Card className={`h-full border border-border/50 bg-gradient-to-br ${link.color} hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group cursor-pointer`}>
                <CardContent className="p-5 md:p-6 text-center space-y-3">
                  <div className={`inline-flex p-3 rounded-xl bg-background/80 shadow-sm ${link.iconColor}`}>
                    <link.icon className="h-7 w-7 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm md:text-base">{link.label}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{link.description}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 mx-auto text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
