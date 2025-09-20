import React from 'react';
import './Navbar.css';

const Navbar = ({ user, onLogout, onNavClick, currentView, cartCount }) => {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h1 onClick={() => onNavClick('main')}>🎨 Artist Marketplace</h1>
      </div>
      
      <div className="nav-center">
        <span className="user-greeting">
          Hello, {user?.name || user?.email?.split('@')[0] || 'User'}! 
          <span className="user-type">({user?.userType === 'seller' ? 'Artist' : 'Collector'})</span>
        </span>
      </div>

      <div className="nav-actions">
        <div className="nav-buttons">
          <button onClick={() => onNavClick('main')} className={`nav-btn ${currentView === 'main' ? 'active' : ''}`}>
            🏠 Home
          </button>
          
          <button onClick={() => onNavClick('cart')} className={`nav-btn cart-nav ${currentView === 'cart' ? 'active' : ''}`}>
            🛒 Cart ({cartCount || 0})
          </button>
          
          <button onClick={() => onNavClick('account')} className={`nav-btn ${currentView === 'account' ? 'active' : ''}`}>
            👤 Account
          </button>
          
          <button onClick={() => onNavClick('about')} className={`nav-btn ${currentView === 'about' ? 'active' : ''}`}>
            ℹ️ About
          </button>
        </div>
        
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;