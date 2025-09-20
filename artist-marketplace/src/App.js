import React from 'react';
import ArtUpload from './components/ArtUpload';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Artist Marketplace</h1>
        <p>Upload your art, get AI descriptions, set your price</p>
      </header>
      <main>
        <ArtUpload />
      </main>
    </div>
  );
}

export default App;