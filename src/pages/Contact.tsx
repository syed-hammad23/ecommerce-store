import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Get in touch with our team</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-card">
            <h2>📍 Visit Our Store</h2>
            <p>123 Scent Avenue<br />
            Perfume City, PC 12345<br />
            United States</p>
          </div>

          <div className="contact-card">
            <h2>📞 Call Us</h2>
            <p>Customer Service: (555) 123-4567<br />
            Business Hours: Mon-Fri 9AM-6PM EST</p>
          </div>

          <div className="contact-card">
            <h2>✉️ Email Us</h2>
            <p>General: info@bodyspraystore.com<br />
            Support: support@bodyspraystore.com<br />
            Wholesale: wholesale@bodyspraystore.com</p>
          </div>

          <div className="contact-card">
            <h2>🕒 Business Hours</h2>
            <p>Monday - Friday: 9:00 AM - 6:00 PM<br />
            Saturday: 10:00 AM - 4:00 PM<br />
            Sunday: Closed</p>
          </div>
        </div>

        <div className="contact-form-section">
          <h2>Send us a Message</h2>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input type="text" id="name" name="name" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input type="email" id="email" name="email" required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <select id="subject" name="subject" required>
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="support">Customer Support</option>
                <option value="wholesale">Wholesale Inquiry</option>
                <option value="feedback">Feedback</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" rows={5} required></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;