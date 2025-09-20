import React, { useState } from 'react';
import EditProfile from './EditProfile';
import ChangePassword from './ChangePassword';
import OrderHistory from './OrderHistory';
import './Account.css';

const Account = ({ user, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState('profile');

  const renderContent = () => {
    switch (activeTab) {
      case 'edit':
        return <EditProfile user={user} onUpdateUser={onUpdateUser} onBack={() => setActiveTab('profile')} />;
      case 'password':
        return <ChangePassword user={user} onBack={() => setActiveTab('profile')} />;
      case 'orders':
        return <OrderHistory user={user} onBack={() => setActiveTab('profile')} />;
      case 'profile':
      default:
        return (
          <div className="profile-overview">
            <div className="profile-header">
              <div className="profile-avatar">
                {user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
              </div>
              <div className="profile-info">
                <h2>{user.name || user.email.split('@')[0]}</h2>
                <p>{user.email}</p>
                <span className="user-badge">{user.userType === 'seller' ? 'Artist' : 'Collector'}</span>
              </div>
            </div>
            
            <div className="profile-stats">
              <div className="stat-item">
                <h3>12</h3>
                <p>Artworks {user.userType === 'seller' ? 'Listed' : 'Purchased'}</p>
              </div>
              <div className="stat-item">
                <h3>$2,450</h3>
                <p>Total {user.userType === 'seller' ? 'Earnings' : 'Spent'}</p>
              </div>
              <div className="stat-item">
                <h3>8</h3>
                <p>Active Orders</p>
              </div>
            </div>
            
            <div className="profile-actions">
              <button onClick={() => setActiveTab('edit')} className="action-btn primary">
                Edit Profile
              </button>
              <button onClick={() => setActiveTab('password')} className="action-btn secondary">
                Change Password
              </button>
              <button onClick={() => setActiveTab('orders')} className="action-btn secondary">
                Order History
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="account-container">
      <div className="account-header">
        <h1>My Account</h1>
        {activeTab !== 'profile' && (
          <button onClick={() => setActiveTab('profile')} className="back-btn">
            ← Back to Profile
          </button>
        )}
      </div>
      
      {renderContent()}
    </div>
  );
};

export default Account;