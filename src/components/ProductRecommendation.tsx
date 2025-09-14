import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Plane, Car, CreditCard, Crown, Gift, Shield, Star } from "lucide-react";

interface ProductRecommendationProps {
  userName: string;
}

const ProductRecommendation = ({ userName }: ProductRecommendationProps) => {
  const features = [
     {
       icon: <Plane className="w-5 h-5" />,
       text: "4% кэшбэк на путешествия (авиабилеты, поезда, такси)"
     },
     {
       icon: <CreditCard className="w-5 h-5" />,
       text: "Привилегии Visa Signature"
     },
     {
       icon: <CheckCircle className="w-5 h-5" />,
       text: "Скидки и кэшбэк на авиабилеты, отели и аренду авто"
     }
  ];

  const carouselExamples = [
     {
       amount: "₸120,000",
       category: "авиабилеты",
       benefit: "кэшбэк и мили для ваших следующих поездок",
       icon: "✈️"
     },
     {
       amount: "₸24,000",
       category: "такси ежемесячно",
       benefit: "4% кэшбэк делает каждую поездку выгоднее",
       icon: "🚕"
     }
  ];

  return (
    <section className="section-spacing">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
             <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm">
               Персонализировано для {userName}
             </Badge>
             <h2 className="text-heading text-white mb-4">
               Ваше Идеальное Совпадение: Travel Card
             </h2>
             <p className="text-subheading max-w-2xl mx-auto">
               Создана для людей, которые всегда в движении
             </p>
          </div>

          {/* Product Card */}
          <Card className="card-banking p-8 mb-12 banking-card-tilt">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-lg banking-card-3d">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                    <Plane className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-semibold text-foreground mb-2">5% кэшбэк на путешествия</h4>
                     <p className="text-muted-foreground text-sm">Авиабилеты, поезда, такси и аренда авто</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-lg banking-card-3d">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                    <Crown className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-semibold text-foreground mb-2">Привилегии Visa Infinite</h4>
                     <p className="text-muted-foreground text-sm">Доступ в аэропортовые лаунджи и консьерж-сервис</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-lg banking-card-3d">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                    <Gift className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-semibold text-foreground mb-2">Премиум скидки на путешествия</h4>
                     <p className="text-muted-foreground text-sm">До 15% скидка на отели и 10% на авиабилеты</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-lg banking-card-3d">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-semibold text-foreground mb-2">Комплексная страховка путешествий</h4>
                     <p className="text-muted-foreground text-sm">Медицинская, отмена поездки и багаж</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-lg banking-card-3d">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                    <Star className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-semibold text-foreground mb-2">Программа умножения миль</h4>
                     <p className="text-muted-foreground text-sm">3x мили за путешествия, 2x за рестораны</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-lg banking-card-3d">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-semibold text-foreground mb-2">Без комиссий за зарубежные операции</h4>
                     <p className="text-muted-foreground text-sm">Экономьте 3% на всех международных покупках</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Card Visual */}
            <div className="relative bg-gradient-to-r from-accent to-accent/80 rounded-2xl p-8 text-white text-center overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
              <div className="relative z-10">
                <CreditCard className="w-20 h-20 mx-auto mb-4 opacity-90" />
                 <h4 className="text-2xl font-bold mb-2">SmartBank Travel Card</h4>
                 <p className="text-white/90 mb-4">Премиум Банкинг • Бесконечные Преимущества</p>
                 <div className="text-3xl font-bold">₸10,280</div>
                 <p className="text-sm text-white/80">Потенциальная ежемесячная экономия</p>
              </div>
            </div>
          </Card>

          {/* Use Cases Carousel */}
          <div className="mb-12">
             <h3 className="text-xl font-semibold text-white text-center mb-8">
               Посмотрите Вашу Потенциальную Экономию
             </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {carouselExamples.map((example, index) => (
                <Card key={index} className="card-banking p-6 hover:scale-105 transition-transform">
                  <div className="text-center">
                    <div className="text-3xl mb-3">{example.icon}</div>
                     <p className="text-lg mb-2">
                       <span className="stats-counter">{example.amount}</span> потрачено на {example.category}
                     </p>
                     <p className="text-sm text-muted-foreground">
                       → С Travel Card вы получите {example.benefit}
                     </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductRecommendation;