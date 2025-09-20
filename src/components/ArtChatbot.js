import React, { useState } from 'react';
import './ArtChatbot.css';

const ArtChatbot = ({ artwork, isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi! I can answer questions about this artwork. What would you like to know?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const apiKey = localStorage.getItem('GEMINI_API_KEY');
      if (!apiKey) {
        setMessages(prev => [...prev, { type: 'bot', text: 'Please configure your Gemini API key first.' }]);
        setLoading(false);
        return;
      }

      const prompt = `You are an art expert. Answer this question about the artwork:

Artwork Details:
- Title: ${artwork.title || 'Untitled'}
- Artist: ${artwork.artist || 'Unknown'}
- Description: ${artwork.backstory || 'No description'}
- Category: ${artwork.category || 'Unknown'}
- Price: $${artwork.price || 'Not specified'}

Question: ${input}

Provide a helpful, informative response about the artwork focusing on artistic elements, techniques, style, or cultural significance.`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const data = await response.json();
      const answer = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
      setMessages(prev => [...prev, { type: 'bot', text: answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { type: 'bot', text: 'Sorry, I encountered an error. Please try again.' }]);
    }

    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="chatbot-overlay">
      <div className="chatbot-container">
        <div className="chatbot-header">
          <h3>Ask about this artwork</h3>
          <button onClick={onClose}>×</button>
        </div>
        
        <div className="chatbot-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.type}`}>
              {msg.text}
            </div>
          ))}
          {loading && <div className="message bot">🤔 Thinking...</div>}
        </div>

        <div className="chatbot-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask about style, technique, meaning..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default ArtChatbot;