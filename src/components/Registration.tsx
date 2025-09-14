import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Sparkles, User, ArrowRight, Check } from "lucide-react";

interface RegistrationProps {
  onSubmit: (name: string) => void;
}

const Registration = ({ onSubmit }: RegistrationProps) => {
  const [name, setName] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Auto-focus with delay for better UX
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setIsProcessing(true);
      
      // Simulate AI processing time
      setTimeout(() => {
        setShowSuccess(true);
        setTimeout(() => {
          onSubmit(name.trim());
        }, 1000);
      }, 1500);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setIsTyping(true);
    
    // Stop typing indicator after delay
    const timer = setTimeout(() => setIsTyping(false), 1000);
    return () => clearTimeout(timer);
  };

  return (
    <section id="registration" className="section-spacing bg-gradient-to-br from-secondary/30 to-accent/5">
      <div className="container mx-auto px-6">
        <div className="max-w-lg mx-auto">
          <Card className="card-banking p-8 banking-card-3d relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-50" />
            
            {/* Success State */}
            {showSuccess && (
              <div className="absolute inset-0 bg-accent/10 flex items-center justify-center z-10 rounded-xl">
                <div className="text-center bounce-in">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 glow-pulse">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                   <h3 className="text-xl font-bold text-accent mb-2">Отлично!</h3>
                   <p className="text-muted-foreground">Анализируем ваш профиль...</p>
                </div>
              </div>
            )}
            
            <div className="relative z-5">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center floating">
                    <User className="w-6 h-6 text-accent" />
                  </div>
                  <Sparkles className="w-5 h-5 text-accent glow-pulse" />
                </div>
                
                 <h2 className="text-heading text-white mb-4 fade-in-up">
                   Быстрая Регистрация
                 </h2>
                 <p className="text-subheading slide-in-left" style={{ animationDelay: '0.2s' }}>
                   Введите ваше имя, чтобы найти идеально подходящий продукт
                 </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <Input
                    ref={inputRef}
                    type="text"
                     placeholder="Введите ваше имя"
                    value={name}
                    onChange={handleInputChange}
                    className="h-14 text-lg border-2 focus:border-accent transition-all duration-300 pr-12 scale-bounce"
                    style={{ animationDelay: '0.4s' }}
                    required
                    disabled={isProcessing || showSuccess}
                  />
                  
                  {/* Typing indicator */}
                  {isTyping && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <div className="flex gap-1">
                        <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                        <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  )}
                  
                  {/* Character count */}
                  {name && (
                    <div className="absolute -bottom-6 right-0 text-xs text-muted-foreground">
                      {name.length} символов
                    </div>
                  )}
                </div>
                
                <Button 
                  type="submit" 
                  className="btn-hero w-full h-14 text-lg group relative overflow-hidden"
                  disabled={!name.trim() || isProcessing || showSuccess}
                  style={{ animationDelay: '0.6s' }}
                >
                   {isProcessing ? (
                     <>
                       <div className="flex items-center gap-2">
                         <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                         Обработка...
                       </div>
                     </>
                   ) : showSuccess ? (
                     <>
                       <Check className="w-5 h-5 mr-2" />
                       Успешно!
                     </>
                   ) : (
                     <>
                       Найти Мой Продукт
                       <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                     </>
                   )}
                </Button>
              </form>

              {/* Trust indicators */}
              <div className="mt-8 text-center">
                <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                   <div className="flex items-center gap-1">
                     <div className="w-2 h-2 bg-green-500 rounded-full" />
                     <span>Безопасно</span>
                   </div>
                   <div className="flex items-center gap-1">
                     <div className="w-2 h-2 bg-blue-500 rounded-full" />
                     <span>Мгновенно</span>
                   </div>
                   <div className="flex items-center gap-1">
                     <div className="w-2 h-2 bg-accent rounded-full" />
                     <span>ИИ-Технологии</span>
                   </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Registration;