import React from 'react';
import useCartStore from '../store/cartStore';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Cart: React.FC = () => {
  const cart = useCartStore(state => state.cart);
  const isLoading = useCartStore(state => state.isLoading);
  const removeFromCart = useCartStore(state => state.removeFromCart);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const getTotal = useCartStore(state => state.getTotal);
  const persistToFirestore = useCartStore(state => state.persistToFirestore);
  const { currentUser } = useAuth();

  const handleRemoveFromCart = async (id: number) => {
    removeFromCart(id);
    if (currentUser) {
      await persistToFirestore(currentUser.uid);
    }
  };

  const handleUpdateQuantity = async (id: number, quantity: number) => {
    updateQuantity(id, quantity);
    if (currentUser) {
      await persistToFirestore(currentUser.uid);
    }
  };

  if (isLoading) {
    return (
      <div className="cart-page premium-page" style={{ minHeight: '70vh' }}>
        <div className="empty-cart premium-card">
          <div className="empty-cart-icon premium-spinner"></div>
          <h2 className="premium-text">Loading your cart...</h2>
        </div>
      </div>
    );
  }

  const subtotal = getTotal();
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
  const total = subtotal + tax + shipping;

  if (cart?.length === 0) {
    return (
      <div className="cart-page premium-page">
        <div className="empty-cart premium-card">
          <div className="empty-cart-icon animate-float">🛒</div>
          <h2 className="premium-text">Your cart is empty</h2>
          <p className="premium-text">Looks like you haven't added any body sprays to your cart yet.</p>
          <Link to="/" className="continue-shopping-btn premium-btn">
            <span className="btn-text">Continue Shopping</span>
            <div className="btn-shimmer"></div>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page premium-page">
      <div className="cart-container">
        <div className="cart-header premium-header">
          <h1 className="premium-text-glow">Shopping Cart</h1>
          <p className="premium-text">{cart.length} item{cart.length !== 1 ? 's' : ''} in your cart</p>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item-card premium-card">
                <div className="item-image premium-image">
                  <img src={item.image} alt={item.name} />
                  <div className="image-overlay"></div>
                </div>
                <div className="item-details">
                  <h3 className="item-name premium-text">{item.name}</h3>
                  <p className="item-description premium-text">{item.description}</p>
                  <div className="item-price premium-price">${item.price.toFixed(2)}</div>
                </div>
                <div className="item-controls">
                  <div className="quantity-controls premium-quantity">
                    <button
                      className="quantity-btn premium-btn-small"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="quantity-value premium-text">{item.quantity}</span>
                    <button
                      className="quantity-btn premium-btn-small"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="remove-item-btn premium-btn-outline"
                    onClick={() => handleRemoveFromCart(item.id)}
                  >
                    <span className="btn-text">Remove</span>
                  </button>
                </div>
                <div className="item-total premium-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card premium-card animate-on-scroll">
              <h3 className="premium-text-glow">Order Summary</h3>
              <div className="summary-row premium-summary-row">
                <span className="premium-text">Subtotal ({cart.length} items)</span>
                <span className="premium-price">${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row premium-summary-row">
                <span className="premium-text">Shipping</span>
                <span className="premium-price">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-row premium-summary-row">
                <span className="premium-text">Tax</span>
                <span className="premium-price">${tax.toFixed(2)}</span>
              </div>
              <div className="summary-divider premium-divider"></div>
              <div className="summary-row total-row premium-total-row">
                <span className="premium-text-glow">Total</span>
                <span className="premium-price-glow">${total.toFixed(2)}</span>
              </div>

              <div className="cart-actions">
                <Link to="/" className="continue-shopping-link">
                  Continue Shopping
                </Link>
                <Link to="/checkout" className="checkout-btn-large premium-btn">
                  <span className="btn-text">Proceed to Checkout</span>
                  <div className="btn-shimmer"></div>
                </Link>
              </div>

              {subtotal < 50 && (
                <div className="free-shipping-notice premium-notice animate-pulse">
                  Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;