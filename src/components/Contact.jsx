import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">Visit us or get in touch for any queries</p>
        </div>
        
        <div className="contact-grid">
          {/* Left Column: Contact Cards */}
          <div className="contact-info-panel">
            <div className="contact-info-card">
              <div className="contact-icon-box">
                <MapPin size={24} color="#3182ce" />
              </div>
              <div className="contact-text-box">
                <h4 className="contact-label">Address</h4>
                <p className="contact-value">
                  Ews56 G Block, Gangaganj Colony,<br />
                  Panki, Kanpur, <br />
                  Uttar Pradesh 208020
                </p>
              </div>
            </div>
            
            <div className="contact-info-card">
              <div className="contact-icon-box">
                <Phone size={24} color="#3182ce" />
              </div>
              <div className="contact-text-box">
                <h4 className="contact-label">Phone Number</h4>
                <a href="tel:8173097688" className="contact-phone-link">+91 81730 97688</a>
              </div>
            </div>
            
            <div className="contact-info-card">
              <div className="contact-icon-box">
                <Clock size={24} color="#3182ce" />
              </div>
              <div className="contact-text-box">
                <h4 className="contact-label">Business Hours</h4>
                <p className="contact-value">
                  Monday - Sunday <br />
                  8:00 AM - 10:00 PM
                </p>
              </div>
            </div>
          </div>
          
          {/* Right Column: Google Maps */}
          <div className="contact-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.22902047321!2d80.23199837542456!3d26.48060377690947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c379df8995a97%3A0x64366c8913b5e406!2sDevendra%20Medical%20Store%2C%20panki%20gangaganj!5e0!3m2!1sen!2sin!4v1709456000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Devendra Medical Store Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;