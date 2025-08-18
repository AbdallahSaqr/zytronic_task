import React from 'react';
import { Sparkles } from 'lucide-react';

const RibbonSection = () => {
  return (
    <section className="ribbon-section">
      <div className="ribbon-x ribbon-primary">
        <div className="ribbon-content">
          <span>Luxury Hotels</span>
          <div className="icon-circle">
            <Sparkles size={20} />
          </div>
          <span>Premium Resorts</span>
          <div className="icon-circle">
            <Sparkles size={20} />
          </div>
          <span>Holiday Booking</span>
          <div className="icon-circle">
            <Sparkles size={20} />
          </div>
          <span>World Class</span>
        </div>
      </div>
      <div className="ribbon-x ribbon-secondary">
        <div className="ribbon-content ribbon-secondary">
          <span>Luxury Hotels</span>
          <div className="icon-circle">
            <Sparkles size={20} />
          </div>
          <span>Premium Resorts</span>
          <div className="icon-circle">
            <Sparkles size={20} />
          </div>
          <span>Holiday Booking</span>
          <div className="icon-circle">
            <Sparkles size={20} />
          </div>
          <span>World Class</span>
        </div>
      </div>
    </section>
  );
};

export default RibbonSection;
