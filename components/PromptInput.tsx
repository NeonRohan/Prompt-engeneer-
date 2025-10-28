
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onSubmit, isLoading }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (!isLoading) {
        onSubmit();
      }
    }
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-700">
      <label htmlFor="prompt-idea" className="block text-sm font-medium text-gray-300 mb-2">
        Rohan's Idea
      </label>
      <textarea
        id="prompt-idea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g., make a blog post about space travel"
        className="w-full h-32 p-3 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow duration-200 resize-none text-gray-200 placeholder-gray-500"
        disabled={isLoading}
      />
      <div className="mt-4 flex justify-end items-center">
        <span className="text-xs text-gray-500 mr-4">
          <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-400 bg-gray-700 border border-gray-600 rounded-lg">Ctrl</kbd> + <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-400 bg-gray-700 border border-gray-600 rounded-lg">Enter</kbd> to submit
        </span>
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="relative inline-flex items-center justify-center px-6 py-2 text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-md hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
        >
          {isLoading && <i className="fas fa-spinner fa-spin mr-2"></i>}
          {isLoading ? 'Optimizing...' : 'Generate Prompt'}
        </button>
      </div>
    </div>
  );
};
