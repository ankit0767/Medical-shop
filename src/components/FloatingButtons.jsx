import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ChevronUp } from 'lucide-react';

const FloatingButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/918173097688?text=Hello, I need to order medicines', '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:8173097688';
  };

  return (
    <div className="floating-buttons">
      <button 
        onClick={handleWhatsApp} 
        className="floating-btn whatsapp-btn"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
      
      <button 
        onClick={handleCall} 
        className="floating-btn call-btn mobile-only"
        aria-label="Call Now"
      >
        <Phone className="w-6 h-6" />
      </button>
      
      {showScrollTop && (
        <button 
          onClick={scrollToTop} 
          className="floating-btn scroll-top-btn"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default FloatingButtons;