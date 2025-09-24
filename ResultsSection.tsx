import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, ArrowUp, ArrowDown } from "lucide-react";
const ResultsSection = () => {
  const successCases = [{
    title: "Caso: Agendamentos",
    subtitle: "Automação inteligente de consultas médicas",
    beforeTitle: "Antes da Automação",
    beforeMetrics: ["Gestão manual do agendas", "Faltas frequentes", "Tarefas repetitivas", "Horas perdidas"],
    beforeValue: "50 agendamentos/mês",
    afterTitle: "Depois da Automação",
    afterMetrics: ["Agendamento via chatbot", "Agenda sincronizada", "Lembretes automáticos", "Processo otimizado"],
    afterValue: "120+ agendamentos/mês"
  }, {
    title: "Caso: Faltas",
    subtitle: "Sistema inteligente de lembretes e confirmações",
    beforeTitle: "Problema Identificado",
    beforeMetrics: ["40% de taxa de faltas", "Agenda mal otimizada", "Perda de tempo médico", "Receita reduzida"],
    beforeValue: "40% taxa de faltas",
    afterTitle: "Solução Implementada",
    afterMetrics: ["Lembretes automáticos eficazes", "Confirmação via WhatsApp", "Reagendamentos simplificados", "Base de confiança"],
    afterValue: "7% taxa de faltas"
  }];
  return <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Casos de Sucesso
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">Veja como minhas automações transformaram clínicas reais, com resultados mensuráveis</p>
          </div>

          <div className="space-y-12">
            {successCases.map((caseStudy, index) => <div key={index} className="animate-fade-in" style={{
            animationDelay: `${index * 0.3}s`
          }}>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {caseStudy.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {caseStudy.subtitle}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Before */}
                  <Card className="bg-muted/50 border-border hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <TrendingDown className="h-6 w-6 text-muted-foreground" />
                        <h4 className="text-lg font-semibold text-foreground">
                          {caseStudy.beforeTitle}
                        </h4>
                      </div>
                      
                      <ul className="space-y-2 mb-6">
                        {caseStudy.beforeMetrics.map((metric, i) => <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="w-2 h-2 bg-muted-foreground rounded-full"></span>
                            {metric}
                          </li>)}
                      </ul>
                      
                      <div className="text-center py-3 px-4 bg-muted rounded-lg text-muted-foreground font-bold">
                        {caseStudy.beforeValue}
                      </div>
                    </CardContent>
                  </Card>

                  {/* After */}
                  <Card className="bg-primary/5 border-primary/20 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="h-6 w-6 text-primary" />
                        <h4 className="text-lg font-semibold text-foreground">
                          {caseStudy.afterTitle}
                        </h4>
                      </div>
                      
                      <ul className="space-y-2 mb-6">
                        {caseStudy.afterMetrics.map((metric, i) => <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="w-2 h-2 bg-primary rounded-full"></span>
                            {metric}
                          </li>)}
                      </ul>
                      
                      <div className="text-center py-3 px-4 bg-primary/10 rounded-lg text-primary font-bold">
                        {caseStudy.afterValue}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>)}
          </div>

          {/* Bottom Section */}
          <div className="mt-16 text-center">
            <div className="bg-card border border-border rounded-lg p-8 animate-fade-in">
              <h3 className="text-2xl font-bold text-foreground mb-4">Como Funcionam Minhas Automações</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Cada automação é personalizada para as necessidades específicas da sua clínica, 
                garantindo resultados reais e mensuráveis.
              </p>
              
              <div className="grid md:grid-cols-4 gap-4 text-sm">
                <div className="flex flex-col items-center gap-2 p-4 bg-primary/5 rounded-lg">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">1</span>
                  <span className="font-medium">Análise da Clínica</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-4 bg-primary/5 rounded-lg">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">2</span>
                  <span className="font-medium">Configuração Personalizada</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-4 bg-primary/5 rounded-lg">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">3</span>
                  <span className="font-medium">Implementação</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-4 bg-primary/5 rounded-lg">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">4</span>
                  <span className="font-medium">Acompanhamento</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default ResultsSection;