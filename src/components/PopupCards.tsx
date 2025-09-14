import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { X, TrendingUp, Shield, Zap, Target, Star } from "lucide-react";

interface PopupCard {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  stat: string;
  color: string;
  delay: number;
}

const PopupCards = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [dismissedCards, setDismissedCards] = useState<number[]>([]);

  const popupCards: PopupCard[] = [
    {
      id: 1,
      icon: <TrendingUp className="w-6 h-6" />,
      title: "AI Analysis Complete",
      description: "Your spending pattern shows 70% travel focus",
      stat: "97% match confidence",
      color: "border-accent bg-accent/5",
      delay: 2000
    },
    {
      id: 2,
      icon: <Shield className="w-6 h-6" />,
      title: "Security Verified",
      description: "Bank-grade encryption for all transactions",
      stat: "256-bit SSL",
      color: "border-blue-500 bg-blue-50",
      delay: 4000
    },
    {
      id: 3,
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Approval",
      description: "Get approved in under 60 seconds",
      stat: "99.2% success rate",
      color: "border-orange-500 bg-orange-50",
      delay: 6000
    },
    {
      id: 4,
      icon: <Target className="w-6 h-6" />,
      title: "Perfect Match Found",
      description: "Travel Card aligns with your lifestyle",
      stat: "₸10,280/month savings",
      color: "border-green-500 bg-green-50",
      delay: 8000
    }
  ];

  useEffect(() => {
    popupCards.forEach((card) => {
      const timer = setTimeout(() => {
        if (!dismissedCards.includes(card.id)) {
          setVisibleCards(prev => [...prev, card.id]);
          
          // Auto-dismiss after 5 seconds
          setTimeout(() => {
            setVisibleCards(prev => prev.filter(id => id !== card.id));
          }, 5000);
        }
      }, card.delay);

      return () => clearTimeout(timer);
    });
  }, [dismissedCards]);

  const dismissCard = (cardId: number) => {
    setVisibleCards(prev => prev.filter(id => id !== cardId));
    setDismissedCards(prev => [...prev, cardId]);
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 pointer-events-none">
      {popupCards.map((card) => (
        <div
          key={card.id}
          className={`transform transition-all duration-500 ease-out pointer-events-auto ${
            visibleCards.includes(card.id)
              ? 'translate-x-0 opacity-100 scale-100'
              : 'translate-x-full opacity-0 scale-95'
          }`}
        >
          <Card className={`${card.color} border-2 p-4 max-w-sm shadow-lg backdrop-blur-sm banking-card-3d`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="text-current mt-0.5">
                  {card.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">
                    {card.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {card.description}
                  </p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-accent" />
                    <span className="text-xs font-medium text-accent">
                      {card.stat}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => dismissCard(card.id)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
};
export default PopupCards;

