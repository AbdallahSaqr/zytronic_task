import React from 'react';
import { Instagram } from 'lucide-react';

const InstagramSection = () => {
  return (
    <div className="instagram-section">
      <div className="container">
        <div className="instagram-grid">
          <div className="instagram-item">
            <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Luxury Bedroom with Dark Headboard" />
          </div>
          <div className="instagram-item">
            <img src="https://images.unsplash.com/photo-1560448075-bb485b067938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Contemporary Bedroom with Artwork" />
          </div>
          <div className="instagram-item">
            <img src="https://images.unsplash.com/photo-1560448204-603b3fc33ddc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Minimalist Bedroom with Gallery Wall" />
            <div className="instagram-overlay">
              <Instagram />
              <span>Follow Our Instagram</span>
            </div>
          </div>
          <div className="instagram-item">
            <img src="https://images.unsplash.com/photo-1568495248636-6432b97bd949?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Urban Bedroom with City View" />
          </div>
          <div className="instagram-item">
            <img src="https://plus.unsplash.com/premium_photo-1661964402307-02267d1423f5?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Rustic Bedroom with Wooden Walls" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramSection;
