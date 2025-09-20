import React, { useState } from 'react';
import { generateArtDescription } from '../services/aiService';
import './EditListing.css';

const EditListing = ({ listing, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: listing.title,
    price: listing.price,
    description: listing.backstory || listing.description || '',
    status: listing.status
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPromptInput, setShowPromptInput] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedListing = {
      ...listing,
      title: formData.title,
      price: formData.price,
      backstory: formData.description,
      description: formData.description,
      status: formData.status
    };
    onSave(updatedListing);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAutoGenerate = async () => {
    if (!listing.image) {
      alert('No image available for AI analysis');
      return;
    }
    
    setIsGenerating(true);
    try {
      // Convert image URL to file-like object for AI processing
      const response = await fetch(listing.image);
      const blob = await response.blob();
      const file = new File([blob], 'artwork.jpg', { type: 'image/jpeg' });
      
      const description = await generateArtDescription(file);
      setFormData({ ...formData, description });
    } catch (error) {
      console.error('Error generating description:', error);
      alert('Failed to generate description. Please try again.');
    }
    setIsGenerating(false);
  };

  const handleCustomPrompt = async () => {
    if (!customPrompt.trim()) {
      alert('Please enter a custom prompt');
      return;
    }
    
    setIsGenerating(true);
    try {
      // Simulate custom prompt generation (in real app, you'd modify the AI service)
      const description = `Custom description based on: ${customPrompt}. This artwork showcases unique artistic vision with compelling visual elements that would appeal to art collectors and enthusiasts.`;
      setFormData({ ...formData, description });
      setCustomPrompt('');
      setShowPromptInput(false);
    } catch (error) {
      alert('Failed to generate custom description.');
    }
    setIsGenerating(false);
  };

  return (
    <div className="edit-listing-overlay">
      <div className="edit-listing-modal">
        <h3>Edit Listing</h3>
        
        <div className="artwork-preview">
          {listing.image && (
            <img src={listing.image} alt={listing.title} className="edit-artwork-image" />
          )}
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title:</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Price ($):</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="1"
              step="0.01"
              required
            />
          </div>
          
          <div className="form-group">
            <div className="description-header">
              <label>Description:</label>
              <div className="ai-controls">
                <button 
                  type="button" 
                  className="ai-btn auto-btn"
                  onClick={handleAutoGenerate}
                  disabled={isGenerating}
                >
                  {isGenerating ? '🔄' : '🤖'} Auto Generate
                </button>
                <button 
                  type="button" 
                  className="ai-btn prompt-btn"
                  onClick={() => setShowPromptInput(!showPromptInput)}
                >
                  ✏️ Custom Prompt
                </button>
              </div>
            </div>
            
            {showPromptInput && (
              <div className="prompt-input">
                <input
                  type="text"
                  placeholder="Enter custom prompt for AI description..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                />
                <button 
                  type="button" 
                  className="generate-btn"
                  onClick={handleCustomPrompt}
                  disabled={isGenerating}
                >
                  Generate
                </button>
              </div>
            )}
            
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="AI-generated description will appear here..."
            />
          </div>
          
          <div className="form-group">
            <label>Status:</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
              <option value="Sold">Sold</option>
            </select>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="save-btn">Save Changes</button>
            <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditListing;