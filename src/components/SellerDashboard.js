import React, { useState, useEffect } from 'react';
import EditListing from './EditListing';
import './SellerDashboard.css';

const SellerDashboard = ({ user }) => {
  const [listings, setListings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingListing, setEditingListing] = useState(null);

  const loadListings = () => {
    const savedListings = localStorage.getItem(`listings_${user.id}`);
    if (savedListings) {
      const parsedListings = JSON.parse(savedListings);
      setListings(parsedListings);
    } else {
      setListings([]);
    }
  };

  useEffect(() => {
    loadListings();

    // Load orders received
    const savedOrders = localStorage.getItem(`seller_orders_${user.id}`);
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders([]);
    }

    // Listen for storage changes to refresh listings when new art is uploaded
    const handleStorageChange = () => {
      loadListings();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also check for updates every 2 seconds (for same-tab updates)
    const interval = setInterval(loadListings, 2000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [user.id]);

  const handleEditListing = (listing) => {
    setEditingListing(listing);
  };

  const handleSaveListing = (updatedListing) => {
    const updatedListings = listings.map(listing => 
      listing.id === updatedListing.id ? updatedListing : listing
    );
    setListings(updatedListings);
    localStorage.setItem(`listings_${user.id}`, JSON.stringify(updatedListings));
    
    // Update in global gallery too
    const userArtworks = JSON.parse(localStorage.getItem('user_artworks')) || [];
    const updatedGallery = userArtworks.map(artwork => 
      artwork.id === updatedListing.id ? { ...artwork, ...updatedListing } : artwork
    );
    localStorage.setItem('user_artworks', JSON.stringify(updatedGallery));
    
    setEditingListing(null);
    alert('Listing updated successfully!');
  };

  const handleDeleteListing = (listingId) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      const updatedListings = listings.filter(listing => listing.id !== listingId);
      setListings(updatedListings);
      localStorage.setItem(`listings_${user.id}`, JSON.stringify(updatedListings));
      
      // Remove from global gallery too
      const userArtworks = JSON.parse(localStorage.getItem('user_artworks')) || [];
      const updatedGallery = userArtworks.filter(artwork => artwork.id !== listingId);
      localStorage.setItem('user_artworks', JSON.stringify(updatedGallery));
      
      alert('Listing deleted successfully!');
    }
  };

  const totalEarnings = orders.reduce((sum, order) => 
    order.status === 'Completed' ? sum + order.amount : sum, 0
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#28a745';
      case 'Sold': return '#007bff';
      case 'Completed': return '#28a745';
      case 'Processing': return '#ffc107';
      default: return '#6c757d';
    }
  };

  return (
    <div className="seller-dashboard">
      <h2>Seller Dashboard</h2>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{listings.length}</h3>
          <p>Total Listings</p>
        </div>
        <div className="stat-card">
          <h3>{orders.length}</h3>
          <p>Orders Received</p>
        </div>
        <div className="stat-card">
          <h3>${totalEarnings}</h3>
          <p>Total Earnings</p>
        </div>
        <div className="stat-card">
          <h3>{listings.filter(l => l.status === 'Active').length}</h3>
          <p>Active Listings</p>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="listings-section">
          <h3>My Listings</h3>
          <div className="listings-list">
            {listings.length === 0 ? (
              <div className="no-listings">
                <p>No artworks listed yet. Upload your first artwork to get started!</p>
              </div>
            ) : (
              listings.map(listing => (
                <div key={listing.id} className="listing-card">
                  <div className="listing-image">
                    <img src={listing.image} alt={listing.title} />
                  </div>
                  <div className="listing-info">
                    <h4>{listing.title}</h4>
                    <p className="price">${listing.price}</p>
                    <p className="category">{listing.category}</p>
                    <p className="date">Listed: {new Date(listing.dateAdded).toLocaleDateString()}</p>
                  </div>
                  <div className="listing-actions">
                    <div className="listing-status" style={{ color: getStatusColor(listing.status) }}>
                      {listing.status}
                    </div>
                    <div className="action-buttons">
                      <button 
                        className="edit-btn"
                        onClick={() => handleEditListing(listing)}
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteListing(listing.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="orders-section">
          <h3>Recent Orders</h3>
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-info">
                  <h4>"{order.artworkTitle}"</h4>
                  <p>Buyer: {order.buyer}</p>
                  <p>Amount: ${order.amount}</p>
                  <p>Date: {new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="order-status" style={{ color: getStatusColor(order.status) }}>
                  {order.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {editingListing && (
        <EditListing 
          listing={editingListing}
          onSave={handleSaveListing}
          onCancel={() => setEditingListing(null)}
        />
      )}
    </div>
  );
};

export default SellerDashboard;