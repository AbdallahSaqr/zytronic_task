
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
  Footer
} from './components';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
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
      <AboutSection />
      <RibbonSection />
      <RoomsSection />
      <ServicesSection />
      <VideoSection />
      <FoodDrinkSection />
      <DiscountSection />
      <TestimonialSection />
      <StaffSection />
      <BlogSection />
      <InstagramSection />
      <Footer />
    </div>
  );
}

export default App;
