import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import useCartStore from '../store/cartStore';

const Header: React.FC = () => {
  const cart = useCartStore(state => state.cart);
  const { currentUser, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  return (
    <header className={`navbar premium-navbar ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-nav">
        <div className="navbar-brand premium-brand">
          <Link to="/" className="brand-link">
            <span className="brand-text">Body Spray Store</span>
            <div className="brand-shimmer"></div>
          </Link>
        </div>
        <div className="navbar-links">
          <Link to="/" className="navbar-link premium-link">
            <span className="link-text">Home</span>
            <div className="link-glow"></div>
          </Link>
          <Link to="/about" className="navbar-link premium-link">
            <span className="link-text">About</span>
            <div className="link-glow"></div>
          </Link>
          <Link to="/contact" className="navbar-link premium-link">
            <span className="link-text">Contact</span>
            <div className="link-glow"></div>
          </Link>
          <Link to="/cart" className="navbar-link premium-link cart-link">
            <span className="link-text">Cart</span>
            {cart.length > 0 && (
              <span className="cart-badge premium-badge animate-pulse">
                {cart.length}
              </span>
            )}
            <div className="link-glow"></div>
          </Link>
          {currentUser ? (
            <>
              <Link to="/profile" className="navbar-link premium-link">
                <span className="link-text">Profile</span>
                <div className="link-glow"></div>
              </Link>
              <button onClick={handleLogout} className="navbar-link premium-btn logout-btn">
                <span className="btn-text">Logout</span>
                <div className="btn-shimmer"></div>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link premium-link">
                <span className="link-text">Login</span>
                <div className="link-glow"></div>
              </Link>
              <Link to="/register" className="navbar-link premium-btn register-btn">
                <span className="btn-text">Register</span>
                <div className="btn-shimmer"></div>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;