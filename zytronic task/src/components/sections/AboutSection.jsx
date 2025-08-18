import React from 'react';
import { CircleCheckBig } from 'lucide-react';
import SquareDotBall from '../common/SquaredotsRing';
import ExperienceStamp from '../common/ExperienceStamp';

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about-image-container">
              <div className="d-flex justify-content-center align-items-center" style={{
                minHeight: "200px",
                position: "absolute",
                top: "-100px",
                left: "-150px",
                zIndex: 1
              }}>
                <SquareDotBall radius={150} dot={8} color="#1f8f6a" />
              </div>
              <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Hotel Lobby" className="about-image animate-fade-in-left" />
              <ExperienceStamp />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-content animate-fade-in-right">
            <div className="services-badge">About Fixyland</div>
              <h2>World Class Luxury Hotel and Resort Near City</h2>
              <p>
                Fixyland offers an unparalleled luxury experience with world-class amenities,
                exceptional service, and breathtaking views. Our commitment to excellence ensures
                every guest enjoys a memorable stay.
              </p>
              <ul className="features-list">
                <div className="row">
                  <div className="col-md-6">
                    <li><CircleCheckBig /> 24 Hours Emergency Service</li>
                    <li><CircleCheckBig /> Comfortable and Luxurious</li>
                    <li><CircleCheckBig /> Premium Room Service</li>
                  </div>
                  <div className="col-md-6">
                    <li><CircleCheckBig /> Spa & Wellness Center</li>
                    <li><CircleCheckBig /> Fine Dining Experience</li>
                    <li><CircleCheckBig /> Concierge Services</li>
                  </div>
                </div>
              </ul>
              <div className="ceo-info">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                  alt="CEO" className="ceo-image" />
                <div>
                  <h5>Robert L. Robinson</h5>
                  <p>CEO & Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
