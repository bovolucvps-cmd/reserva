import { ArrowRight, CheckCircle, Clock, MessageSquare, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
const DemoSection = () => {
  const workflowSteps = [{
    title: "Paciente entra em contato",
    description: "Via WhatsApp, site ou telefone",
    icon: MessageSquare
  }, {
    title: "Recebe confirmação automática",
    description: "Sistema responde instantaneamente",
    icon: CheckCircle
  }, {
    title: "Agenda é atualizada",
    description: "Integração direta com Google Calendar",
    icon: Clock
  }, {
    title: "Lembretes automáticos",
    description: "24h, 2h e 30min antes da consulta",
    icon: Star
  }, {
    title: "Fluxo pós-consulta",
    description: "Pesquisa de satisfação e agendamento de retorno",
    icon: CheckCircle
  }];
  const results = [{
    title: "Antes",
    stats: ["30% de faltas nas consultas", "2h/dia gastas com agendamentos", "Baixa taxa de retorno"],
    color: "text-destructive"
  }, {
    title: "Depois",
    stats: ["Apenas 10% de faltas", "30min/dia gastas com agendamentos", "70% mais retornos agendados"],
    color: "text-green-500"
  }];
  return <section id="como-funciona" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Como Funciona
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">Veja exemplos de como minhas automações transformam a rotina da clínica:</p>
          </div>

          {/* Workflow */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-12 text-foreground">
              Fluxo de Automação
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {workflowSteps.map((step, index) => <div key={index} className="flex flex-col items-center text-center animate-fade-in" style={{
              animationDelay: `${index * 0.2}s`
            }}>
                  <div className="relative">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 shadow-lg">
                      <step.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    {index < workflowSteps.length - 1 && <ArrowRight className="hidden md:block absolute top-1/2 -right-12 w-6 h-6 text-primary transform -translate-y-1/2" />}
                  </div>
                  <h4 className="font-semibold text-foreground mb-2 max-w-32">
                    {step.title}
                  </h4>
                  <p className="text-sm text-muted-foreground max-w-32">
                    {step.description}
                  </p>
                </div>)}
            </div>
          </div>

          {/* Example Messages */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
              Mensagens Automáticas
            </h3>
            <div className="max-w-2xl mx-auto">
              <Card className="bg-card border-border animate-slide-in">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Exemplo de Confirmação</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-muted-foreground italic">
                      "Olá Maria, sua consulta com Dra. Silva está confirmada para 
                      <span className="font-semibold text-foreground"> 15/03 às 14:30</span>. 
                      Para reagendar, responda REAGENDAR. Para confirmar, responda OK."
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Before/After Results */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-12 text-foreground">
              Resultados Comprovados
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {results.map((result, index) => <Card key={index} className="bg-card border-border animate-fade-in" style={{
              animationDelay: `${index * 0.2}s`
            }}>
                  <CardHeader>
                    <CardTitle className={`text-xl ${result.color}`}>
                      {result.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.stats.map((stat, statIndex) => <li key={statIndex} className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-destructive' : 'bg-green-500'}`}></div>
                          <span className="text-muted-foreground">{stat}</span>
                        </li>)}
                    </ul>
                  </CardContent>
                </Card>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default DemoSection;