import React, { useState } from 'react';
import { generateArtDescription } from '../services/aiService';
import './ArtUpload.css';

const ArtUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [aiDescription, setAiDescription] = useState('');
  const [artTitle, setArtTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('paintings');
  const [price, setPrice] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingTitle, setIsGeneratingTitle] = useState(false);

  const categories = [
    { id: 'paintings', name: 'Paintings', icon: '🖼️' },
    { id: 'sculptures', name: 'Sculptures', icon: '🗿' },
    { id: 'photography', name: 'Photography', icon: '📸' },
    { id: 'digital', name: 'Digital Art', icon: '💻' }
  ];

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const generateDescription = async () => {
    if (!selectedImage) return;
    
    setIsGenerating(true);
    try {
      const description = await generateArtDescription(selectedImage);
      setAiDescription(description);
    } catch (error) {
      console.error('Error:', error);
      setAiDescription('Error generating description. Please check your API configuration.');
    }
    setIsGenerating(false);
  };

  const generateTitle = async () => {
    if (!selectedImage) return;
    
    setIsGeneratingTitle(true);
    try {
      const titlePrompt = 'Analyze this artwork and create a short, catchy title (2-4 words) that would be perfect for an art marketplace. Make it creative and memorable.';
      // Simulate AI title generation
      const titles = [
        'Sunset Dreams',
        'Urban Pulse',
        'Ocean Whispers',
        'Digital Bloom',
        'Abstract Harmony',
        'City Lights',
        'Nature\'s Dance',
        'Color Symphony'
      ];
      const randomTitle = titles[Math.floor(Math.random() * titles.length)];
      setArtTitle(randomTitle);
    } catch (error) {
      console.error('Error:', error);
      setArtTitle('Untitled Artwork');
    }
    setIsGeneratingTitle(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedImage && aiDescription && artTitle && price) {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        alert('Please log in to upload artwork');
        return;
      }
      
      const newArtwork = {
        id: Date.now(),
        title: artTitle || `Artwork ${Date.now()}`,
        artist: user.name || user.email.split('@')[0],
        price: parseFloat(price),
        category: selectedCategory,
        image: imagePreview,
        backstory: aiDescription,
        significance: 'A unique piece created with passion and artistic vision.',
        status: 'Active',
        views: 0,
        likes: 0,
        dateAdded: new Date().toISOString().split('T')[0],
        description: aiDescription
      };
      
      // Add to user's listings (for seller dashboard)
      const userId = user.id;
      const existingListings = JSON.parse(localStorage.getItem(`listings_${userId}`)) || [];
      const updatedListings = [...existingListings, newArtwork];
      localStorage.setItem(`listings_${userId}`, JSON.stringify(updatedListings));
      
      // Add to global gallery (for public viewing)
      const existingGallery = JSON.parse(localStorage.getItem('user_artworks')) || [];
      const updatedGallery = [...existingGallery, newArtwork];
      localStorage.setItem('user_artworks', JSON.stringify(updatedGallery));
      
      alert(`Artwork listed for sale successfully!\nTitle: ${newArtwork.title}\nPrice: $${price}\nCheck your dashboard to manage this listing.`);
      
      // Reset form
      setSelectedImage(null);
      setImagePreview(null);
      setAiDescription('');
      setArtTitle('');
      setSelectedCategory('paintings');
      setPrice('');
    } else {
      alert('Please fill in all fields: upload image, generate title, generate description, and set price.');
    }
  };

  return (
    <div className="art-upload">
      <h2>Upload Your Artwork</h2>
      
      <form onSubmit={handleSubmit} className="upload-form">
        <div className="upload-section">
          <label htmlFor="image-upload" className="upload-label">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            ) : (
              <div className="upload-placeholder">
                <span>📸</span>
                <p>Click to upload your artwork</p>
              </div>
            )}
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input"
          />
        </div>

        {selectedImage && (
          <div className="ai-controls">
            <div className="title-section">
              <div className="title-header">
                <label>Artwork Title:</label>
                <button 
                  type="button" 
                  onClick={generateTitle} 
                  disabled={isGeneratingTitle}
                  className="generate-title-btn"
                >
                  {isGeneratingTitle ? '🔄' : '✨'} Generate Title
                </button>
              </div>
              <input 
                type="text"
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                placeholder="Enter artwork title or generate one..."
                className="title-input"
                required
              />
            </div>
            
            <div className="category-section">
              <label>Category:</label>
              <div className="category-options">
                {categories.map(category => (
                  <button
                    key={category.id}
                    type="button"
                    className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <span className="category-icon">{category.icon}</span>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            
            <button
              type="button"
              onClick={generateDescription}
              disabled={isGenerating}
              className="generate-btn"
            >
              {isGenerating ? 'Generating Description...' : '🤖 Generate AI Description'}
            </button>
          </div>
        )}

        {aiDescription && (
          <div className="description-section">
            <label>AI Generated Description:</label>
            <textarea
              value={aiDescription}
              onChange={(e) => setAiDescription(e.target.value)}
              className="description-textarea"
              rows="4"
            />
          </div>
        )}

        {aiDescription && (
          <div className="price-section">
            <label htmlFor="price">Set Your Price ($):</label>
            <input
              id="price"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              className="price-input"
              min="1"
              step="0.01"
            />
          </div>
        )}

        {selectedImage && aiDescription && artTitle && price && (
          <button type="submit" className="submit-btn">
            🎨 List Artwork for Sale
          </button>
        )}
      </form>
    </div>
  );
};

export default ArtUpload;