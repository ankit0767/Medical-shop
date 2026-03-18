import React from 'react';
import { Award, Clock, Heart, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Image */}
          <div className="about-image-container">
            <img 
              src="https://images.pexels.com/photos/5327584/pexels-photo-5327584.jpeg" 
              alt="Healthcare Professional" 
              className="about-image"
            />
          </div>

          {/* Right Column: Content */}
          <div className="about-content">
            <h2 className="section-title">About Devendra Medical Store</h2>
            <p className="about-description">
              Located in the heart of Panki, Kanpur, Devendra Medical Store has been serving the community with genuine medicines and healthcare products. We pride ourselves on providing quality healthcare solutions at affordable prices.
            </p>
            <p className="about-description">
              Our experienced pharmacist ensures every customer receives the right medication along with proper guidance. We maintain a comprehensive inventory of medicines.
            </p>
            
            {/* The 2x2 Highlight Grid */}
            <div className="about-highlights-grid">
              <div className="highlight-card">
                <div className="highlight-icon-box">
                  <Award size={24} color="#3182ce" />
                </div>
                <div>
                  <h4 className="highlight-title">Genuine Medicines</h4>
                  <p className="highlight-text">100% authentic products</p>
                </div>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon-box">
                  <Users size={24} color="#3182ce" />
                </div>
                <div>
                  <h4 className="highlight-title">Experienced Pharmacist</h4>
                  <p className="highlight-text">Expert guidance available</p>
                </div>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon-box">
                  <Clock size={24} color="#3182ce" />
                </div>
                <div>
                  <h4 className="highlight-title">Extended Hours</h4>
                  <p className="highlight-text">Open 8 AM to 10 PM</p>
                </div>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon-box">
                  <Heart size={24} color="#3182ce" />
                </div>
                <div>
                  <h4 className="highlight-title">Fast Service</h4>
                  <p className="highlight-text">Quick billing & delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;