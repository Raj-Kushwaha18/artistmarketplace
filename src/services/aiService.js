const getApiKey = () => {
  return localStorage.getItem('GEMINI_API_KEY') || process.env.REACT_APP_GEMINI_API_KEY;
};

export const generateArtDescription = async (imageFile) => {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      throw new Error('API key not configured');
    }
    
    // Convert file to base64
    const base64Data = await fileToBase64(imageFile);
    
    const prompt = `Analyze this artwork image and create a compelling marketplace description for selling. Include:
- Art style and medium identification
- Color palette and composition analysis  
- Emotional impact and mood
- Target audience appeal
- Potential use cases (home decor, office, gallery)
Keep it under 150 words and make it sales-oriented for an art marketplace.`;

    const requestBody = {
      contents: [{
        parts: [
          { text: prompt },
          {
            inline_data: {
              mime_type: imageFile.type,
              data: base64Data
            }
          }
        ]
      }]
    };

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content.parts[0].text;
    } else {
      throw new Error('No content generated from AI');
    }
    
  } catch (error) {
    console.error('Error generating description:', error);
    throw new Error(`Failed to generate description: ${error.message}`);
  }
};

const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};