import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Body Spray Store</h1>
        <p>Your trusted destination for premium fragrances</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2020, Body Spray Store has been dedicated to bringing you the finest
            collection of body sprays and fragrances. We believe that everyone deserves to
            feel confident and smell amazing every day.
          </p>
          <p>
            What started as a small passion project has grown into a trusted brand that
            serves thousands of satisfied customers worldwide. Our commitment to quality,
            authenticity, and customer satisfaction remains at the heart of everything we do.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            To provide high-quality, affordable body sprays that enhance your natural scent
            and boost your confidence. We carefully curate our collection to ensure every
            product meets our strict standards for quality and effectiveness.
          </p>
        </section>

        <section className="about-section">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>🌿 Premium Quality</h3>
              <p>All our products are made with high-quality ingredients and undergo rigorous testing.</p>
            </div>

            <div className="feature-card">
              <h3>🚚 Fast Shipping</h3>
              <p>Free shipping on orders over $25. Most orders ship within 1-2 business days.</p>
            </div>

            <div className="feature-card">
              <h3>💯 Satisfaction Guarantee</h3>
              <p>Not happy with your purchase? We offer a 30-day money-back guarantee.</p>
            </div>

            <div className="feature-card">
              <h3>🌍 Eco-Friendly</h3>
              <p>We're committed to sustainable practices and use recyclable packaging.</p>
            </div>

            <div className="feature-card">
              <h3>👨‍💼 Expert Support</h3>
              <p>Our knowledgeable team is here to help you find the perfect scent.</p>
            </div>

            <div className="feature-card">
              <h3>💳 Secure Payments</h3>
              <p>Your payment information is always safe and secure with our encrypted checkout.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3>Quality First</h3>
              <p>We never compromise on the quality of our products or service.</p>
            </div>

            <div className="value-item">
              <h3>Customer Focus</h3>
              <p>Your satisfaction is our top priority. We're here to serve you.</p>
            </div>

            <div className="value-item">
              <h3>Innovation</h3>
              <p>We continuously seek new ways to improve and expand our offerings.</p>
            </div>

            <div className="value-item">
              <h3>Integrity</h3>
              <p>We conduct business with honesty, transparency, and ethical practices.</p>
            </div>
          </div>
        </section>

        <section className="about-section cta-section">
          <h2>Ready to Find Your Perfect Scent?</h2>
          <p>Join thousands of satisfied customers who trust us for their fragrance needs.</p>
          <a href="/" className="cta-button">Shop Now</a>
        </section>
      </div>
    </div>
  );
};

export default About;