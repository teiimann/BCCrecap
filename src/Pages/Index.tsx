import { useState } from "react";
import Hero from "@/components/Hero";
import Registration from "@/components/Registration";
import ProductRecommendation from "@/components/ProductRecommendation";
import ClientProfile from "@/components/ClientProfile";
import FinanceAnalysis from "@/components/FinanceAnalysis";
import CTA from "@/components/CTA";
import DynamicCarousel from "@/components/DynamicCarousel";
import PopupCards from "@/components/PopupCards";
import ScrollTriggeredElements from "@/components/ScrollTriggeredElements";
import AnimatedSection from "@/components/AnimatedSection";

const Index = () => {
  const [userName, setUserName] = useState<string>("");
  const [showRecommendation, setShowRecommendation] = useState(false);

  const handleRegistration = (name: string) => {
    setUserName(name);
    setShowRecommendation(true);
    
    // Smooth scroll to recommendation section
    setTimeout(() => {
      document.getElementById('recommendation')?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 100);
  };

  return (
    <main className="min-h-screen">
      {/* Popup Cards - Always visible */}
      <PopupCards />
      
      <Hero />
      
      {!showRecommendation ? (
        <AnimatedSection animation="scale-bounce" delay={300}>
          <Registration onSubmit={handleRegistration} />
        </AnimatedSection>
      ) : (
        <>
          <AnimatedSection animation="fade-in-up" delay={200} id="recommendation">
            <ProductRecommendation userName={userName} />
          </AnimatedSection>
          
          <AnimatedSection animation="slide-in-left" delay={400}>
            <DynamicCarousel />
          </AnimatedSection>
          
          <AnimatedSection animation="bounce-in" delay={300}>
            <ScrollTriggeredElements />
          </AnimatedSection>
          
          <AnimatedSection animation="fade-in-up" delay={400}>
            <FinanceAnalysis userName={userName} />
          </AnimatedSection>
          
          <AnimatedSection animation="slide-in-right" delay={500}>
            <ClientProfile userName={userName} />
          </AnimatedSection>
          
          <AnimatedSection animation="scale-bounce" delay={600}>
            <CTA userName={userName} />
          </AnimatedSection>
        </>
      )}
    </main>
  );
};

export default Index;