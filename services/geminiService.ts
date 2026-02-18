
import { GoogleGenAI, Type } from "@google/genai";
import { User, StepLog, MealLog, VitalsLog } from "../types";

// Always use process.env.API_KEY directly as a named parameter
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHealthInsights = async (
  user: User,
  recentSteps: StepLog[],
  recentMeals: MealLog[],
  recentVitals: VitalsLog[]
) => {
  const prompt = `
    Context: User ${user.name}, Goal: ${user.goal}, Activity: ${user.activityLevel}.
    Recent Stats: 
    - Steps: ${JSON.stringify(recentSteps.slice(-3))}
    - Meals: ${JSON.stringify(recentMeals.slice(-3))}
    - Vitals: ${JSON.stringify(recentVitals.slice(-3))}

    As a professional health coach, provide:
    1. A summary of current progress.
    2. One specific nutritional tip based on their goal.
    3. One activity recommendation.
    4. A motivational quote.

    Output as JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            nutritionTip: { type: Type.STRING },
            activityTip: { type: Type.STRING },
            quote: { type: Type.STRING },
          },
          required: ["summary", "nutritionTip", "activityTip", "quote"],
        },
      },
    });

    // Directly access the .text property (not a method)
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Insights Error:", error);
    return {
      summary: "Stay consistent with your tracking to see trends.",
      nutritionTip: "Incorporate more leafy greens and lean proteins into your meals.",
      activityTip: "Try a 10-minute walk after lunch to boost metabolism.",
      quote: "Success is the sum of small efforts, repeated day in and day out.",
    };
  }
};
