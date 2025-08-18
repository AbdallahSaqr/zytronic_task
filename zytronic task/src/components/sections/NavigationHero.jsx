import React, { useState } from 'react';
import { Search, Sun, Moon, ArrowUpRight } from 'lucide-react';
import logo from '../../assets/logo.png';

const NavigationHero = ({ isDarkMode, toggleTheme, isScrolled }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Pages', href: '#pages' },
    { name: 'Rooms & Suites', href: '#rooms' },
    { name: 'Services', href: '#services' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <div className="navigation-hero">
      {/* Navigation */}
      <nav className={`navbar navbar-expand-lg ${isScrolled ? 'scrolled' : ''}`}>
        <a className="navbar-brand" href="#">
          <div className="logo">
            <img src={logo} alt="logo" width="60" height="40" />
            <span style={{color: 'var(--text-primary)'}}>Fixyland</span>
          </div>
        </a>
        
        {/* Navigation Links */}
        <div className="navbar-nav">
          {navItems.map((item, index) => (
            <div key={index} className="nav-item-dropdown">
              <a 
                className="nav-link" 
                href={item.href}
                onClick={() => toggleDropdown(index)}
              >
                {item.name}
              </a>
              {activeDropdown === index && (
                <div className="dropdown-menu">
                  <a href={`${item.href}-sub1`}>Sub Item 1</a>
                  <a href={`${item.href}-sub2`}>Sub Item 2</a>
                  <a href={`${item.href}-sub3`}>Sub Item 3</a>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Buttons */}
        <div className="navbar-buttons">
          <button className="btn search-btn">
            <Search />
          </button>
          <button className="btn theme-toggle" onClick={toggleTheme}>
            {isDarkMode ? <Sun /> : <Moon />}
          </button>
          <button className="btn btn-primary book-btn">Book Your Stay <ArrowUpRight size={20} /></button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title animate-fade-in-up">
            Book With Best
          </h1>
          <h2 className="hero-title animate-fade-in-up" style={{color: 'var(--accent-color)'}}>
            Luxury Hotel
          </h2>
          <p className="hero-subtitle animate-fade-in-up">
            Experience unparalleled luxury and comfort at Fixyland, where every moment is crafted to perfection. 
            Discover our world-class amenities and exceptional service.
          </p>
          <div className="hero-buttons animate-fade-in-up">
            <button className="btn book-btn btn-lg">Explore More <ArrowUpRight size={20} /></button>
            <button className="btn btn-light btn-lg">Our Services <ArrowUpRight size={20} /></button>
          </div>
        </div>
        
        {/* Booking Form */}
        <div className="booking-form-container">
            <div className="booking-form animate-slide-up">
              <div className="row g-3">
                <div className="col-md-2">
                  <label>Check In</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="col-md-2">
                  <label>Check Out</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="col-md-1">
                  <label>Rooms</label>
                  <select className="form-control">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                </div>
                <div className="col-md-1">
                  <label>Adults</label>
                  <select className="form-control">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                </div>
                <div className="col-md-1">
                  <label>Children</label>
                  <select className="form-control">
                    <option>0</option>
                    <option>1</option>
                    <option>2</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <button className="btn btn-primary w-100 check-btn">Check Now</button>
                </div>
              </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NavigationHero;
