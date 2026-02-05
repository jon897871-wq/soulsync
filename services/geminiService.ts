import { GoogleGenAI, Type } from "@google/genai";
import { Religion, DailyContent, Mood } from "../types";

const GEMINI_MODEL = "gemini-3-flash-preview";

// Initialize Gemini
// Note: In a real production app, you would handle API keys more securely or via a backend proxy.
// We assume process.env.API_KEY is available as per instructions.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailyInsight = async (
  religion: Religion,
  userName: string,
  mood?: Mood
): Promise<DailyContent> => {
  const ai = getAI();

  const moodPrompt = mood 
    ? `The user is feeling ${mood} today. Please tailor the content to specifically address this emotion with comfort, understanding, or celebration as appropriate.` 
    : 'Focus on general gratitude, peace, or resilience.';

  const prompt = `
    Generate a short, uplifting spiritual insight or prayer for a user named ${userName} who follows ${religion}.
    ${moodPrompt}
    
    The tone should be gentle, aesthetic, encouraging, and suitable for a modern Gen Z audience.
    It should not be overly dogmatic but deeply spiritual and comforting.
    
    Output JSON format only with the following schema:
    {
      "title": "A short, poetic title",
      "content": "The main prayer or meditation text (max 80 words)",
      "quote": "A short relevant quote from sacred texts or wisdom figures",
      "author": "Author of the quote"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            quote: { type: Type.STRING },
            author: { type: Type.STRING },
          },
          required: ["title", "content", "quote", "author"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as DailyContent;
    }
    throw new Error("No text returned from Gemini");
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback content in case of error/no key
    return {
      title: "Peaceful Moment",
      content: "Take a deep breath. In this moment of silence, find strength in your own resilience and the quiet beauty of the world around you. You are exactly where you need to be.",
      quote: "Peace comes from within. Do not seek it without.",
      author: "Buddha"
    };
  }
};

export const generateMascotMessage = async (
  religion: Religion,
  mascotName: string,
  streak: number
): Promise<string> => {
    const ai = getAI();
    const prompt = `
      You are ${mascotName}, a friendly, cute spiritual companion mascot.
      The user follows ${religion} and has a ${streak}-day streak.
      Give a very short (1-2 sentences), cute, encouraging greeting.
      Use emojis. Be enthusiastic!
    `;

    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt,
        });
        return response.text || `Welcome back! You're doing great with your ${streak}-day streak! 🌟`;
    } catch (e) {
        return `Happy to see you! Let's make today wonderful! ✨`;
    }
}