import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, Users, Award, Zap } from "lucide-react";

interface AnimatedStat {
  icon: React.ReactNode;
  finalValue: number;
  suffix: string;
  label: string;
  color: string;
}

const ScrollTriggeredElements = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedValues, setAnimatedValues] = useState<number[]>([0, 0, 0, 0]);

  const stats: AnimatedStat[] = [
     {
       icon: <TrendingUp className="w-8 h-8" />,
       finalValue: 2500000,
       suffix: "+",
       label: "Довольных Клиентов",
       color: "text-accent"
     },
     {
       icon: <Users className="w-8 h-8" />,
       finalValue: 98,
       suffix: "%",
       label: "Уровень Удовлетворенности",
       color: "text-blue-500"
     },
     {
       icon: <Award className="w-8 h-8" />,
       finalValue: 150,
       suffix: "+",
       label: "Банковских Продуктов",
       color: "text-orange-500"
     },
     {
       icon: <Zap className="w-8 h-8" />,
       finalValue: 60,
       suffix: "с",
       label: "Среднее Время Одобрения",
       color: "text-green-500"
     }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          // Animate each stat value
          stats.forEach((stat, index) => {
            let startValue = 0;
            const increment = stat.finalValue / 100;
            const duration = 2000;
            const stepTime = duration / 100;
            
            const timer = setInterval(() => {
              startValue += increment;
              if (startValue >= stat.finalValue) {
                startValue = stat.finalValue;
                clearInterval(timer);
              }
              
              setAnimatedValues(prev => {
                const newValues = [...prev];
                newValues[index] = Math.floor(startValue);
                return newValues;
              });
            }, stepTime);
          });
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('scroll-stats');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section className="section-spacing">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-heading text-white mb-4">
               Доверяют Миллионы
             </h2>
             <p className="text-subheading">
               Присоединяйтесь к самому умному финансовому сообществу в Казахстане
             </p>
          </div>

          <div id="scroll-stats" className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className={`card-banking p-8 text-center banking-card-3d transition-all duration-1000 ${
                  isVisible 
                    ? 'opacity-100 transform translate-y-0' 
                    : 'opacity-0 transform translate-y-8'
                }`}
                style={{ 
                  transitionDelay: `${index * 200}ms`,
                  animationDelay: `${index * 200}ms`
                }}
              >
                <div className={`${stat.color} mb-4 flex justify-center`}>
                  {stat.icon}
                </div>
                
                <div className="mb-2">
                  <span className="text-3xl font-bold text-white stats-counter">
                    {animatedValues[index].toLocaleString()}
                  </span>
                  <span className="text-2xl font-bold text-white">
                    {stat.suffix}
                  </span>
                </div>
                
                <p className="text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </Card>
            ))}
          </div>

          {/* Floating Achievement Badges */}
          <div className="mt-16 flex justify-center gap-4 flex-wrap">
             {[
               { text: "🏆 Лучшее Банковское Приложение 2024", delay: "0s" },
               { text: "⭐ 5-Звездочный Рейтинг Безопасности", delay: "0.3s" },
               { text: "🚀 Самая Быстрорастущая Финтех", delay: "0.6s" }
             ].map((badge, index) => (
              <div
                key={index}
                className="inline-flex items-center bg-accent/10 border border-accent/20 rounded-full px-4 py-2 text-sm font-medium text-accent floating"
                style={{ animationDelay: badge.delay }}
              >
                {badge.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollTriggeredElements;