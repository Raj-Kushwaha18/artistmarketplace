import React, { useState } from 'react';
import './ArtModal.css';
import ArtChatbot from './ArtChatbot';

const ArtModal = ({ artwork, onClose, userType, onAddToCart, isInCart }) => {
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="modal-body">
          <div className="modal-image">
            <img src={artwork.image} alt={artwork.title} />
          </div>
          
          <div className="modal-details">
            <h2>{artwork.title}</h2>
            <p className="artist">by {artwork.artist}</p>
            <p className="price">${artwork.price}</p>
            
            <div className="artwork-description">
              <h3>About this artwork</h3>
              <p>{artwork.backstory}</p>
            </div>
            
            {artwork.significance && (
              <div className="artwork-significance">
                <h3>Cultural Significance</h3>
                <p>{artwork.significance}</p>
              </div>
            )}
            
            <div className="artwork-details">
              <div className="detail-item">
                <span className="label">Category:</span>
                <span className="value">{artwork.category}</span>
              </div>
              <div className="detail-item">
                <span className="label">Medium:</span>
                <span className="value">Mixed Media</span>
              </div>
              <div className="detail-item">
                <span className="label">Year:</span>
                <span className="value">2024</span>
              </div>
            </div>
            
            <div className="modal-actions">
              <button 
                className="chat-btn"
                onClick={() => setShowChatbot(true)}
              >
                💬 Ask about this art
              </button>
              <button 
                className="add-to-cart-modal-btn"
                onClick={() => {
                  onAddToCart(artwork);
                }}
                disabled={isInCart}
              >
                {isInCart ? '✓ In Cart' : '🛒 Add to Cart'}
              </button>
              <button 
                className="buy-now-btn"
                onClick={() => {
                  onAddToCart(artwork);
                  alert('Added to cart! Go to cart to checkout.');
                }}
              >
                💳 Buy Now
              </button>
            </div>
          </div>
        </div>
        
        <ArtChatbot 
          artwork={artwork}
          isOpen={showChatbot}
          onClose={() => setShowChatbot(false)}
        />
      </div>
    </div>
  );
};

export default ArtModal;