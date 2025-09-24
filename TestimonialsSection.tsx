import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
const TestimonialsSection = () => {
  const testimonials = [{
    name: "Dr. Maria Silva",
    specialty: "Cardiologista",
    clinic: "Clínica Cardiológica",
    text: "Em 3 meses, nossa média de faltas reduziram de 35% para apenas 3%. O sistema de lembretes automáticos via WhatsApp fez toda a diferença para nossa clínica. Economizamos mais de 6 horas por dia em tarefas administrativas.",
    rating: 5,
    highlight: "57% redução nas faltas"
  }, {
    name: "Dr. João Santos",
    specialty: "Ortopedista",
    clinic: "Centro Ortopédico Avançado",
    text: "A automação do agendamento aumentou nossa capacidade em 25%. Antes conseguíamos 40 consultas por semana, agora são mais de 100. O melhor: nossos pacientes adoram a praticidade do agendamento online 24h.",
    rating: 5,
    highlight: "25% mais agendamentos"
  }, {
    name: "Dra. Ana Costa",
    specialty: "Dermatologista",
    clinic: "Clínica DermaEstética",
    text: "O fluxo pós-consulta automatizado aumentou nosso NPS de 7 para 9.2. As pesquisas de satisfação chegam sozinhas, e o sistema de incentivo a retornos trouxe 40% mais consultas de acompanhamento.",
    rating: 5,
    highlight: "NPS aumentou para 9.2"
  }, {
    name: "Dr. Carlos Mendes",
    specialty: "Pediatra",
    clinic: "Pediatria Integrada",
    text: "Como pediatra, tempo é essencial. As automações me devolveram 8 horas por dia para focar no que realmente importa: meus pequenos pacientes. O investimento se pagou em menos de 2 meses.",
    rating: 5,
    highlight: "8h economizadas diariamente"
  }, {
    name: "Dra. Lucia Pereira",
    specialty: "Ginecologista",
    clinic: "Saúde da Mulher",
    text: "A integração com nosso CRM foi perfeita. Agora temos visibilidade total do funil de pacientes, desde o primeiro contato até o acompanhamento. Nossa taxa de conversão aumentou 180%.",
    rating: 5,
    highlight: "180% mais conversões"
  }, {
    name: "Dr. Rafael Oliveira",
    specialty: "Psiquiatra",
    clinic: "Mente Saudável",
    text: "O sistema de lembretes personalizados respeitou totalmente a sensibilidade da nossa especialidade. Pacientes se sentem mais acolhidos e nossa aderência ao tratamento subiu para 92%.",
    rating: 5,
    highlight: "92% aderência ao tratamento"
  }];
  return <section id="depoimentos" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">O que dizem meus clientes</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Depoimentos reais de profissionais que transformaram suas clínicas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => <Card key={index} className="bg-card border-border hover:shadow-xl transition-all duration-300 animate-fade-in" style={{
            animationDelay: `${index * 0.2}s`
          }}>
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current text-yellow-500" />)}
                  </div>
                  
                  <blockquote className="text-muted-foreground mb-4 leading-relaxed text-sm">
                    "{testimonial.text}"
                  </blockquote>
                  
                  <div className="bg-primary/10 border border-primary/20 rounded p-3 mb-4">
                    <div className="text-primary font-bold text-sm">
                      📈 {testimonial.highlight}
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="font-semibold text-foreground text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-primary font-medium">
                      {testimonial.specialty}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.clinic}
                    </div>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </div>
    </section>;
};
export default TestimonialsSection;