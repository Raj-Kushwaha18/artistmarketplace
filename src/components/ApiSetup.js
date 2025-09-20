import React, { useState } from 'react';
import './ApiSetup.css';

const ApiSetup = ({ onApiConfigured }) => {
  const [apiKey, setApiKey] = useState('');
  const [isValidating, setIsValidating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!apiKey.trim()) {
      alert('Please enter your Gemini API key');
      return;
    }

    setIsValidating(true);
    
    // Save API key
    localStorage.setItem('GEMINI_API_KEY', apiKey.trim());
    
    // Simulate validation
    setTimeout(() => {
      setIsValidating(false);
      onApiConfigured(true);
      alert('API key configured successfully!');
    }, 1000);
  };

  const useDefaultKey = () => {
    const defaultKey = 'AIzaSyAc5X9Z1kRCjVip3fnN4g7j_X0hhq_bxFI';
    setApiKey(defaultKey);
    localStorage.setItem('GEMINI_API_KEY', defaultKey);
    onApiConfigured(true);
    alert('Default API key configured!');
  };

  return (
    <div className="api-setup">
      <h2>Setup Gemini AI</h2>
      <p>Configure your Gemini Pro API key to enable AI-powered artwork descriptions and hotspots.</p>
      
      <form onSubmit={handleSubmit} className="api-form">
        <div className="form-group">
          <label>Gemini API Key:</label>
          <input
            type="text"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your Gemini Pro API key"
            className="api-input"
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" disabled={isValidating} className="setup-btn">
            {isValidating ? 'Validating...' : 'Setup API Key'}
          </button>
          <button type="button" onClick={useDefaultKey} className="default-btn">
            Use Default Key
          </button>
        </div>
      </form>
      
      <div className="api-info">
        <h3>How to get your API key:</h3>
        <ol>
          <li>Visit <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a></li>
          <li>Sign in with your Google account</li>
          <li>Create a new API key</li>
          <li>Copy and paste it above</li>
        </ol>
      </div>
    </div>
  );
};

export default ApiSetup;