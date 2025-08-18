import React from 'react';
import { Facebook, Instagram, Linkedin, Dot } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="top-bar">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="top-bar-contact-info">
              <span className="contact-item">
                <Dot size={40} className="contact-icon" />
                768 Tacoma Park, Green Ave, USA
              </span>
              <span className="contact-item">
                <Dot size={40} className="contact-icon" />
                info@fixyland.com
              </span>
              <span className="contact-item">
                <Dot size={40} className="contact-icon" />
                &#123;+1&#125; 887 654 3210
              </span>
            </div>
          </div>
          <div className="col-md-6">
            <div className="social-links">
              <a href="#"><Facebook size={20} /></a>
              <a href="#"><i class="bi bi-twitter-x"></i></a>
              <a href="#"><Instagram size={20} /></a>
              <a href="#"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
      </div>
  );
};

export default TopBar;
