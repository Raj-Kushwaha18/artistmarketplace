import React, { useState } from 'react';
import ArtChatbot from './ArtChatbot';

const ChatbotTest = () => {
  const [showChatbot, setShowChatbot] = useState(false);

  const testArtwork = {
    title: "Sunset Dreams",
    artist: "Local Artist",
    backstory: "A beautiful landscape painting capturing the golden hour",
    category: "Landscape",
    price: 299,
    image: "https://via.placeholder.com/400x300"
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Chatbot Test</h2>
      <button 
        onClick={() => setShowChatbot(true)}
        style={{
          padding: '10px 20px',
          background: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Test Chatbot
      </button>
      
      <ArtChatbot 
        artwork={testArtwork}
        isOpen={showChatbot}
        onClose={() => setShowChatbot(false)}
      />
    </div>
  );
};

export default ChatbotTest;