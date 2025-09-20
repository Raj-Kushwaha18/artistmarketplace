import React, { useState } from 'react';
import './Cart.css';

const Cart = ({ cartItems, onRemoveItem, onCheckout, onClose }) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    
    // Simulate checkout process
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      
      // Call parent checkout handler
      if (onCheckout) {
        onCheckout();
      }
      
      // Reset order complete after 3 seconds
      setTimeout(() => {
        setOrderComplete(false);
        if (onClose) {
          onClose();
        }
      }, 3000);
    }, 2000);
  };

  if (orderComplete) {
    return (
      <div className="cart-container">
        <div className="order-success">
          <div className="success-icon">✅</div>
          <h2>Order Successful!</h2>
          <p>Thank you for your purchase. Your artworks will be shipped soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Browse our amazing collection and add some artworks to your cart!</p>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.cartId} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.title} />
                </div>
                
                <div className="item-details">
                  <h3>{item.title}</h3>
                  <p className="artist">by {item.artist}</p>
                  <p className="category">{item.category}</p>
                </div>
                
                <div className="item-price">
                  <span>${item.price}</span>
                </div>
                
                <button 
                  className="remove-btn"
                  onClick={() => onRemoveItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal ({cartItems.length} items):</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            
            <div className="summary-row total">
              <span>Total:</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            
            <button 
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;