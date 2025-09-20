const { GoogleGenerativeAI } = require('@google/generative-ai');

class ChatService {
  constructor() {
    this.genAI = null;
  }

  initialize(apiKey) {
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async askAboutArtwork(question, artwork) {
    if (!this.genAI) {
      throw new Error('Gemini API not initialized');
    }

    const model = this.genAI.getGenerativeModel({ model: 'gemini-pro-vision' });

    const prompt = `You are an art expert assistant. Answer questions about this artwork based on the image and details provided.

Artwork Details:
- Title: ${artwork.title || 'Untitled'}
- Artist: ${artwork.artist || 'Unknown'}
- Description: ${artwork.description || 'No description available'}
- Price: ${artwork.price || 'Not specified'}

User Question: ${question}

Provide a helpful, informative response about the artwork. Focus on artistic elements, techniques, style, cultural significance, or any other relevant aspects based on the question.`;

    try {
      const result = await model.generateContent([prompt, artwork.imageData]);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating chat response:', error);
      throw error;
    }
  }
}

export default new ChatService();