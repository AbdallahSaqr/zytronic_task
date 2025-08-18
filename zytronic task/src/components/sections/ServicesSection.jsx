import React from 'react';
import { Dumbbell, Bath, Waves, Sparkles } from 'lucide-react';
import GymStyleCard from '../common/GymStyleCard';
import RegularCard from '../common/RegularCard';

const ServicesSection = () => {
  const services = [
    {
      icon: Dumbbell,
      title: "Fitness Center",
      description: "State-of-the-art gym equipment and personal training services available 24/7 for our guests.",
      backgroundImage: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
      icon: Bath,
      title: "Jacuzzi",
      description: "Relaxing hot tub experience with premium views and luxurious amenities for ultimate relaxation."
    },
    {
      icon: Waves,
      title: "Swimming Pool",
      description: "Infinity pool with stunning city skyline views and premium poolside services for guests."
    },
    {
      icon: Sparkles,
      title: "SPA Treatments",
      description: "Professional spa services for ultimate relaxation and rejuvenation in a tranquil setting."
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="services-content animate-fade-in-left">
              <div className="services-badge">Hotel Services</div>
              <h2>Get The Best Hotel Fixyland Services</h2>
              <p>
                Discover our comprehensive range of services designed to enhance your stay 
                and provide an unforgettable luxury experience.
              </p>
              <button className="btn view-all-btn">View All</button>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="services-grid animate-fade-in-right">
              <GymStyleCard {...services[0]} />
              <RegularCard {...services[1]} />
              <RegularCard {...services[2]} />
              <RegularCard {...services[3]} />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12 text-center">
            <div className="services-footer">
              <p className="services-footer-text">
                Call us today: <span className="services-footer-link"> +1 (555) 123-4567 </span> OR Email: <a href="mailto:info@fixyland.com" className="services-footer-link">info@fixyland.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
