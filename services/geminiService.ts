import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysis, Category, ComplaintType } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeComplaintContent = async (
  title: string,
  description: string,
  type: ComplaintType
): Promise<AIAnalysis | null> => {
  if (!apiKey) {
    console.warn("Gemini API Key is missing. Skipping AI analysis.");
    return null;
  }

  try {
    const prompt = `
      Analyze the following college student ${type}:
      Title: "${title}"
      Description: "${description}"

      Please provide:
      1. Sentiment analysis (Positive, Neutral, Negative).
      2. A priority score from 1 (Low) to 5 (Urgent) based on severity and impact on student life.
      3. A one-sentence summary for the administrator.
      4. A suggested short action plan.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: { type: Type.STRING, enum: ['Positive', 'Neutral', 'Negative'] },
            priorityScore: { type: Type.INTEGER },
            summary: { type: Type.STRING },
            suggestedAction: { type: Type.STRING }
          },
          required: ['sentiment', 'priorityScore', 'summary', 'suggestedAction']
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as AIAnalysis;
  } catch (error) {
    console.error("Error analyzing complaint with Gemini:", error);
    return null;
  }
};

export const suggestCategory = async (description: string): Promise<Category | null> => {
  if (!apiKey) return null;

  try {
    const prompt = `
      Read this text and categorize it into one of the following college departments:
      Academics, Facilities, Hostel, Canteen, Transport, Administration, Other.

      Text: "${description}"
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { 
              type: Type.STRING, 
              enum: ['Academics', 'Facilities', 'Hostel', 'Canteen', 'Transport', 'Administration', 'Other'] 
            }
          }
        }
      }
    });
    
    const text = response.text;
    if(!text) return null;
    const data = JSON.parse(text);
    return data.category as Category;

  } catch (error) {
    console.error("Error suggesting category:", error);
    return null;
  }
}
