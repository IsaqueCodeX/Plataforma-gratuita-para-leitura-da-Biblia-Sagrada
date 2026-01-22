import { MainLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Heart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Donate = () => {
  const pixKey = "00020126360014BR.GOV.BCB.PIX0114+55799960710605204000053039865802BR5925ISAQUE SANTOS DO NASCIMENT6009SAO PAULO62140510D70C922F116304CA2C";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    toast.success("Código PIX copiado para a área de transferência!");
  };

  return (
    <MainLayout>
      <div className="container py-12 md:py-20 flex items-center justify-center min-h-[80vh]">
        <div className="max-w-3xl w-full grid md:grid-cols-2 gap-8 items-center bg-card rounded-3xl shadow-2xl shadow-primary/5 p-8 border border-border/50">

          {/* Text Section */}
          <div className="text-left space-y-6">
            <div className="p-3 bg-primary/10 w-fit rounded-xl">
              <Heart className="h-8 w-8 text-primary" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-biblical font-bold text-foreground">
                Apoie o Projeto
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Este é um projeto sem fins lucrativos mantido pela comunidade.
                Sua oferta voluntária ajuda a cobrir custos de servidor e desenvolvimento,
                mantendo a palavra de Deus acessível a todos gratuitamente.
              </p>
            </div>

            <div className="space-y-1">
              <p className="font-medium text-foreground">Desenvolvido por:</p>
              <p className="text-primary font-medium">Isaque Santos Dev</p>
              <p className="text-sm text-muted-foreground italic">"Deus Seja Louvado"</p>
            </div>
          </div>

          {/* QR Code Section */}
          <Card className="border-0 shadow-none bg-muted/30">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-lg">Faça um PIX</CardTitle>
              <CardDescription>Escaneie o QR Code ou copie a chave</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-6 pt-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-border/50">
                <img
                  src="/pix-qrcode.png"
                  alt="QR Code PIX"
                  className="w-48 h-48 md:w-56 md:h-56 object-contain"
                />
              </div>

              <div className="w-full space-y-3">
                <Button
                  onClick={handleCopyPix}
                  className="w-full h-12 gap-2 text-base font-medium rounded-xl transition-all hover:scale-105 active:scale-95"
                  size="lg"
                >
                  <Copy className="h-4 w-4" />
                  Copiar Código PIX
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Identificação: Isaque Santos
                </p>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </MainLayout>
  );
};

export default Donate;
