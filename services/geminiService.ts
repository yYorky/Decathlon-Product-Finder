
import { GoogleGenAI } from "@google/genai";
import { ApiResponse } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getDecathlonRecommendations = async (imageBase64: string, mimeType: string): Promise<ApiResponse> => {
  const prompt = `Based on the provided image, first identify the main product shown. Then, using Google Search to access up-to-date information from the Decathlon Singapore website (decathlon.sg), find the top 3 most functionally similar products.

Your final output must be a single, raw JSON object (no markdown formatting like \`\`\`json) that conforms to this TypeScript interface:
\`\`\`typescript
interface ProductRecommendation {
  productName: string; // The full name of the Decathlon product.
  price: number; // The price of the product in SGD. Just the number, no currency symbol.
  reason: string; // A brief explanation of why this product is a good and functionally similar alternative.
  features: string[]; // A list of 2-3 key features or selling points of the product.
}

interface ApiResponse {
  identifiedItem: string; // The name of the item identified in the user's image.
  recommendations: ProductRecommendation[]; // A list of the top 3 recommended products from Decathlon.sg.
}
\`\`\`

Provide the product name, current price in SGD, a brief reason for the recommendation, and a list of 2-3 key features for each product.`;

  const imagePart = {
    inlineData: {
      data: imageBase64,
      mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [textPart, imagePart] },
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType and responseSchema are not compatible with tools.
      },
    });

    let jsonText = response.text.trim();
    // The model may still wrap the JSON in markdown backticks, so we clean it.
    if (jsonText.startsWith("```json")) {
      jsonText = jsonText.slice(7, -3).trim();
    } else if (jsonText.startsWith("```")) {
      jsonText = jsonText.slice(3, -3).trim();
    }

    return JSON.parse(jsonText) as ApiResponse;
  } catch (error) {
    console.error("Error calling Gemini API or parsing response:", error);
    if (error instanceof SyntaxError) {
        throw new Error("Failed to parse the response from the model. The format was unexpected.");
    }
    throw new Error("Failed to get recommendations from the Gemini API. The model may have had trouble processing the request.");
  }
};
