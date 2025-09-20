import React, { useState, useEffect } from 'react';
import ArtUpload from './ArtUpload';
import ApiSetup from './ApiSetup';
import SellerDashboard from './SellerDashboard';
import ArtGallery from './ArtGallery';
import './SellerView.css';

const SellerView = ({ user, onAddToCart, cartItems }) => {
  const [isApiConfigured, setIsApiConfigured] = useState(() => {
    return !!localStorage.getItem('GEMINI_API_KEY');
  });
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState('browse');

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'list':
        return isApiConfigured ? <ArtUpload /> : <ApiSetup onApiConfigured={setIsApiConfigured} />;
      case 'dashboard':
        return <SellerDashboard user={user} />;
      case 'browse':
      default:
        return <ArtGallery userType="seller" onAddToCart={onAddToCart} cartItems={cartItems} />;
    }
  };

  return (
    <div>
      {showWelcome && (
        <div className="user-welcome fade-out">
          <h2>Welcome Artist, {user.name || user.email.split('@')[0]}!</h2>
          <p>Manage your artwork and explore the marketplace</p>
        </div>
      )}
      
      <div className="seller-tabs">
        <button 
          className={`tab-btn ${activeTab === 'browse' ? 'active' : ''}`}
          onClick={() => setActiveTab('browse')}
        >
          🎨 Browse Gallery
        </button>
        <button 
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          🏷️ List Art
        </button>
        <button 
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
      </div>
      
      {renderContent()}
    </div>
  );
};

export default SellerView;