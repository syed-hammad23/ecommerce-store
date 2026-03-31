import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import OrderService from '../services/orderService';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const { currentUser } = useAuth();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!currentUser || !orderId) {
        setError('Invalid order or user not authenticated');
        setLoading(false);
        return;
      }

      try {
        const orderData = await OrderService.getOrder(currentUser.uid, orderId);
        if (orderData) {
          setOrder(orderData);
        } else {
          setError('Order not found');
        }
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [currentUser, orderId]);

  if (loading) {
    return (
      <div className="order-confirmation-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-confirmation-page">
        <div className="error-container">
          <h2>Order Not Found</h2>
          <p>{error || 'The order you are looking for does not exist.'}</p>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="order-confirmation-page">
      <div className="confirmation-container">
        <div className="confirmation-header">
          <div className="success-icon">✓</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you for your purchase. Your order has been placed successfully.</p>
        </div>

        <div className="order-details">
          <div className="order-info">
            <h2>Order #{order.id}</h2>
            <div className="order-meta">
              <div className="meta-item">
                <span className="meta-label">Order Date:</span>
                <span className="meta-value">{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Status:</span>
                <span className="meta-value status">{order.status}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Estimated Delivery:</span>
                <span className="meta-value">3-5 business days</span>
              </div>
            </div>
          </div>

          <div className="order-sections">
            <div className="order-section">
              <h3>Shipping Address</h3>
              <div className="address-info">
                <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                <p>{order.shippingAddress.email}</p>
                <p>{order.shippingAddress.phone}</p>
              </div>
            </div>

            <div className="order-section">
              <h3>Payment Method</h3>
              <div className="payment-info">
                <p>{order.paymentInfo.cardName}</p>
                <p>{order.paymentInfo.cardNumber}</p>
              </div>
            </div>
          </div>

          <div className="order-items">
            <h3>Order Items</h3>
            <div className="items-list">
              {(order as any).items.map((item: any) => (
                <div key={item.id} className="order-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                  <div className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="confirmation-actions">
          <Link to="/profile" className="track-order-btn">
            View Order History
          </Link>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>

        <div className="order-tracking-info">
          <h3>What's Next?</h3>
          <div className="tracking-steps">
            <div className="tracking-step completed">
              <div className="step-icon">✓</div>
              <div className="step-content">
                <h4>Order Placed</h4>
                <p>Your order has been confirmed and is being processed.</p>
              </div>
            </div>
            <div className="tracking-step">
              <div className="step-icon">📦</div>
              <div className="step-content">
                <h4>Processing</h4>
                <p>We're preparing your items for shipment.</p>
              </div>
            </div>
            <div className="tracking-step">
              <div className="step-icon">🚚</div>
              <div className="step-content">
                <h4>Shipped</h4>
                <p>Your order will be shipped within 1-2 business days.</p>
              </div>
            </div>
            <div className="tracking-step">
              <div className="step-icon">📬</div>
              <div className="step-content">
                <h4>Delivered</h4>
                <p>Estimated delivery in 3-5 business days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;