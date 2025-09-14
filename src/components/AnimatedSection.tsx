import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ReactNode } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  animation?: 'fade-in-up' | 'slide-in-left' | 'slide-in-right' | 'bounce-in' | 'rotate-in' | 'scale-bounce';
  delay?: number;
  className?: string;
  id?: string;
}

const AnimatedSection = ({ 
  children, 
  animation = 'fade-in-up', 
  delay = 0,
  className = '',
  id
}: AnimatedSectionProps) => {
  const ref = useScrollAnimation();

  return (
    <section 
      id={id}
      ref={ref}
      className={`opacity-0 transform translate-y-8 transition-all duration-1000 ease-out ${animation} ${className}`}
      style={{ 
        transitionDelay: `${delay}ms`,
        animationDelay: `${delay}ms`
      }}
      data-animation={animation}
    >
      {children}
    </section>
  );
};

export default AnimatedSection;