import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini
// This will work once the user adds VITE_GEMINI_API_KEY to their .env file
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function generateAIExcuse(invitation, relation, category) {
    if (!API_KEY) {
        console.warn("Missing Gemini API Key");
        return null; // Fallback to local templates
    }

    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
      You are an expert at generating "cute, soft, and polite" social excuses.
      
      Context:
      - The user received an invitation: "${invitation || '(No specific text provided)'}"
      - The inviter is a: "${relation}"
      - The desired excuse category is: "${category}"

      Task:
      Generate a single, short (1-2 sentences), believable, and warm excuse.
      It should be polite but firm. It should sound genuine.
      Do not use formal language. Use a casual, friendly tone (unless it's a Boss).
      If the category is 'vague', make it sound like general tiredness or "recharging".
      If the category is 'medical', keep it mild (headache, stomach ache).
      
      Output ONLY the excuse text. No quotes, no explanations.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text().trim();
    } catch (error) {
        console.error("Gemini API Error:", error);
        return null; // Fallback to local templates on error
    }
}
