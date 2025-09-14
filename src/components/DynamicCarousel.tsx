import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Plane, Car, Coffee, ShoppingBag, Utensils, MapPin } from "lucide-react";

interface CarouselItem {
  id: number;
  icon: React.ReactNode;
  scenario: string;
  amount: string;
  period: string;
  benefit: string;
  savingsAmount: string;
  category: string;
  color: string;
}

const DynamicCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const scenarios: CarouselItem[] = [
     {
       id: 1,
       icon: <Plane className="w-8 h-8" />,
       scenario: "Полет в Стамбул в прошлом месяце",
       amount: "₸95,000",
       period: "Одна поездка",
       benefit: "4% кэшбэк + бонусные мили",
       savingsAmount: "₸3,800",
       category: "Путешествия",
       color: "bg-blue-500"
     },
     {
       id: 2,
       icon: <Car className="w-8 h-8" />,
       scenario: "Ежедневные поездки на Яндекс.Такси",
       amount: "₸24,000",
       period: "Ежемесячно в среднем",
       benefit: "4% кэшбэк на все поездки",
       savingsAmount: "₸960",
       category: "Транспорт",
       color: "bg-yellow-500"
     },
     {
       id: 3,
       icon: <Coffee className="w-8 h-8" />,
       scenario: "Кофе и деловые обеды",
       amount: "₸18,000",
       period: "Ежемесячно",
       benefit: "2% кэшбэк на рестораны",
       savingsAmount: "₸360",
       category: "Рестораны",
       color: "bg-orange-500"
     },
     {
       id: 4,
       icon: <ShoppingBag className="w-8 h-8" />,
       scenario: "Выходные шоппинг-поездки",
       amount: "₸42,000",
       period: "Ежемесячно",
       benefit: "Специальные партнерства с ритейлом",
       savingsAmount: "₸1,260",
       category: "Покупки",
       color: "bg-purple-500"
     },
     {
       id: 5,
       icon: <MapPin className="w-8 h-8" />,
       scenario: "Бронирование отелей через приложение",
       amount: "₸65,000",
       period: "За поездку",
       benefit: "6% кэшбэк + бесплатные апгрейды",
       savingsAmount: "₸3,900",
       category: "Размещение",
       color: "bg-green-500"
     }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % scenarios.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, scenarios.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % scenarios.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + scenarios.length) % scenarios.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="section-spacing bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-heading text-white mb-4 fade-in-up">
               Ваши Реальные Сценарии Трат
             </h2>
             <p className="text-subheading slide-in-left" style={{ animationDelay: '0.2s' }}>
               Посмотрите, как Travel Card превращает ваши покупки в вознаграждения
             </p>
          </div>

          {/* Main Carousel */}
          <div className="relative mb-8">
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {scenarios.map((scenario, index) => (
                  <div key={scenario.id} className="w-full flex-shrink-0">
                    <Card className="card-banking mx-4 p-8 banking-card-3d">
                      <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* Scenario Details */}
                        <div className="space-y-6">
                          <div className="flex items-center gap-4">
                            <div className={`w-16 h-16 ${scenario.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                              {scenario.icon}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-white">
                                {scenario.category}
                              </h3>
                              <p className="text-muted-foreground">
                                {scenario.period}
                              </p>
                            </div>
                          </div>
                          
                          <div className="bg-secondary/50 rounded-lg p-4">
                            <p className="text-foreground mb-2">
                              {scenario.scenario}
                            </p>
                            <p className="text-2xl font-bold text-white">
                              {scenario.amount}
                            </p>
                          </div>
                        </div>

                        {/* Benefits */}
                        <div className="space-y-6">
                          <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
                             <h4 className="font-semibold text-accent mb-2">
                               С Travel Card:
                             </h4>
                             <p className="text-foreground mb-4">
                               {scenario.benefit}
                             </p>
                             <div className="flex items-center justify-between">
                               <span className="text-muted-foreground">Вы экономите:</span>
                               <span className="text-2xl font-bold text-accent">
                                 {scenario.savingsAmount}
                               </span>
                             </div>
                          </div>
                          
                          <div className="text-center">
                             <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium glow-pulse">
                               <span>✨ Персонализировано под ваш образ жизни</span>
                             </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 tilt-hover"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 tilt-hover"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-3">
            {scenarios.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-accent scale-125 shadow-lg' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          {/* Summary Stats */}
          <div className="mt-16 text-center">
            <Card className="card-banking p-8 max-w-2xl mx-auto banking-card-3d">
             <h3 className="text-xl font-bold text-white mb-4">
               Ваша Потенциальная Ежемесячная Экономия
             </h3>
             <div className="text-4xl font-bold text-accent mb-2 stats-counter glow-pulse">
               ₸10,280
             </div>
             <p className="text-muted-foreground">
               На основе ваших реальных паттернов трат
             </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DynamicCarousel;