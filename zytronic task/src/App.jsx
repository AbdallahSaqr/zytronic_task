
import React, { useState, useEffect } from 'react';
import {
  TopBar,
  NavigationHero,
  AboutSection,
  RibbonSection,
  RoomsSection,
  ServicesSection,
  VideoSection,
  FoodDrinkSection,
  DiscountSection,
  TestimonialSection,
  StaffSection,
  BlogSection,
  InstagramSection,
  Footer,
  AnimatedSection
} from './components';

const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

const setCookie = (name, value, days = 365) => {
  const expires = new Date();
  expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = getCookie('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return true;
    }
    return false;
  });
  
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    // Save to cookie
    setCookie('theme', newTheme ? 'dark' : 'light');
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
      <TopBar />
      <NavigationHero 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme} 
        isScrolled={isScrolled} 
      />
      <AnimatedSection animation="fadeInUp" delay={0.1}>
        <AboutSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={0.2}>
        <RibbonSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={0.3}>
        <RoomsSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={0.4}>
        <ServicesSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={0.5}>
        <VideoSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={0.6}>
        <FoodDrinkSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={0.7}>
        <DiscountSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={0.8}>
        <TestimonialSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={0.9}>
        <StaffSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={1.0}>
        <BlogSection />
      </AnimatedSection>
      <AnimatedSection animation="fadeInUp" delay={1.1}>
        <InstagramSection />
      </AnimatedSection>
      <Footer />
    </div>
  );
}

export default App;
