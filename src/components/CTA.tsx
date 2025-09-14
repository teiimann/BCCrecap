import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, CheckCircle } from "lucide-react";

interface CTAProps {
  userName: string;
}

const CTA = ({ userName }: CTAProps) => {
   const benefits = [
     "Мгновенный процесс одобрения",
     "Без годовой платы в первый год", 
     "Начните получать кэшбэк немедленно",
     "Премиум поддержка клиентов 24/7"
   ];

  return (
    <section className="section-spacing hero-gradient">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Main CTA Card */}
          <Card className="card-banking p-12 mb-8 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -translate-y-16 translate-x-16" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full translate-y-12 -translate-x-12" />
            
            <div className="relative z-10">
               <div className="flex items-center justify-center gap-2 mb-6">
                 <Sparkles className="w-6 h-6 text-accent" />
                 <span className="text-accent font-semibold">Найдено Идеальное Совпадение</span>
                 <Sparkles className="w-6 h-6 text-accent" />
               </div>
               
               <h2 className="text-heading text-white mb-4">
                 Готовы начать, {userName}?
               </h2>
               
               <p className="text-subheading max-w-2xl mx-auto mb-8">
                 Ваш образ жизни заслуживает лучших финансовых преимуществ. 
                 Присоединяйтесь к тысячам, которые уже оптимизировали свои траты.
               </p>

              {/* Benefits List */}
              <div className="grid md:grid-cols-2 gap-4 mb-8 text-left max-w-2xl mx-auto">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

               <Button 
                 size="lg" 
                 className="btn-hero text-lg px-12 py-4 mb-4"
                 onClick={() => {
                   // In a real app, this would navigate to application
                   window.open('https://smartbank.com/apply', '_blank');
                 }}
               >
                 Подать заявку на Travel Card
               </Button>
               
               <p className="text-sm text-muted-foreground">
                 Занимает менее 5 минут • Безопасно и зашифровано
               </p>
            </div>
          </Card>

          {/* Trust Indicators */}
          <div className="flex justify-center items-center gap-8 text-white/70 text-sm">
             <div className="flex items-center gap-2">
               <CheckCircle className="w-4 h-4" />
               <span>Банковская безопасность</span>
             </div>
             <div className="flex items-center gap-2">
               <CheckCircle className="w-4 h-4" />
               <span>Страхование FDIC</span>
             </div>
             <div className="flex items-center gap-2">
               <CheckCircle className="w-4 h-4" />
               <span>Рейтинг 5 звезд</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;