
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const generateProfessionalPhoto = async (base64Image: string): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please ensure it is configured in the environment.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Extract pure base64 data (removing the data:image/png;base64, prefix if present)
  const base64Data = base64Image.split(',')[1] || base64Image;
  const mimeType = base64Image.match(/^data:(image\/[a-zA-Z]+);base64,/)?.[1] || 'image/png';

  const prompt = `
    Generate a professional high-quality half-body ID portrait of the person in this image. 
    MANDATORY REQUIREMENTS:
    1. Maintain 100% facial identity of the person. Do not change their fundamental features.
    2. Adjust skin to be smooth, clear, and naturally healthy-looking.
    3. Change the attire to a professional Navy Blue business suit over a crisp white shirt. 
       Ensure the suit fits the person's gender correctly (Male or Female style).
    4. ADD AN OFFICIAL 'อสม.' (Thai Village Health Volunteer) EMBLEM/LOGO pin clearly on the left chest or lapel of the suit.
    5. The background MUST be a clean, professional studio gradient blue (lighter in the center, darker at the edges, similar to a standard high-end corporate ID background).
    6. Ensure high detail on facial features, suit texture, emblem details, and shirt collar.
    7. Photorealistic style, studio lighting, 8k resolution.
    8. Center the person in the frame, half-body shot from chest up.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    if (!response.candidates?.[0]?.content?.parts) {
      throw new Error("No response generated from the model.");
    }

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("The AI did not return an image part. Please try again with a clearer photo.");
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};
