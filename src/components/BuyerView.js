import React, { useState, useEffect } from 'react';
import ArtGallery from './ArtGallery';

const BuyerView = ({ user, onAddToCart, cartItems }) => {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {showWelcome && (
        <div className="user-welcome fade-out">
          <h2>Welcome, {user.name || user.email.split('@')[0]}!</h2>
          <p>Browse and purchase amazing artworks from local artists</p>
        </div>
      )}
      <ArtGallery userType="buyer" onAddToCart={onAddToCart} cartItems={cartItems} />
    </div>
  );
};

export default BuyerView;