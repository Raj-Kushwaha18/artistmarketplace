const getApiKey = () => {
  return localStorage.getItem('GEMINI_API_KEY') || process.env.REACT_APP_GEMINI_API_KEY;
};

export const generateHotspots = async (imageUrl, artworkTitle) => {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      throw new Error('API key not configured');
    }

    // Convert image URL to base64
    const base64Data = await urlToBase64(imageUrl);
    
    const prompt = `Analyze this artwork image and identify 4 visually important regions for interactive hotspots. For each region, provide:
1. Position coordinates (x, y as percentages 0-100)
2. Area size (width, height as percentages)
3. Short title (2-3 words)
4. Engaging description (2-4 sentences) explaining significance

Focus on: artistic techniques, color areas, composition elements, textures, symbolic elements, or focal points.

Return as JSON array:
[{
  "x": 25, "y": 30, "width": 20, "height": 25,
  "title": "Color Palette", 
  "detail": "Description here..."
}]`;

    const requestBody = {
      contents: [{
        parts: [
          { text: prompt },
          {
            inline_data: {
              mime_type: "image/jpeg",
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
      throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      const text = data.candidates[0].content.parts[0].text;
      // Extract JSON from response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    }
    
    // Fallback hotspots if AI fails
    return getDefaultHotspots();
    
  } catch (error) {
    console.error('Error generating hotspots:', error);
    return getDefaultHotspots();
  }
};

const urlToBase64 = async (url) => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      };
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    throw new Error('Failed to convert image to base64');
  }
};

const getDefaultHotspots = () => [
  {
    id: 1, x: 25, y: 30, width: 20, height: 25,
    title: "Color Harmony",
    detail: "The artist's careful selection of complementary colors creates visual balance and emotional resonance throughout the composition."
  },
  {
    id: 2, x: 65, y: 45, width: 18, height: 30,
    title: "Focal Point",
    detail: "Strategic placement draws the viewer's eye naturally to this central element, demonstrating masterful composition techniques."
  },
  {
    id: 3, x: 20, y: 70, width: 25, height: 20,
    title: "Texture Work",
    detail: "Varied brushwork and surface treatment add depth and tactile quality, inviting closer examination of the artist's technique."
  },
  {
    id: 4, x: 70, y: 25, width: 20, height: 25,
    title: "Light Play",
    detail: "Subtle gradations and highlights demonstrate the artist's understanding of how light interacts with form and color."
  }
];