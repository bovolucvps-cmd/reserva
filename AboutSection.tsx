import { Shield, Award, Users, CheckCircle, Brain } from "lucide-react";
const AboutSection = () => {
  return <section id="sobre" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Quem Sou Eu
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="animate-fade-in">
              <div className="prose prose-lg">
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Olá! Sou <span className="text-primary font-semibold">Lucas Bovo</span>, especialista em automações com inteligência artificial para clínicas, 
                  com experiência em otimizar agendamentos, lembretes e fluxos de comunicação com pacientes.
                </p>
                
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">Meu diferencial é entregar soluções personalizadas utilizando I.A que aumentam a produtividade da equipe e melhoram a experiência do paciente.</p>
                
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">Trabalho com foco em resultados, confiabilidade e integração total com seus sistemas de gestão.</p>
                
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-8">
                  <p className="text-lg text-primary font-medium italic text-center">
                    "Meu objetivo é otimizar processos da sua clínica, economizando tempo e aumentando a satisfação dos pacientes."
                  </p>
                </div>

                {/* Key Points */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                    <span className="text-foreground">Especialista em automações com inteligência artificial para clínicas de estética</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                    <span className="text-foreground">Integração completa com sistemas de gestão</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                    <span className="text-foreground">Foco em resultados mensuráveis e ROI</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="animate-slide-in">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Confiabilidade</h3>
                  <p className="text-sm text-muted-foreground">Sistemas seguros e estáveis para sua clínica</p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Foco em Resultados</h3>
                  <p className="text-sm text-muted-foreground">Soluções que geram impacto real no seu negócio</p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                  <Brain className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Sistemas Inteligentes</h3>
                  <p className="text-sm text-muted-foreground">Fluxos inteligentes e otimizados que trabalham sozinho usando IA</p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Atendimento Personalizado</h3>
                  <p className="text-sm text-muted-foreground">Suporte dedicado para o sucesso da sua clínica</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutSection;