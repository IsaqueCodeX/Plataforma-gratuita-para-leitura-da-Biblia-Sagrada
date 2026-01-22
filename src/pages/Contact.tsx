import { useState } from "react";
import { MainLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageCircle, Heart, Send } from "lucide-react";
import { toast } from "sonner";

const contactReasons = [
  { value: "duvida", label: "Dúvida sobre a Bíblia" },
  { value: "oracao", label: "Pedido de oração" },
  { value: "testemunho", label: "Compartilhar testemunho" },
  { value: "sugestao", label: "Sugestão para o site" },
  { value: "erro", label: "Reportar erro" },
  { value: "outro", label: "Outro assunto" },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simula envio
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Mensagem enviada com sucesso!", {
      description: "Responderemos em breve. Deus abençoe!",
    });

    setFormData({ name: "", email: "", reason: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <MainLayout>
      <div className="container py-12 max-w-4xl">
        {/* Cabeçalho */}
        <div className="text-center mb-12 space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <MessageCircle className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="font-biblical text-4xl md:text-5xl font-bold text-foreground">
            Contato
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos aqui para ouvir você. Envie sua mensagem, dúvida, 
            testemunho ou pedido de oração.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cards de informação */}
          <div className="space-y-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">E-mail</h3>
                <p className="text-sm text-muted-foreground">
                  contato@bibliaviva.com.br
                </p>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Heart className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Oração</h3>
                <p className="text-sm text-muted-foreground">
                  Cada pedido é levado em oração por nossa equipe
                </p>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <blockquote className="font-biblical text-sm italic text-foreground/70">
                  "Pedi, e dar-se-vos-á; buscai, e encontrareis; batei, e abrir-se-vos-á."
                </blockquote>
                <cite className="block mt-2 text-xs text-primary">— Mateus 7:7</cite>
              </CardContent>
            </Card>
          </div>

          {/* Formulário */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="font-biblical">Envie sua Mensagem</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Motivo do contato</Label>
                  <select
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    required
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Selecione...</option>
                    {contactReasons.map((reason) => (
                      <option key={reason.value} value={reason.value}>
                        {reason.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Escreva sua mensagem aqui..."
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>Enviando...</>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Seus dados são tratados com respeito e confidencialidade.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
