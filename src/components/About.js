import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-content">
        <h2>About Artist Marketplace</h2>
        
        <div className="about-section">
          <h3>Our Mission</h3>
          <p>We connect local artists with art enthusiasts, creating a vibrant marketplace where creativity meets commerce. Our platform empowers artists to showcase their work while providing art lovers with unique, authentic pieces.</p>
        </div>
        
        <div className="about-section">
          <h3>AI-Powered Descriptions</h3>
          <p>Using Google's Gemini Pro Vision API, we help artists create compelling descriptions for their artwork. Our AI analyzes each piece to highlight its unique qualities, artistic style, and emotional impact.</p>
        </div>
        
        <div className="about-section">
          <h3>For Artists</h3>
          <p>Upload your artwork, let our AI generate professional descriptions, set your price, and reach a wider audience. Focus on creating while we help you sell.</p>
        </div>
        
        <div className="about-section">
          <h3>For Buyers</h3>
          <p>Discover unique artworks from talented local artists. Each piece comes with detailed backstories and significance, helping you connect with the art on a deeper level.</p>
        </div>
      </div>
    </div>
  );
};

export default About;