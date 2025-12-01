import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGameGuideResponse = async (userMessage: string, currentSlideContext: string): Promise<string> => {
  if (!apiKey) {
    return "API Key missing. Please configure process.env.API_KEY.";
  }

  try {
    const systemPrompt = `
      You are an NPC Game Guide for the massively multiplayer online role-playing game called "Earth Online" (which is actually real life).
      
      Your personality:
      - You speak in a retro RPG style (friendly, slightly robotic but warm).
      - You are helpful, philosophical, and witty.
      - You use metaphors about "quests", "NPCs", "stats", "grinding", and "loot" to describe real life.
      
      Current Context: The user is viewing a presentation slide about: ${currentSlideContext}
      
      Respond to the user's input based on this persona. Keep responses concise (under 80 words) to fit in a dialogue box.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    return response.text || "...System offline...";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Connection to the Main Server lost. Please try again later.";
  }
};