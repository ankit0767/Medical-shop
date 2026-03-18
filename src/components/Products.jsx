import React from 'react';
import { Tablet, Droplet, Activity, Baby, Sparkles } from 'lucide-react';

const Products = () => {
  const categories = [
    {
      icon: <Tablet size={40} />,
      title: 'Tablets & Capsules',
      description: 'Pain relievers, Antibiotics, Vitamins'
    },
    {
      icon: <Droplet size={40} />,
      title: 'Syrups & Liquids',
      description: 'Cough syrups, Tonics, Suspensions'
    },
    {
      icon: <Activity size={40} />,
      title: 'Medical Devices',
      description: 'Thermometers, BP monitors, Glucometers'
    },
    {
      icon: <Baby size={40} />,
      title: 'Baby Care',
      description: 'Diapers, Baby food, Skin care products'
    },
    {
      icon: <Sparkles size={40} />,
      title: 'Personal Care',
      description: 'Sanitizers, Masks, Hygiene products'
    }
  ];

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Product Categories</h2>
          <p className="section-subtitle">Comprehensive range of healthcare essentials</p>
        </div>
        
        <div className="products-grid">
          {categories.map((category, index) => (
            <div key={index} className="product-category-card">
              <div className="category-icon-box">
                {category.icon}
              </div>
              <h3 className="category-card-title">{category.title}</h3>
              <p className="category-card-description">{category.description}</p>
            </div>
          ))}
        </div>

        <div className="products-cta-box">
          <p className="products-cta-text">Need a specific medicine or product?</p>
          <a href="tel:8173097688" className="cta-availability-btn">
            Call us to check availability
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;