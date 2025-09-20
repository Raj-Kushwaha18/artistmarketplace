import React, { useState } from 'react';
import './Auth.css';

const Auth = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'buyer'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      alert('Please fill in all fields');
      return;
    }

    const userData = {
      id: Date.now(),
      email: formData.email,
      userType: formData.userType,
      name: formData.email.split('@')[0]
    };

    onLogin(userData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Artist Marketplace</h1>
        <p className="tagline">Discover and collect amazing artworks from local artists</p>
        


        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-group">
            <label>Login as:</label>
            <div className="user-type-buttons">
              <button 
                type="button"
                className={`type-btn ${formData.userType === 'buyer' ? 'active' : ''}`}
                onClick={() => setFormData({...formData, userType: 'buyer'})}
              >
                💼 Buyer
              </button>
              <button 
                type="button"
                className={`type-btn ${formData.userType === 'seller' ? 'active' : ''}`}
                onClick={() => setFormData({...formData, userType: 'seller'})}
              >
                🎨 Seller
              </button>
            </div>
          </div>

          <button type="submit" className="auth-submit">
            Login
          </button>
        </form>


      </div>
    </div>
  );
};

export default Auth;