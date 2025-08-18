import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialSection = () => {
  return (
    <section className="testimonial-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="testimonial-image animate-fade-in-left">
              <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2068&q=80" 
                   alt="Hotel Lounge" />
              <div className="overlay-images">
                <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="overlay image" />
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="testimonial-content animate-fade-in-right">
            <div className="services-badge">Testimonials</div>
              <h2>Amazing Feedback Say About Services</h2>
              <div className="testimonial-card">
                <div className="rating">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                </div>
                <p className="quote">
                  "Absolutely incredible experience! The service was impeccable, the rooms were luxurious, 
                  and the staff went above and beyond to make our stay memorable."
                </p>
                <div className="reviewer">
                  <div className="reviewer-info">
                    <div className="reviewer-image-container">
                      <img 
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                        alt="Bella Andrew" 
                        className="reviewer-image"
                      />
                      <div className="quote-icon-small">
                      <i class="bi bi-quote" style={{color: "black", fontSize: "25px", marginTop: "7px"}}></i>
                      </div>
                    </div>
                    <div className="reviewer-details">
                      <h5>Bella Andrew</h5>
                      <p>Customer</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
