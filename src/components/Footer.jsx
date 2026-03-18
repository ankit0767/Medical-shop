import React from 'react';
import { Phone, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-column brand-col">
            <h3 className="footer-logo">Devendra Medical Store</h3>
            <p className="footer-tagline">Your Health, Our Priority</p>
            <p className="footer-about">
              Your trusted neighborhood pharmacy providing genuine medicines and healthcare products since years. We care for your health.
            </p>
            <div className="footer-social-icons">
              <a href="#" className="social-link"><Facebook size={18} /></a>
              <a href="#" className="social-link"><Instagram size={18} /></a>
              <a href="#" className="social-link"><Twitter size={18} /></a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><button onClick={() => scrollToSection('home')}>Home</button></li>
              <li><button onClick={() => scrollToSection('about')}>About Us</button></li>
              <li><button onClick={() => scrollToSection('services')}>Services</button></li>
              <li><button onClick={() => scrollToSection('products')}>Products</button></li>
              <li><button onClick={() => scrollToSection('contact')}>Contact</button></li>
            </ul>
          </div>
          
          {/* Services */}
          <div className="footer-column">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-list">
              <li>Prescription Medicines</li>
              <li>OTC Medicines</li>
              <li>Health & Wellness</li>
              <li>Home Delivery</li>
              <li>Emergency Supply</li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="footer-column">
            <h4 className="footer-heading">Contact Info</h4>
            <div className="footer-contact-info">
              <div className="footer-info-item">
                <MapPin size={18} className="info-icon" />
                <span>Ews56 G Block, Gangaganj Colony, Panki, Kanpur</span>
              </div>
              <div className="footer-info-item">
                <Phone size={18} className="info-icon" />
                <a href="tel:8173097688">+91 81730 97688</a>
              </div>
              <div className="footer-info-item">
                <Clock size={18} className="info-icon" />
                <span>8:00 AM - 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-flex">
            <p>&copy; 2026 Devendra Medical Store. All rights reserved.</p>
            <p className="footer-credit">Designed with care for your health</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;