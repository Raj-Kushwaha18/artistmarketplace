import React, { useState } from 'react';
import './ArtUpload.css';

const ArtUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [aiDescription, setAiDescription] = useState('');
  const [price, setPrice] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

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
    // Simulate AI description generation
    setTimeout(() => {
      const descriptions = [
        "A beautiful handcrafted artwork showcasing vibrant colors and intricate details, perfect for modern home decor.",
        "An exquisite piece of art featuring unique textures and artistic expression, ideal for art collectors.",
        "A stunning creation that captures the essence of local artistry with traditional techniques and contemporary appeal.",
        "An original artwork displaying masterful craftsmanship and creative vision, suitable for gallery display."
      ];
      setAiDescription(descriptions[Math.floor(Math.random() * descriptions.length)]);
      setIsGenerating(false);
    }, 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedImage && aiDescription && price) {
      alert(`Art uploaded successfully!\nPrice: $${price}\nDescription: ${aiDescription}`);
      // Reset form
      setSelectedImage(null);
      setImagePreview(null);
      setAiDescription('');
      setPrice('');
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
          <button
            type="button"
            onClick={generateDescription}
            disabled={isGenerating}
            className="generate-btn"
          >
            {isGenerating ? 'Generating Description...' : 'Generate AI Description'}
          </button>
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

        {selectedImage && aiDescription && price && (
          <button type="submit" className="submit-btn">
            List Artwork for Sale
          </button>
        )}
      </form>
    </div>
  );
};

export default ArtUpload;