
import { GoogleGenAI, Type } from "@google/genai";

// Always use the named parameter for apiKey and directly reference process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getNutritionTips = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Give me 3 short, punchy, and gamified nutrition tips for a fitness app. Each tip should sound like an 'item description' or 'power-up' in a game. Format as JSON with title and description.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["title", "description"]
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Error fetching nutrition tips:", error);
    return [];
  }
};

export const generateWorkoutPlan = async (level: number, focus: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a gamified workout routine for a Level ${level} user focusing on ${focus}. Include a cool quest-like name and 3 exercises with reps/sets. Format as JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            duration: { type: Type.STRING },
            exercises: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["name", "duration", "exercises"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error generating workout plan:", error);
    return null;
  }
};

export const getHealthyRecipe = async () => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: "Provide a quick, healthy recipe that a fitness enthusiast would love. Make it sound like a 'Consumable Item' in an RPG. Include Ingredients and Calories. Format as JSON.",
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        calories: { type: Type.NUMBER },
                        ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                        buff: { type: Type.STRING, description: "What 'buff' this meal gives the player (e.g., +10 Strength)" }
                    },
                    required: ["name", "calories", "ingredients", "buff"]
                }
            }
        });
        return JSON.parse(response.text || '{}');
    } catch (error) {
        console.error("Error generating recipe:", error);
        return null;
    }
}
