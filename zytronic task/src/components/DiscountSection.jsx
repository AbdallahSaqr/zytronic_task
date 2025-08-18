import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const DiscountCard = ({ image, title, discount, delay }) => {
  return (
    <div className="discount-card discount-hero-card animate-fade-in-left" data-delay={delay}>
      <div className="discount-image">
        <img src={image} alt={title} />
        <div className="discount-overlay"></div>
      </div>
      <div className="discount-content">
        <div className="discount-badge">{discount}</div>
        <h3>{title}</h3>
        <button className="btn discount-btn">Book Now <ArrowUpRight size={20} /></button>
      </div>
    </div>
  );
};

const DiscountSection = () => {
  const discounts = [
    {
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Get 30% Off on Hotel Booking",
      discount: "30% OFF",
      delay: 0
    },
    {
      image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Get 35% Off on Resort Booking",
      discount: "35% OFF",
      delay: 200
    }
  ];

  return (
    <section className="discount-section">
      <div className="container text-center">
        <div className="services-badge">Special offers</div>
        <h2 className="section-title animate-fade-in-up">Special Discount for Hotel & Resort Booking</h2>
        <div className="row g-4">
          {discounts.map((discount, index) => (
            <div key={index} className="col-lg-6">
              <DiscountCard {...discount} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiscountSection;
