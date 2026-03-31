import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Body Spray Store</h3>
          <p>
            Discover your perfect scent with our premium collection of body sprays.
            Quality fragrances for every occasion.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/cart">Shopping Cart</a>
            </li>
            <li>
              <a href="/checkout">Checkout</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📧 support@bodyspraystore.com</p>
          <p>📞 1-800-SPRAY-IT</p>
          <p>🏪 123 Fragrance Lane, Scent City, SC 12345</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="footer-social">
            <a href="#facebook" aria-label="Facebook">📘</a>
            <a href="#instagram" aria-label="Instagram">📷</a>
            <a href="#twitter" aria-label="Twitter">🐦</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Body Spray Store. All rights reserved. | Made with ❤️ for fragrance lovers</p>
      </div>
    </footer>
  );
};

export default Footer;