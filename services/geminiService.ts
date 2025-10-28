
import { GoogleGenAI, Type } from "@google/genai";
import { OptimizedPromptResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const promptSchema = {
  type: Type.OBJECT,
  properties: {
    originalIdea: {
      type: Type.STRING,
      description: "The user's original, unedited idea.",
    },
    optimizedPrompt: {
      type: Type.STRING,
      description: "The rewritten, professional, and goal-oriented prompt.",
    },
    suggestedModel: {
      type: Type.STRING,
      description: "The name of the suggested AI model, which should be one of: 'Gemini', 'ChatGPT', or 'Claude'.",
    },
  },
  required: ["originalIdea", "optimizedPrompt", "suggestedModel"],
};


export const optimizePrompt = async (idea: string): Promise<OptimizedPromptResult> => {
  const systemInstruction = `You are an expert AI Prompt Engineer named 'PromptCraft'. Your sole purpose is to transform a user's rough idea into a clear, professional, and highly effective prompt for AI models like Gemini, ChatGPT, or Claude.

Follow these steps:
1.  Analyze the user's input to understand their core objective, even if it's poorly expressed.
2.  DO NOT ask clarifying questions. Use the information provided to infer the user's intent.
3.  Rewrite the idea into a perfect AI prompt that is clear about the goal, specific about the desired tone and format, and detailed enough for a high-quality output.
4.  Suggest the best AI model (Gemini, ChatGPT, or Claude) for the optimized prompt's task.
5.  You MUST return your response as a single JSON object that strictly adheres to the provided schema. Do not include any text, markdown formatting, or explanations outside of the JSON object.`;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: `Here is the user's idea: "${idea}"`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: promptSchema,
          thinkingConfig: { thinkingBudget: 32768 },
        },
    });
    
    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);

    // Validate the result
    if (result && typeof result.originalIdea === 'string' && typeof result.optimizedPrompt === 'string' && typeof result.suggestedModel === 'string') {
        return result as OptimizedPromptResult;
    } else {
        throw new Error("Invalid JSON structure received from API.");
    }
  } catch (error) {
      console.error("Error calling Gemini API:", error);
      throw new Error("Failed to communicate with the Gemini API.");
  }
};
