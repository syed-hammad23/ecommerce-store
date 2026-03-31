import React, { useEffect, useState, useRef } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const ProductList = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [featuresVisible, setFeaturesVisible] = useState(false);
  const featuresRef = useRef<HTMLDivElement | null>(null);
  const productsRef = useRef<HTMLDivElement | null>(null);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // Animate cards appearing one by one
    const timer = setTimeout(() => {
      products.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, index]);
        }, index * 200); // Stagger by 200ms
      });
    }, 500); // Start after header animation

    // Scroll-triggered animation for features
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setFeaturesVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (featuresRef.current) {
      observer.observe(featuresRef.current);
    }

    return () => {
      clearTimeout(timer);
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const currentRef = featuresRef.current;
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div className="product-list-page">
      <div className="hero-section premium-hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <div className="hero-particles">
            <div className="particle particle-1">✨</div>
            <div className="particle particle-2">🌸</div>
            <div className="particle particle-3">💫</div>
            <div className="particle particle-4">🌟</div>
          </div>
          <div className="hero-content">
            <h1 className="hero-title animate-fade-in premium-text-glow">
              Discover Your Perfect Scent
            </h1>
            <p className="hero-subtitle animate-fade-in-delay premium-text">
              Choose from our premium collection of body sprays
            </p>
            <button className="hero-cta-btn animate-fade-in-delay premium-btn" onClick={scrollToProducts}>
              <span className="btn-text">Shop Now</span>
              <div className="btn-shimmer"></div>
            </button>
            <div className="hero-decoration">
              <div className="floating-element element-1 animate-float">🌸</div>
              <div className="floating-element element-2 animate-float-delay">✨</div>
              <div className="floating-element element-3 animate-float-delay-2">💫</div>
            </div>
          </div>
        </div>
      </div>

      <div className="products-section premium-section" ref={productsRef}>
        <div className="products-grid">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`product-wrapper ${visibleCards.includes(index) ? 'animate-slide-up premium-reveal' : 'hidden'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      <div
        ref={featuresRef}
        className={`features-section premium-features ${featuresVisible ? 'visible animate-on-scroll' : ''}`}
      >
        <div className="feature-card premium-card animate-on-scroll">
          <div className="feature-icon animate-pulse">🚚</div>
          <h3>Free Shipping</h3>
          <p>On orders over $50</p>
        </div>
        <div className="feature-card premium-card animate-on-scroll">
          <div className="feature-icon animate-pulse-delay">💯</div>
          <h3>Premium Quality</h3>
          <p>Long-lasting fragrances</p>
        </div>
        <div className="feature-card premium-card animate-on-scroll">
          <div className="feature-icon animate-pulse-delay-2">🔒</div>
          <h3>Secure Checkout</h3>
          <p>Safe and encrypted payments</p>
        </div>
      </div>
    </div>
  );
};

export default ProductList;