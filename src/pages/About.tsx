import { MainLayout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Book, Heart, Globe, Target, Shield } from "lucide-react";

const features = [
  {
    icon: Book,
    title: "Bíblia Completa",
    description: "Acesso à Bíblia Almeida Revista e Corrigida (ARC) com todos os 66 livros, 1.189 capítulos e mais de 31.000 versículos.",
  },
  {
    icon: Heart,
    title: "Devocionais Diários",
    description: "Reflexões diárias para alimentar sua alma com a Palavra de Deus e aplicações práticas para o dia a dia.",
  },

  {
    icon: Globe,
    title: "Acesso Universal",
    description: "Plataforma 100% gratuita, acessível de qualquer dispositivo, sem anúncios ou distrações.",
  },
  {
    icon: Target,
    title: "Temas Bíblicos",
    description: "Versículos organizados por temas como ansiedade, medo, fé, amor e esperança para momentos específicos.",
  },
  {
    icon: Shield,
    title: "Sem Denominação",
    description: "Projeto neutro e ecumênico, focado apenas na Palavra de Deus sem tendências denominacionais.",
  },
];

export default function About() {
  return (
    <MainLayout>
      <div className="container py-12 max-w-4xl">
        {/* Cabeçalho */}
        <div className="text-center mb-12 space-y-4">
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center p-6">
              <img src="/logo-icon.png" alt="Logo" className="w-full h-auto" />
            </div>
          </div>
          <h1 className="font-biblical text-4xl md:text-5xl font-bold text-foreground">
            Sobre o Projeto
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Bíblia Viva & Acessível é uma plataforma cristã, gratuita e sem fins lucrativos,
            dedicada a levar a Palavra de Deus a todos os corações.
          </p>
        </div>

        {/* Missão */}
        <Card className="mb-12 border-primary/20">
          <CardContent className="p-8">
            <h2 className="font-biblical text-2xl font-semibold mb-4 text-primary">
              Nossa Missão
            </h2>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Tornar a Bíblia Sagrada acessível a todas as pessoas, em qualquer lugar,
              a qualquer momento. Acreditamos que a Palavra de Deus tem o poder de
              transformar vidas, trazer esperança aos aflitos e luz aos que andam em
              trevas. Por isso, trabalhamos para que nada impeça o acesso às Escrituras —
              nem barreiras tecnológicas, nem financeiras, nem de qualquer outra natureza.
            </p>
          </CardContent>
        </Card>

        {/* Recursos */}
        <section className="mb-12">
          <h2 className="font-biblical text-2xl font-semibold text-center mb-8">
            O Que Oferecemos
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="hover:border-primary/30 transition-colors">
                <CardContent className="p-6 space-y-3">
                  <feature.icon className="h-8 w-8 text-primary" />
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Versão da Bíblia */}
        <Card className="mb-12 bg-muted/30">
          <CardContent className="p-8">
            <h2 className="font-biblical text-2xl font-semibold mb-4">
              Sobre a Tradução
            </h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Utilizamos a tradução <strong>Almeida Revista e Corrigida (ARC)</strong>,
              uma das versões mais respeitadas e utilizadas no Brasil. Publicada pela
              primeira vez em 1898 e revisada ao longo dos anos, a ARC mantém fidelidade
              ao texto original enquanto oferece uma linguagem acessível aos leitores
              de língua portuguesa.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              A tradução de João Ferreira de Almeida é fruto de décadas de trabalho
              meticuloso e tem sido uma bênção para milhões de cristãos de fala portuguesa
              ao redor do mundo.
            </p>
          </CardContent>
        </Card>

        {/* Valores */}
        <section className="text-center">
          <h2 className="font-biblical text-2xl font-semibold mb-6">
            Nossos Valores
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["Fidelidade à Palavra", "Gratuidade", "Acessibilidade", "Simplicidade", "Neutralidade"].map((value) => (
              <span
                key={value}
                className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
              >
                {value}
              </span>
            ))}
          </div>
        </section>

        {/* Versículo final */}
        <div className="mt-12 text-center">
          <blockquote className="font-biblical text-xl md:text-2xl text-foreground/80 italic max-w-2xl mx-auto">
            "Lâmpada para os meus pés é tua palavra, e luz para o meu caminho."
          </blockquote>
          <cite className="block mt-2 text-primary font-medium">— Salmos 119:105</cite>
        </div>
      </div>
    </MainLayout >
  );
}
