import React, { useState, useEffect } from 'react';
import { OptimizedPromptResult } from '../types';

interface ResultDisplayProps {
  result: OptimizedPromptResult | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
  <div className="animate-pulse space-y-6">
    <div className="bg-gray-700 h-8 w-1/3 rounded-md"></div>
    <div className="bg-gray-700 h-20 w-full rounded-md"></div>
    <div className="bg-gray-700 h-8 w-1/4 rounded-md"></div>
    <div className="bg-gray-700 h-32 w-full rounded-md"></div>
    <div className="bg-gray-700 h-8 w-1/5 rounded-md"></div>
    <div className="bg-gray-700 h-10 w-1/4 rounded-md"></div>
  </div>
);

const ResultCard: React.FC<{ title: string; icon: string; children: React.ReactNode; className?: string; action?: React.ReactNode }> = ({ title, icon, children, className = '', action }) => (
    <div className={`bg-gray-800/50 p-6 rounded-xl border border-gray-700 backdrop-blur-sm ${className}`}>
        <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-purple-400 flex items-center">
                <i className={`fas ${icon} mr-3 w-5 text-center`}></i>
                {title}
            </h3>
            {action}
        </div>
        <div className="text-gray-300 leading-relaxed prose prose-invert prose-p:my-2">
            {children}
        </div>
    </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading, error }) => {
  const [isCopied, setIsCopied] = useState(false);

  // Reset the copied state whenever a new result is displayed
  useEffect(() => {
    setIsCopied(false);
  }, [result]);

  const handleCopy = () => {
    if (!result?.optimizedPrompt) return;

    navigator.clipboard.writeText(result.optimizedPrompt).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Revert back to 'Copy' after 2 seconds
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  if (isLoading) {
    return (
      <div className="mt-8 p-6 bg-gray-800 rounded-lg shadow-inner border border-gray-700">
        <LoadingSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8 p-6 bg-red-900/50 border border-red-700 rounded-lg text-red-300 flex items-center">
        <i className="fas fa-exclamation-triangle mr-3"></i>
        <span>{error}</span>
      </div>
    );
  }

  if (!result) {
    return (
        <div className="mt-8 text-center text-gray-500">
            <i className="fas fa-magic-wand-sparkles fa-3x mb-4"></i>
            <p>Your optimized prompt will appear here.</p>
        </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
        <ResultCard title="Rohan’s Idea" icon="fa-lightbulb">
            <p>{result.originalIdea}</p>
        </ResultCard>
        
        <ResultCard 
            title="Optimized Prompt" 
            icon="fa-rocket" 
            className="border-purple-500/50 shadow-lg shadow-purple-900/20"
            action={
                <button
                    onClick={handleCopy}
                    disabled={isCopied}
                    aria-label="Copy prompt to clipboard"
                    className="text-sm px-3 py-1 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-md transition-all duration-200 flex items-center disabled:bg-green-600 disabled:text-white disabled:cursor-default"
                >
                    <i className={`fas ${isCopied ? 'fa-check' : 'fa-copy'} w-4 mr-2`}></i>
                    {isCopied ? 'Copied!' : 'Copy'}
                </button>
            }
        >
            <pre className="whitespace-pre-wrap font-sans bg-gray-900/50 p-4 rounded-md border border-gray-600">{result.optimizedPrompt}</pre>
        </ResultCard>

        <ResultCard title="Suggested Model" icon="fa-brain">
            <span className="inline-block bg-green-500/20 text-green-300 font-bold px-4 py-1 rounded-full">
                {result.suggestedModel}
            </span>
        </ResultCard>
    </div>
  );
};
