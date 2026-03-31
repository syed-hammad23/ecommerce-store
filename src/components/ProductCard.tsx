import React, { useState } from 'react';
import useCartStore from '../store/cartStore';
import { useAuth } from '../contexts/AuthContext';
import { Product } from '../data/products';

const ProductCard = ({ product }: { product: Product }) => {
  const addToCart = useCartStore(state => state.addToCart);
  const persistToFirestore = useCartStore(state => state.persistToFirestore);
  const { currentUser } = useAuth();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    addToCart(product);
    if (currentUser) {
      // Small delay to ensure cart state is updated before persisting
      setTimeout(async () => {
        await persistToFirestore(currentUser.uid);
        setIsAdding(false);
      }, 100);
    } else {
      setTimeout(() => setIsAdding(false), 500);
    }
  };

  return (
    <div className="product-card premium-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-overlay">
          <div className="product-shimmer"></div>
        </div>
      </div>
      <div className="product-content">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price-container">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className="product-price-glow">${product.price.toFixed(2)}</span>
        </div>
        <button
          className={`add-to-cart-btn premium-btn ${isAdding ? 'loading' : ''}`}
          onClick={handleAddToCart}
          disabled={isAdding}
        >
          <span className="btn-text">
            {isAdding ? 'Adding...' : 'Add to Cart'}
          </span>
          <div className="btn-shimmer"></div>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;