import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MessageCircle, Phone, ArrowRight } from "lucide-react";

const ContactSection = () => {
  const email = "automacao@lucasbovo.com.br";

  const openWhatsApp = () => {
    window.open('https://w.app/lucasbovo', '_blank');
  };

  const openEmail = () => {
    window.open(`mailto:${email}?subject=Consultoria em Automações para Clínicas`, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Vamos Conversar
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Quer otimizar sua clínica e aumentar a produtividade? Entre em contato e agende uma consultoria gratuita!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* WhatsApp Card */}
            <Card className="bg-card border-border hover:shadow-xl transition-all duration-300 animate-fade-in group cursor-pointer" onClick={openWhatsApp}>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/20 transition-colors">
                  <MessageCircle className="h-8 w-8 text-green-500" />
                </div>
                <CardTitle className="text-xl text-foreground">WhatsApp</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">
                  Resposta rápida e atendimento personalizado
                </p>
                <div className="text-lg font-semibold text-foreground mb-4">
                  Agende sua consultoria gratuita
                </div>
                <Button 
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    openWhatsApp();
                  }}
                >
                  Agendar Consultoria
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Email Card */}
            <Card className="bg-card border-border hover:shadow-xl transition-all duration-300 animate-fade-in group cursor-pointer" onClick={openEmail}>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 transition-colors">
                  <Mail className="h-8 w-8 text-blue-500" />
                </div>
                <CardTitle className="text-xl text-foreground">Email</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">
                  Envie detalhes sobre sua clínica e necessidades
                </p>
                <div className="text-lg font-semibold text-foreground mb-4">
                  {email}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEmail();
                  }}
                >
                  Enviar Email
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <Card className="bg-primary/5 border-primary/20 animate-pulse-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Consultoria Gratuita de 30 Minutos
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Vamos analisar juntos como as automações podem transformar sua clínica. 
                  Sem compromisso, apenas resultados práticos.
                </p>
                <Button 
                  size="lg" 
                  className="text-xs md:text-lg px-3 py-3 md:px-8 md:py-6 w-full md:w-auto text-center"
                  onClick={openWhatsApp}
                >
                  Consultoria Gratuita de 30 Minutos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;