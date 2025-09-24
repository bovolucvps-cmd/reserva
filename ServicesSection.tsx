import { Calendar, MessageCircle, BarChart3, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const ServicesSection = () => {
  const services = [
    {
      icon: Calendar,
      title: "Agendamento Automático de Consultas",
      description: "Sistema inteligente que gerencia sua agenda automaticamente",
      features: [
        "Integração com Google Calendar",
        "Confirmação automática de horários",
        "Redução de faltas e cancelamentos de última hora"
      ]
    },
    {
      icon: MessageCircle,
      title: "Lembretes e Confirmações",
      description: "Comunicação automática com seus pacientes",
      features: [
        "Envio automático por WhatsApp ou email",
        "Ajuste de horários e reagendamento simplificado",
        "Mensagens personalizadas por tipo de procedimento"
      ]
    },
    {
      icon: BarChart3,
      title: "Fluxo Pós-Consulta",
      description: "Acompanhamento contínuo após os atendimentos",
      features: [
        "Pesquisa de satisfação e NPS automático",
        "Incentivo a retornos e acompanhamento",
        "Relatórios de satisfação do cliente"
      ]
    },
    {
      icon: Users,
      title: "Nutrição de Leads",
      description: "Converta visitantes em pacientes fiéis",
      features: [
        "Sequências automáticas para novos pacientes",
        "Engajamento contínuo até o primeiro agendamento",
        "Campanhas segmentadas por interesse"
      ]
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Meus Serviços
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Confira as automações que posso implementar na sua clínica:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="bg-card border-border hover:shadow-xl transition-all duration-300 animate-fade-in group"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-foreground">
                        {service.title}
                      </CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-muted-foreground text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;