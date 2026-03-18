import React from 'react';
import { Pill, ShoppingBag, Heart, Truck, Clock } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Pill size={32} />,
      title: 'Prescription Medicines',
      description: 'Wide range of prescribed medications from trusted pharmaceutical brands'
    },
    {
      icon: <ShoppingBag size={32} />,
      title: 'Over-the-Counter Medicines',
      description: 'Common medicines and supplements available without prescription'
    },
    {
      icon: <Heart size={32} />,
      title: 'Health & Wellness Products',
      description: 'Vitamins, supplements, and health monitoring devices'
    },
    {
      icon: <Truck size={32} />,
      title: 'Home Delivery Service',
      description: 'Fast and reliable delivery to your doorstep across Panki area'
    },
    {
      icon: <Clock size={32} />,
      title: 'Emergency Medicine Availability',
      description: 'Quick access to urgent medications during extended hours'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive healthcare solutions for your well-being</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;