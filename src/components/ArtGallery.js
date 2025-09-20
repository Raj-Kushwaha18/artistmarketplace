import React, { useState } from 'react';
import ArtModal from './ArtModal';
import InteractiveImage from './InteractiveImage';
import './ArtGallery.css';

const artworksByCategory = {
  paintings: [
    {
      id: 1,
      title: "Sunset Dreams",
      artist: "Maya Chen",
      price: 450,
      category: "paintings",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=400",
      backstory: "Created during a transformative summer in Tuscany, this piece captures the fleeting moments of golden hour. The artist spent three months observing how light dances across ancient landscapes, translating those ephemeral experiences into bold strokes of amber and crimson.",
      significance: "This artwork represents the universal human connection to nature's daily rhythms. The layered textures symbolize how memories accumulate like sediment, each sunset adding depth to our understanding of beauty and impermanence."
    },
    {
      id: 2,
      title: "Urban Pulse",
      artist: "Alex Rivera",
      price: 680,
      category: "paintings",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=500",
      backstory: "Born from late-night walks through the city's forgotten corners, this piece emerged from the artist's fascination with how urban environments pulse with hidden energy. Each geometric form represents the intersection of human ambition and architectural dreams.",
      significance: "The contrasting colors reflect the duality of city life - the harsh concrete reality and the vibrant dreams of its inhabitants. This work speaks to anyone who has felt both overwhelmed and inspired by metropolitan life."
    },
    {
      id: 3,
      title: "Ocean's Memory",
      artist: "Sarah Kim",
      price: 520,
      category: "paintings",
      image: "https://images.unsplash.com/photo-1578662015928-3dae4942ce72?w=300&h=350",
      backstory: "Inspired by childhood summers spent by the Pacific, this abstract seascape was painted using sand collected from seven different beaches. The artist mixed the sand directly into the paint, creating a tactile connection between the artwork and its oceanic inspiration.",
      significance: "Each grain of sand holds geological history spanning millions of years. This piece invites viewers to contemplate deep time and our fleeting yet meaningful place within the vast cycles of nature."
    }
  ],
  sculptures: [
    {
      id: 4,
      title: "Bronze Harmony",
      artist: "Marcus Stone",
      price: 1200,
      category: "sculptures",
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=450",
      backstory: "Forged over six months using traditional lost-wax casting, this bronze sculpture represents the delicate balance between strength and grace. Each curve was carefully planned to catch and reflect light in different ways throughout the day.",
      significance: "The intertwining forms symbolize human relationships and the way we support each other through life's challenges. The patina will continue to evolve, making each piece unique over time."
    },
    {
      id: 5,
      title: "Marble Dreams",
      artist: "Isabella Romano",
      price: 2800,
      category: "sculptures",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=500",
      backstory: "Carved from a single block of Carrara marble over eight months, this piece explores the contrast between rough and polished surfaces. The artist used both power tools and hand chisels to achieve the desired texture variations.",
      significance: "The sculpture represents the human journey from raw potential to refined achievement. The unfinished areas remind us that growth is an ongoing process, never truly complete."
    }
  ],
  photography: [
    {
      id: 6,
      title: "Urban Reflections",
      artist: "Chen Wei",
      price: 380,
      category: "photography",
      image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=300&h=400",
      backstory: "Captured during the golden hour in downtown Tokyo, this photograph explores the interplay between architecture and natural light. The artist waited three hours for the perfect moment when shadows and reflections aligned.",
      significance: "The image captures the fleeting beauty found in everyday urban environments. It challenges viewers to see the extraordinary in the ordinary, finding art in the rhythm of city life."
    },
    {
      id: 7,
      title: "Nature's Geometry",
      artist: "Amara Johnson",
      price: 290,
      category: "photography",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=550",
      backstory: "Shot in the Pacific Northwest during a morning hike, this image reveals the mathematical patterns hidden in nature. The photographer used macro techniques to capture details invisible to the naked eye.",
      significance: "The photograph demonstrates how nature follows precise geometric principles, bridging the gap between science and art. It invites contemplation of the underlying order in apparent chaos."
    }
  ],
  digital: [
    {
      id: 8,
      title: "Digital Bloom",
      artist: "Jordan Park",
      price: 390,
      category: "digital",
      image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=300&h=450",
      backstory: "This contemporary piece explores the intersection of technology and organic growth. Created using both traditional brushwork and digital manipulation, it represents the artist's journey from classical training to embracing modern creative tools.",
      significance: "The flowering patterns emerging from circuit-like structures symbolize how creativity can flourish even in our increasingly digital world. It challenges the false dichotomy between natural and artificial beauty."
    },
    {
      id: 9,
      title: "Cyber Dreams",
      artist: "Nova Kim",
      price: 450,
      category: "digital",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=380",
      backstory: "Created entirely in virtual reality, this piece pushes the boundaries of digital art creation. The artist spent over 100 hours in VR space, sculpting with light and color in three-dimensional space.",
      significance: "The work questions the nature of reality and creativity in the digital age. It represents a new frontier where artists can create impossible worlds limited only by imagination."
    }
  ]
};

const getAllArtworks = () => {
  return Object.values(artworksByCategory).flat();
};

const getArtworksByCategory = (category) => {
  return category === 'all' ? getAllArtworks() : artworksByCategory[category] || [];
};

const ArtGallery = ({ userType, onAddToCart, cartItems }) => {
  const [selectedArt, setSelectedArt] = useState(null);
  const [interactiveArt, setInteractiveArt] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Artworks', icon: '🎨' },
    { id: 'paintings', name: 'Paintings', icon: '🖼️' },
    { id: 'sculptures', name: 'Sculptures', icon: '🗿' },
    { id: 'photography', name: 'Photography', icon: '📸' },
    { id: 'digital', name: 'Digital Art', icon: '💻' }
  ];

  const userArtworks = JSON.parse(localStorage.getItem('user_artworks')) || [];
  const allArtworks = [...getAllArtworks(), ...userArtworks];
  
  const getFilteredArtworks = (category) => {
    return category === 'all' ? allArtworks : allArtworks.filter(art => art.category === category);
  };
  
  const displayedArtworks = getFilteredArtworks(selectedCategory);

  const closeModal = () => {
    setSelectedArt(null);
    setInteractiveArt(null);
  };

  return (
    <div className="art-gallery">
      <h2>Featured Artworks</h2>
      
      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            <span className="category-icon">{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>
      
      <div className="gallery-grid">
        {displayedArtworks.map(artwork => (
          <div key={artwork.id} className="art-card">
            <div className="image-container" onClick={() => setInteractiveArt(artwork)}>
              <img src={artwork.image} alt={artwork.title} />
              <div className="image-overlay">
                <div className="click-hint">
                  🔍 Click to Explore
                </div>
              </div>
            </div>
            
            <div className="art-info">
              <h3>{artwork.title}</h3>
              <p className="artist">by {artwork.artist}</p>
              <p className="price">${artwork.price}</p>
              
              <button 
                className="add-to-cart-btn"
                onClick={() => onAddToCart(artwork)}
                disabled={cartItems?.some(item => item.id === artwork.id)}
              >
                {cartItems?.some(item => item.id === artwork.id) ? 'In Cart' : 'Add to Cart'}
              </button>

            </div>
          </div>
        ))}
      </div>

      {selectedArt && (
        <ArtModal 
          artwork={selectedArt} 
          onClose={closeModal} 
          userType={userType}
          onAddToCart={onAddToCart}
          isInCart={cartItems?.some(item => item.id === selectedArt.id)}
        />
      )}

      {interactiveArt && (
        <div className="interactive-modal">
          <InteractiveImage 
            artwork={interactiveArt} 
            onClose={closeModal}
            onAddToCart={onAddToCart}
          />
        </div>
      )}
    </div>
  );
};

export default ArtGallery;