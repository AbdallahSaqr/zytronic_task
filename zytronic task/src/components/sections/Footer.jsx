import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Send } from 'lucide-react';
import logo_white from '../../assets/logo_white.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main mb-5">
        <div className="container">
          <div className="footer-content">
            {/* Company Information */}
            <div className="footer-column">
              <div className="footer-logo">
              <img src={logo_white} alt="logo" width="60" height="40" />
              <h3>Fixyland</h3>
              </div>
              <p className="footer-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
              </p>
              <div className="social-links">
                <a href="#" className="social-link">
                  <Facebook size={16} />
                </a>
                <a href="#" className="social-link">
                  <Twitter size={16} />
                </a>
                <a href="#" className="social-link">
                  <Linkedin size={16} />
                </a>
                <a href="#" className="social-link">
                  <Instagram size={16} />
                </a>
              </div>
            </div>

            {/* Explore Links */}
            <div className="footer-column ms-5">
              <h4 className="footer-heading">EXPLORE</h4>
              <ul className="footer-links">
                <li><a href="#">About Hotel</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Hotel Staff</a></li>
                <li><a href="#">Latest News</a></li>
                <li><a href="#">Contact Us</a></li>
              </ul>
            </div>

            {/* Contact Information */}
            <div className="footer-column me-5">
              <h4 className="footer-heading">CONTACT</h4>
              <div className="contact-info">
                <p>7631 Sabina Park, TIS Devon Iible, Louisiana, USA</p>
                <p>(+1) 987 654 3210</p>
                <p>info@domain.com</p>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="footer-column">
              <div className="newsletter-container">
                <h4 className="footer-heading">NEWSLETTER</h4>
                <div className="newsletter-input">
                  <input 
                    type="email" 
                    placeholder="Ex. info@domain.com" 
                    className="newsletter-field"
                  />
                  <button className="newsletter-btn">
                    <Send size={18} />
                  </button>
                </div>
                <div className="newsletter-checkbox">
                  <input type="checkbox" id="terms" />
                  <label htmlFor="terms">I agree to all terms and policies</label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">© Copyright 2025 Fixyland. All Rights Reserved.</p>
            <div className="legal-links">
              <a href="#">Terms and Conditions</a>
              <span className="separator">|</span>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
