import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import OrderService from '../services/orderService';
import './Profile.css';

const Profile = () => {
  const { currentUser, logout, updateUserProfile } = useAuth();
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [email] = useState(currentUser?.email || '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (currentUser) {
        try {
          const userOrders = await OrderService.getUserOrders(currentUser.uid);
          setOrders(userOrders);
        } catch (error) {
          console.error('Error fetching orders:', error);
        } finally {
          setOrdersLoading(false);
        }
      }
    };

    fetchOrders();
  }, [currentUser]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!displayName.trim()) {
      setError('Display name cannot be empty');
      return;
    }

    try {
      setError('');
      setSuccess('');
      setLoading(true);
      await updateUserProfile({ displayName: displayName.trim() });
      setSuccess('Profile updated successfully!');
    } catch (error) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  if (!currentUser) {
    return <div>Please log in to view your profile.</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-hero">
        <h1>My Profile</h1>
        <p>Manage your account information</p>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="profile-info">
              <h2>{currentUser.displayName || 'User'}</h2>
              <p>{currentUser.email}</p>
              <p className="profile-status">
                Account created: {currentUser.metadata?.creationTime ?
                  new Date(currentUser.metadata.creationTime).toLocaleDateString() :
                  'Unknown'}
              </p>
            </div>
          </div>

          {error && <div className="profile-error">{error}</div>}
          {success && <div className="profile-success">{success}</div>}

          <form onSubmit={handleUpdateProfile} className="profile-form">
            <div className="form-group">
              <label htmlFor="displayName">Display Name</label>
              <input
                type="text"
                id="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Enter your display name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                disabled
                className="disabled-input"
              />
              <small>Email cannot be changed. Contact support if needed.</small>
            </div>

            <button
              type="submit"
              className="profile-button"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update Profile'}
            </button>
          </form>

          <div className="profile-actions">
            <button
              onClick={handleLogout}
              className="logout-button"
            >
              Sign Out
            </button>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <h3>Account Status</h3>
            <p>✅ Email Verified</p>
            <p>🔐 Secure Account</p>
          </div>

          <div className="stat-card">
            <h3>Recent Activity</h3>
            <p>Last login: {currentUser.metadata?.lastSignInTime ?
              new Date(currentUser.metadata.lastSignInTime).toLocaleDateString() :
              'Unknown'}</p>
          </div>
        </div>

        <div className="order-history">
          <h2>Order History</h2>
          {ordersLoading ? (
            <div className="loading-orders">
              <p>Loading your orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="no-orders">
              <p>You haven't placed any orders yet.</p>
              <Link to="/" className="shop-now-btn">Start Shopping</Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h3>Order #{order.id}</h3>
                      <p className="order-date">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="order-status">
                      <span className={`status-badge ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <div className="order-items">
                    {order.items.slice(0, 3).map((item: any) => (
                      <div key={item.id} className="order-item-preview">
                        <img src={item.image} alt={item.name} />
                        <div className="item-info">
                          <p className="item-name">{item.name}</p>
                          <p className="item-qty">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="more-items">
                        +{order.items.length - 3} more items
                      </div>
                    )}
                  </div>
                  <div className="order-footer">
                    <div className="order-total">
                      <span>Total: ${order.total.toFixed(2)}</span>
                    </div>
                    <Link
                      to={`/order-confirmation/${order.id}`}
                      className="view-order-btn"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;