import React from 'react';
import './OrderHistory.css';

const OrderHistory = ({ user, onBack }) => {
  // Sample order data
  const orders = [
    {
      id: 1,
      artworkTitle: "Sunset Dreams",
      artist: "Maya Chen",
      amount: 450,
      status: "Delivered",
      date: "2024-01-15",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=100&h=100"
    },
    {
      id: 2,
      artworkTitle: "Urban Pulse",
      artist: "Alex Rivera",
      amount: 680,
      status: "Shipped",
      date: "2024-01-20",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100"
    },
    {
      id: 3,
      artworkTitle: "Digital Bloom",
      artist: "Jordan Park",
      amount: 390,
      status: "Processing",
      date: "2024-01-22",
      image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=100&h=100"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return '#28a745';
      case 'Shipped': return '#007bff';
      case 'Processing': return '#ffc107';
      default: return '#6c757d';
    }
  };

  return (
    <div className="order-history">
      <h2>Order History</h2>
      
      {orders.length === 0 ? (
        <div className="no-orders">
          <p>No orders found</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-item">
              <div className="order-image">
                <img src={order.image} alt={order.artworkTitle} />
              </div>
              
              <div className="order-details">
                <h3>{order.artworkTitle}</h3>
                <p className="artist">by {order.artist}</p>
                <p className="order-date">Ordered: {new Date(order.date).toLocaleDateString()}</p>
              </div>
              
              <div className="order-amount">
                <span>${order.amount}</span>
              </div>
              
              <div className="order-status">
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(order.status) }}
                >
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="order-summary">
        <div className="summary-item">
          <span>Total Orders:</span>
          <span>{orders.length}</span>
        </div>
        <div className="summary-item">
          <span>Total Spent:</span>
          <span>${orders.reduce((sum, order) => sum + order.amount, 0)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;