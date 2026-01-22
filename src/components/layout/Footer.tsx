import { Link } from "react-router-dom";
import { Book, Heart, Github, Linkedin, Smartphone, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleCopyPix = () => {
    navigator.clipboard.writeText("00020126360014BR.GOV.BCB.PIX0114+55799960710605204000053039865802BR5925ISAQUE SANTOS DO NASCIMENT6009SAO PAULO62140510D70C922F116304CA2C"); // Replace with actual pix key if available from QR code content, otherwise use placeholder or image only
    // Note: Since I don't have the raw content of the QR code user uploaded, I will display the image primarily.
  };

  return (
    <footer className="border-t border-border/50 bg-muted/20">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Logo e descrição */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <img src="/logo-icon.png" alt="Logo" className="h-6 w-auto" />
              </div>
              <span className="font-biblical text-lg font-semibold text-foreground">
                Bíblia Online
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Plataforma cristã, neutra e gratuita para leitura da Palavra de Deus.
              Leve a Bíblia com você onde quer que vá.
            </p>
          </div>

          {/* Links rápidos */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Links Rápidos</h3>
            <nav className="flex flex-col gap-2.5">
              <Link
                to="/ler"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Ler a Bíblia
              </Link>
              <Link
                to="/devocional"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Devocional Diário
              </Link>

              <Link
                to="/temas"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Versículos por Tema
              </Link>
            </nav>
          </div>

          {/* Institucional */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Apoie</h3>
            <nav className="flex flex-col gap-2.5">
              <Link
                to="/sobre"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Sobre o Projeto
              </Link>

              <Dialog>
                <DialogTrigger asChild>
                  <button className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-left">
                    <Heart className="h-3.5 w-3.5" />
                    Apoie o Projeto (Doar)
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Apoie o Projeto</DialogTitle>
                    <DialogDescription>
                      Ajude a manter este site online e gratuito para todos. Qualquer valor é bem-vindo!
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col items-center space-y-4 py-4">
                    <div className="bg-white p-4 rounded-xl shadow-sm border">
                      <img
                        src="/pix-qrcode.png"
                        alt="QR Code PIX"
                        className="w-48 h-48 object-contain"
                      />
                    </div>
                    <p className="text-sm text-center text-muted-foreground">
                      Escaneie o QR Code acima com o app do seu banco
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
            </nav>
          </div>
        </div>

        {/* Copyright e aviso */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col gap-6 text-center">

            {/* Developer Credits */}
            <div className="flex flex-col items-center gap-2">
              <p className="font-medium text-foreground">
                Desenvolvido por <span className="text-primary">Isaque Santos Dev</span>
              </p>
              <p className="text-sm text-muted-foreground italic">
                "Deus Seja Louvado"
              </p>
              <div className="flex items-center gap-4 mt-1">
                <a
                  href="https://www.linkedin.com/in/isaque-santos-720b8b15a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/IsaqueCodeX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="text-xs text-muted-foreground/60 space-y-1">
              <p>
                Projeto sem fins lucrativos. Baseado na Bíblia Sagrada - Almeida Revista e Corrigida (ARC).
              </p>
              <p>
                © {currentYear} Bíblia Online. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
