import React, { useState, useEffect } from 'react';
import { generateHotspots } from '../services/hotspotService';
import './InteractiveImage.css';

const InteractiveImage = ({ artwork, onClose, onAddToCart }) => {
  const [hoveredHotspot, setHoveredHotspot] = useState(null);
  const [hotspots, setHotspots] = useState([]);
  const [isLoadingHotspots, setIsLoadingHotspots] = useState(true);
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  useEffect(() => {
    const loadUniqueHotspots = async () => {
      setIsLoadingHotspots(true);
      try {
        // Generate unique hotspots for this specific artwork
        const uniqueHotspots = await generateUniqueHotspots(artwork.image, artwork.title, artwork.artist);
        setHotspots(uniqueHotspots);
        console.log('Unique hotspots generated for:', artwork.title, uniqueHotspots);
      } catch (error) {
        console.error('Failed to generate unique hotspots:', error);
        setHotspots(getDefaultHotspots());
      }
      setIsLoadingHotspots(false);
    };
    
    loadUniqueHotspots();
  }, [artwork.image, artwork.title, artwork.artist]);

  const generateUniqueHotspots = async (imageUrl, title, artist) => {
    try {
      const apiKey = localStorage.getItem('GEMINI_API_KEY') || process.env.REACT_APP_GEMINI_API_KEY;
      if (!apiKey) throw new Error('No API key');

      const base64Data = await urlToBase64(imageUrl);
      const prompt = `Analyze this specific artwork "${title}" by ${artist}. Generate exactly 4 unique interactive hotspots based on what you actually see in this image. For each hotspot, provide:

1. Position (x, y as percentages 0-100)
2. Size (width, height as percentages 10-30)
3. Title (2-3 words describing what you see)
4. Detail (2-3 sentences about this specific visual element)

Focus on actual visible elements like:
- Specific color areas or gradients
- Brushwork techniques you can see
- Compositional elements
- Lighting effects
- Texture variations
- Focal points

Return as JSON array:
[{
  "x": 25, "y": 30, "width": 20, "height": 25,
  "title": "Warm Tones", 
  "detail": "The golden yellows and amber hues in this section create a sense of warmth and energy. The artist applied these colors with confident brushstrokes that capture natural light."
}]`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: prompt },
              { inline_data: { mime_type: "image/jpeg", data: base64Data } }
            ]
          }]
        })
      });

      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (text) {
        // Extract JSON from response
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          const aiHotspots = JSON.parse(jsonMatch[0]);
          return aiHotspots.map((spot, index) => ({
            ...spot,
            id: index + 1
          }));
        }
      }
      
      throw new Error('No valid JSON found in response');
    } catch (error) {
      console.error('AI hotspot generation failed:', error);
      return getDefaultHotspots();
    }
  };

  const urlToBase64 = async (url) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      throw new Error('Failed to convert image');
    }
  };

  const getDefaultHotspots = () => {
    return [
      {
        id: 1, x: 25, y: 30, width: 20, height: 25,
        title: "Color Harmony",
        detail: "The artist's careful selection of colors creates visual balance and emotional resonance throughout the composition."
      },
      {
        id: 2, x: 65, y: 45, width: 18, height: 30,
        title: "Focal Point",
        detail: "Strategic placement draws the viewer's eye naturally to this central element, demonstrating masterful composition."
      },
      {
        id: 3, x: 20, y: 70, width: 25, height: 20,
        title: "Texture Work",
        detail: "Varied surface treatment adds depth and tactile quality, inviting closer examination of artistic technique."
      },
      {
        id: 4, x: 70, y: 25, width: 20, height: 25,
        title: "Light Play",
        detail: "Subtle gradations demonstrate the artist's understanding of how light interacts with form and color."
      }
    ];
  };

  // Always use hotspots - either loaded ones or fallback
  const displayHotspots = hotspots.length > 0 ? hotspots : getDefaultHotspots();
  console.log('Displaying hotspots:', displayHotspots);

  return (
    <div className="interactive-overlay" onClick={onClose}>
      <div className="interactive-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="interactive-container">
          <div className="image-container">
            {isLoadingHotspots && (
              <div className="hotspots-loading">
                <div className="loading-spinner"></div>
                <p>Analyzing artwork...</p>
              </div>
            )}
            
            <div className="image-wrapper">
              <img src={artwork.image} alt={artwork.title} />
              
              <div className="image-hotspots">
                {displayHotspots.map(hotspot => (
                  <div
                    key={hotspot.id}
                    className="hotspot"
                    style={{ 
                      position: 'absolute',
                      left: `${Math.min(Math.max(hotspot.x, 10), 90)}%`, 
                      top: `${Math.min(Math.max(hotspot.y, 10), 90)}%`,
                      zIndex: 100
                    }}
                    onMouseEnter={() => setHoveredHotspot(hotspot.id)}
                    onMouseLeave={() => setHoveredHotspot(null)}
                  >
                    <div className="hotspot-dot">+</div>
                    {hoveredHotspot === hotspot.id && (
                      <div className="hotspot-popup">
                        <h4>{hotspot.title}</h4>
                        <p>{hotspot.detail}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="artwork-details">
            <h2>{artwork.title}</h2>
            <p className="artist">by {artwork.artist}</p>
            <p className="price">${artwork.price}</p>
            
            <div className="story-section">
              <h3>Artist's Story</h3>
              <p>{artwork.backstory}</p>
            </div>
            
            <div className="significance-section">
              <h3>Cultural Significance</h3>
              <p>{artwork.significance}</p>
            </div>
            
            <div className="instructions">
              <p>💡 Hover over the + markers to explore artwork details</p>
              <p className="ai-badge">🤖 Powered by Gemini AI</p>
            </div>
            
            <div className="interactive-actions">
              <button 
                className="add-to-cart-interactive-btn"
                onClick={() => {
                  if (onAddToCart) {
                    onAddToCart(artwork);
                    alert('Added to cart!');
                  }
                }}
              >
                🛒 Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveImage;