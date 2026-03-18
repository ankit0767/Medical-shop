import React from 'react';
import { Phone, MessageCircle, Check } from 'lucide-react';

const Hero = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/918173097688?text=Hello, I need to order medicines', '_blank');
  };

  return (
    <section id="home" className="hero-section">
      {/* Background Image & Overlay */}
      <div className="hero-bg">
        <img 
          src="https://images.pexels.com/photos/19471013/pexels-photo-19471013.jpeg" 
          alt="Professional Pharmacy" 
        />
      </div>
      <div className="hero-overlay"></div>

      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Your Trusted <br />
            Neighborhood <br />
            Medical Store
          </h1>
          
          <p className="hero-description">
            All medicines, healthcare products & essentials available at affordable prices
          </p>

          <div className="hero-btn-group">
            <button onClick={handleWhatsApp} className="btn-whatsapp">
              <MessageCircle size={20} strokeWidth={2.5} />
              <span>Order on WhatsApp</span>
            </button>
            
            <a href="tel:8173097688" className="btn-call">
              <Phone size={20} strokeWidth={2.5} />
              <span>Call Us Now</span>
            </a>
          </div>

          {/* Bottom Trust Badges */}
          <div className="trust-badges">
            <div className="badge-item">
              <Check size={18} color="#60a5fa" strokeWidth={3} />
              <span>100% Genuine Medicines</span>
            </div>
            <div className="badge-item">
              <Check size={18} color="#60a5fa" strokeWidth={3} />
              <span>Fast Home Delivery</span>
            </div>
            <div className="badge-item">
              <Check size={18} color="#60a5fa" strokeWidth={3} />
              <span>Trusted by Community</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;