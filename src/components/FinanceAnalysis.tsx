import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Target, AlertCircle, CheckCircle, Brain, CreditCard } from "lucide-react";

interface FinanceAnalysisProps {
  userName: string;
}

const FinanceAnalysis = ({ userName }: FinanceAnalysisProps) => {
  const analysisData = {
    monthlyIncome: "₸320,000",
    monthlySpend: "₸210,000",
    savingsRate: 34,
    spendingTrend: "+12%",
    budgetUtilization: 65,
    creditScore: 748,
    riskProfile: "Moderate",
     recommendations: [
       { 
         type: "opportunity", 
         text: "Переключитесь на Travel Card для ₸10,280/месяц дополнительных вознаграждений",
         impact: "High"
       },
       { 
         type: "insight", 
         text: "Ваши траты на путешествия выросли на 28% в этом квартале",
         impact: "Medium"
       },
       { 
         type: "optimization", 
         text: "Рассмотрите страховку путешествий для частых полетов",
         impact: "Low"
       }
     ]
  };

  const metrics = [
     {
       icon: <TrendingUp className="w-6 h-6" />,
       label: "Ежемесячный Доход",
       value: analysisData.monthlyIncome,
       trend: "+8.2%",
       positive: true
     },
     {
       icon: <CreditCard className="w-6 h-6" />,
       label: "Уровень Трат", 
       value: `${analysisData.budgetUtilization}%`,
       trend: analysisData.spendingTrend,
       positive: false
     },
     {
       icon: <Target className="w-6 h-6" />,
       label: "Уровень Накоплений",
       value: `${analysisData.savingsRate}%`,
       trend: "+4.1%",
       positive: true
     },
     {
       icon: <Brain className="w-6 h-6" />,
       label: "Кредитный Рейтинг",
       value: analysisData.creditScore,
       trend: "+12 баллов",
       positive: true
     }
  ];

  return (
    <section className="section-spacing bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 bg-accent/10 rounded-full">
               <span className="text-accent font-semibold flex items-center gap-2">
                 <Brain className="w-4 h-4" />
                 ИИ Финансовый Анализ
               </span>
            </div>
             <h2 className="text-heading text-foreground mb-4">
               Глубокий Финансовый Анализ для {userName}
             </h2>
             <p className="text-subheading">
               Полная разбивка вашего финансового здоровья и возможностей оптимизации
             </p>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {metrics.map((metric, index) => (
              <Card 
                key={index} 
                className="card-banking p-6 text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="flex justify-center mb-3 text-accent">
                  {metric.icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-1">
                  {metric.value}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">{metric.label}</p>
                <div className={`text-xs flex items-center justify-center gap-1 ${
                  metric.positive ? 'text-green-500' : 'text-orange-500'
                }`}>
                  {metric.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {metric.trend}
                </div>
              </Card>
            ))}
          </div>

          {/* Detailed Analysis */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Spending Pattern */}
            <Card className="card-banking p-8">
               <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                 <TrendingUp className="w-5 h-5 text-accent" />
                 Анализ Паттернов Трат
               </h3>
              
              <div className="space-y-4">
                 <div className="flex justify-between items-center p-4 bg-secondary/50 rounded-lg">
                   <span className="text-foreground">Путешествия и Транспорт</span>
                   <div className="text-right">
                     <div className="font-bold text-accent">₸149,000</div>
                     <div className="text-sm text-muted-foreground">71% от бюджета</div>
                   </div>
                 </div>
                 
                 <div className="flex justify-between items-center p-4 bg-secondary/50 rounded-lg">
                   <span className="text-foreground">Еда и Рестораны</span>
                   <div className="text-right">
                     <div className="font-bold text-foreground">₸36,000</div>
                     <div className="text-sm text-muted-foreground">17% от бюджета</div>
                   </div>
                 </div>
                 
                 <div className="flex justify-between items-center p-4 bg-secondary/50 rounded-lg">
                   <span className="text-foreground">Прочие Расходы</span>
                   <div className="text-right">
                     <div className="font-bold text-foreground">₸25,000</div>
                     <div className="text-sm text-muted-foreground">12% от бюджета</div>
                   </div>
                 </div>
              </div>
              
               <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
                 <p className="text-accent font-semibold mb-1">Обнаружен Ключевой Паттерн</p>
                 <p className="text-sm text-foreground">
                   Высокие траты на путешествия указывают на то, что премиум карта для путешествий максимизирует выгоды
                 </p>
               </div>
            </Card>

            {/* Risk & Opportunity Assessment */}
            <Card className="card-banking p-8">
               <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                 <Target className="w-5 h-5 text-accent" />
                 Возможности Оптимизации
               </h3>
              
              <div className="space-y-4">
                {analysisData.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                    <div className={`mt-1 ${
                      rec.type === 'opportunity' ? 'text-green-500' : 
                      rec.type === 'insight' ? 'text-blue-500' : 'text-orange-500'
                    }`}>
                      {rec.type === 'opportunity' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground mb-1">{rec.text}</p>
                       <span className={`text-xs px-2 py-1 rounded-full ${
                         rec.impact === 'High' ? 'bg-accent/20 text-accent' :
                         rec.impact === 'Medium' ? 'bg-blue-100 text-blue-600' :
                         'bg-orange-100 text-orange-600'
                       }`}>
                         {rec.impact === 'High' ? 'Высокое' : rec.impact === 'Medium' ? 'Среднее' : 'Низкое'} Влияние
                       </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Monthly Comparison */}
          <Card className="card-banking p-8">
             <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
               Сравнение Трат за 3 Месяца
             </h3>
            
            <div className="grid grid-cols-3 gap-6">
               {[
                 { month: "Август", amount: "₸198K", change: "-5.7%" },
                 { month: "Сентябрь", amount: "₸210K", change: "+6.1%" },
                 { month: "Октябрь", amount: "₸227K", change: "+8.1%" }
               ].map((month, index) => (
                <div key={index} className="text-center">
                  <div className="text-lg font-semibold text-muted-foreground mb-2">
                    {month.month}
                  </div>
                  <div className="text-2xl font-bold text-accent mb-1">
                    {month.amount}
                  </div>
                  <div className={`text-sm flex items-center justify-center gap-1 ${
                    month.change.startsWith('+') ? 'text-orange-500' : 'text-green-500'
                  }`}>
                    {month.change.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {month.change}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FinanceAnalysis;