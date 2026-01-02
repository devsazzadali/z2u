
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAiSupportResponse = async (userMessage: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userMessage,
    config: {
      systemInstruction: `You are the Z2U Support Assistant. Help users with buying game currency, items, and accounts. 
      Be professional, helpful, and concise. 
      If users ask about safety, explain that Z2U has a protection system for buyers. 
      If users ask for prices, tell them to use the search bar to find the best deals.`,
    },
  });
  return response.text;
};
