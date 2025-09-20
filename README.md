# Artist Marketplace

A React.js application for local artists to upload artwork images, get AI-generated descriptions using Google's Gemini Pro, and set prices for selling.

## Features

- 📸 **Image Upload**: Drag & drop interface for artwork images
- 🤖 **AI Descriptions**: Powered by Google Gemini Pro Vision API
- 💰 **Price Setting**: Artists can set their selling prices
- 🎨 **Responsive Design**: Modern, clean UI

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Get Gemini Pro API Key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a free API key
   - Enter it in the app when prompted

3. **Run the Application**
   ```bash
   npm start
   ```

## API Integration

The app uses Google's Gemini Pro Vision API to:
- Analyze uploaded artwork images
- Generate compelling marketplace descriptions
- Identify art styles, colors, and composition
- Create sales-oriented content

## Environment Variables (Optional)

Create a `.env` file:
```
REACT_APP_GEMINI_API_KEY=your_api_key_here
```

## Usage

1. Configure your Gemini Pro API key
2. Upload an artwork image
3. Click "Generate AI Description"
4. Edit the description if needed
5. Set your price
6. List the artwork for sale