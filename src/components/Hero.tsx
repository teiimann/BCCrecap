import { Button } from "@/components/ui/button";
import { useParallax } from "@/hooks/useScrollAnimation";
import { useState, useEffect } from "react";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useParallax();
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Advanced Parallax Background */}
      <div 
        className="absolute inset-0"
        data-parallax="0.5"
        style={{    
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <div className="absolute inset-0 hero-gradient opacity-95" />
      </div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-96 h-96 rounded-full bg-accent/10 floating"
          style={{ 
            top: '20%', 
            left: '10%',
            animationDelay: '0s'
          }}
        />
        <div 
          className="absolute w-64 h-64 rounded-full bg-primary/10 floating"
          style={{ 
            top: '60%', 
            right: '15%',
            animationDelay: '1s'
          }}
        />
        <div 
          className="absolute w-32 h-32 rounded-full bg-accent/20 floating"
          style={{ 
            bottom: '30%', 
            left: '70%',
            animationDelay: '2s'
          }}
        />
      </div>
      
      {/* Dynamic Grid Background */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
        }}
      />
      
      {/* Hero Content with Staggered Animations */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Personalized Badge */}
          <div className="inline-block mb-6 bounce-in glow-pulse">
            <div className="bg-accent/20 backdrop-blur-sm rounded-full px-6 py-2 border border-accent/30">
               <span className="text-accent font-semibold">
                 ✨ Персональный ИИ-Анализ
               </span>
            </div>
          </div>
          
           <h1 className="text-hero text-white mb-6 fade-in-up" style={{ animationDelay: '0.2s' }}>
             Ваша Ежемесячная Финансовая Сводка
           </h1>
           
           <p className="text-subheading text-white/90 mb-8 max-w-2xl mx-auto slide-in-left" style={{ animationDelay: '0.4s' }}>
             ИИ-анализ ваших трат и персонализированные рекомендации продуктов
           </p>
          
          <div className="scale-bounce" style={{ animationDelay: '0.6s' }}>
            <Button 
              className="btn-hero text-lg px-12 py-4"
              size="lg"
              onClick={() => {
                document.getElementById('registration')?.scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
            >
               Начать
              <span className="ml-2">→</span>
            </Button>
          </div>
          
          {/* Monthly Analytics Preview */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
             {[
               { number: "₸210K", label: "Всего Потрачено", delay: "0.8s" },
               { number: "70%", label: "Фокус на Путешествиях", delay: "1s" },
               { number: "₸10.2K", label: "Потенциальная Экономия", delay: "1.2s" }
             ].map((stat, index) => (
              <div 
                key={index}
                className="text-center rotate-in"
                style={{ animationDelay: stat.delay }}
              >
                <div className="text-2xl font-bold text-accent mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center floating">
           <div className="text-white/60 text-sm mb-2">Прокрутите для изучения</div>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-accent rounded-full mt-2 glow-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;