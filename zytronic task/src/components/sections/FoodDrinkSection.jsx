import React from 'react';
import { CircleCheckBig, ArrowUpRight } from 'lucide-react';

const FoodDrinkSection = () => {
  return (
    <section className="food-drink-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="food-content animate-fade-in-left">
            <div className="services-badge">Food & Drink</div>
              <h2>Quality Food And Drink Your Trip Are Enjoyable</h2>
              <p>
                Savor exceptional culinary experiences with our world-class chefs and 
                premium ingredients sourced from local and international markets.
              </p>
              <ul className="food-features">
                <li>
                  <CircleCheckBig /> 
                  <div className="feature-content">
                    <span className="feature-title">Free Breakfast, Tea & Coffee</span>
                    <span className="feature-description">Start your day with complimentary continental breakfast, freshly brewed coffee, and a selection of premium teas served in our elegant dining area.</span>
                  </div>
                </li>
                <li>
                  <CircleCheckBig /> 
                  <div className="feature-content">
                    <span className="feature-title">Quality Foods & Drink</span>
                    <span className="feature-description">Experience gourmet cuisine prepared with the finest ingredients, featuring both local specialties and international dishes crafted by award-winning chefs.</span>
                  </div>
                </li>
                <li>
                  <CircleCheckBig /> 
                  <div className="feature-content">
                    <span className="feature-title">Restaurant & Bar</span>
                    <span className="feature-description">Enjoy sophisticated dining in our upscale restaurant and unwind with handcrafted cocktails in our stylish bar, both offering panoramic city views.</span>
                  </div>
                </li>
              </ul>
              <button className="btn view-all-btn">Learn More <ArrowUpRight size={20} /></button>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="food-images animate-fade-in-right">
              <div className="food-image-main">
                <img src="https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                     alt="Food Service" />
              </div>
              <div className="food-image-secondary">
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                     alt="Restaurant" />
              </div>
              <div className="popular-clients">
                <h5 style={{color: "var(--primary-color)", textAlign: "center"}}>Popular Clients</h5>
                <div className="clients-carousel">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" alt="Client 1" />
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Client 2" />
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="Client 3" />
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="Client 4" />
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Client 5" />
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="Client 6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoodDrinkSection;
