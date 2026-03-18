import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Gangaganj Colony',
      rating: 5,
      text: 'Excellent service! The pharmacist is very knowledgeable and always provides helpful advice. Medicines are genuine and reasonably priced.'
    },
    {
      name: 'Priya Sharma',
      location: 'Panki',
      rating: 5,
      text: 'Very convenient location with all essential medicines available. Home delivery service is fast and reliable. Highly recommended!'
    },
    {
      name: 'Amit Verma',
      location: 'Kanpur',
      rating: 5,
      text: 'Best medical store in the area. Staff is friendly and the service is quick. They even helped during an emergency late evening.'
    }
  ];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Trusted by hundreds of satisfied customers</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <Quote size={32} className="quote-icon" />
                <div className="star-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#facc15" color="#facc15" />
                  ))}
                </div>
              </div>
              
              <p className="testimonial-body">
                "{testimonial.text}"
              </p>
              
              <div className="testimonial-footer">
                <h4 className="customer-name">{testimonial.name}</h4>
                <p className="customer-location">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;