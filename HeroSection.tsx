import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, MessageSquare, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Tecnologia e estética em harmonia" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-primary/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text leading-tight text-slate-50">
            Revolucione sua Clínica de Estética com IA
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">Automatize agendamentos, reduza faltas e aumente sua receita com meus agentes inteligentes personalizados para clínicas de estética.</p>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-6 animate-slide-in">
              <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-foreground">90%</div>
              <div className="text-sm text-muted-foreground">Redução de faltas</div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-6 animate-slide-in" style={{
            animationDelay: '0.2s'
          }}>
              <MessageSquare className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-foreground">24/7</div>
              <div className="text-sm text-muted-foreground">Atendimento automático e inteligente</div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-6 animate-slide-in" style={{
            animationDelay: '0.4s'
          }}>
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-foreground">60%</div>
              <div className="text-sm text-muted-foreground">Aumento na receita</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-sm sm:text-lg px-4 sm:px-8 py-4 sm:py-6 w-full sm:w-auto animate-pulse-glow" onClick={() => window.open('https://w.app/lucasbovo', '_blank')}>
              Quero agendar uma consultoria gratuita!
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6" onClick={() => scrollToSection('servicos')}>
              Ver Como Funciona
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;