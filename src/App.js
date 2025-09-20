import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Auth from './components/Auth';
import BuyerView from './components/BuyerView';
import SellerView from './components/SellerView';
import About from './components/About';
import Account from './components/Account';
import Cart from './components/Cart';
import ChatbotTest from './components/ChatbotTest';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Auto-configure API if available in .env
    if (process.env.REACT_APP_GEMINI_API_KEY && !localStorage.getItem('GEMINI_API_KEY')) {
      localStorage.setItem('GEMINI_API_KEY', process.env.REACT_APP_GEMINI_API_KEY);
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentPage('home');
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setCurrentPage('home');
    setCartItems([]);
  };

  const handleNavClick = (page) => {
    setShowCart(false);
    setCurrentPage(page);
  };

  const addToCart = (artwork) => {
    if (!cartItems.find(item => item.id === artwork.id)) {
      setCartItems([...cartItems, artwork]);
    }
  };

  const removeFromCart = (artworkId) => {
    setCartItems(cartItems.filter(item => item.id !== artworkId));
  };

  const handleCheckout = () => {
    alert(`Order placed! Total: $${cartItems.reduce((sum, item) => sum + item.price, 0)}`);
    setCartItems([]);
    setShowCart(false);
  };

  const renderContent = () => {
    if (!user) return <Auth onLogin={handleLogin} />;
    
    switch (currentPage) {
      case 'about':
        return <About />;
      case 'account':
        return <Account user={user} onUpdateUser={handleUpdateUser} />;
      case 'cart':
        return <Cart cartItems={cartItems} onRemoveItem={removeFromCart} onCheckout={handleCheckout} />;
      case 'test':
        return <ChatbotTest />;
      case 'home':
      default:
        return user.userType === 'seller' ? (
          <SellerView user={user} onAddToCart={addToCart} cartItems={cartItems} />
        ) : (
          <BuyerView user={user} onAddToCart={addToCart} cartItems={cartItems} />
        );
    }
  };

  return (
    <div className="App">
      {user && (
        <Navbar 
          user={user}
          cartCount={cartItems.length}
          onNavClick={handleNavClick}
          onLogout={handleLogout}
          currentView={currentPage}
        />
      )}
      
      <main className="main-content">
        {renderContent()}
      </main>
      

    </div>
  );
}

export default App;