import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container">
        {/* Logo Section */}
        <div className="logo-group">
          <h1 className="logo-text">Devendra Medical Store</h1>
          <span className="logo-subtitle">Your Health, Our Priority</span>
        </div>

        {/* Navigation - Clean and simple */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
          <a href="tel:8173097688" className="cta-header-btn">
            <Phone size={18} fill="currentColor" />
            <span>Call Now</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;