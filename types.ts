
export interface OptimizedPromptResult {
  originalIdea: string;
  optimizedPrompt: string;
  suggestedModel: 'Gemini' | 'ChatGPT' | 'Claude' | string;
}
