import React from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const AnimatedSection = ({ 
  children, 
  className = '', 
  animation = 'fadeInUp',
  delay = 0,
  duration = 0.8,
  threshold = 0.1 
}) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold });

  const getAnimationClass = () => {
    if (!isIntersecting) return 'animate-hidden';
    
    const baseClass = `animate-${animation}`;
    return delay > 0 ? `${baseClass} animate-delay-${delay}` : baseClass;
  };

  return (
    <div 
      ref={ref}
      className={`animated-section ${getAnimationClass()} ${className}`}
      style={{ 
        '--animation-delay': `${delay}s`,
        '--animation-duration': `${duration}s`
      }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
