
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ResultDisplay } from './components/ResultDisplay';
import { optimizePrompt } from './services/geminiService';
import { OptimizedPromptResult } from './types';

const App: React.FC = () => {
  const [rawIdea, setRawIdea] = useState<string>('');
  const [result, setResult] = useState<OptimizedPromptResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!rawIdea.trim()) {
      setError('Please enter an idea for your prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const optimizedResult = await optimizePrompt(rawIdea);
      setResult(optimizedResult);
    } catch (e) {
      console.error(e);
      setError('Failed to generate prompt. Please check your connection or API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [rawIdea]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <PromptInput
            value={rawIdea}
            onChange={setRawIdea}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
          <ResultDisplay
            result={result}
            isLoading={isLoading}
            error={error}
          />
        </main>
      </div>
       <footer className="w-full max-w-4xl mx-auto text-center py-6 mt-12 text-gray-500 text-sm">
        <p>Built with React, TypeScript, Tailwind CSS, and the Gemini API.</p>
      </footer>
    </div>
  );
};

export default App;
