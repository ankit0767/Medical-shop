import React from 'react';
import { CheckCircle, DollarSign, Smile, Zap, Users } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <CheckCircle size={32} />,
      title: '100% Genuine Medicines',
      description: 'All products sourced directly from authorized distributors'
    },
    {
      icon: <DollarSign size={32} />,
      title: 'Affordable Pricing',
      description: 'Competitive rates with special discounts on bulk orders'
    },
    {
      icon: <Smile size={32} />,
      title: 'Friendly Staff',
      description: 'Courteous and helpful team ready to assist you'
    },
    {
      icon: <Zap size={32} />,
      title: 'Fast Billing',
      description: 'Quick and efficient service to save your time'
    },
    {
      icon: <Users size={32} />,
      title: 'Trusted by Community',
      description: 'Serving Panki residents with dedication and care'
    }
  ];

  return (
    <section id="why-choose-us" className="why-choose-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">Your health deserves the best care and service</p>
        </div>
        
        <div className="why-choose-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="why-card">
              <div className="why-icon-box">
                {reason.icon}
              </div>
              <h3 className="why-card-title">{reason.title}</h3>
              <p className="why-card-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;